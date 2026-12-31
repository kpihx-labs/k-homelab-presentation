# 🏛️ K-Homelab : L'Odyssée Souveraine

<div class="kh-hero" data-pi="shape:homelab">
  <p class="kh-eyebrow">KπX Labs · Infrastructure Souveraine · Décembre 2025 → Avril 2026</p>
  <h1>Du vieux laptop sur eduroam au cloud personnel zero-trust</h1>
  <p class="kh-lead">Une seule exigence, du premier câble jusqu'au dernier certificat : <strong>0 Trust · 100 % Control · 0 Magic · 100 % Transparence</strong>.</p>
  <div class="kh-chips">
    <span class="kh-chip core">Le Socle Centralisé</span>
    <span class="kh-chip gen1">Tutos Live</span>
    <span class="kh-chip horizon">Horizon</span>
  </div>
</div>

<div class="kh-stat-row">
  <div class="kh-stat"><b>1</b><span>Docker-Host centralisé</span></div>
  <div class="kh-stat"><b>12</b><span>tutos live documentés</span></div>
  <div class="kh-stat"><b>26</b><span>templates immuables</span></div>
  <div class="kh-stat"><b>100 %</b><span>transparence documentaire</span></div>
</div>

## 🧭 Le fil rouge : un seul serveur, une maîtrise complète

<div class="kh-grid">
  <div class="kh-card" tabindex="0">
    <span class="kh-chip core">Architecture</span>
    <h3>🧱 Le Socle Centralisé</h3>
    <p>Un laptop AMD, Proxmox VE 8 et un unique Docker-Host derrière le réseau 802.1X de l'X.</p>
    <div class="k-reveal">Traefik, AdGuard Home, Tailscale, Cloudflare Zero Trust, DNS-01, n8n, sauvegardes 3-2-1, Watchtower, Network Watchdog et Termux. Rendre l'instable stable, puis rendre la stabilité reproductible et documenter chaque « pourquoi » avant chaque commande.</div>
    <a class="kh-card-link" href="GEN1.md">Explorer l'architecture →</a>
  </div>
  <div class="kh-card" tabindex="0">
    <span class="kh-chip core">Tutos</span>
    <h3>📖 Douze tutos live, zéro raccourci</h3>
    <p>Chaque étape est écrite « Problème ➔ Pourquoi ➔ Solution », avec ses templates versionnés.</p>
    <div class="k-reveal">De <code>wpa_supplicant</code> au wildcard Let's Encrypt en DNS-01 : post-mortems de la boucle DNS circulaire, du NAT <code>vmbr1</code> et du ProxyJump. La reproductibilité naît de la transparence, pas de la magie.</div>
    <a class="kh-card-link" href="tutos_live/README.md">Ouvrir l'index des tutos →</a>
  </div>
  <div class="kh-card" tabindex="0">
    <span class="kh-chip horizon">Horizon</span>
    <h3>🔭 La suite du voyage</h3>
    <p>Consolider ce cloud personnel zero-trust : supervision, restauration, documentation vivante.</p>
    <div class="k-reveal">Rendre visible ce qui est caché, simple ce qui est complexe, humain ce qui est technique. Une piste distribuée reste à l'état d'embryon de réflexion.</div>
    <a class="kh-card-link" href="HORIZON.md">Explorer l'Horizon →</a>
  </div>
</div>

## 🗺️ Carte de la documentation

| Entrée | Ce que vous y trouverez |
|--------|-------------------------|
| [🧱 Le Socle Centralisé](GEN1.md) | L'architecture réelle (déc. 2025 → avr. 2026) et l'index complet des 12 tutos live, groupés par couche (hyperviseur, routage, réseau, exposition, données, sécurité, annexes). |
| [🔭 Horizon : KpihX-Labs](HORIZON.md) | Le cloud personnel zero-trust, les Forces et Visions 0→3 réalignées sur le lab, et les ouvertures à venir. |
| [🔭 Vision : l'ADN](VISION.md) | Le récit fondateur, de l'« île du local » à la « presqu'île du cloud », et la dimension humaine. |
| [🏗️ État de l'Art](STATE_OF_THE_ART.md) | La cartographie technique détaillée du Noyau Centralisé (14 services, split DNS, DNS-01, OAuth). |
| [🕒 Évolution](EVOLUTION.md) | Le journal chronologique, de Proxmox VE 8 à Phoenix v3.1. |
| [🚜 Portabilité](PORTABILITY.md) | Le guide de survie pour déplacer le lab vers un autre réseau. |
| [💡 Ideas](IDEAS.md) | Les ouvertures concrètes et cohérentes alignées sur ce homelab. |
| [📋 Changelog](CHANGELOG.md) | L'historique des versions du site et de la documentation. |

## 🔗 Surfaces live & dépôts

| Surface | URL |
|---------|-----|
| 🌐 **K-Homelab** (principal) | **[homelab.kpihx-labs.com](https://homelab.kpihx-labs.com)** |
| 📘 GitHub Pages | [kpihx-labs.github.io/k-homelab-presentation](https://kpihx-labs.github.io/k-homelab-presentation/) |
| 🐙 GitHub | [github.com/kpihx-labs/k-homelab-presentation](https://github.com/kpihx-labs/k-homelab-presentation) |
| 🦊 GitLab (source de vérité) | [gitlab.com/kpihx-labs/k-homelab-presentation](https://gitlab.com/kpihx-labs/k-homelab-presentation) |
| 🔬 ScienCurious (site sœur) | [science.kpihx-labs.com](https://science.kpihx-labs.com) |

> **Règle de transparence :** chaque tutoriel est écrit « Problème ➔ Pourquoi ➔ Solution », avec les templates immuables qui l'accompagnent dans [`tutos_live/templates/`](https://github.com/kpihx-labs/k-homelab-presentation/tree/main/tutos_live/templates). Rien n'est compressé, rien n'est caché.

<!-- DEV-DOCS:START -->
## 🛠️ Construction du site

Ce site statique est compilé par `site/` (Vite + remark/rehype) : navigation latérale, recherche plein texte `Ctrl K`, bascule de thème iconique, fil d'Ariane, sommaire de page, pager précédent/suivant, diagrammes Mermaid et colorisation du code.

```bash
npm --prefix site install   # une fois
make build                  # compile les .md + assets -> dist/
make check                  # audits liens, templates et tutos
make serve                  # aperçu local de dist/
python3 ~/Labs/KpihX-Labs/k-ui/scripts/check_ui.py site/src/
```

## 🎨 Design system souverain

**`~/Labs/KpihX-Labs/k-ui/` (`@kpihx/k-ui`) est la source de vérité unique** du design system, des tokens, des primitives, des icônes, du moteur `pi-field.js` et de tous les assets (`assets/README.md`).

- Thème par défaut `D1 Obsidienne` (`[data-theme="dark"]`), bascule iconique vers `L1 Brume` (`[data-theme="light"]`).
- Fond atmosphérique `k-ui` et champ `π` discret (`pi-field.js`, `assets/homelab.svg`, `assets/shapes/homelab.svg`, `assets/shapes/pi.svg`).
- Logo vectoriel adaptatif 2 tokens (`assets/homelab.svg`), exports `homelab-{dark,light}.png` et bannière `og-kpihx-labs.png` synchronisés depuis `k-ui`.
- Règles éditoriales : Litote, zéro tiret cadratin, zéro fuite méta, rayons `4px` / `8px`.
<!-- DEV-DOCS:END -->

## ✍️ Auteur

**KpihX** · École Polytechnique X24 · Applied Math & CS · souveraineté, transparence, ingénierie vivante.
