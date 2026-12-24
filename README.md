# Caytu device docs

Public documentation for putting a device on the Caytu stack, both product
lines, built with [Docusaurus](https://docusaurus.io).

It covers the whole path: creating the device on the platform, running the
enrolment link on the box, activating the license with an organization access
key, and configuring everything from the device dashboard.

The audience is anyone outside Caytu with their own hardware. Nothing internal
belongs in it.

## Local development

```bash
npm install
npm run start        # dev server on :3000, hot reload
npm run build        # production build into build/
npm run serve        # serve the production build
```

Node 20 or newer.

## Layout

```
src/pages/index.tsx   the landing page, a custom React page
src/css/custom.css    colours, type, top bar, menu, article
src/components/Shot   a screen with numbered markers and the lines under it
src/components/Cards  links with a picture on top
src/data/shots.json   every marked picture, and where its markers sit
src/data/tutorials.ts the videos on the Tutorials page
src/clientModules/    click a plain picture to open it full screen
src/theme/            makes Shot, Cards and Card usable in any page
docs/                 the documentation, served under /docs
  index.mdx           start here
  quickstart.mdx      the whole path in fifteen minutes
  create-device.mdx enroll.mdx license.mdx              set up
  dashboard.mdx connect.mdx sensors.mdx zigbee.mdx own-device.mdx
  video.mdx cameras.mdx live-view.mdx
  integrations.mdx middleware.mdx
  assistant.mdx alerts.md people.mdx updates.mdx       configure
  robots.mdx          what differs on the robotics line
  reference/          CLI, files and ports, troubleshooting
static/img/
  logo.png            navbar logo, dark mode
  logo-light.png      navbar logo, light mode, dark ink
  guide/              marked captures of the platform and Caytu Client
  screens/            captures of the device dashboard
  product/            product imagery from caytu.ai
```

Docs are served under `/docs`, and `/` is the landing page. A new page needs an
entry in `sidebars.ts`.

## Picture guides

People follow pictures more than text, so a guide is a series of `Shot`:

```mdx
<Shot name="device-1-identity" alt="Step 1 of the form">

1. Give it a name.
2. Choose **IoT Device**.

</Shot>
```

`name` is an entry in `src/data/shots.json`. Each marker is
`[left, top, width, height]`, in percent of the picture, so nothing is drawn on
the image itself. The list needs one line per marker. `use={[2]}` shows only some
of them, and `size="small"` suits a dialog. A French page takes the French
picture when there is one.

Captures use invented data only: no customer, no price, no real address, no key.

## Menus

Each product is a tab in the top bar with its own menu, in `sidebars.ts`. A page
lives in one menu. Another menu can point to it with `ref`.

## Tutorials

The **Tutorials** tab shows the videos listed in `src/data/tutorials.ts`. Upload
the video to YouTube, then add its id and its title in both languages. While the
list is empty, the page says videos are coming and points to the picture guides.

## Styling

The palette comes from [caytu.ai](https://caytu.ai), which writes it in oklch.
The sRGB values are documented at the top of `src/css/custom.css`. Type is
Exo 2 on the landing page, as on the site, and Inter on the docs pages. Dark is
the default colour mode.

The page furniture is a small set of classes, all defined in that one file:
`lede`, `eyebrow`, `cy-grid` with `cy-grid-2` or `cy-grid-3`, `cy-card`,
`cy-card--media` with `cy-media`, `need` with `chip`, `shot`, `terminal`,
`hero`, `lane`, `section`, `btn`. Prefer one of these over new CSS.

## Screenshots

`static/img/screens/` holds dashboard captures, 2560px wide so they stay
readable when a reader opens one. Click any image on the site to see it full
screen; that is `src/clientModules/imageZoom.ts`, no plugin.

They were taken against a local dashboard started from the CLI source with a
throwaway config, on 127.0.0.1, with an invented site name, so no real device or
site appears in them. Pages that would otherwise be empty were given stand-in
services to read from: a stream-controller stub on `:8766`, a player on `:1984`
serving synthetic camera footage, and a one-file MQTT broker on `:1883` holding
a canned retained tree, and an OpenAI-compatible model endpoint on `:11500` that
answers from a script. An empty page makes an accurate and useless screenshot.
The capture itself runs through Playwright driving the installed Chrome:

```python
browser = playwright.chromium.launch(executable_path="/usr/bin/google-chrome")
page = browser.new_page(viewport={"width": 1280, "height": 860}, device_scale_factor=2)
```

`device_scale_factor=2` is what makes them legible. A capture of a wide browser
window scaled down to fit is not.

Check a new capture before committing it. Broker hosts, thing names, topics and
account names are what leak, and some of them arrive as placeholder text rather
than as values, so read the fields that look empty too. Crop the empty space at
the bottom of the window, and quantize to around 200 colours: a UI screenshot
loses nothing and gets about three times smaller.

## Writing

- One Markdown or MDX file per page, ordered by `sidebar_position`, listed in
  `sidebars.ts`.
- MDX for any page with an image: absolute image paths are not rewritten for the
  site's `baseUrl`, so use `useBaseUrl`.
- Admonition titles need the bracket form, `:::danger[Title]`. The space form is
  not parsed and renders as literal text without failing the build.
- Explicit heading ids (`## Title {#id}`) do not work; `{...}` is read as an MDX
  expression. The auto-generated slugs are the anchors.
- Keep `<p className="lede">` on one line. A multi-line JSX paragraph gets
  markdown-parsed inside and breaks the HTML minifier.
- Builds run with `onBrokenLinks` and `onBrokenAnchors` set to `throw`, so a bad
  internal link fails the build rather than shipping.
- Short pages. Say what to do, show it, move on.

## Deploying

The site is fully static.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `build` |
| Node version | 20 or newer |

### GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.
Enable it under **Settings → Pages → Source → GitHub Actions**.

For a custom domain, set both of these in the workflow and add the CNAME at the
DNS provider:

```
DOCS_URL=https://docs.caytu.ai
DOCS_BASE_URL=/
```
