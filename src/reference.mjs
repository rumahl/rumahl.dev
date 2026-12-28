import {callout, icon, table} from './ui.mjs';

function refLink(href, title, body) {
  return `<a class="rwds-card content-card reference-link" href="${href}">
    <h3>${title}</h3>
    <p>${body}</p>
    <b>Open ${icon('arrow-right')}</b>
  </a>`;
}

export const reference = {
  title: 'Reference hub — rumahl.dev',
  description: 'Look up rumahl OS bridge methods, permissions, HTTP API routes, manifest fields, limits and error codes from one reference page.',
  slug: 'reference',
  active: 'reference',
  canonical: '/docs/reference/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Reference</span></div>
<p class="eyebrow">Apps · reference</p>
<h1>Reference, at a glance.</h1>
<p class="doc-lead">The fast lookup for the exact contract: bridge methods, permission ids, HTTP route groups, manifest fields, limits and error codes. Follow a row to the full page when you need examples or every field.</p>
<div class="doc-meta"><span>Lookup tables</span><span>Updated 27 December 2026</span><span>Bridge v1 · Package format v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('note', 'Prefer a task?', 'If you know what you want to build but not which method to use, open the <a href="/docs/guides/">how-to guides</a> or search with <code>Ctrl+K</code> / <code>⌘K</code>.')}

<h2 id="start">Find the contract</h2>
${table(['Question', 'Where to look'], [
  ['Which bridge method or helper do I call?', '<a href="#bridge">Bridge methods</a> · <a href="/docs/bridge-reference/">Bridge SDK reference</a>'],
  ['Which permission id and scope does it need?', '<a href="#permissions">Permissions</a> · <a href="/docs/permissions/">Permissions &amp; capabilities</a>'],
  ['Which HTTP route or request shape exists?', '<a href="/docs/api/">HTTP API reference</a> · <a href="/docs/api-guide/">HTTP API guide</a>'],
  ['What can I put in the manifest?', '<a href="#manifest">Manifest fields</a> · <a href="/docs/app-packages/">App packages</a>'],
  ['What are the size, time or count limits?', '<a href="#limits">Limits</a>'],
  ['What does this error code mean?', '<a href="#errors">Bridge errors</a> · <a href="/docs/troubleshooting/">Troubleshooting</a>'],
  ['Which runtime should I choose?', '<a href="/docs/runtime-kinds/">Runtime kinds</a> · <a href="/docs/streams/">Streams &amp; RLR</a>'],
  ['Which version am I targeting?', '<a href="/docs/versioning/">Versions &amp; compatibility</a>'],
  ['How do I register my own publisher key?', '<a href="/docs/publisher-signing/">Publisher signing</a>'],
])}

<h2 id="bridge">Bridge methods</h2>
<p>Web apps reach the shell through <code>rumahl.bridge.v1</code> over <code>window.postMessage</code>. A method is refused unless the signed manifest declares the capability in the last column.</p>
${table(['Method', 'Typed helper', 'Capability', 'What it does'], [
  ['<code>os.info</code>', '<code>rumahl.info()</code>', '<code>com.rumahl.os.info</code>', 'Bounded app, account and presentation mode'],
  ['<code>os.diagnostics</code>', '<code>rumahl.reportActivity()</code> / raw', '<code>com.rumahl.os.info</code>', 'Report a non-sensitive activity or background error'],
  ['<code>os.theme.get</code> / <code>os.theme.changed</code>', '<code>rumahl.theme()</code> / <code>watchTheme()</code>', '<code>com.rumahl.os.theme</code>', 'Read and follow the semantic palette'],
  ['<code>os.notification</code>', '<code>rumahl.notify()</code>', '<code>com.rumahl.os.notification</code>', 'Send a notification; <code>emergency</code> also needs <code>com.rumahl.os.emergency</code>'],
  ['<code>os.badge.set</code>', '<code>rumahl.setBadge()</code> / <code>clearBadge()</code>', '<code>com.rumahl.os.badge</code>', 'Set or clear the app icon badge counter (0–9999)'],
  ['<code>os.window.close</code> / <code>minimize</code> / <code>focus</code>', '<code>rumahl.window.*</code>', '<code>com.rumahl.os.window</code>', 'Control the app’s own window'],
  ['<code>os.settings.get</code> / <code>set</code>', '<code>rumahl.settings()</code> / <code>setSettings()</code>', '<code>com.rumahl.os.settings</code>', 'Read or write the app’s own settings; secrets are write-only'],
  ['<code>os.net.request</code>', '<code>rumahl.requestNetwork()</code>', '<code>com.rumahl.os.network</code> (+ <code>.private</code> / <code>.internal</code>)', 'Brokered HTTP(S) request to a consented origin and address class'],
  ['<code>os.capabilities.invoke</code>', '<code>rumahl.invokeCapability()</code>', '<code>com.rumahl.os.capabilities</code>', 'Call another app’s provided capability'],
  ['<code>provider.invoke</code> (shell → provider)', '<code>rumahl.provide()</code>', '<code>providedCapabilities[]</code>', 'Handle a capability invocation inside the provider app'],
  ['<code>os.files.request</code> / <code>read</code> / <code>write</code>', '<code>rumahl.call(...)</code>', '<code>rumahl.files.read</code> / <code>write</code>', 'Consented personal-file access (picker + read/write)'],
  ['<code>os.warnings.register</code> / <code>publish</code> / <code>test</code> / <code>clear</code>', '<code>rumahl.call(...)</code>', '<code>com.rumahl.os.warnings</code>', 'Register as an OS weather-warning source and publish warnings'],
  ['<code>os.permissions.request</code>', '<code>rumahl.requestPermission()</code>', 'Declared permission itself', 'Ask the OS consent dialog for a manifest-declared permission'],
])}
${callout('note', 'Bridge is a web-app contract', 'Container apps are reached over HTTP through the app host (with an injected file picker bridge for HTML file inputs) and have no general action bridge. Streamed apps use the stream/window protocol and no web bridge. Native apps are reserved for signed system packages in this release.')}

