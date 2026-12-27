# rumahl.dev

Developer documentation and API reference for rumahl OS. This is a static,
self-contained site: no framework runtime, no package build step and no
request-time server.

## Run locally

```sh
pnpm build       # or: node build.mjs
pnpm preview     # builds, then serves on the first free port from 4300
```

Open the URL printed by the preview command (usually <http://127.0.0.1:4300>). If that port is busy, the preview server automatically tries the next one. Re-run `node build.mjs` after editing content.

## Design

The shell follows the layout language of the rumahl Design microsite
(`rumahl.com/design`) with a blue RWDS theme: blue wayfinding accent,
blue-tinted neutrals and the same flat page headers, section rhythm and
surfaces. Documentation pages use a Shopify-style reading frame with a
persistent section sidebar, a white article surface and an on-this-page rail.

`assets/rwds-tokens.css` and `assets/rwds.css` stay byte-for-byte synced with
rumahl.com. The blue palette is a semantic-role override in `assets/site.css`;
it does not fork component CSS.

## Documentation areas

The home page is a developer portal: choose Apps, Stores, Themes or Integrations,
start the local shell, compare runtimes and jump into task recipes or reference
tables. The docs are split into four product areas, each with its own landing
page, plus two cross-cutting entry points:

- **Apps** — build, package, host, connect, API and SDKs.
- **Guides** — task-oriented how-to guides with copyable code: send
  notifications, save settings and secrets, call a service over HTTP and share
  data between apps.
- **Reference** — fast lookup tables for bridge methods, permission IDs, HTTP
  route groups, manifest fields, limits and error codes, linking to the full
  API, bridge and package reference pages.
- **Stores** — sources, custom storefronts, publishing and trust.
- **Themes** — RUI tokens, authoring, parameters, packaging and install.
- **Platform** — architecture, identity, data and shell contracts.
- **rumahl OS** — the user guide for setup, desktop, built-in apps, Store,
  recovery and updates.

The docs start page lives at `/docs/` and is reached from the top navigation
or the footer. Each area has its own scoped sidebar; guide and reference pages
also expose quick links to both hubs. Changelog keeps its own sidebar and
category filters. API, bridge and SDK docs belong to the Reference group.

The SDK page documents the three public npm packages (`@rumahl/ui`,
`@rumahl/bridge-client`, `@rumahl/contracts`) and the workspace-only shell and
SSR packages. It notes the registry versions and the fact that the local
checkout can be ahead of the published tarballs.

Apps and Themes document a local-assets-first policy: bundle CSS, JavaScript,
fonts, icons and images in the package or theme instead of loading them from a
CDN. Apps that need an external service or account must disclose the feature,
the dependency and what still works without it. Themes must render without the
network; the theme package has no remote asset field.

Small inline SVG graphics use a crisp pixel style in the blue theme. The same
pixel grid is used for functional icons, detailed area illustrations and a subtle
checker/dither pattern in page headers and section heroes. The start page, docs overview, area pages and selected guides use full scenes,
including a workbench, notes, setup, request path, catalog, appearance, library,
packages and changelog. Both icons and scenes read RWDS semantic roles; no component
tokens or visual values are forked.

Every area landing page carries its own Dos and don'ts section, with one
pixel scene and a green Do / red Don't card per rule. There is no central
rules page.

## Deploy

This is a fully static site. Run `node build.mjs`, then publish the repository
root. There is no server runtime, environment variable or database.

Vercel: import `rumahl/rumahl.dev`. `vercel.json` runs the build into `dist/`
and keeps trailing slashes.

Cloudflare Pages (or any static host):

- Build command: `node build.mjs`
- Output directory: `.` (the repository root)
- Custom domain: `rumahl.dev`

The build writes `index.html`, the `docs/` and `changelog/` pages, `404.html`,
`robots.txt`, `sitemap.xml`, the search index and the `llms*.txt` files. Re-run
it after editing content; do not edit generated HTML by hand.

## Structure

- `build.mjs` — writes the HTML, search index, sitemap and robots file
- `src/layout.mjs` — header, sidebar, footer, search dialog and page shell
- `src/home.mjs`, `src/docs-index.mjs` — the developer portal and docs hub
- `src/guides.mjs`, `src/notifications.mjs`, `src/settings-secrets.mjs`,
  `src/network-requests.mjs`, `src/app-to-app.mjs` — task-oriented guides
- `src/reference.mjs` — the reference lookup hub
- `src/*.mjs` — remaining page content
- `src/pixel-art.mjs` — the 56×42 pixel-art illustrations used by the large scenes
- `src/changelog.mjs` — the dedicated `/changelog/` page with its own sidebar and filters
- `src/rules.mjs` — the green Do / red Don’t rule cards used on each area page
- `src/agents.mjs` — the agent guide and Markdown source
- `assets/rwds-tokens.css`, `assets/rwds.css` — the RWDS design system, synced from rumahl.com
- `assets/site.css` — the developer-site layout layer, built on RWDS tokens
- `scripts/sync-rwds.sh` — refresh RWDS from the rumahl.com checkout
- Content-hashed CSS/JS URLs — each build gets a new `?v=` value so browsers do not keep stale styles or scripts
- `assets/site.js` — theme, search, copy, tabs, mobile navigation and scrollspy
- `assets/inter.woff2`, `assets/jetbrains.woff2`, `assets/pixelify-sans-500.woff2` — self-hosted type
- `assets/pixelify-sans-OFL.txt` — Pixelify Sans license
- `assets/favicon.png` — blue pixel tile with a white pixel r
- `llms.txt`, `llms-full.txt`, `docs/ai.md` — generated LLM documentation
- `docs/` — generated pages

## Deployment

The output is plain HTML, CSS, JS and fonts. Upload the repository root to any
static host; `docs/<slug>/index.html` resolves to `/docs/<slug>/`. Generate the
search index and sitemap with `node build.mjs` before publishing.

Discourse and live request-time APIs are intentionally not part of this site.
