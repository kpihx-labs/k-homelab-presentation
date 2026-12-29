# 🔭 Horizon — KpihX-Labs

> **Direction :** cloud personnel zero-trust & vision ambiante de l'IA.
> L'Horizon n'est pas une promesse de produit : c'est la trajectoire logique de [Gen 1](GEN1.md) (maîtriser l'infrastructure) et de [Gen 2](GEN2.md) (rendre l'infrastructure mobile et agentique).

## 🎯 Le cap : récupérer sa souveraineté numérique

KpihX-Labs est la transition de **l'« île du local »** vers la **« presqu'île du cloud »** — sans jamais confier la clé à un tiers opaque. Le principe n'a pas changé depuis le premier laptop sur eduroam :

- **0 Trust · 100 % Control** : identité vérifiée à chaque saut (Tailscale, Cloudflare Access, OAuth, tokens scopés), aucun port ouvert par défaut.
- **0 Magic · 100 % Transparence** : chaque « pourquoi » est écrit avant chaque « comment » ; les templates sont versionnés, jamais écrasés.
- **0 Hardcoding · 100 % Flexibilité** : [`Fluid`](https://github.com/kpihx-labs/fluid) place les stacks, `~/.config/*.jsonc` porte la configuration, `.agents/` porte le savoir.

```mermaid
flowchart LR
  subgraph TRUST["Zero-Trust Personnel"]
    ID["Identité · Bitwarden / kpihx-bw"] --> MESH["Tailscale Mesh + Split DNS"]
    MESH --> ACCESS["Cloudflare Access · OAuth"]
    ACCESS --> GATE["Traefik + AI Gateway"]
  end
  subgraph AMBIENT["Vision Ambiante de l'IA"]
    KERNEL[".agents/ · skills · OpenCode V2"] --> CTX["Contexte vivant · QMD / RAG local"]
    CTX --> MODELS["Backends souverains · OpenVINO / Colibri / Ollaya / k-ais"]
    MODELS --> HUMAN["Assistant proactif · Telegram / Web / Voix"]
  end
  GATE --> AMBIENT
  HUMAN -->|"propose → feu vert → exécute → documente"| TRUST
```

## 🧭 Les quatre Visions

Récit complet dans [VISION.md](VISION.md). En résumé :

| Vision | Intention | État |
|--------|-----------|------|
| **Vision 0 — Documentation vivante** | Raconter le processus avant la solution, sans rien cacher | 🟢 Réalisée (ce site, [Gen 1](GEN1.md), [Gen 2](GEN2.md)) |
| **Vision 1 — Déploiement transparent** | Offrir un PaaS artisanal où la complexité est encapsulée, pas masquée | 🟢 En productivité (`fluid place`, CI, templates) |
| **Vision 2 — Cloud OS** | Un espace de travail unifié : drive, codespace, cloudspace | 🟡 En construction (Nextcloud durci, Fluid carriers) |
| **Vision 3 — Lab IA** | Expérimentation multi-modèles auto-hébergée, transparente, contrôlée | 🟢 AI Gateway + Studio v4.2 + QMD + backends souverains |

## ✨ L'IA comme vision ambiante, pas comme gadget

L'IA n'est pas un chat de plus posé à côté du serveur. C'est le moyen de **rendre la complexité lisible, navigable et humaine** :

- **Comprendre l'architecture** : le kernel (`.agents/` + skills + QMD/RAG local) porte le contexte, sans faire relire toute la documentation à chaque session.
- **Observer & diagnostiquer** : Sentinel, Watchdog, logs, alertes Telegram, télémétrie SSE de l'AI Gateway.
- **Proposer avant d'agir** : un copilote proactif qui suggère une réparation, attend le feu vert humain, exécute proprement puis documente.
- **Rester souverain** : backends locaux (OpenVINO sur iGPU Intel Arc, Colibri, Ollaya, k-ais), tokens scopés, audit complet, zéro dépendance à un API gate opaque.

> *« Un assistant qui ne remplace pas l'humain, mais qui augmente l'humain. »* — [VISION.md](VISION.md)

## 🌐 Trois forces qui guident tout

1. **Curiosité (stimuli)** — la force originelle qui a fait quitter l'île du local.
2. **Simplification / transparence (IA)** — rendre le complexe navigateable sans le rendre opaque.
3. **Humain / partage (équipe & monde)** — transmettre vivant, raconter les erreurs autant que les victoires.

## 🗺️ Prochaines étapes concrètes

Feuille de route détaillée dans [IDEAS.md](IDEAS.md) :

- [ ] RAG local sur l'ensemble de la documentation Markdown (indexation QMD / retrieval augmenté) ;
- [ ] Sentinel V2 : du tableau de bord à l'alerte agentique ;
- [ ] Copilote proactif fusionnant Sentinel + le kernel agentique ;
- [ ] Lab IA souverain multi-modèles (interface type Google AI Studio, auto-hébergée) ;
- [ ] Cloud OS complet (Codespace / Drive / Cloudspace) ;
- [ ] Showcase vidéo & schémas d'architecture dynamiques.

## 🤝 Dimension humaine

KpihX-Labs n'est pas un projet solitaire. Il est pensé comme un espace où d'autres passionnés peuvent rejoindre l'aventure, et où le reste du monde peut apprendre, s'inspirer et revivre le chemin — par les tutos, les récits, les vidéos et l'ouverture progressive des dépôts sous [`kpihx-labs`](https://github.com/kpihx-labs).

---

**Fil de lecture recommandé :** [Accueil](README.md) → [Gen 1](GEN1.md) → [Gen 2](GEN2.md) → [Horizon](HORIZON.md) → [Vision](VISION.md) → [Évolution](EVOLUTION.md).
