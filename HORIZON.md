# 🔭 Horizon — KpihX-Labs

> **Direction :** approfondir et transmettre un cloud personnel zero-trust, né du [Socle Centralisé](GEN1.md).
> L'Horizon n'est pas une promesse de produit : c'est la trajectoire logique d'un homelab réel, construit de décembre 2025 à avril 2026 sur un seul serveur, et qui continue de mûrir sans jamais sacrifier la transparence.

## 🎯 Le cap : récupérer sa souveraineté numérique

KpihX-Labs est la transition de **l'« île du local »** vers la **« presqu'île du cloud »** — sans jamais confier la clé à un tiers opaque. Le principe n'a pas changé depuis le premier laptop sur eduroam :

- **0 Trust · 100 % Control** : identité vérifiée à chaque saut (Tailscale, Cloudflare Access, OAuth Google, clés SSH uniquement), aucun port entrant ouvert par défaut.
- **0 Magic · 100 % Transparence** : chaque « pourquoi » est écrit avant chaque « comment » ; les templates sont versionnés, jamais écrasés.
- **0 Hardcoding · 100 % Portabilité** : les réglages propres à l'X sont isolés et documentés dans [PORTABILITY.md](PORTABILITY.md) pour rebrancher le lab sur n'importe quel réseau.

```mermaid
flowchart LR
  subgraph TRUST["Zero-Trust Personnel"]
    ID["Identité · Bitwarden / clés SSH"] --> MESH["Tailscale Mesh + Split DNS"]
    MESH --> ACCESS["Cloudflare Access · OAuth Google"]
    ACCESS --> GATE["Traefik · DNS-01 · Cloudflare Tunnel"]
  end
  subgraph LAB["Homelab Centralisé"]
    CORE["Proxmox VE 8 · Docker-Host"] --> SVC["AdGuard · n8n · Vaultwarden · Sentinel"]
    CORE --> RES["Sauvegardes 3-2-1 · Watchtower"]
    CORE --> WATCH["Network Watchdog · Bouclier SSH"]
    CORE --> MOBILE["Termux · accès mobile sans root"]
  end
  GATE --> CORE
  MESH --> CORE
```

## 🧭 Les quatre Visions, ancrées dans le réel

Récit complet dans [VISION.md](VISION.md). En résumé :

| Vision | Intention | État |
|--------|-----------|------|
| **Vision 0 — Documentation vivante** | Raconter le processus avant la solution, sans rien cacher | 🟢 Réalisée (ce site, [GEN1.md](GEN1.md), 12 tutos live) |
| **Vision 1 — Déploiement transparent** | Une usine logicielle lisible : GitLab CI/CD, Runner local, templates versionnés | 🟢 En productivité (`deploy` + `sync`, 26 templates) |
| **Vision 2 — Continuité & portabilité** | Résister aux pannes réseau et aux déménagements : Watchdog V3, 3-2-1, Phoenix v3.1 | 🟢 En production ([PORTABILITY.md](PORTABILITY.md)) |
| **Vision 3 — Automatisation utile** | n8n privé, supervision Sentinel, alertes Telegram, mises à jour Watchtower | 🟢 En service, à approfondir ([IDEAS.md](IDEAS.md)) |

## ✨ Une automation au service de l'humain

L'automatisation n'est pas un gadget posé à côté du serveur. C'est le moyen de **rendre la complexité lisible, robuste et transmissible** :

- **Comprendre l'architecture** : un récit unique, des schémas Mermaid et des templates commentés, sans rien laisser dans l'ombre.
- **Observer & réparer** : Network Watchdog V3, Sentinel, bouclier d'inactivité SSH, alertes Telegram et rapports de maintenance hebdomadaire.
- **Protéger** : règle 3-2-1 (local, SSD externe, Google Drive), `hsh`, restauration déterministe et mises à jour contrôlées par Watchtower.
- **Rester souverain** : `*.kpihx-labs.com` certifié en DNS-01, double accès privé `n8n.kpihx-labs.com` / `n8n.pve`, zéro dépendance à une API gate opaque.

> *« Un serveur qui ne cache rien, qui se répare seul et que l'on peut reconstruire à partir de zéro. »* — [VISION.md](VISION.md)

## 🌐 Trois forces qui guident tout

1. **Curiosité (stimuli)** — la force originelle qui a fait quitter l'île du local.
2. **Simplification / transparence** — rendre le complexe navigable sans le rendre opaque.
3. **Humain / partage (équipe & monde)** — transmettre vivant, raconter les erreurs autant que les victoires.

## 🗺️ Prochaines étapes concrètes

Feuille de route détaillée dans [IDEAS.md](IDEAS.md) :

- [ ] Durcir la supervision et les alertes autour de Sentinel, du Watchdog et de l'espace disque ;
- [ ] Documenter et tester la restauration complète (PRA) sur une machine neuve ;
- [ ] Étoffer les scénarios n8n privés pour la maintenance et la veille du lab ;
- [ ] Produire des schémas d'architecture et des démonstrations vidéo du parcours réel ;
- [ ] Éprouver la portabilité du lab sur un réseau domestique classique.

## 🤝 Dimension humaine

KpihX-Labs n'est pas un projet solitaire. Il est pensé comme un espace où d'autres passionnés peuvent rejoindre l'aventure, et où le reste du monde peut apprendre, s'inspirer et revivre le chemin — par les tutos, les récits, les vidéos et l'ouverture progressive des dépôts sous [`kpihx-labs`](https://github.com/kpihx-labs).

---

## 🔭 À suivre — vers une orchestration distribuée / décentralisée en cours de conception

Ce récit s'achève sur l'état réel d'un homelab centralisé. Une piste embryonnaire, *Fluid*, est aujourd'hui en réflexion pour explorer une orchestration distribuée / décentralisée : elle n'est ni déployée ni documentée ici, et n'engage en rien l'architecture décrite plus haut. À suivre, quand le besoin se fera réellement sentir.

**Fil de lecture recommandé :** [Accueil](README.md) → [Socle Centralisé](GEN1.md) → [Horizon](HORIZON.md) → [Vision](VISION.md) → [Évolution](EVOLUTION.md) → [Ideas](IDEAS.md).
