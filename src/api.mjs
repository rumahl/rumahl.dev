import {callout, code, endpoint, table} from './ui.mjs';

function group(title, note, rows) {
  return `<div class="endpoint-group"><div class="endpoint-head"><strong>${title}</strong><span>${rows.length} routes</span></div>${rows
    .map(([method, path, description]) => endpoint(method, path, description))
    .join('')}${note ? `<p class="endpoint-note">${note}</p>` : ''}</div>`;
}

export const api = {
  title: 'API reference — rumahl.dev',
  description: 'The current rumahl OS HTTP route catalog: shell, system, apps, files, consent, streams, store, warnings, admin, recovery, OIDC and the bridge.',
  slug: 'api',
  active: 'api',
  canonical: '/docs/api/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>API reference</span></div>
<p class="eyebrow">Reference · HTTP</p>
<h1>API reference.</h1>
<p class="doc-lead">Every documented rumahl OS HTTP route in one place: setup and shell state, system controls, apps and logs, files, consent, streams, store sources, weather warnings, admin, recovery and OIDC. The 1.0.65 source tree is the source of truth.</p>
<div class="doc-meta"><span>Current release</span><span>Updated 31 December 2026</span><span>HTTP API · Bridge v1</span></div>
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
<p>A rendered control is never proof of permission. Hiding a button is not authorization. Installed app iframes cannot call these routes directly; they use the bridge.</p>
<p>For request shapes, limits and complete examples, read the <a href="/docs/api-guide/">HTTP API guide</a>. For the app-side method surface, read the <a href="/docs/bridge-reference/">Bridge SDK reference</a>.</p>

<h2 id="request-rules">Base URL and request rules</h2>
<ul>
  <li>Routes are relative to the running instance, for example <code>https://&lt;host&gt;</code>. Development uses <code>https://localhost:8443</code>.</li>
  <li>A local password login issues a fresh 12-hour <code>__Host-</code> session cookie. The recovery environment has its own password and lock state.</li>
  <li>Mutating <code>/api/v1/</code> requests require the exact shell origin; JSON routes require <code>Content-Type: application/json</code> unless documented as octet-stream.</li>
  <li>Foreign Host headers and missing CSRF protection are rejected.</li>
  <li>Private responses are <code>no-store</code> and are never cached by the offline worker.</li>
  <li>App windows never receive the shell session token or a broad bearer credential.</li>
  <li>Several streams use <code>?installationId=…</code> (and sometimes <code>device=…</code> or <code>key=…</code>) to bind the route to one installation and profile.</li>
</ul>

<h2 id="setup-auth">Setup, login and offline resources</h2>
${group('Setup, auth and offline', 'These public resources carry no account, session or workspace data. The first-run setup route is only active while no account exists.', [
  ['GET/POST', '/setup', 'First-run web setup page and form submission'],
  ['GET', '/setup/done', 'Setup completion page'],
  ['GET', '/setup/setup.js', 'Setup page script'],
  ['GET', '/device-ca.pem', 'Device CA certificate download'],
  ['GET', '/api/v1/setup/status', 'Setup status'],
  ['POST', '/api/v1/setup/complete', 'Complete the setup wizard'],
  ['POST', '/api/v1/setup/restart', 'Restart the device from setup completion'],
  ['GET/POST', '/login', 'Sign-in page or local credential login'],
  ['GET', '/login/appearance.js', 'Login presentation script'],
  ['GET', '/login/wallpaper.jpg', 'Login wallpaper'],
  ['GET/POST', '/logout', 'Sign-out page or logout form'],
  ['GET', '/service-worker.js', 'Offline service worker script (never HTTP-cached)'],
  ['GET', '/api/v1/ready', 'Liveness probe for the web guard'],
  ['GET', '/os-client.js', 'Offline client script'],
  ['GET', '/offline', 'Offline page'],
  ['GET', '/splash', 'Boot splash page'],
  ['GET', '/manifest.webmanifest', 'Web app manifest'],
  ['GET', '/icon.svg', 'App icon (SVG)'],
  ['GET', '/icon-512.png', 'App icon (PNG)'],
  ['GET', '/rre-i18n.js', 'Recovery/offline locale bundle'],
  ['GET', '/recovery/xterm.js', 'Recovery web terminal script'],
  ['GET', '/recovery/xterm.css', 'Recovery web terminal styles'],
  ['GET', '/recovery/xterm-fit.js', 'Recovery web terminal fit script'],
  ['GET', '/offline/wallpaper.jpg', 'Offline page wallpaper'],
  ['GET', '/offline/ping', 'Offline connectivity probe'],
])}

<h2 id="shell">Shell, session and preferences</h2>
${group('Shell and session', 'The shell is single-origin; presentation modes and browser profiles are not authentication. WebSocket updates are documented in Shell events.', [
  ['GET', '/', 'Server-rendered shell document'],
  ['GET', '/api/v1/shell/snapshot', 'Current shell, account, app, preference and session state'],
  ['GET', '/api/v1/device/addresses', 'Display-safe allowed device origins'],
  ['GET', '/api/v1/shell/events', 'WebSocket shell event stream (eventVersion 1)'],
  ['GET/PUT', '/api/v1/shell/preferences', 'Load or save shell mode/theme preferences'],
  ['GET/PUT', '/api/v1/shell/profile', 'Load or update account display profile'],
  ['GET/PUT', '/api/v1/shell/os-mode', 'Load or save the effective OS exposure mode'],
  ['GET/PUT', '/api/v1/shell/workspace', 'Load or save workspace layout'],
  ['GET', '/api/v1/shell/config', 'Display-safe platform configuration'],
  ['GET', '/api/v1/shell/theme-policy', 'Effective theme policy for the account'],
  ['GET', '/api/v1/shell/sessions', 'List the caller’s active sessions'],
  ['DELETE', '/api/v1/shell/sessions/{id}', 'Revoke one of the caller’s sessions'],
  ['POST', '/api/v1/shell/report', 'Client/launch report to the central audit log'],
  ['GET', '/api/v1/shell/processes', 'Running programs, services and core process health'],
  ['POST', '/api/v1/shell/processes/action', 'Restart or stop an allowed process/app target'],
  ['GET', '/api/v1/shell/health', 'Shell/platform health summary'],
  ['GET', '/api/v1/shell/activity/journal', 'Administrator journal view (channel, level, cursor or around)'],
  ['GET/PUT', '/api/v1/shell/terminal', 'Load or save terminal settings'],
  ['GET', '/api/v1/shell/terminal/session', 'Open/describe a terminal session'],
  ['GET/PUT', '/api/v1/shell/app-icons', 'Read or cache app icon URLs'],
  ['GET', '/api/v1/shell/runtime-notifications', 'Guest runtime notifications for the caller'],
  ['POST', '/api/v1/shell/runtime-notifications/{id}', 'Open or dismiss a guest runtime notification'],
  ['POST', '/api/v1/shell/surfaces/{id}/frame', 'Resolve a signed shell surface frame and lease'],
])}

<h2 id="system">System, updates and network settings</h2>
${group('System and updates', 'System information, storage, power, network configuration, web access and signed A/B system updates. Privileged writes go through the host-config or updater broker.', [
  ['GET', '/api/v1/shell/system', 'System, CPU, memory, storage and version information'],
  ['POST', '/api/v1/shell/system/network-test', 'Run a connectivity test'],
  ['GET', '/api/v1/shell/system/storage', 'Storage overview and thresholds'],
  ['POST', '/api/v1/shell/system/power', 'Restart or shut down (administrator, lifecycle event)'],
  ['GET', '/api/v1/shell/system/network-settings', 'Observed network adapters, addresses and DNS'],
  ['GET/POST', '/api/v1/shell/system/web-settings', 'Read HTTP/HTTPS web access or apply redirect settings'],
  ['POST', '/api/v1/shell/system/network/wired', 'Apply wired DHCP/static configuration'],
  ['POST', '/api/v1/shell/system/network/wifi', 'Scan/join/add a Wi-Fi network'],
  ['POST', '/api/v1/shell/system/network/wifi/forget', 'Forget a saved Wi-Fi network'],
  ['GET/PUT', '/api/v1/shell/system-updates', 'Read update state or save channel/auto-download policy'],
  ['POST', '/api/v1/shell/system-updates/check', 'Check the release repository now'],
  ['POST', '/api/v1/shell/system-updates/download', 'Download the selected release'],
  ['POST', '/api/v1/shell/system-updates/discard', 'Discard a downloaded release'],
  ['POST', '/api/v1/shell/system-updates/install', 'Apply a downloaded release (administrator)'],
  ['POST', '/api/v1/shell/system-updates/select', 'Select a release channel/version'],
  ['POST', '/api/v1/shell/system-updates/rollback', 'Roll back to a previous slot (administrator)'],
])}

<h2 id="files">Files and workspace</h2>
${group('Files', 'Personal files are addressed by opaque IDs; shell workspace files use named areas. Both stay behind the session, origin, quota and per-file policy checks.', [
  ['GET/POST/PUT/DELETE', '/api/v1/files', 'List, create, move/rename or remove personal files'],
  ['GET/PUT', '/api/v1/files/content', 'Download or replace personal file content (streamed; policy/quota-bound)'],
  ['PUT', '/api/v1/files/permissions', 'Change personal-file permissions'],
  ['GET/POST/PUT/DELETE', '/api/v1/shell/fs', 'List, create, rename or remove shell-visible entries'],
  ['GET/PUT', '/api/v1/shell/fs/content', 'Read or write shell-visible file content'],
  ['PUT', '/api/v1/shell/fs/move', 'Move an entry between shell areas'],
  ['GET', '/api/v1/shell/fs/resolve', 'Resolve a shell-visible path'],
  ['PUT', '/api/v1/shell/fs/permissions', 'Change shell-workspace entry permissions'],
])}

<h2 id="apps">Apps and capabilities</h2>
${group('Apps', 'The catalog is session-filtered. Launch, settings, diagnostics, runtime actions and import authorize the live account, installation, grants and policy again.', [
  ['GET', '/api/v1/shell/apps', 'Bounded, session-filtered app catalog'],
  ['GET', '/api/v1/shell/apps/status', 'Runtime state for catalog apps; optional <code>?usage=true</code>'],
  ['GET', '/api/v1/shell/apps/operations', 'Recent app operations for the caller'],
  ['GET', '/api/v1/shell/apps/operations/{id}', 'Operation progress, stage log, result and error'],
  ['POST', '/api/v1/shell/apps/import', 'Import a verified signed package or a consented custom ZIP via installOrigin=“custom” + allowUnsigned (64 MiB body)'],
  ['POST', '/api/v1/shell/apps/{id}/launch', 'Authorize launch; returns web lease or stream session'],
  ['DELETE', '/api/v1/shell/apps/{id}', 'Uninstall an app (optional <code>cascade</code>)'],
  ['GET', '/api/v1/shell/apps/{id}/dependents', 'Apps depending on this installation/capability'],
  ['GET', '/api/v1/shell/apps/{id}/settings', 'Read manifest settings and configured secret keys'],
  ['PUT', '/api/v1/shell/apps/{id}/settings', 'Write settings/secrets and prove required values'],
  ['GET', '/api/v1/shell/apps/{id}/data', 'Read-only app private data browser (advanced mode)'],
  ['GET/POST', '/api/v1/shell/apps/{id}/runtime', 'Read runtime state or send <code>start</code>/<code>stop</code>'],
  ['GET', '/api/v1/shell/apps/{id}/logs', 'Bounded container output (tail/since/until)'],
  ['GET', '/api/v1/shell/apps/{id}/storage', 'App storage usage and quota diagnostics'],
  ['GET', '/api/v1/shell/apps/{id}/image', 'Recorded image environment diagnostics'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/environment', 'Read or replace custom environment variables'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/lifecycle', 'Read or override on-demand/always-on lifecycle'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/ports', 'Read or update dynamic/static host mappings, custom internal ports and unauthenticated interface access (portsVersion 1)'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/memory', 'Read or set the per-app memory limit'],
  ['GET', '/api/v1/shell/apps/{id}/subapps', 'Installed sub-apps for a streamed parent app'],
  ['POST', '/api/v1/shell/capabilities/invoke', 'Invoke a declared capability through the platform'],
])}

<h2 id="consent">App consent, files and network</h2>
${group('Consent and network', 'Installation grants nothing. Each request is checked against the live installation, account, session and explicit consent.', [
  ['GET/PUT', '/api/v1/shell/apps/{id}/grants', 'Read requests/grants or issue explicit consent'],
  ['DELETE', '/api/v1/shell/apps/{id}/grants/{grant}', 'Revoke one grant'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/files/content', 'Read or write consented app files'],
  ['GET/PUT/DELETE', '/api/v1/shell/apps/{id}/network/consent', 'List, approve or revoke an origin consent (<code>allowPrivate</code> optional)'],
  ['POST', '/api/v1/shell/apps/{id}/network/request', 'Brokered HTTP(S) request with server-side secrets'],
])}

<h2 id="store">Store source bridge</h2>
${group('Store sources', 'Source metadata is untrusted. The shell fetches through the authenticated bridge and verifies packages on import; no source can bypass signatures or install policy.', [
  ['GET', '/api/v1/shell/store/fetch', 'Fetch an HTTPS store index or package document'],
  ['GET', '/api/v1/shell/store/image', 'Proxy and validate same-origin source artwork'],
  ['POST', '/api/v1/shell/store/trust', 'Pin a source certificate fingerprint per account/host'],
  ['GET/PUT', '/api/v1/shell/store/updates', 'Read or save the app auto-update policy'],
])}

<h2 id="streams">Streams and Display Engine</h2>
${group('Streams', 'The gateway keeps engine tokens server-side. Grant issues a 60-second path-scoped HttpOnly ticket; socket upgrades and mutations require the exact origin.', [
  ['GET', '/api/v1/shell/streams', 'List caller stream sessions <code>{ sessions }</code>'],
  ['POST', '/api/v1/shell/streams/{id}/grant', 'Issue a stream ticket cookie and return <code>{ frameUrl }</code>'],
  ['GET/POST', '/api/v1/shell/streams/{id}/file-picker', 'Read pending file-picker request or post the reply'],
  ['POST', '/api/v1/shell/streams/{id}/file-picker/share', 'Begin a temporary file share into the guest'],
  ['POST', '/api/v1/shell/streams/{id}/drag', 'Drag-and-drop gesture phase'],
  ['GET/POST', '/api/v1/shell/streams/{id}/subapps', 'List or launch stream sub-applications'],
  ['GET', '/api/v1/shell/streams/{id}/intents', 'Take typed host intents from the guest'],
  ['GET', '/api/v1/shell/streams/{id}/window-events', 'Poll or SSE guest window events (optional display filter)'],
  ['GET', '/api/v1/shell/streams/{id}/windows', 'Guest toplevel window inventory'],
  ['POST', '/api/v1/shell/streams/{id}/window-action', 'Focus, raise, minimize, maximize, fullscreen or close a guest window'],
  ['GET', '/api/v1/shell/streams/{id}/api/websockets', 'WebSocket transport relay'],
  ['GET', '/api/v1/shell/streams/{id}/api/webrtc/signaling', 'WebRTC signaling relay (with or without trailing slash)'],
  ['GET', '/api/v1/shell/streams/{id}/api/status', 'Engine transport inventory'],
  ['GET', '/api/v1/shell/streams/{id}/api/turn', 'Session TURN configuration'],
  ['GET', '/api/v1/shell/streams/{id}/', 'Same-origin stream document proxy'],
  ['GET', '/api/v1/shell/streams/{id}/{tail}', 'Same-origin stream asset proxy'],
])}

<h2 id="warnings">Weather warnings</h2>
${group('OS-owned warnings', 'Publishing and test warnings require the warning capability and the live installation; the source ID is derived from the app.', [
  ['GET', '/api/v1/shell/warnings', 'Active warnings, source metadata and revision'],
  ['POST', '/api/v1/shell/warnings/register', 'Register a warning publisher'],
  ['POST', '/api/v1/shell/warnings/publish', 'Publish or update a warning batch (1–8)'],
  ['POST', '/api/v1/shell/warnings/clear', 'Clear one, several or all warnings of the app'],
  ['POST', '/api/v1/shell/warnings/test', 'Publish the native OS test warning (Developer mode)'],
])}

<h2 id="admin">Administration</h2>
${group('Admin', 'Requires an administrator actor. Local users, sessions, groups, policies and audit records; this surface is not exposed to an ordinary app window.', [
  ['GET/POST', '/api/v1/admin/users', 'List or create local users'],
  ['PATCH/DELETE', '/api/v1/admin/users/{id}', 'Update or remove a local user'],
  ['POST', '/api/v1/admin/users/{id}/password', 'Set a user password'],
  ['GET', '/api/v1/admin/sessions', 'List sessions'],
  ['DELETE', '/api/v1/admin/sessions/{id}', 'Revoke one session'],
  ['GET', '/api/v1/admin/audit', 'Read the admin/security audit trail'],
  ['GET/PUT', '/api/v1/admin/policies', 'Read or set account/group/device policies'],
  ['GET/POST', '/api/v1/admin/groups', 'List or create groups'],
  ['DELETE', '/api/v1/admin/groups/{id}', 'Delete a group'],
  ['PUT', '/api/v1/admin/groups/{id}/members', 'Update group membership'],
])}

<h2 id="recovery">Recovery API</h2>
<p>The recovery environment is served directly by Rust and does not need the React desktop or SSR renderer. Live recovery is also reachable on a forwarded public host; the shell keeps rejecting that host. Host power and maintenance actions require the recovery password, separate recovery broker, peer-UID checks and operator allowlist.</p>
${group('Recovery', '', [
  ['GET', '/recovery', 'Recovery page'],
  ['GET', '/recovery.js', 'Recovery client'],
  ['GET', '/api/v1/recovery/terminal/session', 'Recovery web terminal session'],
  ['GET/POST', '/api/v1/recovery/auth', 'Recovery auth status or password login'],
  ['POST', '/api/v1/recovery/lock', 'Lock the recovery environment'],
  ['GET', '/api/v1/recovery/status', 'Recovery status'],
  ['GET', '/api/v1/recovery/apps', 'Installed apps in recovery context'],
  ['GET/POST', '/api/v1/recovery/apps/{id}/runtime', 'Read or change app runtime in recovery'],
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
  ['POST', '/api/v1/recovery/self-heal', 'Restart stopped always-on services'],
])}

<h2 id="oidc">OpenID Connect</h2>
${group('Standards endpoints', 'rumahl OS is its own OpenID Provider for installed applications. Local account and session rules still apply.', [
  ['GET', '/.well-known/openid-configuration', 'Provider metadata'],
  ['GET', '/oauth2/jwks', 'Public signing keys'],
  ['GET', '/oauth2/authorize', 'Authorization request'],
  ['POST', '/oauth2/authorize/approve', 'Explicit consent'],
  ['POST', '/oauth2/token', 'Authorization-code exchange'],
  ['GET', '/oauth2/userinfo', 'User information for authorized clients'],
])}

<h2 id="bridge">Bridge methods</h2>
${table(['Method', 'Purpose'], [
  ['<code>os.info</code>', 'Bounded shell and app information'],
  ['<code>os.diagnostics</code>', 'Non-sensitive activity or background error report'],
  ['<code>os.theme.get</code> / <code>os.theme.changed</code>', 'Read and follow the semantic OS palette'],
  ['<code>os.notification</code>', 'Send a user notification'],
  ['<code>os.badge.set</code>', 'Set or clear the app icon badge'],
  ['<code>os.window.close</code> / <code>minimize</code> / <code>focus</code>', 'Control the app’s own window'],
  ['<code>os.capabilities.invoke</code>', 'Invoke another installed app’s declared capability'],
  ['<code>os.settings.get</code> / <code>set</code>', 'Read or write the app’s own settings'],
  ['<code>os.net.request</code>', 'Brokered HTTP(S) request to a consented origin'],
  ['<code>os.files.request</code> / <code>read</code> / <code>write</code>', 'Consented personal-file access'],
  ['<code>os.warnings.register</code> / <code>publish</code> / <code>test</code> / <code>clear</code>', 'OS-owned weather-warning source'],
  ['<code>os.permissions.request</code>', 'Ask consent for a declared manifest permission'],
])}
<p>The bridge uses <code>window.postMessage</code> with protocol <code>rumahl.bridge.v1</code>. The channel is bound to the frame’s <code>contentWindow</code>; a sandboxed app has origin <code>"null"</code>. Streamed apps use the stream routes and window protocol instead; container apps use the app-host proxy and injected file picker.</p>

<h2 id="errors">Errors and denial</h2>
<ul>
  <li>2xx: the request was accepted; 4xx: authentication, permission or request validation; 5xx: the platform operation failed.</li>
  <li>Permission request is not permission grant. Installation and capability discovery do not create a grant.</li>
  <li>Unknown bridge methods and unknown manifest fields are rejected rather than ignored.</li>
  <li>A session or UI mode never grants recovery, maintenance or admin rights.</li>
  <li>Do not retry a denied mutation with a different origin or a cached private response.</li>
  <li>App operation failures carry a structured <code>error.code</code>, <code>error.detail</code> and <code>error.retryable</code>.</li>
</ul>
${callout('important', 'The source checkout wins', 'This page tracks the 1.0.65 development source. When a route changes, update the API reference together with the platform code and tests.')}
</div>`,
};
