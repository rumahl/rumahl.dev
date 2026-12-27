import {callout, code, table} from './ui.mjs';

export const secrets = {
  title: 'Secrets and storage — rumahl.dev',
  description: 'How app secrets are sealed at rest, delivered to the runtime and kept out of logs, bundles and the frontend.',
  slug: 'secrets',
  active: 'secrets',
  canonical: '/docs/secrets/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Secrets & storage</span></div>
<p class="eyebrow">Platform · security</p>
<h1>Secrets stay on the platform side.</h1>
<p class="doc-lead">A secret is not a string in a manifest. It is a write-only value sealed at rest, resolved server-side for one authorized operation and never returned to the app or the frontend bundle.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 24 November 2026</span><span>Encrypted at rest</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="boundary">The boundary</h2>
<ul>
  <li>Secret values are stored per installation and key, bound to an associated encryption context.</li>
  <li>The app can set a secret and learn that it is configured; it cannot read the plaintext back.</li>
  <li>The renderer, platform snapshot, logs and app asset tree never contain the plaintext.</li>
  <li>A ciphertext moved to another key or installation fails authentication.</li>
</ul>

<h2 id="encryption">Encryption at rest</h2>
<p>On a host with a TPM, the field cipher is sealed by the TPM. Development and TPM-less hosts use a random 32-byte key in the state directory with owner-only permissions. The key never enters SQLite, logs or a browser bundle.</p>
${code('text', `manifest setting: type "secret"
        ↓
platform validates and seals the value
        ↓
storage: app_setting(installation_id, key)
        ↓
runtime request: decrypt server-side
        ↓
attach to the authorized operation
        ↓
return the result, never the secret`, 'secret lifecycle')}

<h2 id="settings">Secret settings</h2>
${code('json', `"settings": [
  { "key": "ha.url", "title": "Home Assistant address", "type": "text" },
  { "key": "ha.token", "title": "Access token", "type": "secret", "required": true }
]`, 'manifest excerpt')}
<p>A secret must not declare <code>options</code> or a default. Writing <code>null</code> clears an optional secret; an omitted key or an empty string keeps the existing secret. A required value must be present after a write, otherwise the request is denied.</p>
${table(['Limit', 'Value'], [
  ['Settings per manifest', '64'],
  ['Plain value size', '64 KiB'],
  ['Secret value size', '16 KiB'],
  ['Settings per write', '64'],
  ['Required values', 'Must be present after the write'],
])}
${code('http', `GET /api/v1/shell/apps/com.example.notes/settings?installationId=0199…
Cookie: __Host-rumahl_session=…

HTTP/1.1 200 OK
Content-Type: application/json

{
  "settingsVersion": 1,
  "id": "com.example.notes",
  "installationId": "0199…",
  "manifest": [
    { "key": "ha.url", "title": "Home Assistant address", "type": "text", "required": false },
    { "key": "ha.token", "title": "Access token", "type": "secret", "required": true }
  ],
  "values": { "ha.url": "http://homeassistant.local:8123" },
  "secrets": ["ha.token"]
}`, 'read settings')}
${code('http', `PUT /api/v1/shell/apps/com.example.notes/settings?installationId=0199…
Origin: https://localhost:8443
Content-Type: application/json

{ "values": { "ha.token": "new-token" } }`, 'replace a secret')}
${callout('important', 'Write-only means write-only', 'Do not design an app screen that reads a stored token back. Show “configured” and provide a replace action. The API returns configuration state, not the secret.')}

<h2 id="rotation">Rotation and removal</h2>
<ul>
  <li>Replace a secret by writing a new value; the old ciphertext is overwritten.</li>
  <li>Clear an optional secret by writing <code>null</code>; a required secret cannot be cleared without replacing it. An empty string keeps the current secret.</li>
  <li>Uninstall removes every setting value for that installation.</li>
  <li>An update keeps settings because the installation identity is stable.</li>
  <li>A reinstall is a new installation and does not inherit the old secrets.</li>
  <li>Rotate the publisher key separately from app secrets; a signing key is not a runtime setting.</li>
</ul>

<h2 id="delivery">Runtime delivery</h2>
<p>The platform delivers a secret only to an operation that passes the live account, installation and grant checks. For a brokered network request, the platform attaches the configured secret server-side; the app receives the response, not the credential.</p>
${table(['Rule', 'Reason'], [
  ['No secret in manifest', 'The manifest is public package metadata'],
  ['No secret in app assets', 'Published web assets are readable'],
  ['No secret in logs or audit body', 'A log is a second disclosure surface'],
  ['No plaintext over the bridge', 'The app frame is an untrusted guest'],
  ['No re-use across installations', 'Associated context binds the ciphertext to one identity'],
])}

<h2 id="storage">Storage boundary</h2>
<p>The state volume is private to the platform. App data, databases and secrets are addressed through platform resources, not host paths. Uninstall removes runtime access and retained database bindings; physical purge is a separate policy.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-lifecycle/">App lifecycle and data</a> — the journal around secrets.</li>
  <li><a href="/docs/identity/">Identity and OIDC</a> — the account boundary.</li>
  <li><a href="/docs/testing/">Testing and release</a> — denial and restart checks.</li>
</ul>
</div>`,
};
