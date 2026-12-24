/**
 * Every word on the home page, in each language the site is published in.
 *
 * The page itself (index.tsx) holds the layout and nothing to read. `shot` is a
 * name from src/data/shots.json, so each language shows its own screens.
 */

type Item = { to: string; title: string; body: string; shot?: string; img?: string };
type Product = Item & { links: { to: string; title: string }[] };

export type HomeCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  body: string;
  search: string;
  popular: string;
  popularLinks: { to: string; title: string }[];
  productsTitle: string;
  products: Product[];
  pathTitle: string;
  pathBody: string;
  path: Item[];
  pathCta: string;
  guidesTitle: string;
  guides: Item[];
  helpTitle: string;
  helpBody: string;
  troubleshooting: string;
  contact: string;
};

const en: HomeCopy = {
  metaTitle: "Caytu Docs",
  metaDescription:
    "Picture guides for the Caytu platform, Caytu IoT, Caytu Robots and Caytu Client.",
  title: "What do you want to do?",
  body: "Picture guides for everything Caytu. Follow the numbers.",
  search: "Search the docs",
  popular: "Often opened",
  popularLinks: [
    { to: "/docs/create-device", title: "Create a device" },
    { to: "/docs/license", title: "Activate a license" },
    { to: "/docs/platform/avatars", title: "Launch an avatar" },
    { to: "/docs/reference/troubleshooting", title: "Fix a problem" },
  ],
  productsTitle: "Choose a product",
  products: [
    {
      to: "/docs/platform",
      title: "Caytu platform",
      body: "caytu.link. Your devices, your team, your avatars and your plan.",
      shot: "devices",
      links: [
        { to: "/docs/organization", title: "Set up your organization" },
        { to: "/docs/platform/monitor", title: "See a device live" },
        { to: "/docs/platform/avatars", title: "Launch an avatar" },
        { to: "/docs/organization/billing", title: "Plans and credits" },
      ],
    },
    {
      to: "/docs/create-device",
      title: "Caytu IoT",
      body: "A small computer on your site that reads sensors, cameras and meters.",
      img: "/img/product/iot-farm.webp",
      links: [
        { to: "/docs/create-device", title: "Create and connect a device" },
        { to: "/docs/sensors", title: "Pair Zigbee sensors" },
        { to: "/docs/cameras", title: "Add cameras" },
        { to: "/docs/services", title: "What each service does" },
      ],
    },
    {
      to: "/docs/robots",
      title: "Caytu Robots",
      body: "See and drive a ROS 2 robot from a browser.",
      img: "/img/product/sito-e.webp",
      links: [
        { to: "/docs/robots", title: "Set up a robot" },
        { to: "/docs/robots-drive", title: "Drive it" },
      ],
    },
    {
      to: "/docs/client",
      title: "Caytu Client",
      body: "Your own private platform, with your name, colours and address.",
      shot: "cc-1-login",
      links: [
        { to: "/docs/client/deploy", title: "Deploy it" },
        { to: "/docs/client/first-login", title: "Sign in and add your brand" },
        { to: "/docs/client/manage", title: "Update and look after it" },
      ],
    },
  ],
  pathTitle: "Connect a device in four steps",
  pathBody: "Have the device switched on, with root access and an internet connection.",
  path: [
    { to: "/docs/create-device", title: "Create it", body: "Fill in five short steps on caytu.link.", shot: "device-1-identity" },
    { to: "/docs/enroll", title: "Enrol it", body: "Copy one command and run it on the device.", shot: "device-6-link" },
    { to: "/docs/license", title: "Activate the license", body: "Paste your organization key, then the license.", shot: "license" },
    { to: "/docs/platform/monitor", title: "See it live", body: "Watch its readings from anywhere.", shot: "platform-monitor" },
  ],
  pathCta: "The whole path on one page",
  guidesTitle: "More picture guides",
  guides: [
    { to: "/docs/platform/avatars", title: "Launch an avatar", body: "Pick a face, write its context, talk to it.", shot: "avatar-2-choose" },
    { to: "/docs/organization", title: "Invite your team", body: "Send an invitation and choose a role.", shot: "org-invite" },
    { to: "/docs/organization/api-keys", title: "Create an organization key", body: "You need one to activate a license.", shot: "key-2-create" },
    { to: "/docs/organization/licenses", title: "Ask for a license", body: "One for each device.", shot: "licence-2-request" },
    { to: "/docs/organization/billing", title: "Buy credits", body: "And get a warning before they run out.", shot: "credits" },
    { to: "/docs/client/first-login", title: "Add your brand", body: "Name, colours and logos in Caytu Client.", shot: "cc-4-brand" },
  ],
  helpTitle: "Something is not working?",
  helpBody: "Start with what you see on the screen. Each problem has its fix next to it.",
  troubleshooting: "Open troubleshooting",
  contact: "Write to Caytu",
};

