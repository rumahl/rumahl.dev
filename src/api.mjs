import {callout, code, endpoint, table} from './ui.mjs';

function group(title, note, rows) {
  return `<div class="endpoint-group"><div class="endpoint-head"><strong>${title}</strong><span>${rows.length} routes</span></div>${rows
    .map(([method, path, description]) => endpoint(method, path, description))
    .join('')}${note ? `<p class="endpoint-note">${note}</p>` : ''}</div>`;
}

export const api = {
  title: 'API reference — rumahl.dev',
  description: 'The current rumahl OS route catalog: shell, apps, files, streams, consent, admin, recovery, OIDC and the bridge.',
  slug: 'api',
  active: 'api',
  canonical: '/docs/api/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>API reference</span></div>
<p class="eyebrow">Reference · HTTP</p>
<h1>API reference.</h1>
<p class="doc-lead">Every documented rumahl OS route in one place: shell state, files, apps, consent, streams, admin, recovery, OIDC and the app bridge. The current release is the source of truth.</p>
<div class="doc-meta"><span>Current release</span><span>Updated 1 December 2026</span><span>101 API routes</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="authorization">One authorization boundary</h2>
<p>A shell action and an app bridge call both end at the same platform boundary. The browser sends a same-origin request with the session cookie; the gateway checks Host, Origin and CSRF; Rust revalidates the live account, session, installation and grants before the operation runs.</p>
${code('text', `shell action / app bridge
        ↓
same-origin request + session cookie
        ↓
gateway: Host, Origin, CSRF
        ↓
Rust: account, session, installation, grants
        ↓
domain operation or denial`, 'request flow')}
<p>A rendered control is never proof of permission. Hiding a button is not authorization.</p>
<p>For request shapes, limits and complete examples, read the <a href="/docs/api-guide/">HTTP API guide</a>. For the app-side method surface, read the <a href="/docs/bridge-reference/">Bridge SDK reference</a>.</p>

<h2 id="request-rules">Base URL and request rules</h2>
<ul>
  <li>Routes are relative to the running instance, for example <code>https://&lt;host&gt;</code>. Development uses <code>https://localhost:8443</code>.</li>
  <li>A local password login issues a fresh 12-hour <code>__Host-</code> session cookie.</li>
  <li>Mutating <code>/api/v1/</code> requests require the exact shell Origin.</li>
  <li>Foreign Host headers and missing CSRF protection are rejected.</li>
  <li>Private responses are <code>no-store</code> and are never cached by the offline worker.</li>
  <li>App windows never receive the shell session token or a broad bearer credential.</li>
</ul>

<h2 id="shell">Shell, session and preferences</h2>
${group('Shell and session', '', [
  ['GET', '/', 'Server-rendered shell document'],
  ['GET', '/api/v1/shell/snapshot', 'Current shell, account, app and session state'],
  ['GET', '/api/v1/device/addresses', 'Display-safe allowed device origins'],
  ['GET', '/api/v1/shell/events', 'Live shell events'],
  ['GET/PUT', '/api/v1/shell/preferences', 'Load or save preferences'],
  ['GET/PUT', '/api/v1/shell/os-mode', 'Load or save the presentation mode'],
  ['GET/PUT', '/api/v1/shell/workspace', 'Load or save workspace state'],
  ['GET', '/api/v1/shell/config', 'Display-safe platform configuration'],
  ['GET', '/api/v1/shell/widgets/{id}/frame', 'Widget frame'],
  ['POST', '/api/v1/shell/surfaces/{id}/frame', 'Shell surface frame'],
  ['POST', '/api/v1/shell/report', 'Client report to the platform'],
  ['POST', '/api/v1/shell/reauthenticate', 'Re-check the password for the lock screen'],
  ['GET', '/api/v1/shell/theme-policy', 'Effective theme policy for the account'],
])}

<h2 id="files">Files and workspace</h2>
${group('Files', 'Workspace and file requests stay behind the same session and origin checks. Resources are logical references, not arbitrary host paths.', [
  ['GET/POST/PUT/DELETE', '/api/v1/shell/fs', 'List, create, rename or remove shell-visible entries'],
  ['GET/PUT', '/api/v1/shell/fs/content', 'Read or write shell-visible file content'],
  ['GET', '/api/v1/shell/fs/resolve', 'Resolve a shell-visible path'],
  ['GET', '/api/v1/files', 'List personal files'],
  ['POST', '/api/v1/files', 'Create a file or folder'],
  ['PUT', '/api/v1/files', 'Move or rename an entry'],
  ['DELETE', '/api/v1/files', 'Remove an entry'],
  ['GET/PUT', '/api/v1/files/content', 'Download or write personal file content'],
])}

<h2 id="apps">Apps and capabilities</h2>
${group('Apps', 'The catalog is session-filtered. Launch and renewal authorize the live account, installation and grants again.', [
  ['GET', '/api/v1/shell/apps', 'Bounded, session-filtered app catalog'],
  ['POST', '/api/v1/shell/apps/{id}/launch', 'Authorize launch and return a frame URL plus short-lived lease'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/settings', 'Read or write manifest-declared settings'],
  ['GET', '/api/v1/shell/apps/{id}/data', 'Scoped app data'],
  ['GET/POST', '/api/v1/shell/apps/{id}/runtime', 'Read runtime state or send a runtime action'],
  ['POST', '/api/v1/shell/apps/import', 'Import a verified package'],
  ['DELETE', '/api/v1/shell/apps/{id}', 'Uninstall an app'],
  ['POST', '/api/v1/shell/capabilities/invoke', 'Invoke a declared capability through the platform'],
  ['GET', '/api/v1/shell/apps/{id}/image', 'Recorded app image diagnostics'],
  ['GET', '/api/v1/shell/apps/{id}/storage', 'App storage diagnostics'],
])}

<h2 id="consent">App consent, files and network</h2>
${group('Consent and network', 'Installation grants nothing. Each request is checked against the live installation, account, session and explicit consent.', [
  ['GET/PUT', '/api/v1/shell/apps/{id}/grants', 'Read requested grants or issue explicit consent'],
  ['DELETE', '/api/v1/shell/apps/{id}/grants/{grant}', 'Revoke one grant'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/files/content', 'Read or write consented app files'],
  ['GET/PUT/DELETE', '/api/v1/shell/apps/{id}/network/consent', 'List, approve or revoke an origin consent'],
  ['POST', '/api/v1/shell/apps/{id}/network/request', 'Brokered HTTP(S) request with server-side secrets'],
])}

<h2 id="streams">Streams and app store</h2>
${group('Streams and store', '', [
  ['GET', '/api/v1/shell/streams', 'List available service streams'],
  ['POST', '/api/v1/shell/streams/{id}/grant', 'Grant a stream scope'],
  ['GET', '/api/v1/shell/streams/{id}/api/websockets', 'WebSocket proxy for a stream'],
  ['GET', '/api/v1/shell/streams/{id}/', 'Stream root'],
  ['GET', '/api/v1/shell/streams/{id}/{*tail}', 'Same-origin stream asset proxy'],
  ['GET', '/api/v1/shell/store/fetch', 'Fetch an app-store resource'],
  ['GET', '/api/v1/shell/store/image', 'Proxy an app-store image'],
  ['POST', '/api/v1/shell/store/trust', 'Write the app-store trust file'],
])}

<h2 id="store-install">Store, install jobs, updates and network</h2>
<p>These routes are OS-owned: the platform persists the state, downloads packages and applies system updates. The shell only asks and polls; closing a window does not abort an operation.</p>
${group('Store sources and update policy', 'The official store is the default until the account saves its own list. The scheduler checks enabled sources in the background.', [
  ['GET/PUT', '/api/v1/shell/store/sources', 'Read or save the account source list'],
  ['GET/PUT', '/api/v1/shell/store/updates', 'Read or save the app auto-update policy'],
  ['GET', '/api/v1/shell/store/updates/state', 'Last update check and pending app updates'],
  ['POST', '/api/v1/shell/store/updates/check', 'Run an update check now'],
])}
${group('OS install jobs', 'Install, preview and package downloads run as platform jobs. The shell receives progress and a consent preview; it never streams package bytes through the app frame.', [
  ['POST', '/api/v1/shell/apps/preview', 'Validate a package and return its preview'],
  ['POST', '/api/v1/shell/apps/install', 'Start an OS-owned install or update job'],
  ['GET', '/api/v1/shell/apps/installs', 'List active install jobs'],
  ['GET', '/api/v1/shell/apps/install/{job}', 'Poll job progress, consent or error'],
  ['POST', '/api/v1/shell/apps/install/{job}/confirm', 'Confirm an install after consent'],
  ['POST', '/api/v1/shell/apps/install/{job}/cancel', 'Cancel a queued or parked job'],
])}
${group('System updates', 'The platform checks the fixed release repository. Applying an update requires an administrator and the privileged image updater.', [
  ['GET/PUT', '/api/v1/shell/system-updates', 'Read state or save channel and auto-download'],
  ['POST', '/api/v1/shell/system-updates/check', 'Check the release repository now'],
  ['POST', '/api/v1/shell/system-updates/download', 'Download the selected release'],
  ['POST', '/api/v1/shell/system-updates/install', 'Apply a downloaded release'],
])}
${group('Network configuration', 'Static IPv4, gateway and DNS are validated and applied through the privileged host-config broker. The platform service never writes network files itself.', [
  ['GET/PUT', '/api/v1/shell/network', 'Read the observed network or apply a static configuration'],
])}

<h2 id="warnings">Weather warnings</h2>
${group('OS-owned warnings', 'Publishing and test warnings require the relevant app capability and policy.', [
  ['GET', '/api/v1/shell/warnings', 'Active warnings and revision'],
  ['POST', '/api/v1/shell/warnings/register', 'Register a warning publisher'],
  ['POST', '/api/v1/shell/warnings/publish', 'Publish a warning batch'],
  ['POST', '/api/v1/shell/warnings/clear', 'Clear published warnings'],
  ['POST', '/api/v1/shell/warnings/test', 'Publish a test warning'],
])}

<h2 id="admin">Administration</h2>
${group('Admin', 'Requires an administrator actor. This surface is not exposed to an ordinary app window.', [
  ['GET/POST', '/api/v1/admin/users', 'List or create local users'],
  ['PATCH/DELETE', '/api/v1/admin/users/{id}', 'Update or remove a local user'],
  ['POST', '/api/v1/admin/users/{id}/password', 'Set a user password'],
  ['GET', '/api/v1/admin/sessions', 'List sessions'],
  ['DELETE', '/api/v1/admin/sessions/{id}', 'Revoke one session'],
  ['GET', '/api/v1/admin/audit', 'Read the admin audit trail'],
  ['GET/PUT', '/api/v1/admin/policies', 'Read or set account and device policies'],
  ['GET/POST', '/api/v1/admin/groups', 'List or create groups'],
  ['DELETE', '/api/v1/admin/groups/{id}', 'Delete a group'],
  ['PUT', '/api/v1/admin/groups/{id}/members', 'Update group membership'],
])}

<h2 id="recovery">Recovery API</h2>
<p>The recovery environment is served directly by Rust and does not need the React desktop or SSR renderer. Host power and maintenance actions require the separate recovery broker, peer-UID checks and an operator allowlist.</p>
${group('Recovery', '', [
  ['GET', '/recovery', 'Recovery page'],
  ['GET', '/recovery.js', 'Recovery client'],
  ['GET', '/api/v1/recovery/status', 'Recovery status'],
  ['GET', '/api/v1/recovery/audit', 'Recovery audit'],
  ['GET', '/api/v1/recovery/components', 'Components'],
  ['GET', '/api/v1/recovery/sensors', 'Sensors'],
  ['GET', '/api/v1/recovery/storage', 'Storage'],
  ['GET', '/api/v1/recovery/disks', 'Disks'],
  ['POST', '/api/v1/recovery/disk-test', 'Run a disk test'],
  ['GET', '/api/v1/recovery/diagnostics', 'Diagnostics'],
  ['GET', '/api/v1/recovery/network', 'Network state'],
  ['POST', '/api/v1/recovery/network-test', 'Run a network test'],
  ['GET', '/api/v1/recovery/logs', 'Logs'],
  ['GET', '/api/v1/recovery/crashes', 'Crash records'],
  ['GET', '/api/v1/recovery/boot', 'Boot state'],
  ['GET', '/api/v1/recovery/system', 'System information'],
  ['POST', '/api/v1/recovery/quarantine', 'Quarantine an item'],
  ['GET/PUT', '/api/v1/recovery/settings', 'Read or update recovery settings'],
  ['GET/POST', '/api/v1/recovery/host', 'Host status or an allowed host action'],
  ['POST', '/api/v1/recovery/restart', 'Restart through the recovery broker'],
  ['POST', '/api/v1/recovery/self-heal', 'Run self-heal'],
])}

<h2 id="oidc">OpenID Connect</h2>
${group('Standards endpoints', 'rumahl OS is its own OpenID Provider for installed applications. Local account and session rules still apply.', [
  ['GET', '/.well-known/openid-configuration', 'Provider metadata'],
  ['GET', '/oauth2/jwks', 'Public signing keys'],
  ['GET', '/oauth2/authorize', 'Authorization request'],
  ['POST', '/oauth2/authorize/approve', 'Explicit consent'],
  ['POST', '/oauth2/token', 'Token exchange'],
  ['GET', '/oauth2/userinfo', 'User information for authorized clients'],
])}

<h2 id="bridge">Bridge methods</h2>
${table(['Method', 'Purpose'], [
  ['<code>os.info</code>', 'Bounded shell and app information'],
  ['<code>os.theme.get</code> / <code>os.theme.changed</code>', 'Read and follow the semantic OS palette'],
  ['<code>os.notification</code>', 'Send a user notification'],
  ['<code>os.window.close</code> / <code>minimize</code> / <code>focus</code>', 'Control the app’s own window'],
  ['<code>os.capabilities.invoke</code>', 'Invoke another installed app’s declared capability'],
  ['<code>os.warnings.register</code> / <code>publish</code> / <code>test</code> / <code>clear</code>', 'OS-owned weather-warning source'],
  ['<code>os.files.request</code> / <code>read</code> / <code>write</code>', 'Consented personal-file access'],
  ['<code>os.settings.get</code> / <code>os.settings.set</code>', 'Read or write the app’s own settings'],
  ['<code>os.net.request</code>', 'Brokered HTTP(S) request to a consented origin'],
  ['<code>pets.state</code> / <code>interact</code> / <code>action.register</code> / <code>action.unregister</code>', 'Optional pet interaction surface'],
])}
<p>The bridge uses <code>window.postMessage</code> with protocol <code>rumahl.bridge.v1</code>. The channel is bound to the frame’s <code>contentWindow</code>; a sandboxed app has origin <code>"null"</code>.</p>

<h2 id="errors">Errors and denial</h2>
<ul>
  <li>2xx: the request was accepted; 4xx: authentication, permission or request validation; 5xx: the platform operation failed.</li>
  <li>Permission request is not permission grant. Installation and capability discovery do not create a grant.</li>
  <li>Unknown bridge methods and unknown manifest fields are rejected rather than ignored.</li>
  <li>A session or UI mode never grants recovery, maintenance or admin rights.</li>
  <li>Do not retry a denied mutation with a different origin or a cached private response.</li>
</ul>
${callout('important', 'The source checkout wins', 'This page tracks the current release. When a route changes, update the API reference together with the platform code and tests.')}
</div>`,
};
