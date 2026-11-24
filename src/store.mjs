import {callout, code, table} from './ui.mjs';

export const store = {
  title: 'Build your own store — rumahl.dev',
  description: 'Create an HTTPS app-store source, design its front page with source-owned metadata, and test installation through the signed-package path.',
  slug: 'store',
  active: 'store',
  canonical: '/docs/store/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Build a store</span></div>
<p class="eyebrow">Distribution</p>
<h1>Build your own store.</h1>
<p class="doc-lead">The rumahl Store is source-agnostic. A store is an HTTPS JSON index plus signed package URLs. You control its catalogue and front-page metadata; the platform owns verification, installation and device trust.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 24 November 2026</span><span>Store source · storeVersion 1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="model">What a store is</h2>
<p>The native Store app is a trusted first-party shell app at <code>/app/store</code>. It does not trust source metadata as executable content. It fetches a JSON index through the authenticated same-origin bridge, displays the catalogue and installs the signed package the index points to.</p>
${table(['Piece', 'Owner'], [
  ['Storefront UI', 'rumahl OS shell'],
  ['Catalogue index', 'Your HTTPS source'],
  ['Package URL', 'Your source, normally under the same origin'],
  ['Signature verification', 'The rumahl platform'],
  ['Install consent and journal', 'The rumahl platform'],
  ['Source trust decision', 'The local rumahl account'],
])}
${callout('important', 'The store cannot bypass signatures', 'A source controls metadata and where a package lives. It cannot make an invalid signature valid, skip the install journal or grant a permission.')}

<h2 id="source">1. Publish an HTTPS index</h2>
<p>Serve JSON from an HTTPS origin. The shell fetches it through <code>GET /api/v1/shell/store/fetch?url=…</code>; the connection allows HTTPS only, rejects credentials and fragments, follows no redirects, has a 15 second timeout and limits the document to 32 MiB.</p>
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

<h2 id="front-page">2. Design the storefront front page</h2>
<p>The Store’s front page is metadata-driven, not custom HTML. A source cannot inject JavaScript, CSS or arbitrary layout. It shapes the editorial composition through optional fields:</p>
${table(['Field', 'Effect'], [
  ['<code>featured: true</code>', 'Preferred for the cover banner and The Edit selection'],
  ['<code>category</code> / <code>categories</code>', 'Category filter and card tags; up to six values'],
  ['<code>rating</code>', 'A number from 0 to 5; chart ordering and metadata'],
  ['<code>downloads</code>', 'A non-negative integer; chart ordering'],
  ['<code>permissions</code>', 'Human-readable source metadata; the signed manifest stays authoritative'],
  ['<code>iconUrl</code> / <code>screenshots</code>', 'Same-origin metadata artwork; up to 8 MiB each'],
])}
${callout('note', 'Optional can be omitted', 'Missing icons and screenshots fall back to generated monogram artwork. Missing featured flags fall back to the download-ranked catalogue. The Store does not invent ratings, downloads or a verified-publisher badge.')}

<h2 id="images">3. Images and media</h2>
<p>The shell CSP only permits same-origin images. Source artwork is fetched through <code>GET /api/v1/shell/store/image?url=…</code>. PNG, JPEG, WebP, GIF and AVIF are accepted; invalid optional metadata is ignored, while required fields fail the index.</p>
<ul>
  <li>Use the same HTTPS origin as the index for icons and screenshots.</li>
  <li>Keep art local-first: show the actual app, not a generic mockup.</li>
  <li>Mark screenshots that are illustrative; do not imply a feature the package lacks.</li>
  <li>Use a square icon and a wide first screenshot for the detail hero.</li>
</ul>

<h2 id="trust">4. Certificate trust</h2>
<p>The source bridge uses normal web PKI. If a source presents an untrusted certificate, the Store performs a short TLS probe and returns <code>428 Precondition Required</code> with the host and SHA-256 leaf fingerprint. The user can trust or cancel.</p>
<p>A confirmed certificate is pinned per OS account and host in <code>$RUMAHL_STATE_DIR/app-store-trust.json</code>. Package URLs on the same host use the same decision. If the certificate changes, the next fetch asks again. System-trusted certificates never trigger the prompt.</p>
${callout('warning', 'Do not ask users to skip TLS', 'A self-signed local store is a development tool, not a reason to disable verification. The trust prompt is the supported path.')}

<h2 id="test">5. Test the store locally</h2>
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
  <li>Every <code>packageUrl</code> is HTTPS and serves a signed package.</li>
  <li>Icons and screenshots use the same origin and a supported image type.</li>
  <li>Featured entries are real; do not invent ratings or downloads.</li>
  <li>Permissions metadata matches the signed manifest or is omitted.</li>
  <li>Source errors remain visible; the Store does not hide an unavailable source.</li>
  <li>Installation remains on the signed-package path.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/publish/">Publish an app</a> — package, metadata and review.</li>
  <li><a href="/docs/certification/">Certification and trust</a> — what is verified today.</li>
  <li><a href="/docs/app-packages/">App packages</a> — the signed manifest.</li>
</ul>
</div>`,
};
