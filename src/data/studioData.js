import { profile } from './profile.js';

// Verified Print Studio data — grounded strictly in src/data/profile.js
// and src/content/cases/*.md. Zero invented metrics, achievements, URLs, or testimonials.
export const PROOF_PROJECTS = [
  {
    id: 'ir-setu',
    edition: 'PROOF 01',
    title: 'IR-Setu',
    subtitle: 'RailBlock-AI · SIH26027',
    category: 'AI & Full-Stack',
    year: 'SIH 2026',
    accent: 'blue',
    isSketch: false,
    repoUrl: 'https://github.com/kharkarameya-cpu/irsetu',
    repoLabel: 'GitHub',
    image: '/images/railblock-ai.webp',
    imageFallback: '/images/railblock-ai.png',
    imageAlt:
      'RailBlock-AI dashboard showing ML Risk, Ranking, Grouping, and Scheduling stages, Multi-Track Block Timetable weekly window, Live Network Status, and Upcoming Critical Blocks.',
    summary:
      'AI-assisted railway maintenance block planning prototype combining FastAPI, scikit-learn, Google OR-Tools CP-SAT, and a React 19 dashboard.',
    problem:
      'Railway maintenance defects, crew availability, and train timetables compete for narrow corridor windows. The goal was prioritized, explainable block recommendations—never a black-box auto-scheduler.',
    role: 'Full-stack decision-support prototype — ML risk & duration estimation, 0–100 priority scoring, corridor clustering, scheduling API, and React 19 timetable UI.',
    result:
      'End-to-end prototype evaluated on a committed five-fold chronological synthetic/demo report (labeled Non-production inside the repo; not deployed at Indian Railways).',
    demoMetrics: [
      { label: 'Risk ROC-AUC (demo)', value: '0.766' },
      { label: 'Overrun ROC-AUC (demo)', value: '0.780' },
      { label: 'Duration R² (demo)', value: '0.993' },
      { label: 'Solver runtime', value: '~91.4 ms · 0 violations' },
    ],
    disclosure:
      'Prototype & demo data only: committed evaluation report marks outputs "SYNTHETIC/DEMO ESTIMATES (Non-production)". Live RailRadar features require an API key.',
    stack: ['FastAPI', 'React 19', 'scikit-learn', 'OR-Tools CP-SAT', 'Leaflet', 'Tailwind'],
    tabs: {
      problem: {
        title: 'Explainable scheduling under corridor constraints',
        body: 'Maintenance defects, crew capacity, and active train timetables compete for limited track windows. Dispatchers needed transparent recommendations they could inspect, adjust, and approve—rather than an opaque schedule.',
        bullets: [
          'Inputs: maintenance defect logs, historical records, corridor timetables',
          'Constraint: human-in-the-loop approval with clear priority reasoning',
          'Scope: Smart India Hackathon SIH26027 prototype on demo data only',
        ],
      },
      sketches: {
        title: 'Four-stage registration pipeline',
        body: 'Separated risk modeling, priority scoring, corridor grouping, and constraint solving into inspectable stages so any output can be traced back to its inputs.',
        bullets: [
          'Layer 1 — HistGradientBoosting 30-day failure risk & duration regression',
          'Layer 2 — Explainable 0–100 priority combining urgency, safety & criticality',
          'Layer 3 — Corridor clustering + shadow-window & OR-Tools CP-SAT solver',
        ],
      },
      build: {
        title: 'FastAPI backend wired to a React 19 timetable UI',
        body: 'Built modular API endpoints for defects, AI planning, approvals, analytics, weather, and optional RailRadar snapshots, paired with a weekly Multi-Track Block Timetable and Leaflet map.',
        bullets: [
          'Backend: Python, FastAPI, Uvicorn, Pydantic, HTTPX, SQLite mock DB',
          'Frontend: React 19, Vite 7, Tailwind CSS, Recharts, Leaflet',
          'ML & Optimization: scikit-learn, NumPy, Joblib, Google OR-Tools CP-SAT',
        ],
      },
      result: {
        title: 'Committed five-fold chronological demo evaluation',
        body: 'Outputs below come from the committed synthetic/demo evaluation report inside the repository. Not validated production railway safety metrics and not deployed at Indian Railways.',
        bullets: [
          '0.766 Risk ROC-AUC · 0.780 Overrun ROC-AUC (synthetic/demo)',
          '0.993 Duration R² · ~91.4 ms pipeline runtime, 0 violations',
          'Source repository: github.com/kharkarameya-cpu/irsetu',
        ],
      },
    },
  },
  {
    id: 'niche-social-platform',
    edition: 'PROOF 02',
    title: 'Niche',
    subtitle: 'Social Discovery Platform',
    category: 'Full-Stack Web',
    year: 'Niche-Social-APP',
    accent: 'coral',
    isSketch: true,
    repoUrl: '',
    repoLabel: 'Repo link pending',
    image: '/images/niche-sketch.svg',
    imageAlt:
      'Architecture sketch for Niche Social Discovery Platform showing Next.js UI, App Layer, Prisma ORM, and PostgreSQL.',
    summary:
      'Web-first social discovery application exploring focused communities, cleaner browsing paths, and relational data modeling.',
    problem:
      'General-purpose social feeds make it harder to surface focused communities and topic-driven conversations.',
    role: 'Full-stack architecture across React/Next.js frontend, TypeScript contracts, and PostgreSQL/Prisma schema modeling.',
    result:
      'Documented architecture and relational discovery flow. Screenshots and public repo URL pending publication.',
    demoMetrics: [],
    disclosure: 'Architecture schematic shown — live screenshots and repo URL pending.',
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma'],
    tabs: {
      problem: {
        title: 'Quieter paths into topic-driven communities',
        body: 'General-purpose social feeds optimize for broad engagement, making niche topic threads harder to discover intentionally.',
        bullets: [
          'Web-first browsing centered on explicit communities',
          'Clear separation between discovery state and user profiles',
        ],
      },
      sketches: {
        title: 'Relational schema first, interface second',
        body: 'Mapped community entities, topic threads, discovery links, and profiles before wiring frontend views.',
        bullets: [
          'Next.js UI → TypeScript App Layer → Prisma ORM → PostgreSQL',
          'Tracked under the repository name Niche-Social-APP',
        ],
      },
      build: {
        title: 'Typed full-stack boundary',
        body: 'Focused on clean component boundaries and relational Prisma modeling across React, Next.js, and TypeScript.',
        bullets: [
          'Frontend: React, Next.js, TypeScript',
          'Data Layer: Prisma ORM over PostgreSQL',
        ],
      },
      result: {
        title: 'Draft sheet awaiting public media',
        body: 'No invented user counts, launch figures, or screenshots are included. Public repo link and captures will slot straight in once published.',
        bullets: [
          'Zero fabricated metrics',
          'Grounded strictly in src/content/cases/niche-social-platform/case.md',
        ],
      },
    },
  },
  {
    id: 'crop-yield-dashboard',
    edition: 'PROOF 03',
    title: 'Crop Yield',
    subtitle: 'Analysis & Prediction Dashboard',
    category: 'Data & Analytics',
    year: 'Python Workflow',
    accent: 'mustard',
    isSketch: true,
    repoUrl: '',
    repoLabel: 'Media pending',
    image: '/images/crop-yield-sketch.svg',
    imageAlt:
      'Workflow schematic for Crop Yield Analysis and Prediction Dashboard showing Input, Cleaning, Prediction, and Dashboard stages.',
    summary:
      'Data science project separating preprocessing, yield-prediction modeling, and readable dashboard presentation.',
    problem:
      'Keeping analytical computation cleanly separated from presentation so trends stay understandable without overstating precision.',
    role: 'Data cleaning workflow structure, exploratory analysis setup, and dashboard layout framing.',
    result:
      'Structured analysis-to-dashboard pipeline. Dataset citations and notebook metrics will be added once confirmed.',
    demoMetrics: [],
    disclosure: 'Illustrative workflow diagram — no fabricated model accuracy scores.',
    stack: ['Python', 'Data Analysis', 'Dashboard'],
    tabs: {
      problem: {
        title: 'Separating analysis from presentation',
        body: 'Mixing data cleaning directly into visualization logic makes trends harder to audit and easier to overstate.',
        bullets: [
          'Keep preprocessing explicit before modeling',
          'Present trends readably for non-technical viewers',
        ],
      },
      sketches: {
        title: 'Four-step analytical flow',
        body: 'Structured the project as clean handoffs: Raw Dataset → Cleaning → Prediction → Dashboard View.',
        bullets: [
          'Python preprocessing & exploratory inspection',
          'Clear dashboard layout framing',
        ],
      },
      build: {
        title: 'Python workflow foundation',
        body: 'Built around foundational Programming & Data Science patterns so modeling notebooks remain modular.',
        bullets: [
          'Language focus: Python',
          'Output format: Web dashboard layout',
        ],
      },
      result: {
        title: 'Awaiting verified notebook logs',
        body: 'Dataset citation, exact algorithm names, and measured evaluation metrics will be printed here once confirmed.',
        bullets: [
          'No placeholder R² or synthetic accuracy bars',
          'Grounded strictly in src/content/cases/crop-yield-dashboard/case.md',
        ],
      },
    },
  },
  {
    id: 'unity-game-development',
    edition: 'PROOF 04',
    title: 'Unity Systems',
    subtitle: 'Gameplay Engineering · GDA CRCE',
    category: 'Game Engineering',
    year: '2026–Present',
    accent: 'blue',
    isSketch: true,
    repoUrl: '',
    repoLabel: 'GDA CRCE',
    image: '/images/unity-sketch.svg',
    imageAlt:
      'Gameplay loop schematic for Unity and C# showing Player Controls, Movement & Combat, Animation Hooks, and Scene Triggers.',
    summary:
      'Unity and C# gameplay engineering across responsive movement, combat loops, interactions, animation wiring, and environments.',
    problem:
      'Keeping gameplay code modular so input, combat feedback, animation states, and scene triggers stay responsive together.',
    role: 'Game Programmer at GDA CRCE (August 2026–Present) and personal Unity/C# prototyping.',
    result:
      'Ongoing development from concept onward. Approved playable clips and titles will be pinned here once cleared.',
    demoMetrics: [],
    disclosure: 'Role-owned GDA work and personal prototypes kept distinct until cleared for release.',
    stack: ['Unity', 'C#', 'Gameplay Loops', 'Animation'],
    tabs: {
      problem: {
        title: 'Keeping gameplay feel modular and responsive',
        body: 'Tightly coupled player scripts make combat timing, movement states, and animation transitions brittle during iteration.',
        bullets: [
          'Decouple raw input handling from state logic',
          'Wire combat feedback cleanly into animation controllers',
        ],
      },
      sketches: {
        title: 'Frame-level gameplay loop',
        body: 'Mapped the loop across Player Controls → Movement & Combat → Animation Hooks → Scene Triggers.',
        bullets: [
          'Responsive character movement state handling',
          'World object triggers integrated inside scenes',
        ],
      },
      build: {
        title: 'Unity & C# implementation',
        body: 'Active gameplay programming at GDA CRCE alongside personal Unity/C# prototypes.',
        bullets: [
          'Engine: Unity with C#',
          'Collaboration from initial concept onward at FRCRCE',
        ],
      },
      result: {
        title: 'Ongoing press run at GDA CRCE',
        body: 'Specific build titles, clips, and screenshots will be pinned once approved for public display.',
        bullets: [
          'Role work and personal prototypes labeled separately',
          'Grounded strictly in src/content/cases/unity-game-development/case.md',
        ],
      },
    },
  },
];

