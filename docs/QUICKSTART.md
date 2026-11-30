# Vaksetu Quickstart Guide

## Requirements
- Windows with built-in PowerShell (no Node.js, Python, Docker, or API keys required).
- Google Chrome or Microsoft Edge recommended for built-in Speech-to-Text microphone input.
  (Other browsers still work using the text input box.)

## How to Run Locally
1. Double-click `start.bat`, or run in PowerShell from the project root:
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File .\backend\server.ps1 -Port 8080
   ```
2. Open **http://localhost:8080** in Google Chrome or Microsoft Edge.
3. Tap the **Microphone** button, allow mic access when prompted, and speak your request — or type directly in the text box.
4. Pick an output style (**Auto**, **WhatsApp / SMS**, **Formal Letter**, or **Checklist**) and click **Generate Written Output**.
5. Click **Copy Output** to copy the ready-to-send result.

## Project Files
- `frontend/index.html`, `frontend/styles.css`, `frontend/app.js` — Mobile-friendly UI, Web Speech API voice input, text fallback, copy button, and error handling.
- `backend/server.ps1` — Zero-dependency local HTTP server serving `frontend/` and `/api/health`, `/api/generate`.
- `backend/generator.ps1` — Offline request cleaner, intent detector, and structured response generator.
- `start.bat` — One-click Windows launcher.
