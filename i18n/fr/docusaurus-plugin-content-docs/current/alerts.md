---
sidebar_position: 14
title: Automatiser et alerter
---

# Automatiser et alerter

<p className="lede">Faites agir l'appareil de lui-même, et faites-vous prévenir quand quelque chose compte.</p>

## Règles

**Contrôle automatique** contient des règles de cette forme : quand ces
capteurs disent ceci, fais cela, pendant tant de temps.

| Champ | Ce qu'il signifie |
| --- | --- |
| Capteurs | Une mesure et une valeur, comme `occupancy` et `false` |
| Logique de déclenchement | Tous les capteurs doivent être d'accord, ou un seul suffit |
| Appareils cibles | Ce que la règle commute |
| Délai d'attente | Combien de temps l'action tient |
| Commande d'arrêt | Ce qu'il faut envoyer quand elle relâche |

Une règle d'éclairage est souvent la première : personne dans la pièce depuis
dix minutes, lumières éteintes.

## Événements

**Suivi des événements** transforme une mesure en un événement nommé, sur
lequel un système en aval peut agir.

| Champ | Exemple |
| --- | --- |
| Caractéristique | `occupancy` |
| Valeur de déclenchement | `false` |
| Gravité | `info`, `warning` ou `critical` |
| Catégorie | `presence` |
| Description | `{device} in {location} is now empty` |

La description est complétée à partir de l'appareil qui l'a déclenchée. Une
seule règle couvre donc tout un bâtiment.

:::tip[Gardez critical pour ce qui demande quelqu'un ce soir]
Un suivi où tout est critique est un suivi que personne ne lit.
:::

## Planifications

**Planifications et tâches** fixe quand s'exécute le travail récurrent : le
contrôle de santé, le nettoyage, les vérifications de mise à jour, et toute
tâche qui publie un ensemble fixe de valeurs à intervalle régulier.

Chacune a une cadence, un délai après le démarrage, et un étalement aléatoire
pour qu'une flotte d'appareils ne se réveille pas à la même seconde. Laissez
l'étalement en place.

## Notifications

Deux canaux, sous **Notifications**.

### E-mail

| Champ | Notes |
| --- | --- |
| Hôte SMTP, Port | 587 pour STARTTLS, 465 pour SSL |
| Chiffrement | Doit correspondre au port |
| Identifiant / login, Adresse d'expédition | |
| Destinataires | Ajoutés un par un |
| Mot de passe SMTP | Stocké, jamais réaffiché |

:::note[Gmail demande un mot de passe d'application]
Le mot de passe normal du compte ne permet pas de s'authentifier. Créez un mot
de passe d'application dans votre compte Google et utilisez celui-là.
:::

### Telegram

| Champ | Notes |
| --- | --- |
| ID de chat | Ajoutés un par un |
| Jeton du bot | Stocké, jamais réaffiché |

Créez le bot avec `@BotFather`, qui vous donne le jeton. Pour trouver votre
identifiant de chat, écrivez à `@userinfobot`. Pour un groupe, ajoutez-y le bot
et utilisez l'identifiant du groupe.

## Tester

```bash
caytu iot health check
caytu iot health logs
```

Les journaux montrent ce qui a été envoyé et ce que le serveur a répondu. Un
mauvais mot de passe ou un mauvais identifiant de chat y apparaît donc, au lieu
d'échouer en silence.
