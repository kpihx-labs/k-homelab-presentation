# ⚡ Gen 2 — La Révolution Souveraine

> **Époque :** 2026 · **Mot d'ordre :** *du serveur qu'on administre à l'écosystème qui se place, se répare et se comprend seul.*
> Gen 2 ne rompt pas avec la [Gen 1](GEN1.md) : elle en résout les deux limites structurelles. D'une part, **un seul Docker-Host** devient un placement pair-à-pair négocié entre carriers. D'autre part, **la documentation lue par un humain** devient un **noyau de connaissance exécutable par des agents**.

## 🔁 Le basculement : pourquoi Gen 1 ne suffisait plus

| Dimension | Gen 1 — Noyau Fondateur | Gen 2 — Révolution Souveraine |
|-----------|-------------------------|-------------------------------|
| **Placement** | Un `docker-host` unique (LXC `10.10.10.10` sur PVE), déploiement manuel / CI | **Fluid** : meta-placement P2P, décision dynamique du carrier, failover, snapshots & backups chiffrés |
| **Topologie** | Monolithe de services sur un hôte | Cluster Linux 2 nœuds (`kpihx-pve-debian` ↔ `kpihx-ubuntu`) + `kpihx-android` comme poste de commandement mobile |
| **Connaissance** | Markdown + `.agents/` local au dépôt, lu par l'humain | **Sovereign Agent Kernel** : `.agents/` comme vrai dépôt noyau, skills, règles, hooks, `AGENTS.md` synchronisés sur chaque infra |
| **Agenticité** | Scripts déclenchés par cron / CI | **OpenCode V2** + `opencode-*` (hooks, collab, tmux, task, worker, web-stream) + `/goal` + skills |
| **Secrets** | Vaultwarden + templates `.env` | **`kpihx-bw`** (`k-bw` CLI + MCP intégré), dérivation de clé zero-persistence, rotation maîtrisée |
| **Poste de travail** | VS Code SSH, scripts ad hoc | **`kk`** (K&K), **`vm-lab`** (KVM/libvirt déclaratif), proxies souverains dédiés |

```mermaid
flowchart TB
  subgraph KERNEL["🧠 Sovereign Agent Kernel"]
    AG[".agents/ (agents.git)"] --> SK["skills / rules / hooks / assets JSONC"]
    SK --> OC["OpenCode V2 + opencode-*"]
    OC -->|"goal · task · collab · tmux"| OPS["Actions auditables"]
  end
  subgraph FLUID["⚡ Fluid — P2P meta-placement"]
    PL["fluid place / where / status"] --> N1["kpihx-pve-debian (primaire)"]
    PL --> N2["kpihx-ubuntu (failover)"]
    N1 -->|"Syncthing · snapshots · leases"| N2
  end
  subgraph TOOLS["🛠️ Proxies & Outils souverains"]
    BW["kpihx-bw / k-bw"]
    KK["kk · K&K"]
    VM["vm-lab · KVM"]
    PX["browser / desk / link / mail / tg / tick / whats / ts / proxy-gateway"]
  end
  OPS --> PL
  OPS --> TOOLS
  BW --> SK
  N1 --> EDGE["Traefik · Cloudflare Access · Tailscale Serve"]
  N2 --> EDGE
```

## 🧠 1. Sovereign Agent Kernel : `.agents/`, OpenCode V2 & skills

Le basculement le plus profond n'est pas dans les conteneurs, il est dans **la manière dont le savoir est attaché aux machines**.

