// Interactive visual effects adapted from the @react-bits registry:
// - Interactive spring-physics DotGrid background canvas with click shockwaves
// - Global ClickSpark burst canvas (ease-out streaks + star glints)
// - DecryptedText precision scramble reveal (scroll & hover)
// All effects automatically adapt to dark/light themes, respect prefers-reduced-motion,
// and pause cleanly when the user leaves the home view.

const isLightTheme = () => document.documentElement.dataset.theme === 'light';

const isEditorialActive = () => document.body.classList.contains('editorial-mode');

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

// --------------------------------------------------------------------------
// 1. ClickSpark — radial streak/dot bursts on every pointer click
// --------------------------------------------------------------------------
function mountClickSpark() {
  if (prefersReducedMotion()) return () => {};

  const canvas = document.createElement('canvas');
  canvas.className = 'eh-fx-spark-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return () => {};
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  const bursts = [];
  const MAX_BURSTS = 24;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const spawnBurst = (x, y) => {
    if (!isEditorialActive()) return;
    const light = isLightTheme();
    const palette = light
      ? ['#3A6B09', '#6AA816', '#0E7490']
      : ['#C7F36B', '#D6FB89', '#70C9D4'];
    const count = 9;
    const sparks = [];
    const baseAngle = Math.random() * Math.PI * 2;
    for (let i = 0; i < count; i++) {
      const angle = baseAngle + (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
      sparks.push({
        angle,
        speed: 28 + Math.random() * 24,
        len: 7 + Math.random() * 7,
        color: palette[i % palette.length],
        isDot: i % 3 === 0,
      });
    }
    bursts.push({ x, y, start: performance.now(), duration: 520, sparks });
    if (bursts.length > MAX_BURSTS) bursts.shift();
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  const tick = (now) => {
    ctx.clearRect(0, 0, width, height);
    for (let b = bursts.length - 1; b >= 0; b--) {
      const burst = bursts[b];
      const rawT = (now - burst.start) / burst.duration;
      if (rawT >= 1) {
        bursts.splice(b, 1);
        continue;
      }
      const p = easeOut(rawT);
      const alpha = Math.pow(1 - rawT, 1.5);
      ctx.save();
      ctx.globalAlpha = alpha;
      for (const s of burst.sparks) {
        const dist = p * s.speed;
        const drop = rawT * rawT * 12;
        const x1 = burst.x + Math.cos(s.angle) * dist;
        const y1 = burst.y + Math.sin(s.angle) * dist + drop;
        if (s.isDot) {
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(x1, y1, 1.8 * (1 - rawT * 0.6), 0, Math.PI * 2);
          ctx.fill();
        } else {
          const tail = s.len * (1 - rawT * 0.85);
          const x0 = x1 - Math.cos(s.angle) * tail;
          const y0 = y1 - Math.sin(s.angle) * tail;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 1.75;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    if (bursts.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    spawnBurst(e.clientX, e.clientY);
  };

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointerdown', onPointerDown);
    canvas.remove();
  };
}

// --------------------------------------------------------------------------
// 2. DotGrid — interactive spring-physics field with cursor swell & shockwaves
// --------------------------------------------------------------------------
function mountDotGrid() {
  if (prefersReducedMotion()) return () => {};
  const hero = document.querySelector('#top');
  if (!hero) return () => {};

  const canvas = document.createElement('canvas');
  canvas.className = 'eh-fx-dotgrid-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return () => {};
  }

  const GAP = 34;
  const INFLUENCE = 155;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let dots = [];
  let waves = [];
  let pointer = { x: -9999, y: -9999, active: false };
  let rafId = 0;
  let lastTime = performance.now();

  const buildGrid = () => {
    const rect = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dots = [];
    const cols = Math.floor(width / GAP);
    const rows = Math.floor(height / GAP);
    const offsetX = (width - (cols - 1) * GAP) / 2;
    const offsetY = (height - (rows - 1) * GAP) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = offsetX + c * GAP;
        const by = offsetY + r * GAP;
        dots.push({ bx, by, x: bx, y: by, vx: 0, vy: 0, energy: 0 });
      }
    }
  };
  buildGrid();

  const tick = (now) => {
    rafId = requestAnimationFrame(tick);
    if (!isEditorialActive()) return;

    const dt = Math.min(0.032, (now - lastTime) / 1000);
    lastTime = now;

    ctx.clearRect(0, 0, width, height);

    const light = isLightTheme();
    const baseRgb = light ? '15, 20, 25' : '255, 255, 255';
    const baseAlpha = light ? 0.085 : 0.08;
    const accentRgb = light ? '58, 107, 9' : '199, 243, 107';
    const cyanRgb = light ? '14, 116, 144' : '112, 201, 212';

    // Expire old shockwaves
    for (let w = waves.length - 1; w >= 0; w--) {
      waves[w].r += 420 * dt;
      waves[w].life -= dt * 1.15;
      if (waves[w].life <= 0) waves.splice(w, 1);
    }

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      let targetEnergy = 0;

      // Cursor repel + swell
      if (pointer.active) {
        const dx = d.bx - pointer.x;
        const dy = d.by - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < INFLUENCE && dist > 0.001) {
          const force = (1 - dist / INFLUENCE);
          const push = force * force * 16;
          d.vx += (dx / dist) * push * dt * 18;
          d.vy += (dy / dist) * push * dt * 18;
          targetEnergy = Math.max(targetEnergy, force);
        }
      }

      // Click shockwave ripples
      for (let w = 0; w < waves.length; w++) {
        const wave = waves[w];
        const dx = d.bx - wave.x;
        const dy = d.by - wave.y;
        const dist = Math.hypot(dx, dy);
        const band = Math.abs(dist - wave.r);
        if (band < 46 && dist > 0.001) {
          const falloff = (1 - band / 46) * wave.life;
          d.vx += (dx / dist) * falloff * 180 * dt;
          d.vy += (dy / dist) * falloff * 180 * dt;
          targetEnergy = Math.max(targetEnergy, falloff * 1.05);
        }
      }

      // Spring back to origin
      d.vx += (d.bx - d.x) * 42 * dt;
      d.vy += (d.by - d.y) * 42 * dt;
      d.vx *= 0.84;
      d.vy *= 0.84;
      d.x += d.vx * dt * 12;
      d.y += d.vy * dt * 12;
      d.energy += (targetEnergy - d.energy) * Math.min(1, dt * 8);

      const radius = 1.2 + d.energy * 1.85;
      if (d.energy > 0.04) {
        const mixCyan = (i % 7 === 0);
        ctx.fillStyle = `rgba(${mixCyan ? cyanRgb : accentRgb}, ${(baseAlpha + d.energy * 0.62).toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(${baseRgb}, ${baseAlpha})`;
      }
      ctx.beginPath();
      ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const onMove = (e) => {
    const rect = hero.getBoundingClientRect();
    if (e.clientY >= rect.top - 40 && e.clientY <= rect.bottom + 40) {
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    } else {
      pointer.active = false;
    }
  };

  const onLeave = () => {
    pointer.active = false;
  };

  const onClick = (e) => {
    if (!isEditorialActive()) return;
    const rect = hero.getBoundingClientRect();
    if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
      waves.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 0, life: 1 });
      if (waves.length > 4) waves.shift();
    }
  };

  const resizeObserver = new ResizeObserver(() => buildGrid());
  resizeObserver.observe(hero);

  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', onLeave);
  hero.addEventListener('pointerdown', onClick, { passive: true });

  rafId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerleave', onLeave);
    hero.removeEventListener('pointerdown', onClick);
    canvas.remove();
  };
}

