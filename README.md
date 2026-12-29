# 🏛️ K-Homelab — L'Odyssée Souveraine

<div class="kh-hero" style="background-image: linear-gradient(135deg, rgba(78,201,176,.16), rgba(56,189,248,.08) 55%, transparent), url('assets/k-homelab-bg.png'); background-size: cover; background-position: center;">
  <p class="kh-eyebrow">KπX Labs · Infrastructure Souveraine · Décembre 2025 → Avril 2026</p>
  <h1>Du vieux laptop sur eduroam au cloud personnel zero-trust</h1>
  <p class="kh-lead">K-Homelab est la « Boîte Noire » vivante de KpihX Labs : un homelab centralisé, jamais acheté clé en main, forgé problème après problème. Une seule exigence, du premier câble jusqu'au dernier certificat — <strong>0 Trust · 100 % Control · 0 Magic · 100 % Transparence</strong>.</p>
  <div class="kh-chips">
    <span class="kh-chip core">🧱 Le Socle Centralisé</span>
    <span class="kh-chip horizon">📖 Tutos Live</span>
    <span class="kh-chip horizon">🔭 Horizon</span>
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
  <div class="kh-card">
    <span class="kh-chip core">Architecture</span>
    <h3>🧱 Le Socle Centralisé</h3>
    <p>Un laptop AMD à l'écran brisé, branché derrière le réseau 802.1X de l'X. Proxmox VE 8, un LXC Docker-Host, Traefik, AdGuard Home, Tailscale, Cloudflare Zero Trust, DNS-01, n8n, sauvegardes 3-2-1, Watchtower, Network Watchdog et Termux.</p>
    <p><strong>Leçons :</strong> rendre l'instable stable, puis rendre la stabilité reproductible et documenter chaque « pourquoi » avant chaque commande.</p>
    <a class="kh-card-link" href="GEN1.md">Explorer l'architecture →</a>
  </div>
  <div class="kh-card">
    <span class="kh-chip core">Tutos</span>
    <h3>📖 Douze tutos live, zéro raccourci</h3>
    <p>De <code>wpa_supplicant</code> au wildcard Let's Encrypt en DNS-01 : chaque étape est écrite « Problème ➔ Pourquoi ➔ Solution », avec ses templates versionnés et ses post-mortems (boucle DNS circulaire, NAT <code>vmbr1</code>, ProxyJump).</p>
    <p><strong>Leçons :</strong> la reproductibilité naît de la transparence, pas de la magie.</p>
    <a class="kh-card-link" href="tutos_live/README.md">Ouvrir l'index des tutos →</a>
  </div>
  <div class="kh-card">
    <span class="kh-chip horizon">Horizon</span>
    <h3>🔭 La suite du voyage</h3>
    <p>Consolider ce cloud personnel zero-trust : supervision plus fine, automatisation de la restauration, documentation vivante et transmission. Une piste distribuée / décentralisée reste à l'état d'embryon de réflexion.</p>
    <p><strong>Direction :</strong> rendre visible ce qui est caché, simple ce qui est complexe, humain ce qui est technique.</p>
    <a class="kh-card-link" href="HORIZON.md">Explorer l'Horizon →</a>
  </div>
</div>

## 🗺️ Carte de la documentation

| Entrée | Ce que vous y trouverez |
|--------|-------------------------|
| [🧱 Le Socle Centralisé](GEN1.md) | L'architecture réelle (déc. 2025 → avr. 2026) et l'index complet des 12 tutos live, groupés par couche (hyperviseur, routage, réseau, exposition, données, sécurité, annexes). |
| [🔭 Horizon — KpihX-Labs](HORIZON.md) | Le cloud personnel zero-trust, les Forces et Visions 0→3 réalignées sur le lab, et les ouvertures à venir. |
| [🔭 Vision : l'ADN](VISION.md) | Le récit fondateur, de l'« île du local » à la « presqu'île du cloud », et la dimension humaine. |
| [🏗️ État de l'Art](STATE_OF_THE_ART.md) | La cartographie technique détaillée du Noyau Centralisé (14 services, split DNS, DNS-01, OAuth). |
| [🕒 Évolution](EVOLUTION.md) | Le journal chronologique, de Proxmox VE 8 à Phoenix v3.1. |
| [🚜 Portabilité](PORTABILITY.md) | Le guide de survie pour déplacer le lab vers un autre réseau. |
| [💡 Ideas](IDEAS.md) | Les ouvertures concrètes et cohérentes alignées sur ce homelab. |
| [📋 Changelog](CHANGELOG.md) | L'historique des versions du site et de la documentation. |

## 🔗 Surfaces live & dépôts

| Surface | URL |
|---------|-----|
| 🌐 **Documentation (ce site)** | **[kpihx-labs.github.io/k-homelab-presentation](https://kpihx-labs.github.io/k-homelab-presentation/)** |
| 🐙 GitHub | [github.com/kpihx-labs/k-homelab-presentation](https://github.com/kpihx-labs/k-homelab-presentation) |
| 🦊 GitLab (source de vérité) | [gitlab.com/kpihx-labs/k-homelab-presentation](https://gitlab.com/kpihx-labs/k-homelab-presentation) |
| 🔬 ScienCurious (site sœur) | [kpihx-labs.github.io/sciencurious](https://kpihx-labs.github.io/sciencurious/) |

> **Règle de transparence :** chaque tutoriel est écrit « Problème ➔ Pourquoi ➔ Solution », avec les templates immuables qui l'accompagnent dans [`tutos_live/templates/`](https://github.com/kpihx-labs/k-homelab-presentation/tree/main/tutos_live/templates). Rien n'est compressé, rien n'est caché.

## 🛠️ Construction du site

Ce site statique est compilé par `site/` (Vite + remark/rehype, architecture modelée sur ScienCurious) : navigation latérale persistante, recherche plein texte `Ctrl K`, thème sombre/clair, fil d'Ariane, sommaire de page, pager précédent/suivant, diagrammes Mermaid et colorisation du code.

```bash
npm --prefix site install   # une fois
make build                  # compile les .md + assets -> dist/
make check                  # audits liens, templates et tutos
make serve                  # aperçu local de dist/
```

## ✍️ Auteur

**KpihX** — École Polytechnique X24 · Applied Math & CS · souveraineté, transparence, ingénierie vivante.
