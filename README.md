# 🏛️ K-Homelab — L'Odyssée Souveraine

<div class="kh-hero" style="background-image: linear-gradient(135deg, rgba(78,201,176,.16), rgba(56,189,248,.08) 55%, transparent), url('assets/k-homelab-bg.png'); background-size: cover; background-position: center;">
  <p class="kh-eyebrow">KπX Labs · Infrastructure Souveraine · 2025 → 2026</p>
  <h1>Du vieux laptop sur eduroam au cloud personnel zero-trust</h1>
  <p class="kh-lead">K-Homelab est la « Boîte Noire » vivante de KpihX Labs : une infrastructure qui n'a jamais été achetée clé en main, mais forgée problème après problème. Trois générations, une seule exigence — <strong>0 Trust · 100 % Control · 0 Magic · 100 % Transparence</strong>.</p>
  <div class="kh-chips">
    <span class="kh-chip gen1">🧱 Gen 1 · Le Noyau Fondateur</span>
    <span class="kh-chip gen2">⚡ Gen 2 · La Révolution Souveraine</span>
    <span class="kh-chip horizon">🔭 Horizon · KpihX-Labs</span>
  </div>
</div>

<div class="kh-stat-row">
  <div class="kh-stat"><b>3</b><span>générations d'architecture</span></div>
  <div class="kh-stat"><b>15</b><span>documents & tutos live</span></div>
  <div class="kh-stat"><b>26</b><span>templates immuables</span></div>
  <div class="kh-stat"><b>100 %</b><span>transparence documentaire</span></div>
</div>

## 🧭 Le fil rouge : trois générations, une seule trajectoire

<div class="kh-grid">
  <div class="kh-card">
    <span class="kh-chip gen1">Gen 1</span>
    <h3>🧱 Le Noyau Fondateur</h3>
    <p>Un laptop AMD à l'écran brisé, branché derrière le réseau 802.1X de l'X. Proxmox, Docker-Host, Traefik, Tailscale, AdGuard, Cloudflare Zero Trust, DNS-01, n8n, sauvegardes 3-2-1, Watchdog, Termux.</p>
    <p><strong>Leçons :</strong> rendre l'instable stable, et documenter chaque « pourquoi » avant chaque commande.</p>
    <a class="kh-card-link" href="GEN1.md">Explorer Gen 1 →</a>
  </div>
  <div class="kh-card">
    <span class="kh-chip gen2">Gen 2</span>
    <h3>⚡ La Révolution Souveraine</h3>
    <p>Le monolithe « un seul Docker-Host » cède la place au <strong>meta-placement P2P Fluid</strong> ; le savoir devient un <strong>Sovereign Agent Kernel</strong> (<code>.agents/</code>, OpenCode V2, skills) ; les proxies et outils souverains prennent le relais.</p>
    <p><strong>Leçons :</strong> l'infrastructure devient mobile, reproductible et augmentée par des agents.</p>
    <a class="kh-card-link" href="GEN2.md">Explorer Gen 2 →</a>
  </div>
  <div class="kh-card">
    <span class="kh-chip horizon">Horizon</span>
    <h3>🔭 KpihX-Labs</h3>
    <p>Un cloud personnel zero-trust, une vision ambiante de l'IA au service de l'humain : transmettre, simplifier, outiller — sans jamais sacrifier la transparence.</p>
    <p><strong>Direction :</strong> documentation vivante → PaaS artisanal → Cloud OS → Lab IA.</p>
    <a class="kh-card-link" href="HORIZON.md">Explorer l'Horizon →</a>
  </div>
</div>

## 🗺️ Carte de la documentation

| Entrée | Ce que vous y trouverez |
|--------|-------------------------|
| [🧱 Gen 1 — Le Noyau Fondateur](GEN1.md) | Le socle historique et l'index complet des 15 tutos live, groupés par couche (hyperviseur, routage, réseau, exposition, données, sécurité, annexes). |
| [⚡ Gen 2 — La Révolution Souveraine](GEN2.md) | `.agents/` + OpenCode V2 + skills, Fluid (P2P meta-placement), proxies souverains, `kpihx-bw`, `kk`, `vm-lab`, `opencode-*`. |
| [🔭 Horizon — KpihX-Labs](HORIZON.md) | Le cloud personnel zero-trust, l'ambient AI, les Visions 0→3 et la feuille de route. |
| [🔭 Vision : l'ADN](VISION.md) | Le récit fondateur, de l'« île du local » à la « presqu'île du cloud », et la dimension humaine. |
| [🏗️ État de l'Art](STATE_OF_THE_ART.md) | La cartographie technique détaillée du Noyau Fondateur (14 services, split DNS, DNS-01, OAuth). |
| [🕒 Évolution](EVOLUTION.md) | Le journal chronologique, de Proxmox VE 8 à Phoenix v3.1 et à la Gen 2. |
| [🚜 Portabilité](PORTABILITY.md) | Le guide de survie pour déplacer le lab vers un autre réseau. |
| [💡 Ideas](IDEAS.md) | RAG local, Sentinel V2, Cloud OS, Lab IA souverain. |

## 🔗 Surfaces live & dépôts

| Surface | URL |
|---------|-----|
| 🌐 **Documentation (ce site)** | **[kpihx-labs.github.io/k-homelab-presentation](https://kpihx-labs.github.io/k-homelab-presentation/)** |
| 🐙 GitHub | [github.com/kpihx-labs/k-homelab-presentation](https://github.com/kpihx-labs/k-homelab-presentation) |
| 🦊 GitLab (source de vérité) | [gitlab.com/kpihx-labs/k-homelab-presentation](https://gitlab.com/kpihx-labs/k-homelab-presentation) |
| ⚡ Fluid — meta-placement P2P | [github.com/kpihx-labs/fluid](https://github.com/kpihx-labs/fluid) |
| 🔬 ScienCurious (site sœur) | [kpihx-labs.github.io/sciencurious](https://kpihx-labs.github.io/sciencurious/) |

> **Règle de transparence :** chaque tutoriel est écrit « Problème ➔ Pourquoi ➔ Solution », avec les templates immuables qui l'accompagnent dans [`tutos_live/templates/`](https://github.com/kpihx-labs/k-homelab-presentation/tree/main/tutos_live/templates). Rien n'est compressé, rien n'est caché.

## 🛠️ Construction du site

Ce site statique est compilé par `site/` (Vite + remark/rehype, architecture/modelé sur ScienCurious) : navigation latérale persistante, recherche plein texte `Ctrl K`, thème sombre/clair, fil d'Ariane, sommaire de page, pager précédent/suivant, diagrammes Mermaid et colorisation du code.

```bash
npm --prefix site install   # une fois
make build                  # compile les .md + assets -> dist/
make check                  # audits liens, templates et tutos
make serve                  # aperçu local de dist/
```

## ✍️ Auteur

**KpihX** — École Polytechnique X24 · Applied Math & CS · souveraineté, transparence, ingénierie vivante.
