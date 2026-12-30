

------------------------------------------------------------------------

## 1. Resume and Profile Analysis

### 1.1 LinkedIn profile reference


The URL has been added as the verified profile destination supplied by the owner. The profile's About, Experience, Education, Skills, Featured, and certification content was not accessible through the public page in this session (LinkedIn restricted automated access). Therefore, no LinkedIn-specific job titles, dates, skills, endorsements, credentials, or achievements have been inferred. Import the LinkedIn profile PDF or paste those sections to complete a factual cross-check and revise the portfolio content.

### 1.2 Professional positioning

Present Ameya as a **Computer Engineering student who builds across
software, data, and interactive experiences**. The strongest
differentiator is the combination of: - Full-stack application
development and database-backed projects. - Practical game development
using Unity and C#. - Programming and Data Science education through IIT
Madras. - Hands-on server infrastructure and Minecraft ecosystem
development, including plugins and server operations.

Avoid presenting the profile as a senior engineer or specialist with
years of industry experience. The tone should be capable, technically
curious, hands-on, and evidence-led.

**Suggested headline:**\
"Computer Engineering Student building full-stack products, data-driven
tools, and interactive game experiences."

**Suggested short intro:**\
"I'm Ameya, a Computer Engineering student interested in building useful
software and interactive experiences. I work across full-stack
development, programming and data science, and Unity game
development---turning ideas into working projects."

### 1.3 Education and learning

-   **Computer Engineering** --- Fr. C. Rodrigues College of Engineering
    (FRCRCE), Mumbai.\
    Current programme status and expected graduation year should be
    confirmed before publishing.
-   **Programming and Data Science --- Foundational Level** --- IIT
    Madras Centre for Outreach and Digital Education.\
    Use the exact official credential title shown on the certificate. Do
    not describe this as a completed BS degree or diploma unless that
    credential has actually been awarded.

### 1.4 Technical skills to represent

Group skills by practical use rather than showing one oversized list.

  -----------------------------------------------------------------------
  Category                            Known skills
  ----------------------------------- -----------------------------------
  Programming                         Java, Python, C++, C#, JavaScript,
                                      TypeScript

  Frontend                            React, Next.js

  Backend / Data                      PostgreSQL, Prisma

  Game development                    Unity, C#

  Tools & infrastructure              Git, Docker, Linux, Pterodactyl

  Domain experience                   Minecraft server infrastructure,
                                      networking, server-side
                                      development, plugin development
  -----------------------------------------------------------------------

Only display a technology as a confident skill if you can discuss a
project or practical use of it in an interview. Consider proficiency
labels such as "Working knowledge", "Built with", and "Currently
exploring" rather than arbitrary percentage bars.

### 1.5 Experience

**Game Programmer — GDA CRCE | Self-employed**  
*August 2026–Present · Mumbai · On-site*

LinkedIn description: developing new game projects using Unity and C#, with a focus on gameplay programming, player mechanics, combat systems, and interactive environments; collaborating on game development from concept onward.

Relevant listed skill: Game Programming.

**Student Volunteer — We Can We Will Foundation | Internship**  
*August 2026–October 2026 · Mumbai, Maharashtra · On-site*

LinkedIn lists this volunteer internship and the skills “Volunteering” and “Community Service”. Specific responsibilities and outcomes are not visible in the supplied screenshot; do not invent them.

**Workforce — Film Society CRCE | Self-employed**  
*August 2025–March 2026 · Mumbai · On-site*

LinkedIn description: worked in the workforce at FilmSoc CRCE and helped organize “The CineCRCE” (event name spelling should be confirmed before publishing).

Relevant listed skill: Photography.

### 1.6 Education

**Fr. Conceicao Rodrigues College of Engineering**  
*Bachelor of Technology (BTech), Computer Engineering · October 2025–June 2029*

LinkedIn activities and societies: Game Developers Association and Films Society of CRCE. Listed skills include C++ and Object-oriented Languages.


