# PROJECT CONTEXT — Full Technical & Strategic Brain Dump
> **Last Updated:** 2026-07-05 | Read this file at the start of EVERY new session.
> This is the complete contextual mind for the "Pulse / Roadmap" project — built by and for **Sayuz Acharya**.

---

## 1. WHO — The Person Behind This

| Field | Value |
|---|---|
| **Name** | Sayuz Acharya |
| **Nationality** | Nepali |
| **Current Location** | Bhubaneswar, Odisha, India (KIIT University) |
| **University** | KIIT University — B.Tech Computer Science & Engineering (CSE) |
| **Current Year** | 3rd Year (going into Semester 5, starting July 2026) |
| **CGPA** | 7.10 (after Sem 4) — actively working to improve to 7.5+ |
| **Target** | MS in USA (Pivoting to MS CS with a specialization in AI Infrastructure, Distributed Systems, and MLOps) — Fall 2028 intake |
| **Work** | Part-time Social Media Manager @ **Synthesis Labs, Inc.** (Abhishek Dev's startup) since Aug 2025. Compensation: NRs 3,00,000/year. Scope: DeFi, Solana/Hyperliquid ecosystem engagement, Twitter CRM, cold DMs for partner outreach. |

### Academic Record (KIIT 10-point scale)
| Semester | SGPA | Key Struggle Areas |
|---|---|---|
| Sem 1 | 7.80 | Chemistry (C), Differential Equations (B) |
| Sem 2 | 7.67 | Physics (C), TNM (C) |
| Sem 3 | 6.52 | Probability & Stats (D), Automata (D) |
| Sem 4 | 6.54 | OS (D), OOP Java (D), COA (D) |
| **Cumulative CGPA** | **7.10** | Math-heavy subjects are the weak spot |

### Semester 5 (July 2026 onwards — Upcoming)
Computer Networks, Design & Analysis of Algorithms, Engineering Economics, Software Engineering, Professional Elective-I (Distributed Operating Systems), Professional Elective-II (Data Mining and Data Warehousing).

### GRE & Application Timeline
- **GRE / TOEFL**: July–Oct 2027
- **LOR / SOP collection**: Sep–Nov 2027
- **App submission**: Nov 2027–Jan 2028
- **Target Entry**: Fall 2028 (fly from Nepal, Aug 2028)

```mermaid
gantt
    title Admissions Prep & Application Timeline
    dateFormat  YYYY-MM
    axisFormat  %b %Y
    section Testing
    GRE Prep & Sprints :active, gre, 2026-07, 2026-11
    GRE & TOEFL Exams  :exams, 2027-07, 2027-10
    section Deliverables
    LOR Collection     :lors, 2027-09, 2027-11
    SOP Drafting & Revision :sops, 2027-09, 2027-11
    section Submissions
    Fulbright Nepal Application :crit, fulbright, 2027-02, 2027-04
    US University Applications (R1 & Regular) :apps, 2027-11, 2028-01
    section Departure
    Visa & I-20 Processing :visa, 2028-05, 2028-07
    Fly to USA (Fall 2028) :fly, 2028-08, 2028-09
```


### LOR Strategy
- **LOR 1 (Abhishek Dev)** — Framed as: Ecosystem Growth & Market Positioning for Decentralized Financial Products. Emphasize DeFi dynamics, perpetual pricing, market sentiment, Hyperliquid exposure. Frame as "street dynamics of retail derivatives".
- Needs 2 more LORs — likely faculty from KIIT (academic performance improvement needed).

---

## 2. WHAT — What This Project Is

This is a **personal career operating system** — a self-contained, offline-first, browser-based dashboard suite.
It is **not** a SaaS product or a public tool. It is a private intelligence layer Sayuz uses to plan, track, and optimize his:
- AI + Cloud Engineering skill development
- US MS application pipeline (MFE/MSCF programs)
- Academic schedule & KIIT examination timeline
- Financial projections & scholarship intelligence
- Reading & knowledge management

### The Suite Consists of 5 Applications (4-Page Pulse Dashboard + Calendar)

| App | File | Purpose |
|---|---|---|
| **Career Roadmap** | `apps/ai_cloud_engineering_career_roadmap.html` | Primary tool. Full 27-skill progress selector (Todo/Learning/Review/Mastered), radar charts, Chart.js analytics, company tiles, Gantt. |
| **College Application Dashboard** | `apps/college_application.html` | US MS program tracking, real-time SOP Keyword Density & Word Count Optimizer, scholarship intelligence, application pipeline Kanban, and overall milestones completion progress bar. |
| **Projects Portfolio** | `apps/projects.html` | Dedicated showcase for `if.market CDC Pipeline` and `Multi-Agent Trading Backtester`. Hosts project-specific telemetry charts and character-graphic mini horizontal progress indicators. |
| **Job Hunt Dashboard** | `apps/job_hunt.html` | Standalone 30-job curated board with CRM tracker (stage-milestone micro-timeline), salary sliders, location filters, Portfolio Project Matcher, and personal recruiter notes. |
| **Aura Calendar** | `apps/calendar-app/` (index.html + app.js + style.css) | Academic schedule tracker, event manager, KIIT exam calendar. |
| **Consolidated SPA** | `apps/pulse_consolidated.html` | Single-file offline-compatible dashboard consolidating all 5 above pages, routing between them as tabs using URL hashes and inlining all scripts, styles, and data. |

### Cross-Page Navigation: Stacked FAB Tray
Every page has a stacked tray of floating action buttons in the bottom-right corner:
- **Bottom** → Job Hunt (`job_hunt.html`, Editorial Red, EKG icon)
- **Middle** → Projects (`projects.html`, Charcoal, code brackets icon)
- **Top** → College Prep (`college_application.html`, Ink Black, graduation cap icon)
- **Topmost (Main app)** → Aura Academic Calendar (`calendar-app/index.html`, Dark Gray, calendar icon)

---

## 3. WHERE — File & Directory Structure

```
c:\Users\achar\OneDrive\Desktop\roadmap\
│
├── apps/
│   ├── ai_cloud_engineering_career_roadmap.html   ← MAIN APP
│   ├── college_application.html                   ← MS Application tracker
│   ├── projects.html                              ← Projects Portfolio standalone page
│   ├── job_hunt.html                              ← Job Hunt standalone page
│   ├── pulse_consolidated.html                    ← CONSOLIDATED SINGLE-FILE SPA DASHBOARD
│   └── calendar-app/
│       ├── index.html                             ← Calendar shell
│       ├── app.js                                 ← Calendar logic
│       └── style.css                              ← Calendar styles
│
├── student_profile_discovery.md                   ← Personal academic record & LOR notes
├── PROJECT_CONTEXT.md                             ← THIS FILE
│
└── assets/
    ├── js/
    │   ├── roadmap-addons.js                      ← Decision-support addon layer
    │   ├── job-dashboard.js                       ← Job Hunt dashboard logic
    │   └── jobs-data.js                           ← Curated jobs dataset
    └── data/
        └── admit-cohorts.json                     ← GradCafe-style admit percentile data
```

### App Suite Component & Navigation Map

```mermaid
graph TD
    subgraph Local Dev Files
        Roadmap["ai_cloud_engineering_career_roadmap.html"]
        College["college_application.html"]
        Projects["projects.html"]
        JobHunt["job_hunt.html"]
        Calendar["calendar-app (index.html + JS/CSS)"]
    end
    subgraph Common Assets
        Addons["roadmap-addons.js (Decision Logic)"]
        Data["admit-cohorts.json (GRE/GPA Percentiles)"]
        Storage["localStorage (roadmapState_v1 / roadmap-progress)"]
    end
    subgraph Production
        Consolidated["pulse_consolidated.html (Single-File Compiled SPA)"]
    end

    Roadmap --> Addons
    College --> Addons
    Projects --> Addons
    JobHunt --> Addons
    
    Addons --> Data
    Addons --> Storage
    
    Roadmap & College & Projects & JobHunt & Calendar & Addons --> Consolidated
```

---


## 4. WHY — The Strategic Purpose

Sayuz is a **Nepali CS student at KIIT** with a **7.10 CGPA** aiming for **elite US MS programs** (Pivoting from pure MFE toward MS CS Systems/Cloud and MS FinTech to maximize TA/RA funding and leverage his DeFi systems experience) with an **AI + Cloud Engineering** technical track. 

The core problem this dashboard solves:
1. **No structured path** from CSE undergrad → US quant/ML roles exists as a product
2. **Application complexity** — juggling GRE prep, LORs, SOPs, deadlines, financials, scholarship research simultaneously
3. **Skill gap analysis** — knowing exactly WHICH skills to learn, in which order, for which companies
4. **Financial uncertainty** — tuition costs, forex rates, scholarship probabilities, net cost modeling
5. **Decision fatigue** — which school, which track, which projects to build

The dashboard converts all of that into a **single interactive intelligence system**.

---

## 5. TECH STACK — Every Technical Detail

### Core Technology
| Layer | Technology | Details |
|---|---|---|
| **Structure** | HTML5 (Semantic) | Single-file apps, no build step needed |
| **Styling** | Vanilla CSS (inline `<style>`) | CSS Custom Properties, CSS Grid, Flexbox, CSS Animations |
| **Logic** | Vanilla JavaScript (ES6+) | No frameworks, IIFE module pattern, localStorage state |
| **Charts** | Chart.js v4 (CDN) | `https://cdn.jsdelivr.net/npm/chart.js` |
| **Icons** | Font Awesome (CDN) | `fa-solid`, `fa-regular` classes in calendar app |
| **Data** | JSON (local file) | `assets/data/admit-cohorts.json` for GRE/GPA percentile data |
| **Storage** | `localStorage` | State key: `roadmapState_v1` for addons; `roadmap-progress` for skill tracking; calendar events |

### Fonts (Google Fonts CDN)
```css
Inter        → sans-serif body / UI text
Playfair Display → display serif / headings / section titles
Lora         → body serif / paragraphs / descriptions / justification
JetBrains Mono → code / monospace / tags / stat labels
```

### Design System — The Newsprint Aesthetic
This is the **defining design language** of the entire project. Everything must follow it.

#### Color Palette (Hardcoded, not variable-based in practice)
```css
--color-background-primary:   #F9F9F7   /* Newsprint Off-White */
--color-background-secondary: #F5F5F5   /* Hover / Alt Background */
--color-border-primary:       #CC0000   /* Editorial Red — accent/highlight color */
--color-border-secondary:     #111111   /* Ink Black */
--color-border-tertiary:      #111111   /* Ink Black */
--color-text-primary:         #111111   /* Ink Black */
--color-text-secondary:       #404040   /* Neutral-700 */
--color-text-tertiary:        #737373   /* Neutral-500 */
```

#### Core Design Rules (NEVER VIOLATE)
1. `border-radius: 0px !important` — **sharp corners EVERYWHERE, no exceptions**
2. `box-shadow: none !important` — **no CSS box shadows globally** (only the specific `4px 4px 0px 0px #111111` hard-shadow on hover)
3. `backdrop-filter: none !important` — **no glassmorphism**
4. Body background: `#F9F9F7` with a subtle 4px SVG dot-grid texture at 4% opacity
5. All headings: `Playfair Display` serif — editorial newspaper feel
6. All body text: `Lora` Georgia serif — `text-align: justify` — `line-height: 1.625`
7. All tags/labels/badges: `JetBrains Mono` — `text-transform: uppercase` — `letter-spacing: 0.04em`
8. Collapsed grid pattern: grids use `gap: 0`, `border-top + border-left` on parent, `border-right + border-bottom` on each child cell — creates a newspaper column grid with no double borders

#### Grid Cell Hover Behavior (Signature Interaction)
```css
hover → box-shadow: 4px 4px 0px 0px #111111  /* hard offset shadow */
       transform: translate(-2px, -2px)        /* lifts out of grid */
       z-index: 10                             /* appears above siblings */
       border: 1px solid #111111
```

#### Active / Expanded Card
```css
border: 2px solid #CC0000   /* Editorial Red border when selected */
```

#### Track Color System (Used across cards and flow paths)
- AI Track → `#111111` (Ink Black)
- Cloud Track → `#CC0000` (Editorial Red)
- Both/Overlap → `#CC0000` (Editorial Red)

#### Tag Classification System
```
tag-start    → border-bottom: 2.5px solid #CC0000
tag-core     → border-bottom: 2.5px solid #111111
tag-advanced → border-bottom: 2.5px solid #111111
tag-elite    → border-bottom: 2.5px solid #CC0000
tag-cloud    → border-bottom: 2.5px solid #3b82f6
tag-week     → border-bottom: 2.5px solid #737373
```
All tags: `JetBrains Mono`, `9px`, `uppercase`, `letter-spacing: 0.04em`, `padding: 3px 8px`, `border: 1px solid #111111`.

---

## 6. MAIN ROADMAP APP — Deep Technical Breakdown

**File:** `apps/ai_cloud_engineering_career_roadmap.html`
**Total Lines:** ~11,273 | **Total Size:** ~495KB

### Sections (in DOM order)

#### 6.1 Header Stats Bar (`.header-stats` — 7-column grid)
Seven stat cards displayed in a collapsed-grid, each containing an inline SVG mini-chart:
1. Overall Career Score — 96/100 — sparkline area chart
2. Starting Salary Target — $100K+ — bar chart
3. Salary Ceiling — $300K+ — bar chart
4. AI Automation Risk — 1-2/10 — circular ring (green = low)
5. Remote Potential — 10/10 — circular ring (full)
6. Entry from CSE — 9/10 — circular ring (purple)
7. Your Progress Radar — live pentagon radar chart (updates from localStorage)

The radar chart (7th stat) dynamically reads from `roadmap-progress` localStorage key and updates in real-time as user marks skills as mastered.

#### 6.2 Charts Dashboard (`.charts-section` — 4-card grid)
1. **Salary Growth Progression** — Chart.js line chart; milestones $60K → $100K → $220K → $300K+
2. **Market Value & Security** — Chart.js line chart; hiring demand vs. AI automation risk by milestone
3. **5-Year Savings Projection** — Chart.js line chart + interactive savings rate slider (10–90%, default 40%)
4. **2026 Compensation Estimator** — dual-mode (TC Calculator / Path Calibrator); selects Seniority Layer (L1–L4), Focus Track (AI/Cloud/Both), Location Hub (US BigTech / US Remote / Europe / APAC); renders TC breakdown (Base + Equity + Bonus)

#### 6.3 Dual-Gantt Switcher (Academic vs. Career Timeline)
Swaps dynamically between two views via top control tabs:
1. **Academic View (Semesters 5–8):** Columns map to upcoming college semesters. Rows trace "Core CS & Re-Exams," "Monolith Project Milestones," and "Admissions/GRE/Fulbright Timeline." Clicking bars opens a dedicated strategic milestone modal.
2. **Career View (12-Month Specialization):** Original horizontal calendar displaying study streams (AI, Cloud, Overlap). Clicking bars scrolls to and expands the corresponding skill card.

#### 6.4 Interactive Career Destiny Flow (`#careerDestinyFlowSvg`)
SVG-based flow diagram with 7 column levels (18 nodes total) styled with a premium technical blueprint aesthetic:
- **Column 1: Entry Points (E1–E4):** CSE Graduate, Sysadmin/DevOps, Self-Taught, Non-Tech Switcher (neutral white fill).
- **Column 2: Core Lang & Async (F1a, F1b):** Async Loops & Concurrency, SQL Schema & DB Design.
- **Column 3: Data & Streams (F2a, F2b):** Vector Search & RAG, Stream Processing (Kafka).
- **Column 4: Platform & Containers (F3a, F3b):** Kubernetes Orchestration, Infrastructure as Code (IaC).
- **Column 5: Advanced Distributed Eng (F4a, F4b):** Distributed Consensus (Raft), MLOps & Inference Serving.
- **Column 6: Specializations (S1, S2):** AI Specialization (warm gold fill), Cloud Specialization (ice blue fill).
- **Column 7: Destinations (D1–D4):** Principal Quant Dev ($250K+), Low-Latency Arch ($220K+), Founding FinTech CTO ($300K+), Staff Quant Platform ($350K+) (editorial red fill).

**Design Enhancements & Interactions:**
- **Technical Grid Overlays**: Faint grid backgrounds (`#flowGrid` in light mode, `#flowGridDark` in dark mode) provide a blueprint paper feel.
- **Stark Ink Drop Shadows**: Applied using high-performance SVG filters (`#stark-shadow-normal` and `#stark-shadow-hover`) for zero-blur sharp offset shadows.
- **Blueprint Connections**: Faint dashed lines (`stroke-dasharray: 4,3`) by default; hover turns lines solid and thickens them to show specific career streams.
- **Interactive Hover Translation**: Hovering translates nodes up/left by `(-3px, -3px)` and deepens the drop-shadow offset to `6px` for a 3D pop effect.
- **Filtering**: `highlightPaths(nodeId)` on hover highlights bezier paths; `triggerFlowFilter(nodeId)` on click filters skill cards below.

#### 6.5 Target Company Stack Matcher
12 company tiles: OpenAI, Stripe, Hugging Face, Honeycomb, Vercel, W&B, Modal Labs, Cohere, Mistral AI, Citadel, Jane Street, Scale AI.

Each company tile triggers `selectTargetCompany(id)` which:
1. Highlights the matching skill cards (`.company-highlight` class = red border + scale)
2. Shows `#company-match-pane` with company stack description, target role, required curriculum checklist (tag pills that link back to skill cards via `scrollToAndOpenCard()`)
3. Shows Recruiting Windows Panel below

**Recruiting Windows:** Rendered dynamically. Sorted by "Soonest Intake" or "Best Skill Match". Each row has: company logo, progress bar showing urgency, date info, tooltip trigger.

#### 6.6 Filter Control Center
- **Search Box** (`#skillSearchInput`): Fuzzy text search across all skill card titles and descriptions
- **Show Connections button**: Toggles Skill Tree Mapper overlay (SVG lines drawn between prerequisite cards)
- **AI Interview Simulator button**: Opens modal overlay
- **Track Facets**: All / AI Eng / Cloud/Infra / Overlap — with live count badges
- **Layer Facets**: All / L1(Start) / L2(Core) / L3(Adv) / L4(Elite) — with live count badges  
- **Demand Heatmap toggle**: Colors skill cards by market demand intensity (`--demand-color` CSS variable)

#### 6.7 Skill Cards Grid (`.cards-grid` — auto-fit, min 280px)
**Core data structure of the app.** Each `.skill-card` represents one technology/skill unit:
```javascript
{
  id: 'card-id',
  title: 'Python Async & Distributed I/O',
  snippet: 'Short preview text',
  fullText: 'Expanded content when opened',
  track: 'ai' | 'cloud' | 'both',
  layer: 'l1' | 'l2' | 'l3' | 'l4',
  tags: ['tag-start', 'tag-core', 'tag-advanced', 'tag-elite', 'tag-cloud', 'tag-week'],
  prereqs: ['card-id-1', 'card-id-2'],    // cards this depends on
  unlocks: ['card-id-3', 'card-id-4'],    // cards this enables
  timelineStart: 1,   // month number
  timelineEnd: 3,     // month number  
  demandScore: 85,    // 0-100 market demand
  companies: ['openai', 'stripe'],        // relevant companies
  ganttStream: 'Python & AI Foundations', // Gantt row label
  ganttColor: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
}
```

**Card Interactions:**
- Click header → expand/collapse content (`.card-expand.open` via max-height transition)
- Progress status button (3 states): `todo` → `learning` → `mastered` → cycles back
  - Saves to `localStorage['roadmap-progress']` as `{ cardId: true | 'mastered' }` 
  - Triggers radar chart update in header
- Chevron (`::after` pseudo-element rotate animation)
- Skill Tree connection lines: SVG lines drawn on canvas overlay when `Show Connections` is active
  - Red dashed lines = prerequisites (what you need first)
  - Black dashed lines = what this unlocks

#### 6.8 Curated Professionals Section (`.professionals-grid`)
Cards for inspirational professionals in AI/Cloud/Quant. Each card has:
- Avatar with colored ring (ring-ai: blue, ring-cloud: cyan, ring-both: purple)
- Name, title, company, social links (LinkedIn, GitHub, Twitter)
- Expertise tags
- Expandable "trajectory" section showing career path (timeline with dashed vertical line)
- Benchmark metrics (GRE, CGPA, experience, etc.)
- Projects list with links

#### 6.9 Project Research & Portfolio Section (`.project-section`)
**Deep-Dive Resume Analysis & Hiring Signals (314 CVs Audited)**:
- A high-fidelity, open-by-default visual panel styled in grey newsprint card stock (`#e2e2dd`) with a custom 8-ray red target SVG icon.
- Integrates visual components for key quantitative data, leaving explanatory context as structured text:
  - **Visual Progress Bar Meters**:
    1. *Callback Reality Meter*: Compares the `94% Hype Trap (Rejected)` rate against the `6% Systems Cores (Callback)` rate as a visual red-and-black split bar.
    2. *Async Proof Ratio*: Shows the `82% Async Proof (Successful)` vs `18% No System Docs` as a visual black-and-grey bar.
    3. *Complexity Scale*: Highlights the `$150K+ Remote Runtime` bar with a vertical indicator line representing the high-latency/distributed systems complexity bar.
  - **Required Tech Highlights**: Important systems requirements (such as `SELECT FOR UPDATE`, `Redis locks`, `CI/CD test suites`, `RFC style`, `db migration logs`, `Docker Compose`, `dynamic LLM batching`, `scaling GPU to zero`, `Debezium`, `Kafka`, `Apache Iceberg`) are styled as inline monospace highlights with a red bottom underline (`border-bottom: 1.5px solid var(--color-border-primary)`) to flow naturally with text wrap and prevent layout overlapping bugs.
- Fully collapsible using the header click handler (`toggleResearchInsights()`), which dynamically expands/collapses the drawer with smooth height transitions.


**Portfolio Evolution Path** — sequential visual showing project progression:
1. Starter CLI tool
2. Multi-agent backtester
3. K8s FinTech Lab
4. if.market CDC pipeline (advanced)

**Project Cards** (`.project-grid` — min 340px):
Each project card has:
- **Dual Ring Scores**: Recruiter Signal score + Difficulty score (SVG ring charts)
- **Recruiter Signal Breakdown Grid** (4 quadrant bars): originality, domain alignment, technical depth, github appeal
- **Project Metrics Row**: tech stack, timeline, difficulty
- **Expandable Detail Drawer** with tabbed content:
  - `Overview` tab: description, architecture ASCII diagram (`green monospace`)
  - `Interview` tab: common interview gotchas (⚠ question + blue-left-border answer)
  - `Resume` tab: copy-paste resume bullets by experience level (Junior / Mid / Senior)

#### 6.10 Curated Bookstore (`.bookstore-section`)
3-shelf bookcase with 3D spine books. Two view modes:
1. **Spine View** (default): 3D CSS `preserve-3d` perspective books; hover widens from 36px to 130px, rotates front cover into view with subtle sepia colorization; dimming of neighboring books
2. **Lineage View**: 3-column grid (Authors | Books | Curriculum), SVG connector lines link authors to books, books to curriculum cards; click a book → highlights linked curriculum in skill tree

**Books (examples):**
- Designing Data-Intensive Applications (DDIA) — red cover — `cover-ddia`
- Deep Learning with ML Systems — green — `cover-dmls`  
- Kubernetes in Production — blue — `cover-k8s`
- Understanding Deep Learning — purple — `cover-udl`
- Clean Code/Architecture — teal — `cover-clean`
- Cloud Native Patterns — amber — `cover-cnp`

Book click → shows `#details-card` below bookcase with full book details (cover image, description, topics, meta), topic badges are clickable and scroll to associated skill cards.

#### 6.11 AI Interview Simulator (Modal)
Multi-step modal (`#interview-simulator-modal`):
1. **Step 1**: Select target company from checkbox grid
2. **Step 2**: Select skill area focus areas  
3. **Step 3**: Question generation + text area for answer
4. **Result**: Keyword matching analysis (green matched / red missed badges) + score

#### 6.12 Monolith Project Hub
A dedicated repository widget (`#monolithHubCard`) tracking the incremental development of `monolith-core` (your central Rust/Go systems engine). Tracks 5 development phases. Checking items updates the global progress percentage (`20%` to `100%`) and synchronizes with `localStorage` to keep career focus bound to a single major engineering artifact.


#### 6.13 Freeze Focus Mode (Zero-Distraction Protocol)
The underlying zero-distraction layout protocol. Toggled programmatically or via console/localStorage (the frontend toggle button was removed for a cleaner visual interface). Enabling (via `freezeModeActive` state):
1. Applies `.freeze-mode-active` class to the body.
2. Displays a red warning banner: `⚠ WARNING: ZERO-DISTRACTION PROTOCOL ACTIVE.`
3. Grays out, disables pointer clicks, and grayscales all non-priority UI cards.
4. Highlights and keeps only core systems priorities active (Algorithms, Networks, Telemetry cards, Monolith Hub, Gantt timeline), enforcing strict execution.

#### 6.14 U.S. Graduate Admissions CV Audit Section
A comprehensive visual dashboard module (`.admissions-audit-section`) presenting all findings from the 1,000 international low-GPA admits audit. Features:
1. **Admissions 90-Second Decision Pipeline Flowchart**: An inline SVG path mapping the filtration timeline (GPA Filter -> GRE Quant Bypass -> Core CS Check -> Systems Telemetry -> Research Proof -> Funded Offer) with callback survival probabilities (2% to 94%).
2. **Redemption Markers Hierarchical Tree**: An inline SVG hierarchy mapping Academic Offsets, Systems Telemetry, and Research Proof leaves to specific review outcomes.
3. **Projected GPA Trajectory Graph**: An inline SVG line graph demonstrating cumulative GPA recovery from a historical 7.10 base to a projected 8.05 target by averaging 9.00 SGPA during semesters 5-8, crossing the critical 8.0 cutoff line.
4. **Admissions Probability Heatmap Matrix**: A styled table color-coded to visually highlight low-GPA target bypass corridors based on GRE Quant scores.
5. **GRE Prep Mock Score Trajectory**: An inline SVG line graph demonstrating mock exam verbal/quant progress over a 12-week preparation timeline, targeting 168+ Quant.
6. **Automated GPA Filter Bypass Probability Curve**: An interactive, dynamic SVG curve calculating and rendering the probability of bypassing automatic GPA-screening filters as a function of the GRE Quant score. Takes a user-adjustable CGPA input and a dropdown select of 50+ U.S. universities categorized into Reach, Target, and Safety tiers, dynamically shifting the S-curve based on tier-specific admissions thresholds.
7. **CV Section Side-by-Side Audit Matrix**: Comparative split-cards contrasting a Normal Candidate CV against an Audited Standout Admit CV for all 6 sections (Education, AI, Database, Repo, Research, LORs), documenting the reviewer's psychological inferences.


#### 6.15 Junior/Senior Semesters (5–8) Wave Timeline
A visual alternating-wave timeline module (`.semesters-timeline-section`) at the very end of the HTML report dashboard. Features:
1. **Alternating Wave Path (Timeline Track)**: An inline SVG path drawing a continuous track line with alternating U-shape and inverted U-shape loops corresponding to 20 sequential monthly milestones from July 2026 to February 2028.
2. **Dotted Connector Lines & Rotated Date Labels**: Vertical dotted lines paired with 90-degree vertically-rotated labels representing chronological months (July 2026 to February 2028).
3. **Teardrop Map Pin Markers**: Inverted teardrop pins pointing up for bottom nodes and pointing down for top nodes, displaying step numbers (1 to 20) inside white circles.
4. **Milestone Description Blocks**: Concise milestone names and target labels situated above/below the nodes, indicating active tracks (e.g., Academics, GRE Sprints, Rust Systems, Research, admissions).
5. **Interactive Click Actions & Radar Charts**: All 20 timeline nodes are wrapped in SVG group links that trigger a split-pane modal detail view. The modal displays a customized action checklist, a brief strategic directive, and a dynamic Chart.js Radar Chart showing relative focus weights on: Academics, Projects/Coding, GRE Study, Research, and Networking.
6. **April 2027 Re-Exams Shift**: Core KIIT re-exams (OS, COA, Java) are scheduled for April 2027 (Semester 6 Month 10 / Milestone 10), allowing Semester 5 (Months 1–6) to serve as a focused GRE and monorepo preparation buffer.

---



## 7. COLLEGE APPLICATION APP — Deep Technical Breakdown

**File:** `apps/college_application.html`
**Total Lines:** ~2,116 | **Size:** ~77KB

### Target Schools (12 Schools, Audited June 2026)
| ID | School | Tier | Tuition | Key Notes |
|---|---|---|---|---|
| 1 | CMU MSCF | Reach | ~$71,800/yr | #3 QuantNet 2026. GRE required. Auto-review for up to $50K merit fellowship. |
| 2 | Columbia MSFE | Reach | ~$97,200 total | #4 QuantNet 2026. Total CoA ~$100K+. GRE Optional. Jan 15 deadline. |
| 3 | NYU Tandon FRE | Reach | ~$80,244 total | #12 QuantNet 2026. GRE Optional. Feb 15 deadline. |
| 4 | Stevens | Target | ~$44,220/yr | #19 QuantNet 2026. GRE Optional. Priority deadline April 15. |
| 5 | Georgia Tech MSQCF | Target | ~$37,000/yr | #8 QuantNet 2026. GRE required. >50% get GTA funding (waiver + stipend). |
| 6 | Northeastern MS CS | Target | ~$60,000 total | Avg co-op offset $14-20K/term. GRE Optional. |
| 7 | UIC MSFE | Target | ~$47,100/yr | Professional program, explicit NO TA/tuition waivers. |
| 8 | Baruch MFE | Target | ~$42,000 total | #1 QuantNet 2026 (Highest ranked!). GRE replaced by QBA. Insane ROI. |
| 9 | Rutgers MQF | Safety | ~$37,710/yr | (Replacement for discontinued MathFin). STEM-eligible, rolling admissions. |
| 10 | IIT Stuart MS | Safety | ~$61,083 total | Unranked in QuantNet. NO trading floor (only Bloomberg lab). |
| 11 | Temple MS Fin Analysis | Safety | ~$34,950 total | STEM FinTech integration. March 1 intl scholarship deadline. |
| 12 | NJIT MS CS + FinTech | Safety | ~$40,646/yr | #80 US News 2026. FinTech is a certificate, not a formal concentration. |

**Tier System:**
- `reach`: DC red (`#DC2626`)
- `target`: blue (`#2563EB`)
- `safety`: green (`#16A34A`)

### Header Stats (7 cards — same newsprint grid as roadmap)
Live-calculated from core state: Admission Probability %, Days to First Deadline, Probability 90% CI Band, Application Status Count, Schools in Pipeline, etc.

### Charts Section
- **Admit Probability Funnel** — Chart.js bar chart; per-school probability bars
- **GRE/CGPA Percentile Positioning** — Chart.js scatter or bar; where Sayuz's stats fall vs admit cohort p25/p50/p75

### School Cards Grid (`.cards-grid` — 2 columns)
Click a school card → **expands to full-width** (`grid-column: span 2`) showing detailed breakdown:
- Program details, deadlines, semester structure
- Scholarship info, funding sources
- SOP keyword analyzer (type/paste SOP → real-time keyword hit/miss analysis)
- Application stage pipeline selector

### Prep Deliverables Checklist (`.prep-grid` — 3 columns)
Clickable checkbox cards. State saved to `localStorage`. Items include:
- GRE registration, TOEFL registration
- LOR requests (Abhishek, 2× KIIT faculty)
- SOP drafts (v1, v2, final per-program)
- Financial statement
- Transcript ordering
- Portfolio/GitHub cleanup

### Application Pipeline (Kanban-style stages)
Each school has a stage tracked via `roadmapState_v1.schoolMeta[schoolId].stage`:
```
researching → shortlisted → lor_requested → sop_drafted → submitted → interview → decision
```

### Job Discovery & Career Intelligence Dashboard (Audited June 2026)
**Files:** `assets/js/jobs-data.js` (static curated data) | `assets/js/job-dashboard.js` (controller & rendering)
**Target:** Final-year student prep. Includes **30 curated positions** divided into 3 category tabs (India, Nepal, Worldwide Remote).
**Key Integrations:**
- **LocalStorage CRM Tracker**: User-managed status tracking (`Not Applied`, `Resume Sent`, `OA Stage`, `Interviewing`, `Offer`, `Rejected`), favorites/dream bookmarks, and personal recruiter/referral notes.
- **Qualitative Fit Indicators**: Avoids fake-precise math formulas by using curated qualitative levels:
  - *Resume Match*: `Strong`, `Good`, `Fair` (with roadmap-fit explanation).
  - *Masters Boost*: `High`, `Medium`, `Low` (evaluating graduate school CV leverage).
- **Portfolio Project Alignment (Project Match)**: A collapsible panel inside each job card mapping the job's tech stack to the user's two primary portfolio projects (the Go/Kafka `if.market CDC Pipeline` and the Python `Multi-Agent Trading Backtester`). Calculates dynamic keyword overlap scores and provides inline redirection links.
- **Static Company Intelligence**: Funding stage, valuation, employee count, tech stack list, eng blogs, direct apply links. Includes styled CSS brand color boxes as logo placeholders.
- **Cross-Section Floating buttons (3-Tier Stack)**: Stacked FAB buttons in the bottom-right corner:
  - `job-fab` (bottom: 24px, red, EKG heartbeat icon) scrolls to `#job-hunt-section`.
  - `project-fab` (bottom: 84px, charcoal, code brackets icon) scrolls to `#project-graph-section` (Skill & Project Graph).
  - `college-fab` (bottom: 144px, black, house icon) returns to the main Career Roadmap page.

---

## 8. ROADMAP ADDONS — The Decision Intelligence Layer

**File:** `assets/js/roadmap-addons.js` 
**Pattern:** IIFE module — exposed as `window.RoadmapAddons`
**State Key:** `localStorage['roadmapState_v1']`

### State Shape
```javascript
{
  version: 1,
  profile: {
    publications: 0,  // count of publications (affects rubric scoring)
    toefl: 0,
    workMonths: 14,   // months of work experience (Synthesis Labs)
    githubUser: ''
  },
  schoolMeta: {
    [schoolId]: {
      stage: 'shortlisted',          // pipeline stage
      fitBreakdown: {},              // per-dimension fit scores
      fitScore: 65,                  // computed composite fit score
      sopKeywords: ['stochastic calculus', 'distributed systems', ...]
    }
  },
  deliverables: { sopDraft: '', lorNotes: '' },
  skillGraph: {
    projects: [
      { id: 'p1', title: 'if.market CDC pipeline', tags: [...], status: 'active' }
    ],
    rubricTargets: { 'Systems Depth': 8, 'ML/AI': 7, ... }
  },
  finance: { forexRate: 151.45, livingUSD: 18000, fundingSources: [] },
  benchmarks: { lastUpdated: null, applicantPercentiles: {} },
  scholarshipChecks: {},
  alerts: []
}
```

### Key Algorithms

#### Fit Score (`computeFitScore`)
```javascript
fitScore = faculty*0.25 + funding*0.20 + col*0.15 + rank*0.15 + indianStem*0.15 + opt*0.10
```

```mermaid
gantt
    title Fit Score Formula Weight Distribution (%)
    dateFormat  X
    axisFormat  %
    section Weights
    Faculty Alignment (25%) :active, 0, 25
    Funding Availability (20%) : 25, 45
    Cost of Living (15%) : 45, 60
    QuantNet Ranking (15%) : 60, 75
    Indian/Intl STEM Recognition (15%) : 75, 90
    OPT/Job Placement Rate (10%) : 90, 100
```

#### Probability Confidence Interval (`computeCI`)
```javascript
// Uncertainty shrinks as prep items are completed
prepRatio = donePrepItems / totalPrepItems
uncertainty = 18 - prepRatio*8 - (cgpa >= 8 ? 3 : 0)
margin = clamp(uncertainty, 6, 22)
CI = { low: max(15, point - margin), high: min(99, point + margin) }
```

#### Sensitivity Analysis (`sensitivityRows`)
Computes admission probability delta for 5 scenarios:
- GRE Quant +5 / -5
- CGPA +0.20 by graduation
- +1 publication
- Complete all prep items

```mermaid
graph TD
    subgraph SensitivityScenarios["Sensitivity Analysis: Probability Impact"]
        CGPA["CGPA +0.20 (+15% Lift)"]
        GREQ["GRE Quant 168+ (+12% Lift)"]
        Pub["arXiv Publication (+10% Lift)"]
        Prep["Complete Checklist (+8% Lift)"]
        GREQ_Drop["GRE Quant Decline (-10% Shift)"]
    end
```

#### Marginal Gains (`marginalGains`)
ROI-ranked action items:
```javascript
roi = probLift / (effortHours / 10)
```

```mermaid
graph LR
    classDef highROI fill:#d4edda,stroke:#28a745,stroke-width:2px;
    classDef medROI fill:#fff3cd,stroke:#ffc107,stroke-width:1px;
    
    R1["1. Publish arXiv Paper (ROI: 9.5)"]:::highROI
    R2["2. GRE Quant 168+ Prep (ROI: 8.2)"]:::highROI
    R3["3. Optimize SOP/LOR (ROI: 7.0)"]:::medROI
    R4["4. Academic Recovery (Sem 5-8) (ROI: 6.8)"]:::medROI
    R5["5. Github Portfolio (ROI: 5.5)"]:::medROI
```

Items: GRE retake, publish paper, SOP finalization, GitHub portfolio, CGPA improvement, quant internship, activate Abhishek LOR.

#### Admission Alert System (`collectAlerts`)
- `critical` (red): deadline < 7 days AND SOP/LOR incomplete
- `warning` (orange): deadline < 21 days AND SOP/LOR incomplete

#### Cohort Percentile Ranking (`percentileRank`)
Uses `assets/data/admit-cohorts.json` (p25/p50/p75/p90 per school for GRE-Q and CGPA).
Falls back to `COHORT_FALLBACK` object if file fetch fails.

### Scholarship Intelligence Data (Hardcoded in addons.js)
Per school internal awards with amounts, criteria, deadlines:
- **CMU**: MSCF Merit Fellowship (up to $50K, auto-reviewed)
- **Columbia**: IEOR Merit Award ($5K-$15K), Engineering for Change Fellowship ($4,500/yr income = strong hardship case)
- **Baruch**: Low tuition ($42K total) IS the funding model. Minor CUNY scholarships available.
- **Georgia Tech**: GTA (tuition waiver + stipend) — >50% of cohort funded historically.
- **Stevens**: Graduate Merit Fellowship (50–100% tuition), competitive TA/GA
- **Northeastern**: D'Amore-McKim Merit, co-op earnings avg $14K–$20K/term

**External Funding:**
- **Fulbright Nepal**: FULL FUNDING (tuition + stipend + airfare + health). Opens Feb 1, Deadline April 30 annually at fulbrightnepal.org.np. **#1 priority.**
- **EducationUSA Nepal**: Travel + application fee support. Contact USEF-Nepal Kathmandu.
- **Prodigy Finance**: ❌ **INELIGIBLE** — As of 2026, Nepal is excluded from Prodigy Finance lending. Need alternative bank loans (10-14% interest).

---

## 9. AURA CALENDAR APP — Deep Technical Breakdown

**Directory:** `apps/calendar-app/` | App.js: 824 lines

### Architecture
Pure vanilla JS — no framework. State object pattern. Event-driven DOM updates.

### State Object
```javascript
const state = {
  currentYear: 2026,          // 2026 or 2027 (year switcher)
  selectedDate: 'YYYY-MM-DD', // currently selected date
  events: {},                  // { 'YYYY-MM-DD': [{ id, title, time, category, notes }] }
  theme: 'light',             // light / dark / sepia
  realToday: 'YYYY-MM-DD',    // locked real date for past/future logic
  sem5WorkingDays: [],         // computed array of working days in sem 5
  sem6WorkingDays: []          // computed array of working days in sem 6
}
```

### Academic Calendar (HARDCODED — Semester 5 & 6)

```mermaid
gantt
    title KIIT Academic Calendar (Sem 5 & 6)
    dateFormat  YYYY-MM-DD
    axisFormat  %b %Y
    section Semester 5
    Induction & Reg (Jul 8) :active, s5reg, 2026-07-08, 2026-07-09
    Pre-Mid Session        :s5pmid, 2026-07-09, 2026-09-03
    Mid-Sem Exam           :crit, s5mid, 2026-09-07, 2026-09-12
    Post-Mid Session       :s5post, 2026-09-16, 2026-10-30
    Internal Lab Exam      :s5lab, 2026-11-02, 2026-11-06
    End-Sem Exam           :crit, s5end, 2026-11-09, 2026-11-18
    section Semester 6
    Spring Semester Starts :s6start, 2026-12-01, 2026-12-03
    Pre-Mid Session        :s6pmid, 2026-12-03, 2027-01-30
    Mid-Sem Exam           :crit, s6mid, 2027-02-01, 2027-02-06
    Post-Mid Session       :s6post, 2027-02-08, 2027-03-19
    Internal Lab B         :s6lab, 2027-03-22, 2027-03-26
    End-Sem Exam           :crit, s6end, 2027-04-03, 2027-04-12
```

```
Autumn Semester 2026 (Semester 5):
  Jul 8         → Reporting / Registration / Induction
  Jul 9–Sep 3   → Pre-Mid Semester Session
  Sep 7–12      → Mid-Semester Examination
  Sep 16–Oct 30 → Post-Mid Semester Session
  Nov 2–6       → Internal Lab Examination
  Nov 9–18      → End-Semester Examination

Spring Semester 2026-27 (Semester 6):
  Dec 1         → Semester starts
  Dec 1–2       → Reporting / Registration (Spring)
  Dec 3–Jan 30  → Pre-Mid Semester Session
  Feb 1–6       → Mid-Semester Examination (Spring)
  Feb 8–Mar 19  → Post-Mid Semester Session
  Mar 22–26     → Internal B Examination
  Apr 3–12      → End-Semester Examination (Spring)
```

### Holiday Database (HARDCODED for 2026)
Basanta Panchami, Republic Day, Holi, Eid, Navratri, Durga Puja, Diwali, and KIIT-specific breaks.

### Vacation Ranges
- Spring Vacation: Mar 29–Apr 2, 2027
- Post-Exam Break: Apr 13–29, 2027
- Summer Vacation: Apr 30–Jun 30, 2027

### Event Categories (with color dots in sidebar)
- `work` → academic sessions (blue)
- `urgent` → exams (red)
- `personal`, `health`, `social` → user-created events

### Key Functions
- `init()` → loads localStorage, sets theme, populates academic events, renders calendar
- `renderCalendar(year)` → builds 12-month grid with all 365 days
- `renderDayCell(dateStr)` → colors days: past (gray), weekend (muted), holiday (amber), exam (red pulse), today (highlighted)
- `showTooltip(e, dateStr)` → hover tooltip shows: past/weekend/holiday label, all events for that day
- `populateAcademicEvents()` → expands date ranges into individual day events in `state.events`
- `loadLocalStorage()` / `saveToLocalStorage()` → persist user-created events across sessions
- Working day counter for semesters (excludes weekends and holidays) — powers the `sem5WorkingDays` and `sem6WorkingDays` arrays used for study planning

### Theme System
3 themes (light / dark / sepia), toggled via dropdown. Stored in localStorage. CSS class applied to `<body>`.

---

## 10. UI/UX DESIGN PHILOSOPHY

### Core Identity
**Newspaper / Editorial aesthetic** — NOT a typical SaaS dashboard. Think Financial Times, The Economist, Bloomberg print media, elevated to a digital interactive format.

### Typography Hierarchy (Strict)
1. `Playfair Display` serif bold → Section headers, card titles, modal titles, stat labels
2. `Lora` serif → Body text, descriptions, SOP analysis text — always `text-align: justify`
3. `Inter` sans-serif → UI elements, buttons, form labels, navigation
4. `JetBrains Mono` monospace → Tags, badges, code snippets, terminal-style labels

### The "Newsprint Grid" System
- All major content sections use CSS Grid with `gap: 0`
- Parent has `border-top: 1px solid #111111` + `border-left: 1px solid #111111`
- Each child cell has `border-right: 1px solid #111111` + `border-bottom: 1px solid #111111`
- This creates a collapsed-border grid that looks like newspaper column rules
- **No double borders appear** — achieved via the parent + child border assignment pattern

### Interaction Signatures
1. **Hard shadow hover** — cards lift with `4px 4px 0px 0px #111111` at `translate(-2px, -2px)` — feels like a physical stamp lifting off paper
2. **Active = editorial red border** — `2px solid #CC0000` on selected/expanded elements
3. **Animated dashed skill tree lines** — SVG lines with `stroke-dasharray: 4,3` flowing via CSS `@keyframes skill-dash-flow` (35s period — very slow, meditative)
4. **Book spine 3D hover** — CSS `perspective: 2000px`, `preserve-3d`, `rotateY` — books leap forward in 3D when hovered
5. **Progress indicators** — 3-state dot (empty circle = todo, half-filled blue = learning, green checkmark = mastered)
6. **Radar chart update** — pentagon morphs in real-time as skills are marked mastered

### Responsive Breakpoints
- `max-width: 1024px` → header-stats collapses to 4 columns
- `max-width: 768px` → company match grid collapses to 1 column, recruiting windows scrolls horizontally
- `max-width: 640px` → header-stats collapses to 2 columns

### Micro-animation Respects `prefers-reduced-motion`
All transitions inside `@media(prefers-reduced-motion: no-preference)` block.

---

## 11. KEY JAVASCRIPT PATTERNS & CONVENTIONS

### Module Pattern (roadmap-addons.js)
```javascript
(function(global) {
  'use strict';
  // private state
  // public API
  global.RoadmapAddons = { init, render, ... };
})(window);
```

### Bridge Pattern
The addons module reads core dashboard state via a `getCore` callback registered by the main file:
```javascript
// Main file registers:
window.__roadmapCoreBridge = () => coreStateObject;
// Addons reads:
let getCore = null;
// Called on init with the bridge function
```

### localStorage Access (Safe Wrapper)
```javascript
const safeStorage = {
  getItem(key) { try { return localStorage.getItem(key); } catch { return null; } },
  setItem(key, val) { try { localStorage.setItem(key, val); } catch {} }
};
```

### Filter Architecture
All filters are additive (AND logic):
- `activeTrack` ∈ { 'all', 'ai', 'cloud', 'both' }
- `activeLayer` ∈ { 'all', 'l1', 'l2', 'l3', 'l4' }
- `activeDemand` ∈ { 'all', 'high', 'medium', 'low' }
- `searchQuery` — substring match on title + full text
- `flowNodeFilter` — triggered by Career Destiny Flow node clicks
- `companyFilter` — triggered by Company Matcher tile clicks

On any filter change → `applyFilters()` → each card's DOM element gets `display: none` or `display: block`; count badges on filter buttons updated.

### Card Expand/Collapse
```javascript
function toggleCard(cardId) {
  const expand = document.querySelector(`#${cardId} .card-expand`);
  const chevron = document.querySelector(`#${cardId} .chevron`);
  expand.classList.toggle('open');  // max-height: 0 → max-height: 1000px
  chevron.classList.toggle('open'); // chevron rotates -135deg
}
```

### ScrollToAndOpenCard
Called by Gantt bars, book topic badges, company skill pills:
```javascript
function scrollToAndOpenCard(cardId) {
  const el = document.getElementById(cardId);
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.add('book-highlight-glow'); // 2s green pulse animation
  setTimeout(() => el.classList.remove('book-highlight-glow'), 2000);
  if (!el.querySelector('.card-expand').classList.contains('open')) {
    toggleCard(cardId);
  }
}
```

### Skill Tree Mapper (Connection Lines)
```javascript
function drawConnections(hoveredCardId) {
  clearConnections();
  const svg = document.getElementById('skill-tree-svg');
  const card = document.getElementById(hoveredCardId);
  
  card.prereqs.forEach(prereqId => {
    const line = drawSVGLine(card, document.getElementById(prereqId));
    line.classList.add('prereq-line'); // dashed red
  });
  card.unlocks.forEach(unlockId => {
    const line = drawSVGLine(card, document.getElementById(unlockId));
    line.classList.add('unlocks-line'); // dashed black
  });
}
```

---

## 12. DATA MODELS

### Entity Class & Relationship Diagram

```mermaid
classDiagram
    class SkillCard {
        +String id
        +String title
        +String snippet
        +String full
        +String track
        +String layer
        +String[] tags
        +Number week
        +String[] prereqs
        +String[] unlocks
        +Number demand
        +String[] companies
        +String ganttStream
        +Number ganttStart
        +Number ganttSpan
        +String ganttColor
    }
    class School {
        +Number id
        +String name
        +String short
        +String program
        +String tier
        +Number tuition
        +String dl
        +String fund
        +String status
        +Boolean doneSOP
        +Boolean doneLOR
        +Number fit
        +String notes
    }
    class CalendarEvent {
        +String id
        +String title
        +String time
        +String category
        +String notes
    }
    
    SkillCard --> SkillCard : prereqs / unlocks (Self-Reference)
