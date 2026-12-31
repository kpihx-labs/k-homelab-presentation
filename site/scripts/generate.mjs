#!/usr/bin/env node
/**
 * K-Homelab static site generator : inspired by ScienCurious (site/scripts/generate.mjs).
 *
 * Compiles every Markdown source (root narrative docs + tutos_live/**) into static
 * HTML under dist/, using _sidebar.md as the navigation source of truth.
 * All generated URLs are relative to each page's directory, so the exact same
 * dist/ works at https://kpihx-labs.github.io/k-homelab-presentation/, at a
 * domain root, or over a local static server with zero broken links.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import GithubSlugger from 'github-slugger';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(HERE, '..');
const ROOT = path.resolve(SITE, '..');
const DIST = path.join(ROOT, 'dist');

/* k-ui curated icons & adaptive 2-token brand mark (source of truth: k-ui) */
let ICONS = { viewBox: '0 0 24 24', strokeWidth: 1.5, icons: {} };
let BRAND_ICON = '';
const icon = (name, size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="${ICONS.viewBox}" fill="none" stroke="currentColor" stroke-width="${ICONS.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.icons[name] || ''}</svg>`;
const ROOT_DOCS = [
  'README.md',
  'GEN1.md',
  'HORIZON.md',
  'VISION.md',
  'STATE_OF_THE_ART.md',
  'EVOLUTION.md',
  'PORTABILITY.md',
  'IDEAS.md',
  'CHANGELOG.md',
];
const DOMAINS = ['tutos_live'];

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Convert a .md href (sidebar or content) to a root-relative .html path. */
function mdToHtmlRoot(href) {
  if (!href || /^(https?:|mailto:|#)/i.test(href)) return href;
  const [filePart, hash] = href.split('#');
  const suffix = hash ? `#${hash}` : '';
  if (!filePart) return suffix || '#';
  if (!filePart.endsWith('.md')) return href;
  const abs = filePart.startsWith('/');
  const clean = filePart.replace(/^\/+/, '');
  const dir = path.posix.dirname(clean);
  const base = path.posix.basename(clean, '.md');
  const target = base === 'README' ? (dir === '.' ? 'index.html' : `${dir}/index.html`) : `${clean.replace(/\.md$/, '')}.html`;
  return `${abs ? '/' : ''}${target}${suffix}`;
}

/** Prefix a root-relative path so it resolves from any page depth. */
function rel(href, prefix) {
  if (!href || /^(https?:|mailto:|#)/i.test(href)) return href;
  const [filePart, hash] = href.split('#');
  const suffix = hash ? `#${hash}` : '';
  if (!filePart) return suffix || '#';
  return `${prefix}${filePart.replace(/^\/+/, '')}${suffix}`;
}

/* -------------------------------------------------------------------------- */
/* Navigation: parse _sidebar.md                                               */
/* -------------------------------------------------------------------------- */

async function parseSidebar(prefix = '') {
  const text = await fs.readFile(path.join(ROOT, '_sidebar.md'), 'utf8');
  const root = [];
  const stack = [{ indent: -1, children: root }];
  for (const raw of text.split('\n')) {
    const line = raw.trimEnd();
    if (!line.trim() || line.trimStart().startsWith('>')) continue;
    const m = line.match(/^(\s*)-\s+(.+)$/);
    if (!m) continue;
    const indent = m[1].length;
    const body = m[2].trim();
    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) stack.pop();
    const parent = stack[stack.length - 1].children;
    const link = body.match(/^\[(.+?)\]\((.+?)\)$/);
    const group = body.match(/^\*\*(.+?)\*\*$/);
    if (link) {
      const htmlHref = mdToHtmlRoot(link[2]);
      const isExt = /^(https?:|mailto:)/i.test(htmlHref);
      const cleanRoot = isExt ? htmlHref : htmlHref.replace(/^\/+/, '');
      parent.push({ type: 'link', label: link[1], href: isExt ? cleanRoot : rel(`/${cleanRoot}`, prefix), rootHref: cleanRoot });
    } else if (group) {
      const label = group[1];
      if (label === '🏛️ K-Homelab') continue; // site root title
      const node = { type: 'group', label, children: [] };
      parent.push(node);
      stack.push({ indent, children: node.children });
    }
  }
  return root;
}

function flattenLinks(nodes, out = []) {
  for (const n of nodes) {
    if (n.type === 'link') out.push(n);
    else flattenLinks(n.children, out);
  }
  return out;
}

function renderSidebar(nodes) {
  return nodes
    .map((n) => {
      if (n.type === 'link') {
        const ext = /^https?:/.test(n.href);
        return `<a class="nav-link" href="${escapeHtml(n.href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(n.label)}</a>`;
      }
      return `<details class="nav-group" open><summary class="nav-group-title">${escapeHtml(n.label)}</summary><div class="nav-group-body">${renderSidebar(n.children)}</div></details>`;
    })
    .join('\n');
}

/* -------------------------------------------------------------------------- */
/* rehype plugins                                                              */
/* -------------------------------------------------------------------------- */

function headingText(node) {
  if (node.type === 'text') return node.value || '';
  if (node.type !== 'element') return '';
  if (node.tagName === 'annotation' || node.properties?.className?.includes?.('heading-anchor')) return '';
  return (node.children || []).map(headingText).join('');
}

function rehypeAnchors(tocCollector, idsCollector) {
  return (tree) => {
    const slugger = new GithubSlugger();
    idsCollector.clear();
    visit(tree, 'element', (node) => {
      if (node.properties?.id) idsCollector.add(String(node.properties.id));
    });
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || typeof index !== 'number' || !/^h[1-6]$/.test(node.tagName)) return;
      const existing =
        node.properties?.id ||
        (node.children || []).find((c) => c.type === 'element' && c.properties?.id)?.properties?.id;
      let id;
      let shift = 0;
      const label = headingText(node).trim();
      if (existing) {
        id = String(existing);
        node.properties.id = id;
        slugger.slug(id);
      } else {
        id = slugger.slug(label) || 'section';
        node.properties = { ...(node.properties || {}), id };
        const docsify = label.toLowerCase().replace(/\s+/g, '-').replace(/[^\p{L}\p{N}\p{Emoji}\p{Emoji_Component}_-]/gu, '');
        const aliases = new Set([cleanAlias(id), `-${cleanAlias(id)}`, docsify]);
        const aliasesBefore = [];
        for (const alias of aliases) {
          if (alias && alias !== id && !idsCollector.has(alias)) {
            idsCollector.add(alias);
            aliasesBefore.push({ type: 'element', tagName: 'span', properties: { id: alias, className: ['anchor-alias'] }, children: [] });
          }
        }
        parent.children.splice(index, 0, ...aliasesBefore);
        shift = aliasesBefore.length;
      }
      if (!idsCollector.has(id)) idsCollector.add(id);
      if (/^h[2-4]$/.test(node.tagName)) tocCollector.push({ depth: Number(node.tagName[1]), id, label: label.replace(/\u2014/g, '-') });
      node.children = node.children || [];
      node.children.push({
        type: 'element',
        tagName: 'a',
        properties: { href: `#${id}`, className: ['heading-anchor'], ariaLabel: 'Lien vers cette section', title: 'Lien vers cette section' },
        children: [{ type: 'text', value: '#' }],
      });
      return index + shift + 1;
    });
  };
}
const cleanAlias = (s) => s.replace(/^-+/, '');

function rehypeInternalLinks(prefix) {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'a' || !node.properties?.href) return;
      const href = String(node.properties.href);
      if (/^(https?:|mailto:)/i.test(href)) {
        node.properties.target = '_blank';
        node.properties.rel = 'noopener noreferrer';
        node.properties.className = [...(node.properties.className || []), 'external-link'];
        return;
      }
      const converted = mdToHtmlRoot(href);
      const rewritten = converted.startsWith('/') ? rel(converted, prefix) : converted;
      if (rewritten !== href) node.properties.href = rewritten;
    });
    // Images and raw embedded assets must also be prefix-aware.
    visit(tree, 'element', (node) => {
      if (node.properties?.src && typeof node.properties.src === 'string' && node.properties.src.startsWith('/')) {
        node.properties.src = rel(node.properties.src, prefix);
      }
    });
  };
}

