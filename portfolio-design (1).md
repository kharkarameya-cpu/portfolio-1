# Personal Portfolio --- Design & Development Specification

**Prepared for:** Ameya Kharkar\
**Profile direction:** Computer Engineering Student · Full-Stack
Developer · Game Developer · Programming & Data Science\
**Document purpose:** Resume-informed portfolio design brief and
implementation prompt for Google Antigravity / Gemini\
**Status:** Draft based on information previously shared; verify the
accuracy checklist before publishing.

------------------------------------------------------------------------

## 1. Resume and Profile Analysis

### 1.1 LinkedIn profile reference

**LinkedIn:** https://www.linkedin.com/in/ameya-kharkar-55b237337/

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

**Alpha College of Science and Commerce**  
*January 2023–March 2025 · Grade: A*

The screenshot does not show the qualification/stream for Alpha College. Do not add one until confirmed.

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

------------------------------------------------------------------------

## 5. Motion, Interaction, and Accessibility

Use motion to clarify hierarchy and provide feedback---not to distract.

-   Smooth anchor scrolling with reduced-motion fallback.
-   Hero entrance animation with short staggered timing.
-   Section reveal using opacity and small vertical movement.
-   Project card hover states with subtle image scale and arrow
    movement.
-   Navigation active-section indicator.
-   Button hover/press feedback.
-   Optional lightweight cursor-follow accent on desktop only; disable
    on touch and respect reduced-motion preferences.
-   Avoid scroll hijacking, excessive parallax, long intro loaders, and
    animation that delays access to content.

Accessibility requirements: - Semantic HTML landmarks and correct
heading order. - Keyboard-accessible navigation and controls. - Visible
focus states. - Descriptive alt text for meaningful images. - Sufficient
colour contrast. - `prefers-reduced-motion` support. - Form labels and
accessible validation messages. - Do not communicate meaning through
colour alone.

------------------------------------------------------------------------

## 6. Responsive Behaviour

Design mobile-first and verify at approximately: - Small mobile: 360px -
Large mobile: 430px - Tablet: 768px - Laptop: 1024px - Desktop: 1440px -
Wide desktop: 1920px

On mobile: - Collapse navigation into an accessible menu. - Stack hero
content and visual. - Convert project layouts to a single column. - Keep
body text comfortably readable. - Prevent horizontal overflow. - Ensure
tap targets are at least 44px where practical. - Reduce or disable
expensive decorative effects.

------------------------------------------------------------------------

## 7. Recommended Implementation Stack

Use a maintainable modern frontend stack: - Next.js with App Router and
TypeScript. - React components with clear separation of content and
presentation. - Tailwind CSS for consistent responsive styling. - Framer
Motion (or Motion) for restrained animation. - Lucide icons. - CSS
variables/design tokens for palette, spacing, radii, and typography.

If the development environment is already configured differently,
inspect it first and preserve a working setup rather than replacing
dependencies unnecessarily.

Suggested structure:

``` text
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── ProjectCard.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── data/
│   ├── profile.ts
│   └── projects.ts
├── public/
│   ├── images/
│   └── resume/
└── README.md
```

Keep project and profile content in typed data files so details can be
updated without editing layout components.

------------------------------------------------------------------------

## 8. Performance, SEO, and Quality

-   Use optimized images (WebP/AVIF where appropriate), explicit
    dimensions, and lazy loading below the fold.
-   Avoid unnecessary client components and oversized animation
    libraries.
-   Use metadata: title, description, Open Graph image, favicon, and
    canonical URL when domain is known.
-   Add a sitemap and robots configuration when deploying.
-   Use descriptive page titles and semantic content.
-   Ensure no broken links, missing assets, hydration errors, or console
    errors.
-   Keep dependencies minimal and pin compatible versions.
-   Provide a README with install, development, build, and deployment
    instructions.

------------------------------------------------------------------------

## 9. Acceptance and Testing Checklist

Before calling the site complete:

-   [ ] Every factual statement matches verified résumé or project
    evidence.
-   [ ] No invented metrics, clients, employers, awards, dates, or
    certifications.
-   [ ] Every navigation item scrolls to the correct section.
-   [ ] Every CTA works and has a meaningful destination.
-   [ ] GitHub, LinkedIn, email, and demo URLs are verified.
-   [ ] Contact form either works end-to-end or is replaced with a
    direct email link.
-   [ ] Layout tested at 360, 430, 768, 1024, 1440, and 1920px.
-   [ ] Keyboard navigation and visible focus states work.
-   [ ] Reduced-motion preference is respected.
-   [ ] Images have appropriate alt text and load efficiently.
-   [ ] No horizontal overflow on mobile.
-   [ ] No console errors or build warnings that affect functionality.
-   [ ] Production build succeeds.
-   [ ] Screenshots captured for desktop and mobile.
-   [ ] README explains how to run and deploy the project.

------------------------------------------------------------------------

## 10. Accuracy Checklist --- Confirm Before Publishing

The information below is either incomplete or not yet verified. Keep it
out of the public website until confirmed:

1.  Preferred public email address.
2.  Exact LinkedIn profile URL and GitHub profile URL.
3.  Exact GitHub repository URL for `Niche-Social-APP`.
4.  Current résumé PDF and exact education dates / expected graduation
    year.
5.  Official wording and date of the IIT Madras foundational credential.
6.  Full organisation name behind "GDA", exact role title, start month,
    and whether it is employment, internship, or freelance work.
