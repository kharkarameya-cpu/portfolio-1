<!-- config
{
  "id": "crop-yield-dashboard",
  "caseOrder": 20,
  "slugByLocale": {
    "en": "crop-yield-dashboard"
  },
  "socialImage": {
    "en": ""
  },
  "title": {
    "show": true,
    "en": "Crop Yield Analysis & Prediction Dashboard"
  },
  "shortDesc": {
    "show": true,
    "en": "A data-focused project exploring crop-yield analysis, prediction workflows, and dashboard presentation."
  },
  "readTime": {
    "en": "3 min"
  },
  "kicker": {
    "en": "DATA & ANALYTICS"
  },
  "thumbSrc": {
    "en": "src/content/cases/crop-yield-dashboard/cover.svg"
  },
  "thumbCategory": "desktop",
  "thumbBrand": "apple",
  "thumbModel": "Apple MacBook Air M5",
  "thumbColor": "Apple iMac 24 Silver",
  "showCover": true,
  "showSummary": true,
  "summary": {
    "en": "Analytical dashboard project combining data exploration and yield prediction concepts."
  },
  "summaryProps": {
    "text": {
      "en": "No synthetic accuracy metrics or unverified dataset claims are displayed here. Confirmed model evaluations and dashboard screenshots can be inserted directly in this Markdown case."
    },
    "active": true,
    "labelHeader": {
      "en": "Project Overview"
    },
    "showMetrics": false,
    "ariaLabel": {
      "en": "Project overview summary"
    }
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
    "linkedin": { "enabled": false, "icon": "linkedin", "icon-variant": "outline", "tooltip": { "en": "Share on LinkedIn" } },
    "x": { "enabled": false, "icon": "x", "icon-variant": "outline", "tooltip": { "en": "Share on X" } },
    "facebook": { "enabled": false, "icon": "facebook", "icon-variant": "outline", "tooltip": { "en": "Share on Facebook" } }
  }
}
-->

<!-- lang:en -->
# Crop Yield Analysis & Prediction Dashboard

A data science and visualization project centered on analyzing crop-yield factors and presenting prediction workflows inside an interactive dashboard.

> Note: Cover visuals on this page are illustrative schematics—no fabricated model accuracy scores or synthetic figures are included.

## Workflow Overview

```mermaid
flowchart LR
  Raw["Raw Dataset"] --> Prep["Cleaning & Preprocessing"]
  Prep --> Model["Analysis & Prediction"]
  Model --> Dash["Interactive Dashboard"]
```

## Focus Areas

- Structuring data preprocessing before exploratory analysis and modeling.
- Separating analytical computation from dashboard presentation so insights remain readable.
- Presenting results clearly for non-technical interpretation without overstating precision.

## Technical Context

- **Language / Focus:** Python, Programming & Data Science fundamentals
- **Presentation:** Web dashboard layout for exploring trends and comparisons

## Verification Checklist Before Final Publish

Update `src/content/cases/crop-yield-dashboard/case.md` once confirmed:

- Exact dataset name and source citation
- Preprocessing steps and chosen modeling algorithm(s)
- Verified evaluation metrics (from actual notebook/run logs)
- Dashboard screenshots and repository link