- **`.agents/` est le noyau, pas un dossier de plus.** Le dépôt privé `kpihx-labs/agents` est cloné en `~/Labs/KpihX-Labs/.agents`, avec `~/.agents` comme pivot stable. Il contient les skills (`k-*`, `kpihx-labs`, `k-fluid`, `k-opencode`, `k-clis`…), les règles (`rules/`), les hooks, les assets JSONC (`infras_skills.jsonc`, `services.jsonc`, `links.jsonc`) et les libs partagées.
- **Un `AGENTS.md` par infra, toujours symlinké** vers la source de vérité du kernel : zéro copie divergente, zéro mémoire perdue entre `kpihx-ubuntu`, `kpihx-pve`, `kpihx-pve-debian`, `kpihx-android`.
- **OpenCode V2** est le runtime agentique : `/goal`, `opencode-task`, `opencode-worker` (client HTTP + SSE natif), collisions et délégation pilotées par contrat, avec un contrat d'exécution strict : *FULL READ → FULL INSTALL → PROVE → LINK/REGISTER*.
- **L'écosystème `opencode-*`** remplace les bricolages V1 :
  - `opencode-hooks` (G1–G4 : providers, goal-rounds, guards) ;
  - `opencode-collab` (sessions pairs sur un pied d'égalité, subscriptions, CAS cross-instance) ;
  - `opencode-tmux` (write gate `AUTO`/`FREE`, garde-fous secrets & HITL) ;
  - `opencode-task` & `opencode-worker` (planification 6D, autonomie native) ;
  - `opencode-web-lens`, `opencode-web-voice`, `opencode-web-stream` (voix web FR/EN, `edge-tts`, triage system-one local) ;
  - `opencode-models-discovery`, `opencode-math`, `opencode-go-proxy`.
- **Contrat d'insights :** chaque session non triviale enrichit `references/insights.md` — l'infrastructure apprend de ses propres erreurs.

> **Note de périmètre :** conformément à la règle KπX, ce dépôt **public** ne contient aucun fichier `.agents/`, `AGENTS.md` ou `GEMINI.md` ; il raconte l'architecture du kernel sans en exposer le contenu privé.

## ⚡ 2. Fluid : le meta-placement P2P

**[github.com/kpihx-labs/fluid](https://github.com/kpihx-labs/fluid)** est le projet autonome qui a remplacé le « tout sur un seul Docker-Host » de la [Gen 1](GEN1.md).

Fluid ne se contente pas de lancer `docker compose` : il **décide où** chaque stack doit vivre, **suit les leases**, **déplace** (`fluid place <stack> [--force] [--from <peer>]`), **libère**, **snapshote** et **sauvegarde chiffré**.

```bash
fluid status [overview|peers|leases|all|<stack>]
fluid where   <stack>
fluid place   <stack> [--force] [--from <peer>]
fluid release <stack>
fluid backup  [all|<stack>]
fluid continuous [status|apply]
```

**Ce que Fluid révolutionne :**

- **Topologie 2 nœuds + poste mobile :** `kpihx-pve-debian` (porteur principal) ↔ `kpihx-ubuntu` (failover) ; `kpihx-android` reste strictement *peer: false* — poste de commandement (`.agents` + SSH mesh + `gh` + `fluid`), zéro stack Docker sur batterie.
- **Stacks fondamentales** déclarées dans `assets/stacks.jsonc` : `fluid`, `traefik`, `cloudflared`, `adguard`, `vaultwarden`, `postgres`, `mongo`, `nextcloud`, `n8n`, `ai-gateway`, `find`, `portainer`, `watchtower`. Toujours via `fluid place`, jamais en `docker compose` nu.
- **Isolation & TLS des bases :** `fluid_ensure_postgres_db()` / `fluid_ensure_mongo_db()` créent des rôles dédiés non-superuser sur TLS interne (`ssl=on` / `--tlsMode requireTLS`).
- **AI Gateway (`ai.kpihx-labs.com`)** : routeur OpenAI-compatible `/v1/*`, Studio v4.2, failover ordonné de 6 backends souverains (`colibri`, `k-ais`, `ollaya`, `openvino`, `qmd`, `web`), tokens scopés, audit & télémétrie SSE.
- **Find sovereign recovery** (`find.kpihx-labs.com`) : plan de contrôle unique de flotte, FMD Server, bridge Google Find Hub, SSE temps réel, récupération après veille.
- **UI `fluid-board`** (`https://fluid.kpihx-labs.com`) et **CI d'enregistrement automatique** des stacks externes (`external-stacks.jsonc`).

## 🛠️ 3. Sovereign Proxies & Tools

La Gen 2 remplace aussi les outils génériques par des binaires Maison, interopérables et auditables :

| Outil | Rôle souverain |
|-------|----------------|
| **[kpihx-bw](https://github.com/kpihx-labs/kpihx-bw)** | CLI `k-bw` (v4.0.1) + serveur MCP intégré pour Bitwarden : lecture, rotation, audit de secrets sans exposer de token en clair ; licence BUSL-1.1 (usage personnel non-commercial, conversion AGPL-3.0 en 2030). |
| **[kk](https://github.com/kpihx-labs/kk)** | K&K — salons, réplicas de fichiers, médias natifs et interface souveraine (Rust, CI verte, 485 notices ; livraison suspendue avant rejeu des octets signés). |
| **[vm-lab](https://github.com/kpihx-labs/vm-lab)** | CLI KVM/libvirt déclarative (Typer + Rich) : zéro chemin codé en dur (JSONC), profils OS extensibles, clones CoW instantanés, seed unattended (cloud-init / Kickstart / preseed / Autounattend), suppression trash-safe. |
| **`opencode-*`** | Suite agentique V2 (hooks, collab, tmux, task, worker, models-discovery, web-lens/voice/stream, go-proxy). |
| **Proxies souverains** | `browser-proxy`, `desk-proxy`, `link-proxy`, `mail-proxy`, `proxy-gateway`, `tg-proxy`, `tick-proxy`, `ts-proxy`, `whats-proxy` : un point de contrôle explicite par surface, zéro boîte noire. |

## 🧭 Ce que Gen 2 change dans la méthode

1. **Le carrier n'est plus une machine, c'est une décision.** On ne demande plus « où est installé le service ? » mais `fluid where <stack>`.
2. **Le kernel précède l'infra.** Une nouvelle machine n'est pas configurée à la main : elle reçoit `.agents/`, son `AGENTS.md` symlinké, puis `fluid setup install`.
3. **L'agent est un opérateur contraint.** Droits explicites, hooks de garde, preuves de fonctionnement (`command -v`, `--version`, `is-active`, real run) avant toute déclaration de succès.
4. **La transparence reste absolue.** Même en devenant agentique, chaque choix est documenté dans [`EVOLUTION.md`](EVOLUTION.md) et les projets restent ouverts sous `kpihx-labs`.

## 🔭 Et après ?

Gen 2 pose les fondations de l'[Horizon](HORIZON.md) : un cloud personnel zero-trust où l'IA n'est pas un gadget branché sur un serveur, mais une **vision ambiante** qui rend la complexité lisible, navigable et humaine.

Voir aussi : [Gen 1](GEN1.md) · [Vision](VISION.md) · [Ideas](IDEAS.md) · [Évolution](EVOLUTION.md).
