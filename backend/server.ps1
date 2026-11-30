param(
    [int]$Port = $(if ($env:PORT) { [int]$env:PORT } else { 8080 }),
    [string]$BindHost = $(if ($env:VAKSETU_HOST) { $env:VAKSETU_HOST } else { '127.0.0.1' })
)

$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RootDir = Split-Path -Parent $ScriptDir
$FrontendDir = Join-Path $RootDir 'frontend'

. (Join-Path $ScriptDir 'generator.ps1')

function Get-MimeType {
    param([string]$FilePath)
    switch ([System.IO.Path]::GetExtension($FilePath).ToLower()) {
        '.html' { return 'text/html; charset=utf-8' }
        '.css'  { return 'text/css; charset=utf-8' }
        '.js'   { return 'application/javascript; charset=utf-8' }
        '.json' { return 'application/json; charset=utf-8' }
        '.svg'  { return 'image/svg+xml' }
        '.png'  { return 'image/png' }
        '.ico'  { return 'image/x-icon' }
        default { return 'application/octet-stream' }
    }
}

function ConvertTo-Hashtable {
    param([object]$Obj)
    $map = @{}
    if ($null -eq $Obj) { return $map }
    if ($Obj -is [hashtable]) { return $Obj }
    foreach ($prop in $Obj.PSObject.Properties) {
        $map[$prop.Name] = $prop.Value
    }
    return $map
}

function Send-HttpResponse {
    param(
        [System.Net.Sockets.NetworkStream]$Stream,
        [int]$StatusCode,
        [string]$StatusText,
        [string]$ContentType,
        [byte[]]$BodyBytes
    )

    $headerLines = @(
        "HTTP/1.1 $StatusCode $StatusText",
        "Content-Type: $ContentType",
        "Content-Length: $($BodyBytes.Length)",
        "Access-Control-Allow-Origin: *",
        "Access-Control-Allow-Methods: GET, POST, OPTIONS",
        "Access-Control-Allow-Headers: Content-Type",
        "Cache-Control: no-store",
        "Connection: close",
        "",
        ""
    )
    $headerBytes = [System.Text.Encoding]::ASCII.GetBytes(($headerLines -join "`r`n"))
    $Stream.Write($headerBytes, 0, $headerBytes.Length)
    if ($BodyBytes.Length -gt 0) {
        $Stream.Write($BodyBytes, 0, $BodyBytes.Length)
    }
    $Stream.Flush()
}

function Send-JsonResponse {
    param(
        [System.Net.Sockets.NetworkStream]$Stream,
        [int]$StatusCode,
        [string]$StatusText,
        [object]$Payload
    )

    $json = $Payload | ConvertTo-Json -Depth 10 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    Send-HttpResponse -Stream $Stream -StatusCode $StatusCode -StatusText $StatusText -ContentType 'application/json; charset=utf-8' -BodyBytes $bytes
}