function rehypeMermaid() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || typeof index !== 'number' || node.tagName !== 'pre') return;
      const code = (node.children || []).find((c) => c.type === 'element' && c.tagName === 'code');
      if (!code) return;
      const classes = code.properties?.className || [];
      if (!classes.some((c) => /language-mermaid/i.test(String(c)))) return;
      parent.children[index] = {
        type: 'element',
        tagName: 'pre',
        properties: { className: ['mermaid'] },
        children: code.children,
      };
    });
  };
}

function preprocessDisplayMath(md) {
  return md
    .split('\n')
    .map((line) => {
      const m = line.match(/^(\s*)\$\$(.+?)\$\$(.*)$/);
      if (!m) return line;
      const [, indent, body, tail] = m;
      const out = [`${indent}$$`, `${indent}${body}`, `${indent}$$`];
      if (tail.trim()) out.push(`${indent}${tail.trim()}`);
      return out.join('\n');
    })
    .join('\n');
}

const processor = (toc, ids, prefix) =>
  unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath, { singleDollarTextMath: true })
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeInternalLinks, prefix)
    .use(rehypeMermaid)
    .use(rehypeKatex, { throwOnError: false, strict: false, output: 'htmlAndMathml' })
    .use(rehypeAnchors, toc, ids)
    .use(rehypeHighlight, { detect: true, ignoreMissing: true })
    .use(rehypeStringify, { allowDangerousHtml: true });