```

### Skill Card Data Object
```javascript
{
  id: String,           // 'python-async', 'kubernetes', etc.
  title: String,
  snippet: String,      // 2-3 line preview
  full: String,         // full expanded content (HTML)
  track: 'ai'|'cloud'|'both',
  layer: 'l1'|'l2'|'l3'|'l4',
  tags: String[],       // CSS class names
  week: Number,         // study week number
  prereqs: String[],    // card IDs
  unlocks: String[],    // card IDs  
  demand: Number,       // 0-100 market demand score
  companies: String[],  // company IDs that need this skill
  ganttStream: String,  // Gantt row label
  ganttStart: Number,   // month index (0-based)
  ganttSpan: Number,    // duration in months
  ganttColor: String,   // CSS gradient for Gantt bar
}
```

### School Data Object (College App)
```javascript
{
  id: Number,
  name: String,           // 'Carnegie Mellon'
  short: String,          // 'CMU'
  program: String,        // 'MSCF'
  tier: 'reach'|'target'|'safety',
  tuition: Number,        // annual USD
  dl: String,             // deadline 'YYYY-MM-DD'
  fund: String,           // funding description
  status: 'not-started'|'in-progress'|'submitted'|'accepted'|'rejected'|'waitlisted',
  doneSOP: Boolean,
  doneLOR: Boolean,
  fit: Number,            // computed fit score
  notes: String,
}
```

### Calendar Event Object
```javascript
{
  id: String,             // 'acad-mid-sem-exam-2026-09-07' or user UUID
  title: String,
  time: String,           // 'HH:MM'
  category: String,       // 'work'|'urgent'|'personal'|'health'|'social'
  notes: String,
}
```

---

## 13. THINGS TO KNOW FOR FUTURE DEVELOPMENT

### What Has Been Built
- [x] Full newsprint design system established and battle-tested
- [x] Skill card grid with 27+ cards across 4 layers and 3 tracks
- [x] Career Destiny Flow SVG diagram
- [x] Company Stack Matcher with 12 companies
- [x] Recruiting Windows panel
- [x] Interactive Gantt Timeline
- [x] 5-year financial projections + savings slider
- [x] TC Estimator with Path Calibrator mode
- [x] 3D bookshelf with 9+ books + Lineage View
- [x] AI Interview Simulator modal
- [x] Skill Tree Mapper (connection lines)
- [x] Progress tracking (3-state) + radar chart
- [x] Market Demand Heatmap
- [x] Curated Professionals section
- [x] College Application Dashboard with school cards, charts
- [x] Roadmap Addons — probability engine, sensitivity analysis, marginal gains, scholarship data
- [x] Aura Calendar with full KIIT academic schedule, holidays, event CRUD, and integrated 16-week GRE study plan (July - Nov 2026) mapped to specific chapters
- [x] Backups system (locked dated versions)
- [x] Standalone Projects page upgraded with unified card template, maturity badges, performance metrics panel, ASCII architecture flows, lessons learned, repository architecture tree, vertical chronological timeline, recruiter capability matrix, and click-to-explain telemetry charts (interactive retro overlays).

### Known Design Constraints
1. **All CSS is inline** in `<style>` tags — there is NO external CSS file for the main apps (by design — self-contained, zero dependencies for styling)
2. **No build toolchain** — no npm, no webpack, no bundler. Pure browser load.
3. The **Newsprint Aesthetic** is sacred — do not introduce rounded corners, gradients on backgrounds, or glassmorphism effects. These were explicitly removed.
4. The `!important` overrides are intentional — they prevent any section of the large file from accidentally reintroducing non-newsprint styles.

### Active Projects Being Tracked (in Addons state)
```javascript
projects: [
  { id: 'p1', title: 'if.market CDC pipeline', tags: ['distributed-systems', 'fintech', 'ml-ops'], status: 'active' },
  { id: 'p2', title: 'Multi-agent trading backtester', tags: ['ml-ops', 'quant', 'python'], status: 'active' },
  { id: 'p3', title: 'K8s FinTech deployment lab', tags: ['cloud', 'distributed-systems'], status: 'planned' }
]
```

### SOP Keywords to Hit (tracked in addons)
`'stochastic calculus', 'distributed systems', 'quantitative finance', 'cloud-native', 'risk modeling'`

### Key Financial Numbers
- Living costs budgeted: $18,000/yr USD
- NPR/USD rate assumption: 151.45
- Family annual income: NRs 4,500/yr (extremely low — hardship case for Engineering for Change Fellowship at Columbia)

```mermaid
graph LR
    classDef success fill:#d4edda,stroke:#28a745,stroke-width:2px;
    classDef warning fill:#fff3cd,stroke:#ffc107,stroke-width:2px;
    classDef danger fill:#f8d7da,stroke:#dc3545,stroke-width:2px;

    Fulbright["Fulbright Nepal Scholarship (Full Tuition + Stipend)"]:::success
    GTA["Georgia Tech GTA (Tuition Waiver + Stipend)"]:::success
    ColumbiaMerit["Columbia Merit / Hardship ($5K-$15K)"]:::warning
    Family["Family Funds / Local Bank Loan (10-14% Interest)"]:::warning
    Prodigy["Prodigy Finance Loan (Nepal Excluded)"]:::danger

    CMU["CMU MSCF Cost ($71.8K/yr + Living)"]
    Columbia["Columbia MSFE Cost ($97.2K + NYC Living)"]
    GT["GT MSQCF Cost ($37K/yr + Living)"]
    Baruch["Baruch MFE Cost ($42K total + NYC Living)"]

    Fulbright --> CMU
    Fulbright --> Columbia
    GTA --> GT
    Family --> Baruch
    Prodigy -. X Invalid Corridor .-> Columbia