<h2 id="permissions">Permissions</h2>
${table(['Permission id', 'Allowed scope', 'Allows'], [
  ['<code>com.rumahl.os.network</code>', 'app scopes', 'Brokered HTTP(S) to public origins'],
  ['<code>com.rumahl.os.network.private</code>', 'app scopes', 'Brokered HTTP(S) to private/LAN origins'],
  ['<code>com.rumahl.os.network.internal</code>', 'app scopes', 'Brokered HTTP(S) to loopback/internal services'],
  ['<code>com.rumahl.os.settings</code>', 'app scopes', 'Own settings; secrets stay write-only'],
  ['<code>com.rumahl.os.notification</code>', 'app scopes', 'Show notifications'],
  ['<code>com.rumahl.os.emergency</code>', 'user scopes', 'Mark a notification as emergency'],
  ['<code>com.rumahl.os.badge</code>', 'app scopes', 'Set the app icon badge'],
  ['<code>com.rumahl.os.warnings</code>', 'user scopes', 'Register as a weather-warning source and publish warnings'],
  ['<code>com.rumahl.os.window</code>', 'app scopes', 'Close, minimize and focus its own window'],
  ['<code>com.rumahl.os.info</code>', 'app scopes', 'Read app/account/mode info and report diagnostics'],
  ['<code>com.rumahl.os.theme</code>', 'app scopes', 'Read active theme values'],
  ['<code>com.rumahl.os.capabilities</code>', 'app scopes', 'Invoke another app’s capability'],
  ['<code>com.rumahl.os.background</code>', 'app scopes', 'Keep a runtime/streamed app alive after its last window closes'],
  ['<code>com.rumahl.os.clipboard</code>', 'user scopes', 'Clipboard sync consent for runtime apps'],
  ['<code>com.rumahl.os.files</code>', 'user scopes', 'Local-file runtime consent surface'],
  ['<code>com.rumahl.os.startup</code>, <code>.camera</code>, <code>.microphone</code>, <code>.location</code>, <code>.usb</code>, <code>.bluetooth</code>, <code>.printing</code>, <code>.power</code>, <code>.accounts</code>', 'user scopes', 'Consent surfaces for runtime/platform capabilities'],
  ['<code>rumahl.files.read</code>', 'user-selected, explicit', 'Read selected personal files'],
  ['<code>rumahl.files.write</code>', 'user-selected, explicit', 'Write selected personal files'],
])}
<p>App scopes = <code>app-private</code>, <code>user-own</code>, <code>user-selected</code>, <code>explicit</code>. User scopes = <code>user-own</code>, <code>user-selected</code>, <code>explicit</code>. Unknown <code>rumahl.files.*</code> ids are rejected; every catalog id is scope-checked. Installation is not a grant; the live account, session, installation and consent are checked on each boundary. See <a href="/docs/permissions/">Permissions &amp; capabilities</a> for grants, scopes and denial rules.</p>