// "Currently on My Desk" replaces Proof Wall slider since no before/after sketch photos exist yet.
export const DESK_ITEMS = [
  {
    id: 'desk-gda',
    slot: 'DESK 01',
    tag: 'Unity · C#',
    accent: 'blue',
    title: 'GDA CRCE Game Projects',
    period: 'Aug 2026–Present',
    note: 'Building new Unity/C# gameplay systems—player movement, combat feedback, and interactive environments—from concept onward with the team at FRCRCE.',
    meta: 'Mumbai · On-site',
  },
  {
    id: 'desk-irsetu',
    slot: 'DESK 02',
    tag: 'SIH26027 Prototype',
    accent: 'coral',
    title: 'IR-Setu (RailBlock-AI)',
    period: 'Committed Repo',
    note: 'Maintaining the FastAPI + scikit-learn + OR-Tools CP-SAT + React 19 prototype and documenting its synthetic/demo evaluation transparently.',
    meta: 'github.com/kharkarameya-cpu/irsetu',
    href: 'https://github.com/kharkarameya-cpu/irsetu',
  },
  {
    id: 'desk-study',
    slot: 'DESK 03',
    tag: 'Coursework',
    accent: 'mustard',
    title: 'FRCRCE + IIT Madras',
    period: '2025–2029',
    note: 'Balancing BTech Computer Engineering (C++, OOP, systems) with foundational Programming and Data Science studies through IIT Madras.',
    meta: 'Computer Engineering · Data Science',
  },
];

