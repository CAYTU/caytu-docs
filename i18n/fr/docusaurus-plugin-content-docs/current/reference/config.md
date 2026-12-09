---
sidebar_position: 2
title: Fichiers et ports
---

# Fichiers et ports

<p className="lede">Où se trouvent les choses, pour le jour où vous avez besoin d'un terminal.</p>

## Chemins

| Quoi | Infrastructure intelligente | Robotique |
| --- | --- | --- |
| Configuration | `/etc/caytu/iot/config/config.yaml` | `/etc/caytu/robot/config.yaml` |
| Journaux | `/var/log/caytu/iot/` | `/var/log/caytu/robot/` |
| Déploiement | `/opt/caytu/iot/` | `/opt/caytu/robot/` |

## Ports

| Port | Quoi |
| --- | --- |
| 8765 | Le tableau de bord |
| 1883 | Le broker MQTT local |
| 1984 | Le lecteur des caméras et les liens de rediffusion |
| 8554 | Flux des caméras, en RTSP |
| 8555 | Flux des caméras, média WebRTC |

Les passerelles qui écoutent des connexions entrantes ajoutent les leurs, un
port par instance.

## Services d'arrière-plan

Ils s'appellent `caytu-iot-*` ou `caytu-robot-*` :

```bash
systemctl list-timers 'caytu-*'
journalctl -u caytu-iot-config-ui -n 100
```

## Le fichier de configuration

Des réglages uniquement. Aucun mot de passe, jeton ou certificat n'y est jamais
écrit. C'est pourquoi vous pouvez partager sans risque l'export fait depuis le
tableau de bord.

```yaml
local_broker:
  host: mqtt-proxy
  port: 1883
  auth_type: username_password
  topics_prefix: MY-SITE
  client_id: controller

remote_broker:
  host: broker.example.com
  port: 8883
  auth_type: certificate
  use_tls: true

controller:
  thingName: MY-SITE
  streaming: false
```

Vérifiez-le après une modification à la main :

```bash
caytu iot config validate
```

Plus simple encore : utilisez le tableau de bord, qui valide au moment
d'enregistrer.

## Secrets

Les mots de passe, jetons et certificats sont gardés sur l'appareil, à part du
fichier de configuration, et ils sont liés à la machine sur laquelle ils ont
été saisis.

Deux conséquences :

- **Réinstaller le système d'exploitation oblige à ressaisir vos secrets.** Ils
  ne peuvent pas être restaurés depuis une sauvegarde de l'ancien système, et
  ils ne se transportent pas vers une autre machine.
- **Il n'y a pas de relecture.** Vous pouvez remplacer un mot de passe depuis le
  tableau de bord, vous ne pouvez pas le consulter. Si personne ne l'a noté,
  définissez-en un nouveau.
