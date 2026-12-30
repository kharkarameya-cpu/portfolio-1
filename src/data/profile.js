// Single source of truth for Ameya Kharkar's verified profile data.
// Grounded strictly in portfolio-design (1).md.

export const profile = {
  name: 'Ameya Kharkar',
  wordmark: 'AMEYA',
  monogram: 'AK',
  eyebrow: 'COMPUTER ENGINEERING · SOFTWARE · GAME DEVELOPMENT',
  headline: 'I build software that moves ideas forward.',
  intro:
    "I'm Ameya, a Computer Engineering student interested in building useful software and interactive experiences. I work across full-stack development, programming and data science, and Unity game development—turning ideas into working projects.",
  location: 'Mumbai, India',

  // Verified external profile links (email & resumePdf stay empty until supplied)
  links: {
    email: '', // TODO (Section 10.1): Add preferred public email address
    github: 'https://github.com/kharkarameya-cpu',
    linkedin: 'https://www.linkedin.com/in/ameya-kharkar-55b237337/',
    resumePdf: '', // TODO (Section 10.4): Add path under /resume/... once supplied
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    lead:
      'I enjoy working at the intersection of full-stack software, applied data/ML systems, and interactive game development—moving from architecture and data modeling through to responsive UI and playable builds.',
    body:
      'Alongside my BTech in Computer Engineering at FRCRCE and foundational studies in Programming and Data Science through IIT Madras, I build decision-support web apps like IR-Setu, program Unity/C# gameplay systems at GDA CRCE, and work with Linux and containerized server setups.',
    focusAreas: [
      {
        icon: 'layers',
        title: 'Product & full-stack development',
        description:
          'Building web applications across React, Next.js, TypeScript, FastAPI, PostgreSQL, and Prisma—focused on clear data modeling and maintainable UI.',
      },
      {
        icon: 'bar-chart-3',
        title: 'Data, ML & optimization',
        description:
          'Applying Python, scikit-learn, NumPy, and constraint-aware scheduling (Google OR-Tools CP-SAT) to turn structured data into explainable tools.',
      },
      {
        icon: 'gamepad-2',
        title: 'Game systems & server engineering',
        description:
          'Developing Unity/C# gameplay systems alongside hands-on Git, Linux, Docker, and server-side development.',
      },
    ],
  },

  skillGroups: [
    {
      category: 'Languages',
      icon: 'code-2',
      summary: 'Cross-language foundation across application, systems, data, and gameplay code.',
      skills: [
        { name: 'Java', level: 'Built with' },
        { name: 'Python', level: 'Built with' },
        { name: 'C++', level: 'Working knowledge' },
        { name: 'C#', level: 'Built with' },
        { name: 'JavaScript', level: 'Built with' },
        { name: 'TypeScript', level: 'Built with' },
      ],
    },
    {
      category: 'Frontend',
      icon: 'layout-template',
      summary: 'Component-driven interfaces, dashboards, and map/chart visualizations.',
      skills: [
        { name: 'React', level: 'Built with' },
        { name: 'Next.js', level: 'Built with' },
        { name: 'Vite / Tailwind CSS', level: 'Built with' },
        { name: 'Recharts / Leaflet', level: 'Built with' },
      ],
    },
    {
      category: 'Backend, Data & ML',
      icon: 'database',
      summary: 'APIs, relational schemas, predictive modeling, and constraint optimization.',
      skills: [
        { name: 'FastAPI', level: 'Built with' },
        { name: 'PostgreSQL / Prisma', level: 'Built with' },
        { name: 'scikit-learn / NumPy', level: 'Built with' },
        { name: 'Google OR-Tools CP-SAT', level: 'Built with' },
      ],
    },
    {
      category: 'Game Development',
      icon: 'gamepad-2',
      summary: 'Core gameplay programming, interaction loops, and scene integration.',
      skills: [
        { name: 'Unity', level: 'Built with' },
        { name: 'C#', level: 'Built with' },
        { name: 'Game Programming', level: 'Built with' },
      ],
    },
    {
      category: 'Tools & Infrastructure',
      icon: 'server',
      summary: 'Version control, containerization, and hands-on server operations.',
      skills: [
        { name: 'Git', level: 'Built with' },
        { name: 'Docker', level: 'Working knowledge' },
        { name: 'Linux', level: 'Working knowledge' },
        { name: 'Server-side development', level: 'Built with' },
        { name: 'Networking', level: 'Working knowledge' },
      ],
    },
  ],

  experience: [
    {
      organisation: 'GDA CRCE',
      role: 'Game Programmer',
      type: 'Self-employed',
      location: 'Mumbai · On-site',
      period: 'August 2026–Present',
      summary:
        'Developing new game projects using Unity and C#, collaborating on game development from concept onward.',
      highlights: [
        'Gameplay programming and player mechanics in Unity and C#',
        'Combat systems and interactive environment implementation',
        'Collaborating across game development from initial concept onward',
      ],
      tags: ['Unity', 'C#', 'Game Programming'],
    },
    {
      organisation: 'We Can We Will Foundation',
      role: 'Student Volunteer',
      type: 'Internship',
      location: 'Mumbai, Maharashtra · On-site',
      period: 'August 2026–October 2026',
      summary:
        'Volunteer internship supporting community initiatives.',
      highlights: [],
      tags: ['Volunteering', 'Community Service'],
    },
    {
      organisation: 'Film Society CRCE',
      role: 'Workforce',
      type: 'Self-employed',
      location: 'Mumbai · On-site',
      period: 'August 2025–March 2026',
      summary:
        'Worked in the workforce at FilmSoc CRCE and helped organize "The CineCRCE".',
      highlights: [],
      tags: ['Photography', 'Event Coordination'],
    },
  ],

  education: [
    {
      institution: 'Fr. Conceicao Rodrigues College of Engineering (FRCRCE)',
      location: 'Mumbai',
      program: 'Bachelor of Technology (BTech), Computer Engineering',
      period: 'October 2025–June 2029',
      note: 'Activities & societies: Game Developers Association, Films Society of CRCE. Focus areas include C++ and object-oriented languages.',
      icon: 'graduation-cap',
    },
    {
      institution: 'IIT Madras Centre for Outreach and Digital Education',
      location: '',
      program: 'Programming and Data Science — Foundational Level',
      period: '', // TODO (Section 10.5): Confirm exact credential wording and issue date.
      note: 'Structured foundational coursework in programming and data science.',
      icon: 'book-open',
    },
  ],

  // Featured project metadata linked directly to Portfoliable case study IDs
  projectMeta: {
    'ir-setu': {
      category: 'Flagship · AI + Full-Stack',
      featured: true,
      accent: 'lime',
      tags: ['FastAPI', 'React 19', 'scikit-learn', 'OR-Tools CP-SAT', 'Leaflet', 'Tailwind'],
      repoLabel: 'SIH26027 · GitHub',
      repoUrl: 'https://github.com/kharkarameya-cpu/irsetu',
      contribution:
        'Full-stack railway block planning prototype with ML risk/duration scoring, corridor scheduling, and dispatcher review UI (synthetic/demo evaluation).',
    },
    'niche-social-platform': {
      category: 'Full-Stack Web Application',
      featured: false,
      accent: 'cyan',
      tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma'],
      repoLabel: 'Niche-Social-APP',
      contribution: 'Social discovery platform architecture, schema modeling, and web UI.',
    },
    'crop-yield-dashboard': {
      category: 'Data & Analytics',
      featured: false,
      accent: 'cyan',
      tags: ['Python', 'Data Analysis', 'Dashboard'],
      repoLabel: '',
      contribution: 'Data-focused analysis and prediction dashboard workflow.',
    },
    'unity-game-development': {
      category: 'Game Engineering',
      featured: false,
      accent: 'lime',
      tags: ['Unity', 'C#', 'Gameplay Systems', 'Animation'],
      repoLabel: 'GDA CRCE',
      contribution: 'Player mechanics, combat systems, interactions, animation, and interactive environments.',
    },
  },
};
