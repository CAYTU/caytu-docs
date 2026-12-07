# Decision record, caytu-docs

One running record for this repository. Entries are added when a decision is
made, not tidied up afterwards.

## 2026-12-07 - repository created, Docusaurus, Caytu styling

**What this repo is.** The developer documentation for setting up Caytu
devices, both product lines, covering the whole path: create the device on
caytu.link, enrolment link, run it on the box, license with the org access key,
then configure through the device dashboard.

**Docusaurus 3.10.2**, the same stack and version as `djelia-docs`, so the two
sites stay maintainable by the same person. `routeBasePath: "/"`, no blog, docs
only. `onBrokenLinks` and `onBrokenAnchors` are `throw`, so a bad internal link
fails the build rather than shipping.

**Styling taken from caytu.ai**, which writes its palette in oklch. The sRGB
equivalents are documented at the top of `src/css/custom.css` so nobody has to
re-derive them: primary `#50a2ff`, dark `#0084d1`, light `#8ec5ff`, cyan
`#4fd9ef`, background `#02040c`. Type is Exo 2, as on the site. Dark is the
default colour mode, because the product is.

**Brand assets** come from caytu.ai itself (`brand/logo.png`, console and site
images) and the favicon from caytu.link. The logo was trimmed to its bounding
box and scaled to 64px high: the source has a large transparent margin that made
the navbar render it at zero height.

**Screenshots were taken against a throwaway local dashboard**, not a real
device. The CLI source was run directly with a scratch `config.yaml` pointing
its store and salt into a temporary directory, on 127.0.0.1, with an invented
site name. So no customer site, address, credential or topic appears in any
image. Re-take them the same way.

Running it needs root through the CLI (`config ui` refuses otherwise), so the
screenshots were produced by calling `caytu.services.config_ui.run()` directly
from Python against the scratch config.

**Admonition titles use the bracket form**, `:::danger[Title]`, not
`:::danger Title`. The space form is not parsed in this version and silently
renders as literal text, which is worse than failing. Anything new has to use
brackets.

**Explicit heading ids (`## Title {#id}`) do not work** here either, because
`.md` is parsed as MDX and `{...}` is an expression. The auto-generated slugs
match what the explicit ids would have been, so cross-page anchors use those.

**Pages with images are `.mdx` and use `useBaseUrl`.** Absolute image paths in
Markdown are not rewritten for the site's `baseUrl`, so they would break under
`/caytu-docs/`.

## Content decisions

**Short pages, shown rather than described.** Each page opens with one lede
line and gets to the first command or the first screenshot quickly. Card grids
replace lists of links, screenshots replace descriptions of screens.

**Setup guidance carried in deliberately**, written as what to set and what
happens when it is wrong:

- The local broker host must be `mqtt-proxy` when the stack includes the proxy
  service. Anything else and the proxy keeps blocking the sensors.
- `streaming: false` forwards nothing, because nothing subscribed. Correct for
  a cloud broker, wrong for your own.
- `docker ps` reports stale state. `docker inspect -f '{{.State.Running}}'` is
  the one to believe.

**Nothing identifying a customer, a site or Caytu's own infrastructure goes
in.** Examples use invented names. Screenshots come from a throwaway local
dashboard. See the entry below for what was removed when the audience changed.

## 2026-12-07 - rebuilt for an external audience

The first version was written as if the reader were inside Caytu, and it was
dense: 28 pages, long prose, few pictures. Both were wrong. Rebuilt around two
decisions.

**The audience is public.** Anyone with a Raspberry Pi, an industrial box or a
robot who wants to run the Caytu stack on it. Removed, and not to come back:
break-glass commands, the credential-key derivation scheme, the cloud broker
endpoint, internal broker addresses, internal site names, figures quoted from
real incidents, and the release and CI process. Two dashboard screenshots had
the cloud broker endpoint visible in the host field; it was painted out and
replaced with `broker.example.com`. Product images that showed a real console
with customer sites, device ids, coordinates and account names were deleted
rather than kept unused.

**User experience before completeness.** 17 pages instead of 28, each one
screen or two. A custom React landing page at `/` with a full-bleed product
photo, the four steps, and two lanes showing the one command and the dashboard.
Docs moved under `/docs` to make room for it. `src/css/custom.css` became a
small design system rather than theme overrides, so a page is written with
existing classes instead of new CSS.

**Real product imagery from caytu.ai**: the hero photo and the robot cutout.
Only the images actually used are kept in the repo.

**Two navbar logos.** The brand mark ends in a light grey U that disappears on
a white navbar, so `logo-light.png` recolours that part to dark ink for light
mode and `logo.png` stays for dark.

**Card grids are pinned to a column count** (2 or 3) rather than `auto-fit`,
which was leaving an orphan card on its own row at common widths, and falls
back to `auto-fit` below 996px.

## Open

- The platform pages describe the caytu.link flow at the level the API makes
  verifiable (where the enrolment link comes from, token prefixes, what
  activation does). The exact button labels in that UI were not checked against
  a signed-in session, so they are described rather than quoted.
- No API reference. If the orchestration service publishes an OpenAPI spec, the
  `docusaurus-plugin-openapi-docs` setup from `djelia-docs` drops straight in.
- The site is not published yet. GitHub Pages is wired but `DOCS_URL` and
  `DOCS_BASE_URL` still point at the project page, not a custom domain.

## 2026-12-07 - screenshots re-taken at 2x, click to zoom

The first set of captures came from the browser extension against a very wide
window, which scales the image down to fit: the dashboard text ended up around
seven pixels tall and nobody could read it, in the page or anywhere else.

**Re-taken through Playwright** driving the installed Chrome at
`device_scale_factor=2` in a 1280x860 viewport, which is the same dashboard at
twice the pixels. Each one is filled in with the values the page it illustrates
tells the reader to use, so the screenshot and the prose agree.

**Click any screenshot to open it full screen.** `src/clientModules/imageZoom.ts`,
one delegated listener, no plugin and no dependency. Escape or a click closes it.

**Two placeholders in the CLI dashboard leak internal detail into any
screenshot** and had to be overwritten before each capture:
`views.py` uses Caytu's production AWS IoT endpoint as the robot broker host
placeholder, and a real customer site name as the Zigbee base topic placeholder.
That belongs in the CLI repository, not here, but anyone taking a screenshot of
those two pages has to fill the fields in first.

**Quantized to 200 colours.** 2.1 MB of PNG became 754 KB with nothing visible
lost, which matters when a page carries a 2560px image.