<h2 id="manifest">Manifest fields</h2>
${table(['Field', 'Purpose'], [
  ['<code>formatVersion</code>', 'Must be <code>1</code>'],
  ['<code>publisherId</code>', 'Trust-store publisher identity'],
  ['<code>app.appId</code> / <code>version</code> / <code>displayName</code>', 'Stable app identity and display metadata'],
  ['<code>app.runtime.kind</code>', '<code>web</code>, <code>container</code>, <code>native</code> or <code>upstream</code>'],
  ['<code>app.runtime.entrypoints[]</code>', '<code>web-asset</code>, <code>container-artifact</code>, <code>native-artifact</code> (with <code>abi</code>) or <code>endpoint</code> (service, protocol, port, path, health)'],
  ['<code>app.runtime.services[]</code>', 'Container images, secrets, volumes, ports, dependencies and shared-service metadata'],
  ['<code>app.service</code>', 'Standalone shared service provider: kind and <code>database</code>/<code>keyspace</code> isolation'],
  ['<code>app.lifecycle</code>', '<code>on-demand</code> or <code>always-on</code>'],
  ['<code>app.system</code>', 'Optional <code>app</code> or <code>service</code>; only <code>com.rumahl</code> publishers; native and reserved system capabilities require it'],
  ['<code>app.permissions[]</code>', 'Permission id, scope, required flag and optional reason'],
  ['<code>app.settings[]</code>', 'Manifest settings and write-only secrets; optional <code>env</code> and plain <code>default</code>'],
  ['<code>app.providedCapabilities[]</code>', 'Operations the app serves to other apps'],
  ['<code>app.connectors[]</code>', 'External service target plus container entrypoint'],
  ['<code>app.surfaces[]</code>', 'Shell surfaces: declarative card or isolated web frame'],
  ['<code>app.streamPresentation</code>', 'Streamed app entrypoint and display preferences (Display Engine capability required)'],
  ['<code>app.distribution</code>', 'Signed vendor distribution metadata: <code>bundled</code>, <code>upstream</code> or <code>external</code>'],
  ['<code>files[]</code>', 'Generated by <code>rumahl-package sign</code>: path, size, SHA-256 for every payload file'],
])}
${callout('warning', 'Unknown manifest fields are rejected', 'Use the documented fields only. Do not add custom top-level metadata; put listing disclosures in the store listing and app UI. Database and OIDC declarations are core platform resources and are not accepted in the v1 package manifest parser.')}

<h2 id="http">HTTP API quick index</h2>
${table(['Prefix / route', 'What it covers', 'Full list'], [
  ['<code>/api/v1/shell/apps</code>', 'Catalog, launch, settings, runtime, logs, environment, ports, memory, import, uninstall', '<a href="/docs/api/#apps">API: Apps</a>'],
  ['<code>/api/v1/shell/apps/operations</code>', 'Install/update/uninstall/start/stop operation records', '<a href="/docs/api/#apps">API: Apps</a>'],
  ['<code>/api/v1/shell/apps/{id}/grants</code>', 'Permission grants and consent', '<a href="/docs/api/#consent">API: Consent</a>'],
  ['<code>/api/v1/shell/apps/{id}/network/request</code>', 'Brokered HTTP(S) request and network consent', '<a href="/docs/api/#consent">API: Consent</a>'],
  ['<code>/api/v1/shell/capabilities/invoke</code>', 'Invoke a declared capability', '<a href="/docs/api/#apps">API: Apps</a>'],
  ['<code>/api/v1/shell/store/...</code>', 'Fetch source index, image proxy, trust and app update policy', '<a href="/docs/api/#store">API: Store</a>'],
  ['<code>/api/v1/shell/streams/...</code>', 'List/grant streams, proxies, WebRTC/WS, windows, intents, file picker, drag', '<a href="/docs/api/#streams">API: Streams</a>'],
  ['<code>/api/v1/shell/surfaces/{id}/frame</code>', 'Resolve a signed shell surface frame lease', '<a href="/docs/api/#apps">API: Apps</a>'],
  ['<code>/api/v1/shell/fs</code> / <code>/api/v1/files</code>', 'Shell workspace and personal files', '<a href="/docs/api/#files">API: Files</a>'],
  ['<code>/api/v1/shell/warnings</code>', 'Weather warning registration and publishing', '<a href="/docs/api/#warnings">API: Warnings</a>'],
  ['<code>/api/v1/shell/system...</code>', 'System info, network settings, web settings, power, updates', '<a href="/docs/api/#system">API: System</a>'],
  ['<code>/api/v1/recovery/...</code>', 'Recovery status, diagnostics, backups and host actions', '<a href="/docs/api/#recovery">API: Recovery</a>'],
  ['<code>/.well-known/openid-configuration</code>', 'OpenID Provider metadata, authorize, token, JWKS', '<a href="/docs/api/#oidc">API: OIDC</a>'],
])}
<p>The browser shell uses a same-origin session cookie; installed apps use the bridge instead. Mutating requests require the exact shell origin. See the <a href="/docs/api/">complete API reference</a> and <a href="/docs/api-guide/">HTTP API guide</a> for bodies and response shapes.</p>

