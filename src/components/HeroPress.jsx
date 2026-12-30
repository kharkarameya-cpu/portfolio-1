import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { STUDIO_META } from '../data/studioData.js';
import { RegMark } from './RegMark.jsx';
import TypewriterRole from './TypewriterRole.jsx';

const NAV_LINKS = [
  { label: 'About', href: '#hero' },
  { label: 'Skills & stack', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'On my desk', href: '#desk' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const MENU_PATH = 'M3 7H21 M3 12H21 M3 17H21';
const CLOSE_PATH = 'M5 5L19 19 M19 5L5 19';

export default function HeroPress({ onJump }) {
  const scopeRef = useRef(null);
  const menuPathRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Swinging Press Pass ID badge state
  const [angle, setAngle] = useState(0);
  const velRef = useRef(0);
  const angleRef = useRef(0);
  const badgeDraggingRef = useRef(false);
  const badgeStartXRef = useRef(0);
  const badgeStartAngleRef = useRef(0);
  const badgeRafRef = useRef(0);

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const startBadgePhysics = useCallback(() => {
    if (reduced || badgeRafRef.current) return;
    let last = performance.now();
    const tick = (now) => {
      if (badgeDraggingRef.current) {
        badgeRafRef.current = 0;
        return;
      }
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const accel = -18 * angleRef.current - 2.8 * velRef.current;
      velRef.current += accel * dt;
      angleRef.current += velRef.current * dt;
      setAngle(angleRef.current);

      if (Math.abs(angleRef.current) > 0.04 || Math.abs(velRef.current) > 0.04) {
        badgeRafRef.current = requestAnimationFrame(tick);
      } else {
        angleRef.current = 0;
        velRef.current = 0;
        setAngle(0);
        badgeRafRef.current = 0;
      }
    };
    badgeRafRef.current = requestAnimationFrame(tick);
  }, [reduced]);

  useEffect(() => {
    if (!reduced) {
      angleRef.current = 5.5;
      velRef.current = 0;
      startBadgePhysics();
    }
    return () => {
      if (badgeRafRef.current) cancelAnimationFrame(badgeRafRef.current);
    };
  }, [reduced, startBadgePhysics]);

  useEffect(() => {
    const pathEl = menuPathRef.current;
    if (!pathEl) return;
    if (reduced) {
      pathEl.setAttribute('d', menuOpen ? CLOSE_PATH : MENU_PATH);
      return;
    }
    gsap.to(pathEl, {
      duration: 0.4,
      morphSVG: menuOpen ? CLOSE_PATH : MENU_PATH,
      ease: 'power2.out',
    });
  }, [menuOpen, reduced]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  useGSAP(
    () => {
      if (reduced) return;

      gsap.fromTo(
        '.ps-hero-band .ps-draw',
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.64, stagger: 0.08, delay: 0.14, ease: 'power2.out' },
      );

      gsap.from('.ps-hero-seq', {
        y: 12,
        opacity: 0,
        duration: 0.48,
        stagger: 0.08,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: scopeRef },
  );

  // Badge pointer handlers
  const onBadgeDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    badgeDraggingRef.current = true;
    badgeStartXRef.current = e.clientX;
    badgeStartAngleRef.current = angleRef.current;
  };
  const onBadgeMove = (e) => {
    if (!badgeDraggingRef.current) return;
    const dx = e.clientX - badgeStartXRef.current;
    const next = Math.max(-28, Math.min(28, badgeStartAngleRef.current - dx * 0.22));
    velRef.current = (next - angleRef.current) * 14;
    angleRef.current = next;
    setAngle(next);
  };
  const onBadgeUp = () => {
    if (!badgeDraggingRef.current) return;
    badgeDraggingRef.current = false;
    startBadgePhysics();
  };
  const onBadgeKey = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      velRef.current = -48;
      startBadgePhysics();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      velRef.current = 48;
      startBadgePhysics();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      velRef.current = angleRef.current >= 0 ? -56 : 56;
      startBadgePhysics();
    }
  };

  return (
    <div id="hero" ref={scopeRef} className="ps-hero-band">
      <header className="ps-topbar">
        <div className="ps-container ps-topbar-inner">
          <div className="ps-topbar-group">
            <RegMark size={18} />
            <span>Ameya Kharkar</span>
          </div>

          <div className="ps-topbar-group">
            <span className="ps-ink-bar" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{STUDIO_META.location}</span>
            <button
              type="button"
              className="ps-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path ref={menuPathRef} d={MENU_PATH} />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div id="mobile-nav-drawer" className="ps-mobile-drawer" role="dialog" aria-modal="true" aria-label="Site navigation">
          <ul className="ps-mobile-drawer__list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    onJump?.(item.href);
                  }}
                >
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.78rem', color: 'var(--ink-muted)', margin: 0 }}>
            {STUDIO_META.name}, {STUDIO_META.location}
          </p>
        </div>
      ) : null}

      <section className="ps-hero" aria-label="About Ameya Kharkar">
        <div className="ps-container">
          <div className="ps-grid-12" style={{ alignItems: 'center' }}>
            {/* 8 columns: clean solid ink name + typewriter role + About bio */}
            <div className="ps-col-8">
              <p className="ps-kicker">About · Computer Engineering, Mumbai</p>

              <h1 className="ps-hero-name">
                {STUDIO_META.firstName}
                <br />
                {STUDIO_META.lastName}
              </h1>

              <svg className="ps-hero-underline" viewBox="0 0 320 14" fill="none" aria-hidden="true">
                <path
                  className="ps-draw"
                  d="M2 10C68 3 182 2 318 8"
                  stroke="#F2545B"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>

              <TypewriterRole />

              <p className="ps-hero-sentence ps-hero-seq" style={{ maxWidth: '58ch', margin: '1rem 0 0.75rem', color: 'var(--ink)' }}>
                {STUDIO_META.bioLead}
              </p>
              <p className="ps-hero-seq" style={{ fontFamily: 'var(--font-body)', fontSize: '1.02rem', lineHeight: 1.66, color: 'var(--ink-soft)', maxWidth: '60ch', margin: '0 0 1.6rem' }}>
                {STUDIO_META.bioBody}
              </p>

              <div className="ps-hero-seq" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  className="ps-btn ps-btn--primary"
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    onJump?.('#work');
                  }}
                >
                  See my work
                </a>
                <a
                  className="ps-btn"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onJump?.('#contact');
                  }}
                >
                  Send a postcard
                </a>
              </div>
            </div>

            {/* 4 columns: Swinging Press Pass ID badge */}
            <div className="ps-col-4 ps-lanyard-stage ps-hero-seq">
              <div className="ps-lanyard-hook" aria-hidden="true" />
              <div
                className="ps-lanyard-pivot"
                role="button"
                tabIndex={0}
                aria-label="Studio ID badge — drag or press arrow keys to swing"
                style={{ transform: `rotate(${angle.toFixed(2)}deg)` }}
                onPointerDown={onBadgeDown}
                onPointerMove={onBadgeMove}
                onPointerUp={onBadgeUp}
                onPointerCancel={onBadgeUp}
                onKeyDown={onBadgeKey}
              >
                <div className="ps-lanyard-strap" aria-hidden="true" />
                <div className="ps-lanyard-clip" aria-hidden="true" />
                <div className="ps-id-badge">
                  <div className="ps-id-badge__slot" aria-hidden="true" />
                  <div className="ps-id-badge__banner">
                    <span>Press pass</span>
                    <span>FRCRCE</span>
                  </div>
                  <div className="ps-id-badge__avatar" aria-hidden="true">
                    <span>{STUDIO_META.monogram}</span>
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.28rem', fontWeight: 800, margin: 0 }}>
                    {STUDIO_META.name}
                  </h2>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--ink-soft)', margin: '0.2rem 0 0.65rem' }}>
                    Computer Engineering · FRCRCE
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      paddingTop: '0.5rem',
                      borderTop: '1px dashed var(--ink-line-strong)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    <span>{STUDIO_META.location}</span>
                    <span>2025–2029</span>
                  </div>
                </div>
              </div>
              <span style={{ marginTop: '0.85rem', fontFamily: 'var(--font-display)', fontSize: '0.74rem', fontWeight: 600, color: 'var(--ink-muted)' }}>
                Drag badge or use left / right keys
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
