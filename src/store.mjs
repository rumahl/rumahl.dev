import {callout, code, table, tabs} from './ui.mjs';

export const store = {
  title: 'Stores, the public store and custom sources — rumahl.dev',
  description: 'Understand the public store at store.rumahl.com, its catalog API and GitHub package source, plus custom store sources and storefronts.',
  slug: 'store',
  active: 'store',
  canonical: '/docs/store/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Build a store</span></div>
<p class="eyebrow">Stores</p>
<h1>The public store and your own source.</h1>
<p class="doc-lead">The public rumahl store is <a href="https://store.rumahl.com/">store.rumahl.com</a>: a storefront and the catalog API at <code>/api/catalog</code> for apps and themes. Package downloads and updates resolve to <a href="https://github.com/rumahl/apps">github.com/rumahl/apps</a>. Inside rumahl OS, every source uses the same Store app; the platform owns verification, installation and device trust.</p>
<div class="doc-meta"><span>15 min read</span><span>Updated 31 December 2026</span><span>OS-owned sources · storeVersion 1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="model">What a store is</h2>
<p>The native Store app is a trusted first-party shell app at <code>/app/store</code>. It does not trust source metadata as executable content. It fetches a JSON index through the authenticated same-origin bridge, displays the catalogue and installs the signed package the index points to.</p>
<p>The public rumahl store separates three jobs:</p>
<ul>
  <li><a href="https://store.rumahl.com/"><strong>store.rumahl.com</strong></a> serves the public storefront and the catalog/communication API used by rumahl OS.</li>
  <li><a href="https://github.com/rumahl/apps"><strong>github.com/rumahl/apps</strong></a> holds the app and theme packages. Downloads and updates resolve here.</li>
  <li><a href="https://github.com/rumahl/store.rumahl.com"><strong>github.com/rumahl/store.rumahl.com</strong></a> is the storefront and API implementation. It is a separate repository from the package repository.</li>
</ul>
<p>The same store lists apps and themes. There is no separate theme marketplace. The public catalog endpoint is <code>https://store.rumahl.com/api/catalog</code>; its package entries point into <code>github.com/rumahl/apps</code> for downloads and updates.</p>
<p>The public storefront uses RWDS; the native Store in rumahl OS uses RUI. Both read the same catalog and the same optional <code>editorial</code> block, so the hero, five featured apps and curated collections are the same product without sharing a visual component implementation.</p>
${table(['Piece', 'Owner'], [
  ['Public storefront and API', 'store.rumahl.com'],
  ['Public app and theme packages', 'github.com/rumahl/apps'],
  ['Store implementation', 'github.com/rumahl/store.rumahl.com'],
  ['OS Store frontend', 'rumahl OS shell (the same UI for every source)'],
  ['Custom storefront website', 'Your store, external and optional'],
  ['Catalogue index', 'The public store API or your HTTPS source'],
  ['Package URL', 'The public package repository or your source'],
  ['Signature verification', 'The rumahl platform'],
  ['Install consent and journal', 'The rumahl platform'],
  ['Source trust decision', 'The rumahl account'],
])}
${callout('important', 'The store cannot bypass signatures', 'A source controls metadata and where a package lives. It cannot make an invalid signature valid, skip the install journal or grant a permission.')}

<h2 id="os-sources">Sources are owned by the OS</h2>
<p>The source list is platform state, not browser state. It is stored per account by the OS and shared by every device signed into that account. The official store is the default until the account saves its own list; a saved list replaces the default and an empty list stays empty.</p>
<ul>
  <li><strong>Settings → Store sources</strong> edits the list. The Store app, the update check and the background scheduler read the same list.</li>
  <li>The scheduler checks enabled sources roughly every six hours, after source changes and after installs. It does not need an open browser.</li>
  <li>App updates use the OS-owned policy: auto-update all apps or selected apps. Updates download and install through platform jobs, so closing the Store window does not cancel them.</li>
  <li>Installs are OS jobs too. The desktop and launcher show a pending tile with an iOS-style progress ring while the package downloads and verifies.</li>
  <li>The public storefront is a Next.js app deployed on Vercel. It reads the catalog at runtime, so publishing an app does not rebuild or redeploy the storefront.</li>
</ul>
<p>Source errors stay visible: an unreachable host, a certificate problem, an HTTP status or an invalid index is reported with the reason instead of hiding the source.</p>

<h2 id="types">1. Choose a store type</h2>
${table(['Store type', 'What it provides', 'Status'], [
  ['Public rumahl store', 'The storefront and catalog API at <code>store.rumahl.com</code>; app and theme packages live in <code>github.com/rumahl/apps</code>.', 'Available'],
  ['API-only', 'An HTTPS JSON index and signed package URLs. No custom storefront.', 'Implemented'],
  ['API + custom storefront', 'The same index plus an external website for discovery. The OS Store remains the shared frontend.', 'Allowed; storefront is external'],
  ['Git repository', 'A GitHub repository with <code>store.json</code>, or a single-app repo with <code>manifest.json</code> and <code>store-package.json</code>.', 'Implemented for GitHub'],
  ['Private homelab store', 'A GitHub repository or LAN HTTPS source that is not offered publicly; own apps, themes, packages and local custom ZIP apps.', 'Supported'],
  ['Community store', 'A GitHub repository with multiple contributors, issue/PR curation and automated validation and catalogue maintenance.', 'Supported; see Build your own store'],
])}
<p><strong>The most important rule:</strong> inside rumahl OS, all stores render through the one Store app. A custom storefront is an additional discovery surface outside the shell. It must not replace the OS Store, hide the source, or bypass signed-package installation. See <a href="/docs/store-guidelines/">Store guidelines</a>.</p>
${callout('note', 'Do not want to run a distribution platform?', 'You do not have to. <a href="/docs/community-store/">Build your own store</a> shows how a single GitHub repository becomes a Community Store or private homelab store with apps, themes and packages, an optional storefront and two separate security pipelines. For local apps without a store at all, <a href="/docs/custom-apps/">custom ZIP apps</a> install directly with explicit consent.')}

<h2 id="source">2. Publish the common index</h2>
<p>The shell fetches the index through <code>GET /api/v1/shell/store/fetch?url=…</code>. It allows HTTPS only, rejects credentials and fragments, follows no redirects, has a 15 second timeout, and parses an index up to 4 MiB (the platform fetch route itself allows up to 32 MiB). Package documents are capped at 44 MiB by the shell.</p>
${tabs([
  {label: 'HTTPS source', language: 'text', filename: 'Settings → Store sources', code: `https://store.example/index.json`},
  {label: 'GitHub source', language: 'text', filename: 'repository spec', code: `github:owner/repo
github:owner/repo@main/catalog
https://github.com/owner/repo/tree/main/catalog

# each resolves to:
https://raw.githubusercontent.com/owner/repo/main/catalog/store.json`},
])}
<p>A GitHub source resolves the repository, ref and optional directory to a raw <code>store.json</code>. Only GitHub is recognized today; other Git hosts are not accepted by the source parser.</p>
<p>A GitHub repository without <code>store.json</code> can still be a single-app source. The shell reads <code>manifest.json</code> for identity and <code>store-package.json</code> for the signed package, which is useful for a repository that ships exactly one app. For a catalogue, publish <code>store.json</code>.</p>
${code('json', `{
  "storeVersion": 1,
  "name": "Example Store",
  "description": "Small local-first apps for the home.",
  "editorial": {
    "hero": {
      "eyebrow": "Featured",
      "title": "A quieter home",
      "summary": "Apps for your home and your work.",
      "cta": "Explore the collection",
      "target": "featured",
      "image": "https://store.example/editorial/hero.webp"
    },
    "featured": ["com.example.notes"],
    "collections": [{
      "id": "home",
      "title": "A better home server",
      "summary": "Core apps for a capable, private home.",
      "category": "All Apps",
      "image": "https://store.example/editorial/collection.webp"
    }]
  },
  "apps": [
    {
      "id": "com.example.notes",
      "title": "Notes",
      "version": "1.0.0",
      "summary": "A local-first notes app.",
      "publisher": "Example",
      "packageUrl": "https://store.example/packages/notes.package.json",
      "sourceUrl": "https://github.com/example/notes",
      "category": "Productivity",
      "rating": 4.8,
      "downloads": 18400,
      "featured": true,
      "permissions": ["Read personal files", "Show notifications"],
      "runtime": "container",
      "lifecycle": "always-on",
      "developer": "Example Project",
      "maintainer": "Example Community",
      "license": "Apache-2.0",
      "ai": false,
      "requires": [{ "appId": "com.rumahl.streaming", "capability": "com.rumahl.streaming.v1", "role": "service", "minVersion": "1.0.0" }],
      "services": [
        {
          "id": "database",
          "image": "docker.io/library/postgres@sha256:…",
          "kind": "postgresql",
          "shareable": true,
          "sharingEnv": {
            "host": "DB_HOSTNAME",
            "port": "DB_PORT",
            "database": "DB_DATABASE_NAME",
            "user": "DB_USERNAME",
            "password": "DB_PASSWORD"
          }
        }
      ],
      "service": { "kind": "postgresql", "isolation": "database" },
      "versionHistory": [
        {
          "version": "1.0.0",
          "publishedAt": "2026-12-04",
          "packageUrl": "https://store.example/packages/notes.package.json",
          "signed": true
        }
      ],
      "iconUrl": "https://store.example/media/notes-icon.png",
      "screenshots": ["https://store.example/media/notes-screen.png"]
    }
  ]
}`, 'index.json')}
<p>A relative <code>packageUrl</code> resolves against the index URL. It must still resolve to HTTPS. App IDs must be valid rumahl app IDs.</p>
${table(['Required field', 'Rule'], [
  ['<code>storeVersion</code>', 'Must be <code>1</code>'],
  ['<code>name</code>', 'Source display name'],
  ['<code>apps[]</code>', 'Array of app entries'],
  ['<code>apps[].id</code>', 'Valid rumahl app ID, identical to the signed manifest'],
  ['<code>apps[].title</code>', 'Non-empty display title'],
  ['<code>apps[].version</code>', 'Package version'],
  ['<code>apps[].packageUrl</code>', 'HTTPS package document, absolute or relative to the index'],
])}
<p>Optional fields are omitted when unknown. Invalid optional metadata is ignored; an invalid required field fails the index.</p>

<h2 id="front-page">3. Design the common front page</h2>
<p>This section describes the front page <strong>inside rumahl OS</strong> and the public storefront. It is metadata-driven and shared by every source. A source shapes the editorial composition through optional fields, not injected HTML, CSS or JavaScript:</p>
${table(['Field', 'Effect'], [
  ['<code>editorial.hero</code>', 'Shared landscape hero: eyebrow, title, summary, CTA label, target and image'],
  ['<code>editorial.featured[]</code>', 'Ordered app ids for the five-card featured row'],
  ['<code>editorial.popular[]</code> / <code>recent[]</code>', 'Ordered app ids for the Popular now and New arrivals rank rows'],
  ['<code>editorial.feature</code>', 'Tinted editorial band: eyebrow, title, summary, CTA, target and app icon ids'],
  ['<code>editorial.collections[]</code>', 'Up to six curated collection cards with title, summary, category and image'],
  ['<code>description</code> / <code>releaseNotes</code>', 'Longer source copy for detail pages; bounded by the index parser'],
  ['<code>featured: true</code>', 'Fallback ordering when a source does not provide shared editorial content'],
  ['<code>category</code> / <code>categories</code>', 'Category filter and card tags; up to six values'],
  ['<code>rating</code>', 'A number from 0 to 5; optional detail metadata'],
  ['<code>downloads</code>', 'A non-negative integer; optional detail metadata'],
  ['<code>sourceUrl</code>', 'Optional HTTPS source repository link shown on the app detail page'],
  ['<code>permissions</code>', 'Human-readable source metadata; the signed manifest stays authoritative'],
  ['<code>developerVerified</code>', 'Maintainer-recorded GitHub account/org check; an identity badge, not a security certification'],
  ['<code>runtime</code> / <code>lifecycle</code>', 'Runtime kind and <code>on-demand</code>/<code>always-on</code> lifecycle from the package'],
  ['<code>services[]</code>', 'Container services the app installs: id, image, <code>kind</code>, <code>shareable</code>, <code>sharingEnv</code> and <code>dependsOn</code>'],
  ['<code>service</code>', 'Provider block for a standalone service app: <code>kind</code> and <code>database</code>/<code>keyspace</code> isolation'],
  ['<code>versionHistory[]</code>', 'Per-release package URL, signature flag and optional <code>publishedAt</code> date'],
  ['<code>fullAccess: true</code>', 'Marks an app as full system access and shows a risk warning before install. Use only when true; it is not a grant'],
  ['<code>requires[]</code>', 'Store dependencies: <code>appId</code>, reserved <code>capability</code>, <code>role</code> (<code>runtime</code>/<code>service</code>/<code>component</code>) and optional <code>minVersion</code>. Discovery metadata only'],
  ['<code>distribution</code>', 'Provenance metadata: <code>bundled</code>, <code>upstream</code> or <code>external</code>, <code>redistribution</code>, vendor source/package/terms and key fingerprint'],
  ['<code>system</code> / <code>alpha</code>', '<code>system</code> marks official system app/service entries (<code>app</code>/<code>service</code>); <code>alpha</code> labels early entries. Only the official store may show system entries'],
  ['<code>ai: true</code>', 'Declares that code/content were created entirely with AI; shown as a provenance badge, not a quality rating'],
  ['<code>infoBox</code> / <code>developerInfo</code>', 'Optional developer-authored detail-page callout: title, safe Markdown body and <code>info</code>/<code>warning</code> tone'],
  ['<code>iconUrl</code> / <code>screenshots</code>', 'Same-origin metadata artwork; up to 8 MiB each'],
])}
${callout('note', 'Optional can be omitted', 'Missing icons and screenshots fall back to generated monogram artwork. A source without <code>editorial</code> gets a derived hero and category collections, and featured flags fall back to the ranked catalogue. The Store does not invent ratings, downloads or a publisher certification. It can show a maintainer-recorded GitHub developer verification separately.')}
<p>A service app is a normal app entry. <code>service</code> marks the package as a shared provider; <code>services[].shareable</code> says whether an app can reuse a provider instead of installing a private copy. The actual choice belongs to the user in the OS install flow, not to the storefront. A storefront may show “what it installs” and whether a container is shareable, but must not claim that a shared install happened.</p>
<p>Release dates live in <code>listing.json</code> under <code>releaseDates</code> and the catalog copies them into <code>versionHistory[].publishedAt</code> as a <code>YYYY-MM-DD</code> value. The date is display metadata; the signed manifest remains authoritative. Apps without a recorded date simply omit the field.</p>
${callout('important', 'Web-only showcase fields', 'The public web storefront also reads <code>showcase</code> and <code>showcaseEditorial</code> for real projects shown as example listings. They are separate from the signed <code>apps</code> array, are labelled as examples and are ignored by the OS installer.')}
<p>A custom storefront is not limited to this metadata layout. It is your own website; see the next section.</p>

<h2 id="storefront">How the storefront works</h2>
<p><code>store.rumahl.com</code> is a server-rendered Next.js storefront. It reads the catalog at request time, so adding an app, release date, theme or service does not require a storefront rebuild.</p>
${table(['Surface', 'Current behaviour'], [
  ['<code>/apps</code>', 'Catalog grouped by category with installable/upcoming filters and A–Z or featured sorting'],
  ['<code>/apps/&lt;id&gt;</code>', 'Detail page with screenshots, release notes, version history, permissions, container services, technical details and install handoff'],
  ['<code>/categories/&lt;slug&gt;</code>', 'Category page with installable apps, upcoming releases and related collections'],
  ['<code>/collections</code>', 'Curated collections and a detail page per collection'],
  ['<code>/themes</code>', 'Theme catalog with mode filters, theme category pages at <code>/themes/categories/&lt;slug&gt;</code> and theme details'],
  ['<code>/services</code>', 'Container services, “what it installs”, provider links and the apps using each service'],
  ['<code>/developers/&lt;slug&gt;</code>, <code>/maintainers/&lt;login&gt;</code>, <code>/publishers/&lt;slug&gt;</code>', 'Grouped listings for a developer, the submitting account and the publisher identity'],
  ['<code>/submit</code>, <code>/report</code>', 'Submission workflow and a report dialog; both link to GitHub or the security contact'],
])}
<p>The primary action is an install handoff to rumahl OS, not an install in the browser. Without a saved device address it asks for the local origin; with one it redirects to <code>/app/store?app=&lt;id&gt;</code> for an app or the theme manager for a theme. The website never verifies, installs or updates a package itself.</p>
<p><code>developer</code>, <code>maintainer</code>, <code>license</code> and <code>distribution</code> separate the software author, package maintainer, licence and vendor origin. <code>upstream</code> and <code>external</code> index metadata is descriptive; the signed package manifest remains authoritative and the platform applies its vendor-signature policy before installing. <code>system</code> entries are accepted only from the official store and installed through the separate system trust path.</p>
<p><code>developerVerified</code> adds a GitHub account and optional organization membership annotation to a listing. The storefront shows it as a developer identity badge. It is not a publisher certification or a security review; see <a href="/docs/certification/#developer-verification">developer verification</a>.</p>
<p>Artwork is served through <code>/media?url=…</code>, restricted to the public package repository and safe image types. The catalog API is <code>/api/catalog</code>; package downloads still resolve to <code>github.com/rumahl/apps</code>. The default raw catalog can lag up to five minutes, or refresh within about one minute when a read-only <code>CATALOG_GITHUB_TOKEN</code> is configured.</p>

<h2 id="custom-frontend">Custom storefronts</h2>
<p>A store may have its own website for discovery, editorial content, developer pages or account features. It is a normal website hosted by the store. It is not injected into the OS Store and there is no API that replaces the shell frontend. This is the <strong>API + custom storefront</strong> store type.</p>
<ul>
  <li>The custom frontend must follow the <a href="/docs/store-guidelines/">Store guidelines</a>.</li>
  <li>It must present the same signed packages and must not offer an unsigned install path.</li>
  <li>It must not imply that it is an official rumahl Store or that rumahl reviewed the app.</li>
  <li>It must state its publisher/source identity and provide a way to report a problem.</li>
  <li>Inside rumahl OS, the source is still browsed and installed through the common Store frontend.</li>
</ul>
<p>The complete requirements — identity, accessibility, privacy, support and the no-unsigned-install rule — are in the <a href="/docs/store-guidelines/">Store guidelines</a>. The implementation guide is <a href="/docs/storefront/">Build a custom storefront</a>.</p>
${callout('important', 'One frontend in the OS', 'A custom storefront is an additional website, not a second Store inside rumahl OS. All configured sources share the same Store UI, search, app detail page and signed install flow.')}

<h2 id="images">4. Images and media</h2>
<p>The shell CSP only permits same-origin images. Source artwork is fetched through <code>GET /api/v1/shell/store/image?url=…</code>. PNG, JPEG, WebP, GIF and AVIF are accepted; invalid optional metadata is ignored, while required fields fail the index.</p>
<ul>
  <li>Use the same HTTPS origin as the index for icons and screenshots.</li>
  <li>Keep art local-first: show the actual app, not a generic mockup.</li>
  <li>Mark screenshots that are illustrative; do not imply a feature the package lacks.</li>
  <li>Use a square icon and a wide first screenshot for the detail hero.</li>
</ul>

<h2 id="trust">5. Certificate trust</h2>
<p>The source bridge uses normal web PKI. If a source presents an untrusted certificate, the Store performs a short TLS probe and returns <code>428 Precondition Required</code> with the host and SHA-256 leaf fingerprint. The user can trust or cancel.</p>
<p>A confirmed certificate is pinned per OS account and host in <code>$RUMAHL_STATE_DIR/app-store-trust.json</code>. Package URLs on the same host use the same decision. If the certificate changes, the next fetch asks again. System-trusted certificates never trigger the prompt.</p>
${callout('warning', 'Do not ask users to skip TLS', 'A self-signed development store is a development tool, not a reason to disable verification. The trust prompt is the supported path.')}

<h2 id="test">6. Test the store locally</h2>
<p>The repository includes a development example store:</p>
${code('bash', `scripts/dev-example-store.sh
# builds and signs example apps, then starts a local HTTPS store`, 'shell')}
<ol>
  <li>Open <strong>Settings → Store sources</strong>.</li>
  <li>Add the local HTTPS URL.</li>
  <li>Confirm the source certificate prompt once.</li>
  <li>Browse Discover, All apps, My apps and a detail page.</li>
  <li>Install one app and verify the signed package and install journal.</li>
  <li>Disable the source and confirm it disappears from the Store navigation.</li>
</ol>

<h2 id="checklist">Store source checklist</h2>
<ul>
  <li><code>storeVersion: 1</code> and valid app IDs.</li>
  <li>Every <code>packageUrl</code> is HTTPS and serves a signed package, including GitHub raw URLs.</li>
  <li>A custom storefront links to the same signed packages and never replaces the OS Store.</li>
  <li>Icons and screenshots use the same origin and a supported image type.</li>
  <li>Featured entries are real; do not invent ratings or downloads.</li>
  <li>Permissions metadata matches the signed manifest or is omitted.</li>
  <li>Source errors remain visible; the Store does not hide an unavailable source.</li>
  <li>Installation remains on the signed-package path.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/storefront/">Build a custom storefront</a> — the external website contract.</li>
  <li><a href="/docs/store-example/">A complete store source</a> — signed packages, index and deployment.</li>
  <li><a href="/docs/store-guidelines/">Store guidelines</a> — rules for custom frontends and metadata.</li>
  <li><a href="/docs/publish/">Publish an app</a> — package, metadata and review.</li>
  <li><a href="/docs/certification/">Certification and trust</a> — what is verified today.</li>
  <li><a href="/docs/app-packages/">App packages</a> — the signed manifest.</li>
</ul>
</div>`,
};