<h2 id="limits">Limits</h2>
${table(['Area', 'Limit'], [
  ['Manifest', '1 MiB, unknown fields rejected'],
  ['Package files', '2,048 files; 64 MiB per file; 256 MiB total payload'],
  ['Import request body', '64 MiB'],
  ['Launch lease', '90 seconds; renewable while the window stays open (renew response suggests 30 s)'],
  ['Bridge request timeout', '5 seconds by default (client option <code>timeoutMs</code>)'],
  ['Settings', '64 settings per app; 64 KiB plain; 16 KiB secret; 64 keys per write; 4 KiB text default'],
  ['Network request', '20 s total / 10 s connect; 256 KiB body; 1 MiB default / 2 MiB max response; 16 allowlisted headers; no redirects or cookies'],
  ['Notification', 'Message 512, title 128, description 512, image URL 2048, meta 64, 2 buttons, button label 64'],
  ['Badge', 'Integer 0–9999; visible label caps at 99+'],
  ['Personal files', 'File ID 32 hex; 12 MiB decoded per bridge read/write; 16 MiB platform write route; 64 resources per grant'],
  ['Weather warnings', '1–8 per publish; ID 64; headline 160; description 2048; instruction 1024; area 512; region/event/sender 120; severity 64; expiry ≤ 7 days (tests ≤ 1 hour); 16/source, 64 active'],
  ['Streams', 'Session UUID; 60 s stream ticket cookie; 16 MiB proxy response; 16 MiB WS message/frame; stream root query only <code>socket_worker=false</code>, <code>useCssScaling=true</code>'],
  ['Shell events', '1024-byte messages/frames; operation detail 200/300 bytes; progress 0–100'],
  ['Store index fetch', '15 s timeout; 32 MiB document; HTTPS only; no redirects'],
])}

<h2 id="errors">Bridge errors</h2>
${table(['Code', 'Meaning'], [
  ['<code>not-embedded</code>', 'The page is not running inside a rumahl shell frame'],
  ['<code>denied</code>', 'Capability missing or policy/consent refusal'],
  ['<code>invalid-params</code>', 'The request payload does not match the schema'],
  ['<code>no-provider</code>', 'A capability handler was not registered'],
  ['<code>unknown-method</code>', 'Method is not part of the v1 bridge surface'],
  ['<code>timeout</code>', 'No response within the bridge timeout'],
  ['<code>failed</code>', 'The platform or provider operation failed'],
  ['<code>disposed</code>', 'The client was disposed before the call completed'],
])}

<h2 id="pages">Full reference pages</h2>
<div class="content-grid reference-grid">
  ${refLink('/docs/api/', 'HTTP API reference', 'All current shell, file, app, system, store, stream, recovery and OIDC routes.')}
  ${refLink('/docs/api-guide/', 'HTTP API guide', 'Sessions, origin checks, examples, limits and status codes.')}
  ${refLink('/docs/bridge-reference/', 'Bridge SDK reference', 'Wire protocol, methods, types, settings, network, files, warnings and capabilities.')}
  ${refLink('/docs/shell-events/', 'Shell events', 'WebSocket event stream, operation events, reconnect rules and bounds.')}
  ${refLink('/docs/app-packages/', 'App packages', 'Manifest fields, services, surfaces, streamPresentation, assets and signing.')}
  ${refLink('/docs/publisher-signing/', 'Publisher signing', 'Download rumahl-package, register a publisher key with proof of possession, sign releases and rotate or revoke keys.')}
  ${refLink('/docs/permissions/', 'Permissions & capabilities', 'Scopes, catalog, grants, consent prompts and app-to-app calls.')}
  ${refLink('/docs/runtime-kinds/', 'Runtime kinds', 'Web, container, native/system, upstream/RLR contracts.')}
  ${refLink('/docs/streams/', 'Streams & RLR', 'Display Engine, streamPresentation, window protocol and RLR alpha boundaries.')}
</div>
</div>`,
};
