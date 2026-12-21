import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import { themes as prismThemes } from "prism-react-renderer";

/**
 * Deployed to GitHub Pages at caytu.github.io/caytu-docs by default.
 *
 * To serve it from docs.caytu.ai instead, set both variables in the deploy
 * workflow and add the CNAME record at the DNS provider:
 *
 *   DOCS_URL=https://docs.caytu.ai
 *   DOCS_BASE_URL=/
 */
const url = process.env.DOCS_URL ?? "https://caytu.github.io";
const baseUrl = process.env.DOCS_BASE_URL ?? "/caytu-docs/";

const config: Config = {
  title: "Caytu Device Docs",
  tagline: "Put your device on the Caytu stack. Enrol it, license it, run it.",
  favicon: "img/favicon.svg",

  url,
  baseUrl,

  organizationName: "CAYTU",
  projectName: "caytu-docs",

  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  future: {
    v4: true,
    faster: true,
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en", "fr"],
    localeConfigs: {
      en: { label: "English", htmlLang: "en" },
      fr: { label: "Français", htmlLang: "fr" },
    },
  },

  clientModules: ["./src/clientModules/imageZoom.ts"],

  themes: [
    [
      // Search with no service behind it: the index is built with the site and
      // shipped as a static file, so it works on GitHub Pages and offline. It
      // only exists in a production build, not under `npm run start`.
      "@easyops-cn/docusaurus-search-local",
      {
        hashed: true,
        language: ["en", "fr"],
        indexBlog: false,
        docsRouteBasePath: "/docs",
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarShortcutHint: true,
      },
    ],
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/docs",
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/CAYTU/caytu-docs/edit/main/",
          // The sidebar already says where you are.
          breadcrumbs: false,
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: "img/product/caytu-v2-home.webp",
    colorMode: {
      defaultMode: "dark",
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Device docs",
      logo: {
        alt: "Caytu",
        src: "img/logo-light.png",
        srcDark: "img/logo.png",
        height: 22,
      },
      items: [
        { type: "custom-sidebarToggle", position: "left" },
        { to: "/docs/quickstart", label: "Quickstart", position: "left" },
        { to: "/docs/dashboard", label: "Dashboard", position: "left" },
        { to: "/docs/robots", label: "Robots", position: "left" },
        { to: "/docs/reference/cli", label: "Reference", position: "left" },
        { href: "https://caytu.link", label: "Platform", position: "right" },
        {
          href: "https://github.com/CAYTU/caytu-docs",
          position: "right",
          className: "cy-tool cy-tool--github",
          "aria-label": "GitHub repository",
        },
        { type: "custom-fullscreen", position: "right" },
        { type: "localeDropdown", position: "right" },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Set up",
          items: [
            { label: "Quickstart", to: "/docs/quickstart" },
            { label: "Create a device", to: "/docs/create-device" },
            { label: "Enrol it", to: "/docs/enroll" },
            { label: "Activate the license", to: "/docs/license" },
          ],
        },
        {
          title: "Configure",
          items: [
            { label: "The dashboard", to: "/docs/dashboard" },
            { label: "Connect a broker", to: "/docs/connect" },
            { label: "Cameras", to: "/docs/cameras" },
            { label: "Integrations", to: "/docs/integrations" },
          ],
        },
        {
          title: "Help",
          items: [
            { label: "Troubleshooting", to: "/docs/reference/troubleshooting" },
            { label: "CLI reference", to: "/docs/reference/cli" },
            { label: "Contact Caytu", href: "mailto:info@caytu.com" },
          ],
        },
        {
          title: "Caytu",
          items: [
            { label: "caytu.ai", href: "https://caytu.ai" },
            { label: "Platform", href: "https://caytu.link" },
            { label: "LinkedIn", href: "https://www.linkedin.com/company/caytu" },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Caytu.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["bash", "json", "yaml", "ini"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
