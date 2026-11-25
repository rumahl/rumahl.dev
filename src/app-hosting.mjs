import {callout, code, table} from './ui.mjs';

export const appHosting = {
  title: 'Hosting and bridge — rumahl.dev',
  description: 'Catalog, launch authority, isolated app origins, leases, the rumahl.bridge.v1 protocol and capability channels.',
  slug: 'app-hosting',
  active: 'app-hosting',
  canonical: '/docs/app-hosting/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Hosting & bridge</span></div>
<p class="eyebrow">Apps · runtime</p>
<h1>Hosting, leases and the bridge.</h1>
<p class="doc-lead">Installed apps are not trusted shell code. The platform authorizes a launch for a live account, gives the window a short-lived lease and exposes only declared bridge methods.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 25 November 2026</span><span>rumahl.bridge.v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="catalog">Catalog and launch authority</h2>
<p>The catalog is bounded and session-filtered. A launch is authorized again for the live account, installation and grants; an installation that was removed cannot authorize a replacement.</p>
${table(['Route', 'Purpose'], [
  ['<code>GET /api/v1/shell/apps</code>', 'Bounded, session-filtered app catalog'],
  ['<code>POST /api/v1/shell/apps/{id}/launch</code>', 'Authorize launch and return a frame URL plus short-lived lease'],
  ['<code>GET/POST /api/v1/shell/apps/{id}/runtime</code>', 'Read runtime state or send a runtime action'],
  ['<code>POST /api/v1/shell/apps/import</code>', 'Import a verified package'],
  ['<code>POST /api/v1/shell/capabilities/invoke</code>', 'Invoke a declared capability through the platform'],
])}
<p>A launch response carries a frame URL, a lease and a renewal interval. The shell refreshes the catalog on snapshot revisions and at a regular interval, failing closed on errors.</p>

<h2 id="isolation">Isolation</h2>
<ul>
  <li>Each installation uses <code>&lt;installation-uuid&gt;.&lt;RUMAHL_APP_HOST_SUFFIX&gt;</code>, normally <code>apps.&lt;shell-host&gt;</code>.</li>
  <li>Assets are served under <code>/launch/&lt;256-bit-random-lease&gt;/&lt;manifest-path&gt;</code>.</li>
  <li>A lease is bound to one session and installation, expires after 90 seconds without renewal and lives in memory only.</li>
  <li>The iframe uses <code>sandbox="allow-scripts"</code> without <code>allow-same-origin</code>.</li>
  <li>App hosts never route to shell APIs and strip cookies and <code>Authorization</code>.</li>
  <li>Apps receive no shell session token or broad platform bearer credential.</li>
</ul>
${callout('warning', 'A lease is not a platform token', 'It authorizes asset transport for one frame, one session and one installation. It cannot be reused as a shell credential or a file path.')}

<h2 id="bridge">The bridge protocol</h2>
<p>Installed apps reach the shell only through <code>window.postMessage</code> using <code>rumahl.bridge.v1</code>. The channel is bound to the frame’s <code>contentWindow</code>; <code>event.origin</code> is <code>"null"</code> for a sandboxed app.</p>
${table(['Method', 'Purpose'], [
  ['<code>os.info</code>', 'Bounded shell and app information'],
  ['<code>os.theme.get / os.theme.changed</code>', 'Read and follow the semantic OS palette'],
  ['<code>os.settings.get / os.settings.set</code>', 'Read or write the app’s own manifest settings'],
  ['<code>os.notification</code>', 'Send a user notification'],
  ['<code>os.window.*</code>', 'Close, minimize or focus the app window'],
  ['<code>os.capabilities.invoke</code>', 'Invoke another installed app’s declared capability'],
  ['<code>os.warnings.*</code>', 'Register, publish, test or clear OS weather warnings'],
  ['<code>os.files.request</code> / <code>read</code> / <code>write</code>', 'Consented personal-file access'],
  ['<code>os.settings.get</code> / <code>os.settings.set</code>', 'Read or write the app’s own settings'],
  ['<code>os.net.request</code>', 'Brokered HTTP(S) request to a consented origin'],
  ['<code>pets.*</code>', 'Optional pet interaction surface'],
])}
${code('js', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
await rumahl.ready();

// Providers register one handler per declared capability.
rumahl.provide('com.example.notes.search', async (invocation) => {
  const query = String(invocation.resource?.key ?? '').toLowerCase();
  return notes
    .filter((note) => note.title.toLowerCase().includes(query))
    .map((note) => ({ id: note.id, title: note.title }));
});`, 'hosted app')}
<p>The app-side bridge client ships with the shell contracts. It binds messages to the current frame and refuses methods the app did not declare. The same client exposes settings, network, theme and window helpers.</p>

<h2 id="channels">Capabilities and channels</h2>
<p>The capability registry is derived from installed apps. The platform grants each capability to existing accounts at install, but a grant still needs a live session and installation when it is used.</p>
<ul>
  <li>A web provider is reached through its frame; an always-on service can connect over the persistent <code>rumahl.channel.v1</code> loopback channel with a hello/token handshake.</li>
  <li>Deliveries wait for the bridge handshake so provider registration is not raced.</li>
  <li>Theme changes are pushed to apps and streamed services as <code>--rumahl-*</code> variables.</li>
  <li>Standalone services can be embedded through the same-origin stream proxy under <code>/api/v1/shell/streams/{id}/</code>.</li>
</ul>

<h2 id="settings">Settings and brokered network</h2>
<p>Apps that declare <code>com.rumahl.os.settings</code> persist manifest values bound to the installation. Apps that declare <code>com.rumahl.os.network</code> ask the platform to perform an HTTP(S) request to an origin the user approved for that installation.</p>
${callout('note', 'The network broker is for data, not for the interface', 'CSS, JavaScript, fonts, icons and images belong in the signed package. Use <code>com.rumahl.os.network</code> for live data or a user-connected service, not for the UI shell.')}
<ul>
  <li>Settings: <code>GET/PUT /api/v1/shell/apps/{id}/settings</code>.</li>
  <li>Consent and file access: <code>/apps/{id}/grants</code> and <code>/apps/{id}/files/content</code>.</li>
  <li>Network consent: <code>GET/PUT/DELETE /apps/{id}/network/consent</code>.</li>
  <li>Brokered request: <code>POST /apps/{id}/network/request</code>.</li>
  <li>The broker allows HTTP(S) only, follows no redirects, refuses link-local targets and never sends cookies.</li>
</ul>
${callout('important', 'The app never gets the secret', 'A secret setting is decrypted server-side for an approved request. The app receives the response, not the cookie jar, the socket or the plaintext credential.')}

<h2 id="boundary">Publication boundary</h2>
<p>Only web runtimes with a main web-asset entrypoint are launchable in this slice. Assets must be published under <code>$RUMAHL_STATE_DIR/app-assets/&lt;installation-uuid&gt;/&lt;manifest-path&gt;</code> and must contain public assets only.</p>
${callout('warning', 'Not every runtime is ready', 'Container web proxies, OIDC app login, native app backends and a general action bridge still need separate authorization contracts. The generic web-app network broker is limited to the declared capability, explicit origin consent and documented transport rules.')}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-packages/">App packages</a> — the manifest and signing CLI.</li>
  <li><a href="/docs/integrations/">Connectors and identity</a> — external services and OIDC.</li>
  <li><a href="/docs/api/">API reference</a> — the complete route catalog.</li>
</ul>
</div>`,
};
