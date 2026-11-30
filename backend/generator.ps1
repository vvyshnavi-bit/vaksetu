# Vaksetu Civic Search & Resolution Engine
# Cross-platform compatible (Windows PowerShell 5.1 & PowerShell 7+ in Linux/Docker).

$Script:DbCache = $null

function Get-CivicDatabase {
    if ($null -ne $Script:DbCache) {
        return $Script:DbCache
    }
    $backendDir = Split-Path -Parent $PSCommandPath
    $rootDir = Split-Path -Parent $backendDir
    $dbPath = Join-Path (Join-Path $rootDir 'data') 'civic_database.json'
    if (-not (Test-Path $dbPath -PathType Leaf)) {
        throw [System.IO.FileNotFoundException]::new("Civic database not found at $dbPath")
    }
    $raw = [System.IO.File]::ReadAllText($dbPath, [System.Text.Encoding]::UTF8)
    $Script:DbCache = $raw | ConvertFrom-Json
    return $Script:DbCache
}

function Extract-IndianState {
    param([string]$Text)

    $states = @(
        'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
        'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
        'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
        'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
        'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
        'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh'
    )
    foreach ($st in $states) {
        $escaped = [regex]::Escape($st)
        if ($Text -match "(?i)\b$escaped\b") {
            return $st
        }
    }
    return ''
}

function Extract-ContextDetails {
    param(
        [string]$Text,
        [hashtable]$UserContext
    )

    $lower = $Text.ToLower()
    $state = ''
    $district = ''
    $locality = ''
    $schemeName = ''
    $rejectionReason = ''
    $duration = ''

    if ($null -ne $UserContext) {
        if ($UserContext['state']) { $state = ([string]$UserContext['state']).Trim() }
        if ($UserContext['district']) { $district = ([string]$UserContext['district']).Trim() }
        if ($UserContext['locality']) { $locality = ([string]$UserContext['locality']).Trim() }
        if ($UserContext['schemeName']) { $schemeName = ([string]$UserContext['schemeName']).Trim() }
        if ($UserContext['rejectionReason']) { $rejectionReason = ([string]$UserContext['rejectionReason']).Trim() }
    }

    if (-not $state) {
        $state = Extract-IndianState -Text $Text
    }

    if (-not $schemeName) {
        if ($lower -match '\bjnanabhumi\b|\bjvd\b|\bvidya deevena\b|\bvasathi deevena\b') {
            $schemeName = 'AP Jnanabhumi (JVD / Post-Matric Scholarship)'
        } elseif ($lower -match '\bnsp\b|\bnational scholarship\b') {
            $schemeName = 'National Scholarship Portal (NSP)'
        } elseif ($lower -match '\bpm[\s-]?kisan\b') {
            $schemeName = 'PM-KISAN Samman Nidhi'
        } elseif ($lower -match '\bpmay\b|\bawas yojana\b') {
            $schemeName = 'Pradhan Mantri Awas Yojana (PMAY)'
        } elseif ($lower -match '\bnsap\b') {
            $schemeName = 'NSAP Social Pension'
        }
    }

    if (-not $rejectionReason) {
        if ($lower -match '\b(npci|aadhaar.*bank|bank.*seed|seeding)\b') {
            $rejectionReason = 'Aadhaar-bank NPCI seeding / DBT mapping issue'
        } elseif ($lower -match '\battendance\b') {
            $rejectionReason = 'Attendance percentage below threshold or unverified'
        } elseif ($lower -match '\b(income|caste)\b.*\b(mismatch|expired|invalid|wrong)\b') {
            $rejectionReason = 'Income or Caste certificate mismatch / expiry'
        } elseif ($lower -match '\bdefective\b') {
            $rejectionReason = 'Application marked Defective by Nodal Officer'
        }
    }

    if ($lower -match '\b((?:\d+|one|two|three|four|five|six|seven)\s+(?:days?|weeks?|months?))\b') {
        $duration = $Matches[1]
    }

    $isSecondYear = ($lower -match '\b(second[\s-]?year|2nd[\s-]?year|renewal)\b')
    $unknownReason = ($lower -match "(don't know|do not know|not sure|no idea|unknown|why it was rejected|reason not given)")

    return @{
        state           = $state
        district        = $district
        locality        = $locality
        schemeName      = $schemeName
        rejectionReason = $rejectionReason
        duration        = $duration
        isSecondYear    = $isSecondYear
        unknownReason   = $unknownReason
    }
}