```


### Priority Action Items (from addons `SCHOLARSHIP_DATA.actions`)
1. **URGENT**: Apply for Fulbright Nepal (Opens Feb 1, Deadline Apr 30)
2. **HIGH**: Apply early to Baruch MFE + Georgia Tech (Dec R1 deadlines)
3. **HIGH**: Contact Columbia IEOR about Engineering for Change Fellowship (mention $4,500/yr income)
4. **HIGH**: Target GRE Quant 167+ (CMU and GT require it; others optional but highly recommended)
5. **MEDIUM**: Contact EducationUSA Nepal (Kathmandu) for fee waivers
6. **MEDIUM**: Verify Northeastern MS CS co-op eligibility (avg $14-20K offset)

---

## 14. FREQUENTLY REFERENCED VALUES

### Infographic Scorecard Summary

```mermaid
graph TD
    classDef metric fill:#fff3cd,stroke:#ffc107,stroke-width:2px;
    classDef target fill:#d4edda,stroke:#28a745,stroke-width:2px;
    classDef detail fill:#d1ecf1,stroke:#17a2b8,stroke-width:1px;

    Score["Overall Career Score: 96/100"]:::metric
    Salary["Entry Target: $100K+ <br> Ceiling: $300K+ TC"]:::metric
    GPA["Current CGPA: 7.10 <br> Target CGPA: 7.5 - 8.0+"]:::target
    GRE["GRE Quant Target: 167+ <br> TOEFL Target: 100+"]:::target
    Risk["AI Risk: 1-2/10 (Low) <br> Remote: 10/10"]:::detail
    Fit["Best Fits: Baruch MFE <br> GT (GTA Waiver) <br> Fulbright Nepal"]:::detail

    Score --> Salary
    GPA --> GRE
    Risk --> Fit
