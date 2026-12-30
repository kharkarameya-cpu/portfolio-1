import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EXPERIMENT_SLIPS } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';

// Clean interactive lab folder where slips tuck neatly below the flap when closed
// and fan cleanly upward on open—zero clipped text!
export default function ExperimentsFolder({ onJump }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  const fanTransforms = [
    { x: -58, y: -74, rotate: -11, opacity: 1 },
    { x: 0, y: -92, rotate: 1, opacity: 1 },
    { x: 58, y: -72, rotate: 12, opacity: 1 },
  ];

  const restTransforms = [
    { x: -10, y: 12, rotate: -3, opacity: 0.96 },
    { x: 0, y: 8, rotate: 0, opacity: 0.98 },
    { x: 10, y: 14, rotate: 3, opacity: 0.96 },
  ];

  return (
    <section className="ps-section ps-section--warm" id="experiments" aria-labelledby="exp-heading">
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <p className="ps-kicker">
              <span className="ps-kicker-dot" style={{ background: 'var(--riso-yellow)', border: '1px solid #1a1a2e' }} />
              03 · Lab Notes &amp; Current Work
            </p>
            <SplitHeading text="The lab folder" as="h2" className="ps-heading" id="exp-heading" />
          </div>
          <p className="ps-lede">
            Verified prototypes, interactive studies, and ongoing engineering notes pulled straight from the projects above.
          </p>
        </div>

        <div className="ps-grid-12" style={{ alignItems: 'center' }}>
          <div className="ps-col-5 ps-folder-wrap">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="exp-slips-list"
              aria-label={open ? 'Close lab folder' : 'Open lab folder'}
              style={{
                position: 'relative',
                width: 238,
                height: 162,
                background: 'transparent',
                border: 0,
                padding: 0,
                cursor: 'pointer',
                marginTop: open ? '5.25rem' : '1.5rem',
                transition: 'margin-top 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Folder back + tab */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: '#0078BF',
                  border: '1.75px solid #1A1A2E',
                  borderRadius: '0 8px 8px 8px',
                  boxShadow: '6px 6px 0 rgba(26, 26, 46, 0.14)',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: -22,
                    left: -1.75,
                    width: 90,
                    height: 22,
                    background: '#0078BF',
                    border: '1.75px solid #1A1A2E',
                    borderBottom: 0,
                    borderRadius: '6px 6px 0 0',
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.64rem',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    color: '#F7F8F6',
                  }}
                >
                  LAB · 03
                </span>
              </div>

              {/* Three neat slips tucked cleanly behind flap when closed */}
              {EXPERIMENT_SLIPS.map((slip, idx) => {
                const target = open ? fanTransforms[idx] : restTransforms[idx];
                const topColor =
                  slip.ink === 'pink' ? '#FF48B0' : slip.ink === 'blue' ? '#0078BF' : '#FFE800';
                return (
                  <motion.div
                    key={slip.id}
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 24,
                      right: 24,
                      top: 22,
                      height: 112,
                      background: '#FCFCFA',
                      border: '1.5px solid #1A1A2E',
                      borderTop: `6px solid ${topColor}`,
                      borderRadius: 3,
                      padding: '0.5rem 0.65rem',
                      textAlign: 'left',
                      boxShadow: '0 4px 10px rgba(26, 26, 46, 0.14)',
                      zIndex: open ? 6 + idx : 2 + idx,
                    }}
                    animate={target}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: open ? idx * 0.06 : 0 }
                    }
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.6rem',
                        fontWeight: 800,
                        letterSpacing: '0.1em',
                        color: '#5D5F75',
                      }}
                    >
                      {slip.code}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        lineHeight: 1.15,
                        color: '#1A1A2E',
                        marginTop: 4,
                      }}
                    >
                      {slip.title}
                    </div>
                  </motion.div>
                );
              })}

              {/* Front yellow pocket flap */}
              <motion.div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 128,
                  background: '#FFE800',
                  border: '1.75px solid #1A1A2E',
                  borderRadius: '4px 4px 8px 8px',
                  transformOrigin: 'bottom center',
                  zIndex: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem',
                }}
                animate={{
                  rotateX: open ? -26 : 0,
                  y: open ? 8 : 0,
                }}
                transition={reduced ? { duration: 0 } : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="ps-stamp" style={{ color: '#1A1A2E', transform: 'rotate(-2.5deg)' }}>
                  {open ? 'OPEN · CLOSE' : 'OPEN FOLDER'}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#1A1A2E',
                  }}
                >
                  3 Proof Slips
                </span>
              </motion.div>
            </button>

            <span className="ps-folder-hint">
              {open ? 'Folder open — click to close' : 'Click or press Enter to fan slips'}
            </span>
          </div>

          <div className="ps-col-7 ps-exp-slips" id="exp-slips-list">
            {EXPERIMENT_SLIPS.map((slip, idx) => (
              <motion.article
                key={slip.id}
                className={`ps-exp-slip ps-exp-slip--${slip.ink}`}
                initial={reduced ? false : { opacity: 0.001, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.44,
                  delay: reduced ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="ps-exp-slip__head">
                  <span>{slip.code}</span>
                  <span>{slip.tag}</span>
                </div>
                <h3>{slip.title}</h3>
                <p>{slip.note}</p>
                {slip.href.startsWith('#') ? (
                  <a
                    href={slip.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onJump?.(slip.href);
                    }}
                  >
                    {slip.linkLabel}
                  </a>
                ) : (
                  <a href={slip.href} target="_blank" rel="noreferrer noopener">
                    {slip.linkLabel}
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
