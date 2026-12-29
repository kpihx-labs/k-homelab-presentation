# 🧱 Le Socle Centralisé — Architecture & Tutos Live

> **Époque :** décembre 2025 → avril 2026 · **Mot d'ordre :** *rendre l'instable stable, puis rendre la stabilité reproductible.*
> Ce document raconte l'architecture réelle du Homelab : un seul serveur, un seul Docker-Host, et douze tutos live écrits « Problème ➔ Pourquoi ➔ Solution ». Rien n'a été ajouté après coup : chaque service présent ici a été déployé, cassé, réparé puis documenté sur le terrain.

## 🌊 Le contexte : un serveur sur un terrain hostile

Tout commence avec un vieux laptop AMD à l'écran presque mort, 1 To de SSD, branché derrière **eduroam** à l'École Polytechnique : auth **802.1X**, IP DHCP mouvante, proxy HTTP obligatoire, ports entrants bloqués. Le premier défi n'est pas d'héberger un service, c'est de **rester joignable**.

<div class="kh-timeline">
  <div><strong>1. Survivre au réseau (802.1X)</strong> — <code>wpa_supplicant</code>, whitelist MAC, <code>SECLEVEL=0</code> OpenSSL pour le RADIUS EAP-TTLS/PAP, et NAT <code>vmbr1</code> pour masquer le LXC interne.</div>
  <div><strong>2. Industrialiser (CI/CD)</strong> — PC ➔ GitLab ➔ Homelab, Runner local, miroir GitHub, templates versionnés.</div>
  <div><strong>3. Abstraire le réseau (Tailscale + AdGuard)</strong> — Split DNS <code>*.pve</code> / <code>*.kpihx-labs.com</code>, Subnet Routing sur l'hôte PVE.</div>
  <div><strong>4. Exposer sans ouvrir de port (Cloudflare Tunnel)</strong> — HTTP2 au travers du proxy de l'X, Zero Trust + OAuth Google.</div>
  <div><strong>5. Certifier sans exposer (DNS-01)</strong> — Wildcard Let's Encrypt <code>*.kpihx-labs.com</code>, « Stealth Trusted ».</div>
  <div><strong>6. Stabiliser & orchestrer</strong> — Network Watchdog V3, sauvegardes 3-2-1, Watchtower, n8n privé, Phoenix v3.1.</div>
</div>

```mermaid
flowchart LR
  PC[PC / Android Termux] -->|SSH 2222 + ProxyJump| PVE[Proxmox VE 8 · 802.1X]
  PVE -->|NAT vmbr1 · 10.10.10.10| DH[Docker-Host]
  DH --> TF[Traefik · DNS-01]
  DH --> AD[AdGuard Home · Split DNS]
  DH --> N8[n8n · Vaultwarden · Sentinel]
  PVE -->|Subnet Router| TS[Tailscale Mesh]
  DH -->|cloudflared HTTP2| CF[Cloudflare Zero Trust + OAuth]
  CF --> PUB[service.kpihx-labs.com]
```

## 📚 Les 6 Tutos Fondateurs (trajectoire complète)

| # | Tuto | Couche | Ce qu'il résout |
|---|------|--------|-----------------|
| 1 | [1. Déploiement Proxmox sur Réseau Sécurisé (802.1X Filaire)](tutos_live/1-deploiement-proxmox-8021x.md) | Hyperviseur | `wpa_supplicant`, OpenSSL `SECLEVEL=0`, bridge `vmbr1`, masquerading NAT, SSH port 2222 |
| 2 | [2. Mise sur pied du Docker-Host et Routage Intelligent](tutos_live/2-mise-en-place-homelab.md) | Conteneurs | LXC `10.10.10.10`, `ProxyJump`, `.ssh/config`, Traefik, Portainer |
| 3 | [3. Industrialisation, Sécurité et DevOps](tutos_live/3-industrialisation-devops.md) | DevOps | GitLab Runner local, CI/CD `deploy` + `sync` GitHub, secrets de groupe |
| 4 | [4. Réseau Overlay et DNS Privé (Tailscale & AdGuard)](tutos_live/4-reseau-overlay-tailscale.md) | Réseau | Split DNS, `*.pve`, post-mortem DNS circulaire ➔ Subnet Routing |
| 5 | [5. Exposition Publique et Zero Trust (Cloudflare)](tutos_live/5-exposition-publique-cloudflare.md) | Edge | `cloudflared` HTTP2, Published application routes, Google OAuth |
| 6 | [6. Souveraineté des Secrets et Certification DNS-01](tutos_live/6-souverainete-secrets-certification-dns01.md) | Secrets | Wildcard Let's Encrypt sans exposition, Vaultwarden, templates V2 |