const fr: HomeCopy = {
  metaTitle: "Documentation Caytu",
  metaDescription:
    "Des guides en images pour la plateforme Caytu, Caytu IoT, Caytu Robots et Caytu Client.",
  title: "Que voulez-vous faire ?",
  body: "Des guides en images pour tout Caytu. Suivez les numéros.",
  search: "Chercher dans la documentation",
  popular: "Souvent ouverts",
  popularLinks: [
    { to: "/docs/create-device", title: "Créer un appareil" },
    { to: "/docs/license", title: "Activer une licence" },
    { to: "/docs/platform/avatars", title: "Lancer un avatar" },
    { to: "/docs/reference/troubleshooting", title: "Résoudre un problème" },
  ],
  productsTitle: "Choisissez un produit",
  products: [
    {
      to: "/docs/platform",
      title: "Plateforme Caytu",
      body: "caytu.link. Vos appareils, votre équipe, vos avatars et votre forfait.",
      shot: "devices",
      links: [
        { to: "/docs/organization", title: "Préparer votre organisation" },
        { to: "/docs/platform/monitor", title: "Voir un appareil en direct" },
        { to: "/docs/platform/avatars", title: "Lancer un avatar" },
        { to: "/docs/organization/billing", title: "Forfaits et crédits" },
      ],
    },
    {
      to: "/docs/create-device",
      title: "Caytu IoT",
      body: "Un petit ordinateur sur votre site, qui lit capteurs, caméras et compteurs.",
      img: "/img/product/iot-farm.webp",
      links: [
        { to: "/docs/create-device", title: "Créer et connecter un appareil" },
        { to: "/docs/sensors", title: "Appairer des capteurs Zigbee" },
        { to: "/docs/cameras", title: "Ajouter des caméras" },
        { to: "/docs/services", title: "Le rôle de chaque service" },
      ],
    },
    {
      to: "/docs/robots",
      title: "Caytu Robots",
      body: "Voir et piloter un robot ROS 2 depuis un navigateur.",
      img: "/img/product/sito-e.webp",
      links: [
        { to: "/docs/robots", title: "Installer un robot" },
        { to: "/docs/robots-drive", title: "Le piloter" },
      ],
    },
    {
      to: "/docs/client",
      title: "Caytu Client",
      body: "Votre propre plateforme privée, à votre nom, à vos couleurs, à votre adresse.",
      shot: "cc-1-login",
      links: [
        { to: "/docs/client/deploy", title: "La déployer" },
        { to: "/docs/client/first-login", title: "Se connecter et ajouter votre marque" },
        { to: "/docs/client/manage", title: "La mettre à jour et l'entretenir" },
      ],
    },
  ],
  pathTitle: "Connecter un appareil en quatre étapes",
  pathBody: "Prévoyez l'appareil allumé, un accès root et une connexion internet.",
  path: [
    { to: "/docs/create-device", title: "Le créer", body: "Cinq courtes étapes sur caytu.link.", shot: "device-1-identity" },
    { to: "/docs/enroll", title: "L'enrôler", body: "Copiez une commande et lancez-la sur l'appareil.", shot: "device-6-link" },
    { to: "/docs/license", title: "Activer la licence", body: "Collez la clé de votre organisation, puis la licence.", shot: "license" },
    { to: "/docs/platform/monitor", title: "Le voir en direct", body: "Suivez ses mesures où que vous soyez.", shot: "platform-monitor" },
  ],
  pathCta: "Tout le parcours sur une page",
  guidesTitle: "D'autres guides en images",
  guides: [
    { to: "/docs/platform/avatars", title: "Lancer un avatar", body: "Choisissez un visage, écrivez son contexte, parlez-lui.", shot: "avatar-2-choose" },
    { to: "/docs/organization", title: "Inviter votre équipe", body: "Envoyez une invitation et choisissez un rôle.", shot: "org-invite" },
    { to: "/docs/organization/api-keys", title: "Créer une clé d'organisation", body: "Il en faut une pour activer une licence.", shot: "key-2-create" },
    { to: "/docs/organization/licenses", title: "Demander une licence", body: "Une par appareil.", shot: "licence-2-request" },
    { to: "/docs/organization/billing", title: "Acheter des crédits", body: "Et être prévenu avant d'en manquer.", shot: "credits" },
    { to: "/docs/client/first-login", title: "Ajouter votre marque", body: "Nom, couleurs et logos dans Caytu Client.", shot: "cc-4-brand" },
  ],
  helpTitle: "Quelque chose ne marche pas ?",
  helpBody: "Partez de ce que vous voyez à l'écran. La solution est à côté de chaque problème.",
  troubleshooting: "Ouvrir le dépannage",
  contact: "Écrire à Caytu",
};

export const HOME_COPY: Record<string, HomeCopy> = { en, fr };
