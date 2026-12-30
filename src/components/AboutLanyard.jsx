import { useEffect, useRef, useState } from 'react';
import { STUDIO_META } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';

export default function AboutLanyard() {
  const [angle, setAngle] = useState(0);
  const velRef = useRef(0);
  const angleRef = useRef(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startAngleRef = useRef(0);
  const rafRef = useRef(0);

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const startPhysics = () => {
    if (reduced || rafRef.current) return;
    let last = performance.now();
    const tick = (now) => {
      if (draggingRef.current) {
        rafRef.current = 0;
        return;
      }
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const accel = -18 * angleRef.current - 2.8 * velRef.current;
      velRef.current += accel * dt;
      angleRef.current += velRef.current * dt;
      setAngle(angleRef.current);

      if (Math.abs(angleRef.current) > 0.04 || Math.abs(velRef.current) > 0.04) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        angleRef.current = 0;
        velRef.current = 0;
        setAngle(0);
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (!reduced) {
      angleRef.current = 5.5;
      velRef.current = 0;
      startPhysics();
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    draggingRef.current = true;
    startXRef.current = e.clientX;
    startAngleRef.current = angleRef.current;
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    const next = Math.max(-28, Math.min(28, startAngleRef.current - dx * 0.22));
    velRef.current = (next - angleRef.current) * 14;
    angleRef.current = next;
    setAngle(next);
  };

  const onPointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    startPhysics();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      velRef.current = -48;
      startPhysics();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      velRef.current = 48;
      startPhysics();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      velRef.current = angleRef.current >= 0 ? -56 : 56;
      startPhysics();
    }
  };

  return (
    <section className="ps-section" id="about" aria-labelledby="about-heading">
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <p className="ps-kicker">
              <span className="ps-kicker-dot" style={{ background: 'var(--riso-blue)' }} />
              04 · About &amp; Tools
            </p>
            <SplitHeading text="Who runs the press" as="h2" className="ps-heading" id="about-heading" />
          </div>
        </div>

        <div className="ps-grid-12">
          <div className="ps-col-4 ps-lanyard-stage">
            <div className="ps-lanyard-hook" aria-hidden="true" />
            <div
              className="ps-lanyard-pivot"
              role="button"
              tabIndex={0}
              aria-label="Studio ID badge — drag or press arrow keys to swing"
              style={{ transform: `rotate(${angle.toFixed(2)}deg)` }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onKeyDown={onKeyDown}
            >
              <div className="ps-lanyard-strap" aria-hidden="true" />
              <div className="ps-lanyard-clip" aria-hidden="true" />
              <div className="ps-id-badge">
                <div className="ps-id-badge__slot" aria-hidden="true" />
                <div className="ps-id-badge__banner">
                  <span>Press Pass</span>
                  <span>No. 01</span>
                </div>
                <div className="ps-id-badge__avatar" aria-hidden="true">
                  <span>{STUDIO_META.monogram}</span>
                </div>
                <h3 className="ps-id-badge__name">{STUDIO_META.name}</h3>
                <p className="ps-id-badge__role">Computer Engineering · FRCRCE</p>
                <div className="ps-id-badge__meta">
                  <span>{STUDIO_META.location}</span>
                  <span>2025–2029</span>
                </div>
              </div>
            </div>
            <span className="ps-folder-hint">Drag badge or use ← →</span>
          </div>

          <div className="ps-col-8">
            <p className="ps-bio-lead">{STUDIO_META.bioLead}</p>
            <p className="ps-bio-body">{STUDIO_META.bioBody}</p>

            <div className="ps-ledger" aria-label="Experience and education">
              {STUDIO_META.experience.map((exp) => (
                <div className="ps-ledger-row" key={exp.organisation}>
                  <span className="ps-ledger-row__period">{exp.period}</span>
                  <div>
                    <p className="ps-ledger-row__title">
                      {exp.role} — {exp.organisation}
                    </p>
                    <p className="ps-ledger-row__note">{exp.summary}</p>
                  </div>
                </div>
              ))}
              {STUDIO_META.education.map((edu) => (
                <div className="ps-ledger-row" key={edu.institution}>
                  <span className="ps-ledger-row__period">{edu.period || 'Foundational'}</span>
                  <div>
                    <p className="ps-ledger-row__title">{edu.institution}</p>
                    <p className="ps-ledger-row__note">{edu.program}</p>
                  </div>
                </div>
              ))}
            </div>

            <aside className="ps-colophon" aria-label="Tools and technical colophon">
              <p className="ps-colophon__title">Tools &amp; Stack I Work With</p>
              <dl>
                {STUDIO_META.colophonSkills.map((group) => (
                  <div key={group.category}>
                    <dt>{group.category}:</dt>
                    <dd>{group.items}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
