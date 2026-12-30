import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROOF_PROJECTS } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';
import { InkReveal } from './InkReveal.jsx';

// Calm editorial layout: 1 large featured project (12-col split),
// followed by a 2-column grid with big process sketches, role, and result.
// Grid items stagger 80ms apart via Motion's whileInView.
export default function ProofWork({ onSelectCase }) {
  const reduced = useReducedMotion();
  const [featured, ...rest] = PROOF_PROJECTS;

  return (
    <section className="ps-section" id="work" style={{ borderTop: 0 }} aria-labelledby="work-heading">
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <p className="ps-kicker">
              <span className="ps-kicker-dot" style={{ background: 'var(--riso-blue)' }} />
              01 · Selected Work
            </p>
            <SplitHeading
              text="Project work"
              accentWord="work"
              as="h2"
              className="ps-heading"
              id="work-heading"
            />
          </div>
          <p className="ps-lede">
            One flagship prototype followed by verified web, data, and gameplay work—no invented metrics or placeholder testimonials.
          </p>
        </div>

        {/* Large Feature Card (IR-Setu) */}
        <article className="ps-feature-card">
          <div className="ps-grid-12" style={{ alignItems: 'center' }}>
            <div className="ps-col-7">
              <InkReveal className="ps-feature-media">
                <picture>
                  <source srcSet={featured.image} type="image/webp" />
                  <img
                    src={featured.imageFallback}
                    alt={featured.imageAlt}
                    width="1702"
                    height="932"
                    loading="lazy"
                  />
                </picture>
              </InkReveal>
            </div>

            <div className="ps-col-5">
              <div className="ps-project-meta-head">
                <span>{featured.edition} · {featured.category}</span>
                <span>{featured.year}</span>
              </div>
              <h3 className="ps-project-title">{featured.title}</h3>
              <p className="ps-project-summary">{featured.summary}</p>

              <div className="ps-rr-list">
                <div>
                  <strong>Role</strong>
                  {featured.role}
                </div>
                <div>
                  <strong>Result</strong>
                  {featured.result}
                </div>
              </div>

              <div className="ps-metrics-strip">
                {featured.demoMetrics.map((m) => (
                  <div className="ps-metric-item" key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>

              <p className="ps-disclosure">{featured.disclosure}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="ps-btn ps-btn--primary ps-btn--sm"
                  onClick={() => onSelectCase?.(featured.id)}
                >
                  View process
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
                <a
                  className="ps-btn ps-btn--sm"
                  href={featured.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Source
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Two-column editorial grid with big sketches, role, and result */}
        <div className="ps-grid-12">
          {rest.map((project, idx) => {
            const isTrailingWide = rest.length % 2 === 1 && idx === rest.length - 1;
            if (isTrailingWide) {
              return (
                <motion.article
                  key={project.id}
                  className="ps-col-12 ps-project-card"
                  initial={reduced ? false : { opacity: 0.001, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.5,
                    delay: reduced ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="ps-grid-12" style={{ alignItems: 'center' }}>
                    <div className="ps-col-7">
                      <InkReveal delay={idx * 0.08} className="ps-project-card__media" style={{ marginBottom: 0 }}>
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width="1200"
                          height="720"
                          loading="lazy"
                        />
                      </InkReveal>
                    </div>
                    <div className="ps-col-5" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                      <div className="ps-project-meta-head">
                        <span>{project.edition} · {project.category}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="ps-project-card__title">{project.title}</h3>
                      <p className="ps-project-summary">{project.summary}</p>
                      <div className="ps-rr-list">
                        <div>
                          <strong>Role</strong>
                          {project.role}
                        </div>
                        <div>
                          <strong>Result</strong>
                          {project.result}
                        </div>
                      </div>
                      <div className="ps-project-card__footer">
                        <span className="ps-stack-line">{project.stack.join(' · ')}</span>
                        <button
                          type="button"
                          className="ps-btn ps-btn--sm"
                          onClick={() => onSelectCase?.(project.id)}
                        >
                          View process
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            }
            return (
              <motion.article
                key={project.id}
                className="ps-col-6 ps-project-card"
                initial={reduced ? false : { opacity: 0.001, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.5,
                  delay: reduced ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <InkReveal delay={idx * 0.08} className="ps-project-card__media">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width="1200"
                    height="720"
                    loading="lazy"
                  />
                </InkReveal>

                <div className="ps-project-meta-head">
                  <span>{project.edition} · {project.category}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="ps-project-card__title">{project.title}</h3>
                <p className="ps-project-summary">{project.summary}</p>

                <div className="ps-rr-list">
                  <div>
                    <strong>Role</strong>
                    {project.role}
                  </div>
                  <div>
                    <strong>Result</strong>
                    {project.result}
                  </div>
                </div>

                <div className="ps-project-card__footer">
                  <span className="ps-stack-line">{project.stack.join(' · ')}</span>
                  <button
                    type="button"
                    className="ps-btn ps-btn--sm"
                    onClick={() => onSelectCase?.(project.id)}
                  >
                    View process
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