7.  Project status, stack, screenshots, demos, individual contributions,
    and measurable results for each featured project.
8.  Which Minecraft server/plugin projects are public and suitable to
    showcase.
9.  Whether to include photography, gaming, and anime in a
    personal-interest section.
10. Whether to include photography, gaming, and anime in a personal-interest section.
11. Whether Mumbai, India should be displayed publicly.

**Important:** This document is based on previously shared profile
information, not a newly uploaded résumé. It is a strong first-pass
portfolio brief, but it is not a substitute for checking the latest
résumé and source repositories.

------------------------------------------------------------------------

## 11. Copy-Paste Build Prompt for Google Antigravity / Gemini

You are a senior frontend engineer and product designer. Build a
complete, production-quality personal portfolio website for **Ameya
Kharkar**, using this specification as the source of truth.

### First: inspect, then implement

1.  Inspect the existing workspace, package manager, dependencies, and
    source files before changing anything.
2.  If the project is empty, initialize a Next.js App Router +
    TypeScript project with Tailwind CSS. Use Framer Motion/Motion and
    Lucide icons only where useful.
3.  Create a clean, reusable component architecture and keep
    profile/project content in typed data files.
4.  Do not invent facts. Use only the profile details in this brief.
    Where a URL, date, metric, employer detail, or project feature is
    missing, omit it or leave a clearly marked development-only TODO
    that is not rendered publicly.

### Design and experience

Create an original, premium "Engineering, in motion" visual identity.
Use deep ink `#0B0D10`, charcoal surfaces `#141820` and `#1B222C`,
warm-white text `#F2F4F7`, cool-grey secondary text `#A2AAB6`,
electric-lime accent `#C7F36B`, muted cyan `#70C9D4`, and subtle slate
borders `#29313C`. Use Space Grotesk or Sora for headings, Inter for
body/UI, and JetBrains Mono for technical labels.

Build a polished responsive single-page portfolio with: - Sticky
accessible navigation and mobile menu. - Hero with a strong headline,
short profile intro, work/contact CTAs, and original lightweight
abstract systems visual. - About section explaining the intersection of
full-stack development, data, and game development. - Featured project
showcase with real assets only; use elegant editorial card layouts. -
Skills grouped by category, without fake percentage bars. - Experience
section for GDA --- Game Developer, 2026--Present, describing only the
known Unity/C# scope. - Education section for Computer Engineering at
FRCRCE and IIT Madras Programming and Data Science Foundational Level. -
Optional understated interests section. - Contact section with verified
social links or a direct email link; do not build a nonfunctional
form. - Minimal footer.

### Verified social profile
- LinkedIn: https://www.linkedin.com/in/ameya-kharkar-55b237337/
- Do not infer any additional profile details from the URL. Use the supplied URL as the LinkedIn destination; wait for the owner to provide profile text/PDF before changing factual work-history or skills claims.

### Profile content

Use this positioning: "Computer Engineering student building full-stack
products, data-driven tools, and interactive game experiences."

Known skills: Java, Python, C++, C#, JavaScript, TypeScript, React,
Next.js, PostgreSQL, Prisma, Unity, Git, Docker, Linux, Pterodactyl,
Minecraft server infrastructure, networking, server-side development,
and plugin development.

Known projects to represent only to the extent supported by actual
code/assets: - Niche --- Social Discovery Platform (`Niche-Social-APP`
repository name known; exact URL and feature details must be
supplied/verified). - Crop Yield Analysis & Prediction Dashboard (do not
invent model metrics or dataset details). - Unity game development work
(separate role work from personal projects). - Minecraft server and
plugin development (select concrete public examples; do not imply every
discussed experiment shipped). - Earlier sound beat generator and
chat-based website are optional and should be omitted unless evidence is
available.

Education: - Computer Engineering --- Fr. C. Rodrigues College of
Engineering (FRCRCE), Mumbai. Dates and expected graduation year
unconfirmed. - Programming and Data Science --- Foundational Level, IIT
Madras Centre for Outreach and Digital Education. Use exact credential
wording from certificate.

Experience: - GDA --- Game Developer, 2026--Present. Known areas:
Unity/C#, gameplay systems, player movement, combat, interactions,
animation, and environments. Do not invent organisation expansion,
employment type, shipped title, team size, or metrics.

### Interaction and engineering requirements

Use restrained entrance/reveal animations, meaningful hover/press
feedback, active navigation state, smooth scrolling, and reduced-motion
fallbacks. Avoid scroll hijacking, heavy parallax, fake terminal output,
fake counters, or long loading screens. Ensure semantic HTML, keyboard
accessibility, visible focus states, image alt text, strong contrast,
and touch-friendly controls.

Make the site mobile-first and test 360px, 430px, 768px, 1024px, 1440px,
and 1920px. Prevent horizontal overflow. Optimize images, lazy-load
below-fold assets, minimize client-side JavaScript, add metadata/Open
Graph basics, and keep dependencies lean.

### Deliverables and validation

-   Complete runnable source code.
-   README with setup, run, build, and deployment steps.
-   No placeholder content visible to visitors.
-   Working navigation and every CTA.
-   Verified links only.
-   Successful production build.
-   Fix all meaningful console/build errors.
-   Capture desktop and mobile screenshots.
-   Report what was tested and list any remaining facts/assets the owner
    must provide.

Do not stop after generating a static mockup. Implement the working
site, run it locally, test it, and refine the result until it meets the
acceptance checklist in this specification.