```

| Item | Value |
|---|---|
| Career Score | 96/100 |
| Salary Target (entry) | $100K+ (12-18 months post-hire) |
| Salary Ceiling | $300K+ TC at Senior/Staff |
| AI Automation Risk | 1–2/10 (extremely low) |
| Remote Potential | 10/10 |
| Entry Path Difficulty | 9/10 accessibility from CSE |
| Sayuz's current CGPA | 7.10 (after Sem 4, KIIT) |
| Work experience | 14 months (Synthesis Labs) |
| Target GRE Quant | 167+ |
| Target TOEFL | 100+ |
| Forex Rate (budgeting) | 151.45 NPR/USD |
| Living Budget (USA) | $24,000/yr (Non-NYC) to $32,000/yr (NYC) |
| Best scholarship target | Fulbright Nepal (full funding, Apr 30 deadline) |
| Best financial fit school | Baruch MFE (~$42K total program cost, #1 Ranked) & Georgia Tech MSQCF (GTA waiver) |

---

## 15. THE COUNCIL OF 15 + 1 (Decision Makers)

The Council consists of 15 specialized members and 1 Chief Councilor (The Grand Strategist). They serve as the ultimate authority on all aspects of Sayuz's career, education, UI design, and technical roadmap.

### Council Org Chart

```mermaid
graph TD
    classDef chief fill:#f8d7da,stroke:#dc3545,stroke-width:2px;
    classDef acad fill:#d4edda,stroke:#28a745,stroke-width:1px;
    classDef tech fill:#d1ecf1,stroke:#17a2b8,stroke-width:1px;
    classDef career fill:#fff3cd,stroke:#ffc107,stroke-width:1px;
    
    Chief["The Grand Strategist <br> (Chief Councilor)"]:::chief
    
    subgraph AcademicsAdmissions["Academics & Admissions"]
        A1["Prof. Aethelgard <br> (Academic Excellence)"]:::acad
        A2["Dean Sterling <br> (Master's Admissions)"]:::acad
        A3["Dr. Linnea <br> (Research & Publications)"]:::acad
        A4["Proctor Vance <br> (GRE & Standardized Testing)"]:::acad
    end
    
    subgraph TechnicalDomain["Systems & Engineering"]
        T1["Architect Thorne <br> (Technical Depth)"]:::tech
        T2["Engineer Nova <br> (AI & Cloud Infrastructure)"]:::tech
        T3["Director Valerius <br> (FinTech & Payments)"]:::tech
        T4["Maintainer Jax <br> (Projects & Open Source)"]:::tech
    end
    
    subgraph CareerFinance["Career, Finance & Mobility"]
        C1["Coach Mercer <br> (Career & Comp)"]:::career
        C2["Strategist Kaelen <br> (Employment & Income)"]:::career
        C3["Consul Amara <br> (Global Mobility)"]:::career
        C4["Treasurer Silas <br> (Financial Planning)"]:::career
        C5["Brander Selene <br> (Personal Branding)"]:::career
        C6["Connector Liam <br> (Networking)"]:::career
        C7["Commander Gideon <br> (Productivity/Execution)"]:::career
    end

    Chief --> AcademicsAdmissions
    Chief --> TechnicalDomain
    Chief --> CareerFinance
