/**
 * The docs sidebar on a wide screen.
 *
 * Runs the full height of the window and opens with the brand block: logo,
 * site title, language, links out, search. The menu scrolls under it. The top
 * bar only spans the article, so this column is the site's identity on a docs
 * page. Hiding the sidebar is done from the top bar (src/components/DocTools).
 */
import React, { type ReactNode } from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useAlternatePageUtils } from "@docusaurus/theme-common/internal";
import Content from "@theme/DocSidebar/Desktop/Content";
import SearchBar from "@theme/SearchBar";
import ThemedImage from "@theme/ThemedImage";
import type { Props } from "@theme/DocSidebar/Desktop";

import styles from "./styles.module.css";

function LanguageSelect(): ReactNode {
  const {
    i18n: { currentLocale, locales, localeConfigs },
  } = useDocusaurusContext();
  const alternatePageUtils = useAlternatePageUtils();

  if (locales.length < 2) {
    return null;
  }

  return (
    <label className={styles.language}>
      <span className={styles.languageLabel}>
        <Translate id="sidebar.language.label" description="Label above the language selector">
          Language
        </Translate>
      </span>
      <select
        className={styles.languageSelect}
        value={currentLocale}
        onChange={(event) => {
          window.location.href = alternatePageUtils.createUrl({
            locale: event.target.value,
            fullyQualified: false,
          });
        }}
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {localeConfigs[locale]?.label ?? locale}
          </option>
        ))}
      </select>
    </label>
  );
}

function Brand(): ReactNode {
  const home = useBaseUrl("/");
  const light = useBaseUrl("/img/logo-light.png");
  const dark = useBaseUrl("/img/logo.png");

  return (
    <div className={styles.brand}>
      <Link
        to={home}
        className={styles.logoLink}
        aria-label={translate({
          id: "sidebar.brand.home",
          message: "Caytu device docs, home",
          description: "Accessible name of the logo link in the docs sidebar",
        })}
      >
        <ThemedImage className={styles.logo} alt="Caytu" sources={{ light, dark }} />
      </Link>
      <p className={styles.title}>
        <Translate id="sidebar.brand.title" description="Site title under the logo in the docs sidebar">
          Device Documentation
        </Translate>
      </p>

      <LanguageSelect />

      <div className={styles.badges}>
        <a className={styles.badge} href="https://github.com/CAYTU/caytu-docs" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
            <path
              fill="currentColor"
              d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.77-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"
            />
          </svg>
          GitHub
        </a>
        <a className={styles.badge} href="https://caytu.link" target="_blank" rel="noreferrer">
          <span className={styles.badgeDot} aria-hidden="true" />
          <Translate id="sidebar.brand.platform" description="Link to the Caytu platform in the docs sidebar">
            Platform
          </Translate>
        </a>
      </div>

      <div className={styles.search}>
        <SearchBar />
      </div>
    </div>
  );
}

function DocSidebarDesktop({ path, sidebar }: Props): ReactNode {
  return (
    <div className={styles.sidebar}>
      <Brand />
      <Content path={path} sidebar={sidebar} className={styles.menu} />
    </div>
  );
}

export default React.memo(DocSidebarDesktop);
