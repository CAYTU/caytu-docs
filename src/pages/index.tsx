import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import type { ReactNode } from "react";

import { HOME_COPY, type HomeCopy } from "./_home.copy";

// The words live in _home.copy.ts, one block per language. This file is layout.
function useCopy(): HomeCopy {
  const { i18n } = useDocusaurusContext();
  return HOME_COPY[i18n.currentLocale] ?? HOME_COPY.en;
}

function Hero(): ReactNode {
  const t = useCopy().hero;
  const art = useBaseUrl("/img/product/caytu-v2-home.webp");
  return (
    <header className="hero">
      <div className="hero__bg" style={{ backgroundImage: `url(${art})` }} />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>
            {t.title}
            <span>{t.titleAccent}</span>
          </h1>
          <p>{t.body}</p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/docs/quickstart">
              {t.start} <span aria-hidden>&rarr;</span>
            </Link>
            <Link className="btn btn-ghost" to="/docs/">
              {t.browse}
            </Link>
          </div>
          <div className="need">
            {t.needs.map((n) => (
              <span className="chip" key={n}>
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function Steps(): ReactNode {
  const t = useCopy().steps;
  return (
    <section className="section section--steps">
      <div className="container">
        <div className="stepper">
          <div className="stepper__head">
            <div>
              <span className="eyebrow">{t.eyebrow}</span>
              <h2>{t.title}</h2>
            </div>
            <p>{t.body}</p>
          </div>
          <ol className="stepper__list">
            {t.items.map((s, i) => (
              <li key={s.to}>
                <Link to={s.to}>
                  <span className="stepper__n">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="stepper__go">
                    {t.go} <span aria-hidden>&rarr;</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ShowcaseImage({ src, alt }: { src: string; alt: string }): ReactNode {
  return <img src={useBaseUrl(src)} alt={alt} loading="lazy" />;
}

function Showcase(): ReactNode {
  const t = useCopy().showcase;
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{t.eyebrow}</span>
        <h2>{t.title}</h2>
        <p className="sub">{t.body}</p>
        <div className="showcase">
          {t.items.map((c) => (
            <Link className="showcase__card" to={c.to} key={c.to}>
              <div className={"showcase__media" + (c.focus === "right" ? " showcase__media--right" : "")}>
                <ShowcaseImage src={c.img} alt={c.alt} />
              </div>
              <div className="showcase__body">
                <span className="showcase__tag">{c.tag}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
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
    <section className="section section--alt">
      <div className="container">
        <div className="lane">
          <div>
            <span className="eyebrow">{c.eyebrow}</span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <div className="terminal">
              <span className="c">{c.comment}</span>
              <br />
              <span className="p">$</span> curl -fsSL &quot;https://caytu.link/api/robots/enroll/est_...&quot; | sudo bash
            </div>
          </div>
          <div>
            <img className="cutout" src={useBaseUrl("/img/product/sito-e.webp")} alt={c.robotAlt} />
          </div>
        </div>

        <div className="lane lane--flip">
          <div>
            <div className="shot">
              <img src={useBaseUrl("/img/screens/home-simple.png")} alt={d.shotAlt} />
            </div>
          </div>
          <div>
            <span className="eyebrow">{d.eyebrow}</span>
            <h3>{d.title}</h3>
            <p>{d.body}</p>
            <ul>
              {d.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link className="btn btn-outline" to="/docs/dashboard">
              {d.cta} <span aria-hidden>&rarr;</span>
            </Link>
          </div>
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
      className="group__icon"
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
    <section className="section">
      <div className="container">
        <span className="eyebrow">{t.eyebrow}</span>
        <h2>{t.title}</h2>
        <p className="sub">{t.body}</p>
        <div className="groups">
          {t.groups.map((g) => (
            <div className="group" key={g.icon}>
              <div className="group__head">
                <Icon name={g.icon} />
                <div>
                  <h3>{g.title}</h3>
                  <p>{g.body}</p>
                </div>
              </div>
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
    <section className="section">
      <div className="container">
        <div className="help">
          <div>
            <h2>{t.title}</h2>
            <p>{t.body}</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/docs/reference/troubleshooting">
              {t.troubleshooting} <span aria-hidden>&rarr;</span>
            </Link>
            <Link className="btn btn-ghost" href="mailto:info@caytu.com">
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
        <Showcase />
        <Lanes />
        <Paths />
        <Help />
      </main>
    </Layout>
  );
}