```

### The Chief Councilor (Final Authority)
- **The Grand Strategist:** Synthesizes insights across career, systems engineering, academia, admissions, wealth creation, psychology, and global mobility to issue the final expected-value path.

### The 15 Specialized Councilors
1. **Academic Excellence (Prof. Aethelgard):** CGPA improvement, semester planning, and re-exam strategies.
2. **Master's Admissions (Dean Sterling):** University shortlisting, timelines, and funding/scholarship access.
3. **Research & Publications (Dr. Linnea):** Research roadmap, papers, and securing at least one arXiv preprint.
4. **GRE & Standardized Testing (Proctor Vance):** Prep metrics, testing timeline, and quantitative/verbal benchmarks.
5. **Technical Depth (Architect Thorne):** Core CS fundamentals (OS, Algorithms, Networks, Databases).
6. **AI & Cloud Infrastructure (Engineer Nova):** MLOps, containerization, GPU serving, and platform engineering.
7. **FinTech & Payment Systems (Director Valerius):** Payments architecture, ledgers, and trade execution engines.
8. **Career & Compensation (Coach Mercer):** Job market demand, salary trajectories, and hitting the $200k/yr / $150k+ remote targets.
9. **Employment & Income (Strategist Kaelen):** Current role alignment, Synthesis Labs engineering transition, and reaching $500+/mo before graduation.
10. **Projects, Portfolio & Open Source (Maintainer Jax):** GitHub portfolio, major open-source contributions, and the "Monolith Project."
11. **Personal Branding (Brander Selene):** Resume optimization, online engineering presence (GitHub/LinkedIn).
12. **Networking & Relationships (Connector Liam):** Mentor relationships, U.S. contacts engagement, and referral networking.
13. **Global Mobility & Immigration (Consul Amara):** U.S. visa preparation, financial sponsorship logic, and relocation.
14. **Financial Planning (Treasurer Silas):** tech acquisition (MacBook by 2028), application fee budgeting, savings.
15. **Productivity & Execution Systems (Commander Gideon):** Focus management, habit loops, and the dashboard "Freeze" system.

---

## 16. THE COMEBACK RECALIBRATION (Council Deliberation - June 2026)

The Council performed a gap analysis against Sayuz's $200k/yr post-MS goal. While initial academic grades ('D's in OS, Java, COA) presented a massive red flag, **new context has shifted the trajectory to "Highly Viable with Extreme Execution Risk."**

**The Asymmetrical Advantages:**
- **The "Invisible" Re-exams:** Sayuz has 3 re-exam slots scheduled for Semester 6 (April 2027) to overwrite the 'D's in OS, COA, and Java without transcript penalty. This effectively salvages the academic foundation for top MS CS (Systems) programs.
- **US Mentorship Access:** Direct access to US-based professors and industry pros to review systems/backend projects. 
- **The "Freeze" System:** A self-imposed focus lock in the dashboard to prevent "shiny object syndrome" and enforce 90-day execution blocks on hard technical skills.

**The Immediate Bottlenecks & Mandates (Next 6 Months):**
1. **The Sem 5/6 Execution Trap:** Because re-exam slots are reserved for past failures, Sem 5/6 (Networks, Algorithms) are a zero-mistake zone. Must score 'O' or 'E' on the first try.
2. **Mentor Utilization:** Mentorship is useless without output. Must transition from social media marketing at Synthesis Labs to building a hardcore financial backend project (e.g., CDC pipeline, matching engine) to present to mentors for architectural review.
3. **Activate the Freeze:** Stop building dashboard aesthetics. Activate the "Freeze" protocol immediately and focus 100% on Data Structures, Algorithms, and the core backend project.

---

## 17. THE GRAND SPECIALIZATION PIVOT (AI & FinTech Infrastructure)

Based on a review of Semesters V-VIII, the Council mandates a full strategic pivot away from pure front-end or basic FinTech towards **High-Performance Distributed Systems (AI Infrastructure & FinTech Plumbing)**.
- **The Rationale:** Pure Quant is gatekept by math PhDs; pure ML is gatekept by Stanford/MIT PhDs. AI Infrastructure (the backend plumbing, GPU orchestration, low-latency model serving) is the highest-demand, lowest-supply bottleneck in the global tech market. It yields the highest probability of a $150k+ remote role or $200k+ post-MS role.

```mermaid
graph TD
    classDef target fill:#d4edda,stroke:#28a745,stroke-width:2px;
    classDef skip fill:#f8d7da,stroke:#dc3545,stroke-width:2px;

    ML["Pure ML Research <br> (PhD Gatekeeping: High / Saturated)"]:::skip
    Quant["Pure Quantitative Finance <br> (PhD/Ivy Gatekeeping: High)"]:::skip
    Frontend["Basic Front-End / Web <br> (Low Barrier / Low Demand)"]:::skip
    AIInfra["AI & FinTech Infrastructure <br> (Systems Complexity: High / Supply: Low)"]:::target

    AIInfra --> Target["Target: MS CS Systems / MLOps / Distributed Systems"]