function Search-CivicRecords {
    param(
        [object]$Database,
        [string]$InputText,
        [string]$Category = 'auto',
        [hashtable]$Details
    )

    $combinedQuery = $InputText
    if ($Details.schemeName) { $combinedQuery += " $($Details.schemeName)" }
    if ($Details.rejectionReason) { $combinedQuery += " $($Details.rejectionReason)" }
    if ($Details.state) { $combinedQuery += " $($Details.state)" }
    $lower = $combinedQuery.ToLower()

    $tokens = [regex]::Matches($lower, '[a-z0-9]+') | ForEach-Object { $_.Value } | Where-Object { $_.Length -ge 3 } | Select-Object -Unique

    $scored = @()
    foreach ($rec in $Database.records) {
        $score = 0

        # Keyword matches from database
        foreach ($kw in $rec.keywords) {
            $kwLower = ([string]$kw).ToLower()
            $escaped = [regex]::Escape($kwLower)
            if ($lower -match "\b$escaped\b") {
                if ($kwLower.Contains(' ')) {
                    $score += 14
                } else {
                    $score += 9
                }
            }
        }

        # Token overlap with title & department
        $haystack = "$($rec.title) $($rec.department)".ToLower()
        foreach ($tok in $tokens) {
            if ($haystack.Contains($tok)) {
                $score += 2
            }
        }

        # State relevance boost
        if ($Details.state -and $rec.state -and ($rec.state -ieq $Details.state)) {
            $score += 18
        } elseif ($rec.state -eq 'All India' -and $score -gt 0) {
            $score += 2
        }

        # Selected category alignment
        if ($Category -and $Category -ne 'auto') {
            if ($rec.categoryId -eq $Category) {
                $score += 6
            }
        }

        if ($score -gt 0) {
            $scored += [pscustomobject]@{
                record = $rec
                score  = $score
            }
        }
    }

    $ordered = $scored | Sort-Object -Property score -Descending
    $results = @($ordered | Select-Object -First 3)

    if ($results.Count -eq 0) {
        # Fallback within chosen category or general delayed-application record
        $fallbackPool = if ($Category -and $Category -ne 'auto') {
            @($Database.records | Where-Object { $_.categoryId -eq $Category } | Select-Object -First 2)
        } else {
            @($Database.records | Where-Object { $_.id -eq 'delayed-rejected-application' })
        }
        foreach ($fb in $fallbackPool) {
            $results += [pscustomobject]@{
                record = $fb
                score  = 1
            }
        }
    }

    return $results
}

