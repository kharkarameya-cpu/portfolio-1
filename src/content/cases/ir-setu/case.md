<!-- config
{
  "id": "ir-setu",
  "caseOrder": 5,
  "slugByLocale": {
    "en": "ir-setu"
  },
  "repositoryUrl": "https://github.com/kharkarameya-cpu/irsetu",
  "socialImage": {
    "en": ""
  },
  "title": {
    "show": true,
    "en": "IR-Setu (RailBlock-AI) — Indian Railways Intelligent Block Planner"
  },
  "shortDesc": {
    "show": true,
    "en": "AI-assisted railway maintenance block planning platform combining FastAPI, scikit-learn, Google OR-Tools CP-SAT, and a React 19 + Vite dashboard (SIH26027)."
  },
  "readTime": {
    "en": "4 min"
  },
  "kicker": {
    "en": "FLAGSHIP · AI + FULL-STACK"
  },
  "thumbSrc": {
    "en": "src/content/cases/ir-setu/railblock-ai.png"
  },
  "thumbCategory": "desktop",
  "thumbBrand": "apple",
  "thumbModel": "Apple MacBook Air M5",
  "thumbColor": "Apple iMac 24 Silver",
  "showCover": true,
  "showSummary": true,
  "summary": {
    "en": "Full-stack decision-support prototype for Smart India Hackathon problem SIH26027 that turns railway maintenance defects and tasks into prioritized, coordinated maintenance blocks."
  },
  "summaryProps": {
    "text": {
      "en": "Repository-reported evaluation results below come from a committed five-fold chronological report using synthetic/demo data (labeled Non-production inside the repo)."
    },
    "active": true,
    "labelHeader": {
      "en": "Repo-Reported Evaluation (Synthetic / Demo Data)"
    },
    "showMetrics": true,
    "ariaLabel": {
      "en": "Repository-reported synthetic demo evaluation metrics"
    },
    "metrics": [
      {
        "value": "0.766",
        "label": { "en": "Risk ROC-AUC (demo)" },
        "variant": "default",
        "ariaLabel": { "en": "Risk model ROC-AUC 0.766 on synthetic demo data" }
      },
      {
        "value": "0.780",
        "label": { "en": "Overrun ROC-AUC (demo)" },
        "variant": "default",
        "ariaLabel": { "en": "Overrun model ROC-AUC 0.780 on synthetic demo data" }
      },
      {
        "value": "0.993",
        "label": { "en": "Duration R² (demo)" },
        "variant": "default",
        "ariaLabel": { "en": "Duration model R squared 0.993 on synthetic demo data" }
      },
      {
        "value": "~91.4 ms",
        "label": { "en": "Pipeline runtime (0 violations)" },
        "variant": "default",
        "ariaLabel": { "en": "Pipeline optimization runtime approximately 91.4 milliseconds with 0 recorded violations" }
      }
    ]
  },
  "showReader": true,
  "showToc": true,
  "showNavigator": true,
  "showPlayer": false,
  "visibility": {
    "web": true,
    "crawlers": true,
    "ai": true,
    "locales": {}
  },
  "isProtected": false,
  "isUnlocked": false,
  "social": {
    "share": { "enabled": true, "icon": "share", "icon-variant": "outline", "tooltip": { "en": "Share link" } },
    "linkedin": { "enabled": true, "icon": "linkedin", "icon-variant": "outline", "tooltip": { "en": "Share on LinkedIn" } },
    "x": { "enabled": false, "icon": "x", "icon-variant": "outline", "tooltip": { "en": "Share on X" } },
    "facebook": { "enabled": false, "icon": "facebook", "icon-variant": "outline", "tooltip": { "en": "Share on Facebook" } }
  }
}
-->

<!-- lang:en -->
# IR-Setu (RailBlock-AI) — Indian Railways Intelligent Block Planner

