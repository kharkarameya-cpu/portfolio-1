<!-- config
{
  "id": "niche-social-platform",
  "caseOrder": 10,
  "slugByLocale": {
    "en": "niche-social-platform"
  },
  "socialImage": {
    "en": ""
  },
  "title": {
    "show": true,
    "en": "Niche — Social Discovery Platform"
  },
  "shortDesc": {
    "show": true,
    "en": "A social application project focused on community discovery and full-stack web architecture."
  },
  "readTime": {
    "en": "3 min"
  },
  "kicker": {
    "en": "FULL-STACK WEB"
  },
  "thumbSrc": {
    "en": "src/content/cases/niche-social-platform/cover.svg"
  },
  "thumbCategory": "desktop",
  "thumbBrand": "apple",
  "thumbModel": "Apple MacBook Air M5",
  "thumbColor": "Apple iMac 24 Silver",
  "showCover": true,
  "showSummary": true,
  "summary": {
    "en": "Full-stack social discovery application project referenced under the repository name Niche-Social-APP."
  },
  "summaryProps": {
    "text": {
      "en": "Documented here with verified project scope only. Repository URL, screenshots, and finalized feature notes can be added as they are confirmed."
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
# Niche — Social Discovery Platform

**Niche** is a social discovery application project built to explore modern full-stack web architecture, relational data modeling, and community-oriented user flows.

> Note: This case study uses a schematic cover illustration until verified screenshots and the public repository URL for `Niche-Social-APP` are linked.

## Problem & Direction

General-purpose social feeds often make it harder to surface focused communities and topic-driven conversations. Niche explores a web-first approach centered on cleaner discovery paths backed by a structured relational database.

## Conceptual Architecture

```mermaid
flowchart LR
  UI["React / Next.js UI"] --> API["App Server Layer"]
  API --> ORM["Prisma ORM"]
  ORM --> DB[("PostgreSQL")]
```

## Technology Direction

| Layer | Technologies |
| --- | --- |
| Frontend | React, Next.js, TypeScript |
| Data Access | Prisma |
| Database | PostgreSQL |
| Version Control | Git (`Niche-Social-APP`) |

## What This Case Covers

- Structuring a full-stack web application across frontend components and backend data boundaries.
- Modeling social entities and discovery relationships with a relational schema.
- Planning clear case-study documentation without claiming unverified features or metrics.

## Next Details to Attach

When publishing the final version of this portfolio, this markdown file (`src/content/cases/niche-social-platform/case.md`) is the single place to add:

- The verified GitHub URL for `Niche-Social-APP`
- Real screenshots or short UI walkthrough clips
- Confirmed list of shipped features and individual engineering contributions
- Live deployment URL, if deployed
