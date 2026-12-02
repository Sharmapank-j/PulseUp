# PulseUp Clinical Career OS — Comprehensive Scopes & Architecture Report

> **System:** PulseUp — AI-Powered Career Operating System for Indian Healthcare Professionals  
> **Repository:** `https://github.com/Sharmapank-j/PulseUp.git`  
> **Production Deployment:** Direct static SPA hosting on `webapp/dist` (`netlify.toml`)  
> **Report Version:** 2.0 (Post-UI Redesign, AgentX Android Edge & Gemini 3.8 Flash Release)

---

## 1. Executive Summary & System Scope

PulseUp delivers a dual-mode clinical career ecosystem built specifically for Indian medical undergraduates (MBBS), Compulsory Rotating Medical Interns (CRMI), postgraduate residents (MD/MS/DNB), and practitioners:

1. **Production React + Vite Web Application (`webapp/`):** A 10-workstation clinical telemetry workspace featuring unified dark ("ICU Night Console") and light ("Daytime White-Coat") themes, ECharts visual analytics, localStorage persistence, an interactive **Clinical Practice & System Scopes Report** workstation (`ScopesReportView.jsx`), and the **medimind.ai** multi-backend clinical copilot.
2. **Self-Contained Offline Browser Prototype (`prototype/index.html`):** Zero-dependency single-file HTML/CSS/JS prototype implementing all 8 core clinical workstations, Command Palette (`Ctrl+K` / `Cmd+K`), and offline-safe interaction engines.
3. **Curated Indian Medical Opportunities Database (`research/`):** 68 verified records across 5 statutory and academic categories stored in both human-readable Markdown (`research/medical_events_database.md`) and strictly schema-validated JSON (`research/seed_data.json`).

```mermaid
flowchart TD
    subgraph UILayer ["1. Redesigned Clinical Telemetry UI (webapp/)"]
        Shell["App Shell: Obsidian / White-Coat Themes + WorkstationHeader"]
        Cockpit["Career Cockpit + ECharts + Sparkline KPIs"]
        Workstations["Research Hub · Goal Spaces · AETCOM · Mentorship · Campus · Opps · Passport"]
        ScopesUI["Clinical Practice & System Scopes Report (ScopesReportView)"]
    end

    subgraph AILayer ["2. Zero-Proxy 3-Tier AI Engine (aiService.js)"]
        Gemini["Tier 1: Direct Client Fetch -> Gemini 3.8 Flash / Lite / 4 Argon"]
        Cloud["Tier 1B: Groq · OpenRouter · DeepSeek · OpenAI (BYO Key)"]
        AgentX["Tier 2: AgentX Serve Android Edge (port 8080 · medimind-v2-q5_k_m)"]
        LocalKB["Tier 3: Instant Offline ICMR / NMC Clinical Reference"]
    end

    subgraph DataQA ["3. Statutory Data & 96-Check QA Scope"]
        SeedDB["68 Bharat Medical Opportunities (seed_data.json)"]
        Tests["46 E2E Tests + 43 Schema Fuzz Vectors + 7 AI Protocol Tests"]
    end

    Shell --> Cockpit
    Shell --> Workstations
    Shell --> ScopesUI
    Workstations <--> AILayer
    ScopesUI --> SeedDB
    ScopesUI --> AILayer
    DataQA --> ScopesUI
```

---

## 2. UI, Interface & Appearance Redesign Scope

### 2.1 Visual Design System Unification
Previous iterations mixed inconsistent gradient schemes (blue-to-purple-to-pink chatbot headers vs. emerald ecosystem surfaces) and contained uncompiled Tailwind v4 utilities inside a Tailwind v3.4 project (`shadow-xs`, `p-4.5`, `py-0.2`, `rounded-xs`, `z-15`, `z-1`, `animate-fadeIn`, `animate-slideRight`, `no-scrollbar`, `bg-emerald`).

