export function RegMark({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className={`ps-reg-mark ${className}`}
    >
      <circle className="ps-draw" cx="12" cy="12" r="6.5" />
      <line className="ps-draw" x1="12" y1="1.5" x2="12" y2="22.5" />
      <line className="ps-draw" x1="1.5" y1="12" x2="22.5" y2="12" />
    </svg>
  );
}
