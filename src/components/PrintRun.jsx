import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { PROOF_PROJECTS } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';

// Calm unpinned process print-run (no ScrollTrigger pin spacer gaps!).
// Switches cleanly across all 4 projects; cards stagger 80ms via Motion whileInView.
export default function PrintRun({ selectedCaseId, onSelectCase }) {
  const reduced = useReducedMotion();
  const project = PROOF_PROJECTS.find((p) => p.id === selectedCaseId) || PROOF_PROJECTS[0];
  const gridColsClass = project.printRun.length >= 4 ? 'ps-process-grid--4' : 'ps-process-grid--3';

  return (
    <section className="ps-section" id="process" aria-labelledby="process-heading">
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <p className="ps-kicker">
              <span className="ps-kicker-dot" style={{ background: 'var(--riso-pink)' }} />
              02 · Print Run Process
            </p>
            <SplitHeading
              text={`How ${project.title} came together`}
              as="h2"
              className="ps-heading"
              id="process-heading"
            />
          </div>

          <div className="ps-run-tabs" role="group" aria-label="Select project process">
            {PROOF_PROJECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="ps-run-tab"
                aria-pressed={item.id === project.id}
                onClick={() => onSelectCase?.(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <div className={`ps-process-grid ${gridColsClass}`} key={project.id}>
          {project.printRun.map((step, idx) => (
            <motion.article
              key={`${project.id}-${step.stage}`}
              className="ps-step-card"
              initial={reduced ? false : { opacity: 0.001, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.46,
                delay: reduced ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={`ps-step-card__bar ps-step-card__bar--${step.ink}`} aria-hidden="true" />
              <div className="ps-step-card__top">
                <span>{step.stage}</span>
                <span>{step.artifactLabel}</span>
              </div>
              <h3>{step.headline}</h3>
              <p>{step.body}</p>
              <ul className="ps-step-bullets">
                {step.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginTop: '1.25rem',
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: '0.74rem',
              color: 'var(--ink-muted)',
            }}
          >
            {project.disclosure}
          </p>
          {project.repoUrl ? (
            <a
              className="ps-btn ps-btn--sm"
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              Inspect repo
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
