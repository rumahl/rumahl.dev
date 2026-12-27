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
  ['Which runtime should I choose?', '<a href="/docs/runtime-kinds/">Runtime kinds</a>'],
  ['Which version am I targeting?', '<a href="/docs/versioning/">Versions &amp; compatibility</a>'],
])}

<h2 id="bridge">Bridge methods</h2>
<p>Web apps reach the shell through <code>rumahl.bridge.v1</code> over <code>window.postMessage</code>. A method is refused unless the signed manifest declares the capability in the last column.</p>
${table(['Method', 'Typed helper', 'Capability', 'What it does'], [
  ['<code>os.info</code>', '<code>rumahl.info()</code>', '<code>com.rumahl.os.info</code>', 'Bounded app, account and presentation mode'],
  ['<code>os.theme.get</code> / <code>os.theme.changed</code>', '<code>rumahl.theme()</code> / <code>watchTheme()</code>', '<code>com.rumahl.os.theme</code>', 'Read and follow the semantic palette'],
  ['<code>os.notification</code>', '<code>rumahl.notify()</code>', '<code>com.rumahl.os.notification</code>', 'Send a notification; <code>emergency</code> also needs <code>com.rumahl.os.emergency</code>'],
  ['<code>os.window.close</code> / <code>minimize</code> / <code>focus</code>', '<code>rumahl.window.*</code>', '<code>com.rumahl.os.window</code>', 'Control the app’s own window'],
  ['<code>os.settings.get</code> / <code>set</code>', '<code>rumahl.settings()</code> / <code>setSettings()</code>', '<code>com.rumahl.os.settings</code>', 'Read or write the app’s own settings; secrets are write-only'],
  ['<code>os.net.request</code>', '<code>rumahl.requestNetwork()</code>', '<code>com.rumahl.os.network</code>', 'Brokered HTTP(S) request to a consented origin'],
  ['<code>os.capabilities.invoke</code>', '<code>rumahl.invokeCapability()</code>', '<code>com.rumahl.os.capabilities</code>', 'Call another app’s provided capability'],
  ['<code>provider.invoke</code> (shell → provider)', '<code>rumahl.provide()</code>', '<code>providedCapabilities[]</code>', 'Handle a capability invocation inside the provider app'],
  ['<code>os.files.request</code> / <code>read</code> / <code>write</code>', '<code>rumahl.call(...)</code>', '<code>rumahl.files.read</code> / <code>write</code>', 'Consented personal-file access'],
  ['<code>os.warnings.register</code> / <code>publish</code> / <code>test</code> / <code>clear</code>', '<code>rumahl.call(...)</code>', '<code>com.rumahl.os.warnings</code>', 'Register as an OS weather-warning source'],
  ['<code>pets.state</code> / <code>interact</code> / <code>action.register</code> / <code>action.unregister</code>', '<code>rumahl.call(...)</code>', '<code>com.rumahl.pets.interact</code>', 'Optional pet surface interactions'],
])}
${callout('note', 'Bridge is a web-app contract', 'Container apps are reached over HTTP through the app host and have no general action bridge. Native apps are headless and have no bridge, app database, OIDC client or runtime secret in this release.')}

<h2 id="permissions">Permissions</h2>
${table(['Permission id', 'Allowed scope', 'Allows'], [
  ['<code>com.rumahl.os.network</code>', '<code>user-selected</code>', 'Brokered HTTP(S), public and private origins'],
  ['<code>com.rumahl.os.network.internet</code>', '<code>user-selected</code>', 'Public origins only'],
  ['<code>com.rumahl.os.network.local</code>', '<code>user-selected</code>', 'Private/local origins only'],
  ['<code>com.rumahl.os.settings</code>', '<code>app-private</code>', 'Own settings; secrets stay write-only'],
  ['<code>com.rumahl.os.notification</code>', '<code>user-own</code>', 'Show notifications'],
  ['<code>com.rumahl.os.emergency</code>', '<code>user-own</code>', 'Mark a notification as an emergency'],
  ['<code>com.rumahl.os.warnings</code>', '<code>user-own</code>', 'Register as a weather-warning source and publish warnings'],
  ['<code>com.rumahl.os.window</code>', '<code>user-own</code>', 'Close, minimize and focus its own window'],
  ['<code>com.rumahl.os.info</code>', '<code>user-own</code>', 'Read app, account and mode information'],
  ['<code>com.rumahl.os.theme</code>', '<code>user-own</code>', 'Read active theme values'],
  ['<code>com.rumahl.os.capabilities</code>', '<code>user-own</code>', 'Invoke another app’s capability'],
  ['<code>com.rumahl.os.clipboard</code>', '<code>user-own</code>', 'Read and write plain-text clipboard'],
  ['<code>com.rumahl.os.apps</code>', '<code>user-own</code>', 'List launchable apps'],
  ['<code>com.rumahl.os.storage</code>', '<code>app-private</code>', 'Read its own data usage and quota'],
  ['<code>rumahl.files.read</code>', '<code>user-selected</code>, <code>explicit</code>', 'Read selected personal files'],
  ['<code>rumahl.files.write</code>', '<code>user-selected</code>, <code>explicit</code>', 'Write selected personal files'],
  ['<code>rumahl.apps.launch</code>', '<code>user-own</code>', 'Launch an app as the signed-in user'],
  ['<code>com.rumahl.pets.interact</code>', '<code>user-own</code>', 'Read the active pet and interact with it'],
])}
<p>Unknown OS-owned permission ids are rejected. Installation is not a grant; the live account, session, installation and consent are checked on each call. See <a href="/docs/permissions/">Permissions &amp; capabilities</a> for grants, scopes and denial rules.</p>