function extractTitle(markdown, fallback) {
  const m = markdown.match(/^#\s+(.+)$/m);
  if (!m) return fallback;
  return m[1]
    .replace(/\$[^$]*\$/g, '')
    .replace(/[*_`~]/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .trim();
}

function plainText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<annotation[\s\S]*?<\/annotation>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function pageHtml({ title, body, toc, navHtml, breadcrumb, prev, next, prefix }) {
  const tocHtml = toc.length
    ? `<details class="page-toc" open aria-label="On this page"><summary class="toc-title">Sur cette page</summary><ul>${toc
        .map((h) => `<li class="toc-depth-${h.depth}"><a href="#${escapeHtml(h.id)}">${escapeHtml(h.label)}</a></li>`)
        .join('')}</ul></details>`
    : '';
  const pager = [prev, next]
    .filter(Boolean)
    .map((p) => `<a class="pager-card ${p.kind}" href="${escapeHtml(rel(p.href, prefix))}"><span class="pager-label">${p.kind === 'prev' ? '← Précédent' : 'Suivant →'}</span><span class="pager-title">${escapeHtml(p.label)}</span></a>`)
    .join('');
  const socials = [
    ['K-Homelab', 'https://homelab.kpihx-labs.com', 'globe'],
    ['GitHub Pages', 'https://kpihx-labs.github.io/k-homelab-presentation/', 'arrow-up-right'],
    ['GitHub', 'https://github.com/kpihx-labs/k-homelab-presentation', 'github'],
    ['GitLab', 'https://gitlab.com/kpihx-labs/k-homelab-presentation', 'gitlab'],
    ['ScienCurious', 'https://science.kpihx-labs.com', 'globe'],
  ];
  const socialLinks = socials
    .map(([label, href, glyph]) => `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}">${icon(glyph, 16)}</a>`)
    .join('');
  const cleanTitle = title.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\uFE0F\s]+/u, '').trim() || 'K-Homelab';
  return `<!DOCTYPE html>
<html lang="fr" data-theme="dark" data-default-theme="dark" data-base="${escapeHtml(prefix)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(cleanTitle)} - K-Homelab</title>
  <meta name="description" content="K-Homelab : l'odyssée souveraine de KpihX Labs, un homelab centralisé vers un cloud personnel zero-trust.">
  <meta property="og:image" content="${prefix}assets/og-kpihx-labs.png">
  <link rel="icon" type="image/svg+xml" href="${prefix}assets/favicon.svg">
  <link rel="stylesheet" href="${prefix}assets/site.css">
  <script>(function(){var r=document.documentElement,k='pi-ui-theme',m=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;function saved(){try{var s=localStorage.getItem(k);return s==='dark'||s==='light'?s:null;}catch(e){return null;}}function os(){return m&&!m.matches?'light':'dark';}r.setAttribute('data-theme',saved()||os());if(m){var on=function(){if(!saved())r.setAttribute('data-theme',os());};if(m.addEventListener)m.addEventListener('change',on);else if(m.addListener)m.addListener(on);}})();</script>
</head>
<body>
  <canvas id="pi-canvas" class="k-pi-canvas" data-pi-default="logo:homelab" data-pi-cycle="logo:homelab,shape:homelab,shape:pi" aria-hidden="true"></canvas>
  <a class="skip-link" href="#content">Aller au contenu</a>
  <div class="scroll-progress" id="scroll-progress"></div>
  <aside class="sidebar" id="sidebar" aria-label="Navigation du site">
    <div class="sidebar-head">
      <div class="sidebar-brand-row">
        <a class="brand" href="${prefix}index.html" data-pi="shape:homelab"><span class="k-brand-icon">${BRAND_ICON}</span><span>K-Homelab</span></a>
        <button class="k-icon-btn sidebar-close" id="sidebar-close" type="button" aria-label="Fermer la navigation">${icon('close', 17)}</button>
      </div>
      <button class="search-trigger" id="search-trigger" type="button"><span>Explorer la documentation</span><kbd>Ctrl K</kbd></button>
    </div>
    <nav class="sidebar-nav">${navHtml}</nav>
    <div class="sidebar-foot">${socialLinks}</div>
  </aside>
  <div class="sidebar-backdrop" id="sidebar-backdrop" data-open="false"></div>
  <div class="page-shell">
    <header class="k-header">
      <div class="k-header-inner">
        <button class="k-icon-btn menu-btn" id="menu-toggle" type="button" aria-label="Afficher la navigation" aria-expanded="false">${icon('menu', 17)}</button>
        <a class="k-brand kh-header-brand" href="${prefix}index.html" data-pi="shape:homelab"><span class="k-brand-icon">${BRAND_ICON}</span><span>K-Homelab</span></a>
        <div class="breadcrumb">${breadcrumb}</div>
        <div class="k-header-right">
          <nav class="k-nav" aria-label="Accès rapide">
            <a href="${prefix}GEN1.html" title="Le Socle Centralisé">Socle</a>
            <a href="${prefix}tutos_live/index.html" title="Index des tutos live">Tutos</a>
            <a href="${prefix}HORIZON.html" title="Horizon">Horizon</a>
            <button class="k-nav-btn" id="header-search" type="button" title="Rechercher (Ctrl K)">Rechercher</button>
          </nav>
          <button class="k-icon-btn" id="theme-toggle" type="button" aria-label="Changer de thème" title="Changer de thème">
            <span class="k-icon-sun">${icon('sun', 16)}</span>
            <span class="k-icon-moon">${icon('moon', 16)}</span>
          </button>
        </div>
      </div>
    </header>
    <div class="content-grid">
      <main id="content"><article class="prose">${body}</article>${pager ? `<nav class="pager">${pager}</nav>` : ''}<footer class="site-footer k-footer"><span>K-Homelab</span><div class="k-footer-links">${socialLinks}</div></footer></main>
      ${tocHtml}
    </div>
  </div>
  <div class="search-modal" id="search-modal" hidden role="dialog" aria-modal="true" aria-label="Rechercher dans la documentation">
    <div class="search-box">
      <input id="search-input" type="search" placeholder="Rechercher tutos, services, architecture" autocomplete="off" spellcheck="false">
      <button class="k-icon-btn" id="search-close" type="button" aria-label="Fermer">${icon('close', 16)}</button>
    </div>
    <div class="search-results" id="search-results"></div>
  </div>
  <div class="lightbox" id="lightbox" hidden><img id="lightbox-img" alt="Figure agrandie"><button class="k-icon-btn" id="lightbox-close" type="button" aria-label="Fermer">${icon('close', 16)}</button></div>
  <script type="module" src="${prefix}assets/site.js"></script>
</body>
</html>
`;
}

