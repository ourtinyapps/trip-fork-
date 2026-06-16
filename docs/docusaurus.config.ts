import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const config: Config = {
  title: "Discoveroo",
  tagline: "Your travel companion, from idea to memories",
  favicon: "img/favicon.png",
  future: {
    v4: true,
  },
  url: "https://ourtinyapps.github.io",
  baseUrl: "/trip-fork-/",
  organizationName: "ourtinyapps",
  projectName: "trip-fork-",
  onBrokenLinks: "throw",
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: "img/favicon.png",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Discoveroo",
      logo: {
        alt: "Discoveroo Logo",
        src: "img/favicon.png",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docSidebar",
          position: "left",
          label: "Documentation",
        },
        {
          href: "https://github.com/ourtinyapps/trip-fork-",
          className: "header-github-link",
          position: "right",
          ariaLabel: "GitHub repository",
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["bash"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
