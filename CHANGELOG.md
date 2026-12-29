# CHANGELOG — K-Homelab Presentation

## [K-Homelab Refonte] - 2026
### Added
- **Récit en trois générations :** `GEN1.md` (Le Noyau Fondateur), `GEN2.md` (La Révolution Souveraine), `HORIZON.md` (KpihX-Labs), avec [README.md](README.md) comme porte d'entrée narrative.
- **Site statique haute fidélité (`site/`) :** Vite + remark/rehype, `_sidebar.md` comme source de navigation, recherche plein texte `Ctrl K`, thème sombre/clair, fil d'Ariane, sommaire de page, pager, Mermaid, liens relatifs multi-niveaux, `.nojekyll`.
- **Archives Gen 2 documentées :** Sovereign Agent Kernel (`.agents/` + OpenCode V2 + skills), Fluid P2P meta-placement, `kpihx-bw`, `kk`, `vm-lab`, proxies souverains, `opencode-*`.

### Changed
- **Rename complet :** `kpihx-labs/presentation` ➔ `kpihx-labs/k-homelab-presentation` (local, GitLab ID 79774010, GitHub), remotes SSH propres, pages `https://kpihx-labs.github.io/k-homelab-presentation/`.
- **Tous les liens internes** convertis en liens Markdown relatifs (source lisible sur GitHub/GitLab, compiled en `.html` relatif dans `dist/`).
- **Tutos conservés à 100 %** : `tutos_live/1..6`, `n8n/`, `security/`, `annexes/`, `templates/` sans perte d'information.

### Removed
- **Obsolètes :** `rome-masters-2026.md`, `.agents/`, `AGENTS.md`, `GEMINI.md`, `LICENSE` (dépôt de documentation : pas de licence logicielle KπX).

## [Phoenix v3.1] - 2026-04-06

### Added
- **Phoenix v3.1 entry**: Documented the modular architecture stabilization in `EVOLUTION.md`.
- **AGENTS.md symlink**: Root pointer to `.agents/AGENTS.md` for AI context alignment.
- **Dual Link Mandate**: New documentation standard requiring both Local Paths and GitLab links for all script references.

### Changed
- **Tutorial Overhaul**: `security/1-sauvegarde-maintenance-321.md` and `annexes/1-network-watchdog-v3.md` updated to Phoenix v3.1 paths.
- **Agent context**: Updated `.agents/AGENTS.md` with the new infrastructure status and mandates.
