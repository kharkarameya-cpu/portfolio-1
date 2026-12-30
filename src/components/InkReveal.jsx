import { motion, useReducedMotion } from 'motion/react';

// Project image ink-wipe reveal (clip-path left -> right, 600ms ease-out)
// followed by a subtle tilt + zoom on hover (transform only).
// Uses Motion's whileInView with viewport amount: 'some' so tall images always trigger.
export function InkReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
  tilt = true,
  style,
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={`ps-ink-frame ${className}`} style={style}>{children}</div>;
  }

  return (
    <motion.div
      className={`ps-ink-frame ${tilt ? 'ps-ink-frame--tilt' : ''} ${className}`}
      style={style}
      initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.9 }}
      {...(immediate
        ? { animate: { clipPath: 'inset(0 0% 0 0)', opacity: 1 } }
        : {
            whileInView: { clipPath: 'inset(0 0% 0 0)', opacity: 1 },
            viewport: { once: true, amount: 'some' },
          })}
      transition={{
        duration: 0.62,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
