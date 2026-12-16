/**
 * Every word on the home page, in each language the site is published in.
 *
 * The page itself (index.tsx) holds the layout and nothing to read. To add a
 * language, add a block here with the same shape and list the locale in
 * docusaurus.config.ts.
 */

type LinkCopy = { to: string; title: string; body: string };

export type HomeCopy = {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    body: string;
    start: string;
    browse: string;
    needs: string[];
    artAlt: string;
  };
  steps: { eyebrow: string; title: string; body: string; go: string; items: LinkCopy[] };
  showcase: {
    eyebrow: string;
    title: string;
    body: string;
    items: (LinkCopy & { img: string; alt: string; tag: string; focus?: "right" })[];
  };
  kinds: {
    eyebrow: string;
    title: string;
    body: string;
    items: (LinkCopy & { img: string; alt: string; tag: string; cta: string })[];
  };
  command: { eyebrow: string; title: string; body: string; comment: string };
  dashboard: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    cta: string;
    shotAlt: string;
    shot: string;
  };
  paths: {
    eyebrow: string;
    title: string;
    body: string;
    groups: { icon: string; title: string; body: string; links: LinkCopy[] }[];
  };
  help: { title: string; body: string; troubleshooting: string; contact: string };
};

const en: HomeCopy = {
  metaTitle: "Device docs",
  metaDescription: "Put your device on the Caytu stack. Enrol it, license it, run it.",
  hero: {
    eyebrow: "Caytu device docs",
    title: "Put your device",
    titleAccent: "on the Caytu stack.",
    body: "A Raspberry Pi in a building, or a robot in the field. One command enrols it, one dashboard runs it.",
    start: "Start in 15 minutes",
    browse: "Browse the docs",
    needs: ["64-bit Linux", "Root access", "An internet connection"],
    artAlt: "The device dashboard, with cameras playing in Live View",
  },
  steps: {
    eyebrow: "Four steps",
    title: "From a box to a working device",
    body: "Nothing to compile, no cloud keys to handle. Each step has a page, and they happen in this order.",
    go: "Read the step",
    items: [
      {
        to: "/docs/create-device",
        title: "Create the device",
        body: "Add it on the Caytu platform and copy the enrolment link it gives you.",
      },
      {
        to: "/docs/enroll",
        title: "Run one command",
        body: "The link installs everything, enrols the device and starts its services.",
      },
      {
        to: "/docs/license",
        title: "Activate the license",
        body: "Paste your organization key and the license. Services start running.",
      },
      {
        to: "/docs/dashboard",
        title: "Open the dashboard",
        body: "Set a password, then configure the device from your browser.",
      },
    ],
  },
  showcase: {
    eyebrow: "What you get",
    title: "A device you can see into",
    body: "Three things people open the dashboard for most. Each one has its own page.",
    items: [
      {
        to: "/docs/live-view",
        img: "/img/screens/live-view.png",
        alt: "Cameras playing in Live View",
        tag: "Video",
        title: "Watch every camera",
        body: "IP and USB cameras, live in the browser, and out to other software.",
      },
      {
        to: "/docs/zigbee",
        img: "/img/screens/zigbee-devices.png",
        alt: "The Zigbee devices page",
        tag: "Sensors",
        title: "Run your Zigbee network",
        body: "Pair, control, group and update devices without leaving the dashboard.",
      },
      {
        to: "/docs/assistant",
        img: "/img/screens/assistant-chat.png",
        alt: "The assistant answering a question",
        tag: "Assistant",
        focus: "right",
        title: "Ask it what is wrong",
        body: "Type or talk. It checks the device, and changes nothing without your tap.",
      },
    ],
  },
  kinds: {
    eyebrow: "Two kinds of device",
    title: "A building, or a robot",
    body: "Same platform, same installer, same dashboard. What you configure is what differs.",
    items: [
      {
        to: "/docs/quickstart",
        img: "/img/product/iot-farm.webp",
        alt: "A tablet held between rows of plants in a greenhouse",
        tag: "Smart infrastructure",
        title: "A gateway on site",
        body: "A Raspberry Pi or another 64-bit Linux box, with the site's sensors, cameras, meters and alarms behind it.",
        cta: "Start the quickstart",
      },
      {
        to: "/docs/robots",
        img: "/img/product/caytu-v2-home.webp",
        alt: "A Caytu robot on open ground",
        tag: "Robotics",
        title: "A robot in the field",
        body: "The same enrolment, with ROS 2 installed for you, a shorter settings tree and one broker instead of two.",
        cta: "Set up a robot",
      },
    ],
  },
  command: {
    eyebrow: "One command",
    title: "Enrolment does the whole install",
    body: "The link from the platform carries your device id and a one-time token. Run it as root and it installs the CLI, sets up the services, enrols the device and brings the stack up.",
    comment: "# on the device",
  },
  dashboard: {
    eyebrow: "One dashboard",
    title: "Everything else is a browser tab",
    body: "Brokers, sensors, cameras, alerts, people and updates. Settings go to the config file. Passwords, tokens and keys do not, and nothing shows one back to you.",
    points: [
      "A simple view for operators, a full one for admins",
      "Per-person access to devices, cameras and doors",
      "Works on the local network, with or without internet",
    ],
    cta: "See the dashboard",
    shotAlt: "The Caytu device dashboard",
    shot: "/img/screens/home-simple.png",
  },
  paths: {
    eyebrow: "Then",
    title: "Make it yours",
    body: "Short pages. Take the ones your site needs.",
    groups: [
      {
        icon: "link",
        title: "Connect it",
        body: "Get readings in, and decide what goes out.",
        links: [
          { to: "/docs/connect", title: "Brokers", body: "Local and remote MQTT." },
          { to: "/docs/sensors", title: "Add sensors", body: "Pair Zigbee devices." },
          { to: "/docs/zigbee", title: "Manage Zigbee", body: "Groups, bindings, firmware." },
          { to: "/docs/integrations", title: "Bridges", body: "Alarms, access control, meters." },
          { to: "/docs/middleware", title: "What leaves", body: "What is forwarded to the platform." },
        ],
      },
      {
        icon: "eye",
        title: "See it",
        body: "Cameras, from the first one to a live stream.",
        links: [
          { to: "/docs/video", title: "How video works", body: "The whole path on one page." },
          { to: "/docs/cameras", title: "Add cameras", body: "IP, USB and remote cameras." },
          { to: "/docs/live-view", title: "Watch and publish", body: "In the browser, and out." },
        ],
      },
      {
        icon: "sliders",
        title: "Run it",
        body: "The day to day, once the device is working.",
        links: [
          { to: "/docs/assistant", title: "The assistant", body: "Ask, by text or by voice." },
          { to: "/docs/alerts", title: "Automate and alert", body: "Rules, email and Telegram." },
          { to: "/docs/people", title: "People and access", body: "Who may see what." },
          { to: "/docs/updates", title: "Keep it current", body: "Services, bridges and the CLI." },
        ],
      },
      {
        icon: "life",
        title: "Look it up",
        body: "For robots, and for the day something breaks.",
        links: [
          { to: "/docs/robots", title: "Set up a robot", body: "What differs on robotics." },
          { to: "/docs/reference/troubleshooting", title: "When it breaks", body: "What to check first." },
          { to: "/docs/reference/cli", title: "CLI reference", body: "Every command." },
          { to: "/docs/reference/config", title: "Config reference", body: "Every setting and port." },
        ],
      },
    ],
  },
  help: {
    title: "Stuck on something?",
    body: "Start with the failures that actually happen. If yours is not there, write to us and say what the device shows.",
    troubleshooting: "Troubleshooting",
    contact: "Contact Caytu",
  },
};

