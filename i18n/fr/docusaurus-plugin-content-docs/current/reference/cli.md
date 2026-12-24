---
sidebar_position: 1
title: Référence des commandes
---

# Référence des commandes

<p className="lede">Les commandes dont vous avez vraiment besoin. La plupart demandent les droits root.</p>

```text
caytu auth        device identity
caytu iot         smart infrastructure devices
caytu robot       robots
caytu license     licensing
caytu selfupdate  the Caytu software itself
```

La plupart des tableaux ci-dessous concernent `caytu iot`. La liste des robots est plus courte, dans [Robots](#robots).

## Mise en place

| Commande | Ce qu'elle fait |
| --- | --- |
| `caytu iot setup` | Services d'arrière-plan, minuteurs et tableau de bord |
| `caytu iot install` | Docker |
| `caytu iot onboard` | Enrôler, installer, déployer, en une seule fois |
| `caytu iot bootstrap` | Récupère ce que cet appareil doit faire tourner, et le lance |
| `caytu auth whoami` | Cet appareil est-il enrôlé, et sous quelle identité |
| `caytu auth logout` | Oublie les identifiants de cet appareil |

## Au quotidien

| Commande | Ce qu'elle fait |
| --- | --- |
| `caytu iot status` | Les tâches planifiées, et leur dernière exécution. Pour les services eux-mêmes, voir le [Dépannage](troubleshooting). |
| `caytu iot logs` | Journaux des tâches planifiées |
| `caytu iot restart` | Redémarre les minuteurs |
| `caytu iot config ui` | Sert le tableau de bord, s'il ne l'est pas déjà |
| `caytu iot config show` | Affiche la configuration effective |
| `caytu iot config validate` | Vérifie que la configuration est valide |
| `caytu iot health check` | Lance un contrôle de santé maintenant |
| `caytu iot cleanup run --dry-run` | Montre ce que le nettoyage supprimerait |
| `caytu iot job list` / `job run <name>` | Tâches planifiées |

## Licence

| Commande | Ce qu'elle fait |
| --- | --- |
| `caytu license org-key ct_live_…` | Enregistre la clé de votre organisation |
| `caytu license install ./device.lic` | Installe et active une licence |
| `caytu license status` | La licence est-elle valide, et jusqu'à quand |

## Mises à jour

| Commande | Ce qu'elle fait |
| --- | --- |
| `caytu iot check-updates` | Y a-t-il une version plus récente. Ne change rien. |
| `caytu iot check-updates --install` | L'applique. Ajoutez `--service <name>` pour un seul service. |
| `caytu iot sync` | Ce que lance la mise à jour automatique. Ne fait que vérifier tant que les mises à jour automatiques sont désactivées. |
| `caytu selfupdate check` / `run` / `rollback` | Le logiciel Caytu lui-même |

## Passerelles

| Commande | Ce qu'elle fait |
| --- | --- |
| `caytu iot bridges list` | Ce qui est configuré |
| `caytu iot bridges up` / `down` | Démarre ou arrête des instances |
| `caytu iot bridges remove <type> <name>` | En supprime une |

## Options utiles

| Option | Ce qu'elle fait |
| --- | --- |
| `--config <path>` | Utilise un autre fichier de configuration |
| `--dry-run` | Avec `bootstrap` et `cleanup run`, montre sans rien faire |
| `--force` | Avec `sync`, s'exécute même si les mises à jour automatiques sont désactivées |

## Robots

| Commande | Ce qu'elle fait |
| --- | --- |
| `caytu robot setup` | Services d'arrière-plan et tableau de bord |
| `caytu robot install` | Docker et ROS 2 |
| `caytu robot onboard` | Enrôler, installer, déployer, en une seule fois |
| `caytu robot bootstrap` | Récupère ce que ce robot doit faire tourner, et le lance |
| `caytu robot check-updates` | Y a-t-il une version plus récente. Ajoutez `--install` pour l'appliquer. |
| `caytu robot sync` | Ce que lance la mise à jour automatique |
| `caytu robot config show` / `validate` / `ui` | Affiche la configuration, la vérifie, sert le tableau de bord |

`caytu auth`, `caytu license` et `caytu selfupdate` marchent de la même façon sur
les deux. Il n'y a ni `status`, ni `logs`, ni `restart`, ni `uninstall` pour les
robots.

## Tout supprimer

Sur un appareil IoT :

```bash
caytu iot uninstall
```
