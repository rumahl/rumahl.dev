import {callout, code, table} from './ui.mjs';

export const appPackages = {
  title: 'App packages and manifest — rumahl.dev',
  description: 'The signed app package, manifest fields, runtime kinds, settings, permissions and the signing CLI.',
  slug: 'app-packages',
  active: 'app-packages',
  canonical: '/docs/app-packages/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>App packages</span></div>
<p class="eyebrow">Reference · package contract</p>
<h1>App packages and manifest.</h1>
<p class="doc-lead">An app is a signed directory package. The manifest is the contract; the signature covers the exact manifest bytes and every payload file is authenticated.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 24 November 2026</span><span>Package format v1</span></div>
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

<h2 id="runtime">Runtime kinds</h2>
${table(['Kind', 'Entrypoint', 'Current behaviour'], [
  ['<code>web</code>', '<code>web-asset</code>', 'Published under the installation asset root and hosted in a sandboxed iframe'],
  ['<code>container</code>', '<code>container-artifact</code>', 'Staged through the runtime supervisor; lifecycle <code>on-demand</code> or <code>always-on</code>'],
  ['<code>native</code>', '<code>endpoint</code>', 'Defined in core; native runtime trust policy is not enabled yet'],
])}
<p>This guide uses the web runtime. Container apps have a separate runtime and network boundary; native delivery is not generally available.</p>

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
