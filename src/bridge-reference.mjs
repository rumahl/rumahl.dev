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
<div class="doc-meta"><span>20 min read</span><span>Updated 27 December 2026</span><span>rumahl.bridge.v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="install">Import the client</h2>
<p><code>@rumahl/bridge-client</code> is published on npm for apps and also lives in the frontend workspace. Inside the frontend workspace, import it directly. Pin the exact version you tested; see <a href="/docs/sdks/">SDKs &amp; npm</a>.</p>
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
  BridgeCapabilityResult,
  BridgeBadgeResult,
  BridgePermissionResult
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
  ['<code>os.diagnostics</code>', '<code>com.rumahl.os.info</code>', 'Report a non-sensitive activity or background failure'],
  ['<code>os.theme.get</code>', '<code>com.rumahl.os.theme</code>', 'Current semantic palette'],
  ['<code>os.notification</code>', '<code>com.rumahl.os.notification</code>', 'Show a toast or notification; <code>emergency</code> also needs <code>com.rumahl.os.emergency</code>'],
  ['<code>os.badge.set</code>', '<code>com.rumahl.os.badge</code>', 'Set or clear the app icon badge counter'],
  ['<code>os.window.close</code> / <code>minimize</code> / <code>focus</code>', '<code>com.rumahl.os.window</code>', 'Control the app window'],
  ['<code>os.capabilities.invoke</code>', '<code>com.rumahl.os.capabilities</code>', 'Call another app’s capability'],
  ['<code>os.settings.get</code> / <code>set</code>', '<code>com.rumahl.os.settings</code>', 'Own manifest settings and secrets'],
  ['<code>os.net.request</code>', '<code>com.rumahl.os.network</code> / <code>.private</code> / <code>.internal</code>', 'Brokered HTTP(S) request with declared address class'],
  ['<code>os.files.request</code> / <code>read</code> / <code>write</code>', '<code>rumahl.files.read</code> / <code>write</code>', 'User-selected personal-file access'],
  ['<code>os.warnings.register</code> / <code>publish</code> / <code>test</code> / <code>clear</code>', '<code>com.rumahl.os.warnings</code>', 'OS weather-warning source'],
  ['<code>os.permissions.request</code>', 'The requested manifest permission itself', 'Ask the OS consent dialog for a declared permission'],
])}
<p>An app can also subscribe to events such as <code>os.theme.changed</code> and <code>os.notification.action</code> through <code>on(topic, listener)</code>. Typed helpers exist for <code>reportActivity()</code>, <code>setBadge()</code>/<code>clearBadge()</code> and <code>requestPermission()</code>; files and warnings use <code>call()</code>. See <a href="/docs/personal-files/">Personal files</a>, <a href="/docs/weather-warnings/">Weather warnings</a> and <a href="/docs/app-diagnostics/">Diagnostics &amp; prompts</a>.</p>

<h2 id="info">App and account information</h2>
${code('ts', `const info = await rumahl.info();`, 'app/info.ts')}
${code('json', `{
  "app": { "id": "com.example.notes", "title": "Notes", "version": "1.4.0" },
  "account": { "displayName": "Ada" },
  "mode": "desktop"
}`, 'BridgeAppInfo')}
<p><code>mode</code> is <code>desktop</code>, <code>launcher</code> or <code>mobile</code>. Do not use it as an authorization signal; it only describes the current presentation.</p>
<h3 id="diagnostics">Diagnostics</h3>
<p><code>os.diagnostics</code> accepts <code>{ event: "background-error" | "app-activity", action }</code>; <code>action</code> is a lowercase token matching <code>[a-z][a-z0-9._-]{0,63}</code>. The helper is <code>rumahl.reportActivity(action)</code>. The bridge client also auto-reports uncaught script errors as <code>background-error</code> when the method is offered.</p>
<h3 id="badge">Badge</h3>
${code('ts', `await rumahl.setBadge(3); // { count: 3 }
await rumahl.clearBadge(); // { count: 0 }
// raw: await rumahl.call("os.badge.set", { count: 3 });`, 'app/badge.ts')}
<p><code>count</code> is an integer 0–9999; the shell clamps it and persists the explicit badge per account. <code>0</code> clears it.</p>
<h3 id="permission-request">Permission prompt</h3>
${code('ts', `const grant = await rumahl.requestPermission(
  "com.rumahl.os.badge",
  "Show unread items on the app icon"
);
// { permission, granted: true, validity: "session" | "durable" }`, 'app/permission.ts')}
<p>The permission must already be declared in the signed manifest. If the user declines, the bridge rejects with <code>denied</code>. File permissions use the picker instead. See <a href="/docs/app-diagnostics/#permissions">Diagnostics &amp; permission prompts</a>.</p>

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
  { "key": "sync.interval", "title": "Sync interval", "type": "number", "env": "SYNC_INTERVAL", "default": 15 }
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

