import 'katex/dist/katex.min.css';
import '../k-ui/tokens.css';
import '../k-ui/primitives.css';
import './style.css';
import { initPiField } from '../k-ui/pi-field.js';

const root = document.documentElement;
const BASE = root.dataset.base || '';
const THEME_KEY = 'pi-ui-theme';
const NAV_STATE_KEY = 'k-homelab-nav-state';
const themeToggle = document.getElementById('theme-toggle');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebar-backdrop');
const menuToggle = document.getElementById('menu-toggle');
const sidebarClose = document.getElementById('sidebar-close');
const searchModal = document.getElementById('search-modal');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

/* ------------------------------- π field --------------------------------- */
const piCanvas = document.getElementById('pi-canvas');
if (piCanvas) initPiField({ canvas: piCanvas, shapesBaseUrl: `${BASE}assets/shapes`, logosBaseUrl: `${BASE}assets` });

/* --------------------------------- theme --------------------------------- */
const colorSchemeMq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
function readSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch (_) { return null; }
}
function osTheme() { return colorSchemeMq && !colorSchemeMq.matches ? 'light' : 'dark'; }
function applyTheme(theme, persist = false) {
  // Suspend transitions for one paint so header/sidebar text never flashes
  // dark-on-light or light-on-dark before the reactive --k-* tokens settle.
  root.classList.add('k-theme-switch');
  root.dataset.theme = theme;
  void root.offsetWidth;
  requestAnimationFrame(() => root.classList.remove('k-theme-switch'));
  if (persist) { try { localStorage.setItem(THEME_KEY, theme); } catch (_) {} }
  window.dispatchEvent(new CustomEvent('k-homelab:theme', { detail: { theme } }));
}
applyTheme(readSavedTheme() || osTheme(), false);
if (colorSchemeMq) {
  const onOsChange = () => { if (!readSavedTheme()) applyTheme(osTheme(), false); };
  if (colorSchemeMq.addEventListener) colorSchemeMq.addEventListener('change', onOsChange);
  else if (colorSchemeMq.addListener) colorSchemeMq.addListener(onOsChange);
}
themeToggle?.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

/* ------------------------------ mobile sidebar --------------------------- */
function setSidebar(open) {
  document.body.classList.toggle('sidebar-open', open);
  backdrop?.setAttribute('data-open', open ? 'true' : 'false');
  menuToggle?.setAttribute('aria-expanded', open ? 'true' : 'false');
}
menuToggle?.addEventListener('click', () => setSidebar(!document.body.classList.contains('sidebar-open')));
sidebarClose?.addEventListener('click', () => setSidebar(false));
backdrop?.addEventListener('click', () => setSidebar(false));
sidebar?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setSidebar(false)));

/* ------------------- sidebar collapse state & active nav ------------------ */
let navState = {};
try { navState = JSON.parse(localStorage.getItem(NAV_STATE_KEY) || '{}'); } catch (_) { navState = {}; }
const navGroups = Array.from(document.querySelectorAll('.sidebar-nav .nav-group'));
navGroups.forEach((g, i) => {
  if (!g.dataset.navId) {
    const label = g.querySelector(':scope > summary')?.textContent?.trim() || `group-${i}`;
    g.dataset.navId = label.toLowerCase().replace(/\s+/g, '-');
  }
});
const setGroupOpen = (g, open) => {
  g.dataset.restoring = 'true';
  g.open = open;
  delete g.dataset.restoring;
};
for (const g of navGroups) {
  if (navState[g.dataset.navId] === false) setGroupOpen(g, false);
  else if (navState[g.dataset.navId] === true) setGroupOpen(g, true);
}
for (const g of navGroups) {
  g.addEventListener('toggle', () => {
    if (g.dataset.restoring) return;
    navState[g.dataset.navId] = g.open;
    try { localStorage.setItem(NAV_STATE_KEY, JSON.stringify(navState)); } catch (_) {}
  });
}
const normalizePath = (p) => p.replace(/\/index\.html$/, '/').replace(/\/+/g, '/');
const currentPath = normalizePath(location.pathname);
const navLinks = Array.from(document.querySelectorAll('.sidebar-nav .nav-link'));
for (const a of navLinks) {
  const target = normalizePath(new URL(a.getAttribute('href'), location.href).pathname);
  if (target === currentPath || (currentPath.endsWith('/') && target === currentPath)) {
    a.classList.add('active');
    a.setAttribute('aria-current', 'page');
    let el = a.parentElement;
    while (el && el !== sidebar) {
      if (el.tagName === 'DETAILS' && navState[el.dataset.navId] !== false) setGroupOpen(el, true);
      el = el.parentElement;
    }
  }
}

/* ----------------------------- scroll progress --------------------------- */
const progress = document.getElementById('scroll-progress');
const updateProgress = () => {
  if (!progress) return;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

/* ------------------------------- lightbox -------------------------------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
document.addEventListener('click', (e) => {
  const img = e.target.closest('.prose img');
  if (img && lightbox && lightboxImg) {
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || '';
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
  }
});
const closeLightbox = () => {
  if (lightbox) lightbox.hidden = true;
  document.body.classList.remove('lightbox-open');
};
document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

/* --------------------------- copy code buttons --------------------------- */
for (const pre of document.querySelectorAll('.prose pre:not(.mermaid)')) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-code';
  btn.textContent = 'Copier';
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.querySelector('code')?.innerText || pre.innerText);
      btn.textContent = 'Copie';
      setTimeout(() => (btn.textContent = 'Copier'), 1400);
    } catch (_) {}
  });
  pre.appendChild(btn);
}

