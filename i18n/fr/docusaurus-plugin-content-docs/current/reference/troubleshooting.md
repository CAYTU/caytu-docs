---
sidebar_position: 3
title: Dépannage
---

# Dépannage

<p className="lede">Ce qui tombe vraiment en panne, et ce qu'il faut vérifier en premier.</p>

## Tout semble normal mais aucune donnée n'arrive

C'est le problème le plus courant sur un nouveau site, et le plus difficile à
repérer, car rien ne signale d'erreur.

Trois points à vérifier, dans cet ordre :

**1. L'hôte du broker local.** Si votre appareil fait tourner le service proxy,
ce doit être `mqtt-proxy`. Avec toute autre valeur, le proxy continue de bloquer
vos capteurs. [Connecter un broker](../connect).

**2. Le mode diffusion.** Quand il est **désactivé**, une mesure ne sort que si
l'autre extrémité a demandé ce topic. Avec votre propre broker, personne ne
demande rien, donc rien ne sort. Activez-le.

**3. Le préfixe des topics.** S'il a changé, ce qui écoutait l'ancien n'entend
plus rien.

Confirmez par une capture plutôt que par une supposition :

```bash
mosquitto_sub -h 127.0.0.1 -p 1883 -u USER -P PASS -t '#' -v -W 60 \
  | awk '{print $1}' | sort | uniq -c | sort -rn | head
```

Un compte de 1 correspond à un message stocké. Un compte supérieur à 1
correspond à du trafic en direct.

## Un service se dit en marche, mais il ne l'est pas

La liste rapide des conteneurs met sa réponse en cache et peut afficher un
service comme sain longtemps après son arrêt. Demandez directement :

```bash
docker inspect -f '{{.Name}} {{.State.Running}} {{.State.ExitCode}}' $(docker ps -aq)
```

## Les services ne démarrent pas

Vérifiez d'abord la licence. Presque tous les services en ont besoin.

```bash
caytu license status
```

Si vous venez de l'installer, démarrez les services avec `sudo caytu iot
bootstrap`, ou `sudo caytu robot bootstrap`.

Si elle est bonne, lisez les journaux du service en échec depuis la page
**Services**, ou :

```bash
docker ps -a --format '{{.Names}}'
docker logs --tail 100 <name>
```

## Le disque est plein

Le plus souvent, ce sont les journaux d'un service bloqué en redémarrage.

```bash
df -h /
```

Réparez le service qui redémarre, puis baissez son niveau de journalisation.
Sur la page Zigbee, `debug` est le coupable habituel.

## L'enrôlement échoue

| Message | Signifie le plus souvent |
| --- | --- |
| Token invalid or expired | Les liens d'enrôlement sont à usage unique et de courte durée. Demandez-en un nouveau. |
| Device already enrolled | Lancez `caytu auth logout`, puis le nouveau lien. |
| Device is not enrolled | Quelque chose s'est exécuté avant la fin de l'enrôlement. Relancez le lien. |

## L'enrôlement est très lent

Il télécharge les images des conteneurs. Laissez-le tourner en mode détaché et
revenez plus tard :

```bash
sudo setsid nohup bash -c 'curl -fsSL "https://caytu.link/api/robots/enroll/est_XXXX" | bash' \
  > /root/onboard.log 2>&1 < /dev/null &
tail -f /root/onboard.log
```

Rien n'est perdu si vous interrompez le `tail`, et un redémarrage reprend à
partir des couches déjà téléchargées.

## Une caméra ne se lit pas

1. Essayez l'URL du flux depuis l'appareil lui-même : `ffprobe rtsp://…`. Les
   identifiants dans l'URL sont le problème habituel.
2. Vérifiez **État des flux** dans le tableau de bord.
3. Sur la page **Flux**, le nom du canal doit commencer par le nom de l'objet
   (thing name) de l'appareil.

## Le réseau semble peu fiable

Mesurez depuis l'appareil, pas depuis votre ordinateur portable, et testez
d'abord vers la passerelle réseau :

```bash
ping -c 100 <gateway-ip>
ethtool -S eth0 | grep -i err
```

Des pertes vers sa propre passerelle réseau, ou un compteur d'erreurs qui
augmente, désignent un câble ou un port de switch plutôt que la connexion
internet. Remplacez d'abord le câble.

## Obtenir de l'aide

Envoyez à Caytu la sortie de ces commandes, ainsi qu'un export de la
configuration fait avec **Exporter** dans le tableau de bord, qui ne contient
aucun secret :

```bash
caytu --version
caytu auth whoami
caytu license status
docker inspect -f '{{.Name}} {{.State.Running}} {{.State.ExitCode}}' $(docker ps -aq)
```
