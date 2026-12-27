import {callout, code, table} from './ui.mjs';

export const bridgeReference = {
  title: 'Bridge SDK reference — rumahl.dev',
  description: 'The complete rumahl.bridge.v1 app-side contract: handshake, methods, types, settings, network requests, capability providers and error handling.',
  slug: 'bridge-reference',
  active: 'bridge-reference',
  canonical: '/docs/bridge-reference/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/sdks/">SDKs</a><span>/</span><span>Bridge reference</span></div>
<p class="eyebrow">Reference · bridge v1</p>
<h1>Bridge SDK reference.</h1>
<p class="doc-lead">The typed client for an app running inside rumahl OS. It performs the handshake, binds messages to the parent frame and exposes the complete v1 method surface.</p>
<div class="doc-meta"><span>18 min read</span><span>Updated 24 November 2026</span><span>rumahl.bridge.v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="install">Import the client</h2>
<p><code>@rumahl/bridge-client</code> is a workspace package in the rumahl repository. It is not published to npm today. Inside the frontend workspace, import it directly. A standalone app should vendor the client or copy the protocol from <code>@rumahl/contracts/bridge</code>.</p>
${code('ts', `import {
  connectRumahlBridge,
  applyRumahlTheme,
  RumahlBridgeError
} from "@rumahl/bridge-client";

import type {
  BridgeAppInfo,
  BridgeTheme,
  BridgeSettings,
  BridgeNetworkRequest,
  BridgeCapabilityResult
} from "@rumahl/bridge-client";`, 'app/bridge.ts')}
${callout('note', 'Safe outside the shell', 'When the page is opened in a normal browser, <code>available</code> is <code>false</code> and every call rejects with <code>not-embedded</code>. Use that to provide a standalone preview without branching your whole app.')}

<h2 id="connect">Connect and dispose</h2>
${code('ts', `const rumahl = connectRumahlBridge({
  timeoutMs: 5000,
  handshakeRetryMs: 600
});

if (!rumahl.available) {
  // Standalone browser preview: ready() never settles without a parent shell.
}

// Inside the shell, wait for the handshake before using app identity.
const welcome = await rumahl.ready();
// { appId: "com.example.notes", methods: ["os.info", "os.theme.get", ...] }

rumahl.appId; // string | null

// Remove listeners and reject every pending call.
window.addEventListener("pagehide", () => rumahl.dispose(), {once: true});`, 'app/connect.ts')}
${table(['Member', 'Type', 'Meaning'], [
  ['<code>available</code>', '<code>boolean</code>', 'True when a parent shell frame exists'],
  ['<code>appId</code>', '<code>string | null</code>', 'The app ID from the shell welcome message'],
  ['<code>ready()</code>', '<code>Promise&lt;{appId, methods}&gt;</code>', 'Resolves after the handshake'],
  ['<code>call(method, params?)</code>', '<code>Promise&lt;T&gt;</code>', 'Raw method call; prefer typed helpers'],
  ['<code>dispose()</code>', '<code>void</code>', 'Removes the listener and rejects pending calls'],
])}

<h2 id="protocol">Wire protocol</h2>
<p>The client speaks <code>rumahl.bridge.v1</code> over <code>postMessage</code>. The app is an opaque-origin iframe, so the shell binds the channel to the concrete parent window rather than trusting an origin string.</p>
${code('json', `// app → shell
{ "bridge": "rumahl.bridge.v1", "kind": "hello" }

// shell → app
{
  "bridge": "rumahl.bridge.v1",
  "kind": "welcome",
  "version": 1,
  "appId": "com.example.notes",
  "methods": ["os.info", "os.theme.get", "os.notification"]
}

// app → shell
{
  "bridge": "rumahl.bridge.v1",
  "kind": "request",
  "id": "m3k2-1",
  "method": "os.theme.get"
}

// shell → app
{
  "bridge": "rumahl.bridge.v1",
  "kind": "response",
  "id": "m3k2-1",
  "ok": true,
  "result": { "scheme": "dark", "accent": "#6cc79b", "reducedMotion": false, "palette": { } }
}`, 'wire messages')}
<p>Requests time out after 5 seconds by default. A response with <code>ok: false</code> carries <code>{code, message}</code> and is converted to a <code>RumahlBridgeError</code>.</p>

<h2 id="methods">Methods and required capabilities</h2>
<p>A method is refused unless the signed manifest declares the corresponding capability. The welcome message lists the methods the shell will accept for this installation.</p>
${table(['Method', 'Capability', 'Purpose'], [
  ['<code>os.info</code>', '<code>com.rumahl.os.info</code>', 'App, account and presentation mode'],
  ['<code>os.theme.get</code>', '<code>com.rumahl.os.theme</code>', 'Current semantic palette'],
  ['<code>os.notification</code>', '<code>com.rumahl.os.notification</code>', 'Show a toast or notification'],
  ['<code>os.window.close</code> / <code>minimize</code> / <code>focus</code>', '<code>com.rumahl.os.window</code>', 'Control the app window'],
  ['<code>os.capabilities.invoke</code>', '<code>com.rumahl.os.capabilities</code>', 'Call another app’s capability'],
  ['<code>os.settings.get</code> / <code>set</code>', '<code>com.rumahl.os.settings</code>', 'Own manifest settings and secrets'],
  ['<code>os.net.request</code>', '<code>com.rumahl.os.network</code>', 'Brokered HTTP(S) request'],
  ['<code>os.files.request</code> / <code>read</code> / <code>write</code>', '<code>rumahl.files.read</code> / <code>write</code>', 'User-selected file access'],
  ['<code>os.warnings.register</code> / <code>publish</code> / <code>test</code> / <code>clear</code>', '<code>com.rumahl.os.warnings</code>', 'OS weather-warning source'],
  ['<code>pets.state</code> / <code>interact</code> / <code>action.register</code> / <code>action.unregister</code>', '<code>com.rumahl.pets.interact</code>', 'Optional pet surface'],
])}
<p>An app can also subscribe to events such as <code>os.theme.changed</code> and <code>os.notification.action</code> through <code>on(topic, listener)</code>.</p>

<h2 id="info">App and account information</h2>
${code('ts', `const info = await rumahl.info();`, 'app/info.ts')}
${code('json', `{
  "app": { "id": "com.example.notes", "title": "Notes", "version": "1.4.0" },
  "account": { "displayName": "Ada" },
  "mode": "desktop"
}`, 'BridgeAppInfo')}
<p><code>mode</code> is <code>desktop</code>, <code>launcher</code> or <code>mobile</code>. Do not use it as an authorization signal; it only describes the current presentation.</p>

<h2 id="theme">Theme</h2>
${code('ts', `const theme = await rumahl.theme();

const stop = rumahl.watchTheme((next) => {
  applyRumahlTheme(next);
});`, 'app/theme.ts')}
${code('json', `{
  "scheme": "dark",
  "accent": "#6cc79b",
  "reducedMotion": false,
  "palette": {
    "background": "#0f1512",
    "surface": "#161f1a",
    "text": "#eef4f0",
    "textMuted": "#a9bab0",
    "border": "#30443a",
    "accent": "#6cc79b",
    "onAccent": "#0f1512"
  }
}`, 'BridgeTheme')}
<p><code>applyRumahlTheme(theme, root)</code> sets <code>--rumahl-background</code>, <code>--rumahl-surface</code>, <code>--rumahl-text</code>, <code>--rumahl-text-muted</code>, <code>--rumahl-border</code>, <code>--rumahl-accent</code> and <code>--rumahl-on-accent</code>. It also sets <code>color-scheme</code>, <code>data-rumahl-theme</code> and <code>data-rumahl-reduced-motion</code>.</p>
${code('css', `.panel {
  background: var(--rumahl-surface);
  color: var(--rumahl-text);
  border: 1px solid var(--rumahl-border);
}

.primary {
  background: var(--rumahl-accent);
  color: var(--rumahl-on-accent);
}`, 'app/theme.css')}

<h2 id="notification">Notifications</h2>
<p>For a task-oriented walkthrough including manifest changes, buttons and error handling, see the <a href="/docs/notifications/">send notifications guide</a>.</p>
${code('ts', `await rumahl.notify({
  title: "Backup complete",
  message: "42 files copied to the NAS.",
  description: "Last run took 18 seconds.",
  variant: "success",
  progress: 1,
  duration: 5000,
  buttons: [
    { id: "open", label: "Open folder" },
    { id: "dismiss", label: "Dismiss" }
  ]
});`, 'app/notify.ts')}
${table(['Field', 'Type', 'Notes'], [
  ['<code>message</code>', '<code>string</code>', 'Required'],
  ['<code>title</code>', '<code>string</code>', 'Optional heading'],
  ['<code>variant</code>', '<code>success | warning | info | error | loading</code>', 'Visual tone'],
  ['<code>progress</code>', '<code>number</code>', '0..1 progress bar'],
  ['<code>duration</code>', '<code>number | null</code>', 'Milliseconds; <code>null</code> keeps it persistent'],
  ['<code>buttons</code>', '<code>{id,label}[]</code>', 'Actions arrive as <code>os.notification.action</code> events'],
  ['<code>emergency</code>', '<code>boolean</code>', 'Requires <code>com.rumahl.os.emergency</code>'],
])}
${code('ts', `rumahl.on("os.notification.action", (payload) => {
  const action = payload as { notificationId: string; actionId: string };
  if (action.actionId === "open") openBackupFolder();
});`, 'app/notification-events.ts')}

<h2 id="settings">Settings and secrets</h2>
<p>An app reads and writes only its own manifest-declared settings. Secret values are write-only: the read shape tells you which keys are configured, never their plaintext.</p>
${code('json', `"settings": [
  { "key": "server.url", "title": "Server address", "type": "text", "required": true },
  { "key": "server.token", "title": "Access token", "type": "secret", "required": true },
  { "key": "sync.interval", "title": "Sync interval", "type": "number" }
]`, 'manifest excerpt')}
${code('ts', `const current = await rumahl.settings();
// { values: { "server.url": "https://nas.local" }, secrets: ["server.token"] }

await rumahl.setSettings({
  values: {
    "server.url": "https://nas.local",
    "server.token": "new-token", // sealed by the platform
    "sync.interval": 300
  }
});

// null clears an optional value.
await rumahl.setSettings({values: {"sync.interval": null}});`, 'app/settings.ts')}
${table(['Limit', 'Value'], [
  ['Settings per manifest', '64'],
  ['Plain value size', '64 KiB'],
  ['Secret value size', '16 KiB'],
  ['Settings per write', '64'],
  ['Required values', 'Must be present after the write'],
])}

<h2 id="network">Brokered network requests</h2>
<p>The app never receives a socket or a cookie jar. The OS sends the request to an origin the user approved for this installation, attaches an optional secret server-side and returns a bounded response.</p>
${code('ts', `const response = await rumahl.requestNetwork({
  url: "https://homeassistant.local:8123/api/states",
  method: "GET",
  headers: {Accept: "application/json"},
  secret: "server.token", // attached as Authorization: Bearer …
  maxBytes: 512 * 1024
});

if (response.status === 401) {
  await showTokenPrompt();
}

const states = JSON.parse(response.body);`, 'app/network.ts')}
${code('json', `{
  "status": 200,
  "headers": { "content-type": "application/json" },
  "body": "[…]",
  "truncated": false
}`, 'BridgeNetworkResponse')}
${table(['Rule', 'Value'], [
  ['Schemes', 'HTTP and HTTPS only'],
  ['Methods', '<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code>'],
  ['Redirects', 'Not followed; a 3xx is returned as-is'],
  ['Request body', '256 KiB maximum'],
  ['Response body', '2 MiB maximum, clamped by <code>maxBytes</code>'],
  ['Timeout', '20 seconds total, 10 seconds connect'],
  ['Headers', '16 maximum; only an allowlist is accepted'],
  ['Forbidden headers', '<code>Authorization</code>, <code>Cookie</code>, <code>Host</code>, <code>Origin</code>'],
  ['Cookies', 'Never sent; <code>Set-Cookie</code> is never exposed'],
  ['WebSocket / SSE', 'Not available through the bridge yet'],
])}
${callout('warning', 'Consent is per origin', 'The dialog shows the exact <code>scheme://host[:port]</code>. A session grant ends with the browser session; a durable grant can expire after at most one year. Revocation applies to the next request.')}

<h2 id="capabilities">Capabilities</h2>
<h3 id="provider">Provide a capability</h3>
${code('ts', `const unregister = rumahl.provide(
  "com.example.notes.search",
  async (invocation) => {
    const key = invocation.resource?.key ?? "";
    return notes
      .filter((note) => note.title.toLowerCase().includes(key.toLowerCase()))
      .map((note) => ({id: note.id, title: note.title}));
  }
);

// Later:
unregister();`, 'app/provider.ts')}
<h3 id="caller">Invoke another app</h3>
${code('ts', `const outcome = await rumahl.invokeCapability(
  "com.example.notes.search",
  {namespace: "com.example.notes", kind: "query", key: "monstera"}
);

if (outcome.outcome === "invoked") {
  console.log(outcome.result);
}`, 'app/caller.ts')}
${code('json', `{
  "capability": "com.example.notes.search",
  "outcome": "invoked",
  "result": [{ "id": "2", "title": "Water the monstera" }]
}`, 'BridgeCapabilityResult')}
<p>The HTTP route behind <code>os.capabilities.invoke</code> returns <code>capabilityVersion</code>, <code>outcome</code>, <code>result</code> and, for a running web provider, a <code>browser</code> delivery instruction. The shell then delivers <code>provider.invoke</code> to the provider frame. Apps never open a direct channel to each other.</p>

<h2 id="errors">Errors</h2>
${table(['Code', 'Meaning', 'What to do'], [
  ['<code>not-embedded</code>', 'No parent shell frame', 'Use the standalone preview path'],
  ['<code>timeout</code>', 'No response within the timeout', 'Retry or show a reconnect state'],
  ['<code>denied</code>', 'The platform denied the operation', 'Explain the missing grant or consent'],
  ['<code>no-provider</code>', 'The capability handler is not registered', 'Open the provider app and retry'],
  ['<code>unknown-method</code>', 'Method not in the v1 surface', 'Check contracts and manifest declarations'],
  ['<code>invalid-params</code>', 'Malformed request', 'Fix the payload shape'],
  ['<code>failed</code>', 'The provider or platform operation failed', 'Surface the message and retry safely'],
  ['<code>disposed</code>', 'The client was disposed', 'Create a new bridge after remounting'],
])}
${code('ts', `import {RumahlBridgeError} from "@rumahl/bridge-client";

try {
  await rumahl.requestNetwork({url: "https://nas.local/api"});
} catch (error) {
  if (error instanceof RumahlBridgeError && error.code === "denied") {
    // The origin is not approved for this installation.
    showConsentHelp();
  } else {
    throw error;
  }
}`, 'app/errors.ts')}
${callout('important', 'Do not fake authorization', 'A disabled button, a hidden menu item or a query parameter is not a permission check. The platform rechecks the live installation, account and grants on every call.')}

<h2 id="testing">Testing the bridge</h2>
<p>Run the app as a normal page for UI tests, then use a parent-frame harness to exercise the protocol. A harness can answer <code>hello</code> with <code>welcome</code>, record requests and return deterministic responses.</p>
${code('ts', `// A minimal parent-frame harness for unit tests.
window.addEventListener("message", (event) => {
  const message = event.data;
  if (message?.kind === "hello") {
    event.source?.postMessage({
      bridge: "rumahl.bridge.v1",
      kind: "welcome",
      version: 1,
      appId: "com.example.test",
      methods: ["os.info", "os.theme.get", "os.settings.get"]
    }, "*");
  }
  if (message?.kind === "request" && message.method === "os.info") {
    event.source?.postMessage({
      bridge: "rumahl.bridge.v1",
      kind: "response",
      id: message.id,
      ok: true,
      result: {
        app: {id: "com.example.test", title: "Test", version: "1.0.0"},
        account: {displayName: "Test"},
        mode: "desktop"
      }
    }, "*");
  }
});`, 'test/harness.ts')}
<p>Also test the non-embedded case, a denied request, a timeout, a provider that throws and disposal during a pending call.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/permissions/">Permissions and capabilities</a> — grants and app-to-app calls.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — leases, isolation and delivery.</li>
  <li><a href="/docs/sdks/">SDKs and npm</a> — packages, contracts and CLI.</li>
  <li><a href="/docs/api/">API reference</a> — the HTTP surface.</li>
</ul>
</div>`,
};