<h2 id="manifest">Manifest fields</h2>
${table(['Field', 'Purpose'], [
  ['<code>formatVersion</code>', 'Must be <code>1</code>'],
  ['<code>publisherId</code>', 'Trust-store publisher identity'],
  ['<code>app.appId</code> / <code>version</code> / <code>displayName</code>', 'Stable app identity and display metadata'],
  ['<code>app.runtime.kind</code>', '<code>web</code>, <code>container</code> or <code>native</code>'],
  ['<code>app.runtime.entrypoints[]</code>', '<code>web-asset</code>, <code>container-artifact</code>, <code>native-artifact</code> or <code>endpoint</code>'],
  ['<code>app.runtime.services[]</code>', 'Container images, secrets, volumes, ports and shared-service metadata'],
  ['<code>app.service</code>', 'Standalone shared service provider: kind and isolation'],
  ['<code>app.lifecycle</code>', '<code>on-demand</code> or <code>always-on</code>'],
  ['<code>app.permissions[]</code>', 'Permission id, scope, required flag and optional reason'],
  ['<code>app.settings[]</code>', 'Manifest-declared settings and write-only secrets'],
  ['<code>app.providedCapabilities[]</code>', 'Operations the app serves to other apps'],
  ['<code>app.connectors[]</code>', 'External service target plus container entrypoint'],
  ['<code>app.surfaces[]</code>', 'Shell widget or companion surfaces'],
  ['<code>app.databases[]</code>', 'Logical app database declarations'],
  ['<code>files[]</code>', 'Generated by <code>rumahl-package sign</code>: path, size, SHA-256 for every payload file'],
])}
${callout('warning', 'Unknown manifest fields are rejected', 'Use the documented fields only. Do not add custom top-level metadata; put listing disclosures in the store listing and app UI.')}

<h2 id="http">HTTP API quick index</h2>
${table(['Prefix / route', 'What it covers', 'Full list'], [
  ['<code>/api/v1/shell/apps</code>', 'Catalog, launch, settings, runtime, import, uninstall', '<a href="/docs/api/#apps">API: Apps</a>'],
  ['<code>/api/v1/shell/apps/{id}/grants</code>', 'Permission grants and consent', '<a href="/docs/api/#consent">API: Consent</a>'],
  ['<code>/api/v1/shell/apps/{id}/network/request</code>', 'Brokered HTTP(S) request and network consent', '<a href="/docs/api/#consent">API: Consent</a>'],
  ['<code>/api/v1/shell/capabilities/invoke</code>', 'Invoke a declared capability', '<a href="/docs/api/#apps">API: Apps</a>'],
  ['<code>/api/v1/shell/store/...</code>', 'Fetch source index, image proxy, trust and update policy', '<a href="/docs/api/#store-install">API: Store</a>'],
  ['<code>/api/v1/shell/apps/install</code>', 'OS-owned install job preview, start, confirm and poll', '<a href="/docs/api/#store-install">API: Store</a>'],
  ['<code>/api/v1/shell/fs</code> / <code>/api/v1/files</code>', 'Shell workspace and personal files', '<a href="/docs/api/#files">API: Files</a>'],
  ['<code>/api/v1/shell/warnings</code>', 'Weather warning registration and publishing', '<a href="/docs/api/#warnings">API: Warnings</a>'],
  ['<code>/api/v1/recovery/...</code>', 'Recovery status, diagnostics, backups and host actions', '<a href="/docs/api/#recovery">API: Recovery</a>'],
  ['<code>/.well-known/openid-configuration</code>', 'OpenID Provider metadata, authorize, token, JWKS', '<a href="/docs/api/#oidc">API: OIDC</a>'],
])}
<p>The browser shell uses a same-origin session cookie; installed apps use the bridge instead. Mutating requests require the exact shell origin. See the <a href="/docs/api/">complete API reference</a> and <a href="/docs/api-guide/">HTTP API guide</a> for bodies and response shapes.</p>

<h2 id="limits">Limits</h2>
${table(['Area', 'Limit'], [
  ['Manifest', '1 MiB, unknown fields rejected'],
  ['Package files', '2,048 files; 64 MiB per file; 256 MiB total payload'],
  ['Import request body', '32 MiB'],
  ['Launch lease', '90 seconds; renewable while the window stays open'],
  ['Settings', '64 settings per app; 64 KiB plain; 16 KiB secret; 64 keys per write'],
  ['Network request', '20 s total / 10 s connect; 256 KiB body; 2 MiB response cap; 16 allowlisted headers; no redirects or cookies'],
  ['Notification', 'Message 512, title 128, description 512, image URL 2048, meta 64, 2 buttons, button label 64'],
  ['Bridge request timeout', '5 seconds by default (client option <code>timeoutMs</code>)'],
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
  ${refLink('/docs/api/', 'HTTP API reference', 'All documented shell, app, store, recovery and OIDC routes.')}
  ${refLink('/docs/api-guide/', 'HTTP API guide', 'Sessions, origin checks, examples, limits and status codes.')}
  ${refLink('/docs/bridge-reference/', 'Bridge SDK reference', 'Wire protocol, methods, types, settings, network and capabilities.')}
  ${refLink('/docs/app-packages/', 'App packages', 'Manifest fields, asset rules, service stacks and signing.')}
  ${refLink('/docs/permissions/', 'Permissions & capabilities', 'Scopes, grants, consent and app-to-app calls.')}
  ${refLink('/docs/sdks/', 'SDKs & npm', 'Published packages, workspace packages and package CLI.')}
  ${refLink('/docs/versioning/', 'Versions & compatibility', 'Package, bridge, store and API compatibility promises.')}
  ${refLink('/docs/runtime-kinds/', 'Runtime kinds', 'Web, container, native and Linux Runtime contracts.')}
</div>
</div>`,
};
