# 🗞️ Coding Agent Stack Specialization Protocol
> **System Class:** Developer Operations Layer (DevOps) | **Active Scope:** `c:/Users/achar/OneDrive/Desktop/roadmap`
> This document governs environment setups, coding prompts, and UI design bounds for all autonomous coding agents executing edits in the Pulse ecosystem.

---

```mermaid
graph TD
    subgraph Execution Pipeline
        A["Terminal Command (pty:true)"] --> B["Focused workdir Context"]
        B --> C["Aesthetic Matcher (Newsprint Rules)"]
        C --> D["State Binding (roadmapState_v1 / roadmap-progress)"]
        D --> E["Compile Target (pulse_consolidated.html)"]
    end
    
    style A fill:#CC0000,stroke:#111111,stroke-width:2px,color:#FFFFFF
    style B fill:#F5F5F5,stroke:#111111,stroke-width:1px,color:#111111
    style C fill:#F5F5F5,stroke:#111111,stroke-width:1px,color:#111111
    style D fill:#F5F5F5,stroke:#111111,stroke-width:1px,color:#111111
    style E fill:#111111,stroke:#111111,stroke-width:2px,color:#FFFFFF
```

---

## ⚠️ Critical Environment Configuration

> **IMPORTANT**
> Coding agents are interactive terminal CLIs. They require a pseudo-terminal (PTY) allocation. If run without PTY, processes will freeze or output corrupted characters.

```bash
# ✅ CORRECT INVOCATION (Allocates PTY)
bash pty:true workdir:c:/Users/achar/OneDrive/Desktop/roadmap command:"codex exec --full-auto 'Add a new mock score category to the GRE prep mock trajectory graph'"

# ❌ INCORRECT INVOCATION (Will hang or fail to parse input)
bash workdir:c:/Users/achar/OneDrive/Desktop/roadmap command:"codex exec 'Update timeline'"
```

---

## 📂 Focused Context Directory Mapping

To prevent agents from reading unrelated files (preventing context bloat), restrict their working directory context to these target subfolders:

| Component Target | Path Scope (`workdir`) | System Responsibilities / Context Boundaries |
| :--- | :--- | :--- |
| **Aura Calendar** | `c:/Users/achar/OneDrive/Desktop/roadmap/apps/calendar-app` | Academic calendar engine, Event logic updates (`app.js`, `style.css`) |
| **Jobs Database** | `c:/Users/achar/OneDrive/Desktop/roadmap/assets/js` | Curated Job Board JSON arrays (`jobs-data.js`), CRM state mappings |
| **Main App Dashboards** | `c:/Users/achar/OneDrive/Desktop/roadmap/apps` | Career Stack pages, Admissions analysis dashboard views, Projects page |
| **Global Workspace** | `c:/Users/achar/OneDrive/Desktop/roadmap` | System compilation scripts, global configs, context metadata |

---

## 🎨 The UI/UX Code Design Rules (Strict Newsprint Aesthetic)

> **WARNING**
> Coding agents must never output standard rounded UI components, modern shadows, or gradient backgrounds. All modifications to markup and CSS must adhere strictly to the Newsprint Aesthetic.

### Visual Styling Constraints Table
| Aesthetic Property | Required CSS Rules | Layout Outcome |
| :--- | :--- | :--- |
| **Corners** | `border-radius: 0px !important;` | Sharp corners on cards, buttons, modals, input elements |
| **Shadows & Filters** | `box-shadow: none !important; backdrop-filter: none !important;` | Eliminates modern standard glows and glassmorphism |
| **Hover Feedback** | `box-shadow: 4px 4px 0px 0px #111111; transform: translate(-2px, -2px);` | Distinct physical paper lifting animation |
| **Primary Accent** | `#CC0000` (Editorial Red) | Focus indicators, active borders, critical alerts, priority tags |
| **Primary Borders** | `1px solid #111111` (Ink Black) | Outlines all grids, panels, and borders |
| **Primary Text** | `font-family: 'Lora', Georgia, serif; text-align: justify;` | High readability newspaper columns for narrative sections |
| **Header Text** | `font-family: 'Playfair Display', serif; font-weight: 700;` | Editorial title aesthetics |
| **Badges / Tags** | `font-family: 'JetBrains Mono', monospace; text-transform: uppercase;` | Blueprint look for tags and metric values |

---

## ⚙️ Storage & State Binding Systems

Any logic adjustments must cleanly link to our client-side state engines:

* **`localStorage['roadmapState_v1']`**:
  * Tracks admissions probability calculations.
  * Tracks pipeline status: `researching` | `shortlisted` | `lor_requested` | `sop_drafted` | `submitted` | `interview` | `decision`.
  * Stores checklist items, sensitivity matrix parameters, and personal CRM comments.
* **`localStorage['roadmap-progress']`**:
  * Tracks skill completion matrices: `{ cardId: 'todo' | 'learning' | 'mastered' }`.
  * Adjusting this state requires calling the global trigger that updates the **Progress Radar Chart** (`careerWealthChart` / stat counters).
* **`assets/js/jobs-data.js`**:
  * Central static jobs library containing targets mapped to project matches: `cdc-pipeline` or `trading-backtester`.

---

## 🛠️ Specialized Commands & Pipeline Automation

### 1. Rebuild Consolidated SPA Dashboard
When files in `apps/` or `assets/` change, compile the consolidated dashboard to update the master file:
```bash
bash pty:true workdir:c:/Users/achar/OneDrive/Desktop/roadmap command:"node scripts/compile_dashboard.js"
```

### 2. Upgrading Portfolio Keyword Matchers
Instruct the coding agent to scan structural projects and update similarity vectors in the recruiter match logic:
```bash
bash pty:true workdir:c:/Users/achar/OneDrive/Desktop/roadmap command:"codex exec --full-auto 'Parse apps/projects.html and update the portfolio matching matrix inside assets/js/job-dashboard.js to match new systems infrastructure keywords.'"
```

### 3. Shift Admissions GPA Trend Graph
Recalibrate trajectory parameters programmatically:
```bash
bash pty:true workdir:c:/Users/achar/OneDrive/Desktop/roadmap command:"codex exec --full-auto 'Edit the projected GPA trajectory SVG path inside apps/ai_cloud_engineering_career_roadmap.html to align with a 9.20 SGPA target in Semester 5.'"
```

---

## 🔔 Immediate Developer Heartbeat Notifications

> **TIP**
> Ensure background execution loops finish by pushing a notification event immediately back to the master shell. Append this exact notification sequence to any long-running agent prompt:

```markdown
When completely finished, run this command to notify the parent shell:
openclaw system event --text "Done: [Brief summary of the updates compile outcome]" --mode now
```
