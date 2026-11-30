# Vaksetu Response Generator (Zero-dependency, offline rule + template engine)
# Transforms spoken or typed requests into structured, ready-to-copy written outputs.

function Clean-SpokenText {
    param([string]$Text)

    if ([string]::IsNullOrWhiteSpace($Text)) {
        return ""
    }

    $cleaned = $Text.Trim()
    # Collapse repeated whitespace
    $cleaned = [regex]::Replace($cleaned, '\s+', ' ')

    # Remove common leading conversational filler phrases
    $fillerPatterns = @(
        '^(?i)(hey\s+vaksetu|ok\s+vaksetu|hello|hi|please|kindly)\s*,?\s*',
        '^(?i)(can you|could you|would you|please)\s+(write|draft|create|make|send|generate|prepare|compose)\s+(a|an|me a|me an)?\s*',
        '^(?i)(i want to|i need to|help me)\s+(write|draft|send|make|compose)\s+(a|an)?\s*'
    )
    foreach ($pattern in $fillerPatterns) {
        $next = [regex]::Replace($cleaned, $pattern, '').Trim()
        if ($next.Length -ge 3) {
            $cleaned = $next
        }
    }

    # Capitalize first character
    if ($cleaned.Length -gt 0) {
        $cleaned = $cleaned.Substring(0, 1).ToUpper() + $cleaned.Substring(1)
    }

    return $cleaned
}

function Extract-TimeHint {
    param([string]$LowerText)

    if ($LowerText -match '\b(today|aaj)\b') { return 'today' }
    if ($LowerText -match '\b(tomorrow|kal)\b') { return 'tomorrow' }
    if ($LowerText -match '\b(day after tomorrow|parso)\b') { return 'the day after tomorrow' }
    if ($LowerText -match '\b(this week|is hafte)\b') { return 'this week' }
    if ($LowerText -match '\b(next week|agle hafte)\b') { return 'next week' }
    if ($LowerText -match '\b(\d+\s+days?)\b') { return $Matches[1] }
    if ($LowerText -match '\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b') {
        $day = $Matches[1]
        return ($day.Substring(0,1).ToUpper() + $day.Substring(1))
    }
    return ''
}

function Extract-AmountHint {
    param([string]$Text)

    if ($Text -match '(?i)(?:rs\.?|inr|\u20B9)\s*([0-9,]+(?:\.[0-9]{1,2})?)') {
        return "Rs. $($Matches[1])"
    }
    if ($Text -match '(?i)([0-9,]+(?:\.[0-9]{1,2})?)\s*(?:rupees|rs\.?|inr)') {
        return "Rs. $($Matches[1])"
    }
    return ''
}

function Detect-Intent {
    param([string]$LowerText)

    if ($LowerText -match '\b(leave|absent|sick|fever|unwell|half[\s-]?day|holiday|chutti|bimar|tabiyat|vacation|off tomorrow|off today)\b') {
        return 'leave'
    }
    if ($LowerText -match '\b(complaint|issue|broken|not working|water supply|electricity|power cut|pothole|garbage|internet|broadband|wifi|network|refund|damaged|delay|paani|bijli|kharab|shikayat)\b') {
        return 'complaint'
    }
    if ($LowerText -match '\b(payment|pay|invoice|bill|rent|fee|fees|dues|pending|reminder|amount|rupees|rs\.?|upi|paisa|udhar|kiraya)\b') {
        return 'payment'
    }
    if ($LowerText -match '\b(meeting|appointment|schedule|reschedule|doctor|clinic|interview|call at|slot|visit|time|baje)\b') {
        return 'appointment'
    }
    if ($LowerText -match '\b(list|grocery|groceries|buy|shopping|checklist|todo|to-do|tasks|items|pack|errands|samaan|sabzi)\b') {
        return 'checklist'
    }
    if ($LowerText -match '\b(late|running late|stuck in traffic|reach in|delayed|on my way|on the way|traffic)\b') {
        return 'delay'
    }
    if ($LowerText -match '\b(thank|thanks|grateful|appreciate|congratulations|congrats|birthday|wish|invite|invitation|dhanyawad)\b') {
        return 'greeting'
    }
    return 'general'
}

