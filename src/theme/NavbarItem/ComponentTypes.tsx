/**
 * Two navbar item types of our own, used in docusaurus.config.ts:
 * `custom-sidebarToggle` and `custom-fullscreen`. Both only show on a docs
 * page on a wide screen (see src/css/custom.css).
 */
import ComponentTypes from "@theme-original/NavbarItem/ComponentTypes";
import { FullscreenToggle, SidebarToggle } from "@site/src/components/DocTools";

export default {
  ...ComponentTypes,
  "custom-sidebarToggle": SidebarToggle,
  "custom-fullscreen": FullscreenToggle,
};
