import {callout, code, table} from './ui.mjs';

export const settingsSecrets = {
  title: 'Save settings and secrets — rumahl.dev',
  description: 'How to declare app settings, persist values per installation, store write-only API secrets and read them back safely in rumahl OS.',
  slug: 'settings-secrets',
  active: 'settings-secrets',
  canonical: '/docs/settings-secrets/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/guides/">Guides</a><span>/</span><span>Save settings &amp; secrets</span></div>
<p class="eyebrow">Apps · guide · settings</p>
<h1>Save settings and secrets.</h1>
<p class="doc-lead">Keep server URLs, preferences and API tokens scoped to one installation. Plain settings are readable; secrets are write-only, sealed by the platform and never returned to the app.</p>
<div class="doc-meta"><span>5 min read</span><span>Updated 27 December 2026</span><span>Web apps · Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Quick answer', 'Declare <code>com.rumahl.os.settings</code> with scope <code>app-private</code> and add a <code>settings[]</code> schema to the manifest. Read with <code>rumahl.settings()</code> and write with <code>rumahl.setSettings({ values: { … } })</code>. Secret values are sent in <code>values</code> but only their configured keys are returned.')}

<h2 id="manifest">1. Declare the schema</h2>
<p>A setting must be declared in the manifest before the app can read or write it. Settings are bound to the installation, so a reinstall starts with defaults and an update keeps them.</p>
${code('json', `{
  "app": {
    "permissions": [
      {
        "id": "com.rumahl.os.settings",
        "scope": "app-private",
        "required": true,
        "reason": "Remember the connected server and sync interval"
      }
    ],
    "settings": [
      {
        "key": "server.url",
        "title": "Server address",
        "description": "Example: https://nas.local",
        "type": "text",
        "required": true
      },
      {
        "key": "server.token",
        "title": "Access token",
        "description": "Stored encrypted and never shown again",
        "type": "secret",
        "required": true
      },
      {
        "key": "sync.interval",
        "title": "Sync interval in minutes",
        "type": "number",
        "required": false,
        "env": "SYNC_INTERVAL",
        "default": 15
      },
      {
        "key": "sync.enabled",
        "title": "Automatic sync",
        "type": "boolean",
        "required": false
      }
    ]
  }
}`, 'package manifest excerpt')}
<p>Supported setting types are <code>text</code>, <code>number</code>, <code>boolean</code>, <code>select</code> and <code>secret</code>. Secret settings are write-only, do not accept <code>options</code> and cannot declare a default. Optional <code>env</code> maps a plain setting to a container environment variable; optional plain <code>default</code> is used until the user stores a value. In the current <code>rumahl-package sign</code> build, verify that <code>env</code>/<code>default</code> survive signing.</p>

<h2 id="read">2. Read current values</h2>
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
if (rumahl.available) await rumahl.ready();

const current = await rumahl.settings();
// {
//   values: { "server.url": "https://nas.local", "sync.enabled": true },
//   secrets: ["server.token"]
// }

const needsSetup = !current.values["server.url"] || !current.secrets.includes("server.token");`, 'src/settings.ts')}
<p><code>values</code> contains non-secret values only. <code>secrets</code> lists the keys that have a stored value; the plaintext is never returned.</p>

<h2 id="write">3. Write values and secrets</h2>
${code('ts', `await rumahl.setSettings({
  values: {
    "server.url": "https://nas.local",
    "server.token": "new-token-from-the-user",
    "sync.interval": 15,
    "sync.enabled": true
  }
});

// Clear an optional value with null.
await rumahl.setSettings({ values: { "sync.interval": null } });`, 'src/settings.ts')}
${callout('note', 'Existing secrets can stay untouched', 'Only send a secret key when the user entered a new value. Omitting it or sending an empty string keeps the stored secret; sending <code>null</code> clears an optional secret. A required setting must be present after the write or the platform rejects the request.')}

<h2 id="limits">Limits and validation</h2>
${table(['Rule', 'Value'], [
  ['Declared settings per app', '64'],
  ['Plain value size', '64 KiB'],
  ['Secret value size', '16 KiB'],
  ['Plain default', 'Up to 4096 bytes of text; secrets cannot have a default'],
  ['Settings per write', '64'],
  ['Setting key format', '<code>[a-z0-9._-]{1,64}</code>'],
  ['Required settings', 'Must be present after every write'],
  ['Secret plaintext read-back', 'Never returned'],
  ['Uninstall', 'Removes all values for that installation'],
])}

<h2 id="secrets-network">4. Use a secret in a network request</h2>
<p>Never read a secret into JavaScript and build an <code>Authorization</code> header yourself. Name the secret in a brokered network request; the platform decrypts it server-side and adds the bearer token.</p>
${code('json', `"permissions": [
  { "id": "com.rumahl.os.settings", "scope": "app-private", "required": true },
  { "id": "com.rumahl.os.network", "scope": "user-selected", "required": true }
]`, 'manifest excerpt')}
<p>Add <code>com.rumahl.os.network.private</code> or <code>.internal</code> if the service is a LAN or loopback address; see <a href="/docs/network-requests/">Call a service over HTTP</a>.</p>
${code('ts', `const response = await rumahl.requestNetwork({
  url: "https://homeassistant.local:8123/api/states",
  method: "GET",
  headers: { Accept: "application/json" },
  secret: "server.token"
});`, 'src/api.ts')}
<p>See <a href="/docs/network-requests/">Call a service over HTTP</a> for consent, response limits and error handling.</p>

<h2 id="errors">Errors</h2>
${table(['Error code', 'Cause', 'Fix'], [
  ['<code>denied</code>', 'Missing <code>com.rumahl.os.settings</code> or the settings backend is unavailable', 'Declare the permission and reinstall the package'],
  ['<code>invalid-params</code>', 'Unknown key, wrong value type, too many entries or missing required value', 'Match the manifest schema and limits'],
  ['<code>not-embedded</code>', 'App opened outside the shell', 'Keep a local preview fallback'],
  ['<code>failed</code>', 'Storage or validation failed', 'Surface the error and let the user retry'],
])}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/bridge-reference/#settings">Bridge reference: settings</a> — complete type reference.</li>
  <li><a href="/docs/network-requests/">Call a service over HTTP</a> — use stored secrets server-side.</li>
  <li><a href="/docs/secrets/">Secrets &amp; storage</a> — platform encryption and delivery model.</li>
</ul>
</div>`,
};
