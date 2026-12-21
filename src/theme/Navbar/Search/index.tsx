/**
 * On a docs page on a wide screen the search box lives in the sidebar, so the
 * one in the top bar is not rendered. Two mounted search boxes would both bind
 * Ctrl+K, and the hidden one would win.
 */
import React, { type ReactNode } from "react";
import { useLocation } from "@docusaurus/router";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { useWindowSize } from "@docusaurus/theme-common";
import NavbarSearch from "@theme-original/Navbar/Search";
import type { Props } from "@theme/Navbar/Search";

export default function NavbarSearchWrapper(props: Props): ReactNode {
  const { pathname } = useLocation();
  const docsRoot = useBaseUrl("/docs");
  const windowSize = useWindowSize();
  const inDocs = pathname === docsRoot || pathname.startsWith(`${docsRoot}/`);

  if (inDocs && windowSize === "desktop") {
    return null;
  }
  return <NavbarSearch {...props} />;
}
