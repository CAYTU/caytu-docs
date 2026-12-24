import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import { useState, type ReactNode } from "react";

import { TUTORIALS } from "@site/src/data/tutorials";
import { HOME_COPY } from "./_home.copy";
import s from "./tutorials.module.css";

const COPY = {
  en: {
    title: "Tutorials",
    description: "Short videos to connect a device or a robot, launch an avatar, or run your own Caytu platform.",
    empty: "Videos are coming soon.",
    meanwhile: "Until then, the picture guides show every step:",
    play: "Play",
  },
  fr: {
    title: "Tutoriels",
    description: "De courtes vidéos pour connecter un appareil ou un robot, lancer un avatar ou avoir votre propre plateforme Caytu.",
    empty: "Les vidéos arrivent bientôt.",
    meanwhile: "En attendant, les guides en images montrent chaque étape :",
    play: "Lire",
  },
};

// The YouTube player loads only once someone presses play.
function Video({ id, title, play }: { id: string; title: string; play: string }): ReactNode {
  const [playing, setPlaying] = useState(false);
  return (
    <li>
      {playing ? (
        <iframe
          className={s.frame}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className={s.frame} onClick={() => setPlaying(true)} aria-label={`${play}: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      )}
      <h2>{title}</h2>
    </li>
  );
}

export default function Tutorials(): ReactNode {
  const { i18n } = useDocusaurusContext();
  const lang = i18n.currentLocale === "fr" ? "fr" : "en";
  const t = COPY[lang];
  return (
    <Layout title={t.title} description={t.description}>
      <main className={"container " + s.page}>
        <h1>{t.title}</h1>
        {TUTORIALS.length > 0 ? (
          <ul className={s.videos}>
            {TUTORIALS.map((v) => (
              <Video key={v.youtube} id={v.youtube} title={v.title[lang]} play={t.play} />
            ))}
          </ul>
        ) : (
          <div className={s.empty}>
            <strong>{t.empty}</strong>
            <p>{t.meanwhile}</p>
            <ul>
              {HOME_COPY[lang].choices.map((c) => (
                <li key={c.to}>
                  <Link to={c.to}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </Layout>
  );
}
