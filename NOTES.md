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

## 2026-12-08 - cameras, live view, Zigbee, middleware and bridges

Five areas the first pass covered in a paragraph each now have real pages, and
every one of them is shown rather than described.

**New pages.** `live-view.mdx` (Live View, WebRTC backend, publishing, stream
status) and `middleware.mdx` (what is forwarded and what stays on the device).
`cameras.md` became `cameras.mdx` and was rewritten around the choice that
actually matters, **Unified against Native**, because it decides what kinds of
camera the device can take at all. `integrations.md` became `integrations.mdx`
and is now titled **Bridges**, matching the dashboard's own word.

**The slug `integrations` was kept** even though the page is called Bridges. The
site is already published, and renaming the file would break any link to
`/docs/integrations` that is already out there. The title and the sidebar label
are free to change; the URL is not.

**The dashboard was made to show real data for the screenshots.** Three stand-in
services, all local, all throwaway, in the scratch directory:

- a stream-controller stub on `:8766` answering `/api/status` with four
  cameras, so Stream Status and the Live View picker have something to list;
- a player on `:1984` serving `stream.html?src=<name>`, which is the URL the
  dashboard builds its Live View tiles from, playing a looping clip;
- a one-file MQTT broker on `:1883` holding a canned retained tree, which is
  what makes the Devices and Zigbee Devices pages show devices instead of
  "not connected".

The empty-state screenshots the first attempt produced were accurate and
useless: a reader cannot tell what the page does from a page that says nothing
has happened yet.

**The camera footage is synthetic**, drawn frame by frame with PIL and encoded
with ffmpeg: a gate, a yard and a workshop, each with a camera label, a
timestamp and a "DEMO FEED . SYNTHETIC FOOTAGE" watermark. No real site, no real
person, nothing to redact. The generator is worth keeping if these are ever
re-taken.

**`services.png` was dropped.** The Services page needs Docker running to show
anything, and an empty one teaches nothing. Deploying is illustrated by the
bridge toolbar instead, which is where the Deploy button actually is.

## 2026-12-08 - the assistant gets its own page

`assistant.mdx`, between the middleware page and alerts. It is the feature a
reader is most likely to use and least likely to find, because it is a button in
a corner with no page behind it.

**What the page says, and the order it says it in**: it reads the device, it
acts only with a tap, the change is journalled so it can be undone, then the
model settings, then voice. Risk levels before capabilities, because an owner's
first question about an agent on their gateway is what it can do without asking.

**Whose key and whose bill is stated plainly.** The device talks to the provider
with the owner's key, nothing routes through Caytu, and nothing is charged by
us. Left unsaid, that is the question every evaluator asks.

**Screenshots came from a stand-in model.** An OpenAI-compatible endpoint on
`:11500` in the scratch directory answers from a script: a tool call on the
first turn, an answer on the second. The agent loop, the tools, the confirmation
card and the journal are the device's own, so the screenshots are of the real
thing; only the model is canned. Same reasoning as the MQTT broker stub.

**A bug in caytu-cli came out of this.** `copilot.py:_turn_events` sets
`step["streamed"] = True` for every streamed call, whether or not a delta
arrived. A provider that answers a `stream` request with one whole JSON body is
handled correctly in `copilot_model.stream` (it yields the parsed result), but
the loop then suppresses the text as already-sent, and the panel shows "I had
nothing to add there." That is exactly the self-hosted case this page recommends
for sites with no internet. Reported, not fixed here: this repository is docs.

## 2026-12-08 - how secrets are protected comes out of the docs

The pages used to say that secrets go to an encrypted store, name the directory
it lives in, and describe the key as derived at runtime from something unique to
the machine. All of that is gone, everywhere: the paths table, the landing page,
the dashboard page, and every "stored encrypted" in a settings table.

The reason is that it is a description of a defence, published, for hardware
that sits on a customer's site. It tells an attacker where to look and what
shape the thing they would be attacking is, and it buys the reader nothing: what
an owner actually needs to know is operational, and that stays.

- A secret is never written to the config file, which is why an export is safe
  to send to support.
- A secret is never shown back. Replace it, do not look it up.
- Secrets are tied to the machine they were entered on, so reinstalling the
  operating system means entering them again and a backup will not carry them.

Said that way, none of it describes a mechanism. The rule for anything new:
state the consequence for the owner, never the implementation.

## 2026-12-09 - video explained end to end, Zigbee rewritten for the new page

**A leak was found in a published screenshot and replaced.** `stream.png`
showed Caytu's own AWS credential endpoint and role alias. They are not
placeholders: the CLI dashboard fills the two fields with them as defaults when
the config has none (`views.py`, the `sv('f-stream-rolealias', ...)` pair), so
the earlier check of "fields that look empty" missed them. The capture now
overwrites both with invented values. The old image is still in git history and
on the published site until this is pushed. The defaults themselves belong to
caytu-cli and are not fixed here.

