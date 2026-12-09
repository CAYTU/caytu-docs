import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  docs: [
    "index",
    "quickstart",
    {
      type: "category",
      label: "Set up",
      collapsed: false,
      items: ["create-device", "enroll", "license"],
    },
    {
      type: "category",
      label: "Configure",
      collapsed: false,
      items: [
        "dashboard",
        "connect",
        {
          type: "category",
          label: "Zigbee",
          collapsed: false,
          items: ["sensors", "zigbee"],
        },
        {
          type: "category",
          label: "Video",
          collapsed: false,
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
      collapsed: false,
      items: ["robots"],
    },
    {
      type: "category",
      label: "Reference",
      collapsed: false,
      items: ["reference/cli", "reference/config", "reference/troubleshooting"],
    },
  ],
};

export default sidebars;
