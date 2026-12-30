import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap.js';

// Word-level GSAP SplitText reveal on first scroll into view.
// Re-splits cleanly on resize, keeps literal spaces for screen readers/copy-paste,
// and ensures headings stay visible if JS animation fails or reduced motion is on.
export function SplitHeading({
  text,
  as: Tag = 'h2',
  className = '',
  id,
  accentWord = '',
}) {
  const ref = useRef(null);
  const words = String(text || '').split(' ');
  const accentNorm = accentWord.toLowerCase();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      let split = null;
      let resizeTimer = 0;

      const setup = () => {
        split?.revert();
        // Animate non-accent words via SplitText; keep gradient word rising together so clip-text stays crisp
        const nonAccentNodes = el.querySelectorAll('.ps-split-plain');
        if (!nonAccentNodes.length) return;
        split = SplitText.create(nonAccentNodes, { type: 'words' });
        gsap.fromTo(
          el.querySelectorAll('.ps-split-word-target'),
          { yPercent: 28, opacity: 0.001 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      };

      setup();
      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(setup, 220);
      };
      window.addEventListener('resize', onResize, { passive: true });

      return () => {
        window.clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        split?.revert();
      };
    },
    { scope: ref, dependencies: [text, accentWord] },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map((word, idx) => {
        const isAccent = accentNorm && word.toLowerCase() === accentNorm;
        return (
          <span key={`${word}-${idx}`}>
            <span
              className={`ps-split-word-target ${isAccent ? 'ps-heading-accent' : 'ps-split-plain'}`}
              style={{ display: 'inline-block' }}
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : null}
          </span>
        );
      })}
    </Tag>
  );
}
