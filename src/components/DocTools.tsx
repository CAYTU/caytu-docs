/**
 * The two buttons the top bar carries on a docs page: hide the sidebar, and
 * read the page full screen.
 *
 * The sidebar state is a data attribute on <html>, not a class: Docusaurus
 * rewrites the class list of <html> on every navigation and would drop it. The
 * stylesheet does the rest (src/css/custom.css, "sidebar hidden").
 */
import React, { useEffect, useState, type ReactNode } from "react";
import { translate } from "@docusaurus/Translate";

const STORAGE_KEY = "cy-docs-sidebar";

function readHidden(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "hidden";
  } catch {
    return false;
  }
}

export function SidebarToggle(): ReactNode {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setHidden(readHidden());
  }, []);

  useEffect(() => {
    if (hidden) {
      document.documentElement.dataset.cySidebar = "hidden";
    } else {
      delete document.documentElement.dataset.cySidebar;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, hidden ? "hidden" : "shown");
    } catch {
      // Private mode: the choice just does not outlive the page.
    }
  }, [hidden]);

  const label = hidden
    ? translate({ id: "docTools.sidebar.show", message: "Show the sidebar" })
    : translate({ id: "docTools.sidebar.hide", message: "Hide the sidebar" });

  return (
    <button
      type="button"
      className="cy-tool cy-tool--sidebar"
      aria-label={label}
      title={label}
      aria-pressed={hidden}
      onClick={() => setHidden((value) => !value)}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    </button>
  );
}

export function FullscreenToggle(): ReactNode {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const sync = () => setActive(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const label = active
    ? translate({ id: "docTools.fullscreen.exit", message: "Leave full screen" })
    : translate({ id: "docTools.fullscreen.enter", message: "Full screen" });

  return (
    <button
      type="button"
      className="cy-tool cy-tool--fullscreen"
      aria-label={label}
      title={label}
      onClick={() => {
        if (document.fullscreenElement) {
          void document.exitFullscreen();
        } else {
          void document.documentElement.requestFullscreen?.();
        }
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          d={
            active
              ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"
              : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
          }
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </button>
  );
}