const BREADCRUMB_LABELS = {
  GEN1: 'Socle Centralisé',
  HORIZON: 'Horizon',
  VISION: 'Vision',
  STATE_OF_THE_ART: 'État de l’Art',
  EVOLUTION: 'Évolution',
  PORTABILITY: 'Portabilité',
  IDEAS: 'Ideas',
  CHANGELOG: 'Changelog',
  tutos_live: 'Tutos Live',
  n8n: 'n8n',
  security: 'Sécurité',
  annexes: 'Annexes',
  templates: 'Templates',
};

function breadcrumbFor(outFile, known, prefix) {
  if (outFile === 'index.html') return `<a href="${prefix}index.html">Accueil</a>`;
  const parts = outFile.replace(/\.html$/, '').split('/');
  const crumbs = [`<a href="${prefix}index.html">Accueil</a>`];
  let acc = '';
  for (let i = 0; i < parts.length; i++) {
    acc = acc ? `${acc}/${parts[i]}` : parts[i];
    const key = parts[i];
    const label = (BREADCRUMB_LABELS[key] || key.replace(/-/g, ' ')).replace(/\b\w/g, (c) => c.toUpperCase());
    const isLast = i === parts.length - 1;
    const candidate = acc === 'index' ? 'index.html' : `${acc}.html`;
    crumbs.push(isLast || !known.has(candidate) ? `<span>${escapeHtml(label)}</span>` : `<a href="${prefix}${candidate}">${escapeHtml(label)}</a>`);
  }
  return crumbs.join('<span class="crumb-sep">/</span>');
}

