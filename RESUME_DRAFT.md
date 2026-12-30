# Ameya Kharkar — Resume Draft

> **Draft note:** Every detail below is pulled strictly from your verified portfolio files (`src/data/profile.js` and `src/content/cases/`). No dates, grades, metrics, or links have been invented. Fill in or delete the `[TODO: ...]` lines before sending.

---

## Header / Contact

**Ameya Kharkar**  
Mumbai, India  
- **Email:** `[TODO: Add public email address]`
- **Phone:** `[TODO: Add phone number (optional)]`
- **GitHub:** https://github.com/kharkarameya-cpu
- **LinkedIn:** https://www.linkedin.com/in/ameya-kharkar-55b237337/
- **Portfolio:** `[TODO: Add live portfolio URL once deployed]`

---

## Summary

Computer Engineering student at FRCRCE, Mumbai, building full-stack web applications, data/ML decision-support tools, and interactive Unity/C# game systems. Interested in turning practical ideas into working software across backend APIs, relational databases, applied machine learning, and gameplay engineering.

---

## Education

**Fr. Conceicao Rodrigues College of Engineering (FRCRCE)** — Mumbai, India  
*Bachelor of Technology (BTech), Computer Engineering* | October 2025 – June 2029  
- Activities & societies: Game Developers Association (GDA CRCE), Films Society of CRCE
- Focus areas: C++ and object-oriented languages
- `[TODO: Add CGPA if you want it listed]`

**IIT Madras Centre for Outreach and Digital Education**  
*Programming and Data Science — Foundational Level* | `[TODO: Confirm official wording & issue date]`  
- Structured foundational coursework in programming and data science.

---

## Experience

**Game Programmer — GDA CRCE**  
*Self-employed · Mumbai · On-site* | August 2026 – Present  
- Developing new game projects using Unity and C#, collaborating from initial concept onward.
- Implementing gameplay programming, player mechanics, combat systems, and interactive environments.

**Student Volunteer — We Can We Will Foundation**  
*Internship · Mumbai, Maharashtra · On-site* | August 2026 – October 2026  
- Supported community initiatives during volunteer internship.
- `[TODO: Add 1–2 specific tasks or activities you contributed to, if desired]`

**Workforce — Film Society CRCE**  
*Self-employed · Mumbai · On-site* | August 2025 – March 2026  
- Contributed as a workforce member at FilmSoc CRCE and helped organize *"The CineCRCE"*.
- `[TODO: Confirm spelling of "The CineCRCE" and optionally add photography/event responsibilities]`

---

## Projects

**IR-Setu (RailBlock-AI) — Indian Railways Intelligent Block Planner (SIH26027)**  
*Python · FastAPI · scikit-learn · NumPy · Google OR-Tools CP-SAT · React 19 · Vite 7 · Tailwind CSS · Recharts · Leaflet · SQLite*  
- Repository: https://github.com/kharkarameya-cpu/irsetu
- Built a full-stack decision-support prototype for Smart India Hackathon problem SIH26027 that converts railway maintenance defects and tasks into prioritized, corridor-safe block recommendations for human dispatcher review.
- Implemented calibrated `HistGradientBoostingClassifier` risk estimation, explainable 0–100 priority scoring, task-duration and overrun estimation, corridor clustering, and shadow-window scheduling with Google OR-Tools CP-SAT.
- Built FastAPI endpoints (defects, AI planning, approvals, analytics, weather, optional RailRadar snapshots) connected to a React 19 dashboard with a Multi-Track Block Timetable and Leaflet map.
- *Prototype & evaluation note (synthetic/demo data, non-production):* committed five-fold chronological report inside the repo reports 0.766 Risk ROC-AUC, 0.780 Overrun ROC-AUC, 0.993 Duration R², and ~91.4 ms optimization runtime with 0 recorded violations. Not deployed at Indian Railways.

**Niche — Social Discovery Platform (`Niche-Social-APP`)**  
*Next.js · React · TypeScript · PostgreSQL · Prisma · Git*  
- `[TODO: Add public GitHub URL and live demo URL, if deployed]`
- Designed and structured a web-first social discovery application focused on topic-driven communities and cleaner discovery flows.
- Modeled relational social entities and typed frontend-to-database boundaries using Prisma ORM and PostgreSQL.

**Crop Yield Analysis & Prediction Dashboard**  
*Python · Data Analysis · Dashboard Design*  
- `[TODO: Add repository URL, dataset citation, modeling algorithm(s), and verified evaluation metrics]`
- Structured an end-to-end workflow separating raw-data preprocessing, yield-prediction modeling, and readable dashboard presentation.

**Unity Game Development & Gameplay Systems**  
*Unity · C# · Gameplay Loops · Animation Controllers*  
- `[TODO: List specific game titles / itch.io or demo clips, keeping GDA CRCE work and personal prototypes clearly separated]`
- Built modular gameplay systems covering responsive player movement, combat timing/feedback, world object interactions, animation state wiring, and scene integration.

---

## Technical Skills

- **Languages:** Java, Python, C++, C#, JavaScript, TypeScript
- **Frontend:** React, Next.js, Vite, Tailwind CSS, Recharts, Leaflet
- **Backend, Data & ML:** FastAPI, PostgreSQL, Prisma, scikit-learn, NumPy, Google OR-Tools CP-SAT
- **Game Development:** Unity, C#, Gameplay Programming
- **Tools & Infrastructure:** Git, Docker, Linux, Server-side development, Networking

---

## Quick Checklist Before Exporting to PDF
- [ ] Add email address (and phone number if wanted)
- [ ] Add live portfolio URL
- [ ] Confirm IIT Madras Foundational Level date and exact wording
- [ ] Add any verified achievements, hackathon results, or certifications (if applicable)
- [ ] Add public GitHub URL for `Niche-Social-APP` and verified details/metrics for Crop Yield Dashboard
- [ ] Double-check resume length (ideally 1 clean page for student/internship applications)
- [ ] Export to PDF and optionally link it from your portfolio (`links.resumePdf` in `src/data/profile.js`)
