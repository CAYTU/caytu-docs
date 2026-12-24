import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

/**
 * One menu per product, opened by the tabs in the top bar.
 *
 * A page has one home. Where another product needs it too, it is listed there
 * with `ref`, which links to it without moving it.
 */
const group = (label: string, items: any[]) => ({
  type: "category" as const,
  label,
  collapsible: false,
  items,
});
const ref = (id: string, label: string) => ({ type: "ref" as const, id, label });

const sidebars: SidebarsConfig = {
  platform: [
    group("Get started", ["index", "platform/index"]),
    group("Your organization", [
      "organization/index",
      "organization/api-keys",
      "organization/licenses",
      "organization/billing",
    ]),
    group("Devices", [ref("create-device", "Create the device"), "platform/monitor"]),
    group("Avatars", ["platform/avatars"]),
  ],
  iot: [
    group("Connect a device", ["quickstart", "create-device", "enroll", "license", "dashboard"]),
    group("Set it up", ["services", "connect", "own-device", "integrations", "middleware"]),
    group("Zigbee", ["sensors", "zigbee"]),
    group("Video", ["video", "cameras", "live-view"]),
    group("Day to day", ["assistant", "alerts", "people", "updates"]),
  ],
  robots: [
    group("Connect a robot", [
      "robots",
      ref("create-device", "Create it on the platform"),
      ref("enroll", "Enrol it"),
      ref("license", "Activate the license"),
    ]),
    group("Use it", ["robots-drive", ref("platform/monitor", "See it live")]),
  ],
  client: [
    group("Caytu Client", ["client/index", "client/deploy", "client/first-login", "client/manage"]),
  ],
  reference: [
    group("Reference", ["reference/troubleshooting", "reference/cli", "reference/config"]),
  ],
};

export default sidebars;