export const VERIFIED_STRENGTHS = [
  {
    title: 'Full-stack systems thinking',
    example: 'Wired FastAPI, SQLite, scikit-learn, OR-Tools CP-SAT, and React 19 together in IR-Setu.',
  },
  {
    title: 'Cross-domain engineering range',
    example: 'Works across web (Next.js/Prisma), data pipelines (Python), and interactive Unity/C# games.',
  },
  {
    title: 'Team & campus collaboration',
    example: 'Game Programmer at GDA CRCE, volunteer at We Can We Will Foundation, and Film Society CRCE workforce.',
  },
];

export const STUDIO_META = {
  name: profile.name,
  firstName: 'AMEYA',
  lastName: 'KHARKAR',
  monogram: profile.monogram,
  location: profile.location,
  headlineSentence:
    'Computer Engineering student in Mumbai building full-stack software, applied data tools, and playable Unity worlds.',
  bioLead:
    "I'm Ameya Kharkar—a BTech Computer Engineering student at FRCRCE focused on full-stack products, data-driven prototypes, and Unity/C# game systems.",
  bioBody:
    'Alongside Computer Engineering coursework at FRCRCE and foundational Programming & Data Science studies through IIT Madras, I build decision-support web apps like IR-Setu, program Unity/C# gameplay systems at GDA CRCE, and work with Git, Linux, and Docker.',
  links: profile.links,
  experience: profile.experience,
  education: profile.education,
  skillGroups: profile.skillGroups,
};
