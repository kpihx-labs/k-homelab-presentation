#!/bin/bash
# scripts/check_links.sh
# Full link audit: source Markdown links, GitHub blob/tree refs, _sidebar.md,
# and every href/src in the built dist/ site + search-index.json URLs.
cd "$(dirname "$0")/.." || exit 1

python3 - <<'PY'
import json, os, pathlib, re, sys

root = pathlib.Path('.')
dist = root / 'dist'
md_files = sorted(p for p in root.rglob('*.md') if '.git' not in p.parts and 'node_modules' not in p.parts)
broken = []
checked = 0

def check(exists, label, origin):
    global checked
    checked += 1
    if not exists:
        broken.append(f'{origin}: {label}')

md_link = re.compile(r'\[[^\]]*\]\(([^)\s\]]+)(?:\s+"[^"]*")?\)')
gh_ref = re.compile(r'https://github\.com/kpihx-labs/k-homelab-presentation/(?:blob|tree)/main/([^)\s#\]]+)')
pages_hash = re.compile(r'https://kpihx-labs\.github\.io/k-homelab-presentation/#/([^)\s\]]+)')

def source_exists(rel):
    target = root / rel.lstrip('/')
    # Symlinks are archived local-path references; their targets live outside this public repo.
    return target.exists() or target.is_symlink()

for p in md_files:
    text = p.read_text(encoding='utf-8')
    for m in md_link.finditer(text):
        href = m.group(1)
        if re.match(r'^(https?:|mailto:|#)', href):
            continue
        target = href.split('#')[0]
        if not target:
            continue
        resolved = (root / target.lstrip('/')) if target.startswith('/') else (p.parent / target)
        check(resolved.exists() or resolved.is_symlink(), target, str(p))
    for m in gh_ref.finditer(text):
        check(source_exists(m.group(1)), m.group(1), str(p))
    for m in pages_hash.finditer(text):
        check(source_exists(m.group(1).split('#')[0]), m.group(1), str(p))

# Built site checks
required = [dist / '.nojekyll', dist / 'index.html', dist / 'assets/site.css', dist / 'assets/site.js', dist / 'search-index.json']
for f in required:
    check(f.exists(), str(f), 'dist/required')

html_files = sorted(dist.rglob('*.html')) if dist.is_dir() else []
attr = re.compile(r'\b(?:href|src)="([^"]+)"')
for p in html_files:
    text = p.read_text(encoding='utf-8')
    for m in attr.finditer(text):
        url = m.group(1)
        if re.match(r'^(https?:|mailto:|data:|#)', url):
            continue
        target = url.split('#')[0]
        if not target:
            continue
        check((p.parent / target).exists(), target, str(p))

idx = dist / 'search-index.json'
if idx.is_file():
    for entry in json.loads(idx.read_text(encoding='utf-8')):
        check((dist / entry['url']).is_file(), f"search-index:{entry['url']}", 'search-index.json')

print(f'🔍 Audited {len(md_files)} Markdown sources, {len(html_files)} built HTML pages, {checked} links.')
if broken:
    print(f'🚨 FAILURE: {len(broken)} broken links:')
    for b in broken[:60]:
        print('  ❌', b)
    sys.exit(1)
print('🎉 SUCCESS: zero broken links across source Markdown, GitHub refs, sidebar and built dist/ site.')
PY