**`video.mdx`, "How video works".** The stream was documented as settings, page
by page, and nobody was told the one idea that makes the rest make sense: the
device pulls a camera once and everything else watches from the device. The
page is that idea, a table from "what you want" to the page that does it, the
two settings that matter, what costs CPU, and the ports.

**Restream is documented** in `live-view.mdx`. It was a button with no words
anywhere. The table goes from the program the reader has to the link to copy.

**The stream ports carry no login, and the page says so.** Dashboard accounts
limit the dashboard, not a stream address. An owner has to know that before
sharing a link or forwarding a port. Stated as a consequence, no mechanism.

**`zigbee.mdx`, "Manage Zigbee devices".** The Zigbee page in the dashboard was
rebuilt (device controls, groups, bindings, reporting, firmware, network map,
touchlink, log). `sensors.mdx` keeps pairing and the service settings and hands
over to the new page. Captures are from the scratch dashboard against a
simulated Zigbee service, same rule as before.

**These pages describe a dashboard that is not released yet.** The Zigbee work
in caytu-cli is uncommitted at the time of writing. Do not publish this round
before the CLI release that carries it, or the docs show a page nobody has.

**Sidebar: Zigbee and Video are now sub-groups under Configure.** Eleven flat
links had become thirteen. No URL changed.

**Not done: search.** The site has none. It is the largest remaining gap for a
reader, and it needs a new dependency, so it waits for a yes.

## 2026-12-09, later: the voice call on the assistant page

- The owner asked for the voice call to be shown, with a GIF from a real run. `docs/assistant.mdx`, section "Talk to it", is rewritten: how to start a call, what the recording shows, voice setup, and the secure-page rule for the microphone.
- `static/img/screens/assistant-call.gif` is a real Gemini Live call against the scratch dashboard (invented site DEMO-SITE), recorded in headless Chrome with a synthetic voice as the microphone. It is sped up 1.6 times and has no sound. The owner's key was used for the run and cleared from the scratch store afterwards.
- The page now says voice uses the assistant's own key when the engine is from the same company, because that is what the code does. The earlier text said voice always needs its own key.
- Found during the run, fixed in caytu-cli but not committed: the assistant's `get_stream_status` tool read a `state` field the stream service does not send, so the model answered that no camera was streaming.
- Not tested: OpenAI Realtime against the real provider (no key). It was only run against a stand-in.

## 2026-12-09, later still: the home page

The owner asked for a better home page, looks and ease of use first. Changed in `src/pages/index.tsx` and `src/css/custom.css`; the hero copy and both "lane" sections are kept.

- The four steps are now a numbered stepper on a card that overlaps the bottom of the hero, so the way in is the first thing after the headline.
- New "What you get" row: three large cards with real screenshots (Live View, Zigbee, the assistant). The page had almost no picture of the product before.
- The twelve equal "Make it yours" cards became four labelled groups with an icon each (Connect it, See it, Run it, Look it up). Zigbee, video, CLI and config reference are now linked from the home page.
- New closing block, "Stuck on something?", with Troubleshooting and Contact.
- Two faults fixed on the way: the "See the dashboard" button was nearly invisible on a light background, and the long command in the terminal block made the page scroll sideways on a phone.
- Checked in light, dark and at phone width. Hover motion is switched off for readers who ask for reduced motion.

## 2026-12-09, evening: French

The owner asked for the docs in French and English (a local developer may read only French), and the same for the device dashboard later.

- Docusaurus i18n is on: `locales: ["en", "fr"]`, English stays the default, a language menu is in the navbar. French lives under `/fr/`.
- French files are in `i18n/fr/`. A page with no French file falls back to the English one, so the site can be translated page by page.
- The home page text moved out of `src/pages/index.tsx` into `src/pages/_home.copy.ts`, one block per language. The page file is layout only.
- Translated so far: home page, navbar, footer, sidebar labels, and eight pages (start here, quickstart, create device, enrol, license, dashboard, connect, sensors). Fourteen pages are still English in the French site.
- Dashboard labels (**License**, **Save Key**, **Zigbee Devices**) are quoted in English inside the French text, because the dashboard itself is English today and so are the screenshots. When the dashboard gets French, the French pages and their screenshots need a second pass.
- The French was written by Claude and has not been reviewed by a French speaker. It needs that before it is published.
- `npm run start` serves one language at a time. Use `npm run start -- --locale fr`, or `npm run build && npm run serve` to get the language menu working across both.

## 2026-12-09: every page in French

- All 22 pages now have a French version in `i18n/fr/`. The pages quote the dashboard's French labels, taken from the dashboard's own French catalog, not translated a second time.
- French headings that other pages link to carry the English anchor, written `\{#anchor}` because the pages are MDX.
- English Live View page corrected: the Video setting to leave alone is "Send as-is". There is no "copy" option.
- Screenshots on the French site still show the English dashboard. Not retaken yet.
- Known gaps in the English pages, not fixed: the robots page lists a menu that no longer matches the robot dashboard, and several label names differ slightly from the dashboard (for example "Scan", "Restart", "DLMS concentrator").