const fr: HomeCopy = {
  metaTitle: "Docs appareils",
  metaDescription: "Mettez votre appareil sur la plateforme Caytu. Enrôlez-le, activez sa licence, faites-le tourner.",
  hero: {
    eyebrow: "Documentation des appareils Caytu",
    title: "Mettez votre appareil",
    titleAccent: "sur la plateforme Caytu.",
    body: "Un Raspberry Pi dans un bâtiment, ou un robot sur le terrain. Une commande l'enrôle, un tableau de bord le pilote.",
    start: "Démarrer en 15 minutes",
    browse: "Parcourir la documentation",
    needs: ["Linux 64 bits", "Accès root", "Une connexion internet"],
    artAlt: "Le tableau de bord de l'appareil, avec des caméras en lecture dans Live View",
  },
  steps: {
    eyebrow: "Quatre étapes",
    title: "D'un boîtier à un appareil qui fonctionne",
    body: "Rien à compiler, aucune clé cloud à manipuler. Chaque étape a sa page, et elles se suivent dans cet ordre.",
    go: "Lire l'étape",
    items: [
      {
        to: "/docs/create-device",
        title: "Créer l'appareil",
        body: "Ajoutez-le sur la plateforme Caytu et copiez le lien d'enrôlement qu'elle vous donne.",
      },
      {
        to: "/docs/enroll",
        title: "Lancer une commande",
        body: "Le lien installe tout, enrôle l'appareil et démarre ses services.",
      },
      {
        to: "/docs/license",
        title: "Activer la licence",
        body: "Collez la clé de votre organisation et la licence. Les services se mettent en marche.",
      },
      {
        to: "/docs/dashboard",
        title: "Ouvrir le tableau de bord",
        body: "Choisissez un mot de passe, puis configurez l'appareil depuis votre navigateur.",
      },
    ],
  },
  showcase: {
    eyebrow: "Ce que vous obtenez",
    title: "Un appareil dans lequel vous voyez clair",
    body: "Les trois choses pour lesquelles on ouvre le plus le tableau de bord. Chacune a sa page.",
    items: [
      {
        to: "/docs/live-view",
        img: "/img/screens/fr/live-view.png",
        alt: "Des caméras en lecture dans Live View",
        tag: "Vidéo",
        title: "Regarder chaque caméra",
        body: "Caméras IP et USB, en direct dans le navigateur, et vers d'autres logiciels.",
      },
      {
        to: "/docs/zigbee",
        img: "/img/screens/fr/zigbee-devices.png",
        alt: "La page des appareils Zigbee",
        tag: "Capteurs",
        title: "Gérer votre réseau Zigbee",
        body: "Appairez, commandez, groupez et mettez à jour les appareils sans quitter le tableau de bord.",
      },
      {
        to: "/docs/assistant",
        img: "/img/screens/fr/assistant-chat.png",
        alt: "L'assistant répond à une question",
        tag: "Assistant",
        focus: "right",
        title: "Demandez-lui ce qui ne va pas",
        body: "Écrivez ou parlez. Il vérifie l'appareil et ne change rien sans votre accord.",
      },
    ],
  },
  kinds: {
    eyebrow: "Deux types d'appareil",
    title: "Un bâtiment, ou un robot",
    body: "Même plateforme, même installateur, même tableau de bord. Ce qui change, c'est ce que vous configurez.",
    items: [
      {
        to: "/docs/quickstart",
        img: "/img/product/iot-farm.webp",
        alt: "Une tablette tenue entre des rangs de plants dans une serre",
        tag: "Infrastructure intelligente",
        title: "Une passerelle sur site",
        body: "Un Raspberry Pi ou une autre machine Linux 64 bits, avec derrière elle les capteurs, caméras, compteurs et alarmes du site.",
        cta: "Suivre le démarrage rapide",
      },
      {
        to: "/docs/robots",
        img: "/img/product/caytu-v2-home.webp",
        alt: "Un robot Caytu sur un terrain dégagé",
        tag: "Robotique",
        title: "Un robot sur le terrain",
        body: "Le même enrôlement, avec ROS 2 installé pour vous, un arbre de réglages plus court et un seul broker au lieu de deux.",
        cta: "Configurer un robot",
      },
    ],
  },
  command: {
    eyebrow: "Une commande",
    title: "L'enrôlement fait toute l'installation",
    body: "Le lien de la plateforme porte l'identifiant de votre appareil et un jeton à usage unique. Lancez-le en root : il installe le CLI, met en place les services, enrôle l'appareil et démarre l'ensemble.",
    comment: "# sur l'appareil",
  },
  dashboard: {
    eyebrow: "Un tableau de bord",
    title: "Tout le reste se fait dans le navigateur",
    body: "Brokers, capteurs, caméras, alertes, utilisateurs et mises à jour. Les réglages vont dans le fichier de configuration. Les mots de passe, jetons et clés n'y vont pas, et rien ne vous les réaffiche.",
    points: [
      "Une vue simple pour les opérateurs, une vue complète pour les administrateurs",
      "Un accès par personne aux appareils, aux caméras et aux portes",
      "Fonctionne sur le réseau local, avec ou sans internet",
    ],
    cta: "Voir le tableau de bord",
    shotAlt: "Le tableau de bord d'un appareil Caytu",
    shot: "/img/screens/fr/home-simple.png",
  },
  paths: {
    eyebrow: "Ensuite",
    title: "Adaptez-le à votre site",
    body: "Des pages courtes. Prenez celles dont votre site a besoin.",
    groups: [
      {
        icon: "link",
        title: "Le connecter",
        body: "Faire entrer les mesures, et décider de ce qui sort.",
        links: [
          { to: "/docs/connect", title: "Brokers", body: "MQTT local et distant." },
          { to: "/docs/sensors", title: "Ajouter des capteurs", body: "Appairer des appareils Zigbee." },
          { to: "/docs/zigbee", title: "Gérer Zigbee", body: "Groupes, liaisons, firmware." },
          { to: "/docs/integrations", title: "Passerelles", body: "Alarmes, contrôle d'accès, compteurs." },
          { to: "/docs/middleware", title: "Ce qui sort", body: "Ce qui est transmis à la plateforme." },
        ],
      },
      {
        icon: "eye",
        title: "Le voir",
        body: "Les caméras, de la première au flux en direct.",
        links: [
          { to: "/docs/video", title: "Comment marche la vidéo", body: "Tout le parcours sur une page." },
          { to: "/docs/cameras", title: "Ajouter des caméras", body: "Caméras IP, USB et distantes." },
          { to: "/docs/live-view", title: "Regarder et diffuser", body: "Dans le navigateur, et au-delà." },
        ],
      },
      {
        icon: "sliders",
        title: "Le faire tourner",
        body: "Le quotidien, une fois l'appareil en service.",
        links: [
          { to: "/docs/assistant", title: "L'assistant", body: "Demandez, par écrit ou à la voix." },
          { to: "/docs/alerts", title: "Automatiser et alerter", body: "Règles, e-mail et Telegram." },
          { to: "/docs/people", title: "Utilisateurs et accès", body: "Qui peut voir quoi." },
          { to: "/docs/updates", title: "Le garder à jour", body: "Services, passerelles et CLI." },
        ],
      },
      {
        icon: "life",
        title: "Consulter",
        body: "Pour les robots, et pour le jour où quelque chose casse.",
        links: [
          { to: "/docs/robots", title: "Installer un robot", body: "Ce qui change en robotique." },
          { to: "/docs/reference/troubleshooting", title: "Quand ça casse", body: "Quoi vérifier en premier." },
          { to: "/docs/reference/cli", title: "Référence CLI", body: "Toutes les commandes." },
          { to: "/docs/reference/config", title: "Référence de configuration", body: "Tous les réglages et ports." },
        ],
      },
    ],
  },
  help: {
    title: "Bloqué quelque part ?",
    body: "Commencez par les pannes qui arrivent vraiment. Si la vôtre n'y est pas, écrivez-nous et dites ce que l'appareil affiche.",
    troubleshooting: "Dépannage",
    contact: "Contacter Caytu",
  },
};

export const HOME_COPY: Record<string, HomeCopy> = { en, fr };