/* -------------------------------- search --------------------------------- */
let indexPromise = null;
const loadIndex = () => (indexPromise ||= fetch(`${BASE}search-index.json`).then((r) => r.json()));
let selected = 0;
let currentMatches = [];

function renderResults(query) {
  if (!searchResults) return;
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = '<div class="search-empty">Tapez pour rechercher dans toute la documentation…</div>';
    currentMatches = [];
    return;
  }
  const terms = q.split(/\s+/).filter(Boolean);
  const scored = [];
  for (const item of window.__searchIndex || []) {
    const title = item.title.toLowerCase();
    const text = item.text.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (title.includes(t)) score += 10;
      if (text.includes(t)) score += 1;
    }
    if (score) scored.push({ item, score });
  }
  scored.sort((a, b) => b.score - a.score);
  currentMatches = scored.slice(0, 25).map((s) => s.item);
  selected = 0;
  searchResults.innerHTML = currentMatches.length
    ? currentMatches
        .map((m, i) => {
          const at = m.text.toLowerCase().indexOf(terms[0]);
          const snippet = at >= 0
            ? `${at > 40 ? '…' : ''}${m.text.slice(Math.max(0, at - 40), at + 140)}${at + 140 < m.text.length ? '…' : ''}`
            : m.text.slice(0, 160);
          return `<a class="search-hit${i === 0 ? ' selected' : ''}" href="${BASE}${m.url}"><div class="search-hit-title">${m.title}</div><div class="search-hit-snippet">${snippet.replace(/</g, '&lt;')}</div></a>`;
        })
        .join('')
    : '<div class="search-empty">Aucun résultat.</div>';
}

async function openSearch() {
  if (!searchModal) return;
  searchModal.hidden = false;
  setSidebar(false);
  if (!window.__searchIndex) {
    searchResults.innerHTML = '<div class="search-empty">Chargement de l’index…</div>';
    window.__searchIndex = await loadIndex();
  }
  renderResults(searchInput?.value || '');
  searchInput?.focus();
}
function closeSearch() { if (searchModal) searchModal.hidden = true; }

document.getElementById('search-trigger')?.addEventListener('click', openSearch);
document.getElementById('header-search')?.addEventListener('click', openSearch);
document.getElementById('search-close')?.addEventListener('click', closeSearch);
searchModal?.addEventListener('click', (e) => { if (e.target === searchModal) closeSearch(); });
searchInput?.addEventListener('input', () => renderResults(searchInput.value));
searchModal?.addEventListener('keydown', (e) => {
  const hits = Array.from(searchResults?.querySelectorAll('.search-hit') || []);
  if (e.key === 'ArrowDown' && hits.length) {
    e.preventDefault();
    selected = (selected + 1) % hits.length;
    hits.forEach((h, i) => h.classList.toggle('selected', i === selected));
    hits[selected].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'ArrowUp' && hits.length) {
    e.preventDefault();
    selected = (selected - 1 + hits.length) % hits.length;
    hits.forEach((h, i) => h.classList.toggle('selected', i === selected));
    hits[selected].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter' && currentMatches[selected]) {
    location.href = `${BASE}${currentMatches[selected].url}`;
  }
});
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') { closeSearch(); closeLightbox(); setSidebar(false); }
});

/* ------------------------------- Mermaid --------------------------------- */
let mermaidPromise = null;
async function renderMermaid() {
  const diagrams = Array.from(document.querySelectorAll('pre.mermaid'));
  if (!diagrams.length) return;
  try {
    mermaidPromise ||= import('mermaid').then(({ default: mermaid }) => mermaid);
    const mermaid = await mermaidPromise;
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      theme: root.dataset.theme === 'dark' ? 'dark' : 'default',
      themeVariables: { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '15px' },
    });
    for (const [i, el] of diagrams.entries()) {
      if (!el.dataset.source) el.dataset.source = el.textContent.trim();
      delete el.dataset.processed;
      const { svg } = await mermaid.render(`kh-mermaid-${i}-${Date.now()}`, el.dataset.source);
      el.innerHTML = svg;
      el.dataset.rendered = 'true';
    }
  } catch (err) {
    console.error('Mermaid render failed:', err);
  }
}
renderMermaid();
window.addEventListener('k-homelab:theme', () => renderMermaid());

/* ------------------------------- TOC focus ------------------------------- */
const tocDetails = document.querySelector('.page-toc');
const desktopToc = window.matchMedia('(min-width: 1200px)');
const syncToc = () => { if (tocDetails) tocDetails.open = desktopToc.matches; };
syncToc();
desktopToc.addEventListener('change', syncToc);

const tocLinks = Array.from(document.querySelectorAll('.page-toc a[href^="#"]'));
if (tocLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(tocLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const headings = Array.from(byId.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const tocObserver = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        tocLinks.forEach((a) => a.classList.remove('active'));
        byId.get(e.target.id)?.classList.add('active');
      }
    },
    { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
  );
  headings.forEach((h) => tocObserver.observe(h));
}
