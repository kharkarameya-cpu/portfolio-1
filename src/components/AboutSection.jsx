import { useEffect, useRef, useState } from 'react';
import { STUDIO_META, VERIFIED_STRENGTHS } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';
import { ScrambleLabel } from './ScrambleLabel.jsx';

export default function AboutSection() {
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
    <section className="ps-section ps-section--soft" id="about" aria-labelledby="about-heading">
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <SplitHeading text="About" as="h2" className="ps-heading" id="about-heading" />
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
                  <span>Press pass</span>
                  <span>FRCRCE</span>
                </div>
                <div className="ps-id-badge__avatar" aria-hidden="true">
                  <span>{STUDIO_META.monogram}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.28rem', fontWeight: 800, margin: 0 }}>
                  {STUDIO_META.name}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--ink-soft)', margin: '0.2rem 0 0.65rem' }}>
                  Computer Engineering · FRCRCE
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    paddingTop: '0.5rem',
                    borderTop: '1px dashed var(--ink-line-strong)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  <span>{STUDIO_META.location}</span>
                  <span>2025–2029</span>
                </div>
              </div>
            </div>
            <span style={{ marginTop: '0.85rem', fontFamily: 'var(--font-display)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
              Drag badge or use ← →
            </span>
          </div>

          <div className="ps-col-8">
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xl)', lineHeight: 1.44, margin: '0 0 0.85rem', maxWidth: '58ch' }}>
              {STUDIO_META.bioLead}
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.62, color: 'var(--ink-soft)', margin: '0 0 1.6rem', maxWidth: '60ch' }}>
              {STUDIO_META.bioBody}
            </p>

            {/* 3 Verified Strengths */}
            <div style={{ borderTop: '1.75px solid var(--ink)', marginBottom: '1.65rem' }}>
              <p className="ps-kicker" style={{ margin: '0.85rem 0 0.25rem' }}>Strengths in practice</p>
              {VERIFIED_STRENGTHS.map((s) => (
                <div className="ps-strength-row" key={s.title}>
                  <strong>{s.title}</strong>
                  <span>{s.example}</span>
                </div>
              ))}
            </div>

            {/* Grouped Skills (no skill bars!) */}
            <div className="ps-grid-12" style={{ gap: '0.85rem' }}>
              {STUDIO_META.skillGroups.map((g, i) => (
                <div className={i === 0 ? 'ps-col-12' : 'ps-col-6'} key={g.category}>
                  <div className="ps-skill-group">
                    <h3>{g.category}</h3>
                    <p>{g.skills.map((s) => s.name).join(' · ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