function Build-FollowUpQuestions {
    param(
        [string]$PrimaryRecordId,
        [string]$CategoryId,
        [hashtable]$Details
    )

    $questions = @()

    if ($PrimaryRecordId -match 'scholarship') {
        if (-not $Details.state) {
            $questions += @{
                id          = 'state'
                label       = 'Which state is your college or school located in?'
                placeholder = 'e.g., Andhra Pradesh, Telangana, Maharashtra'
            }
        }
        if (-not $Details.schemeName) {
            $questions += @{
                id          = 'schemeName'
                label       = 'Which scholarship scheme did you apply under?'
                placeholder = 'e.g., AP Jnanabhumi / JVD, NSP Central Scholarship, State Post-Matric'
            }
        }
        if (-not $Details.rejectionReason) {
            $questions += @{
                id          = 'rejectionReason'
                label       = 'What rejection remark appears on your portal login (if visible)?'
                placeholder = 'e.g., Bank NPCI not seeded, attendance <75%, or "Not visible yet"'
            }
        }
    } elseif ($CategoryId -eq 'public_infrastructure') {
        if (-not $Details.state) {
            $questions += @{
                id          = 'state'
                label       = 'Which State are you located in?'
                placeholder = 'e.g., Andhra Pradesh, Karnataka, Delhi'
            }
        }
        if (-not $Details.district) {
            $questions += @{
                id          = 'district'
                label       = 'Which District?'
                placeholder = 'e.g., Guntur, Bengaluru Urban, Pune'
            }
        }
        if (-not $Details.locality) {
            $questions += @{
                id          = 'locality'
                label       = 'Which Municipality / Gram Panchayat & Ward or Locality?'
                placeholder = 'e.g., Tenali Municipality, Ward 12 / Gandhi Nagar'
            }
        }
    } elseif ($CategoryId -eq 'civic_services' -or $CategoryId -eq 'government_schemes') {
        if (-not $Details.state) {
            $questions += @{
                id          = 'state'
                label       = 'Which State does this service/application belong to?'
                placeholder = 'e.g., Andhra Pradesh, Uttar Pradesh, Tamil Nadu'
            }
        }
        if (-not $Details.district) {
            $questions += @{
                id          = 'district'
                label       = 'Which District or Block/Municipality?'
                placeholder = 'e.g., Visakhapatnam / Ward 4'
            }
        }
    }

    return $questions
}

