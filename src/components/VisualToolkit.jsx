import { useRef } from 'react';
import {
  Braces,
  Box,
  Cpu,
  Database,
  Gamepad2,
  GitBranch,
  Globe,
  Layers,
  LayoutTemplate,
  LineChart,
  MapPin,
  Network,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { STUDIO_META } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';

// Visual badge metadata for every verified skill (crisp monogram or icon + color chip)
const SKILL_BADGE = {
  Java: { mono: 'Ja', tint: '#F2545B' },
  Python: { mono: 'Py', tint: '#2447C6' },
  'C++': { Icon: Cpu, tint: '#1C1C28' },
  'C#': { Icon: Braces, tint: '#2447C6' },
  JavaScript: { mono: 'JS', tint: '#E9B44C', darkText: true },
  TypeScript: { mono: 'TS', tint: '#2447C6' },
  React: { Icon: Layers, tint: '#2447C6' },
  'Next.js': { Icon: Globe, tint: '#1C1C28' },
  'Vite / Tailwind CSS': { Icon: LayoutTemplate, tint: '#E9B44C', darkText: true },
  'Recharts / Leaflet': { Icon: MapPin, tint: '#F2545B' },
  FastAPI: { Icon: Server, tint: '#2447C6' },
  'PostgreSQL / Prisma': { Icon: Database, tint: '#1C1C28' },
  'scikit-learn / NumPy': { Icon: LineChart, tint: '#F2545B' },
  'Google OR-Tools CP-SAT': { Icon: Workflow, tint: '#E9B44C', darkText: true },
  Unity: { Icon: Box, tint: '#1C1C28' },
  'Game Programming': { Icon: Gamepad2, tint: '#F2545B' },
  Git: { Icon: GitBranch, tint: '#F2545B' },
  Docker: { Icon: Cpu, tint: '#2447C6' },
  Linux: { Icon: Terminal, tint: '#1C1C28' },
  'Server-side development': { Icon: Server, tint: '#2447C6' },
  Networking: { Icon: Network, tint: '#E9B44C', darkText: true },
};

const GROUP_ICON = {
  Languages: Braces,
  Frontend: LayoutTemplate,
  'Backend, Data & ML': Database,
  'Game Development': Gamepad2,
  'Tools & Infrastructure': Terminal,
};

export default function VisualToolkit() {
  const scopeRef = useRef(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.fromTo(
        scopeRef.current?.querySelectorAll('.ps-vt-reveal'),
        { y: 16, opacity: 0.001 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: scopeRef.current,
            start: 'top 86%',
            once: true,
          },
        },
      );
    },
    { scope: scopeRef },
  );

  return (
    <section ref={scopeRef} className="ps-section ps-section--soft" id="skills" aria-labelledby="skills-heading">
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <SplitHeading text="Skills & stack" as="h2" className="ps-heading" id="skills-heading" />
          </div>
          <p className="ps-lede">
            The languages, frameworks, and engines behind my projects.
          </p>
        </div>

        <div className="ps-grid-12">
          {STUDIO_META.skillGroups.map((group, idx) => {
            const HeaderIcon = GROUP_ICON[group.category] || Sparkles;
            return (
              <div className={idx === 0 ? 'ps-col-12' : 'ps-col-6'} key={group.category} style={{ height: '100%' }}>
                <div className="ps-skill-plate ps-vt-reveal">
                  <div className="ps-skill-plate__head">
                    <span className="ps-skill-plate__head-icon" aria-hidden="true">
                      <HeaderIcon size={16} strokeWidth={2.2} />
                    </span>
                    <div>
                      <h3>{group.category}</h3>
                      <p>{group.summary}</p>
                    </div>
                  </div>

                  <div className="ps-skill-chips">
                    {group.skills.map((skill) => {
                      const badge = SKILL_BADGE[skill.name] || { mono: skill.name.slice(0, 2), tint: '#2447C6' };
                      const Icon = badge.Icon;
                      return (
                        <div className="ps-skill-chip" key={`${group.category}-${skill.name}`}>
                          <span
                            className="ps-skill-chip__badge"
                            style={{
                              background: badge.tint,
                              color: badge.darkText ? '#1C1C28' : '#FFFFFF',
                            }}
                            aria-hidden="true"
                          >
                            {Icon ? <Icon size={15} strokeWidth={2.2} /> : badge.mono}
                          </span>
                          <span className="ps-skill-chip__label">{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
