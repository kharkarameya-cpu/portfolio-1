// Editorial Home ("Engineering, in motion" — Studio Edition)
// Powered by GSAP + ScrollTrigger + Lenis + SplitType + Lucide icons
// Reads live project metadata directly from Portfoliable's markdown case registry.

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SplitType from 'split-type';
import {
  createIcons,
  ArrowUp,
  ArrowUpRight,
  ArrowDown,
  BarChart3,
  BookOpen,
  Check,
  Code2,
  Copy,
  Database,
  ExternalLink,
  FileText,
  Gamepad2,
  GraduationCap,
  Layers,
  LayoutTemplate,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Search,
  Server,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide';
import { profile } from './data/profile.js';
import { initCreativeFx } from './creative-fx.js';

gsap.registerPlugin(ScrollTrigger);

const CASE_ASSETS = import.meta.glob('./content/cases/**/*.{svg,png,jpg,webp,avif}', {
  eager: true,
  import: 'default',
});

const MARQUEE_ITEMS = [
  'Full-Stack Engineering',
  'React & Next.js',
  'FastAPI & Python',
  'Unity & C#',
  'scikit-learn',
  'Google OR-Tools CP-SAT',
  'PostgreSQL & Prisma',
  'TypeScript',
  'Game Programming',
  'Docker & Linux',
];

const GITHUB_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`;
const LINKEDIN_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

function resolveCaseAsset(thumbPath) {
  if (!thumbPath) return '';
  if (/^(https?:)?\/\//.test(thumbPath) || thumbPath.startsWith('/')) {
    return thumbPath;
  }
  const normalized = thumbPath.replace(/^\.?\//, '').replace(/^src\//, './');
  return CASE_ASSETS[normalized] || '';
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function mountLucideIcons(root) {
  createIcons({
    root,
    icons: {
      ArrowUp,
      ArrowUpRight,
      ArrowDown,
      BarChart3,
      BookOpen,
      Check,
      Code2,
      Copy,
      Database,
      ExternalLink,
      FileText,
      Gamepad2,
      GraduationCap,
      Layers,
      LayoutTemplate,
      Mail,
      MapPin,
      Menu,
      Moon,
      Network,
      Search,
      Server,
      Sparkles,
      Sun,
      Terminal,
      X,
    },
    attrs: {
      width: 17,
      height: 17,
      'stroke-width': 1.85,
    },
  });
}

function getFilterKey(caseId) {
  if (caseId === 'ir-setu') return 'ai';
  if (caseId === 'unity-game-development') return 'game';
  return 'web';
}

function renderSystemsMapSvg() {
  return `
    <svg class="eh-systems-svg" viewBox="0 0 480 310" fill="none" role="img" aria-label="Abstract systems architecture map representing web engineering, data and ML, Unity game development, and server infrastructure">
      <defs>
        <pattern id="eh-mini-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="var(--sys-grid)" stroke-width="1"/>
        </pattern>
        <linearGradient id="eh-line-lime" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="var(--accent-text)" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="var(--cyan-text)" stop-opacity="0.85"/>
        </linearGradient>
        <radialGradient id="eh-hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#C7F36B" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#C7F36B" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <rect x="1" y="1" width="478" height="308" rx="16" fill="var(--sys-bg)" stroke="var(--sys-stroke)"/>
      <rect x="1" y="1" width="478" height="308" rx="16" fill="url(#eh-mini-grid)"/>
      <circle cx="240" cy="155" r="92" fill="url(#eh-hub-glow)"/>

      <!-- Connection paths drawn with GSAP strokeDashoffset -->
      <path id="eh-path-1" class="eh-sys-path" d="M150 94 C198 94, 200 155, 240 155" stroke="url(#eh-line-lime)" stroke-width="2" fill="none"/>
      <path id="eh-path-2" class="eh-sys-path" d="M330 94 C282 94, 280 155, 240 155" stroke="var(--cyan-text)" stroke-width="1.8" stroke-opacity="0.85" fill="none"/>
      <path id="eh-path-3" class="eh-sys-path" d="M150 218 C198 218, 200 155, 240 155" stroke="var(--cyan-text)" stroke-width="1.8" stroke-opacity="0.78" fill="none"/>
      <path id="eh-path-4" class="eh-sys-path" d="M330 218 C282 218, 280 155, 240 155" stroke="var(--accent-text)" stroke-width="1.8" stroke-opacity="0.8" fill="none"/>

      <!-- Subtle animated signal packets -->
      <circle r="3" fill="var(--accent-text)" class="eh-packet">
        <animateMotion dur="3.4s" repeatCount="indefinite" path="M150 94 C198 94, 200 155, 240 155"/>
      </circle>
      <circle r="3" fill="var(--cyan-text)" class="eh-packet">
        <animateMotion dur="3.8s" begin="0.8s" repeatCount="indefinite" path="M330 94 C282 94, 280 155, 240 155"/>
      </circle>
      <circle r="3" fill="var(--cyan-text)" class="eh-packet">
        <animateMotion dur="3.6s" begin="1.4s" repeatCount="indefinite" path="M150 218 C198 218, 200 155, 240 155"/>
      </circle>
      <circle r="3" fill="var(--accent-text)" class="eh-packet">
        <animateMotion dur="4.1s" begin="0.4s" repeatCount="indefinite" path="M330 218 C282 218, 280 155, 240 155"/>
      </circle>

      <!-- Center hub node -->
      <g class="eh-sys-node">
        <circle class="eh-sys-pulse" cx="240" cy="155" r="36" fill="#C7F36B" fill-opacity="0.14" stroke="var(--accent-text)" stroke-opacity="0.45"/>
        <circle cx="240" cy="155" r="24" fill="var(--sys-panel)" stroke="var(--accent-text)" stroke-width="2"/>
        <text x="240" y="160" text-anchor="middle" fill="var(--sys-text)" font-family="JetBrains Mono Variable, monospace" font-size="11.5" font-weight="700">AK</text>
      </g>

      <!-- Full-Stack panel -->
      <g class="eh-sys-node">
        <rect x="20" y="54" width="132" height="76" rx="12" fill="var(--sys-panel)" stroke="var(--sys-stroke)"/>
        <circle cx="36" cy="74" r="3.5" fill="var(--accent-text)"/>
        <text x="47" y="78" fill="var(--sys-text)" font-family="JetBrains Mono Variable, monospace" font-size="10" font-weight="600">WEB / API</text>
        <text x="33" y="100" fill="var(--sys-muted)" font-family="JetBrains Mono Variable, monospace" font-size="9">React · Next.js</text>
        <text x="33" y="116" fill="var(--cyan-text)" font-family="JetBrains Mono Variable, monospace" font-size="9">FastAPI · Postgres</text>
      </g>

      <!-- Data & ML panel -->
      <g class="eh-sys-node">
        <rect x="328" y="54" width="132" height="76" rx="12" fill="var(--sys-panel)" stroke="var(--sys-stroke)"/>
        <circle cx="344" cy="74" r="3.5" fill="var(--cyan-text)"/>
        <text x="355" y="78" fill="var(--sys-text)" font-family="JetBrains Mono Variable, monospace" font-size="10" font-weight="600">AI / DATA</text>
        <path d="M342 114 L364 100 L386 106 L410 90 L442 96" stroke="var(--cyan-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="410" cy="90" r="3" fill="var(--accent-text)"/>
      </g>

      <!-- Unity Viewport panel -->
      <g class="eh-sys-node">
        <rect x="20" y="182" width="132" height="76" rx="12" fill="var(--sys-panel)" stroke="var(--sys-stroke)"/>
        <circle cx="36" cy="202" r="3.5" fill="var(--accent-text)"/>
        <text x="47" y="206" fill="var(--sys-text)" font-family="JetBrains Mono Variable, monospace" font-size="10" font-weight="600">UNITY / C#</text>
        <polygon points="86,214 105,225 86,236 67,225" fill="var(--sys-bg)" stroke="var(--accent-text)" stroke-width="1.4"/>
        <text x="33" y="249" fill="var(--sys-muted)" font-family="JetBrains Mono Variable, monospace" font-size="8.6">Move · Combat · Anim</text>
      </g>

      <!-- Infrastructure panel -->
      <g class="eh-sys-node">
        <rect x="328" y="182" width="132" height="76" rx="12" fill="var(--sys-panel)" stroke="var(--sys-stroke)"/>
        <circle cx="344" cy="202" r="3.5" fill="var(--cyan-text)"/>
        <text x="355" y="206" fill="var(--sys-text)" font-family="JetBrains Mono Variable, monospace" font-size="10" font-weight="600">SYSTEMS</text>
        <text x="340" y="228" fill="var(--sys-muted)" font-family="JetBrains Mono Variable, monospace" font-size="9">Docker · Linux</text>
        <text x="340" y="244" fill="var(--accent-text)" font-family="JetBrains Mono Variable, monospace" font-size="9">Git · OR-Tools</text>
      </g>
    </svg>
  `;
}

function renderProjectsHtml(cases) {
  return cases
    .map((caseItem, index) => {
      const id = caseItem.id;
      const meta = profile.projectMeta[id] || {};
      const title = caseItem.title?.en || id;
      const shortDesc = caseItem.shortDesc?.en || '';
      const readTime = caseItem.readTime?.en || '';
      const slug = caseItem.slugByLocale?.en || id;
      const thumbRaw = caseItem.thumbSrc?.en || '';
      const thumbUrl = resolveCaseAsset(thumbRaw);
      const isFeatured = Boolean(meta.featured ?? index === 0);
      const accentClass = meta.accent === 'cyan' ? 'eh-tag-cyan' : 'eh-tag-lime';
      const tags = Array.isArray(meta.tags) ? meta.tags : [];
      const href = `/en/case/${encodeURIComponent(slug)}`;
      const filterKey = getFilterKey(id);
      const isSvg = thumbRaw.endsWith('.svg');
      const idxLabel = String(index + 1).padStart(2, '0');
      const windowLabel = meta.repoLabel || slug;

      const demoMetricsHtml = isFeatured && id === 'ir-setu'
        ? `
          <div class="eh-demo-metrics" aria-label="Repository-reported synthetic demo evaluation metrics">
            <div class="eh-demo-stat">
              <div class="eh-demo-val">0.766</div>
              <div class="eh-demo-lbl">Risk ROC-AUC</div>
            </div>
            <div class="eh-demo-stat">
              <div class="eh-demo-val">0.780</div>
              <div class="eh-demo-lbl">Overrun ROC-AUC</div>
            </div>
            <div class="eh-demo-stat">
              <div class="eh-demo-val">0.993</div>
              <div class="eh-demo-lbl">Duration R²</div>
            </div>
            <div class="eh-demo-stat">
              <div class="eh-demo-val">~91.4ms</div>
              <div class="eh-demo-lbl">0 violations</div>
            </div>
          </div>
          <p class="eh-demo-note">Repo-reported 5-fold chronological eval on synthetic/demo data (non-production).</p>
        `
        : '';

      return `
        <article
          class="eh-project-card eh-spotlight eh-reveal ${isFeatured ? 'is-featured eh-star-border' : ''}"
          data-filter-category="${escapeHtml(filterKey)}"
        >
          ${isFeatured ? '<span class="eh-star-border-ring" aria-hidden="true"></span>' : ''}
          <div class="eh-project-media-wrap">
            ${
              isFeatured
                ? `<div class="eh-media-chrome" aria-hidden="true">
                    <span class="eh-systems-dots"><span></span><span></span><span></span></span>
                    <span class="eh-media-url">${escapeHtml(windowLabel)}</span>
                    <span>${escapeHtml(idxLabel)}</span>
                  </div>`
                : ''
            }
            <a
              class="eh-project-media"
              href="${escapeHtml(href)}"
              data-portfoliable-link="${escapeHtml(href)}"
              tabindex="-1"
              aria-hidden="true"
            >
              ${
                thumbUrl
                  ? `<img src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(title)} ${isSvg ? 'schematic visual' : 'interface screenshot'}" loading="${isFeatured ? 'eager' : 'lazy'}" />`
                  : ''
              }
              ${!isFeatured ? `<span class="eh-project-index">${escapeHtml(idxLabel)}</span>` : ''}
            </a>
          </div>

          <div class="eh-project-body">
            <div>
              <div class="eh-project-top">
                <span class="eh-tag ${accentClass}">${escapeHtml(meta.category || caseItem.kicker?.en || 'CASE STUDY')}</span>
                ${!isFeatured && meta.repoLabel ? `<span class="eh-project-readtime">${escapeHtml(meta.repoLabel)}</span>` : ''}
              </div>
              <h3 class="eh-project-title">${escapeHtml(title)}</h3>
              <p class="eh-project-desc">${escapeHtml(shortDesc)}</p>
              ${
                meta.contribution
                  ? `<p class="eh-project-contrib"><strong>Focus:</strong> ${escapeHtml(meta.contribution)}</p>`
                  : ''
              }
              ${demoMetricsHtml}
            </div>

            <div>
              <div class="eh-project-tags">
                ${tags.map((tag) => `<span class="eh-tag">${escapeHtml(tag)}</span>`).join('')}
              </div>
              <div class="eh-project-actions">
                <div class="eh-project-action-group">
                  <a
                    class="eh-project-link"
                    href="${escapeHtml(href)}"
                    data-portfoliable-link="${escapeHtml(href)}"
                  >
                    Read case study
                    <i data-lucide="arrow-up-right" aria-hidden="true"></i>
                  </a>
                  ${
                    meta.repoUrl
                      ? `<a class="eh-project-repo-link" href="${escapeHtml(meta.repoUrl)}" target="_blank" rel="noopener noreferrer">
                          ${GITHUB_SVG}
                          <span>Source</span>
                        </a>`
                      : ''
                  }
                </div>
                ${readTime ? `<span class="eh-project-readtime">${escapeHtml(readTime)} read</span>` : ''}
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderMarqueeHtml() {
  const track = MARQUEE_ITEMS.map(
    (item) => `<span class="eh-marquee-item">${escapeHtml(item)}<span class="eh-marquee-sep" aria-hidden="true"></span></span>`,
  ).join('');
  return `
    <div class="eh-marquee" aria-hidden="true">
      <div class="eh-marquee-track">
        ${track}
        ${track}
      </div>
    </div>
  `;
}

function buildMarkup(cases) {
  const year = new Date().getFullYear();
  const hasEmail = Boolean(profile.links.email);
  const hasGithub = Boolean(profile.links.github);
  const hasLinkedin = Boolean(profile.links.linkedin);
  const hasResume = Boolean(profile.links.resumePdf);

  return `
    <div class="eh-bg-aurora" aria-hidden="true"></div>
    <div class="eh-bg-grid" aria-hidden="true"></div>
    <div class="eh-bg-noise" aria-hidden="true"></div>
    <div class="eh-cursor-glow" id="eh-cursor-glow" aria-hidden="true"></div>
    <div class="eh-scroll-progress" id="eh-scroll-progress" aria-hidden="true"></div>
    <a class="eh-skip-link" href="#main-content">Skip to content</a>

    <div class="eh-shell">
      <header class="eh-nav" id="eh-nav">
        <div class="eh-container">
          <div class="eh-nav-bar">
            <a class="eh-brand" href="#top" aria-label="${escapeHtml(profile.name)} home">
              <span class="eh-brand-mark" aria-hidden="true">A<span>K</span></span>
              <span>${escapeHtml(profile.wordmark)}</span>
            </a>

            <nav aria-label="Primary">
              <ul class="eh-nav-links">
                ${profile.nav
                  .map(
                    (item) => `<li><a href="${escapeHtml(item.href)}" data-nav-link>${escapeHtml(item.label)}</a></li>`,
                  )
                  .join('')}
              </ul>
            </nav>

            <div class="eh-nav-actions">
              <button
                type="button"
                class="eh-icon-btn eh-theme-btn"
                id="eh-theme-toggle"
                title="Toggle light/dark mode (Shift+click for System)"
                aria-label="Toggle color theme"
              >
                <span class="eh-icon-sun"><i data-lucide="sun" aria-hidden="true"></i></span>
                <span class="eh-icon-moon"><i data-lucide="moon" aria-hidden="true"></i></span>
              </button>
              <button
                type="button"
                class="eh-icon-btn"
                id="eh-search-trigger"
                title="Search projects (Alt+S)"
                aria-label="Open project search"
              >
                <i data-lucide="search" aria-hidden="true"></i>
              </button>
              <a class="eh-nav-cta eh-magnetic" href="#contact">Let's talk</a>
            </div>

            <button
              type="button"
              class="eh-menu-toggle"
              id="eh-menu-open"
              aria-label="Open navigation menu"
              aria-expanded="false"
              aria-controls="eh-mobile-drawer"
            >
              <i data-lucide="menu" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </header>

      <div class="eh-mobile-drawer" id="eh-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation" hidden>
        <div>
          <div class="eh-mobile-drawer-top">
            <span class="eh-brand">
              <span class="eh-brand-mark" aria-hidden="true">A<span>K</span></span>
              <span>${escapeHtml(profile.wordmark)}</span>
            </span>
            <button type="button" class="eh-menu-toggle" id="eh-menu-close" aria-label="Close navigation menu" style="display:inline-flex;">
              <i data-lucide="x" aria-hidden="true"></i>
            </button>
          </div>
          <ul class="eh-mobile-links">
            ${profile.nav
              .map(
                (item) =>
                  `<li><a href="${escapeHtml(item.href)}" data-mobile-link>${escapeHtml(item.label)} <i data-lucide="arrow-up-right" aria-hidden="true"></i></a></li>`,
              )
              .join('')}
          </ul>
        </div>
        <div>
          <div class="eh-mobile-theme-row">
            <span>Theme</span>
            <div class="eh-theme-seg" role="group" aria-label="Color theme preference">
              <button type="button" data-theme-set="auto">Auto</button>
              <button type="button" data-theme-set="light">Light</button>
              <button type="button" data-theme-set="dark">Dark</button>
            </div>
          </div>
          <a class="eh-btn eh-btn-primary" style="width:100%;" href="/en/about" data-portfoliable-link="/en/about">
            View Full About Page
            <i data-lucide="arrow-up-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>

      <main id="main-content">
        <!-- HERO -->
        <section class="eh-hero" id="top">
          <div class="eh-container">
            <div class="eh-hero-grid">
              <div>
                <div class="eh-status-pill eh-hero-stagger">
                  <span class="eh-pulse-dot" aria-hidden="true"></span>
                  <span>${escapeHtml(profile.eyebrow)}</span>
                </div>
                <h1 class="eh-hero-title" id="eh-hero-title">
                  I build software that moves <span class="eh-hero-accent">ideas</span> forward.
                </h1>
                <p class="eh-hero-intro eh-hero-stagger">${escapeHtml(profile.intro)}</p>
                <div class="eh-hero-ctas eh-hero-stagger">
                  <a class="eh-btn eh-btn-primary eh-magnetic" href="#work">
                    Explore my work
                    <i data-lucide="arrow-down" aria-hidden="true"></i>
                  </a>
                  <a class="eh-btn eh-btn-secondary eh-magnetic" href="#contact">
                    Contact me
                  </a>
                  ${
                    hasResume
                      ? `<a class="eh-btn eh-btn-ghost" href="${escapeHtml(profile.links.resumePdf)}" target="_blank" rel="noopener noreferrer">
                          <i data-lucide="file-text" aria-hidden="true"></i> Résumé
                        </a>`
                      : ''
                  }
                </div>
                <div class="eh-hero-links-row eh-hero-stagger">
                  ${
                    profile.location
                      ? `<span class="eh-hero-quicklink"><i data-lucide="map-pin" aria-hidden="true"></i>${escapeHtml(profile.location)}</span><span class="eh-hero-divider" aria-hidden="true"></span>`
                      : ''
                  }
                  ${
                    hasGithub
                      ? `<a class="eh-hero-quicklink" href="${escapeHtml(profile.links.github)}" target="_blank" rel="noopener noreferrer">${GITHUB_SVG} GitHub</a>`
                      : ''
                  }
                  ${
                    hasLinkedin
                      ? `<span class="eh-hero-divider" aria-hidden="true"></span><a class="eh-hero-quicklink" href="${escapeHtml(profile.links.linkedin)}" target="_blank" rel="noopener noreferrer">${LINKEDIN_SVG} LinkedIn</a>`
                      : ''
                  }
                </div>
              </div>

              <div class="eh-stage-wrap eh-hero-stagger">
                <div class="eh-systems-card" id="eh-systems-card">
                  <div class="eh-systems-head">
                    <span class="eh-systems-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                    <span class="eh-systems-badge">
                      <i data-lucide="sparkles" aria-hidden="true"></i>
                      Engineering, in motion
                    </span>
                  </div>
                  ${renderSystemsMapSvg()}
                  <div class="eh-systems-footer">
                    <div class="eh-mini-node">
                      <div class="eh-mini-node-k">Flagship</div>
                      <div class="eh-mini-node-v">IR-Setu</div>
                    </div>
                    <div class="eh-mini-node">
                      <div class="eh-mini-node-k">Role</div>
                      <div class="eh-mini-node-v">GDA CRCE</div>
                    </div>
                    <div class="eh-mini-node">
                      <div class="eh-mini-node-k">Degree</div>
                      <div class="eh-mini-node-v">BTech CE</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a class="eh-scroll-cue" href="#about" aria-label="Scroll to About section">
              <span class="eh-scroll-line" aria-hidden="true"></span>
              <span>Scroll to explore</span>
            </a>
          </div>
        </section>

        ${renderMarqueeHtml()}

        <!-- ABOUT -->
        <section class="eh-section" id="about">
          <div class="eh-container">
            <div class="eh-section-header">
              <div>
                <div class="eh-section-kicker"><span class="eh-idx">01</span> · About</div>
                <h2 class="eh-section-title eh-split-heading">Software, data, and interactive systems.</h2>
              </div>
            </div>
            <div class="eh-about-grid">
              <div class="eh-about-copy eh-reveal">
                <p class="eh-about-lead">${escapeHtml(profile.about.lead)}</p>
                <p class="eh-about-body">${escapeHtml(profile.about.body)}</p>
                <div class="eh-fact-strip">
                  <div class="eh-fact-tile eh-spotlight">
                    <div class="eh-fact-k">College</div>
                    <div class="eh-fact-v">FRCRCE, Mumbai</div>
                    <div class="eh-fact-sub">BTech CE · 2025–2029</div>
                  </div>
                  <div class="eh-fact-tile eh-spotlight">
                    <div class="eh-fact-k">Current Role</div>
                    <div class="eh-fact-v">GDA CRCE</div>
                    <div class="eh-fact-sub">Game Programmer · Unity</div>
                  </div>
                  <div class="eh-fact-tile eh-spotlight">
                    <div class="eh-fact-k">Hackathon</div>
                    <div class="eh-fact-v">SIH26027</div>
                    <div class="eh-fact-sub">IR-Setu Prototype</div>
                  </div>
                  <div class="eh-fact-tile eh-spotlight">
                    <div class="eh-fact-k">Additional Study</div>
                    <div class="eh-fact-v">IIT Madras</div>
                    <div class="eh-fact-sub">Foundational Level</div>
                  </div>
                </div>
                <div style="margin-top:4px;">
                  <a class="eh-btn eh-btn-ghost" href="/en/about" data-portfoliable-link="/en/about">
                    Open full About page
                    <i data-lucide="arrow-up-right" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
              <div class="eh-focus-list">
                ${profile.about.focusAreas
                  .map(
                    (area, idx) => `
                  <article class="eh-focus-card eh-spotlight eh-reveal">
                    <div class="eh-focus-icon">
                      <i data-lucide="${escapeHtml(area.icon)}" aria-hidden="true"></i>
                    </div>
                    <div>
                      <div class="eh-focus-num">DISCIPLINE 0${idx + 1}</div>
                      <h3>${escapeHtml(area.title)}</h3>
                      <p>${escapeHtml(area.description)}</p>
                    </div>
                  </article>
                `,
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </section>

        <!-- SELECTED WORK -->
        <section class="eh-section" id="work">
          <div class="eh-container">
            <div class="eh-section-header">
              <div>
                <div class="eh-section-kicker"><span class="eh-idx">02</span> · Selected Work</div>
                <h2 class="eh-section-title eh-split-heading">Case studies built to inspect.</h2>
              </div>
              <p class="eh-section-sub">
                Each project opens in a detailed case study view with architecture diagrams, technical breakdowns, and keyboard navigation.
              </p>
            </div>

            <div class="eh-filter-bar" role="tablist" aria-label="Filter projects by category">
              <button type="button" class="eh-filter-btn is-active" data-filter="all" role="tab" aria-selected="true">All (${cases.length})</button>
              <button type="button" class="eh-filter-btn" data-filter="ai" role="tab" aria-selected="false">AI &amp; Full-Stack</button>
              <button type="button" class="eh-filter-btn" data-filter="web" role="tab" aria-selected="false">Web &amp; Data</button>
              <button type="button" class="eh-filter-btn" data-filter="game" role="tab" aria-selected="false">Game Dev</button>
            </div>

            <div class="eh-projects-grid" id="eh-projects-grid">
              ${renderProjectsHtml(cases)}
            </div>
          </div>
        </section>

        <!-- SKILLS -->
        <section class="eh-section" id="skills">
          <div class="eh-container">
            <div class="eh-section-header">
              <div>
                <div class="eh-section-kicker"><span class="eh-idx">03</span> · Skills</div>
                <h2 class="eh-section-title eh-split-heading">Grouped by how I use them.</h2>
              </div>
              <p class="eh-section-sub">
                Honest practical labels instead of arbitrary percentage bars—organized across languages, web, ML/optimization, game dev, and infrastructure.
              </p>
            </div>
            <div class="eh-skills-bento">
              ${profile.skillGroups
                .map(
                  (group, idx) => `
                <article class="eh-skill-card eh-spotlight eh-reveal ${idx === 0 ? 'is-wide' : ''}">
                  <div class="eh-skill-head">
                    <div class="eh-skill-head-left">
                      <div class="eh-skill-icon">
                        <i data-lucide="${escapeHtml(group.icon)}" aria-hidden="true"></i>
                      </div>
                      <h3>${escapeHtml(group.category)}</h3>
                    </div>
                    <span class="eh-skill-count">${String(group.skills.length).padStart(2, '0')}</span>
                  </div>
                  <p class="eh-skill-summary">${escapeHtml(group.summary)}</p>
                  <ul class="eh-skill-items">
                    ${group.skills
                      .map((s) => {
                        const isWorking = s.level === 'Working knowledge';
                        return `
                      <li class="eh-skill-item">
                        <span>${escapeHtml(s.name)}</span>
                        <span class="eh-skill-level"><span class="eh-skill-dot ${isWorking ? 'is-cyan' : ''}" aria-hidden="true"></span>${escapeHtml(s.level)}</span>
                      </li>
                    `;
                      })
                      .join('')}
                  </ul>
                </article>
              `,
                )
                .join('')}
            </div>
          </div>
        </section>

        <!-- EXPERIENCE -->
        <section class="eh-section" id="experience">
          <div class="eh-container">
            <div class="eh-exp-layout">
              <div class="eh-exp-aside">
                <div class="eh-section-kicker"><span class="eh-idx">04</span> · Experience</div>
                <h2 class="eh-section-title eh-split-heading" style="margin-bottom:18px;">Hands-on engineering &amp; campus roles.</h2>
                <p class="eh-section-sub">
                  Verified roles spanning Unity/C# game programming, community volunteering, and film society event operations.
                </p>
              </div>
              <div class="eh-timeline" id="eh-timeline">
                <div class="eh-timeline-rail" aria-hidden="true">
                  <div class="eh-timeline-fill" id="eh-timeline-fill"></div>
                </div>
                ${profile.experience
                  .map(
                    (role) => `
                  <article class="eh-role-card eh-spotlight eh-reveal">
                    <span class="eh-role-node" aria-hidden="true"></span>
                    <div class="eh-role-top">
                      <div>
                        <h3 class="eh-role-title">${escapeHtml(role.role)}</h3>
                        <div class="eh-role-org">${escapeHtml(role.organisation)}${role.type ? ` · ${escapeHtml(role.type)}` : ''}</div>
                        ${role.location ? `<div class="eh-role-meta">${escapeHtml(role.location)}</div>` : ''}
                      </div>
                      <span class="eh-role-period">${escapeHtml(role.period)}</span>
                    </div>
                    <p class="eh-role-summary" ${role.highlights?.length ? '' : 'style="margin-bottom:18px;"'}>${escapeHtml(role.summary)}</p>
                    ${
                      role.highlights?.length
                        ? `<ul class="eh-role-list">${role.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
                        : ''
                    }
                    <div class="eh-project-tags" style="margin-bottom:0;">
                      ${role.tags.map((tag) => `<span class="eh-tag eh-tag-lime">${escapeHtml(tag)}</span>`).join('')}
                    </div>
                  </article>
                `,
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </section>

        <!-- EDUCATION -->
        <section class="eh-section" id="education">
          <div class="eh-container">
            <div class="eh-section-header">
              <div>
                <div class="eh-section-kicker"><span class="eh-idx">05</span> · Education</div>
                <h2 class="eh-section-title eh-split-heading">Foundations &amp; continuous learning.</h2>
              </div>
            </div>
            <div class="eh-edu-grid">
              ${profile.education
                .map(
                  (edu, idx) => `
                <article class="eh-edu-card eh-spotlight eh-reveal">
                  <span class="eh-edu-watermark" aria-hidden="true">0${idx + 1}</span>
                  <div class="eh-edu-icon">
                    <i data-lucide="${escapeHtml(edu.icon)}" aria-hidden="true"></i>
                  </div>
                  ${edu.period ? `<span class="eh-edu-period">${escapeHtml(edu.period)}</span>` : ''}
                  <h3>${escapeHtml(edu.program)}</h3>
                  ${
                    edu.institution
                      ? `<p class="eh-edu-inst">${escapeHtml(edu.institution)}${edu.location ? ` · ${escapeHtml(edu.location)}` : ''}</p>`
                      : ''
                  }
                  <p class="eh-edu-note">${escapeHtml(edu.note)}</p>
                </article>
              `,
                )
                .join('')}
            </div>
          </div>
        </section>

        <!-- CONTACT -->
        <section class="eh-section" id="contact">
          <div class="eh-container">
            <div class="eh-contact-card eh-spotlight eh-star-border eh-reveal">
              <span class="eh-star-border-ring" aria-hidden="true"></span>
              <div>
                <div class="eh-section-kicker"><span class="eh-idx">06</span> · Contact</div>
                <h2 class="eh-contact-title">Let's build something meaningful.</h2>
                <p class="eh-contact-copy">
                  Open to internships, collaborations, and conversations about full-stack engineering, applied ML/optimization, data projects, or Unity gameplay systems.
                </p>
              </div>
              <div class="eh-contact-actions">
                ${
                  hasEmail
                    ? `<a class="eh-btn eh-btn-primary eh-magnetic" href="mailto:${escapeHtml(profile.links.email)}">
                        <i data-lucide="mail" aria-hidden="true"></i>
                        Email me
                      </a>`
                    : ''
                }
                ${
                  hasLinkedin
                    ? `<a class="eh-btn ${hasEmail ? 'eh-btn-secondary' : 'eh-btn-primary'} eh-magnetic" href="${escapeHtml(profile.links.linkedin)}" target="_blank" rel="noopener noreferrer">
                        ${LINKEDIN_SVG}
                        Connect on LinkedIn
                      </a>`
                    : ''
                }
                ${
                  hasGithub
                    ? `<a class="eh-btn eh-btn-secondary eh-magnetic" href="${escapeHtml(profile.links.github)}" target="_blank" rel="noopener noreferrer">
                        ${GITHUB_SVG}
                        Explore GitHub
                      </a>`
                    : ''
                }
                <button type="button" class="eh-btn eh-btn-ghost" id="eh-copy-link">
                  <i data-lucide="copy" aria-hidden="true"></i>
                  <span>Copy portfolio link</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="eh-footer">
        <div class="eh-container eh-footer-inner">
          <span>© ${year} ${escapeHtml(profile.name)}${profile.location ? ` · ${escapeHtml(profile.location)}` : ''}</span>
          <div class="eh-footer-right">
            <a class="eh-back-top" href="#top" aria-label="Back to top">
              <i data-lucide="arrow-up" aria-hidden="true"></i>
              Top
            </a>
          </div>
        </div>
      </footer>
    </div>

    <div class="eh-toast" id="eh-toast" role="status" aria-live="polite"></div>
  `;
}

export function initEditorialHome({ cases = [], navigateToPortfoliable }) {
  let root = document.getElementById('editorial-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'editorial-root';
    document.body.appendChild(root);
  }

  root.innerHTML = buildMarkup(cases);
  mountLucideIcons(root);
  initCreativeFx(root);

  const nav = root.querySelector('#eh-nav');
  const progressBar = root.querySelector('#eh-scroll-progress');
  const toast = root.querySelector('#eh-toast');
  const drawer = root.querySelector('#eh-mobile-drawer');
  const menuOpenBtn = root.querySelector('#eh-menu-open');
  const menuCloseBtn = root.querySelector('#eh-menu-close');
  const copyBtn = root.querySelector('#eh-copy-link');
  const searchBtn = root.querySelector('#eh-search-trigger');
  const themeToggleBtn = root.querySelector('#eh-theme-toggle');
  const themeSegBtns = root.querySelectorAll('[data-theme-set]');
  const cursorGlow = root.querySelector('#eh-cursor-glow');
  const systemsCard = root.querySelector('#eh-systems-card');

  // Adaptive Theme Controller (Auto OS preference + manual Light/Dark + Portfoliable sync)
  const osDarkMq = window.matchMedia('(prefers-color-scheme: dark)');
  let themeSwitchTimer = null;

  function getStoredThemePref() {
    try {
      const val = localStorage.getItem('eh-theme');
      return val === 'light' || val === 'dark' ? val : 'auto';
    } catch {
      return 'auto';
    }
  }

  function applyTheme(pref, { animate = false, announce = false } = {}) {
    const resolved = pref === 'light' || pref === 'dark' ? pref : osDarkMq.matches ? 'dark' : 'light';
    const html = document.documentElement;

    if (animate) {
      html.classList.add('theme-switching');
      clearTimeout(themeSwitchTimer);
      themeSwitchTimer = window.setTimeout(() => html.classList.remove('theme-switching'), 340);
    }

    html.dataset.theme = resolved;
    html.style.colorScheme = resolved;
    html.classList.toggle('a11y-dark-mode', resolved === 'dark');
    html.classList.toggle('dark', resolved === 'dark');

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#080A0D' : '#F6F7F4');

    try {
      if (pref === 'auto') {
        localStorage.removeItem('eh-theme');
        localStorage.setItem('pref-theme-source', 'auto');
      } else {
        localStorage.setItem('eh-theme', pref);
        localStorage.setItem('pref-theme-source', 'manual');
      }
    } catch {
      // Storage unavailable
    }

    themeSegBtns.forEach((btn) => {
      const active = btn.getAttribute('data-theme-set') === pref;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (themeToggleBtn) {
      const next = resolved === 'dark' ? 'light' : 'dark';
      themeToggleBtn.setAttribute('aria-label', `Switch to ${next} mode (currently ${pref === 'auto' ? `system ${resolved}` : resolved})`);
      themeToggleBtn.setAttribute('title', `Switch to ${next} mode · Shift+click for System`);
    }

    if (announce) {
      const msg = pref === 'auto' ? `Theme: System (${resolved})` : `Theme: ${resolved[0].toUpperCase()}${resolved.slice(1)}`;
      showToast(msg);
    }
  }

  // Initial sync without animation flash
  applyTheme(getStoredThemePref(), { animate: false, announce: false });

  // Live OS color-scheme listener when in Auto mode
  osDarkMq.addEventListener('change', () => {
    if (getStoredThemePref() === 'auto') {
      applyTheme('auto', { animate: true, announce: false });
    }
  });

  themeToggleBtn?.addEventListener('click', (event) => {
    if (event.shiftKey) {
      applyTheme('auto', { animate: true, announce: true });
      return;
    }
    const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark', { animate: true, announce: true });
  });

  themeSegBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-theme-set') || 'auto';
      applyTheme(mode, { animate: true, announce: true });
    });
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  let lenis = null;
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function setDrawerOpen(open) {
    if (!drawer || !menuOpenBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.hidden = !open;
    menuOpenBtn.setAttribute('aria-expanded', String(open));
    if (lenis) {
      if (open) lenis.stop();
      else lenis.start();
    }
    if (open) {
      menuCloseBtn?.focus();
    } else {
      menuOpenBtn?.focus();
    }
  }

  menuOpenBtn?.addEventListener('click', () => setDrawerOpen(true));
  menuCloseBtn?.addEventListener('click', () => setDrawerOpen(false));
  drawer?.querySelectorAll('[data-mobile-link]').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  // Route clicks straight into Portfoliable's <app-shell>
  root.querySelectorAll('[data-portfoliable-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const targetPath = link.getAttribute('data-portfoliable-link');
      if (drawer?.classList.contains('is-open')) setDrawerOpen(false);
      navigateToPortfoliable?.(targetPath);
    });
  });

  // Smooth anchor scrolling (Lenis when active, native fallback otherwise)
  root.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = root.querySelector(href);
      if (!target) return;
      event.preventDefault();
      if (lenis && !prefersReduced) {
        lenis.scrollTo(target, { offset: -20 });
      } else {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }
      history.replaceState(history.state, '', href);
    });
  });

  // Copy portfolio URL button with instant label confirmation
  copyBtn?.addEventListener('click', async () => {
    const labelSpan = copyBtn.querySelector('span');
    try {
      await navigator.clipboard.writeText(window.location.origin);
      if (labelSpan) labelSpan.textContent = 'Link copied!';
      showToast('Portfolio link copied to clipboard');
      window.setTimeout(() => {
        if (labelSpan) labelSpan.textContent = 'Copy portfolio link';
      }, 2200);
    } catch {
      showToast('Copy failed — copy the URL from your address bar');
    }
  });

  // Trigger Portfoliable's built-in Alt+S case search
  searchBtn?.addEventListener('click', () => {
    const firstCase = cases[0];
    if (firstCase) {
      navigateToPortfoliable?.(`/en/case/${encodeURIComponent(firstCase.slugByLocale?.en || firstCase.id)}`);
      window.setTimeout(() => {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 's', code: 'KeyS', altKey: true, bubbles: true }));
      }, 280);
    }
  });

  // Interactive project filter tabs
  const filterButtons = root.querySelectorAll('.eh-filter-btn');
  const projectCards = root.querySelectorAll('.eh-project-card');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      const shown = [];
      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-filter-category');
        const match = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) shown.push(card);
      });
      if (!prefersReduced && shown.length > 0) {
        gsap.fromTo(
          shown,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' },
        );
      }
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    });
  });

  // Sticky floating nav scrolled state
  const updateNavScrolled = () => {
    nav?.classList.toggle('is-scrolled', window.scrollY > 28);
  };
  updateNavScrolled();
  window.addEventListener('scroll', updateNavScrolled, { passive: true });

  // Desktop-only spotlight sheen + global cursor glow + 3D card tilt + magnetic CTAs
  if (isFinePointer && !prefersReduced) {
    root.querySelectorAll('.eh-spotlight').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
          card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        },
        { passive: true },
      );
    });

    if (cursorGlow) {
      const moveGlowX = gsap.quickTo(cursorGlow, 'left', { duration: 0.5, ease: 'power3.out' });
      const moveGlowY = gsap.quickTo(cursorGlow, 'top', { duration: 0.5, ease: 'power3.out' });
      window.addEventListener(
        'pointermove',
        (e) => {
          if (!document.body.classList.contains('editorial-mode')) return;
          cursorGlow.style.opacity = '1';
          moveGlowX(e.clientX);
          moveGlowY(e.clientY);
        },
        { passive: true },
      );
      document.addEventListener('pointerleave', () => {
        cursorGlow.style.opacity = '0';
      });
    }

    if (systemsCard) {
      const rotX = gsap.quickTo(systemsCard, 'rotationX', { duration: 0.55, ease: 'power3.out' });
      const rotY = gsap.quickTo(systemsCard, 'rotationY', { duration: 0.55, ease: 'power3.out' });
      systemsCard.addEventListener('pointermove', (e) => {
        const rect = systemsCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        rotY(px * 9);
        rotX(-py * 8);
      });
      systemsCard.addEventListener('pointerleave', () => {
        rotX(0);
        rotY(0);
      });
    }

    root.querySelectorAll('.eh-magnetic').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        xTo((e.clientX - (rect.left + rect.width / 2)) * 0.16);
        yTo((e.clientY - (rect.top + rect.height / 2)) * 0.18);
      });
      btn.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  // Lenis + GSAP + ScrollTrigger + SplitType animations
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Scroll progress bar
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });
    }

    // Hero SplitType headline entrance + drawn underline
    const heroTitle = root.querySelector('#eh-hero-title');
    let heroSplit = null;
    if (heroTitle) {
      heroSplit = new SplitType(heroTitle, { types: 'words,lines', lineClass: 'eh-split-line' });
      gsap.from(heroSplit.words, {
        yPercent: 108,
        opacity: 0,
        duration: 0.82,
        ease: 'power4.out',
        stagger: 0.045,
        delay: 0.06,
      });
    }

    const accentSpan = root.querySelector('.eh-hero-accent');
    if (accentSpan) {
      gsap.fromTo(
        accentSpan,
        { '--underline-scale': 0 },
        { '--underline-scale': 1, duration: 0.8, ease: 'power3.out', delay: 0.58 },
      );
    }

    gsap.from(root.querySelectorAll('.eh-hero-stagger'), {
      y: 24,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      stagger: 0.085,
      delay: 0.16,
    });

    // Systems map SVG path draw & subtle hub pulse
    root.querySelectorAll('.eh-sys-path').forEach((path, idx) => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.05,
        ease: 'power2.out',
        delay: 0.34 + idx * 0.1,
      });
    });

    gsap.to(root.querySelectorAll('.eh-sys-pulse'), {
      scale: 1.18,
      opacity: 0.2,
      transformOrigin: 'center center',
      duration: 2.3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Subtle parallax lift on hero stage card
    if (systemsCard) {
      gsap.to(systemsCard, {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Scroll-drawn Experience timeline spine
    const timelineFill = root.querySelector('#eh-timeline-fill');
    const timelineEl = root.querySelector('#eh-timeline');
    if (timelineFill && timelineEl) {
      gsap.to(timelineFill, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineEl,
          start: 'top 76%',
          end: 'bottom 68%',
          scrub: 0.4,
        },
      });
    }

    // Section heading SplitType reveals
    const headingSplits = [];
    root.querySelectorAll('.eh-split-heading').forEach((heading) => {
      const split = new SplitType(heading, { types: 'words' });
      headingSplits.push(split);
      gsap.from(split.words, {
        y: 26,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        stagger: 0.032,
        scrollTrigger: {
          trigger: heading,
          start: 'top 87%',
          once: true,
        },
      });
    });

    // Reveal cards cleanly on scroll
    gsap.utils.toArray(root.querySelectorAll('.eh-reveal')).forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 89%',
          once: true,
        },
      });
    });

    // Active section nav highlighting
    const navLinks = new Map();
    root.querySelectorAll('[data-nav-link]').forEach((link) => {
      const id = link.getAttribute('href')?.replace('#', '');
      if (id) navLinks.set(id, link);
    });

    profile.nav.forEach(({ href }) => {
      const id = href.replace('#', '');
      const section = root.querySelector(`#${id}`);
      if (!section) return;
      ScrollTrigger.create({
        trigger: section,
        start: 'top 42%',
        end: 'bottom 42%',
        onToggle: ({ isActive }) => {
          const link = navLinks.get(id);
          if (link) link.classList.toggle('is-active', isActive);
        },
      });
    });

    return () => {
      gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
      heroSplit?.revert();
      headingSplits.forEach((s) => s.revert());
    };
  });

  return {
    setMode(isEditorial) {
      document.documentElement.classList.toggle('editorial-mode', isEditorial);
      document.body.classList.toggle('editorial-mode', isEditorial);
      document.body.classList.toggle('portfoliable-mode', !isEditorial);
      if (lenis) {
        if (isEditorial) {
          lenis.start();
          window.requestAnimationFrame(() => ScrollTrigger.refresh());
        } else {
          lenis.stop();
        }
      }
      if (isEditorial) {
        updateNavScrolled();
      }
    },
  };
}
