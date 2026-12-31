import {callout, code, table} from './ui.mjs';

export const publish = {
  title: 'Publish an app — rumahl.dev',
  description: 'Prepare a signed package, create the store package document and publish app metadata for a rumahl store source.',
  slug: 'publish',
  active: 'publish',
  canonical: '/docs/publish/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Publish an app</span></div>
<p class="eyebrow">Stores · publishing</p>
<h1>Publish an app.</h1>
<p class="doc-lead">A store publishes two things: a signed package document and a catalogue entry. The package carries the trust; the index carries the discovery and front-page metadata. The public rumahl store is <code>store.rumahl.com</code>; package downloads and updates resolve to <code>github.com/rumahl/apps</code>. Apps and themes share the same store.</p>
<div class="doc-meta"><span>15 min read</span><span>Updated 31 December 2026</span><span>Store package · submission · updates</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="prepare">1. Prepare the signed package</h2>
<p>Start with the package source (manifest template, Compose files and payload) and a listing. For the <strong>official curated store, rumahl signs as the publisher</strong> after review: you do not create a key. The upstream project is the displayed developer, your account is the maintainer, and the signing happens on the signing machine or in CI with the curated release key. Independent publisher keys are for the future verified-publisher tier and community stores; see <a href="https://github.com/rumahl/apps/blob/main/docs/signing-keys.md">signing keys</a>. The signing and verification steps are in <a href="/docs/build-an-app/">Build your first app</a>.</p>
<ol>
  <li>Set a stable <code>publisherId</code> and <code>appId</code>.</li>
  <li>Declare only the permissions and capabilities the app uses.</li>
  <li>Sign the exact manifest bytes; every payload file is covered by SHA-256.</li>
  <li>Verify against the development trust store before publishing.</li>
  <li>Test install and launch from a local source, not only from a directory import.</li>
  <li>For a container stack, declare <code>runtime.services[]</code>. For a shared provider, add <code>app.service</code> and use <code>lifecycle: always-on</code>.</li>
</ol>
${callout('important', 'Publisher identity is not an independent security certification', 'A matching publisher ID proves which key signed the package. It does not prove the app is safe, independently reviewed or security-certified. Do not label a package “verified” beyond what the signature actually states.')}
${callout('note', 'Two repositories, two jobs', 'The public storefront and catalog API live at <code>store.rumahl.com</code>. The app and theme packages live at <code>github.com/rumahl/apps</code>. The store implementation is a separate repository at <code>github.com/rumahl/store.rumahl.com</code>. Do not mirror package bytes into the storefront repository.')}
<p>Container service stacks and shared providers are signed like any other package. A provider sets <code>app.service</code> and <code>runtime.services</code>, has no HTTP endpoint and uses <code>always-on</code>. A consumer leaves <code>sharing</code> at <code>optional</code> and maps its connection variables in <code>sharingEnv</code>; an app that needs a custom image sets <code>sharing: "unsupported"</code>. The catalog exposes both, but the OS install flow makes the user-facing choice.</p>
<p>Curated apps are signed by rumahl after review. To keep your own publisher key and sign releases yourself, use <a href="/docs/publisher-signing/">Publisher signing</a> and the downloadable <code>rumahl-package</code> binary.</p>

<h2 id="package-document">2. Build the store package document</h2>
<p>A source package URL returns a JSON envelope with base64 file contents. The shell validates the envelope, then sends the files through the authenticated import endpoint. The Rust importer verifies the signature and every digest.</p>
${code('json', `{
  "packageVersion": 1,
  "files": [
    { "path": "package.json", "content": "<base64>" },
    { "path": "package.sig.json", "content": "<base64>" },
    { "path": "frontend/index.html", "content": "<base64>" },
    { "path": "frontend/main.js", "content": "<base64>" }
  ]
}`, 'notes.package.json')}
<p>Keep the paths exactly as they appear in the package manifest. The package document is transport, not a second manifest; do not rename or rewrite files during packaging.</p>

<h2 id="index">3. Add the catalogue entry</h2>
<p>The source index points at the package document and supplies display metadata. Required fields fail the index when missing; optional metadata is ignored when invalid.</p>
${code('json', `{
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
}`, 'index entry')}
${table(['Field', 'Rule'], [
  ['<code>id</code>', 'Valid rumahl app ID and the same ID as the manifest'],
  ['<code>title</code>', 'Display title, no claim beyond the package'],
  ['<code>version</code>', 'The package version; updates require a newer version and same publisher'],
  ['<code>packageUrl</code>', 'HTTPS, relative to the index or absolute'],
  ['<code>category</code> / <code>categories</code>', 'Up to six categories'],
  ['<code>rating</code> / <code>downloads</code>', 'Optional numbers; never invent them'],
  ['<code>permissions</code>', 'Human-readable source metadata; the manifest is authoritative'],
  ['<code>iconUrl</code> / <code>screenshots</code>', 'Same origin as the index, supported image types, 8 MiB max'],
])}
<p>The catalog derives <code>services[]</code> and <code>service</code> from the signed package. Do not add those fields to <code>listing.json</code> or the source index; the package remains authoritative.</p>
<h3 id="release-dates">Release dates</h3>
<p>Record the upstream publication date in <code>apps/&lt;id&gt;/listing.json</code> as a <code>releaseDates</code> map. The catalog copies the value into <code>versionHistory[].publishedAt</code> so the storefront and the native Store can show it next to each version.</p>
${code('json', `{
  "release": "1.2.3",
  "releaseDates": {
    "1.2.3": "2026-12-04",
    "1.2.2": "2026-11-18"
  }
}`, 'listing release dates')}
<p><code>auto-update.mjs</code> records the date of every new upstream release. For existing releases, run <code>scripts/backfill-release-dates.mjs</code>; it reads the GitHub release dates and fills the map without touching the signed packages. A date is display metadata, not part of the signature: never use it to infer trust or compatibility.</p>

<h3 id="release-lines">Release lines, channels and security releases</h3>
<p>An app can keep several maintained lines at the same time, for example <code>1.x LTS</code> next to <code>2.x</code>, and expose a beta channel next to stable. Declare the line and channel per release in <code>releaseMeta</code> and label the lines in <code>lineInfo</code>. Releases without an entry follow the longest declared line that prefixes their version, otherwise the major number; calendar versions such as <code>2026.12.2</code> fall into the <code>2026.12</code> line.</p>
${code('json', `{
  "release": "2.1.0",
  "releaseMeta": {
    "2.1.0": {"line": "2", "channel": "stable"},
    "1.9.4": {"line": "1", "channel": "stable"},
    "2.2.0-beta.1": {"line": "2", "channel": "beta"}
  },
  "lineInfo": {
    "2": {"label": "2.x", "status": "active"},
    "1": {"label": "1.x LTS", "status": "lts", "until": "2027-06-30"}
  }
}`, 'release lines')}
<p>The catalog exports <code>releaseLines</code> with the newest release of every line and channel and tags each <code>versionHistory</code> entry with its <code>line</code> and <code>channel</code>. <code>listing.release</code> is the recommended version; the store shows the other maintained lines as a choice. rumahl OS follows the installed line for automatic updates. A move to another line is a major upgrade and needs a confirmation.</p>
<p>To mark a release as a security patch, add a <code>securityReleases</code> entry. The catalog exposes it as <code>versionHistory[].security</code> and the store labels the version. The dispatch handler accepts an optional <code>security</code> payload from a vulnerability feed and records the advisory on the published release.</p>
${code('json', `{
  "securityReleases": {
    "2.1.0": {
      "advisory": "GHSA-xxxx-xxxx-xxxx",
      "severity": "high",
      "summary": "Fixes an authentication bypass"
    }
  }
}`, 'security release')}
<p>Security metadata is display and update-policy information. It is not a signature, an independent security certification or a support promise.</p>
<p><code>auto-update.mjs --history</code> publishes every stable upstream release since <code>historySince</code> (default <code>2026-08-01</code>) that has no signed package, so the version history has no gaps. <code>--backfill</code> dispatches each app once for that catch-up.</p>
<h3 id="search-tags">Search tags</h3>
<p>Add up to 16 short <code>searchTags</code> to a listing. The store search and the later OS app directory use them next to the title, categories and description. Tags should describe how people look for the app, not repeat its category.</p>
${code('json', `{
  "searchTags": [
    "Smart Home",
    "Home",
    "Light Control",
    "Local Smart Home"
  ]
}`, 'search tags')}
<p>The search tolerates typos, missing letters, missing spaces and partial words. It matches exact words, prefixes and substrings first, then concatenated words such as <code>smarthome</code>, and finally small edit distances. Every query term has to match somewhere. The store uses the same tags in the live search preview and the full app list; the OS app directory reads them from the same catalog field.</p>

<h2 id="front-page">4. Appear on the storefront</h2>
<p>The front page is assembled from source metadata, not custom source HTML. Set <code>featured: true</code> to be preferred for the cover and The Edit; add categories, a real rating and a screenshot-led presentation. The chart and registry remain download/rating-driven.</p>
${callout('note', 'No arbitrary storefront code', 'A source cannot inject JavaScript, CSS or layout. It supplies bounded metadata; the Store owns the presentation. This is what keeps a source from becoming a second shell.')}

<h2 id="update">5. Updates and removal</h2>
<ul>
  <li>An update needs a newer version and the same publisher identity.</li>
  <li>A package with a changed publisher is not an update of the old app.</li>
  <li>Uninstall revokes grants and consents; retained data is not silently inherited by a new installation.</li>
  <li>Removing an app from the index does not uninstall it from a device.</li>
  <li>Removing a source makes its catalogue unreachable; it does not revoke already installed packages.</li>
</ul>

<h2 id="automation">6. Release automation</h2>
<p>The official store imports signed releases from each app's own repository. The app repository is the build and signing boundary; <code>rumahl/apps</code> is the catalogue and package store.</p>
<ol>
  <li>Build and sign the release offline. Keep the private signing key outside CI.</li>
  <li>Attach <code>release.tar.gz</code> to a draft GitHub release. It contains <code>package.json</code>, <code>package.sig.json</code> and the payload files at its root.</li>
  <li>Publish the release. A workflow in the app repository dispatches <code>app-release</code> to <code>rumahl/apps</code> with a GitHub App token, not a personal access token.</li>
  <li>The repository updater checks the app against <code>store.config.json:apps</code>, downloads the fixed asset through the GitHub API, rejects traversal and links, validates the signature and commits the release.</li>
  <li>The catalog workflow regenerates <code>store.json</code> and the package documents. The Vercel storefront reads the catalog at runtime; it is not rebuilt.</li>
</ol>
<p>The updater cannot sign and never accepts a caller-supplied URL. A failed signature or a malformed archive leaves the repository unchanged. See <a href="https://github.com/rumahl/apps/blob/main/docs/release-automation.md">release automation</a> and the <a href="https://github.com/rumahl/apps/blob/main/docs/app-release-workflow.yml">app release workflow template</a>.</p>
<p>For the official store, a maintainer merges the submission after validation. New publisher keys and validator/workflow changes require a separate <code>security-approved</code> review. Validation (integrity) and security/trust decisions are two separate pipelines; see <a href="/docs/review/#pipelines">Review &amp; release</a>. The same split is documented for your own repository in <a href="/docs/community-store/#pipelines">Build your own store</a>.</p>

<h2 id="submission">7. Submit to the public store</h2>
<p>The public catalog lives in <a href="https://github.com/rumahl/apps">github.com/rumahl/apps</a>; there is no separate submission repository. The store's <a href="https://store.rumahl.com/submit/">submit page</a> opens an App submission issue.</p>
<ol>
  <li><strong>New app:</strong> the issue becomes a checklist. One pull request adds <code>apps/&lt;id&gt;/listing.json</code>, a real icon and screenshots, the package source and the repository in <code>store.config.json</code>. rumahl signs the package as <code>com.rumahl</code> after review (offline or in CI); no submitter key is needed.</li>
  <li><strong>Listed app:</strong> the submission workflow imports the store-signed release from the configured repository into a pull request, validates it and links the issue. A maintainer reviews and merges.</li>
  <li><strong>After the listing:</strong> a published store-signed release dispatches <code>app-release</code> and updates the catalog without a pull request. The storefront reads the new catalog at runtime and needs no deployment.</li>
  <li><strong>Without the dispatch workflow:</strong> open an issue for each version, or ask a maintainer to run <code>Repository updater</code> with the app id and version. Both use the same importer and validator.</li>
</ol>
${callout('note', 'Automation verifies bytes, not behaviour', 'The submission bot only imports and validates. A passing workflow is not independent certification, a security review or a support promise; a maintainer decides what enters the catalog.')}

<h2 id="review">8. Publish checklist</h2>
<ul>
  <li>Package verifies against the intended trust store.</li>
  <li>Manifest and index use the same app ID and version.</li>
  <li>No secret, keystore or private source map is inside the payload.</li>
  <li>Every permission is used and explained; optional permissions are handled when denied.</li>
  <li>If the app needs an external service or account, the listing states the feature and what still works without it.</li>
  <li>Icon and screenshots are real, same-origin and show the actual app.</li>
  <li>Release dates match the upstream publication; the signed manifest remains authoritative.</li>
  <li>A service provider declares a stable <code>serviceKind</code> and isolation mode; consumers map <code>sharingEnv</code> or opt out.</li>
  <li>A local install, launch, denial path and uninstall are tested.</li>
  <li>The listing does not imply independent review, security certification or availability the platform does not provide.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/community-store/">Build your own store</a> — community or private homelab store without the public catalogue.</li>
  <li><a href="/docs/custom-apps/">Custom apps</a> — local ZIP installs with explicit consent.</li>
  <li><a href="/docs/store/">Store contract</a> — index, front page and trust.</li>
  <li><a href="/docs/review/">Review and release</a> — a repeatable publisher preflight.</li>
  <li><a href="/docs/certification/">Certification and trust</a> — what is actually verified.</li>
  <li><a href="/docs/permissions/">Permissions and capabilities</a> — consent and inter-app calls.</li>
</ul>
</div>`,
};
