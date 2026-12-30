import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { STUDIO_META } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';
import { ScrambleLabel } from './ScrambleLabel.jsx';

// Experience timeline with GSAP DrawSVG spine drawing as user scrolls.
export default function ExperienceSection() {
  const scopeRef = useRef(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const line = scopeRef.current?.querySelector('.ps-timeline-line');
      if (line) {
        gsap.fromTo(
          line,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: '.ps-timeline-wrap',
              start: 'top 78%',
              end: 'bottom 68%',
              scrub: 0.4,
            },
          },
        );
      }

      gsap.fromTo(
        scopeRef.current?.querySelectorAll('.ps-timeline-item'),
        { y: 16, opacity: 0.001 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.ps-timeline-wrap',
            start: 'top 84%',
            once: true,
          },
        },
      );
    },
    { scope: scopeRef },
  );

  return (
    <section ref={scopeRef} className="ps-section" id="experience" aria-labelledby="exp-heading">
      <div className="ps-container">
        <div className="ps-grid-12">
          <div className="ps-col-4">
            <SplitHeading text="Experience" as="h2" className="ps-heading" id="exp-heading" />
            <p className="ps-lede" style={{ marginTop: '0.85rem' }}>
              Campus game engineering, community volunteering, and event coordination roles.
            </p>
          </div>

          <div className="ps-col-8">
            <div className="ps-timeline-wrap">
              <svg className="ps-timeline-svg" viewBox="0 0 6 100" preserveAspectRatio="none" aria-hidden="true">
                <line x1="3" y1="0" x2="3" y2="100" stroke="rgba(28,28,40,0.14)" strokeWidth="2" />
                <line className="ps-timeline-line" x1="3" y1="0" x2="3" y2="100" stroke="#2447C6" strokeWidth="2.5" />
              </svg>

              {STUDIO_META.experience.map((exp) => (
                <article className="ps-timeline-item" key={`${exp.organisation}-${exp.period}`}>
                  <span className="ps-timeline-dot" aria-hidden="true" />
                  <div className="ps-meta-head" style={{ marginBottom: '0.35rem' }}>
                    <ScrambleLabel text={exp.period} />
                    <span>{exp.type} · {exp.location}</span>
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.35rem',
                      fontWeight: 800,
                      margin: '0 0 0.35rem',
                    }}
                  >
                    {exp.role} — {exp.organisation}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      lineHeight: 1.56,
                      color: 'var(--ink-soft)',
                      margin: '0 0 0.55rem',
                      maxWidth: '60ch',
                    }}
                  >
                    {exp.summary}
                  </p>
                  {exp.highlights?.length ? (
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: '1.15rem',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.94rem',
                        lineHeight: 1.5,
                        color: 'var(--ink)',
                      }}
                    >
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