function Split-ListItems {
    param([string]$Text)

    $body = [regex]::Replace($Text, '(?i)^.*?\b(?:buy|get|bring|list|pack|items|groceries|tasks|for|include|includes)\b\s*:?\s*', '')
    if ([string]::IsNullOrWhiteSpace($body)) {
        $body = $Text
    }
    $parts = [regex]::Split($body, '\s*(?:,|\band\b|\baur\b|;|\n)\s*') | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }
    $items = @()
    foreach ($p in $parts) {
        $item = $p.Trim(' ', '.', '-', '*')
        if ($item.Length -gt 0) {
            $item = $item.Substring(0, 1).ToUpper() + $item.Substring(1)
            $items += $item
        }
    }
    return $items
}

function Format-ChecklistOutput {
    param(
        [string]$Title,
        [string[]]$Items,
        [string]$Note
    )

    $lines = @("$Title", "")
    foreach ($item in $Items) {
        $lines += "[ ] $item"
    }
    if (-not [string]::IsNullOrWhiteSpace($Note)) {
        $lines += ""
        $lines += "Note: $Note"
    }
    return ($lines -join "`n")
}

function Invoke-VaksetuGenerate {
    param(
        [string]$InputText,
        [string]$Format = 'auto',
        [string]$Language = 'en-IN'
    )

    if ([string]::IsNullOrWhiteSpace($InputText)) {
        throw [System.ArgumentException]::new("Please provide some spoken or typed text first.")
    }

    $trimmed = $InputText.Trim()
    if ($trimmed.Length -gt 2000) {
        throw [System.ArgumentException]::new("Input is too long ($($trimmed.Length) characters). Please keep it under 2000 characters.")
    }

    $validFormats = @('auto', 'message', 'formal', 'checklist')
    if ([string]::IsNullOrWhiteSpace($Format) -or ($validFormats -notcontains $Format.ToLower())) {
        $Format = 'auto'
    } else {
        $Format = $Format.ToLower()
    }

    $cleaned = Clean-SpokenText -Text $trimmed
    $lower = $trimmed.ToLower()
    $intent = Detect-Intent -LowerText $lower
    $timeHint = Extract-TimeHint -LowerText $lower
    $amountHint = Extract-AmountHint -Text $trimmed

    $effectiveFormat = $Format
    if ($effectiveFormat -eq 'auto') {
        if ($intent -eq 'complaint') {
            $effectiveFormat = 'formal'
        } elseif ($intent -eq 'checklist') {
            $effectiveFormat = 'checklist'
        } else {
            $effectiveFormat = 'message'
        }
    }

    $title = "Written Response"
    $categoryLabel = "General Request"
    $output = ""
    $tips = @()

    switch ($intent) {
        'leave' {
            $categoryLabel = "Leave / Absence Request"
            $when = if ($timeHint) { $timeHint } else { "tomorrow" }
            $reason = "due to personal reasons"
            if ($lower -match '\b(sick|fever|unwell|cold|headache|doctor|health|bimar|tabiyat)\b') {
                $reason = "as I am feeling unwell"
            } elseif ($lower -match '\b(family|wedding|function|emergency|urgent|home)\b') {
                $reason = "due to an urgent family matter"
            }

            if ($effectiveFormat -eq 'formal') {
                $title = "Formal Leave Application"
                $output = @"
Subject: Leave Request for $when

Dear Sir/Madam,

I am writing to request leave for $when $reason. I will ensure my pending tasks are updated and will stay reachable on phone in case of anything urgent.

Kindly grant me leave for $when.

Thank you,
[Your Name]
"@
            } elseif ($effectiveFormat -eq 'checklist') {
                $title = "Leave Preparation Checklist"
                $output = Format-ChecklistOutput -Title "Before Taking Leave ($when)" -Items @(
                    "Send leave message to manager / teacher",
                    "Hand over urgent tasks or status updates",
                    "Set out-of-office or availability note if needed",
                    "Follow up once back"
                ) -Note "Original request: $cleaned"
            } else {
                $title = "Leave Message"
                $output = "Hi, I won't be able to come in $when $reason. I'll make sure to catch up on any pending work once I'm back. Please let me know if anything urgent comes up. Thank you!"
            }
            $tips = @("Add your name or specific dates before sending.", "Switch to 'Formal' if emailing HR or a college office.")
        }

        'complaint' {
            $categoryLabel = "Complaint / Service Issue"
            $issueSummary = $cleaned.TrimEnd('.')
            $when = if ($timeHint) { " since $timeHint" } else { "" }

            if ($effectiveFormat -eq 'formal') {
                $title = "Formal Complaint Draft"
                $output = @"
Subject: Request to Resolve Service Issue

Respected Sir/Madam,

I would like to bring the following issue to your notice${when}:
$issueSummary.

This has been causing inconvenience, and I request you to please look into the matter and resolve it at the earliest. Please share a reference number or update once action is initiated.

Location / Account Details: [Add address, phone, or consumer ID]

Thank you,
[Your Name]
[Your Phone Number]
"@
            } elseif ($effectiveFormat -eq 'checklist') {
                $title = "Complaint Action Checklist"
                $output = Format-ChecklistOutput -Title "Steps to Report & Track Issue" -Items @(
                    "Note exact details: $issueSummary",
                    "Attach photo, bill, or order/consumer ID",
                    "Submit complaint via helpline, WhatsApp, or portal",
                    "Save the complaint/ticket reference number"
                ) -Note "Follow up if unresolved within 48 hours."
            } else {
                $title = "Complaint Message"
                $output = "Hello, I am facing an issue${when}: $issueSummary. Could you please look into this and help resolve it at the earliest? My details/ID: [Add ID or Address]. Thank you."
            }
            $tips = @("Fill in your address, order ID, or consumer number.", "Attach a screenshot or photo if sending on WhatsApp.")
        }

        'payment' {
            $categoryLabel = "Payment Reminder"
            $amountText = if ($amountHint) { " of $amountHint" } else { "" }
            $whenText = if ($timeHint) { " (due $timeHint)" } else { "" }

            if ($effectiveFormat -eq 'formal') {
                $title = "Formal Payment Reminder"
                $output = @"
Subject: Polite Payment Reminder$amountText

Dear [Recipient Name],

I hope you are doing well. This is a gentle reminder regarding the pending payment$amountText$whenText.

Request Details: $cleaned

Please let me know once the transfer is completed or if you need any additional details from my side.

Best regards,
[Your Name]
[UPI ID / Bank Details]
"@
            } elseif ($effectiveFormat -eq 'checklist') {
                $title = "Payment Follow-Up Checklist"
                $output = Format-ChecklistOutput -Title "Payment Tracking Steps" -Items @(
                    "Confirm pending amount$amountText",
                    "Send polite reminder with UPI ID or invoice",
                    "Verify receipt in bank/UPI app",
                    "Send payment confirmation receipt"
                ) -Note $cleaned
            } else {
                $title = "Polite Payment Reminder"
                $output = "Hi [Name], hope you're doing well! Just a gentle reminder regarding the pending payment$amountText$whenText. Please let me know once done, or share if you need my UPI/account details again. Thank you!"
            }
            $tips = @("Add the recipient's name and your UPI ID or QR.", "Verify the amount before sending.")
        }

        'appointment' {
            $categoryLabel = "Appointment / Schedule"
            $whenText = if ($timeHint) { " for $timeHint" } else { "" }

            if ($effectiveFormat -eq 'formal') {
                $title = "Appointment Request"
                $output = @"
Subject: Appointment / Meeting Request$whenText

Dear [Name],

I am writing to request or confirm an appointment$whenText regarding: $cleaned.

Please let me know if this timing works for you or suggest an alternative slot that is convenient.

Regards,
[Your Name]
[Phone Number]
"@
            } elseif ($effectiveFormat -eq 'checklist') {
                $title = "Meeting / Appointment Prep"
                $output = Format-ChecklistOutput -Title "Appointment Checklist$whenText" -Items @(
                    "Confirm date, time, and location/link",
                    "Carry required ID, documents, or notes",
                    "Leave 15 minutes early / test call link",
                    "Send confirmation message beforehand"
                ) -Note $cleaned
            } else {
                $title = "Appointment Message"
                $output = "Hi [Name], I'd like to schedule/confirm our meeting$whenText ($cleaned). Please let me know if this works for you or what time suits you best. Thanks!"
            }
            $tips = @("Specify exact time (e.g., 4:30 PM) before sending.")
        }

        'checklist' {
            $categoryLabel = "Checklist / Action List"
            $items = Split-ListItems -Text $cleaned
            if ($items.Count -eq 0) {
                $items = @($cleaned)
            }

            if ($effectiveFormat -eq 'message') {
                $title = "Shareable List Message"
                $bulletLines = ($items | ForEach-Object { "- $_" }) -join "`n"
                $output = "Hi, here is the list:`n$bulletLines`n`nPlease let me know if anything else needs to be added."
            } elseif ($effectiveFormat -eq 'formal') {
                $title = "Structured Item Summary"
                $bulletLines = ($items | ForEach-Object { "- $_" }) -join "`n"
                $output = "Subject: Action & Item List`n`nHello,`n`nPlease find the required items listed below:`n$bulletLines`n`nThank you,`n[Your Name]"
            } else {
                $title = "Ready-to-Use Checklist"
                $output = Format-ChecklistOutput -Title "Action Checklist ($($items.Count) items)" -Items $items -Note ""
            }
            $tips = @("Tap Copy to paste directly into WhatsApp, Notes, or Keep.")
        }

        'delay' {
            $categoryLabel = "Delay / Running Late Update"
            if ($effectiveFormat -eq 'formal') {
                $title = "Delay Notification"
                $output = @"
Subject: Running Slightly Behind Schedule

Dear [Name],

I apologize for the inconvenience, but I am running a little late ($cleaned). I will reach as soon as possible and keep you updated.

Thank you for your patience,
[Your Name]
"@
            } elseif ($effectiveFormat -eq 'checklist') {
                $title = "Quick Update Steps"
                $output = Format-ChecklistOutput -Title "Delay Update" -Items @(
                    "Inform the person waiting right away",
                    "Share updated ETA",
                    "Send quick message upon arrival"
                ) -Note $cleaned
            } else {
                $title = "Quick Delay Update"
                $output = "Hi [Name], sorry for the delay — I'm on my way ($cleaned). Will reach as soon as possible. Thanks for waiting!"
            }
            $tips = @("Add your estimated arrival time (e.g., 'in 15 mins').")
        }

        'greeting' {
            $categoryLabel = "Greeting / Note"
            if ($effectiveFormat -eq 'formal') {
                $title = "Warm Note / Greeting"
                $output = @"
Subject: Warm Wishes & Note

Dear [Name],

$cleaned.

Wishing you all the very best!

Warm regards,
[Your Name]
"@
            } elseif ($effectiveFormat -eq 'checklist') {
                $title = "Note Summary"
                $output = Format-ChecklistOutput -Title "Greeting / Event Notes" -Items @(
                    $cleaned,
                    "Personalize with recipient's name",
                    "Send via WhatsApp or Email"
                ) -Note ""
            } else {
                $title = "Friendly Greeting Message"
                $output = "Hi [Name]! $cleaned. Wishing you a wonderful time ahead!"
            }
            $tips = @("Personalize '[Name]' before sending.")
        }

        default {
            $categoryLabel = "Smart Draft"
            $sentences = [regex]::Split($cleaned, '(?<=[.!?])\s+') | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }
            if ($sentences.Count -eq 0) { $sentences = @($cleaned) }

            if ($effectiveFormat -eq 'formal') {
                $title = "Polished Formal Draft"
                $body = ($sentences -join " ")
                if ($body -notmatch '[.!?]$') { $body += "." }
                $output = @"
Subject: Regarding Your Request

Dear Sir/Madam,

$body

Please let me know if any additional information is needed from my side.

Thank you,
[Your Name]
"@
            } elseif ($effectiveFormat -eq 'checklist') {
                $title = "Action Summary"
                $items = Split-ListItems -Text $cleaned
                if ($items.Count -le 1) {
                    $items = @($cleaned, "Review details and confirm recipient", "Send or save for follow-up")
                }
                $output = Format-ChecklistOutput -Title "Action Steps" -Items $items -Note ""
            } else {
                $title = "Polished Message"
                $body = ($sentences -join " ")
                if ($body -notmatch '[.!?]$') { $body += "." }
                $output = "Hi, $body Please let me know what you think. Thanks!"
            }
            $tips = @("Try switching between Message, Formal, and Checklist to reshape this draft.")
        }
    }

    return @{
        ok = $true
        title = $title
        category = $categoryLabel
        intent = $intent
        format = $effectiveFormat
        language = $Language
        cleanedInput = $cleaned
        output = $output.Trim()
        tips = $tips
    }
}