async function copyNonMd(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  let count = 0;
  for (const entry of await fs.readdir(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isSymbolicLink()) {
      console.log(`  [skip symlink] ${path.relative(ROOT, s)}`);
      continue;
    }
    if (entry.isDirectory()) {
      count += await copyNonMd(s, d);
      continue;
    }
    if (entry.name.endsWith('.md')) continue;
    await fs.copyFile(s, d);
    count++;
  }
  return count;
}

async function main() {
  console.log('K-Homelab static site generator');
  ICONS = JSON.parse(await fs.readFile(path.join(SITE, 'src', 'k-ui', 'icons.json'), 'utf8'));
  BRAND_ICON = await fs.readFile(path.join(ROOT, 'assets', 'homelab.svg'), 'utf8');
  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(DIST, { recursive: true });

  const nav0 = await parseSidebar('');
  const rootLinks = flattenLinks(nav0);
  const byUrl = new Map();
  const urlSet = [];
  for (const link of rootLinks) {
    const clean = (link.rootHref || link.href).split('#')[0];
    if (!clean || /^https?:/.test(clean)) continue;
    const url = `/${clean.replace(/^\/+/, '')}`;
    if (!byUrl.has(url)) byUrl.set(url, link.label);
    if (!urlSet.includes(url)) urlSet.push(url);
  }
  const urlList = urlSet;
  const knownPages = new Set(urlList.map((u) => u.replace(/^\/+/, '')));

  // Collect all markdown sources.
  const sources = [];
  for (const doc of ROOT_DOCS) {
    const full = path.join(ROOT, doc);
    if (await fs.stat(full).catch(() => null)) sources.push({ rel: doc, out: doc === 'README.md' ? 'index.html' : doc.replace(/\.md$/, '.html') });
  }
  for (const domain of DOMAINS) {
    const base = path.join(ROOT, domain);
    if (!(await fs.stat(base).catch(() => null))) continue;
    const walk = async (dir) => {
      for (const e of await fs.readdir(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) await walk(full);
        else if (e.name.endsWith('.md') && e.name !== '_sidebar.md') {
          const relPath = path.relative(ROOT, full).split(path.sep).join('/');
          const dirName = path.posix.dirname(relPath);
          const out = e.name === 'README.md'
            ? (dirName === '.' ? 'index.html' : `${dirName}/index.html`)
            : relPath.replace(/\.md$/, '.html');
          sources.push({ rel: relPath, out });
        }
      }
    };
    await walk(base);
  }

  const searchIndex = [];
  let renderWarnings = 0;
  for (const src of sources) {
    const rawMd = await fs.readFile(path.join(ROOT, src.rel), 'utf8');
    // Developer-only sections stay in the source README but never leak into the live page.
    const md = src.rel === 'README.md'
      ? rawMd.replace(/<!-- DEV-DOCS:START -->[\s\S]*?<!-- DEV-DOCS:END -->/g, '')
      : rawMd;
    // k-ui law: zero em-dash anywhere in rendered UI or content.
    const title = extractTitle(md, path.basename(src.rel, '.md').replace(/-/g, ' ')).replace(/\u2014/g, '-');
    const depth = src.out.split('/').length - 1;
    const prefix = depth ? '../'.repeat(depth) : '';
    const navHtml = renderSidebar(await parseSidebar(prefix));
    const toc = [];
    const ids = new Set();
    let body;
    try {
      body = String(await processor(toc, ids, prefix).process(preprocessDisplayMath(md)));
    } catch (err) {
      console.error(`  [render warning] ${src.rel}: ${err.message.split('\n')[0]}`);
      renderWarnings++;
      body = `<pre>${escapeHtml(md)}</pre>`;
    }
    body = body.replace(/\u2014/g, '-');
    const outFile = path.join(DIST, src.out);
    await fs.mkdir(path.dirname(outFile), { recursive: true });
    const url = `/${src.out}`;
    const idx = urlList.indexOf(url);
    const prev = idx > 0 ? { href: urlList[idx - 1], label: byUrl.get(urlList[idx - 1]) || urlList[idx - 1], kind: 'prev' } : null;
    const next = idx >= 0 && idx < urlList.length - 1 ? { href: urlList[idx + 1], label: byUrl.get(urlList[idx + 1]) || urlList[idx + 1], kind: 'next' } : null;
    await fs.writeFile(outFile, pageHtml({
      title, body, toc, navHtml,
      breadcrumb: breadcrumbFor(src.out, knownPages, prefix),
      prev, next, prefix,
    }));
    const text = plainText(body);
    searchIndex.push({ title, url: src.out, text: text.length > 12000 ? text.slice(0, 12000) : text });
  }

  let copied = await copyNonMd(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));
  for (const domain of DOMAINS) {
    const s = path.join(ROOT, domain);
    if (await fs.stat(s).catch(() => null)) copied += await copyNonMd(s, path.join(DIST, domain));
  }

  await fs.writeFile(path.join(DIST, 'search-index.json'), JSON.stringify(searchIndex));
  await fs.writeFile(path.join(DIST, '.nojekyll'), '');

  console.log(`  pages: ${sources.length} (sidebar links: ${urlList.length})`);
  console.log(`  assets copied: ${copied}`);
  console.log(`  search index: ${searchIndex.length} entries`);
  if (renderWarnings) console.log(`  render warnings: ${renderWarnings}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