// --------------------------------------------------------------------------
// 3. DecryptedText — precision scramble-reveal on scroll & hover
// --------------------------------------------------------------------------
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_·#';

function scrambleElement(el, duration = 640) {
  if (!el || el.dataset.scrambling === 'true') return;
  const original = el.dataset.originalText || el.textContent || '';
  if (!original.trim()) return;
  el.dataset.originalText = original;
  el.dataset.scrambling = 'true';
  el.setAttribute('aria-label', original);

  const start = performance.now();
  const len = original.length;

  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const revealed = Math.floor(t * len);
    let out = '';
    for (let i = 0; i < len; i++) {
      const ch = original[i];
      if (ch === ' ' || ch === '·' || ch === '\n') {
        out += ch;
      } else if (i < revealed) {
        out += ch;
      } else {
        out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
    }
    el.textContent = out;
    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = original;
      el.dataset.scrambling = 'false';
    }
  };
  requestAnimationFrame(step);
}

function mountDecryptedText(root) {
  if (prefersReducedMotion()) return () => {};

  const targets = root.querySelectorAll('.eh-section-kicker, .eh-status-pill > span:last-child');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          scrambleElement(entry.target, 700);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.45 },
  );

  targets.forEach((el) => {
    el.dataset.originalText = el.textContent || '';
    observer.observe(el);
    el.addEventListener('pointerenter', () => scrambleElement(el, 520), { passive: true });
  });

  // Also subtly decrypt the brand wordmark on hover
  const brandWord = root.querySelector('.eh-brand > span:last-child');
  if (brandWord) {
    brandWord.dataset.originalText = brandWord.textContent || '';
    brandWord.addEventListener('pointerenter', () => scrambleElement(brandWord, 420), { passive: true });
  }

  return () => observer.disconnect();
}

export function initCreativeFx(root) {
  const cleanups = [
    mountDotGrid(),
    mountClickSpark(),
    mountDecryptedText(root),
  ];
  return () => cleanups.forEach((fn) => fn?.());
}
