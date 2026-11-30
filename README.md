# VAKSETU — Voice-First Civic Assistance Platform for India

**Your Voice. Your Rights. Your Solution.**

Vaksetu helps Indian citizens understand government schemes, access public services, resolve rejected applications and report public infrastructure problems — through simple voice or text interaction.

---

## Who It Serves
Students · Farmers · Women · Senior Citizens · General Citizens · Rural & Semi-Urban Communities

---

## Four Core Categories

| # | Category | What it covers |
|---|----------|---------------|
| A | **Student Services** | Scholarship rejection, eligibility, fee reimbursement, education certificates |
| B | **Government Schemes** | Pensions, ration card, PMAY housing, PM-KISAN, women & child welfare |
| C | **Civic Services** | Birth/death/caste/income certificates, delayed or rejected applications, RTI |
| D | **Public Infrastructure** | Water outage, potholes, broken streetlights, drainage, waste management |

---

## How It Works

1. User selects a category (optional) or explains their problem by **voice or text**.
2. Vaksetu identifies the problem and searches its **structured local demonstration database**.
3. Targeted follow-up questions are asked only when essential location or scheme details are missing.
4. A **practical resolution plan** is generated with authority routing, required documents, grievance steps and verified official links.
5. The plan can be **copied or shared** directly.

---

## Priority Demonstration Workflows

### Workflow 1 — Scholarship Rejection (Andhra Pradesh)
**Input:** *"My scholarship application was rejected. I am a second-year college student from Andhra Pradesh. I don't know why it was rejected."*

**Output:** Identifies AP Jnanabhumi / JVD scholarship, lists 6 common rejection reasons (NPCI bank seeding, attendance, caste/income mismatch etc.), provides 6-step resolution plan, follow-up questions for scheme name & rejection remark, 3 verified official links (jnanabhumi.ap.gov.in, scholarships.gov.in, pgportal.gov.in).

### Workflow 2 — Water Supply Outage
**Input:** *"There has been no water supply in my locality for three days. What should I do?"*

**Output:** Identifies water supply interruption, asks for state, district and locality to route to correct authority, provides 5-step resolution plan (municipal ward office, tanker request, complaint tracking, escalation path), 3 verified links (mohua.gov.in, jaljeevanmission.gov.in, pgportal.gov.in).

---

## Running Locally (No Docker, No API Keys)

### Requirements
- Windows with PowerShell 5.1+ (built-in on Windows 10/11)
- Google Chrome or Microsoft Edge (for voice/microphone input)

### Start
```
Double-click start.bat
```
Or from PowerShell:
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\backend\server.ps1 -Port 8080
```
Then open **http://localhost:8080** in Chrome or Edge.

---

## Running with Docker

### Build & Run (one command)
```bash
docker compose up --build
```
Then open **http://localhost:8080**.

### Stop
```bash
docker compose down
```

### Docker Requirements
- Docker Desktop (or Docker Engine on Linux)
- No API keys or internet services required at runtime

---

## Project Structure

```
vaksetu/
├── backend/
│   ├── server.ps1          # Cross-platform HTTP server (Windows & Docker/Linux)
│   └── generator.ps1       # Civic search engine & resolution plan builder
├── data/
│   └── civic_database.json # Structured local demonstration database (14 records)
├── frontend/
│   ├── index.html          # Civic UI with 4 category cards + voice/text input
│   ├── styles.css          # Mobile-first responsive CSS
│   └── app.js              # Voice recognition, DB search, resolution renderer
├── docs/
│   └── QUICKSTART.md
├── Dockerfile
├── docker-compose.yml
├── start.bat               # Windows one-click launcher
└── README.md
```

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Server health check |
| GET | `/api/categories` | Returns 4 civic categories |
| POST | `/api/resolve` | Main endpoint: accepts `{text, category, context, language}`, returns resolution plan |
| GET | `/` | Serves the frontend |

---

## Data Transparency

- The local database (`data/civic_database.json`) is a **structured demonstration dataset** for hackathon purposes.
- Official portal links (marked **Verified Official Portal**) point to authentic Indian government websites.
- Vaksetu does **not** connect to or simulate private government databases.
- Vaksetu does **not** invent a citizen's personal application status.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | PowerShell 7 (cross-platform, zero dependencies) |
| Frontend | Vanilla HTML5 + CSS3 + JavaScript (Web Speech API) |
| Database | Structured JSON (local, offline) |
| Container | Docker with official `mcr.microsoft.com/powershell` image |

No Node.js. No Python. No paid APIs. No internet at runtime.
