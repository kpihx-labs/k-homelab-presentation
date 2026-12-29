# Assets

Tous les assets de ce dossier sont synchronisés depuis **`~/Labs/KpihX-Labs/k-ui/`** (`@kpihx/k-ui`), **source de vérité unique** du design system souverain KpihX. Ne pas les modifier ici : toute évolution se fait dans `k-ui`, puis est recopiée dans ce dépôt.

| Fichier | Source k-ui | Rôle |
|---------|-------------|------|
| `homelab.svg` | `logos/homelab.svg` | Logo vectoriel adaptatif 2 tokens (`--logo-ink`, `--logo-accent`), utilisé en ligne dans l'en-tête et la barre latérale |
| `favicon.svg` | `logos/homelab.svg` | Icône d'onglet (monogramme serveur + accent chirurgical) |
| `homelab-dark.png` | `exports/logos/homelab-dark.png` | Export raster 512 px pour `D1 Obsidienne` |
| `homelab-light.png` | `exports/logos/homelab-light.png` | Export raster 512 px pour `L1 Brume` |
| `og-kpihx-labs.png` | `exports/banners/og-kpihx-labs.png` | Bannière OpenGraph 1280 x 640 |
| `shapes/pi.svg` | `pi/shapes/pi.svg` | Silhouette vectorielle `π` pour le moteur `pi-field.ts` |
| `shapes/bulb.svg` | `pi/shapes/bulb.svg` | Silhouette KpihX-Labs pour le moteur `pi-field.ts` |
| `shapes/homelab.svg` | Dérivé de `logos/homelab.svg` | Silhouette pleine du serveur 3 niveaux pour le moteur `pi-field.ts` |

Les anciens assets (`k-homelab-bg.png`, `k-homelab-logo.png`, `k-homelab-banner.jpg`) ont été archivés dans `/var/tmp/kpihx-old-assets-bak/homelab/`. Le fond atmosphérique est désormais porté par les tokens `k-ui` (`D1 Obsidienne` par défaut, bascule iconique vers `L1 Brume`) et le canvas `π` discret.
