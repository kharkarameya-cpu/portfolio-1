import { useRef, useState } from 'react';
import { ExternalLink, Layers, LayoutGrid } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { PROOF_PROJECTS } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';
import { ScrambleLabel } from './ScrambleLabel.jsx';
import ProcessDialog from './ProcessDialog.jsx';

export default function WorkSection() {
  const scopeRef = useRef(null);
  const expandRef = useRef(null);
  const [view, setView] = useState('stack'); // 'stack' | 'grid'
  const [dialogProject, setDialogProject] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sourceRect, setSourceRect] = useState(null);

  const [featured, ...others] = PROOF_PROJECTS;

  const openProcess = (project, e) => {
    const card = e.currentTarget.closest('article') || e.currentTarget;
    setSourceRect(card.getBoundingClientRect());
    setDialogProject(project);
    setDialogOpen(true);
  };

  useGSAP(
    () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      // 1. Featured IR-Setu: Scroll Expand (NO scroll zoom on its inner image per spec!)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px)', () => {
        if (expandRef.current) {
          gsap.fromTo(
            expandRef.current,
            { scale: 0.94 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: expandRef.current,
                start: 'top 92%',
                end: 'top 28%',
                scrub: 0.5,
              },
            },
          );
        }
      });

      // 2. Non-expand project images: ink wipe (clip-path) + scroll zoom 1.2 -> 1
      gsap.utils.toArray(scopeRef.current?.querySelectorAll('.ps-wipe-target')).forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 0.64,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray(scopeRef.current?.querySelectorAll('.ps-media-scroll')).forEach((inner) => {
        gsap.fromTo(
          inner,
          { scale: 1.2 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: inner,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          },
        );
      });

      // Featured wipe ONLY (no scroll zoom on Scroll Expand)
      const featFrame = scopeRef.current?.querySelector('.ps-expand-wipe');
      if (featFrame) {
        gsap.fromTo(
          featFrame,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 0.66,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: featFrame,
              start: 'top 88%',
              once: true,
            },
          },
        );
      }

      // 3. Card stagger 80ms
      const cards = scopeRef.current?.querySelectorAll('.ps-stagger-card');
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { y: 18, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: cards[0],
              start: 'top 90%',
              once: true,
            },
          },
        );
      }

      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [view] },
  );

  return (
    <section
      ref={scopeRef}
      className="ps-section ps-section--noborder"
      id="work"
      aria-labelledby="work-heading"
    >
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <SplitHeading
              text="Project work"
              accentWord="work"
              as="h2"
              className="ps-heading"
              id="work-heading"
            />
          </div>

          <div className="ps-view-toggle" role="group" aria-label="Project layout">
            <button type="button" aria-pressed={view === 'stack'} onClick={() => setView('stack')}>
              <Layers size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
              Scroll stack
            </button>
            <button type="button" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
              <LayoutGrid size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
              View all
            </button>
          </div>
        </div>

        {/* Featured Project: Scroll Expand */}
        <article ref={expandRef} className="ps-expand-shell">
          <div className="ps-grid-12" style={{ alignItems: 'center' }}>
            <div className="ps-col-7">
              <div className="ps-media-wipe ps-media-wipe--dark ps-expand-wipe ps-feature-media">
                <div className="ps-media-hover">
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
                </div>
              </div>
            </div>

            <div className="ps-col-5">
              <div className="ps-meta-head">
                <ScrambleLabel text={featured.category} />
                <span>{featured.year}</span>
              </div>
              <h3 className="ps-project-title">{featured.title}</h3>
              <p className="ps-project-summary">{featured.summary}</p>

              <div className="ps-rr">
                <div><strong>Role</strong>{featured.role}</div>
                <div><strong>Result</strong>{featured.result}</div>
              </div>

              <div className="ps-metrics-strip">
                {featured.demoMetrics.map((m) => (
                  <div className="ps-metric" key={m.label}>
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
                  onClick={(e) => openProcess(featured, e)}
                >
                  View process
                </button>
                <a className="ps-btn ps-btn--sm" href={featured.repoUrl} target="_blank" rel="noreferrer noopener">
                  Source
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Remaining projects: Scroll Stack OR View All Grid */}
        {view === 'stack' ? (
          <div className="ps-scroll-stack">
            {others.map((project, idx) => (
              <div
                key={project.id}
                className="ps-stack-item"
                style={{ '--stack-i': idx }}
              >
                <article className="ps-project-card ps-stagger-card">
                  <div className={`ps-card-accent-bar ps-card-accent-bar--${project.accent}`} aria-hidden="true" />
                  <div className="ps-grid-12" style={{ alignItems: 'center' }}>
                    <div className="ps-col-6">
                      <div className="ps-media-wipe ps-wipe-target ps-card-media" style={{ marginBottom: 0 }}>
                        <div className="ps-media-scroll">
                          <div className="ps-media-hover">
                            <img src={project.image} alt={project.imageAlt} width="1200" height="720" loading="lazy" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="ps-col-6">
                      <div className="ps-meta-head">
                        <ScrambleLabel text={project.category} />
                        <span>{project.year}</span>
                      </div>
                      <h3 className="ps-project-title">{project.title}</h3>
                      <p className="ps-project-summary">{project.summary}</p>
                      <div className="ps-rr">
                        <div><strong>Role</strong>{project.role}</div>
                        <div><strong>Result</strong>{project.result}</div>
                      </div>
                      <div className="ps-card-footer">
                        <span className="ps-stack-line">{project.stack.join(' · ')}</span>
                        <button type="button" className="ps-btn ps-btn--sm" onClick={(e) => openProcess(project, e)}>
                          View process
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        ) : (
          <div className="ps-grid-12">
            {others.map((project, idx) => {
              const isTrailingWide = others.length % 2 === 1 && idx === others.length - 1;
              return (
                <article
                  key={project.id}
                  className={`${isTrailingWide ? 'ps-col-12' : 'ps-col-6'} ps-project-card ps-stagger-card`}
                >
                  <div className={`ps-card-accent-bar ps-card-accent-bar--${project.accent}`} aria-hidden="true" />
                  <div className={isTrailingWide ? 'ps-grid-12' : ''} style={isTrailingWide ? { alignItems: 'center' } : undefined}>
                    <div className={isTrailingWide ? 'ps-col-7' : ''}>
                      <div
                        className="ps-media-wipe ps-wipe-target ps-card-media"
                        style={isTrailingWide ? { marginBottom: 0 } : undefined}
                      >
                        <div className="ps-media-scroll">
                          <div className="ps-media-hover">
                            <img src={project.image} alt={project.imageAlt} width="1200" height="720" loading="lazy" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={isTrailingWide ? 'ps-col-5' : ''} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                      <div className="ps-meta-head">
                        <ScrambleLabel text={project.category} />
                        <span>{project.year}</span>
                      </div>
                      <h3 className="ps-project-title" style={{ fontSize: 'clamp(1.35rem, 2vw, 1.7rem)' }}>
                        {project.title}
                      </h3>
                      <p className="ps-project-summary">{project.summary}</p>
                      <div className="ps-rr">
                        <div><strong>Role</strong>{project.role}</div>
                        <div><strong>Result</strong>{project.result}</div>
                      </div>
                      <div className="ps-card-footer">
                        <span className="ps-stack-line">{project.stack.join(' · ')}</span>
                        <button type="button" className="ps-btn ps-btn--sm" onClick={(e) => openProcess(project, e)}>
                          View process
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProcessDialog
        project={dialogProject}
        open={dialogOpen}
        sourceRect={sourceRect}
        onOpenChange={setDialogOpen}
      />
    </section>
  );
}
