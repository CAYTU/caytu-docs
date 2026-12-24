import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { HtmlClassNameProvider } from "@docusaurus/theme-common";
import Layout from "@theme/Layout";
import SearchBar from "@theme/SearchBar";
import type { ReactNode } from "react";

import { useShot } from "@site/src/components/Shot";
import { HOME_COPY } from "./_home.copy";
import s from "./index.module.css";

function Choice({ to, title, body, src }: { to: string; title: string; body: string; src: string }): ReactNode {
  return (
    <Link to={to} className={s.choice}>
      <img src={useBaseUrl(src)} alt="" />
      <strong>{title}</strong>
      <span>{body}</span>
    </Link>
  );
}

export default function Home(): ReactNode {
  const { i18n } = useDocusaurusContext();
  const t = HOME_COPY[i18n.currentLocale] ?? HOME_COPY.en;
  const pictures = [
    "/img/product/iot-farm.webp",
    "/img/product/sito-e.webp",
    "/img/avatars/fatou.webp",
    useShot("cc-1-login").src,
  ];
  // The search box is on the page itself, so the top bar hides its own.
  return (
    <HtmlClassNameProvider className="home-page">
      <Layout title={t.metaTitle} description={t.metaDescription}>
        <main className={"container " + s.home}>
          <h1>{t.title}</h1>
          <div className={s.search}>
            <SearchBar />
          </div>
          <div className={s.choices}>
            {t.choices.map((c, i) => (
              <Choice key={c.to} {...c} src={pictures[i]} />
            ))}
          </div>
          <p className={s.also}>
            <Link to="/docs/organization">{t.account}</Link>
            <Link to="/docs/reference/troubleshooting">{t.problem}</Link>
          </p>
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
