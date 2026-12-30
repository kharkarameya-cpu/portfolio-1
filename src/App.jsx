import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './lib/gsap.js';
import HeroPress from './components/HeroPress.jsx';
import VisualToolkit from './components/VisualToolkit.jsx';
import WorkSection from './components/WorkSection.jsx';
import DeskSection from './components/DeskSection.jsx';
import StudioDock from './components/StudioDock.jsx';

// Lazy-load below-the-fold sections for lean initial load
const ExperienceSection = lazy(() => import('./components/ExperienceSection.jsx'));
const EducationSection = lazy(() => import('./components/EducationSection.jsx'));
const ContactPostcard = lazy(() => import('./components/ContactPostcard.jsx'));

const SECTION_IDS = ['hero', 'skills', 'work', 'desk', 'experience', 'education', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const lenisRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 0.95,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    const refresh = () => {
      if (alive) ScrollTrigger.refresh();
    };

    document.fonts?.ready?.then(refresh);
    const imgs = Array.from(document.images || []);
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', refresh, { once: true });
    });
    window.addEventListener('load', refresh);
    const lazyTimer = window.setTimeout(refresh, 450);

    return () => {
      alive = false;
      window.clearTimeout(lazyTimer);
      window.removeEventListener('load', refresh);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const pivot = window.innerHeight * 0.36;
      let best = 'hero';
      let bestDist = Infinity;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= pivot && r.bottom >= pivot) {
          best = id;
          break;
        }
        const dist = Math.abs(r.top - pivot);
        if (dist < bestDist) {
          bestDist = dist;
          best = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28) {
        best = 'contact';
      }
      setActiveSection(best);
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('load', schedule);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
    };
  }, []);

  const handleJump = useCallback((href) => {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div>
      <a className="ps-skip-link" href="#work">
        Skip to work
      </a>

      <main>
        <HeroPress onJump={handleJump} />
        <VisualToolkit />
        <WorkSection />
        <DeskSection />

        <Suspense fallback={<div className="ps-container" style={{ padding: '4rem 0', fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Loading experience…</div>}>
          <ExperienceSection />
        </Suspense>

        <Suspense fallback={<div className="ps-container" style={{ padding: '4rem 0', fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Loading education…</div>}>
          <EducationSection />
        </Suspense>

        <Suspense fallback={<div className="ps-container" style={{ padding: '4rem 0', fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Loading postcard…</div>}>
          <ContactPostcard />
        </Suspense>
      </main>

      <StudioDock
        activeSection={activeSection}
        onJump={handleJump}
      />
    </div>
  );
}
