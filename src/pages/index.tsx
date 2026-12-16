import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import type { ReactNode } from "react";

import { HOME_COPY, type HomeCopy } from "./_home.copy";
import s from "./index.module.css";

// The words live in _home.copy.ts, one block per language. This file is layout,
// and index.module.css is how it looks.
function useCopy(): HomeCopy {
  const { i18n } = useDocusaurusContext();
  return HOME_COPY[i18n.currentLocale] ?? HOME_COPY.en;
}

function Arrow(): ReactNode {
  return (
    <span className={s.arrow} aria-hidden>
      &rarr;
    </span>
  );
}

// A screenshot in a window frame. The page text names the image, so each
// language shows the dashboard in that language.
function Window({ src, alt, className }: { src: string; alt: string; className?: string }): ReactNode {
  return (
    <div className={s.window + (className ? " " + className : "")}>
      <div className={s.windowBar} aria-hidden>
        <i />
        <i />
        <i />
      </div>
      <img src={useBaseUrl(src)} alt={alt} />
    </div>
  );
}

function Hero(): ReactNode {
  const copy = useCopy();
  const t = copy.hero;
  return (
    <header className={s.hero}>
      <div className={s.heroBackdrop} aria-hidden />
      <div className={"container " + s.heroGrid}>
        <div className={s.heroCopy}>
          <span className={s.pill}>{t.eyebrow}</span>
          <h1>
            {t.title}
            <span>{t.titleAccent}</span>
          </h1>
          <p>{t.body}</p>
          <div className={s.btnRow}>
            <Link className={s.btn + " " + s.btnPrimary} to="/docs/quickstart">
              {t.start} <Arrow />
            </Link>
            <Link className={s.btn + " " + s.btnGhost} to="/docs/">
              {t.browse}
            </Link>
          </div>
          <ul className={s.needs}>
            {t.needs.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className={s.heroArt}>
          <Window src={copy.showcase.items[0].img} alt={t.artAlt} className={s.heroMain} />
          <Window src={copy.dashboard.shot} alt="" className={s.heroFloat} />
        </div>
      </div>
    </header>
  );
}

function SectionHead({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }): ReactNode {
  return (
    <div className={s.head}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}

function Steps(): ReactNode {
  const t = useCopy().steps;
  return (
    <section className={s.section}>
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title} body={t.body} />
        <ol className={s.steps}>
          {t.items.map((step, i) => (
            <li key={step.to}>
              <Link to={step.to}>
                <span className={s.stepN}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <span className={s.go}>
                  {t.go} <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function KindImage({ src, alt }: { src: string; alt: string }): ReactNode {
  return <img src={useBaseUrl(src)} alt={alt} loading="lazy" />;
}

function Kinds(): ReactNode {
  const t = useCopy().kinds;
  return (
    <section className={s.section + " " + s.sectionAlt}>
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title} body={t.body} />
        <div className={s.kinds}>
          {t.items.map((k) => (
            <Link className={s.kind} to={k.to} key={k.to}>
              <KindImage src={k.img} alt={k.alt} />
              <div className={s.kindBody}>
                <span className={s.tag}>{k.tag}</span>
                <h3>{k.title}</h3>
                <p>{k.body}</p>
                <span className={s.go}>
                  {k.cta} <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase(): ReactNode {
  const t = useCopy().showcase;
  return (
    <section className={s.section}>
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title} body={t.body} />
        <div className={s.bento}>
          {t.items.map((c) => (
            <Link className={s.tile} to={c.to} key={c.to}>
              <div className={s.tileBody}>
                <span className={s.tag}>{c.tag}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
              <div className={s.tileMedia + (c.focus === "right" ? " " + s.tileMediaRight : "")}>
                <KindImage src={c.img} alt={c.alt} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lanes(): ReactNode {
  const copy = useCopy();
  const c = copy.command;
  const d = copy.dashboard;
  return (
    <section className={s.section + " " + s.sectionAlt}>
      <div className={"container " + s.panels}>
        <div className={s.panel}>
          <span className={s.eyebrow}>{c.eyebrow}</span>
          <h3>{c.title}</h3>
          <p>{c.body}</p>
          <div className={s.terminal}>
            <div className={s.windowBar} aria-hidden>
              <i />
              <i />
              <i />
            </div>
            <pre>
              <span className={s.termComment}>{c.comment}</span>
              {"\n"}
              <span className={s.termPrompt}>$</span> curl -fsSL &quot;https://caytu.link/api/robots/enroll/est_...&quot; | sudo bash
            </pre>
          </div>
        </div>

        <div className={s.panel}>
          <span className={s.eyebrow}>{d.eyebrow}</span>
          <h3>{d.title}</h3>
          <p>{d.body}</p>
          <ul className={s.checks}>
            {d.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link className={s.btn + " " + s.btnOutline} to="/docs/dashboard">
            {d.cta} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

const ICONS: Record<string, ReactNode> = {
  link: (
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  sliders: (
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5" />
  ),
  life: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M6 6l3.7 3.7M14.3 14.3 18 18M18 6l-3.7 3.7M9.7 14.3 6 18" />
    </>
  ),
};

function Icon({ name }: { name: string }): ReactNode {
  return (
    <svg
      className={s.groupIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICONS[name]}
    </svg>
  );
}

function Paths(): ReactNode {
  const t = useCopy().paths;
  return (
    <section className={s.section}>
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title} body={t.body} />
        <div className={s.groups}>
          {t.groups.map((g) => (
            <div className={s.group} key={g.icon}>
              <Icon name={g.icon} />
              <h3>{g.title}</h3>
              <p>{g.body}</p>
              <ul>
                {g.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>
                      <strong>{l.title}</strong>
                      <span>{l.body}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Help(): ReactNode {
  const t = useCopy().help;
  return (
    <section className={s.section + " " + s.sectionLast}>
      <div className="container">
        <div className={s.help}>
          <div>
            <h2>{t.title}</h2>
            <p>{t.body}</p>
          </div>
          <div className={s.btnRow}>
            <Link className={s.btn + " " + s.btnPrimary} to="/docs/reference/troubleshooting">
              {t.troubleshooting} <Arrow />
            </Link>
            <Link className={s.btn + " " + s.btnGhost} href="mailto:info@caytu.com">
              {t.contact}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const t = useCopy();
  return (
    <Layout title={t.metaTitle} description={t.metaDescription}>
      <Hero />
      <main>
        <Steps />
        <Kinds />
        <Showcase />
        <Lanes />
        <Paths />
        <Help />
      </main>
    </Layout>
  );
}
