/**
 * Every word on the home page, in each language the site is published in.
 * One question, four choices. Keep it that short.
 */

export type HomeCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** In order: device, robot, avatar, private platform. */
  choices: { to: string; title: string; body: string }[];
  account: string;
  problem: string;
};

const en: HomeCopy = {
  metaTitle: "Caytu Docs",
  metaDescription: "Picture guides to connect a device or a robot, launch an avatar, or run your own Caytu platform.",
  title: "What do you want to do?",
  choices: [
    { to: "/docs/create-device", title: "Connect a device", body: "Sensors, cameras and meters on your site." },
    { to: "/docs/robots", title: "Connect a robot", body: "See it and drive it from your browser." },
    { to: "/docs/platform/avatars", title: "Launch an avatar", body: "An assistant people can talk to." },
    { to: "/docs/client", title: "Get your own platform", body: "Caytu Client, with your name and colours." },
  ],
  account: "Team, licenses and billing",
  problem: "Something is not working",
};

const fr: HomeCopy = {
  metaTitle: "Documentation Caytu",
  metaDescription: "Des guides en images pour connecter un appareil ou un robot, lancer un avatar ou avoir votre propre plateforme Caytu.",
  title: "Que voulez-vous faire ?",
  choices: [
    { to: "/docs/create-device", title: "Connecter un appareil", body: "Capteurs, caméras et compteurs sur votre site." },
    { to: "/docs/robots", title: "Connecter un robot", body: "Le voir et le piloter depuis votre navigateur." },
    { to: "/docs/platform/avatars", title: "Lancer un avatar", body: "Un assistant à qui l'on peut parler." },
    { to: "/docs/client", title: "Avoir votre plateforme", body: "Caytu Client, à votre nom et à vos couleurs." },
  ],
  account: "Équipe, licences et facturation",
  problem: "Quelque chose ne marche pas",
};

export const HOME_COPY: Record<string, HomeCopy> = { en, fr };