**IR-Setu (RailBlock-AI)** is a full-stack, AI-assisted decision-support prototype created for Smart India Hackathon problem **SIH26027**. It translates railway maintenance defects and tasks into prioritized, coordinated maintenance block recommendations that stay explainable and reviewable by a human dispatcher.

- **Repository:** [github.com/kharkarameya-cpu/irsetu](https://github.com/kharkarameya-cpu/irsetu)

> **Prototype & data disclosure:** Training and evaluation include synthetic/generated and mock datasets, and the committed evaluation report explicitly labels risk outputs **"SYNTHETIC/DEMO ESTIMATES (Non-production)"**. Live RailRadar features require a configured API key. This project is not deployed at Indian Railways and is not integrated with production TMS, SMMS, TDMS, or COA systems.

## Dashboard Preview

![RailBlock-AI dashboard showing ML Risk, Ranking, Grouping, and Scheduling pipeline stages, Multi-Track Block Timetable weekly view, Live Network Status, and Upcoming Critical Blocks](/images/railblock-ai.png)
*RailBlock-AI (IR-Setu) interface screenshot showing the Multi-Track Block Timetable weekly window, pipeline stages, and operational status panels.*

## System Architecture

```mermaid
flowchart LR
  Data["Defects, Records & Timetables"] --> Feat["Spatial / Temporal Features"]
  Feat --> ML["Risk & Duration Estimation"]
  ML --> Rank["Explainable Priority (0–100)"]
  Rank --> Group["Corridor Clustering"]
  Group --> Opt["Shadow-Window & OR-Tools CP-SAT"]
  Opt --> Sim["Impact Simulation"]
  Sim --> Dispatch["Dispatcher Review & Approval"]
```

## Verified Repository Stack

| Layer | Technologies |
| --- | --- |
| Backend | Python, FastAPI, Uvicorn, Pydantic, HTTPX |
| ML & Data | scikit-learn, NumPy, pandas-style CSV workflows, Joblib |
| Optimization | Google OR-Tools CP-SAT + deterministic corridor grouping & shadow-window scheduling |
| Frontend | React 19, Vite 7, Tailwind CSS, Recharts, Leaflet / React-Leaflet, GSAP, Lucide React, KaTeX |
| Storage | CSV / JSON datasets, SQLite mock-project database, in-memory demo data |

## Implemented Modules

1. **Maintenance risk prediction** — Calibrated `HistGradientBoostingClassifier` predicting a 30-day failure outcome.
2. **Explainable 0–100 priority scoring** — Combines ML risk, urgency, asset criticality, safety risk, operational impact, and overdue status.
3. **Task-duration & overrun estimation** — ML-based duration regression and overrun classification modules.
4. **Corridor-aware clustering & shadow-window scheduling** — Accounts for task duration, crew allocation, kilometre containment, and train traffic.
5. **Operational impact simulation** — Asset-availability modeling alongside what-if and alternative-plan API surfaces.
6. **FastAPI service layer** — Endpoints for defects, maintenance, AI planning, analytics, approvals, pipeline visualization, weather, and RailRadar integration.
7. **React 19 operations dashboard** — Views for AI planning, approvals, defects, maintenance, analytics, reports, COA timetables, and a Leaflet railway network map.
8. **RailRadar integration** — Train routes, lookups, station data, and live-map snapshots when API credentials are configured.

## Evaluation Evidence (Demo / Synthetic Data)

From the committed five-fold chronological evaluation report inside the repository:

| Metric | Reported Value | Notes |
| --- | --- | --- |
| Risk model ROC-AUC | **0.766** | Five-fold chronological eval · synthetic/demo |
| Overrun model ROC-AUC | **0.780** | Same committed evaluation report |
| Duration model R² | **0.993** | Same committed evaluation report |
| Optimization runtime | **~91.4 ms** | **0 recorded violations** in that evaluation run |

These numbers demonstrate the working prototype pipeline on demo data only and must not be interpreted as validated production railway safety performance.