// null clears an optional value. For a secret, null clears it (if optional);
// omitting the key or sending an empty string keeps the existing secret.
await rumahl.setSettings({values: {"sync.interval": null}});`, 'app/settings.ts')}
<p><code>env</code> maps a container setting to an environment variable; <code>default</code> is a signed plain default value. Secrets cannot declare a default. In the current <code>rumahl-package sign</code> build, verify that <code>env</code>/<code>default</code> survived signing before publishing.</p>
${table(['Limit', 'Value'], [
  ['Settings per manifest', '64'],
  ['Plain value size', '64 KiB'],
  ['Secret value size', '16 KiB'],
  ['Settings per write', '64'],
  ['Default value', 'Plain only, max 4096 bytes of text'],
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
  ['Response body', '1 MiB default; 2 MiB maximum, clamped by <code>maxBytes</code> (min 1024)'],
  ['Timeout', '20 seconds total, 10 seconds connect'],
  ['Headers', '16 maximum; only an allowlist is accepted'],
  ['Forbidden headers', '<code>Authorization</code>, <code>Cookie</code>, <code>Host</code>, <code>Origin</code>'],
  ['Cookies', 'Never sent; <code>Set-Cookie</code> is never exposed'],
  ['WebSocket / SSE', 'Not available through the bridge yet'],
  ['Address class', '<code>com.rumahl.os.network</code> = public, <code>.private</code> = LAN, <code>.internal</code> = loopback/internal; each must be declared and granted'],
])}
${callout('warning', 'Consent is per origin and address class', 'The dialog shows the exact <code>scheme://host[:port]</code>. Private/loopback targets need <code>allowPrivate</code> consent in addition to the class permission. A session grant ends with the browser session; a durable grant can expire after at most one year. Revocation applies to the next request. Denial reasons include <code>approval-required</code>, <code>private-approval-required</code>, <code>not-permitted</code>, <code>blocked-target</code> and <code>upstream-unavailable</code>.')}

<h2 id="files">Personal files</h2>
<p>File access uses <code>rumahl.files.read</code> and/or <code>rumahl.files.write</code> with <code>user-selected</code> (or <code>explicit</code>) scope. The picker is the consent surface; the app only receives the IDs of files the user picked. The bridge helpers are raw <code>call()</code> methods today:</p>
${table(['Method', 'Params', 'Result'], [
  ['<code>os.files.request</code>', '<code>{ access: "read" \| "write" }</code>', '<code>{ files: [{ id, name, size }] }</code>'],
  ['<code>os.files.read</code>', '<code>{ key }</code>', '<code>{ name, size, contentBase64 }</code>'],
  ['<code>os.files.write</code>', '<code>{ key, contentBase64 }</code>', '<code>{ name, size }</code>'],
])}
<p>File IDs are 32 lowercase hex characters. Decoded content is capped at 12 MiB per bridge read/write. A declined picker returns <code>denied</code>. See <a href="/docs/personal-files/">Personal files</a> for grants, limits and container pickers.</p>

<h2 id="warnings">Weather warnings</h2>
<p>An app with <code>com.rumahl.os.warnings</code> registers as a warning source and publishes bounded batches:</p>
${table(['Method', 'Params', 'Result'], [
  ['<code>os.warnings.register</code>', 'none', '<code>{ source: { id, name, registeredAt } }</code>'],
  ['<code>os.warnings.publish</code>', '<code>{ warnings: [...] }</code>', '<code>{ accepted }</code>'],
  ['<code>os.warnings.test</code>', '<code>{ warnings: [...] }</code>', '<code>{ accepted }</code> (forces <code>test: true</code>)'],
  ['<code>os.warnings.clear</code>', 'none or <code>{ ids: [...] }</code>', '<code>{ cleared }</code>'],
])}
<p>Warnings are OS-wide, expire automatically, and never use the emergency notification path. See <a href="/docs/weather-warnings/">Weather warnings</a> for the complete schema and limits.</p>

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
  <li><a href="/docs/personal-files/">Personal files</a> — picker, grants and base64 limits.</li>
  <li><a href="/docs/weather-warnings/">Weather warnings</a> — warning schema, expiry and clearing.</li>
  <li><a href="/docs/app-diagnostics/">Diagnostics &amp; prompts</a> — badges, activity reports and permission dialogs.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — leases, isolation and delivery.</li>
  <li><a href="/docs/api/">API reference</a> — the HTTP surface.</li>
</ul>
</div>`,
};
