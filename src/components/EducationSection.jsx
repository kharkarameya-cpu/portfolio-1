import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { STUDIO_META } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';
import { ScrambleLabel } from './ScrambleLabel.jsx';

// Education only — Achievements & Certifications cleanly omitted (never invented).
export default function EducationSection() {
  const scopeRef = useRef(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.fromTo(
        scopeRef.current?.querySelectorAll('.ps-edu-card'),
        { y: 16, opacity: 0.001 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: scopeRef.current,
            start: 'top 84%',
            once: true,
          },
        },
      );
    },
    { scope: scopeRef },
  );

  return (
    <section ref={scopeRef} className="ps-section" id="education" aria-labelledby="edu-heading">
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <SplitHeading text="Education" as="h2" className="ps-heading" id="edu-heading" />
          </div>
          <p className="ps-lede">
            Degree and foundational coursework in Computer Engineering and Data Science.
          </p>
        </div>

        <div className="ps-grid-12">
          {STUDIO_META.education.map((edu) => (
            <div className="ps-col-6" key={edu.institution} style={{ height: '100%' }}>
              <article className="ps-edu-card">
                <div className="ps-meta-head">
                  <ScrambleLabel text={edu.period || 'Foundational level'} />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    lineHeight: 1.15,
                    margin: '0 0 0.4rem',
                  }}
                >
                  {edu.institution}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1.05rem',
                    color: 'var(--ink)',
                    margin: '0 0 0.6rem',
                  }}
                >
                  {edu.program}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.94rem',
                    lineHeight: 1.54,
                    color: 'var(--ink-soft)',
                    margin: 0,
                  }}
                >
                  {edu.note}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
