import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

/**
 * Top-level groups are captions: always open, no arrow. The groups inside them
 * fold, and open on their own when the page being read is in one.
 */
const sidebars: SidebarsConfig = {
  docs: [
    {
      type: "category",
      label: "Caytu devices",
      collapsible: false,
      items: ["index", "quickstart"],
    },
    {
      type: "category",
      label: "Set up",
      collapsible: false,
      items: ["create-device", "enroll", "license"],
    },
    {
      type: "category",
      label: "Configure",
      collapsible: false,
      items: [
        "dashboard",
        "connect",
        {
          type: "category",
          label: "Zigbee",
          collapsed: true,
          items: ["sensors", "zigbee"],
        },
        {
          type: "category",
          label: "Video",
          collapsed: true,
          items: ["video", "cameras", "live-view"],
        },
        "integrations",
        "middleware",
        "assistant",
        "alerts",
        "people",
        "updates",
      ],
    },
    {
      type: "category",
      label: "Robots",
      collapsible: false,
      items: ["robots"],
    },
    {
      type: "category",
      label: "Reference",
      collapsible: false,
      items: ["reference/cli", "reference/config", "reference/troubleshooting"],
    },
  ],
};

export default sidebars;
