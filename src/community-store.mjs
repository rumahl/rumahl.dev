import {callout, code, icon, pixelScene, table} from './ui.mjs';

export const communityStore = {
  title: 'Build your own community or private store — rumahl.dev',
  description: 'Turn a GitHub repository into a working rumahl Community Store or private homelab store: store.json, packages, themes, optional storefront, community curation and two separate security pipelines.',
  slug: 'community-store',
  active: 'community-store',
  canonical: '/docs/community-store/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/stores/">Stores</a><span>/</span><span>Build your own store</span></div>
<p class="eyebrow">Stores · community &amp; homelab</p>
<h1>Build your own store from a GitHub repository.</h1>
<p class="doc-lead">A store is an HTTPS JSON index and signed packages — not a complete distribution platform. Start with one GitHub repository for a public community store or a private homelab store with your own apps, themes and packages. Add a storefront later if you want one; rumahl OS already provides the Store client.</p>
<div class="doc-meta"><span>14 min read</span><span>Updated 31 December 2026</span><span>GitHub source · store.json · optional storefront</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<div class="guide-art">${pixelScene('stores', 576)}</div>

<h2 id="why">Why a repository is enough</h2>
<p>Inside rumahl OS every source uses the same Store app. A source only has to provide a catalogue index and package documents. The platform verifies signatures, asks for permissions, runs installs and updates, and keeps the install journal. You do not build a storefront, account system, checkout or updater for the Store to work.</p>
<p>That makes a store practical in two very different situations:</p>
${table(['Store', 'Who it is for', 'Where it lives', 'What it distributes'], [
  ['<strong>Private homelab store</strong>', 'You and your household; your own apps, themes and packages — public visibility is optional and often not wanted.', 'A GitHub repository (public/unlisted for the GitHub source, or self-hosted HTTPS on your LAN for a strictly private source).', 'Own signed apps, themes and packages; internal tools can also be installed locally as consented custom ZIPs.'],
  ['<strong>Community store</strong>', 'A public community that curates apps and themes together and wants thin maintenance.', 'A GitHub repository with contributions, validation workflows and optional storefront.', 'Community-submitted signed apps, themes and optional editorial collections.'],
])}
<p>Neither is the official <code>store.rumahl.com</code> frontend. The public store remains the default curated source; a community or private store is an additional source the user adds explicitly in <strong>Settings → Store sources</strong>. The Store UI and trust model stay the same.</p>
${callout('important', 'A source is not a new platform', 'You publish metadata and package documents. The OS Store still verifies package signatures and payload digests, asks for permissions, records operations and updates only with the account and source trust decisions in place.')}

<h2 id="quickstart">1. Create the repository</h2>
<p>Create a GitHub repository — public for a community store, or public/unlisted for a homelab store used with the GitHub source. This is the smallest working layout:</p>
${code('text', `my-store/
├── store.json                         # catalogue index (source contract)
├── packages/
│   └── com.example.notes/
│       └── 1.0.0.package.json         # package document (base64 files)
├── theme-packages/
│   └── com.example.ocean/
│       └── 1.0.0.theme.json           # optional theme package
├── media/
│   ├── notes-icon.png
│   ├── notes-screen.png
│   └── ocean-preview.png
└── site/                              # optional custom storefront
    └── index.html`, 'minimal store repository')}
<p>Commit <code>store.json</code>, the package documents and the media. No server, database or build service is required for this minimal store. GitHub serves the raw files and the rumahl OS Store resolves them directly.</p>

<h2 id="index">2. Write store.json</h2>
<p>A GitHub source resolves to <code>store.json</code> at the repository root or in a directory:</p>
${code('text', `github:owner/repo
github:owner/repo@main/catalog
https://github.com/owner/repo/tree/main/catalog

# each resolves to the raw store.json in that directory`, 'source addresses')}
${code('json', `{
  "storeVersion": 1,
  "name": "Home Lab Store",
  "description": "Private apps and themes for my home.",
  "apps": [
    {
      "id": "com.example.notes",
      "title": "Notes",
      "version": "1.0.0",
      "summary": "A local-first notes app for my household.",
      "publisher": "Example Home",
      "packageUrl": "packages/com.example.notes/1.0.0.package.json",
      "category": "Productivity",
      "iconUrl": "media/notes-icon.png",
      "screenshots": ["media/notes-screen.png"]
    }
  ],
  "themes": [
    {
      "id": "com.example.ocean",
      "title": "Ocean",
      "version": "1.0.0",
      "summary": "A calm blue theme for dim rooms.",
      "author": "Example Home",
      "packageUrl": "theme-packages/com.example.ocean/1.0.0.theme.json",
      "modes": ["light", "dark"],
      "categories": ["Colour"],
      "iconUrl": "media/ocean-preview.png"
    }
  ]
}`, 'store.json')}
${table(['Field', 'Requirement'], [
  ['<code>storeVersion</code>', 'Must be <code>1</code>.'],
  ['<code>name</code>', 'Non-empty source display name.'],
  ['<code>apps[]</code>', 'Array of app entries; at most 256.'],
  ['<code>apps[].id</code> / <code>version</code> / <code>packageUrl</code>', 'Valid app ID, package version and HTTPS package document (absolute or relative to the index).'],
  ['<code>apps[].title</code>', 'Non-empty display title.'],
  ['<code>themes[]</code>', 'Optional array; each entry needs an id, title and HTTPS <code>packageUrl</code>. Themes are shown in the Store discovery area alongside apps.'],
  ['<code>editorial</code>', 'Optional hero, featured ids, popular/recent ids and collections. Without it the Store derives a simple layout.'],
])}
<p>Relative package and media URLs are the easiest way to keep a repository portable: they resolve against the index location on GitHub raw or your HTTPS host. Cross-origin media is rejected by the image bridge, so keep artwork next to the index.</p>

<h2 id="packages">3. Build package documents</h2>
<p>A package document is a small JSON envelope with the signed package files encoded as base64:</p>
${code('json', `{
  "packageVersion": 1,
  "files": [
    { "path": "package.json", "content": "<base64>" },
    { "path": "package.sig.json", "content": "<base64>" },
    { "path": "frontend/index.html", "content": "<base64>" },
    { "path": "frontend/main.js", "content": "<base64>" }
  ]
}`, 'packages/com.example.notes/1.0.0.package.json')}
<p>A theme package document is the inlined <code>theme.json</code> (tokens, optional CSS/code and optional preview). See <a href="/docs/themes/packages/">Theme packages</a> for its shape.</p>
<p>Build and sign an app with the standalone <code>rumahl-package</code> binary from the <a href="https://github.com/rumahl/rumahl-package/releases">rumahl-package releases</a>:</p>
${code('bash', `rumahl-package keygen \\
  --key-id home-2026-1 --publisher com.example \\
  --keystore ~/keys/home-2026-1.json

rumahl-package sign \\
  --package dist/notes \\
  --manifest manifest.template.json \\
  --keystore ~/keys/home-2026-1.json

node scripts/package-document.mjs dist/notes > \\
  packages/com.example.notes/1.0.0.package.json`, 'sign and package')}
${code('js', `import {readdir, readFile} from "node:fs/promises";
import {join, relative} from "node:path";

const root = process.argv[2];
async function walk(directory) {
  const entries = await readdir(directory, {withFileTypes: true});
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else files.push(path);
  }
  return files;
}
const files = [];
for (const path of (await walk(root)).sort()) {
  files.push({
    path: relative(root, path).split("\\\\").join("/"),
    content: (await readFile(path)).toString("base64"),
  });
}
process.stdout.write(JSON.stringify({packageVersion: 1, files}) + "\\n");`, 'scripts/package-document.mjs')}
${callout('note', 'Trust for private packages', 'A signed package is checked against the device package trust store. A private store can use packages signed by a key already trusted on the device; a custom-built device image can include your own key with <code>build.sh --trust-store</code>. For a stock device, local unsigned custom apps can be installed explicitly from a ZIP in Store → Installed Apps → Install ZIP (see <a href="/docs/custom-apps/">Custom apps</a>). A custom store source cannot add publisher keys to the device trust store by itself.')}

<h2 id="private">4. Use it as a private homelab store</h2>
<ol>
  <li><strong>Publish the repository.</strong> A public or unlisted GitHub repository works with <code>github:owner/repo</code>. A private GitHub repository is not readable through the unauthenticated raw GitHub source; for a truly private store, serve the same directory over HTTPS on your LAN and pin its certificate when rumahl OS asks.</li>
  <li><strong>Add the source.</strong> In rumahl OS open <strong>Settings → Store sources</strong>, add <code>github:owner/repo</code> or your HTTPS <code>store.json</code> URL, enable it and refresh the Store.</li>
  <li><strong>Add your apps and themes.</strong> Signed apps appear under All apps; themes appear in the Store discovery area. Theme packages can also be installed directly from <strong>Settings → Display → Themes → Install theme</strong>.</li>
  <li><strong>Keep it private.</strong> Do not submit the repository to the public store and do not add the source to devices you do not control. Users removing the source lose access to its catalogue; already installed apps stay until uninstalled.</li>
</ol>
${callout('note', 'Homelab pattern', 'For a household, keep the repository small: one folder per app and theme and a <code>store.json</code> generated or committed on each release. Store sources install signed packages; optional internal unsigned tools are installed locally from a custom ZIP in Store → Installed Apps, not through the store index. You do not need editorial metadata, public ratings or a custom storefront for a private store to be useful.')}

<h2 id="community">5. Grow it into a community store</h2>
<p>A community store adds contributions and curation on top of the same contract. Contributors should not need to understand the mirror, package document or catalogue paths; they submit an app or theme, and automation prepares the pull request.</p>
<p>The public <a href="https://github.com/rumahl/apps">rumahl/apps</a> repository is the working reference implementation. It uses issue forms for submissions, a repository bot, validation, an automated catalog, automatic upstream updates, health checks, security advisories and bot maintenance commands. Fork the repository or copy the pattern for your own catalogue, then replace the names, trust root and signing keys with your own.</p>
${table(['Community job', 'Automation in the reference repository', 'What you configure'], [
  ['Submissions', 'Issue form for apps and themes; the bot fills listing, manifest and first package for container apps.', 'Issue templates, maintainers and CODEOWNERS.'],
  ['Catalogue generation', 'On every merge to main, build package documents, store.json, detail files and catalog versions; commit them back as the bot.', 'Your raw base URL, store name and repository.'],
  ['Validation', 'Schema, signatures, digests, package limits, forbidden private keys and theme self-containment on every pull request.', 'Your validation workflow and required check.'],
  ['Curation', 'Community maintainers decide admission; new app IDs need a tested approval tied to the exact commit.', 'Maintainer roles, labels and community rules.'],
  ['Maintenance', 'Upstream releases, package updates, advisory syncs, store health checks and stale cleanup run on schedules or dispatches.', 'Release bot identity, source repository allowlist and secrets.'],
  ['Trust', 'Publisher key registrations, trust-store signing and revocations are separated from ordinary app PRs.', 'Your own root key and security review process.'],
])}
${callout('important', 'Community decides, automation carries out', 'The community and its curators decide what belongs in the catalog. The repository automation carries out validation, packaging, signing and catalogue maintenance for accepted apps. Maintenance work stays roughly constant per release instead of growing with every hand edit — that is what lets a community store scale.')}

<h2 id="pipelines">6. Split security into two pipelines</h2>
<p>Do not mix fast automated integrity checks with privileged trust decisions in one workflow. Use two separate pipelines with separate permissions and reviewers:</p>
${table(['Pipeline', 'Runs on', 'What it checks', 'Permissions'], [
  ['<strong>1 · Automated integrity</strong>', 'Every pull request and submission; untrusted code never gets secrets.', 'Manifest and listing schema, package signatures, every payload SHA-256 and size, package limits, forbidden keys/traversal/symlinks, theme self-containment, deterministic package documents, catalog build and tests.', 'Read-only. No signing key, no trust-store write.'],
  ['<strong>2 · Security &amp; trust review</strong>', 'Changes to trust keys, publisher registrations, revocations, release tooling, workflows or store configuration; new app admission; security advisories.', 'Publisher identity and proof of possession, key rotation/revocation, permission and network scope, data-flow and capability review, new app install/test in rumahl OS, security issue and removal handling.', 'Maintainer approval and <code>security-approved</code> label; base-branch workflow code only; signing secrets isolated.'],
])}
<p>This is how the public store workflow is divided: <code>Validate submissions</code> is the automatic read-only integrity pipeline, while <code>App admission</code> and the separate <code>security-approved</code> gate cover testing, trust material, tooling and incident changes. Keep the same split when you fork the pattern. The workflows below are illustrative; adapt the script paths and branch names to your repository, and keep the real validator scripts from <code>rumahl/apps</code> or your own reviewed copy as the source of truth.</p>
${code('yaml', `# .github/workflows/validate.yml — pipeline 1, safe on forks
name: Validate store
on: [pull_request, workflow_dispatch]
permissions:
  contents: read
jobs:
  integrity:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: {fetch-depth: 0}
      - uses: actions/setup-node@v4
        with: {node-version: 22}
      - name: Reject generated files in pull requests
        if: github.event_name == 'pull_request'
        run: |
          git fetch origin "\${{ github.base_ref }}" --depth=1
          ! git diff --name-only "origin/\${{ github.base_ref }}...HEAD" | grep -E '^(store\\.json|catalog/|packages/|theme-packages/)'
      - name: Validate packages, signatures, listings and themes
        run: node scripts/validate.mjs
      - name: Test updater and import helpers
        run: node --test scripts/*.test.mjs`, 'pipeline 1 · automatic integrity')}
${code('yaml', `# .github/workflows/security-review.yml — pipeline 2 gate, privileged changes only
name: Security review gate
on:
  pull_request:
    paths:
      - "trust/**"
      - "publishers/**"
      - "scripts/**"
      - ".github/workflows/**"
      - "store.config.json"
permissions:
  contents: read
  pull-requests: read
jobs:
  security-gate:
    runs-on: ubuntu-latest
    steps:
      - name: Require explicit security approval
        env:
          LABELS: \${{ join(github.event.pull_request.labels.*.name, ',') }}
        run: |
          case ",\${LABELS}," in
            *,security-approved,*) echo "Security review recorded by a maintainer." ;;
            *) echo "::error::A maintainer must review keys, permissions and tooling, then add the security-approved label."; exit 1 ;;
          esac
      # Privileged verification is a separate protected job on the base branch.
      # Never check out fork code into a job that can read signing secrets.`, 'pipeline 2 · security & trust gate')}
<p>This gate proves only that a maintainer recorded <code>security-approved</code>. The privileged follow-up runs from the trusted base branch (for example a maintainer command workflow that reads labels, changed paths and the exact commit SHA) and verifies publisher proofs with <code>verify-publisher-registration.mjs --file REQUEST.json</code>, then <code>verify-store-trust.mjs</code> and <code>verify-catalog.mjs</code>. Signing and trust-store writes stay in protected jobs with secrets that fork pull requests never receive.</p>
${callout('warning', 'Never let untrusted PR code reach signing secrets', 'Pipeline 1 runs read-only against the pull request checkout. Pipeline 2 runs only trusted base-branch workflow code and requires a maintainer decision. Signing and catalog keys belong to protected jobs, never to a fork-triggered job and never to a public submission.')}

<h2 id="storefront">7. Add a storefront — optional</h2>
<p>The Store inside rumahl OS already renders your catalogue. A custom storefront is for discovery outside the OS, on a normal website. You can add it whenever you want, or never.</p>
${table(['Option', 'Effort', 'How'], [
  ['No storefront', 'None', 'Users add the source URL in Settings → Store sources; the OS Store shows apps, themes, search and details.'],
  ['Static storefront in the same repo', 'Low', 'Add <code>site/index.html</code> that fetches <code>store.json</code> and renders it with <code>textContent</code>; GitHub Pages can host it from <code>site/</code>. See <a href="/docs/storefront/">Build a custom storefront</a>.'],
  ['Self-hosted or forked storefront', 'Medium', 'Fork or self-host <a href="https://github.com/rumahl/store.rumahl.com">rumahl/store.rumahl.com</a>, set <code>CATALOG_URL</code> to your raw <code>store.json</code> and <code>STORE_SOURCE_URL</code> to your source, and replace the name and branding with your store’s own. Do not present it as the official rumahl store.'],
])}
<p>A storefront must follow the <a href="/docs/store-guidelines/">Store guidelines</a>: it is a discovery surface, never a second installer. It cannot add the source to a device, bypass signatures or grant permissions. The reliable flow is always: copy the source URL, add it in Settings → Store sources, then install in the Store. The reference storefront can hand off to the OS Store at <code>/app/store?app=&lt;id&gt;</code> when the user has saved their device address, but it never installs a package directly.</p>

<h2 id="custom-apps">8. Custom apps and local packages</h2>
<p>Not every app needs to be in a store. rumahl OS can install a local app ZIP directly from <strong>Store → Installed Apps → Install ZIP</strong> or with <code>rml install --file PATH --allow-unsigned</code>. This is the shortest path for a homelab tool, an in-development app or a private custom app; see <a href="/docs/custom-apps/">Custom apps and local ZIP installs</a>.</p>
<ul>
  <li><strong>Local custom apps</strong> are installed with explicit consent, show an unverified warning, keep ordinary runtime isolation and permissions, and cannot declare privileged system packages.</li>
  <li><strong>Store apps</strong> come from a source index and are verified as signed packages against the device trust store. A custom source cannot bypass that check.</li>
  <li><strong>Themes</strong> install as JSON or ZIP theme packages from settings or appear through a store source’s <code>themes[]</code> catalogue.</li>
</ul>

<h2 id="hosting">9. GitHub source or HTTPS host</h2>
${table(['Hosting', 'Index URL', 'Good for'], [
  ['GitHub repository', '<code>github:owner/repo</code>', 'Public/unlisted community stores and simple homelab stores. Resolves <code>raw.githubusercontent.com/owner/repo/main/store.json</code>.'],
  ['GitHub subdirectory', '<code>github:owner/repo@main/catalog</code>', 'Keeping the store under <code>catalog/</code> in an existing project repository.'],
  ['HTTPS static host', '<code>https://store.example/store.json</code>', 'Own domain, Cloudflare Pages/Netlify/GitHub Pages, or a private LAN HTTPS server. No redirects; valid certificate or explicit pin.'],
  ['GitHub Pages', '<code>https://owner.github.io/repo/store.json</code>', 'Repository plus static storefront in one place. Keep package and media paths relative.'],
])}
<p>rumahl OS fetches indexes through the authenticated store bridge: HTTPS only, no credentials or fragments, no redirects, 15-second timeout and a 4 MiB index limit. Raw GitHub package URLs are supported; package documents and artwork should stay on the same host as the index or the GitHub raw origin.</p>

<h2 id="checklist">Publish checklist</h2>
<ul>
  <li>Repository has a valid <code>store.json</code> with <code>storeVersion: 1</code>, app IDs matching signed manifests and HTTPS relative/absolute package URLs.</li>
  <li>Every package document contains the exact signed manifest, optional signature and payload bytes; private keys and tokens are never committed.</li>
  <li>The source is reachable without authentication through GitHub raw or public HTTPS; a private GitHub repository uses a LAN HTTPS source instead.</li>
  <li>Pipeline 1 validates every contribution read-only; pipeline 2 gates trust, keys, tooling and admissions separately.</li>
  <li>No claim of official, certified, reviewed by rumahl or a support promise is added to a private or community store.</li>
  <li>Optional storefront follows the guidelines, identifies the store honestly and never offers a direct install path.</li>
  <li>A release, removal and key-revocation procedure is written down before the first public submission.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/store/">Store contract</a> — every index field, source type and front-page contract.</li>
  <li><a href="/docs/storefront/">Custom storefront</a> — the external website contract and install handoff.</li>
  <li><a href="/docs/store-guidelines/">Store guidelines</a> — rules for every source and storefront.</li>
  <li><a href="/docs/review/">Review &amp; release</a> — the two security pipelines in the publisher workflow.</li>
  <li><a href="/docs/custom-apps/">Custom apps</a> — local ZIP packages, unsigned consent and icon handling.</li>
  <li><a href="https://github.com/rumahl/apps">rumahl/apps</a> — the public reference repository and workflow automation.</li>
</ul>
</div>`,
};
