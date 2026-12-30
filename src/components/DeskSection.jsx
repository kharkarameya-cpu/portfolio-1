import { useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js';
import { DESK_ITEMS } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';
import { ScrambleLabel } from './ScrambleLabel.jsx';

// "Currently on My Desk" replaces Proof Wall slider because no before/after sketch
// photos exist yet. Brief desktop pin highlights each note in turn; click, drag,
// and arrow keys also switch freely. Unpinned vertical cards on mobile.
export default function DeskSection() {
  const scopeRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useGSAP(
    () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const cards = scopeRef.current?.querySelectorAll('.ps-desk-card');
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { y: 16, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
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

      // Brief, calm desktop pin that steps the active highlight without locking out clicks/keys
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px)', () => {
        ScrollTrigger.create({
          trigger: scopeRef.current,
          start: 'top top',
          end: '+=420',
          pin: true,
          pinSpacing: true,
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(DESK_ITEMS.length - 1, Math.floor(self.progress * DESK_ITEMS.length));
            setActiveIdx(idx);
          },
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % DESK_ITEMS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + DESK_ITEMS.length) % DESK_ITEMS.length);
    }
  };

  return (
    <section
      ref={scopeRef}
      className="ps-section ps-section--soft"
      id="desk"
      aria-labelledby="desk-heading"
    >
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <SplitHeading text="Currently on my desk" as="h2" className="ps-heading" id="desk-heading" />
          </div>
          <p className="ps-lede">
            Three active tracks currently open in my workspace.
          </p>
        </div>

        <div
          className="ps-grid-12"
          role="region"
          aria-label="Currently on my desk items. Use left and right arrow keys to highlight."
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          {DESK_ITEMS.map((item, idx) => (
            <div className="ps-col-4" key={item.id} style={{ height: '100%' }}>
              <article
                className="ps-desk-card"
                data-active={idx === activeIdx ? 'true' : 'false'}
                onClick={() => setActiveIdx(idx)}
                style={{ cursor: 'pointer' }}
              >
                <div className={`ps-card-accent-bar ps-card-accent-bar--${item.accent}`} aria-hidden="true" />
                <div className="ps-meta-head" style={{ marginTop: '0.2rem', marginBottom: 0 }}>
                  <ScrambleLabel text={item.tag} />
                  <span>{item.period}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
                <div className="ps-desk-meta" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span>{item.meta}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      style={{ color: 'var(--blue)', display: 'inline-flex', alignItems: 'center', gap: 3 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Repo <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.72rem', color: 'var(--ink-muted)', margin: '1rem 0 0' }}>
          Click any card or press ← → to highlight · active focus: {DESK_ITEMS[activeIdx]?.title}
        </p>
      </div>
    </section>
  );
}