**Redesign Corrections Applied:**
- **Tailwind Configuration (`webapp/tailwind.config.js`):** Removed the `emerald` key override that masked Tailwind's full `50–950` emerald scale; registered native `fadeIn` and `slideRight` keyframe animations; calibrated obsidian canvas tokens (`#060A13`, `#0C1220`, `#11192B`, `#162036`).
- **Surface Precision (`webapp/src/index.css`):** Upgraded `.clinical-card` with specular top inset highlights and crisp hairline borders (`1px solid rgba(255,255,255,0.075)` dark / `rgba(226,232,240,0.95)` light), radial perimeter glows, `tabular-nums` alignment on all `.font-mono` clinical metrics, and `@media print` dossier styling.
- **Shared Architectural Header (`webapp/src/components/common/WorkstationHeader.jsx`):** Extracted duplicate card-banner code across 7 workstation views into one parameterized component with accent themes (`emerald`, `blue`, `amber`, `purple`), compact stat dividers, and icon alignment.
- **Vector Icon Discipline:** Replaced scattered Unicode emojis inside dashboard chrome with Lucide vector icons and SVG sparklines (`KpiCard.jsx`, `CareerBoardView.jsx`, `GoalSpacesView.jsx`, `OpportunitiesView.jsx`).
- **Interactive Media & Pipeline Enhancements:**
  - `MentorshipView.jsx`: Wired audio memo playback to a real 1-second `setInterval` timer (`0:00`–`1:48`) with interactive waveform seek scrubbing.
  - `ResearchHubView.jsx`: Converted static pipeline steps into clickable stage buttons displaying stage-specific CTRI/IEC/STROBE deliverables.
  - `CampusView.jsx`: Redesigned the 4 National Medical Fest banners with dot-matrix architectural headers, location badges, and registration state toggling.
  - `AiChatbot.jsx` & `ChatbotSpaceView.jsx`: Unified under PulseUp's Emerald-to-Cyan clinical palette and fixed stale model badge labels.

---

## 3. Functional Workstation Scope Matrix (10 Active Workstations)

| # | Workstation ID | Component File | Functional Scope & Primary Capability | Regulatory / Standards Alignment |
|---|---|---|---|---|
| 1 | `dashboard` | `CareerBoardView.jsx` | Asymmetric command hero, Career Score ring (`785/1000`), sparkline KPIs, ECharts 5-Axis Competency Radar & Category Bar Chart, Goal Spaces dock | NMC Phase IV Readiness, 7th CPC highlights |
| 2 | `chatbot` | `ChatbotSpaceView.jsx` + `AiChatbot.jsx` | Multi-thread localStorage chat history, clinical mode selector, `<think>` edge reasoning blocks, BYO key cloud & Android edge routing | Educational & career reference boundaries |
| 3 | `research` | `ResearchHubView.jsx` | 6-stage interactive Manuscript Pipeline, CRediT Authorship Matrix with SHA-256 consensus lock, peer bounties, Anti-Predatory Journal Shield | ICMJE authorship guidelines, UGC-CARE whitelist |
| 4 | `goalspaces` | `GoalSpacesView.jsx` | 6 multi-center clinical spaces, drag/move Kanban board (`To Do` / `In Review` / `Completed`), persistent team thread + clinical reference responder, File Vault | HIPAA Safe Harbor PHI scrubbing, STROBE Item 13 |
| 5 | `aetcom` | `AetcomView.jsx` | 22/27 NMC CBME logbook, interactive branching bedside simulators (SPIKES, Casualty Mob De-escalation, Emergency Laparotomy Consent), 50-word Reflective Journal | NMC AETCOM Modules 3.1/3.3/4.1/4.4, *Samira Kohli (2008)* SC Doctrine |
| 6 | `mentorship` | `MentorshipView.jsx` | Async SBAR ticket triage composer, real-time playable voice memo waveform (`1:48`), verified faculty directory with SLA & escrow controls | Standardized hospital SBAR protocol, 48–72h SLA |
| 7 | `campus` | `CampusView.jsx` | Multi-unit cascade countdown timer, 5-question National Med-Q clinical spotter arena with textbook rationales, 4 medical college fests, quiz history log | Nelson 21st, Harrison 21st, ATLS 10th, Goodman & Gilman 14th, Williams 26th |
| 8 | `opportunities` | `OpportunitiesView.jsx` | Filterable/searchable 68-entry Bharat catalog, split-pane inspector drawer, deadline urgency tags, 1-Click Apply with multi-stage application tracker | 7th CPC Level 10 pay scales, ICMR-STS, WFME/ECFMG |
| 9 | `identity` | `PassportView.jsx` | Practitioner smartcard, editable NMC & ABDM credentials, 3-node career timeline, live `localStorage` procedure e-Logbook, printable ERAS/NMC CV modal | NMC Registration, ABDM HPR ID, DigiLocker verification |
| 10 | `scopes` | `ScopesReportView.jsx` | Interactive Clinical Scope, Procedural Privileges (`Independent`/`Supervised`/`Logged`), 3-Tier AI Inference Audit, 68-Entry Dataset & 96-Check QA Scope + `.md`/Print Export | End-to-end clinical & engineering traceability |

---

## 4. AI Engine, Gemini 3.8 Flash & AgentX Edge Architecture Scope

PulseUp enforces a **pure direct client-to-provider model** with **zero borrowed serverless proxy middleware** (all legacy Netlify `/api/proxy` functions and proxy redirects were permanently removed):

