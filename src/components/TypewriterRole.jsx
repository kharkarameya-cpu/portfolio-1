import { useEffect, useState } from 'react';

const PHRASES = [
  'Full-stack developer',
  'Data & ML builder',
  'Unity game programmer',
];

export default function TypewriterRole() {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [phraseIdx, setPhraseIdx] = useState(0);
  // Start with the complete first phrase visible immediately on frame 0
  const [text, setText] = useState(
    reduced ? 'Full-stack, data & Unity builder' : PHRASES[0],
  );
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) {
      setText('Full-stack, data & Unity builder');
      return undefined;
    }

    const current = PHRASES[phraseIdx];
    let delay = deleting ? 36 : 62;

    if (!deleting && text === current) delay = 1800;
    else if (deleting && text === '') delay = 260;

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
      } else if (deleting) {
        setText(current.slice(0, text.length - 1));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, phraseIdx, reduced]);

  return (
    <p
      className="ps-type-line ps-hero-seq"
      aria-label="Full-stack developer, data and ML builder, Unity game programmer"
    >
      <span>{text || '\u00A0'}</span>
      {!reduced ? <span className="ps-caret" aria-hidden="true" /> : null}
    </p>
  );
}