function Read-HttpRequest {
    param([System.Net.Sockets.NetworkStream]$Stream)

    $Stream.ReadTimeout = 5000
    $headerBuffer = New-Object System.Collections.Generic.List[byte]
    $singleByte = New-Object byte[] 1
    $endMatched = $false

    while ($headerBuffer.Count -lt 65536) {
        $read = $Stream.Read($singleByte, 0, 1)
        if ($read -le 0) { break }
        $headerBuffer.Add($singleByte[0])
        $count = $headerBuffer.Count
        if ($count -ge 4 -and
            $headerBuffer[$count - 4] -eq 13 -and
            $headerBuffer[$count - 3] -eq 10 -and
            $headerBuffer[$count - 2] -eq 13 -and
            $headerBuffer[$count - 1] -eq 10) {
            $endMatched = $true
            break
        }
    }

    if (-not $endMatched -or $headerBuffer.Count -eq 0) {
        return $null
    }

    $headerText = [System.Text.Encoding]::ASCII.GetString($headerBuffer.ToArray())
    $lines = $headerText -split "`r`n"
    if ($lines.Count -eq 0) { return $null }

    $requestParts = $lines[0] -split ' '
    if ($requestParts.Count -lt 2) { return $null }

    $method = $requestParts[0].ToUpper()
    $rawPath = $requestParts[1]
    $path = ($rawPath -split '\?')[0]

    $headers = @{}
    for ($i = 1; $i -lt $lines.Count; $i++) {
        $line = $lines[$i]
        if ([string]::IsNullOrWhiteSpace($line)) { continue }
        $colonIdx = $line.IndexOf(':')
        if ($colonIdx -gt 0) {
            $key = $line.Substring(0, $colonIdx).Trim().ToLower()
            $val = $line.Substring($colonIdx + 1).Trim()
            $headers[$key] = $val
        }
    }

    $bodyText = ""
    if ($headers.ContainsKey('content-length')) {
        if ($headers.ContainsKey('expect') -and $headers['expect'] -match '100-continue') {
            $continueBytes = [System.Text.Encoding]::ASCII.GetBytes("HTTP/1.1 100 Continue`r`n`r`n")
            $Stream.Write($continueBytes, 0, $continueBytes.Length)
            $Stream.Flush()
        }
        $contentLength = 0
        if ([int]::TryParse($headers['content-length'], [ref]$contentLength) -and $contentLength -gt 0) {
            if ($contentLength -gt 1048576) {
                throw [System.InvalidOperationException]::new("Request body too large.")
            }
            $bodyBytes = New-Object byte[] $contentLength
            $offset = 0
            while ($offset -lt $contentLength) {
                $chunk = $Stream.Read($bodyBytes, $offset, $contentLength - $offset)
                if ($chunk -le 0) { break }
                $offset += $chunk
            }
            $bodyText = [System.Text.Encoding]::UTF8.GetString($bodyBytes, 0, $offset)
        }
    }

    return @{
        Method  = $method
        Path    = $path
        Headers = $headers
        Body    = $bodyText
    }
}

$ipAddr = if ($BindHost -eq '0.0.0.0') {
    [System.Net.IPAddress]::Any
} else {
    [System.Net.IPAddress]::Parse($BindHost)
}

$listener = New-Object System.Net.Sockets.TcpListener($ipAddr, $Port)
$listener.Start()

Write-Host "Vaksetu Civic Server running at http://${BindHost}:${Port}"
Write-Host "Serving frontend from: $FrontendDir"
Write-Host "Press Ctrl+C to stop."