### 1.6 Projects to showcase

**IR-Setu — Indian Railways Intelligent Block Planner**  
*AI-assisted railway maintenance block planning · Smart India Hackathon problem SIH26027 · GitHub: https://github.com/kharkarameya-cpu/irsetu*

Built a full-stack decision-support platform that turns railway maintenance defects and tasks into prioritized, coordinated maintenance blocks. The system combines a Python/FastAPI backend with a React 19 + Vite dashboard, machine-learning components, constraint-aware scheduling, railway network visualization, and operational impact analysis.

**Verified repository stack**
- **Backend:** Python, FastAPI, Uvicorn, Pydantic, HTTPX.
- **ML / data:** scikit-learn, NumPy, pandas-style CSV workflows, Joblib; feature engineering from defect history, maintenance records, track measurements, and train timetables.
- **Optimization:** Google OR-Tools CP-SAT alongside a deterministic corridor grouping and shadow-window scheduling pipeline.
- **Frontend:** React 19, React DOM, Vite 7, Tailwind CSS, Recharts, Leaflet / React-Leaflet, GSAP, Lucide React, and KaTeX.
- **Storage / data:** CSV and JSON datasets, SQLite mock-project database, and in-memory demo data.

**Implemented modules visible in the repository**
1. Maintenance risk prediction, including a calibrated HistGradientBoostingClassifier implementation predicting a 30-day failure outcome.
2. Explainable 0–100 maintenance priority scoring using ML risk, urgency, asset criticality, safety risk, operational impact, and overdue status.
3. ML-based task-duration and overrun estimation modules.
4. Corridor-aware task clustering and shadow-window scheduling with duration, crew, kilometre-containment, and train-traffic considerations.
5. Asset-availability / operational impact simulation and what-if / alternative-plan API surfaces.
6. FastAPI endpoints for defects, maintenance, AI planning, analytics, approvals, pipeline visualization, weather, and RailRadar integration.
7. React dashboard pages for AI planning, approvals, defects, maintenance, analytics, reports, COA timetables, and a railway network map.
8. RailRadar service integration for train routes, train lookups, station data, and live-map snapshots when credentials are configured.

**How to explain the architecture visually**
Defect and operations data → spatial/temporal feature engineering → risk and duration estimation → weighted priority ranking → task grouping → feasible shadow-window scheduling / OR-Tools optimization → impact simulation → dispatcher review and approval.

**Evaluation evidence — report as repository-reported, demo-data results**
- Risk model: ROC-AUC **0.766** in the committed five-fold chronological evaluation report.
- Overrun model: ROC-AUC **0.780** in the same report.
- Duration model: R² **0.993** in the same report.
- Pipeline optimization: **~91.4 ms** reported runtime with **0 recorded violations** for that evaluation run.
- The report labels the risk model output **“SYNTHETIC/DEMO ESTIMATES (Non-production)”**. Training and evaluation include synthetic/generated data; these are not validated production results and must not be marketed as live railway safety performance.

**Portfolio presentation**
- Treat this as a flagship AI + full-stack engineering project. Use an architecture diagram, selected dashboard screenshots, and a concise workflow demo.
- Emphasize the engineering challenge: combine predictive signals and operational constraints into explainable scheduling recommendations that remain reviewable by a human dispatcher.
- Explicitly disclose that the repository demonstrates a prototype and uses synthetic/mock datasets in parts; RailRadar live-data features require a configured API key.
- Do not claim deployment at Indian Railways, integration with production TMS/SMMS/TDMS/COA systems, certified safety validation, or real-world operational impact unless separately evidenced.


The following projects have been mentioned previously. Their current
status, exact scope, stack, screenshots, and public links need
verification before launch.

1.  **Niche --- Social Discovery Platform**\
    A social application project. The GitHub repository has been
    referred to as `Niche-Social-APP`. Describe only features that are
    implemented. Add a concise problem statement, your contribution,
    technology stack, screenshots, repository link, and a live demo if
    one exists.

