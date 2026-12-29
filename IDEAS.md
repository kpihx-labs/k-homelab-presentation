# 💡 Ideas : Prochaines Ouvertures du Homelab

Ce document recense les évolutions concrètes et réalistes qui prolongent l'aventure **décembre 2025 → avril 2026** : un homelab centralisé sur Proxmox VE 8 et un unique Docker-Host, déjà stable, sécurisé et documenté. Chaque piste part d'un besoin observé sur le terrain — pas d'une mode.

## 🛡️ Résilience & Continuité
- [ ] **Test de restauration complète (PRA) sur machine neuve :** rejouer `restore_docker_host.sh` / `restore_vault.sh` et la dérivation GPG `hsh` depuis une installation Proxmox vierge, puis chronométrer le temps de reprise.
    - *Pourquoi :* une sauvegarde 3-2-1 n'est fiable qu'une fois restaurée ; le scénario doit être reproductible, pas seulement documenté.
- [ ] **Vérification automatique des sauvegardes :** contrôle d'intégrité des archives locales / SSD externe / Google Drive et alerte Telegram si une copie manque ou expire.
- [ ] **Durcissement du bouclier SSH :** durée d'inactivité, journalisation des tentatives et revue périodique des `authorized_keys` de tous les appareils.

## 📊 Supervision & Exploitation
- [ ] **Alertes Sentinel affinées :** seuils CPU / RAM / disque / charge par service, déduplication des notifications Telegram et historicalisation légère pour repérer les dérives.
- [ ] **Healthchecks applicatifs :** sonde HTTP/TCP des services exposés via Traefik et du tunnel `cloudflared`, avec remontée claire dans Sentinel plutôt qu'une découverte manuelle.
- [ ] **Journal de maintenance centralisé :** regrouper les logs du Network Watchdog, de la maintenance du samedi, de Watchtower et des pipelines CI/CD dans une vue chronologique unique.

## 🤖 Automatisation privée avec n8n
- [ ] **Workflows de vigilance :** résumé quotidien de l'état du lab (sauvegardes, certificats DNS-01, mises à jour Watchtower) envoyé sur Telegram.
- [ ] **Orchestration des tâches récurrentes :** déclenchement contrôlé de la maintenance hebdomadaire et vérification du renouvellement du wildcard Let's Encrypt.
- [ ] **Séparation stricte des accès :** maintenir le double chemin privé `n8n.kpihx-labs.com` / `n8n.pve` et des identifiants dédiés par workflow.

## 🚜 Portabilité & Transmission
- [ ] **Répétition de la migration réseau :** valider la check-list de [PORTABILITY.md](PORTABILITY.md) sur une box standard (DHCP, sans 802.1X ni proxy de l'X) pour garantir que le lab survit à un déménagement.
- [ ] **Showcase vidéo du parcours réel :** capturer les moments charnières (802.1X, Subnet Routing Tailscale, OAuth Cloudflare, DNS-01) en démonstrations narratives courtes.
- [ ] **Schémas d'architecture commentés :** enrichir les diagrammes Mermaid existants d'une vue « flux d'une requête » du client Android jusqu'au conteneur, en passant par Termux, Tailscale et Traefik.
- [ ] **Indexation locale de la documentation :** rendre les 12 tutos et les 26 templates plus faciles à retrouver par recherche plein texte / sémantique locale, sans dépendre d'un service externe opaque.

---

> **À suivre — vers une orchestration distribuée / décentralisée en cours de conception :** une réflexion embryonnaire pour la suite du voyage, sans incidence sur l'architecture centralisée documentée dans ce dépôt. Voir [HORIZON.md](HORIZON.md).