try {
    while ($true) {
        if (-not $listener.Pending()) {
            Start-Sleep -Milliseconds 25
            continue
        }
        $client = $listener.AcceptTcpClient()
        $stream = $null
        try {
            $stream = $client.GetStream()
            $req = Read-HttpRequest -Stream $stream
            if ($null -eq $req) {
                continue
            }

            if ($req.Method -eq 'OPTIONS') {
                Send-HttpResponse -Stream $stream -StatusCode 204 -StatusText 'No Content' -ContentType 'text/plain; charset=utf-8' -BodyBytes ([byte[]]@())
                continue
            }

            if ($req.Method -eq 'GET' -and $req.Path -eq '/api/health') {
                Send-JsonResponse -Stream $stream -StatusCode 200 -StatusText 'OK' -Payload @{
                    ok      = $true
                    service = 'vaksetu-civic-backend'
                    version = '2.0.0'
                }
                continue
            }

            if ($req.Method -eq 'GET' -and $req.Path -eq '/api/categories') {
                $db = Get-CivicDatabase
                Send-JsonResponse -Stream $stream -StatusCode 200 -StatusText 'OK' -Payload @{
                    ok         = $true
                    disclaimer = [string]$db.metadata.disclaimer
                    categories = $db.categories
                }
                continue
            }

            if ($req.Method -eq 'POST' -and ($req.Path -eq '/api/resolve' -or $req.Path -eq '/api/generate')) {
                if ([string]::IsNullOrWhiteSpace($req.Body)) {
                    Send-JsonResponse -Stream $stream -StatusCode 400 -StatusText 'Bad Request' -Payload @{
                        ok    = $false
                        error = 'Please speak or type your civic problem first.'
                    }
                    continue
                }

                try {
                    $data = $req.Body | ConvertFrom-Json
                } catch {
                    Send-JsonResponse -Stream $stream -StatusCode 400 -StatusText 'Bad Request' -Payload @{
                        ok    = $false
                        error = 'Invalid JSON payload sent to server.'
                    }
                    continue
                }

                try {
                    $inputText = if ($null -ne $data.text) { [string]$data.text } else { '' }
                    $category  = if ($null -ne $data.category) { [string]$data.category } else { 'auto' }
                    $language  = if ($null -ne $data.language) { [string]$data.language } else { 'en-IN' }
                    $ctxMap    = ConvertTo-Hashtable -Obj $data.context

                    $result = Invoke-VaksetuResolve -InputText $inputText -Category $category -Context $ctxMap -Language $language
                    Send-JsonResponse -Stream $stream -StatusCode 200 -StatusText 'OK' -Payload $result
                } catch [System.ArgumentException] {
                    Send-JsonResponse -Stream $stream -StatusCode 400 -StatusText 'Bad Request' -Payload @{
                        ok    = $false
                        error = $_.Exception.Message
                    }
                } catch {
                    Send-JsonResponse -Stream $stream -StatusCode 500 -StatusText 'Internal Server Error' -Payload @{
                        ok    = $false
                        error = 'Something went wrong while resolving your civic request. Please try again.'
                    }
                }
                continue
            }

            if ($req.Method -eq 'GET') {
                $relativePath = if ($req.Path -eq '/') { 'index.html' } else { $req.Path.TrimStart('/') }
                $relativePath = $relativePath -replace '/', [System.IO.Path]::DirectorySeparatorChar

                if ($relativePath.Contains('..')) {
                    Send-JsonResponse -Stream $stream -StatusCode 403 -StatusText 'Forbidden' -Payload @{
                        ok    = $false
                        error = 'Access denied.'
                    }
                    continue
                }

                $fullPath = [System.IO.Path]::GetFullPath((Join-Path $FrontendDir $relativePath))
                $frontendFull = [System.IO.Path]::GetFullPath($FrontendDir)

                if ($fullPath.StartsWith($frontendFull, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path $fullPath -PathType Leaf)) {
                    $fileBytes = [System.IO.File]::ReadAllBytes($fullPath)
                    $mime = Get-MimeType -FilePath $fullPath
                    Send-HttpResponse -Stream $stream -StatusCode 200 -StatusText 'OK' -ContentType $mime -BodyBytes $fileBytes
                } else {
                    if ($req.Path.StartsWith('/api/')) {
                        Send-JsonResponse -Stream $stream -StatusCode 404 -StatusText 'Not Found' -Payload @{
                            ok    = $false
                            error = "API endpoint '$($req.Path)' not found."
                        }
                    } else {
                        $notFoundBytes = [System.Text.Encoding]::UTF8.GetBytes('404 - Not Found')
                        Send-HttpResponse -Stream $stream -StatusCode 404 -StatusText 'Not Found' -ContentType 'text/plain; charset=utf-8' -BodyBytes $notFoundBytes
                    }
                }
                continue
            }

            Send-JsonResponse -Stream $stream -StatusCode 405 -StatusText 'Method Not Allowed' -Payload @{
                ok    = $false
                error = "Method $($req.Method) is not allowed for $($req.Path)."
            }
        } catch {
            try {
                if ($null -ne $stream -and $stream.CanWrite) {
                    Send-JsonResponse -Stream $stream -StatusCode 500 -StatusText 'Internal Server Error' -Payload @{
                        ok    = $false
                        error = 'Unexpected server error.'
                    }
                }
            } catch {}
        } finally {
            $client.Close()
        }
    }
} finally {
    $listener.Stop()
}
