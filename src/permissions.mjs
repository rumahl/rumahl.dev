import {callout, code, table} from './ui.mjs';

export const permissions = {
  title: 'Permissions and capabilities — rumahl.dev',
  description: 'Permission scopes, grants, the OS catalog, bridge capabilities and app-to-app communication through the platform.',
  slug: 'permissions',
  active: 'permissions',
  canonical: '/docs/permissions/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Permissions & capabilities</span></div>
<p class="eyebrow">Apps · contract</p>
<h1>Permissions and app-to-app calls.</h1>
<p class="doc-lead">A permission request is not a grant. A capability is not a contribution. Apps talk to each other only through the platform, which knows the caller, installation, account and current consent.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 2 December 2026</span><span>Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="model">The model</h2>
${table(['Term', 'Meaning'], [
  ['Permission', 'A declared need with a scope. The platform decides whether it is granted.'],
  ['Grant', 'An explicit decision for a subject, permission, scope, resource and validity.'],
  ['Capability', 'A named operation an installed app provides to other apps.'],
  ['Bridge method', 'A versioned message such as <code>os.info</code> or <code>os.capabilities.invoke</code>.'],
])}
${callout('important', 'Three separate decisions', 'Installation does not grant permissions. A capability declaration does not grant a caller access. A rendered button is not authorization. Each is checked at the platform boundary.')}

<h2 id="scopes">Permission scopes</h2>
${table(['Scope', 'Use'], [
  ['<code>app-private</code>', 'Data owned by one installation only'],
  ['<code>user-own</code>', 'Resources belonging to the current account'],
  ['<code>user-selected</code>', 'The user picks the exact resources or origin'],
  ['<code>explicit</code>', 'A grant names concrete resource keys'],
  ['<code>family-shared</code>', 'A shared family/resource boundary'],
  ['<code>system</code>', 'Platform-level policy; never inferred from a UI mode'],
])}
<p>An <code>explicit</code> grant must contain resources. A <code>system</code> grant must not be narrowed to resources. The platform validates both.</p>

<h2 id="catalog">The OS permission catalog</h2>
<p>Permissions in the OS-owned namespaces (<code>com.rumahl.os.*</code>, <code>com.rumahl.pets.*</code> and <code>rumahl.*</code>) are a fixed contract. Third-party apps may request their own publisher namespace, but they cannot invent a new OS-owned capability.</p>
${table(['Permission', 'Allowed scopes', 'Purpose'], [
  ['<code>com.rumahl.os.network</code>', '<code>user-selected</code>', 'Brokered HTTP(S) to public and private origins; containers get LAN plus internet'],
  ['<code>com.rumahl.os.network.internet</code>', '<code>user-selected</code>', 'Public origins only; containers drop private, link-local and multicast destinations'],
  ['<code>com.rumahl.os.network.local</code>', '<code>user-selected</code>', 'Private origins only; containers drop public destinations'],
  ['<code>com.rumahl.os.settings</code>', '<code>app-private</code>', 'Read and write its own settings; secrets stay write-only'],
  ['<code>com.rumahl.os.window</code>', '<code>user-own</code>', 'Close, minimize and focus its own window'],
  ['<code>com.rumahl.os.notification</code>', '<code>user-own</code>', 'Show notifications'],
  ['<code>com.rumahl.os.warnings</code>', '<code>user-own</code>', 'Register as a weather-warning source and publish warnings'],
  ['<code>com.rumahl.os.emergency</code>', '<code>user-own</code>', 'Mark a notification as an emergency'],
  ['<code>com.rumahl.os.theme</code>', '<code>user-own</code>', 'Read the active theme values'],
  ['<code>com.rumahl.os.info</code>', '<code>user-own</code>', 'Read app, account and mode information'],
  ['<code>com.rumahl.os.capabilities</code>', '<code>user-own</code>', 'Invoke a capability another installed app provides'],
  ['<code>com.rumahl.os.clipboard</code>', '<code>user-own</code>', 'Read and write plain-text clipboard content'],
  ['<code>com.rumahl.os.apps</code>', '<code>user-own</code>', 'List the apps the user may launch'],
  ['<code>com.rumahl.os.storage</code>', '<code>app-private</code>', 'Read its own data usage and quota'],
  ['<code>com.rumahl.pets.interact</code>', '<code>user-own</code>', 'Read the active pet, trigger interactions and register menu actions'],
  ['<code>rumahl.files.read</code>', '<code>user-selected</code>, <code>explicit</code>', 'Read personal files the user selected'],
  ['<code>rumahl.files.write</code>', '<code>user-selected</code>, <code>explicit</code>', 'Write personal files the user selected'],
  ['<code>rumahl.apps.launch</code>', '<code>user-own</code>', 'Launch an app as the signed-in user'],
])}
${callout('warning', 'Unknown files permissions are rejected', 'A manifest that requests <code>rumahl.files.delete</code> is rejected before a grant can exist. For every other entry, the bridge still refuses a method unless the signed manifest declared the exact capability.')}
${callout('note', 'Not in the catalog', '<code>com.rumahl.os.background</code> and event-subscription permissions are intentionally absent. Existing always-on apps and manifest event subscriptions would need a migration; the lifecycle and event contract stays as it is.')}

<h2 id="manifest">Declare permissions</h2>
${code('json', `"permissions": [
  { "id": "com.rumahl.os.window", "scope": "user-own", "required": true, "reason": "Control its own window" },
  { "id": "com.rumahl.os.settings", "scope": "app-private", "required": true },
  { "id": "com.rumahl.os.network", "scope": "user-selected", "required": true },
  { "id": "com.rumahl.os.capabilities", "scope": "user-own", "required": true },
  { "id": "rumahl.files.read", "scope": "user-selected", "required": false }
]`, 'manifest excerpt')}
<p>A required permission must be resolved for installation to continue. An optional permission can remain ungranted; the app must handle the denial.</p>

<h2 id="grants">Grants and consent</h2>
${table(['Route', 'Purpose'], [
  ['<code>GET /api/v1/shell/apps/{id}/grants</code>', 'Read requested grants and current decisions'],
  ['<code>PUT /api/v1/shell/apps/{id}/grants</code>', 'Issue explicit consent'],
  ['<code>DELETE /api/v1/shell/apps/{id}/grants/{grant}</code>', 'Revoke one grant'],
  ['<code>GET/PUT/DELETE /api/v1/shell/apps/{id}/network/consent</code>', 'List, approve or revoke an origin consent'],
])}
<p>A grant can be durable or bound to the current browser session. Revocation takes effect on the next authorization check; do not reuse a cached private response.</p>

<h2 id="bridge-capabilities">Bridge capabilities and methods</h2>
<p>The bridge is versioned <code>rumahl.bridge.v1</code>. The shell binds the channel to the concrete <code>iframe.contentWindow</code>; an app has an opaque origin and never receives the shell session token.</p>
${table(['Capability', 'Methods'], [
  ['<code>com.rumahl.os.info</code>', '<code>os.info</code>'],
  ['<code>com.rumahl.os.theme</code>', '<code>os.theme.get</code>, theme updates via <code>os.theme.changed</code>'],
  ['<code>com.rumahl.os.notification</code>', '<code>os.notification</code>'],
  ['<code>com.rumahl.os.window</code>', '<code>os.window.close</code>, <code>minimize</code>, <code>focus</code>'],
  ['<code>com.rumahl.os.capabilities</code>', '<code>os.capabilities.invoke</code>'],
  ['<code>com.rumahl.os.settings</code>', '<code>os.settings.get</code>, <code>os.settings.set</code>'],
  ['<code>com.rumahl.os.network</code> / <code>.internet</code> / <code>.local</code>', '<code>os.net.request</code>'],
  ['<code>com.rumahl.os.warnings</code>', '<code>os.warnings.register</code>, <code>publish</code>, <code>test</code>, <code>clear</code>'],
  ['<code>com.rumahl.os.clipboard</code>', '<code>os.clipboard.read</code>, <code>os.clipboard.write</code>'],
  ['<code>com.rumahl.os.apps</code>', '<code>os.apps.list</code>'],
  ['<code>com.rumahl.os.storage</code>', '<code>os.storage.usage</code>'],
  ['<code>com.rumahl.pets.interact</code>', '<code>pets.state</code>, <code>pets.interact</code>, <code>pets.action.register</code>, <code>pets.action.unregister</code>'],
  ['<code>rumahl.files.read</code> / <code>write</code>', '<code>os.files.request</code>, <code>read</code>, <code>write</code>'],
])}
<p>A method the app did not declare is refused. The shell does not fall back to a broad baseline for a modern manifest.</p>

<h2 id="app-to-app">Talking to another app</h2>
<p>Apps never open a direct channel to each other. The interaction has four parts:</p>
<div class="step"><span class="step-number">1</span><div class="step-body"><h3>The provider declares a capability</h3><p>The signed manifest lists it in <code>providedCapabilities</code>. This says what the app can serve; it does not grant anything.</p></div></div>
<div class="step"><span class="step-number">2</span><div class="step-body"><h3>The provider registers a handler</h3><p>Inside its hosted window it calls <code>rumahl.provide(capability, handler)</code> through the bridge client.</p></div></div>
<div class="step"><span class="step-number">3</span><div class="step-body"><h3>The caller declares the capability permission</h3><p>It requests <code>com.rumahl.os.capabilities</code>. The platform checks the live account, session and installation.</p></div></div>
<div class="step"><span class="step-number">4</span><div class="step-body"><h3>The platform delivers the call</h3><p>For a running web provider, the shell delivers <code>provider.invoke</code> to its frame and returns the result. An always-on service uses the persistent <code>rumahl.channel.v1</code> channel.</p></div></div>
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
await rumahl.ready();

// Provider: declare a handler for a capability in the signed manifest.
rumahl.provide("com.example.notes.search", async (invocation) => {
  return searchNotes(invocation);
});

// Caller: ask the platform, never the provider window.
const result = await rumahl.invokeCapability("com.example.notes.search", {
  namespace: "com.example.notes",
  kind: "query",
  key: "monstera"
});`, 'bridge client')}
${callout('note', 'A capability can return a browser delivery', 'If the authorized provider is a running web app, the platform returns a browser-delivery instruction and the shell finishes the request in that frame. The caller does not need the provider’s iframe reference.')}

<h2 id="denial">Denial and debugging</h2>
${table(['Symptom', 'What to check'], [
  ['<code>403</code> on a capability call', 'Caller permission, provider declaration, live installation and session'],
  ['Method refused', 'The app did not declare the capability for that bridge method'],
  ['Provider not found', 'The provider is installed but not running; retry or open it'],
  ['Network denial', 'The exact origin is not approved, or consent was revoked'],
  ['File denial', 'The grant is missing, expired, or scoped to different resources'],
])}
<p>Do not infer success from a rendered control. Log the denial reason and offer the consent or retry path that matches it.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — leases and isolation.</li>
  <li><a href="/docs/app-packages/">App packages</a> — manifest fields.</li>
  <li><a href="/docs/sdks/">SDKs and npm</a> — bridge client, contracts and install steps.</li>
</ul>
</div>`,
};
