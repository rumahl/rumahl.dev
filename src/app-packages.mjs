import {callout, code, pixelScene, table} from './ui.mjs';

export const appPackages = {
  title: 'App packages and manifest — rumahl.dev',
  description: 'The signed app package, manifest fields, runtime kinds, settings, permissions and the signing CLI.',
  slug: 'app-packages',
  active: 'app-packages',
  canonical: '/docs/app-packages/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>App packages</span></div>
<p class="eyebrow">Apps · package contract</p>
<h1>App packages and manifest.</h1>
<p class="doc-lead">An app is a signed directory package. The manifest is the contract; the signature covers the exact manifest bytes and every payload file is authenticated.</p>
<div class="doc-meta"><span>14 min read</span><span>Updated 26 November 2026</span><span>Package format v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="boundary">The package boundary</h2>
<p>The importer never trusts manifest paths or host directories. It verifies the detached Ed25519 signature, authenticates each payload file with SHA-256, rejects unknown manifest fields and only then publishes the verified assets or stages a container image reference.</p>
<p>The complete field-by-field reference is below; the end-to-end build and signing flow is in <a href="/docs/build-an-app/">Build your first app</a>.</p>
${table(['Limit', 'Value'], [
  ['Manifest filename', '<code>package.json</code>'],
  ['Manifest size', '1 MiB'],
  ['Payload files', '2,048 maximum'],
  ['Single file', '64 MiB maximum'],
  ['Total payload', '256 MiB maximum'],
  ['Unknown fields', 'Rejected'],
])}
${callout('warning', 'Public assets only', 'The published web tree must contain public assets only. Never put keystores, credentials, source maps with secrets or local databases inside the installed payload.')}

<h2 id="local-assets">Bundle what the app can serve locally</h2>
<p>The installed package is the app’s asset root. A web app should render its own interface from that tree: HTML, CSS, JavaScript, fonts, icons, images and default copy. A CDN request is not part of the installation and can change or disappear after the package was signed.</p>
${table(['Asset', 'Bundle it', 'Avoid'], [
  ['CSS and JavaScript', 'Local files such as <code>./ui.css</code>, <code>./app.js</code> or local chunks', 'CDN links, remote <code>@import</code> or a third-party script tag'],
  ['Fonts', 'Bundled WOFF2 with <code>@font-face</code>, or a system stack', 'Google Fonts, a remote font stylesheet or a hotlinked font file'],
  ['Icons and images', 'Local SVG, PNG, WebP or AVIF under <code>./media/</code>', 'Remote icon sets, hotlinked screenshots or image CDNs'],
  ['Default copy and data', 'Bundled JSON or constants required to render the first screen', 'A remote config fetch before the app can start'],
  ['Live data', 'Brokered network with explicit origin consent', 'Using the network for the app shell, fonts or analytics'],
])}
${code('html', `<!-- Don't: third-party requests before the app can render -->
<link rel="stylesheet" href="https://cdn.example/ui.css">
<style>
  @import url("https://fonts.example/inter.css");
</style>
<script src="https://cdn.example/chart.js"></script>
<img src="https://cdn.example/hero.png" alt="">`, "don't: remote UI assets")}
${code('html', `<!-- Do: every asset ships in the signed package -->
<link rel="stylesheet" href="./ui.css">
<style>
  @font-face {
    font-family: "Inter";
    src: url("./fonts/inter.woff2") format("woff2");
    font-display: swap;
  }
</style>
<script src="./chart.js" defer></script>
<img src="./media/hero.png" alt="Notes overview">`, 'do: signed package assets')}
${callout('note', 'Relative paths stay inside the package', 'An absolute URL is a network dependency. Use paths relative to the app asset root and include every referenced file in <code>files[]</code> with its digest.')}
<p>Bundling also keeps the release deterministic: the signature covers the bytes the user runs, the app starts offline and there is no silent third-party update between signing and launch.</p>

<h3 id="external-services">Label external services and accounts</h3>
<p>Some apps genuinely need a remote service, a server address or an account. That is allowed; hiding it is not. The listing summary or description and the app must say which feature needs the dependency and what remains possible without it.</p>
<figure class="doc-illustration">
  ${pixelScene('externalAccount', 420)}
  <figcaption><span>Local features</span><span>Account-gated features</span></figcaption>
</figure>
${table(['Disclose', 'What to write'], [
  ['Service or provider', 'Name the service and whether the user supplies the server URL.'],
  ['Feature', 'List every feature that needs it: sync, sharing, live data or device control.'],
  ['Works without', 'List the local features that still work: editing, search, export or settings.'],
  ['Does not work', 'State the exact limits: no sync, no sharing, no multi-device access.'],
  ['Account', 'Say whether an account is required, optional or only needed for one feature.'],
  ['Data destination', 'Say what leaves the device and which server receives it.'],
])}
${code('text', `Notes

Local notes, search and export work without an account.

Requires: Nextcloud account and server URL for two-way sync and sharing.
Without it: notes stay on this device; sync, sharing and multi-device access are unavailable.`, 'listing disclosure')}
<p>Use the same three lines in the listing and in the app. Do not replace them with a vague “cloud features” claim.</p>
${table(['Feature', 'Without the external account'], [
  ['Local note editing and search', 'Works'],
  ['Export to a local file', 'Works'],
  ['Two-way sync', 'Requires Nextcloud'],
  ['Sharing and multi-device access', 'Requires Nextcloud'],
])}
${callout('warning', 'Use listing text and the app UI, not an unknown manifest field', 'The manifest parser rejects unknown fields. There is no documented manifest field for an external account. Put the disclosure in the existing listing summary or description and in the app before sign-in; keep the package manifest valid.')}
<p>In the app, show the same disclosure before the first sign-in or connection attempt and keep the local path usable. Do not put a sign-in wall in front of features that work without an account.</p>

<h2 id="runtime">Runtime kinds</h2>
${table(['Kind', 'Entrypoint', 'Current behaviour'], [
  ['<code>web</code>', '<code>web-asset</code>', 'Published under the installation asset root and hosted in a sandboxed iframe'],
  ['<code>container</code>', '<code>container-artifact</code>', 'Staged through the runtime supervisor, attached to a per-app network and launched through the app-host proxy; lifecycle <code>on-demand</code> or <code>always-on</code>'],
  ['<code>native</code>', '<code>native-artifact</code>', 'Signed executable staged by the supervisor and run headless in a bubblewrap sandbox under a default-deny publisher policy'],
])}
<p>This guide uses the web runtime. Container apps have a separate image, network and HTTP endpoint contract. Native apps are headless executables under an explicit device policy and have no web bridge, database, OIDC client or channel in this release. App and theme packages are distributed through the public store at <code>store.rumahl.com</code>; certification and support programs are separate.</p>

<h2 id="manifest">Manifest fields</h2>
${table(['Field', 'Purpose'], [
  ['<code>formatVersion</code>', 'Package format version.'],
  ['<code>publisherId</code>', 'Publisher identity used by the trust store.'],
  ['<code>app.appId</code>', 'Stable app identity.'],
  ['<code>app.version</code>', 'App version, independent of the package format.'],
  ['<code>app.runtime</code>', 'Runtime kind and entrypoints.'],
  ['<code>app.lifecycle</code>', '<code>on-demand</code> or <code>always-on</code> where supported.'],
  ['<code>app.permissions[]</code>', 'Requested permissions with a scope and required flag.'],
  ['<code>app.providedCapabilities[]</code>', 'Operations the app can serve through the bridge.'],
  ['<code>app.settings[]</code>', 'Manifest-declared settings and write-only secrets.'],
  ['<code>app.connectors[]</code>', 'External service target plus container entrypoint.'],
  ['<code>files[]</code>', 'Path, size and SHA-256 digest for every payload file.'],
])}

<h2 id="permissions">Permissions, capabilities and settings</h2>
<p>A permission request declares what the app needs. The platform decides whether it is granted. A capability is a named operation an app provides to other apps. Requesting a capability is not a grant; providing one is not a contribution.</p>
${code('json', `"permissions": [
  { "id": "com.rumahl.os.window", "scope": "user-own", "required": true },
  { "id": "com.rumahl.os.settings", "scope": "app-private", "required": true },
  { "id": "com.rumahl.os.network", "scope": "user-selected", "required": true }
],
"settings": [
  { "key": "server.url", "title": "Server address", "type": "text", "required": true },
  { "key": "server.token", "title": "Access token", "type": "secret", "required": true }
]`, 'manifest excerpt')}
<p>A <code>secret</code> is a write-only setting kind. It is encrypted at rest; the read shape reports only that the secret is configured. Plain values are validated against the manifest kind.</p>
${callout('important', 'Installation is not consent', 'Installing an app does not grant network origins or personal file access. The current account and session must approve the exact origin or resource.')}

<h2 id="sign">Sign and verify</h2>
${code('bash', `cargo run -p rumahl-app-packages --bin rumahl-package -- keygen \\
  --key-id example-1 \\
  --publisher com.example \\
  --keystore keys/example.json

cargo run -p rumahl-app-packages --bin rumahl-package -- sign \\
  --package dist/notes \\
  --manifest dist/notes/package.json \\
  --keystore keys/example.json

cargo run -p rumahl-app-packages --bin rumahl-package -- verify \\
  --package dist/notes \\
  --trust-store trust.json`, 'shell')}
<p>Keep the private key out of the package and the repository. Verification is a build and import gate; it is not a claim that the app’s behaviour is safe.</p>

<h2 id="import">Import and uninstall</h2>
${table(['Route', 'Purpose'], [
  ['<code>POST /api/v1/shell/apps/import</code>', 'Import a verified package'],
  ['<code>GET /api/v1/shell/apps</code>', 'Session-filtered catalog'],
  ['<code>POST /api/v1/shell/apps/{id}/launch</code>', 'Authorize launch and return a lease'],
  ['<code>DELETE /api/v1/shell/apps/{id}</code>', 'Uninstall an app'],
])}
<p>Uninstall revokes the app’s grants and network consents and removes its runtime resources. Databases are retained in inaccessible storage; physical deletion is a separate purge policy.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/build-an-app/">Build your first app</a> — the complete tutorial.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — what happens after import.</li>
  <li><a href="/docs/api/">API reference</a> — routes and enforcement.</li>
</ul>
</div>`,
};