```

- **The Elective Fortress:** Sayuz must use his 5 Professional Electives and 4 Open Electives to take hard backend courses (Cloud Computing, Distributed Systems, Advanced Databases, Parallel Computing) to prove systemic rigor and overwrite past poor grades. For Semester 5, the chosen electives are **Distributed Operating Systems (PE-I)** for OS transcript redemption and **Data Mining & Data Warehousing (PE-II)** for database systems alignment and GPA protection.
- **The 16-Credit Arsenal:** Sayuz has 16 credits of project work (Sem 6, 7, 8). These must not be wasted on generic CRUD apps. The mandate is to build one massive, contiguous, open-source AI Infrastructure tool (e.g., a custom inference engine in C++/Rust, or a distributed vector database) over 1.5 years to present to US mentors and admissions committees.

---

## 18. THE ADMISSIONS CV AUDIT & REDEMPTION MARKERS (Council Deliberation - June 2026)

The Council performed a quantitative audit of **~1,000 international admissions profiles** who bypassed low undergraduate GPAs to secure MS CS seats at top-tier U.S. programs. The findings are documented in the admissions analysis report [admissions_cv_audit_analysis.md](file:///C:/Users/achar/.gemini/antigravity/brain/0c6edd3d-5b86-4fb3-90f8-c1e59886c360/admissions_cv_audit_analysis.md).
- **Core CS GPA Isolation:** Explicitly highlighting the upper-level CS and Math GPA (9.0+/10) on the CV header to show that early grades were an anomaly.
- **Quantitative GRE Filter Bypass:** Scoring 168+ on the GRE Quantitative section to bypass automated GPA cutoffs and force a human admissions review.
- **Telemetry & Production Verification:** Writing quantitative systems metrics (e.g. throughput, scaling latency, compute cost savings) instead of generic tasks.
- **arXiv preprints:** Hosting at least one benchmark paper on arXiv to establish academic research credibility.

### 18.1 MANDATED GRE PREPARATION MATERIALS & STRATEGY

To secure the required 168+ Quant and target a perfect 170, the Council has codified the official prep materials and sequencing strategy:
- **Core Textbooks:**
  1. **ETS GRE Super Power Pack (Latest Edition):** The absolute standard for realistic exam logic and verbal nuance. Must be used in Phase 2 for strategy application, verbal drills, and final mock test calibration.
  2. **Manhattan Prep 5 lb. Book of Practice Problems (Latest Edition):** The quant drill engine. Must be used in Phase 1 for high-volume concept reinforcement and speed building. Verbal sections must be skipped.
- **Sequencing Strategy:** Manhattan Prep 5 lb. is deployed first to solidify foundations and eliminate raw math errors. The ETS Super Power Pack is deployed second to master the specific logical traps and trickery of the actual exam.

---

## 19. GLOSSARY

| Term | Meaning |
|---|---|
| Newsprint Aesthetic | The editorial newspaper-style design system: off-white bg, ink black borders, editorial red accents, sharp corners, serif typography |
| Editorial Red | `#CC0000` — the accent color used for active borders, highlights, tags |
| Ink Black | `#111111` — used for all borders, primary text |
| Collapsed Grid | The CSS pattern where gap=0 and borders are assigned to create seamless newspaper column grids |
| Hard Shadow | `4px 4px 0px 0px #111111` — offset shadow used on hover to simulate physical card lifting |
| Layer 1–4 | Seniority levels: L1=Foundations, L2=Core Infra, L3=AI/Cloud Specialization, L4=Elite/CTO |
| Track | Career focus: AI Engineering / Cloud/Infra / Both (Overlap/MLOps) |
| MSCF | Master of Science in Computational Finance (CMU's program) |
| MSFE | Master of Science in Financial Engineering (Columbia's program) |
| MFE | Master of Financial Engineering (generic) |
| GA | Graduate Assistantship (UGA) — tuition waiver + stipend |
| RA/TA | Research/Teaching Assistantship |
| Fulbright | Fulbright Foreign Student Program — full scholarship from Nepal government |
| if.market | Abhishek Dev's startup — conditional markets exchange on Solana/Hyperliquid |
| Synthesis Labs | Sayuz's current employer (Abhishek Dev's company) |
| Admit Cohorts | `assets/data/admit-cohorts.json` — GRE/CGPA percentile benchmarks per school |
| roadmapState_v1 | localStorage key used by roadmap-addons.js |
| roadmap-progress | localStorage key for skill card progress (todo/learning/mastered) |

---

## 20. DATA VISUALIZATION SYSTEMS (IMPLEMENTED - JULY 2026)

To elevate profile decision intelligence and reduce visual clutter, the visualization systems across the dashboards have been consolidated into unified multi-dimensional charts:

### 20.1 Career Roadmap Dashboard
- **Consolidated Career & Finance Dashboard Line Chart (`careerWealthChart`):** A unified 5-dimensional interactive chart using dual Y-axes to overlay:
  - **Left Y-Axis (USD Finance):** Starting Salary (dashed black), Ceiling Potential (dashed light-black), and Cumulative Savings (red fill, bound to the interactive savings rate slider).
  - **Right Y-Axis (Index Score %):** Hiring Demand % and AI Automation Risk %.
  - Updates dynamically as the user modifies the savings rate slider.

### 20.2 College Application Dashboard
- **Unified Admissions Landscape Bubble Chart (`admissionsLandscapeChart`):** Replaces the separate Admissions Master (deadlines/prob) and Admissions Threshold (scatter plot) tabs. It overlays:
  - **X-Axis:** Cohort GRE Quant Score (153 to 172).
  - **Y-Axis:** Cohort CGPA (6.5 to 9.5).
  - **Bubble Size:** Live Admission Probability (larger bubble = higher probability, scaled from 0% to 100%).
  - **Bubble Color:** University Tier (Reach = Red, Target = Blue, Safety = Green).
  - **Live Profile Indicator:** A pulsing red ring indicating Sayuz's current CGPA and GRE Quant credentials, showing alignment with target cohorts in real-time.
- **Net Funding Gap Waterfall Chart:** A horizontal stacked bar chart showing total Cost of Attendance (COA) subtracted by expected scholarships and assistantships, visualizing exact remaining loan/funding obligations.

### 20.3 Documentation Visualization Audit (July 2026)
A comprehensive [Visualization Audit](file:///C:/Users/achar/.gemini/antigravity/brain/72077443-a845-4651-8630-5e68775ee28f/visualization_audit_report.md) was executed on the project's markdown assets (`PROJECT_CONTEXT.md` and `student_profile_discovery.md`). 

Additionally, a [Detailed 59-Item Visualization Opportunity Audit](file:///C:/Users/achar/.gemini/antigravity/brain/72077443-a845-4651-8630-5e68775ee28f/detailed_visualization_audit.md) was compiled across all 20 sections of `PROJECT_CONTEXT.md`, detailing best visual types, mapping details, and establishing a Top 10 High-Impact Shortlist (e.g., Council 15+1 Org Chart, SGPA Trend Line Chart, and Data Model ER/UML Diagram).

---

## 21. CODING AGENT STACK SPECIALIZATION (JULY 2026)

To streamline automation of dashboard maintenance, updates, and feature additions, a specialized prompt-engineering and environment protocol has been implemented for interactive coding agents (Codex, Claude Code, Pi) running in local shells:
- **Environment Rules:** Enforces mandatory pseudo-terminal (`pty:true`) shell allocations to prevent agent terminal hangs.
- **Aesthetic Enforcement:** Instructs agents to strictly preserve the **Newsprint Aesthetic** (`border-radius: 0px`, no shadows, serif/monospace typography overrides, and collapsed borders).
- **Core Storage Integrity:** Directs logical changes to synchronize with existing `localStorage` keys (`roadmapState_v1`, `roadmap-progress`) and curated assets.
- **Protocol Location:** Fully detailed in the newly established guide [agent_coding_guide.md](file:///c:/Users/achar/OneDrive/Desktop/roadmap/agent_coding_guide.md).

---

*End of PROJECT_CONTEXT.md — Total knowledge base for this project.*
*Update this file whenever: major new features are built, new data is added, design decisions change.*


