import {callout, code, table, tabs} from './ui.mjs';

export const store = {
  title: 'Build your own store — rumahl.dev',
  description: 'Understand the three store types, publish an index from HTTPS or GitHub, design the common storefront metadata and add a custom frontend within the store guidelines.',
  slug: 'store',
  active: 'store',
  canonical: '/docs/store/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Build a store</span></div>
<p class="eyebrow">Distribution</p>
<h1>Build your own store.</h1>
<p class="doc-lead">The rumahl Store is source-agnostic. Stores come as API-only sources, sources with their own storefront, or GitHub repositories. Inside rumahl OS, every source uses the same Store frontend; the platform owns verification, installation and device trust.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 24 November 2026</span><span>Store source · storeVersion 1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="model">What a store is</h2>
<p>The native Store app is a trusted first-party shell app at <code>/app/store</code>. It does not trust source metadata as executable content. It fetches a JSON index through the authenticated same-origin bridge, displays the catalogue and installs the signed package the index points to.</p>
${table(['Piece', 'Owner'], [
  ['OS Store frontend', 'rumahl OS shell (the same UI for every source)'],
  ['Custom storefront website', 'Your store, external and optional'],
  ['Catalogue index', 'Your HTTPS source'],
  ['Package URL', 'Your source, normally under the same origin'],
  ['Signature verification', 'The rumahl platform'],
  ['Install consent and journal', 'The rumahl platform'],
  ['Source trust decision', 'The local rumahl account'],
])}
${callout('important', 'The store cannot bypass signatures', 'A source controls metadata and where a package lives. It cannot make an invalid signature valid, skip the install journal or grant a permission.')}

<h2 id="types">1. Choose a store type</h2>
${table(['Store type', 'What it provides', 'Status'], [
  ['API-only', 'An HTTPS JSON index and signed package URLs. No custom storefront.', 'Implemented'],
  ['API + custom storefront', 'The same index plus an external website for discovery. The OS Store remains the shared frontend.', 'Allowed; storefront is external'],
  ['Git repository', 'A GitHub repository with <code>store.json</code>, or a single-app repo with <code>manifest.json</code> and <code>store-package.json</code>.', 'Implemented for GitHub'],
])}
<p><strong>The most important rule:</strong> inside rumahl OS, all stores render through the one Store app. A custom storefront is an additional discovery surface outside the shell. It must not replace the OS Store, hide the source, or bypass signed-package installation. See <a href="/docs/store-guidelines/">Store guidelines</a>.</p>

<h2 id="source">2. Publish the common index</h2>
<p>The shell fetches the index through <code>GET /api/v1/shell/store/fetch?url=…</code>. It allows HTTPS only, rejects credentials and fragments, follows no redirects, has a 15 second timeout and limits the document to 32 MiB.</p>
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
  "apps": [
    {
      "id": "com.example.notes",
      "title": "Notes",
      "version": "1.0.0",
      "summary": "A local-first notes app.",
      "publisher": "Example",
      "packageUrl": "https://store.example/packages/notes.package.json",
      "category": "Productivity",
      "rating": 4.8,
      "downloads": 18400,
      "featured": true,
      "permissions": ["Read personal files", "Show notifications"],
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
<p>This section describes the front page <strong>inside rumahl OS</strong>. It is metadata-driven and shared by every source. A source shapes the editorial composition through optional fields, not injected HTML, CSS or JavaScript:</p>
${table(['Field', 'Effect'], [
  ['<code>description</code> / <code>releaseNotes</code>', 'Longer source copy for detail pages; bounded by the index parser'],
  ['<code>featured: true</code>', 'Preferred for the cover banner and The Edit selection'],
  ['<code>category</code> / <code>categories</code>', 'Category filter and card tags; up to six values'],
  ['<code>rating</code>', 'A number from 0 to 5; chart ordering and metadata'],
  ['<code>downloads</code>', 'A non-negative integer; chart ordering'],
  ['<code>permissions</code>', 'Human-readable source metadata; the signed manifest stays authoritative'],
  ['<code>fullAccess: true</code>', 'Marks an app as full system access and shows a risk warning before install. Use only when true; it is not a grant'],
  ['<code>iconUrl</code> / <code>screenshots</code>', 'Same-origin metadata artwork; up to 8 MiB each'],
])}
${callout('note', 'Optional can be omitted', 'Missing icons and screenshots fall back to generated monogram artwork. Missing featured flags fall back to the download-ranked catalogue. The Store does not invent ratings, downloads or a verified-publisher badge.')}
<p>A custom storefront is not limited to this metadata layout. It is your own website; see the next section.</p>

<h2 id="custom-frontend">Custom storefronts</h2>
<p>A store may have its own website for discovery, editorial content, developer pages or account features. It is a normal website hosted by the store. It is not injected into the OS Store and there is no API that replaces the shell frontend. This is the third store type: <strong>API + custom storefront</strong>.</p>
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
${callout('warning', 'Do not ask users to skip TLS', 'A self-signed local store is a development tool, not a reason to disable verification. The trust prompt is the supported path.')}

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
