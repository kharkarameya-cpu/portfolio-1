import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ExternalLink, X } from 'lucide-react';
import { gsap, Flip } from '../lib/gsap.js';

const TAB_KEYS = [
  { key: 'problem', label: 'Problem' },
  { key: 'sketches', label: 'Sketches' },
  { key: 'build', label: 'Build' },
  { key: 'result', label: 'Result' },
];

// Accessible Radix/shadcn Dialog with GSAP Flip zooming from the clicked project card.
// Full screen on mobile, traps focus, locks scroll, closes on X / Escape / backdrop,
// and automatically returns focus to the triggering button via Radix Dialog.
export default function ProcessDialog({ project, open, sourceRect, onOpenChange }) {
  const [activeTab, setActiveTab] = useState('problem');
  const contentRef = useRef(null);

  useEffect(() => {
    if (open) setActiveTab('problem');
  }, [open, project?.id]);

  // Animate Flip zoom from clicked project card rect into Dialog surface
  useEffect(() => {
    if (!open || !contentRef.current) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sourceRect) return;

    const el = contentRef.current;
    const targetRect = el.getBoundingClientRect();
    if (!targetRect.width || !targetRect.height) return;

    const state = Flip.getState(el);
    const scaleX = Math.max(0.25, Math.min(1, sourceRect.width / targetRect.width));
    const scaleY = Math.max(0.25, Math.min(1, sourceRect.height / targetRect.height));
    const dx = sourceRect.left + sourceRect.width / 2 - (targetRect.left + targetRect.width / 2);
    const dy = sourceRect.top + sourceRect.height / 2 - (targetRect.top + targetRect.height / 2);

    gsap.fromTo(
      el,
      { x: dx, y: dy, scaleX, scaleY, opacity: 0.45 },
      {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        opacity: 1,
        duration: 0.46,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
    );

    void state; // keeps Flip reference clean for progressive enhancement
  }, [open, sourceRect, project?.id]);

  if (!project) return null;
  const tabData = project.tabs[activeTab] || project.tabs.problem;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="ps-dialog-overlay" />
        <Dialog.Content
          ref={contentRef}
          className="ps-dialog-content"
          aria-describedby="process-dialog-desc"
        >
          <div className="ps-dialog-head">
            <div>
              <p className="ps-kicker" style={{ marginBottom: '0.3rem' }}>
                <span className="ps-kicker-dot" style={{ background: 'var(--blue)' }} />
                {project.edition} · {project.category} · {project.year}
              </p>
              <Dialog.Title
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  fontWeight: 800,
                  margin: 0,
                  lineHeight: 1.05,
                }}
              >
                {project.title} — Process
              </Dialog.Title>
              <Dialog.Description
                id="process-dialog-desc"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.96rem',
                  color: 'var(--ink-soft)',
                  margin: '0.3rem 0 0',
                }}
              >
                {project.subtitle}
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button type="button" className="ps-dialog-close" aria-label="Close process dialog">
                <X size={18} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <div className="ps-dialog-tabs" role="tablist" aria-label="Project process stages">
            {TAB_KEYS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                className="ps-dialog-tab"
                aria-selected={activeTab === t.key}
                onClick={() => setActiveTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div role="tabpanel" style={{ flex: 1 }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                fontWeight: 800,
                margin: '0 0 0.55rem',
              }}
            >
              {tabData.title}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.05rem',
                lineHeight: 1.6,
                color: 'var(--ink-soft)',
                margin: '0 0 1rem',
                maxWidth: '64ch',
              }}
            >
              {tabData.body}
            </p>

            <ul
              style={{
                margin: '0 0 1.25rem',
                paddingLeft: '1.2rem',
                fontFamily: 'var(--font-body)',
                fontSize: '0.98rem',
                lineHeight: 1.58,
                color: 'var(--ink)',
              }}
            >
              {tabData.bullets.map((b) => (
                <li key={b} style={{ marginBottom: '0.28rem' }}>
                  {b}
                </li>
              ))}
            </ul>

            {(activeTab === 'sketches' || activeTab === 'result') && project.image ? (
              <div
                style={{
                  border: '1.75px solid var(--ink)',
                  borderRadius: 3,
                  overflow: 'hidden',
                  background: project.isSketch ? '#faf8f3' : '#070b14',
                  marginBottom: '1.2rem',
                }}
              >
                <picture>
                  {!project.isSketch ? <source srcSet={project.image} type="image/webp" /> : null}
                  <img
                    src={project.isSketch ? project.image : project.imageFallback || project.image}
                    alt={project.imageAlt}
                    style={{ display: 'block', width: '100%', height: 'auto', maxHeight: 360, objectFit: 'contain' }}
                  />
                </picture>
              </div>
            ) : null}

            <p className="ps-disclosure">{project.disclosure}</p>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--ink-line-strong)',
            }}
          >
            <span className="ps-stack-line">{project.stack.join(' · ')}</span>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {project.repoUrl ? (
                <a className="ps-btn ps-btn--primary ps-btn--sm" href={project.repoUrl} target="_blank" rel="noreferrer noopener">
                  Source <ExternalLink size={12} aria-hidden="true" />
                </a>
              ) : null}
              <Dialog.Close asChild>
                <button type="button" className="ps-btn ps-btn--sm">
                  Close
                </button>
              </Dialog.Close>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
