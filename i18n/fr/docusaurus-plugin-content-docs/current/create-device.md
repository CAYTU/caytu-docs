---
sidebar_position: 3
title: Créer l'appareil
---

# Créer l'appareil

<p className="lede">Tout commence sur la plateforme. Un appareil doit y exister avant de pouvoir être enrôlé ou recevoir une licence.</p>

## L'ajouter

Connectez-vous sur [caytu.link](https://caytu.link) et créez l'appareil. Vous lui donnez :

- un **nom**, celui par lequel vous le reconnaîtrez ;
- une **gamme de produit**, infrastructure intelligente ou robotique. Elle
  décide de ce que l'appareil fait tourner, donc choisissez la bonne. Ce n'est
  pas quelque chose que l'on change plus tard en modifiant un fichier.

La plateforme attribue l'identifiant de l'appareil. Notez-le.

## Copier le lien d'enrôlement

```bash
curl -fsSL "https://caytu.link/api/robots/enroll/est_XXXXXXXXXXXX" | bash
```

Trois choses à savoir à son sujet :

- **Usage unique.** Une fois qu'un appareil l'a utilisé, il est consommé.
- **Durée courte.** Un lien laissé une semaine dans un ticket aura expiré. Générez-en un nouveau.
- **Secret.** Toute personne qui le lance peut ajouter un appareil à votre organisation.

Vous voulez le lire avant de le lancer ? Téléchargez-le sans le pipe :

```bash
curl -fsSL "https://caytu.link/api/robots/enroll/est_XXXX" > enroll.sh
less enroll.sh
sudo bash enroll.sh
```

## Réunir les deux autres éléments

**Un jeton de licence** pour cet appareil, émis par Caytu. Il ressemble à
`caytu-lic.v1.…`.

**La clé de votre organisation**, créée dans les paramètres de votre
organisation sur la plateforme. Elle ressemble à `ct_live_…`. Une seule clé
couvre tous vos appareils, et vous pouvez la révoquer là-bas à tout moment.

:::note[Pourquoi les deux]
La licence dit ce que cet appareil a le droit de faire tourner. La clé
d'organisation est le moyen pour l'appareil de prouver que la licence est bien
la vôtre au moment de l'activation. [En savoir plus sur les licences](license).
:::

## Prêt

| Élément | Ressemble à |
| --- | --- |
| Identifiant de l'appareil | attribué par la plateforme |
| Lien d'enrôlement | `https://caytu.link/api/robots/enroll/est_…` |
| Jeton de licence | `caytu-lic.v1.…` |
| Clé d'organisation | `ct_live_…` |

Ensuite : [enrôler l'appareil](enroll).
