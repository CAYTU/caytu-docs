import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import type { ReactNode } from "react";

import { Card, Cards } from "@site/src/components/Cards";
import { useShot } from "@site/src/components/Shot";
import { HOME_COPY, type HomeCopy } from "./_home.copy";
import s from "./index.module.css";

// The words live in _home.copy.ts, one block per language.
function useCopy(): HomeCopy {
  const { i18n } = useDocusaurusContext();
  return HOME_COPY[i18n.currentLocale] ?? HOME_COPY.en;
}

function ShotImage({ name }: { name: string }): ReactNode {
  return <img src={useBaseUrl(useShot(name).src)} alt="" loading="lazy" />;
}

function PlainImage({ src }: { src: string }): ReactNode {
  return <img src={useBaseUrl(src)} alt="" loading="lazy" />;
}

// The search box itself is the one in the top bar. This brings people to it.
function focusSearch(): void {
  window.scrollTo({ top: 0 });
  document.querySelector<HTMLInputElement>(".navbar__search-input")?.focus();
}

export default function Home(): ReactNode {
  const t = useCopy();
  return (
    <Layout title={t.metaTitle} description={t.metaDescription}>
      <header className={s.hero}>
        <div className="container">
          <h1>{t.title}</h1>
          <p>{t.body}</p>
          <button type="button" className={s.search} onClick={focusSearch}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m16.5 16.5 4 4" />
            </svg>
            {t.search}
          </button>
          <p className={s.popular}>
            <span>{t.popular}</span>
            {t.popularLinks.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.title}
              </Link>
            ))}
          </p>
        </div>
      </header>

      <main>
        <section className={"container " + s.section}>
          <h2>{t.productsTitle}</h2>
          <div className={s.products}>
            {t.products.map((p) => (
              <article className={s.product} key={p.title}>
                <Link to={p.to} className={s.productCover} tabIndex={-1} aria-hidden>
                  {p.shot ? <ShotImage name={p.shot} /> : <PlainImage src={p.img!} />}
                </Link>
                <div className={s.productBody}>
                  <h3>
                    <Link to={p.to}>{p.title}</Link>
                  </h3>
                  <p>{p.body}</p>
                  <ul>
                    {p.links.map((l) => (
                      <li key={l.to}>
                        <Link to={l.to}>{l.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={s.band}>
          <div className={"container " + s.section}>
            <h2>{t.pathTitle}</h2>
            <p className={s.sub}>{t.pathBody}</p>
            <ol className={s.path}>
              {t.path.map((step) => (
                <li key={step.to}>
                  <Link to={step.to}>
                    <span className={s.pathCover}>
                      <ShotImage name={step.shot!} />
                    </span>
                    <strong>{step.title}</strong>
                    <span>{step.body}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <Link className="button button--primary button--lg" to="/docs/quickstart">
              {t.pathCta}
            </Link>
          </div>
        </section>

        <section className={`container ${s.section} ${s.guides}`}>
          <h2>{t.guidesTitle}</h2>
          <Cards>
            {t.guides.map((g) => (
              <Card key={g.to} to={g.to} title={g.title} shot={g.shot}>
                {g.body}
              </Card>
            ))}
          </Cards>
        </section>

        <section className={"container " + s.help}>
          <div>
            <h2>{t.helpTitle}</h2>
            <p>{t.helpBody}</p>
          </div>
          <div className={s.helpLinks}>
            <Link className="button button--primary button--lg" to="/docs/reference/troubleshooting">
              {t.troubleshooting}
            </Link>
            <Link className="button button--outline button--primary button--lg" href="mailto:info@caytu.com">
              {t.contact}
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
