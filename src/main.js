// Entry point: boots Portfoliable (<app-shell>) together with the
// "Engineering, in motion" Editorial Home (GSAP, ScrollTrigger, Lenis, SplitType, Lucide).

// Locally bundled variable fonts (zero FOUT / zero external CDN dependency)
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import 'lenis/dist/lenis.css';
import './editorial-home.css';

import 'create-portfoliable';
import { portfolioCases } from './cases/index.js';
import { initEditorialHome } from './editorial-home.js';

function isEditorialHomePath(pathname = window.location.pathname) {
  const clean = String(pathname || '/').replace(/\/+$/, '') || '/';
  return clean === '/' || clean === '/en';
}

function registerAgentTools() {
  const modelContext = globalThis.navigator?.modelContext;
  const registerTool = modelContext?.registerTool;
  if (typeof registerTool !== 'function') return;

  const customTools = globalThis.portfoliableAgentTools || [
    {
      name: 'get_portfolio_overview',
      description: 'Returns the public portfolio overview page for Ameya Kharkar.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: async () => ({ content: [{ type: 'text', text: document.title }] }),
    },
  ];

  for (const tool of customTools) {
    try {
      registerTool.call(modelContext, tool);
    } catch (error) {
      console.warn('[portfoliable] Could not register WebMCP tool.', error);
    }
  }
}

const appContainer = document.getElementById('app');
const seoFallback = appContainer.querySelector('[data-portfoliable-seo-fallback]');
const shell = appContainer.querySelector('app-shell') || document.createElement('app-shell');
if (!shell.isConnected) appContainer.append(shell);

// Start in the correct mode before first paint completes
const initialEditorial = isEditorialHomePath();
document.documentElement.classList.toggle('editorial-mode', initialEditorial);
document.body.classList.toggle('editorial-mode', initialEditorial);
document.body.classList.toggle('portfoliable-mode', !initialEditorial);

registerAgentTools();

const navigateToPortfoliable = (path) => {
  if (!path) return;
  const prevUrl = window.location.href;
  history.pushState({ fromEditorial: true }, '', path);
  if (window.location.href !== prevUrl) {
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  syncRouteMode();
};

const editorialController = initEditorialHome({
  cases: portfolioCases,
  navigateToPortfoliable,
});

function syncRouteMode() {
  editorialController.setMode(isEditorialHomePath(window.location.pathname));
}

// Intercept pushState / replaceState so Portfoliable's internal "Return" / "Home"
// navigation seamlessly restores the Editorial Home view.
const origPushState = history.pushState.bind(history);
const origReplaceState = history.replaceState.bind(history);

history.pushState = function (...args) {
  origPushState(...args);
  window.queueMicrotask(syncRouteMode);
};

history.replaceState = function (...args) {
  origReplaceState(...args);
  window.queueMicrotask(syncRouteMode);
};

window.addEventListener('popstate', () => {
  window.queueMicrotask(syncRouteMode);
});

customElements.whenDefined('app-shell').then(() => {
  const mountedShell = appContainer.querySelector('app-shell');
  if (mountedShell) {
    mountedShell.portfolioCases = portfolioCases;
  }
  seoFallback?.remove();
  syncRouteMode();
});