2.  **Crop Yield Analysis & Prediction Dashboard**\
    A data-focused project involving crop-yield analysis and prediction.
    Explain the dataset, preprocessing, model or analytical method,
    evaluation approach, and dashboard functionality only where
    supported by the actual implementation. Do not invent accuracy
    scores.

3.  **Unity Game Development Work**\
    Showcase selected gameplay systems or prototypes built with
    Unity/C#. Possible areas already discussed include player movement,
    combat, interaction, animation, and environment work. Use only work
    that is genuinely part of the GDA role or a separately owned
    project; label the distinction clearly.

4.  **Minecraft Server & Plugin Development**\
    A technically distinctive body of work: operating Minecraft servers,
    developing plugins, and working with Paper/Velocity-style server
    ecosystems and hosting infrastructure. Select two or three concrete
    examples rather than listing every experiment. Clearly distinguish
    personal projects from production work.

5.  **Earlier prototypes (optional)**\
    A sound beat generator and a chat-based website were previously
    mentioned. Include them only if the code or demos are available and
    the projects are worth discussing. Otherwise omit them from the main
    showcase.

### 1.7 Strengths and differentiators

-   Comfortable moving between application development, data work, and
    game development.
-   Practical experience with deployment and server operations, not only
    local coding.
-   Experience building and extending software in the Minecraft
    ecosystem.
-   Cross-language foundation spanning Java, Python, C++, C#, and web
    technologies.
-   Ability to demonstrate work through real repositories, demos,
    technical write-ups, and screenshots.

These are positioning themes, not claims of seniority. Support each with
visible evidence.

------------------------------------------------------------------------

## 2. Website Goals and Audience

**Primary audience:** recruiters, engineering interviewers, internship
coordinators, collaborators, and potential clients.

**Primary goals:** 1. Explain who Ameya is and what he builds within the
first screen. 2. Make the strongest projects easy to inspect. 3. Show
credible technical range without turning the site into a keyword dump.
4. Establish trust through real links, screenshots, implementation
details, and clear ownership. 5. Make contacting Ameya effortless.

The site should feel like a carefully art-directed developer
portfolio---not a generic template, résumé pasted into cards, or a
flashy landing page with little evidence.

------------------------------------------------------------------------

## 3. Creative Direction and Visual System

### 3.1 Concept: "Engineering, in motion"

Use a dark, editorial, high-contrast interface with a restrained
electric-lime accent and subtle technical motifs. The visual language
should combine the precision of a developer tool with the personality of
a creative technologist.

**Palette** - Background: deep ink `#0B0D10` - Elevated surface:
charcoal `#141820` - Secondary surface: `#1B222C` - Primary text: warm
white `#F2F4F7` - Secondary text: cool grey `#A2AAB6` - Accent: electric
lime `#C7F36B` - Accent alternative for charts or small highlights:
muted cyan `#70C9D4` - Borders: low-contrast slate `#29313C`

Use accent colours sparingly. Maintain WCAG-conscious contrast; never
use low-contrast grey for important text.

### 3.2 Typography

-   Display/headings: **Space Grotesk** or **Sora**.
-   Body/UI: **Inter**.
-   Technical labels/code: **JetBrains Mono**.

Use a strong type scale, generous line-height, short readable line
lengths, and clear hierarchy. Avoid excessive uppercase text and
oversized headings on mobile.

### 3.3 Layout and graphic language

-   Max content width around 1180--1280px.
-   Consistent 8px spacing system.
-   Large editorial hero with asymmetric composition.
-   Fine grid lines, subtle noise, small technical annotations, and
    restrained gradient lighting.
-   Project cards should use real project screenshots or purpose-made
    visuals, not random stock photography.
-   Use consistent corner radii and border treatments; avoid excessive
    glassmorphism.
-   Add a small persistent availability/contact cue only if it is
    accurate.

------------------------------------------------------------------------

## 4. Information Architecture and Page Sections

