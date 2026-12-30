// Calm, instantly legible label (replaces ScrambleText jitter so labels always read cleanly).
export function ScrambleLabel({ text, className = '' }) {
  return <span className={className}>{text}</span>;
}