1. **Tier 1 — Direct Cloud Inference (User-Supplied Credentials Only):**
   - **Google Gemini Series:** Native direct HTTPS calls to `generativelanguage.googleapis.com/v1beta/models/{model}:generateContent` supporting `gemini-3.8-flash` (recommended flagship), `gemini-3.8-flash-lite`, `gemini-3.5-flash-lite`, and `gemini-4-argon`. Legacy cached IDs (`1.5-*`, `2.0-*`, `2.5-*`) auto-upgrade via `normalizeGeminiModel()`.
   - **OpenAI-Compatible Cloud Providers:** Built-in presets for **Groq Cloud** (`llama-3.3-70b-versatile`), **OpenRouter** (`google/gemini-3.8-flash`), **DeepSeek** (`deepseek-chat` / `deepseek-reasoner`), and **OpenAI** (`gpt-4o-mini`), normalized by `resolveChatEndpoint()` and `buildCloudHeaders()`.
2. **Tier 2 — AgentX Android Edge Inference Gateway:**
   - Pre-configured OpenAI-compatible edge preset targeting on-device Android Ktor CIO inference on port `8080` via USB ADB tunnel (`adb forward tcp:8080 tcp:8080`) or direct Wi-Fi LAN (`http://10.212.66.224:8080/v1`), supporting `medimind-v2-q5_k_m`, `biomistral-7b`, and `deepseek-r1-1.5b` alongside `<think>` reasoning block extraction (`formatReasoningText`) and SSE stream accumulation.
3. **Tier 3 — Honest Offline Clinical Knowledge Base:**
   - Removed the synthetic 12ms `setInterval` fake streaming facade (`simulateStreamResponse`) and dead `scriptedResponse` code. When no external model key is configured, `getLocalClinicalGuidance()` returns immediate, transparent reference algorithms clearly badged as `Local Knowledge Base (ICMR / NMC Curated)`.

---

## 5. Indian Medical Research Dataset Scope (`research/`)

| Category | Count | Quota Requirement | Verification Highlights |
|---|---:|---:|---|
| Category A: Medical College Fests | 14 | >= 12 | AIIMS Pulse, AFMC Silhouettes, CMC Pegasus, JIPMER Spandan, MAMC Synapse, KGMU Rhapsody |
| Category B: National Quizzes & Competitions | 12 | >= 10 | IAP Pediatric Quiz, NNF Neonatal Quiz, Torrent TYSA, CSI YIA, RSSDI Diabetes Quiz |
| Category C: Clinical Certifications & Exams | 22 | >= 20 | BLS/ACLS/ATLS/PALS, USMLE Steps 1/2 CK/3 (with Indian MBBS ECFMG/WFME compliance), MRCP, PLAB |
| Category D: Government Research Grants | 10 | >= 8 | ICMR-STS (documents INR 10,000/month / INR 20,000 total stipend), ICMR-JRF, DBT BioCARE, DST INSPIRE |
| Category E: Observerships & Clinical Electives | 10 | >= 8 | TMC Mumbai, NIMHANS, SGPGIMS, AIIMS Electives, Sankara Nethralaya, PGIMER Chandigarh |
| **Total Verified Catalog Records** | **68** | **>= 58** | **100% schema purity, 57 unique official domains, 0 null/negative/XSS defects** |

---

## 6. Verification & Quality Assurance Scope

All automated test suites run cleanly with zero skipped assertions:

| Suite | File | Scope Covered | Target Assertions |
|---|---|---|---:|
| 4-Tier E2E Prototype & Docs Suite | `tests/test_runner.js` | Layout/README rules, offline prototype DOM, exact hex palette tokens, JS `vm.Script` compilation, boundary timers, 4 clinical personas | **46 / 46 PASS** |
| Adversarial Dataset Fuzz Harness | `tests/adversarial_fuzz_harness.js` | 10 adversarial vectors across all 68 seed JSON + Markdown records (null/type/URL/credit/fee/ID/parity/ICMR/USMLE/XSS) | **43 / 43 PASS** |
| AI Protocol & Edge Harness | `tests/test_ai_harness.js` | Gemini 3.8 Flash roster, legacy auto-migration, API key hygiene, AgentX Android Edge preset, RFC endpoint routing, 400/429 error classifier | **7 / 7 PASS** |
| Tailwind Utility & Build Gate | `webapp/` (`npm run build`) | Zero uncompiled Tailwind utility strings in `webapp/src`, complete Vite/Rollup asset bundling | **PASS (0 Errors)** |
| **Total Verified Gate Coverage** | — | — | **96 / 96 + Build Pass** |
