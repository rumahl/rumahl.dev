import {callout, code, table} from './ui.mjs';

export const streams = {
  title: 'Streams, Display Engine and RLR — rumahl.dev',
  description: 'How streamed apps work in rumahl OS: streamPresentation in the signed manifest, Display Engine capability, launch presentation, stream proxy routes, window bridge and rumahl Linux Runtime boundaries.',
  slug: 'streams',
  active: 'streams',
  canonical: '/docs/streams/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/guides/">Guides</a><span>/</span><span>Streams &amp; Display Engine</span></div>
<p class="eyebrow">Apps · guide · streaming</p>
<h1>Streamed apps and the rumahl Linux Runtime.</h1>
<p class="doc-lead">Some apps are not framed HTML documents. A container, native system app or rumahl Linux Runtime app can describe a stream presentation; the signed manifest names an app entrypoint and bounded display preferences, and the shell hosts the window through the system Display Engine.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 27 December 2026</span><span>Package format v1 · Streaming v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Status: streamed apps are early', 'The engine capability, launch path, stream proxy, WebSocket/WebRTC transports, window protocol, theme projection and RLR alpha catalog exist. Treat the RLR/upstream runtime and third-party streaming package authoring as early; test on a device with the Display Engine installed before publishing.')}

<h2 id="model">Who does what</h2>
${table(['Part', 'Role'], [
  ['<strong>rumahl Display Engine</strong>', 'System service <code>com.rumahl.streaming</code>; a Selkies fork that captures the app display and forwards input, audio and clipboard. Installed once per device and provides <code>com.rumahl.streaming.v1</code>.'],
  ['<strong>rumahl Linux Runtime (RLR)</strong>', 'System runtime <code>com.rumahl.linux-runtime</code> that prepares an isolated per-installation rootfs and runs classic Linux desktop apps. It is a runtime component, not an app tile.'],
  ['<strong>The streamed app</strong>', 'A signed package with <code>streamPresentation</code>: a container app, a native system app, or an upstream package fetched in the alpha RLR catalog.'],
  ['<strong>The shell</strong>', 'Owns the OS window, leases, theme projection, window-control menu, stream file picker/drag bridge and presentation state.'],
])}
<p>The browser never receives the engine session token. The gateway keeps that credential server-side and authorizes each stream request against the live account, login session, installation and stream generation.</p>

<h2 id="manifest">Declare a stream presentation</h2>
<p>Add <code>streamPresentation</code> inside the signed <code>app</code> object. The entrypoint must already be declared by the same runtime.</p>
${code('json', `{
  "app": {
    "appId": "com.example.streamdemo",
    "version": "1.0.0",
    "displayName": "Stream demo",
    "runtime": {
      "kind": "container",
      "entrypoints": [
        { "id": "desktop", "kind": "container-artifact", "path": "runtime/server.oci" }
      ]
    },
    "streamPresentation": {
      "appEntrypoint": "desktop",
      "preferredSize": { "width": 1280, "height": 720 },
      "preferredFrameRate": 30,
      "minEngineVersion": "1.0.0"
    }
  }
}`, 'container stream app manifest excerpt')}
${table(['Field', 'Rule'], [
  ['<code>appEntrypoint</code>', 'Required. Container: a declared <code>container-artifact</code>. Native: a <code>native-artifact</code> and the package must declare a system kind. Upstream: must be <code>main</code>; the rootfs installer resolves the executable.'],
  ['<code>preferredSize</code>', 'Optional <code>{ width, height }</code>: width 320–7680, height 200–4320. A preference, not a grant.'],
  ['<code>preferredFrameRate</code>', 'Optional integer 1–120. A preference; the device and user settings still decide the final session.'],
  ['<code>minEngineVersion</code>', 'Optional semantic version; install/update requires a compatible installed provider.'],
])}
<p>A package with streamPresentation requires the reserved system capability <code>com.rumahl.streaming.v1</code>. Installation or update fails while no installed package provides it, and the last provider cannot be uninstalled while a dependent remains installed. A normal app cannot provide that reserved capability.</p>
${callout('warning', 'The signer may not copy every field yet', 'In the current <code>rumahl-package sign</code> build, check the signed <code>package.json</code> after signing: <code>streamPresentation.minEngineVersion</code> is not copied by the signer even though the parser accepts it. Verify the exact signed manifest you ship.')}

<h2 id="launch">Launch result and sessions</h2>
<p>The existing launch route stays authoritative. It now returns a tagged presentation:</p>
${code('json', `{
  "launchVersion": 1,
  "presentation": "stream",
  "id": "com.example.streamdemo",
  "installationId": "0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f",
  "sessionId": "4485f47e-a1cd-4b7b-a7c2-203086be13f5",
  "title": "Stream demo",
  "guestChrome": false,
  "windowBridge": false,
  "subappStarted": false,
  "renewAfterSeconds": 30
}`, 'stream launch response')}
<p>A regular framed app returns <code>presentation: "web"</code> with <code>lease</code> and <code>frameUrl</code>. Renewal passes the previous session ID so the supervisor reuses the running stream instead of starting a duplicate. One engine session is reused per installation; a second window for the same session is refused while different installations get separate sessions.</p>

<h2 id="routes">Stream routes</h2>
${table(['Route', 'Purpose'], [
  ['<code>GET /api/v1/shell/streams</code>', 'List the caller\'s live stream sessions <code>{ sessions: [{ id, title }] }</code>'],
  ['<code>POST /api/v1/shell/streams/{id}/grant</code>', 'Authorize one session and set a 60-second HttpOnly stream cookie; returns <code>{ frameUrl }</code>'],
  ['<code>GET /api/v1/shell/streams/{id}/</code>', 'Same-origin stream document proxy'],
  ['<code>GET /api/v1/shell/streams/{id}/{tail}</code>', 'Same-origin stream asset proxy; <code>..</code> and <code>api/</code> tails are denied'],
  ['<code>GET /api/v1/shell/streams/{id}/api/websockets</code>', 'WebSocket transport proxy'],
  ['<code>GET /api/v1/shell/streams/{id}/api/webrtc/signaling</code>', 'WebRTC signaling proxy (also trailing slash)'],
  ['<code>GET /api/v1/shell/streams/{id}/api/status</code>', 'Engine transport inventory'],
  ['<code>GET /api/v1/shell/streams/{id}/api/turn</code>', 'Short-lived TURN configuration for this session'],
  ['<code>GET /api/v1/shell/streams/{id}/windows</code>', 'Guest toplevel inventory'],
  ['<code>GET /api/v1/shell/streams/{id}/window-events</code>', 'Poll or SSE guest window events; optional <code>display</code> filter'],
  ['<code>POST /api/v1/shell/streams/{id}/window-action</code>', 'Focus, raise, minimize, maximize, fullscreen or close one guest window'],
  ['<code>GET/POST /api/v1/shell/streams/{id}/subapps</code>', 'List or launch sub-applications in the stream'],
  ['<code>GET /api/v1/shell/streams/{id}/intents</code>', 'Take typed host intents from the guest (for example open Files)'],
  ['<code>GET/POST /api/v1/shell/streams/{id}/file-picker</code>', 'Stream file-picker state and reply'],
  ['<code>POST /api/v1/shell/streams/{id}/file-picker/share</code>', 'Begin a user-approved temporary file share into the stream'],
  ['<code>POST /api/v1/shell/streams/{id}/drag</code>', 'Drag and drop gesture phases'],
])}
<p>Session IDs are lowercase UUIDs. The stream cookie is named <code>__Secure-rumahl_stream</code> over HTTPS and <code>rumahl_stream</code> over plain HTTP, bound to the session path, valid for 60 seconds and revalidated on every request. Origin checks apply to the grant, socket upgrades and mutating stream routes. Proxy responses carry a strict CSP and a 16 MiB body cap.</p>

<h2 id="window-protocol">Window protocol and theme</h2>
<p>The guest compositor reports toplevels and window gestures over a private, per-session Unix socket. The browser never sees the socket, token or guest path. The window protocol uses <code>com.rumahl.streaming.windows.v1</code> and carries:</p>
<ul>
  <li><code>windows</code> snapshots with id, title, appId, <code>csd</code>, geometry, <code>dialog</code>, <code>display</code> and state (focused, minimized, maximized, fullscreen), bounded to 64 windows and 256-byte titles.</li>
  <li><code>move_started</code>/<code>move_ended</code>, <code>resize_started</code>/<code>resize_ended</code>, <code>focus_changed</code>, <code>window_closed</code>, <code>window_menu</code> and <code>toggle_maximize</code>.</li>
  <li>Host actions: <code>focus</code>, <code>raise</code>, <code>minimize</code>, <code>maximize</code>, <code>fullscreen</code>, <code>close</code> and display resize.</li>
  <li>Drag staging with <code>drag_begin</code>/<code>drag_move</code>/<code>drag_drop</code>/<code>drag_cancel</code> and guest <code>drag_state</code>/<code>drag_result</code>.</li>
  <li>Typed host intents such as <code>{ "type": "intent", "intent": "open", "app": "files", "path": "…" }</code>.</li>
</ul>
<p>Same-origin streamed documents (for example Nextcloud or Plex embedded as a stream) receive the OS theme automatically: the shell sets <code>--rumahl-*</code> CSS variables, <code>color-scheme</code> and <code>data-rumahl-theme</code>, exposes <code>window.rumahlTheme</code> and dispatches a <code>rumahl:theme</code> document event on every theme change. The app opts in by reading any of those; no engine token or custom protocol is needed.</p>

<h2 id="requirements">Permissions and runtime behavior</h2>
${table(['Permission', 'Effect for streamed/RLR apps'], [
  ['<code>com.rumahl.os.background</code>', 'Keeps a streamed session alive after its last display window closes, for background sync and notifications; revoking it updates live sessions.'],
  ['<code>com.rumahl.os.network</code> / <code>.private</code> / <code>.internal</code>', 'Network classes declared by the package; the runtime network is isolated unless enabled.'],
  ['<code>com.rumahl.os.files</code>', 'Runtime local-file access consent surface; distinct from the web bridge personal-file grants.'],
  ['<code>com.rumahl.os.clipboard</code>', 'Clipboard sync consent for the runtime; RLR enables text and image clipboard transfer between host and streamed app.'],
  ['<code>com.rumahl.os.notification</code>', 'Allows the runtime to surface guest notifications in the shell.'],
])}
<p>File transfers, microphone, camera and printing start disabled for streamed sessions. Audio is controlled separately by the OS. A streamed app cannot silently open a new capability; each opt-in must be declared, scoped to the installation and user, and enforced server-side.</p>
${callout('warning', 'Do not confuse stream sessions with the web bridge', 'A streamed app has no iframe and no <code>rumahl.bridge.v1</code>. Its UI runs in the guest and reaches the host only through the typed window protocol, host intents, theme projection and the explicit stream routes. A streamed app does not read the shell session cookie.')}

<h2 id="rlr">rumahl Linux Runtime and upstream packages</h2>
<p>RLR is an optional system runtime. In the alpha Store catalog it prepares a per-installation rootfs under the stream supervisor\'s state, installs the signed upstream package through the vendor flow, and starts the declared executable in an isolated session. State persists across sessions; the disposable container/runtime layer does not hold the user\'s profile or data.</p>
${code('json', `{
  "app": {
    "appId": "com.example.vendor-app",
    "version": "1.0.0",
    "displayName": "Vendor App",
    "runtime": { "kind": "upstream", "entrypoints": [] },
    "streamPresentation": { "appEntrypoint": "main" },
    "distribution": {
      "type": "upstream",
      "redistribution": false,
      "source": "https://vendor.example/repository/",
      "package": "vendor-app",
      "terms": "https://vendor.example/terms",
      "key": "https://vendor.example/key.gpg",
      "keyFingerprint": "…40 hex…",
      "executable": "opt/vendor-app/bin/app"
    }
  }
}`, 'signed upstream distribution excerpt')}
<ul>
  <li><code>distribution.type</code> is <code>bundled</code>, <code>upstream</code> or <code>external</code>; <code>upstream</code> requires an HTTPS source, package name, key URL, key fingerprint and relative executable path.</li>
  <li>The platform adds the vendor repository with the pinned key, downloads the named package through apt so vendor metadata is verified, and extracts it into a per-installation rootfs. The manifest supplies data only — never a shell command or Dockerfile.</li>
  <li>Upstream and external packages are currently alpha and install only through the official system-store path on a device that supports it; a normal app cannot self-enable the flow.</li>
  <li>Guest apps use guest-owned window chrome and host intents; a host-owned library like Files or Store opens the rumahl OS app instead of a duplicate guest copy.</li>
  <li>System packages use the separate system trust store and are installed once per device; only <code>com.rumahl</code> publishers may declare a system kind.</li>
</ul>
<p>See <a href="/docs/runtime-kinds/#linux-runtime">Runtime kinds</a> for the current runtime matrix and limits.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/runtime-kinds/">Runtime kinds</a> — web, container, native/system and RLR boundaries.</li>
  <li><a href="/docs/app-packages/">App packages and manifest</a> — runtime, services, streamPresentation and distribution fields.</li>
  <li><a href="/docs/api/#streams">API reference: streams</a> — every stream route.</li>
  <li><a href="/docs/personal-files/">Personal files</a> — file picker and drag sharing for streams.</li>
  <li><a href="/docs/shell-events/">Shell events</a> — live operation and shell state signals.</li>
</ul>
</div>`,
};