function Invoke-VaksetuResolve {
    param(
        [string]$InputText,
        [string]$Category = 'auto',
        [hashtable]$Context = @{},
        [string]$Language = 'en-IN'
    )

    if ([string]::IsNullOrWhiteSpace($InputText)) {
        throw [System.ArgumentException]::new('Please speak or type your civic problem first.')
    }

    $trimmed = $InputText.Trim()
    if ($trimmed.Length -gt 2000) {
        throw [System.ArgumentException]::new("Input is too long ($($trimmed.Length) characters). Please keep it under 2000 characters.")
    }

    $db = Get-CivicDatabase
    $validCategories = @('auto', 'student_services', 'government_schemes', 'civic_services', 'public_infrastructure')
    $selectedCategory = if ([string]::IsNullOrWhiteSpace($Category) -or ($validCategories -notcontains $Category.ToLower())) {
        'auto'
    } else {
        $Category.ToLower()
    }

    $details = Extract-ContextDetails -Text $trimmed -UserContext $Context
    $scoredMatches = @(Search-CivicRecords -Database $db -InputText $trimmed -Category $selectedCategory -Details $details)

    $primaryEntry = $scoredMatches[0]
    $primaryRec = $primaryEntry.record
    $resolvedCategoryId = $primaryRec.categoryId
    $catMeta = $db.categories | Where-Object { $_.id -eq $resolvedCategoryId } | Select-Object -First 1
    $categoryName = if ($catMeta) { $catMeta.name } else { 'Civic Assistance' }

    $followUps = @(Build-FollowUpQuestions -PrimaryRecordId $primaryRec.id -CategoryId $resolvedCategoryId -Details $details)

    # Personalize authority & steps with verified user-provided context (without inventing data)
    $locationParts = @()
    if ($details.locality) { $locationParts += $details.locality }
    if ($details.district) { $locationParts += "$($details.district) District" }
    if ($details.state) { $locationParts += $details.state }
    $locationLabel = ($locationParts -join ', ')

    $authoritySummary = [string]$primaryRec.department
    if ($resolvedCategoryId -eq 'public_infrastructure' -and $locationLabel) {
        $authoritySummary = "Local Municipal Corporation / Municipality or Gram Panchayat Water & Engineering Wing covering $locationLabel (Fallback department: $($primaryRec.department))."
    } elseif ($details.state -and $primaryRec.state -eq 'All India') {
        $authoritySummary = "$($primaryRec.department) — $($details.state) State / District Office"
    }

    $steps = @()
    if ($details.schemeName) {
        $steps += "Selected scheme context: $($details.schemeName)."
    }
    if ($details.rejectionReason) {
        $steps += "Reported portal remark: $($details.rejectionReason) — prioritize fixing this exact item first."
    }
    if ($details.isSecondYear -and $primaryRec.id -match 'scholarship') {
        $steps += "Since this is a 2nd-year renewal/continuing student case, verify previous year promotion marks memo AND current year >=75% attendance submission by your college."
    }
    if ($locationLabel -and $resolvedCategoryId -eq 'public_infrastructure') {
        $steps += "Target location for complaint registration: $locationLabel."
    }
    foreach ($s in $primaryRec.resolutionSteps) {
        $steps += [string]$s
    }

    # Combine unique required documents & verified links from matched records
    $docsList = @()
    foreach ($d in $primaryRec.requiredDocuments) {
        $docsList += [string]$d
    }

    $grievanceList = @()
    foreach ($g in $primaryRec.grievanceProcedure) {
        $grievanceList += [string]$g
    }

    $linksMap = @{}
    $linksList = @()
    foreach ($m in $scoredMatches) {
        foreach ($lnk in $m.record.officialLinks) {
            if (-not $linksMap.ContainsKey($lnk.url)) {
                $linksMap[$lnk.url] = $true
                $linksList += @{
                    label    = [string]$lnk.label
                    url      = [string]$lnk.url
                    verified = [bool]$lnk.verified
                }
            }
        }
    }

    $matchedOut = @()
    foreach ($m in $scoredMatches) {
        $r = $m.record
        $matchedOut += @{
            id                     = [string]$r.id
            title                  = [string]$r.title
            categoryId             = [string]$r.categoryId
            dataLabel              = [string]$r.dataLabel
            state                  = [string]$r.state
            department             = [string]$r.department
            eligibility            = @($r.eligibility | ForEach-Object { [string]$_ })
            requiredDocuments      = @($r.requiredDocuments | ForEach-Object { [string]$_ })
            commonRejectionReasons = @($r.commonRejectionReasons | ForEach-Object { [string]$_ })
            localAuthorityExamples = if ($r.localAuthorityExamples) { @($r.localAuthorityExamples | ForEach-Object { [string]$_ }) } else { @() }
            officialLinks          = @($r.officialLinks | ForEach-Object { @{ label = [string]$_.label; url = [string]$_.url; verified = [bool]$_.verified } })
            matchScore             = [int]$m.score
        }
    }

    $problemSummary = "$($primaryRec.title)"
    if ($locationLabel) {
        $problemSummary += " ($locationLabel)"
    } elseif ($details.state) {
        $problemSummary += " ($($details.state))"
    }

    $copyLines = @(
        "VAKSETU - Civic Resolution Plan",
        "Problem Identified: $problemSummary",
        "Category: $categoryName",
        "Relevant Authority: $authoritySummary",
        "",
        "Resolution Steps:"
    )
    for ($i = 0; $i -lt $steps.Count; $i++) {
        $copyLines += "$($i + 1). $($steps[$i])"
    }
    $copyLines += ""
    $copyLines += "Required Documents / Details:"
    foreach ($doc in $docsList) {
        $copyLines += "- $doc"
    }
    $copyLines += ""
    $copyLines += "Grievance & Escalation:"
    foreach ($g in $grievanceList) {
        $copyLines += "- $g"
    }
    $copyLines += ""
    $copyLines += "Verified Official Portals:"
    foreach ($l in $linksList) {
        $copyLines += "- $($l.label): $($l.url)"
    }
    $copyLines += ""
    $copyLines += "Note: Demonstration guidance powered by Vaksetu local civic database. Vaksetu does not check private government status."

    return @{
        ok                = $true
        disclaimer        = [string]$db.metadata.disclaimer
        language          = $Language
        problem           = @{
            categoryId       = $resolvedCategoryId
            categoryName     = $categoryName
            summary          = $problemSummary
            extractedDetails = $details
        }
        followUpQuestions = $followUps
        matchedRecords    = $matchedOut
        resolutionPlan    = @{
            authoritySummary   = $authoritySummary
            steps              = $steps
            requiredDocuments  = $docsList
            grievanceEscalation = $grievanceList
            officialLinks      = $linksList
        }
        copyableSummary   = ($copyLines -join "`n")
    }
}