Build a polished single-page portfolio with anchor navigation. Use a
separate project detail route or modal only if it improves the project
explanations.

### 4.1 Navigation

-   Wordmark: `AMEYA` or a minimal `AK` monogram.
-   Links: About, Work, Skills, Experience, Education, Contact.
-   Right-side CTA: "Let's talk" or "Get in touch".
-   Sticky header with a subtle background treatment after scrolling.
-   Mobile menu with accessible open/close controls and keyboard
    support.

### 4.2 Hero

The first screen must immediately communicate identity and direction.

Suggested content: - Eyebrow:
`COMPUTER ENGINEERING · SOFTWARE · GAME DEVELOPMENT` - Main headline: "I
build software that moves ideas forward." - Supporting copy: use the
short intro in Section 1.1. - Primary CTA: "Explore my work". -
Secondary CTA: "Contact me". - Optional résumé button only when a
current PDF is supplied. - Right-side visual: an original abstract
"systems map" combining code-like panels, a Unity/game viewport motif,
and connected nodes. Keep it lightweight and decorative; do not fake a
live terminal or claim live metrics.

Include a small location line such as `Mumbai, India` only if the user
wants it public.

### 4.3 About

A short, human introduction covering the intersection of software
engineering, data, and interactive experiences. Add three compact focus
areas: - Product & full-stack development - Data and analytical
problem-solving - Game systems and server-side engineering

Avoid generic claims such as "passionate visionary" or "expert in
everything".

### 4.4 Selected Work

Feature 3--4 strongest verified projects in a deliberate visual
hierarchy. Each project card should include: - Project title and
category. - One-sentence problem / purpose. - What was built and what
Ameya personally contributed. - Technology tags (only technologies
actually used). - Real screenshot, GIF, or diagram. - Links: Live Demo,
GitHub, Case Study (only when available).

Suggested order: Niche Social Discovery Platform; Crop Yield Analysis &
Prediction Dashboard; Unity Game Development; Minecraft Server / Plugin
Engineering.

Use a featured large card plus smaller supporting cards. On hover, allow
a restrained image reveal, border highlight, or arrow movement. On touch
devices, preserve the same information without hover dependencies.

### 4.5 Skills and Technologies

Create grouped skill clusters with text labels and optional simple
icons: - Languages - Frontend - Backend & Databases - Game Development -
Tools & Infrastructure

Do not use percentage proficiency bars. If skill levels are included,
make them honest and descriptive. Skills should be clickable only if
they lead to relevant project evidence or useful explanations.

### 4.6 Experience

Show a clean timeline or editorial role card: - GDA --- Game Developer,
2026--Present. - Scope: Unity/C#, gameplay systems, movement, combat,
interactions, animation, environments.

Leave placeholders in the source content for verified employer name,
location, exact dates, and quantified impact. Do not publish placeholder
text.

### 4.7 Education

-   Computer Engineering --- Fr. C. Rodrigues College of Engineering
    (FRCRCE), Mumbai.
-   Programming and Data Science --- Foundational Level, IIT Madras
    Centre for Outreach and Digital Education.

Use exact official institution and credential naming after checking
certificates and college records. Add dates only when confirmed.

### 4.8 Beyond the Code (optional)

A small personality section can mention photography, gaming, and anime.
Keep it understated and relevant; it should not compete with
professional work. Include photography only if the user wants a personal
dimension on the portfolio.

### 4.9 Contact

-   Clear invitation for internships, collaborations, and software/game
    development opportunities.
-   Email address: insert only after user supplies or confirms the
    preferred public address.
-   LinkedIn and GitHub links: use verified profile URLs.
-   Contact form with validation and clear success/error states only if
    a real form backend or service is configured.
-   Otherwise use a mailto link and social links. Never create a fake
    form that silently discards submissions.

### 4.10 Footer

Minimal footer with name, current year, social links, and a short
sign-off. Do not add fake visitor counters or fabricated "currently
building" status.

