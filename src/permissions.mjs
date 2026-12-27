import {callout, code, table} from './ui.mjs';

export const permissions = {
  title: 'Permissions and capabilities — rumahl.dev',
  description: 'Permission scopes, the OS permission catalog, grants, consent prompts, bridge capabilities and app-to-app communication in rumahl OS.',
  slug: 'permissions',
  active: 'permissions',
  canonical: '/docs/permissions/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Permissions &amp; capabilities</span></div>
<p class="eyebrow">Apps · contract</p>
<h1>Permissions and app-to-app calls.</h1>
<p class="doc-lead">A permission request is not a grant. A capability is not a contribution. Apps talk to each other only through the platform, which knows the caller, installation, account and current consent.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 27 December 2026</span><span>Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="model">The model</h2>
${table(['Term', 'Meaning'], [
  ['Permission', 'A manifest-declared need with an allowed scope. The platform decides whether it is granted.'],
  ['Grant', 'An explicit user decision for an installation, permission, scope, optional resource list and validity.'],
  ['Capability', 'A named operation an installed app provides to other apps.'],
  ['Bridge method', 'A versioned message such as <code>os.info</code> or <code>os.capabilities.invoke</code>; the shell checks the declared manifest permission on each call.'],
])}
${callout('important', 'Consent is separate from declaration', 'Installation does not grant permissions. A capability declaration does not grant a caller access. A rendered button is not authorization. The platform checks live installation, account, session, grant and resource scope at every boundary.')}

<h2 id="scopes">Permission scopes</h2>
${table(['Scope', 'Use'], [
  ['<code>app-private</code>', 'Data or state owned by one installation only'],
  ['<code>user-own</code>', 'Resources belonging to the current account'],
  ['<code>user-selected</code>', 'The user picks the exact resources or origin'],
  ['<code>explicit</code>', 'A grant names concrete resource keys (for example picked file IDs)'],
  ['<code>family-shared</code>', 'A shared family/resource boundary (reserved; not grantable by an app consent)'],
  ['<code>system</code>', 'Platform-level policy; never inferred from a UI mode and not user-grantable'],
])}
<p>An <code>explicit</code> grant must contain resources. A <code>system</code> grant must not be narrowed to resources. Resource-scoped file grants always become <code>explicit</code> for the picked files.</p>

<h2 id="catalog">The OS permission catalog</h2>
<p>OS-owned permissions in <code>com.rumahl.os.*</code> and <code>rumahl.*</code> are a contract. Third-party apps may request their own publisher namespace, but they cannot invent a new OS capability. The catalog validates allowed scopes; an unknown <code>rumahl.files.*</code> id is rejected before a grant can exist.</p>
${table(['Permission', 'Allowed scopes', 'Purpose'], [
  ['<code>com.rumahl.os.network</code>', 'app scopes', 'Brokered HTTP(S) to public/internet destinations'],
  ['<code>com.rumahl.os.network.private</code>', 'app scopes', 'Brokered HTTP(S) to private/LAN addresses'],
  ['<code>com.rumahl.os.network.internal</code>', 'app scopes', 'Brokered HTTP(S) to loopback/internal services on this device'],
  ['<code>com.rumahl.os.settings</code>', 'app scopes', 'Read and write its own settings; secrets stay write-only'],
  ['<code>com.rumahl.os.window</code>', 'app scopes', 'Close, minimize and focus its own window'],
  ['<code>com.rumahl.os.notification</code>', 'app scopes', 'Show notifications'],
  ['<code>com.rumahl.os.emergency</code>', 'user scopes', 'Mark a notification as an emergency; does not affect weather warnings'],
  ['<code>com.rumahl.os.badge</code>', 'app scopes', 'Set or clear the app icon badge counter'],
  ['<code>com.rumahl.os.warnings</code>', 'user scopes', 'Register as a weather-warning source and publish warnings'],
  ['<code>com.rumahl.os.theme</code>', 'app scopes', 'Read the active theme values'],
  ['<code>com.rumahl.os.info</code>', 'app scopes', 'Read app/account/mode information and report diagnostics'],
  ['<code>com.rumahl.os.capabilities</code>', 'app scopes', 'Invoke a capability another installed app provides'],
  ['<code>com.rumahl.os.clipboard</code>', 'user scopes', 'Clipboard consent for runtime/streamed apps (no bridge method in v1)'],
  ['<code>com.rumahl.os.files</code>', 'user scopes', 'Local-file consent for runtime/streamed apps (distinct from personal-file bridge grants)'],
  ['<code>com.rumahl.os.background</code>', 'app scopes', 'Keep a streamed/runtime app alive after its last window closes'],
  ['<code>com.rumahl.os.startup</code>', 'user scopes', 'Start automatically with rumahl OS (consent surface)'],
  ['<code>com.rumahl.os.camera</code>', 'user scopes', 'Use the camera (consent surface)'],
  ['<code>com.rumahl.os.microphone</code>', 'user scopes', 'Use the microphone (consent surface)'],
  ['<code>com.rumahl.os.location</code>', 'user scopes', 'Use approximate location (consent surface)'],
  ['<code>com.rumahl.os.usb</code>', 'user scopes', 'Use USB devices (consent surface)'],
  ['<code>com.rumahl.os.bluetooth</code>', 'user scopes', 'Use Bluetooth devices (consent surface)'],
  ['<code>com.rumahl.os.printing</code>', 'user scopes', 'Print documents (consent surface)'],
  ['<code>com.rumahl.os.power</code>', 'user scopes', 'Keep the device awake (consent surface)'],
  ['<code>com.rumahl.os.accounts</code>', 'user scopes', 'Use the signed-in rumahl account for sign-in flows'],
  ['<code>rumahl.files.read</code>', 'user-selected, explicit', 'Read personal files the user selected'],
  ['<code>rumahl.files.write</code>', 'user-selected, explicit', 'Write personal files the user selected'],
])}
<p>“App scopes” means <code>app-private</code>, <code>user-own</code>, <code>user-selected</code> and <code>explicit</code>. “User scopes” means <code>user-own</code>, <code>user-selected</code> and <code>explicit</code>. The platform launch grant <code>rumahl.apps.launch</code> is separate from app manifest permissions.</p>
${callout('note', 'Consent surfaces are not bridge methods', 'The catalog includes consent surfaces for capabilities a runtime or platform feature can enforce (clipboard, startup, camera, microphone, printing and others). Only the methods listed below exist on the web bridge; declaring a catalog permission does not create an undeclared <code>os.*</code> method.')}

<h2 id="manifest">Declare permissions</h2>
${code('json', `"permissions": [
  { "id": "com.rumahl.os.window", "scope": "user-own", "required": true, "reason": "Control its own window" },
  { "id": "com.rumahl.os.settings", "scope": "app-private", "required": true },
  { "id": "com.rumahl.os.network", "scope": "user-selected", "required": true },
  { "id": "com.rumahl.os.notification", "scope": "user-own", "required": false, "reason": "Notify when sync finishes" },
  { "id": "rumahl.files.read", "scope": "user-selected", "required": false }
]`, 'manifest excerpt')}
<p>A required permission must be present for installation; non-file required permissions also trigger a first-launch confirmation dialog that records durable grants. An optional permission can remain ungranted; the app must handle denial and can ask later with <code>os.permissions.request</code>.</p>

<h2 id="grants">Grants and consent</h2>
${table(['Route', 'Purpose'], [
  ['<code>GET /api/v1/shell/apps/{id}/grants?installationId=…</code>', 'Read manifest requests and current session/durable grants'],
  ['<code>PUT /api/v1/shell/apps/{id}/grants?installationId=…</code>', 'Issue explicit consent for a declared permission'],
  ['<code>DELETE /api/v1/shell/apps/{id}/grants/{grant}?installationId=…</code>', 'Revoke one grant'],
  ['<code>GET/PUT/DELETE /api/v1/shell/apps/{id}/network/consent</code>', 'List, approve or revoke an origin consent, with optional private access'],
])}
${code('json', `{
  "permission": "com.rumahl.os.notification",
  "resources": [],
  "validity": "durable",
  "expiresIn": 86400
}`, 'issue a non-file grant')}
<p>Non-file OS grants are installation-wide and must send an empty <code>resources</code> array. File grants must name the picked personal-file IDs and become <code>explicit</code> grants; see <a href="/docs/personal-files/">Personal files</a>. A durable <code>rumahl.files.write</code> grant requires the account password (<code>password</code> field) and re-authenticates the user. A policy can cap grants at session scope with <code>durable-grants-disabled</code>; a session grant ends with the login session and a durable grant can expire after at most one year.</p>
<p><code>os.permissions.request</code> opens the OS prompt for a manifest-declared permission, letting the app ask at the moment of use. Required permissions are prompted on first launch. Revocation takes effect on the next authorization check; do not reuse a cached private response.</p>

<h2 id="bridge-capabilities">Bridge capabilities and methods</h2>
<p>The bridge is versioned <code>rumahl.bridge.v1</code>. The shell binds the channel to the concrete <code>iframe.contentWindow</code>; an app has an opaque origin and never receives the shell session token.</p>
${table(['Capability / permission', 'Methods / effect'], [
  ['<code>com.rumahl.os.info</code>', '<code>os.info</code>, <code>os.diagnostics</code>'],
  ['<code>com.rumahl.os.theme</code>', '<code>os.theme.get</code>, theme updates via <code>os.theme.changed</code>'],
  ['<code>com.rumahl.os.notification</code>', '<code>os.notification</code>'],
  ['<code>com.rumahl.os.emergency</code>', 'Modifier for <code>os.notification</code> with <code>emergency: true</code>'],
  ['<code>com.rumahl.os.badge</code>', '<code>os.badge.set</code>'],
  ['<code>com.rumahl.os.window</code>', '<code>os.window.close</code>, <code>minimize</code>, <code>focus</code>'],
  ['<code>com.rumahl.os.capabilities</code>', '<code>os.capabilities.invoke</code>'],
  ['<code>com.rumahl.os.settings</code>', '<code>os.settings.get</code>, <code>os.settings.set</code>'],
  ['<code>com.rumahl.os.network</code> / <code>.private</code> / <code>.internal</code>', '<code>os.net.request</code>; each class needs its own permission and grant'],
  ['<code>com.rumahl.os.warnings</code>', '<code>os.warnings.register</code>, <code>publish</code>, <code>test</code>, <code>clear</code>'],
  ['<code>rumahl.files.read</code> / <code>write</code>', '<code>os.files.request</code>, <code>read</code>, <code>write</code>'],
  ['Any declared permission', '<code>os.permissions.request</code> opens consent for that declared permission'],
  ['<code>com.rumahl.os.background</code>', 'Consent checked by the stream runtime; no separate bridge method'],
  ['<code>com.rumahl.os.clipboard</code>', 'Runtime clipboard consent; no <code>os.clipboard.*</code> bridge method in v1'],
])}
<p>A method the app did not declare is refused. The shell does not fall back to a broad baseline for a modern manifest. Some permissions also have runtime effects outside the bridge: network classes and background grants are rechecked server-side for each request/session.</p>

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
${callout('note', 'A capability can return a browser delivery', 'If the authorized provider is a running web app, the platform returns a browser-delivery instruction and the shell finishes the request in that frame. The caller does not need the provider’s iframe reference. See <a href="/docs/app-to-app/">Share data between apps</a>.')}

<h2 id="denial">Denial and debugging</h2>
${table(['Symptom', 'What to check'], [
  ['<code>403</code> on a capability call', 'Caller permission, provider declaration, live installation and session'],
  ['Method refused', 'The app did not declare the capability for that bridge method'],
  ['Permission prompt refused', 'The permission is not declared in the manifest, the user declined, or durable grants are disabled by policy'],
  ['Provider not found', 'The provider is installed but not running; retry or open it'],
  ['Network denial', 'The exact origin or address-class permission/grant is missing, or consent was revoked'],
  ['File denial', 'The grant is missing, expired, or scoped to different file IDs'],
  ['Warning publish refused', 'See <a href="/docs/weather-warnings/">Weather warnings</a> for schema and limits'],
  ['Stream launch unavailable', 'See <a href="/docs/streams/">Streams &amp; Display Engine</a>; the engine provider or session grant is missing'],
])}
<p>Do not infer success from a rendered control. Log the denial reason and offer the consent or retry path that matches it.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — leases and isolation.</li>
  <li><a href="/docs/app-packages/">App packages</a> — manifest fields.</li>
  <li><a href="/docs/app-diagnostics/">Diagnostics &amp; prompts</a> — first-launch and on-demand consent.</li>
  <li><a href="/docs/api/#consent">API reference: consent</a> — grant and network-consent routes.</li>
  <li><a href="/docs/bridge-reference/">Bridge SDK reference</a> — complete method surface.</li>
</ul>
</div>`,
};