> L'index narratif de la série se trouve dans [tutos_live/README.md](tutos_live/README.md).

## 🤖 n8n — Le cerveau d'orchestration privé

- [Index n8n](tutos_live/n8n/README.md)
- [1-deploiement-n8n-prive.md — Déploiement du Cerveau n8n Privé](tutos_live/n8n/1-deploiement-n8n-prive.md) : double accès privé (`n8n.kpihx-labs.com` principal, `n8n.pve` fallback), PostgreSQL dédié, templates `n8n.env.example` et `n8n.docker-compose.yaml`.

## 🛡️ Sécurité & résilience

| Tuto | Rôle |
|------|------|
| [1-sauvegarde-maintenance-321.md — Stratégie 3-2-1](tutos_live/security/1-sauvegarde-maintenance-321.md) | Copie locale Proxmox + SSD externe + Google Drive, 3h du matin, maintenance samedi 4h, purge Docker 5h ; Phoenix v3.1 `hsh` et restauration déterministe |
| [2-automatisation-watchtower.md — Mises à jour Automatiques](tutos_live/security/2-automatisation-watchtower.md) | Watchtower API v1.44, `watchtower.yaml` |
| [3-bouclier-inactivite-ssh.md — Bouclier d'Inactivité SSH](tutos_live/security/3-bouclier-inactivite-ssh.md) | Auto-logout, clés uniquement, durcissement SSH |

## 🧰 Annexes terrain

| Annexe | Rôle |
|--------|------|
| [1-network-watchdog-v3.md — Network Watchdog V3](tutos_live/annexes/1-network-watchdog-v3.md) | Auto-réparation graduelle (ifdown/ifup → DHCP → WPA → networking), logs `/var/log/network_watchdog.log`, alertes Telegram |
| [2-termux-ssh-toolkit.md — Termux SSH Homelab Toolkit](tutos_live/annexes/2-termux-ssh-toolkit.md) | Scan IP dynamique + hostkey SSH + mise à jour `.ssh/config` sur Android sans root |

## 🧩 Templates immuables

Les 26 configurations versionnées (`traefik.yaml`, `traefik.2.yaml`, `traefik.v3.yml`, `adguard.2.yaml`, `vaultwarden.2.yaml`, `polytask.2.yaml`, `cloudflared.yaml`, `ssh_config`, `homelab_finder.sh`, …) sont l'archive exécutable de ce socle. Règle d'or : **on n'écrase jamais un template, on le versionne** pour préserver le récit.

👉 [Index des templates](tutos_live/templates/README.md) · [Tous les templates sur GitHub](https://github.com/kpihx-labs/k-homelab-presentation/tree/main/tutos_live/templates)

## 🧠 Ce que ce socle a rendu possible

Ce homelab centralisé a prouvé qu'une infrastructure personnelle pouvait être **auto-réparatrice, sécurisée, observable, automatisée et entièrement transparente**, sans dépendre d'une boîte noire ni d'un service opaque. Sa force tient à sa simplicité assumée : un hyperviseur, un LXC Docker-Host, une chaîne DNS/TLS maîtrisée de bout en bout, et une documentation qui raconte les erreurs autant que les réussites.

Voir aussi : [État de l'Art](STATE_OF_THE_ART.md) · [Évolution](EVOLUTION.md) · [Portabilité](PORTABILITY.md) · [Horizon](HORIZON.md).
