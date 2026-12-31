import {callout, code, endpoint, table} from './ui.mjs';

function group(title, note, rows) {
  return `<div class="endpoint-group"><div class="endpoint-head"><strong>${title}</strong><span>${rows.length} routes</span></div>${rows
    .map(([method, path, description]) => endpoint(method, path, description))
    .join('')}${note ? `<p class="endpoint-note">${note}</p>` : ''}</div>`;
}

export const apiExamples = {
  title: 'HTTP API guide — rumahl.dev',
  description: 'How to call the rumahl OS HTTP API: sessions, origin checks, request bodies, response shapes, limits, errors and complete examples for apps, settings, capabilities and the store.',
  slug: 'api-guide',
  active: 'api-guide',
  canonical: '/docs/api-guide/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/api/">API reference</a><span>/</span><span>HTTP guide</span></div>
<p class="eyebrow">Reference · HTTP</p>
<h1>HTTP API guide.</h1>
<p class="doc-lead">The conventions behind every route: how a request is authenticated, which checks run before the handler, the limits on each body and the shapes returned by the app, settings, capability and store endpoints.</p>
<div class="doc-meta"><span>17 min read</span><span>Updated 31 December 2026</span><span>HTTP API · examples and limits</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="base">Base URL and versions</h2>
<p>Routes are relative to the running instance. Development uses <code>https://localhost:8443</code>; production uses the device’s HTTPS hostname. There is no public shared shell API host; the public store API is a separate service at <code>store.rumahl.com</code>.</p>
${code('bash', `# development
export RUMAHL=https://localhost:8443

# inspect the current shell session
curl --cookie session.txt "$RUMAHL/api/v1/shell/snapshot"`, 'shell')}
<p>Response documents carry a version field where the shape is public: <code>catalogVersion</code>, <code>launchVersion</code>, <code>importVersion</code>, <code>settingsVersion</code>, <code>networkVersion</code>, <code>capabilityVersion</code>, <code>operationVersion</code>, <code>operationListVersion</code>, <code>statusVersion</code>, <code>frameVersion</code>, <code>logsVersion</code>, <code>environmentVersion</code>, <code>portsVersion</code> and <code>warningsVersion</code>. Treat an unknown version as unsupported.</p>

<h2 id="session">Session and origin checks</h2>
${table(['Check', 'Rule'], [
  ['Session', 'A live <code>__Host-</code> session cookie, issued by a local password login'],
  ['Lifetime', '12 hours; a new login issues a fresh cookie'],
  ['Origin', 'Mutating <code>/api/v1/</code> requests require the exact shell origin'],
  ['Host', 'Foreign Host headers are rejected by the gateway'],
  ['CSRF', 'Cross-site form posts and missing CSRF protection are rejected'],
  ['Cache', 'Private responses are <code>no-store</code> and are not cached by the offline worker'],
  ['App windows', 'Never receive the shell session token or a broad bearer credential'],
])}
${callout('important', 'Browser and app are different callers', 'A shell page calls the API with the session cookie. An installed app calls the bridge; the shell performs the HTTP request on its behalf. An app iframe cannot call the shell API directly.')}

<h2 id="headers">Request headers</h2>
${code('http', `GET /api/v1/shell/apps HTTP/1.1
Host: localhost:8443
Cookie: __Host-rumahl_session=…
Accept: application/json

POST /api/v1/shell/apps/com.example.notes/launch HTTP/1.1
Host: localhost:8443
Origin: https://localhost:8443
Cookie: __Host-rumahl_session=…
Content-Type: application/json

{"installationId":"0199…"}` , 'request shape')}
<p>Mutating routes expect <code>Content-Type: application/json</code> unless documented otherwise. The launch route returns <code>415</code> for a missing or wrong content type, <code>403</code> for a wrong origin and <code>400</code> for an unexpected body key.</p>

<h2 id="catalog">Example: read the app catalog</h2>
${code('bash', `curl --cookie session.txt \\
  "$RUMAHL/api/v1/shell/apps"`, 'shell')}
${code('json', `{
  "catalogVersion": 1,
  "apps": [
    {
      "id": "com.example.notes",
      "installationId": "0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f",
      "title": "Notes",
      "version": "1.4.0",
      "launchable": true,
      "background": false,
      "capabilities": [
        "com.rumahl.os.info",
        "com.rumahl.os.theme",
        "com.rumahl.os.settings"
      ],
      "systemCapabilities": [],
      "runtime": "web",
      "lifecycle": "on-demand",
      "connectors": [],
      "system": null
    }
  ]
}`, 'catalog response')}
<p>The catalog is filtered by the live account. Installation alone does not mean launchable: <code>launchable</code> also depends on published assets or a stream/HTTP endpoint and the runtime. A revoked publisher/key blocks launch and start while stop/uninstall stay available. Native/system and streamed apps launch through the same route and return the matching presentation; system services are not launchable windows.</p>

<h2 id="launch">Example: launch an app</h2>
${code('bash', `curl --cookie session.txt \\
  -H "Origin: $RUMAHL" \\
  -H "Content-Type: application/json" \\
  -d '{"installationId":"0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f"}' \\
  "$RUMAHL/api/v1/shell/apps/com.example.notes/launch"`, 'shell')}
${code('json', `{
  "launchVersion": 1,
  "presentation": "web",
  "id": "com.example.notes",
  "installationId": "0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f",
  "lease": "6f6a1c2d3e4f…",
  "frameUrl": "https://0199….apps.localhost/launch/…/index.html",
  "renewAfterSeconds": 30
}`, 'launch response (web)')}
${table(['Field', 'Meaning'], [
  ['<code>lease</code>', 'A narrow bearer capability bound to one session and installation'],
  ['<code>frameUrl</code>', 'The sandboxed app URL; assets are served only under the lease'],
  ['<code>renewAfterSeconds</code>', 'Renew before 90 seconds elapse or the frame is removed'],
])}
<p>Renew by sending the same body with the existing <code>lease</code> (or <code>sessionId</code> for a stream, as the shell does). A missing or unauthorized app returns <code>404</code>; unavailable storage, runtime or a missing required system component returns <code>503</code>. In safe mode the route returns <code>423</code> with <code>{"launchError":"safe-mode"}</code>.</p>
<p>A streamed app returns <code>presentation: "stream"</code> with <code>sessionId</code>, <code>title</code>, <code>guestChrome</code>, <code>windowBridge</code> and <code>subappStarted</code> instead of <code>lease</code>/<code>frameUrl</code>. See <a href="/docs/streams/">Streams &amp; Display Engine</a>.</p>
${callout('warning', 'The lease is not a platform token', 'It authorizes one app’s assets for one session. It cannot call shell APIs, read arbitrary files or be reused by another installation.')}

<h2 id="import">Example: import a signed package</h2>
${code('json', `{
  "importVersion": 1,
  "files": [
    { "path": "package.json", "content": "<base64>" },
    { "path": "package.sig.json", "content": "<base64>" },
    { "path": "frontend/index.html", "content": "<base64>" }
  ],
  "device": "0199…",
  "installOrigin": "store"
}`, 'import request (shape)')}
${code('json', `{
  "importVersion": 1,
  "id": "com.example.notes",
  "installationId": "0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f",
  "title": "Notes",
  "version": "1.4.0"
}`, 'import response')}
<p>The importer verifies the detached Ed25519 signature and every SHA-256 digest before publishing assets. A package that fails verification is rejected; a policy denial returns <code>403 {"error":"denied"}</code>. The request body is capped at 64 MiB; each package may contain up to 2,048 files, 64 MiB per file and 256 MiB total payload. <code>installOrigin</code> is optional; <code>"store"</code> identifies a Store install and lets guided mode install a verified package. <code>"custom"</code> identifies a ZIP from <strong>Store → Installed Apps → Install ZIP</strong> and must be paired with <code>"allowUnsigned": true</code>; it is accepted only with explicit custom-app consent and cannot declare a privileged system package. Signed system packages use the separate <code>system-store</code> origin and system trust store.</p>

<h2 id="settings">Example: read and write app settings</h2>
${code('bash', `curl --cookie session.txt \\
  "$RUMAHL/api/v1/shell/apps/com.example.notes/settings?installationId=0199…"

curl --cookie session.txt -X PUT \\
  -H "Origin: $RUMAHL" -H "Content-Type: application/json" \\
  -d '{"values":{"server.url":"https://nas.local","server.token":"secret"}}' \\
  "$RUMAHL/api/v1/shell/apps/com.example.notes/settings?installationId=0199…"`, 'shell')}
${code('json', `{
  "settingsVersion": 1,
  "id": "com.example.notes",
  "installationId": "0199…",
  "manifest": [
    {
      "key": "server.url",
      "title": "Server address",
      "description": null,
      "type": "text",
      "required": true,
      "options": [],
      "environment": null,
      "default": null
    },
    {
      "key": "server.token",
      "title": "Access token",
      "description": null,
      "type": "secret",
      "required": true,
      "options": [],
      "environment": null,
      "default": null
    }
  ],
  "values": { "server.url": "https://nas.local" },
  "secrets": ["server.token"],
  "extended": null
}`, 'settings response')}
<p>Secret plaintext is never returned. A write is validated against the manifest kind, a secret is sealed with the platform field cipher and a required value must be present after the write. For a secret, <code>null</code> clears it (unless required), while an omitted key or an empty string keeps the existing secret. A non-secret setting mapped with <code>env</code> is injected into the container environment; the signed <code>default</code> is used until a stored value exists.</p>

<h2 id="capability">Example: invoke a capability</h2>
${code('bash', `curl --cookie session.txt -X POST \\
  -H "Origin: $RUMAHL" -H "Content-Type: application/json" \\
  -d '{"capability":"com.example.notes.search","resource":{"namespace":"com.example.notes","kind":"query","key":"monstera"}}' \\
  "$RUMAHL/api/v1/shell/capabilities/invoke"`, 'shell')}
${code('json', `{
  "capabilityVersion": 1,
  "outcome": "invoked",
  "result": [{ "id": "2", "title": "Water the monstera" }],
  "browser": {
    "appId": "com.example.notes",
    "installationId": "0199…"
  }
}`, 'invoke response')}
<p>For a running web provider, <code>browser</code> tells the shell which frame receives the <code>provider.invoke</code> request. A denied call returns an outcome of <code>denied</code>; a missing permission or unknown capability is a denial, not an empty result.</p>

<h2 id="store">Example: fetch a store index</h2>
${code('bash', `curl --cookie session.txt \\
  "$RUMAHL/api/v1/shell/store/fetch?url=https%3A%2F%2Fstore.example%2Findex.json"`, 'shell')}
${code('json', `{
  "storeVersion": 1,
  "name": "Example Store",
  "apps": [
    {
      "id": "com.example.notes",
      "title": "Notes",
      "version": "1.4.0",
      "packageUrl": "https://store.example/packages/notes.package.json"
    }
  ]
}`, 'index response (shape)')}
${table(['Condition', 'Result'], [
  ['HTTP URL, credentials or fragment', 'Rejected'],
  ['Redirect', 'Not followed'],
  ['Timeout', '15 seconds'],
  ['Document too large', 'Rejected above 32 MiB'],
  ['Untrusted certificate', '<code>428</code> with host and leaf SHA-256 fingerprint'],
  ['Successful fetch', 'The source JSON, proxied through the authenticated bridge'],
])}

<h2 id="ports">Example: network ports</h2>
<p>Port settings are per installation. Every known internal container port — manifest-declared, derived from the declared HTTP endpoint, or custom — has a dynamic OS host port in <code>20000–29999</code>. <code>port</code> in a change is the optional static host port (<code>null</code> removes it); dynamic and static ports are forwarded together. Ports <code>80</code> and <code>443</code> are reserved and rejected. Unauthenticated access is off by default; an empty interface list means all interfaces, otherwise the list selects the exact interfaces.</p>
${code('bash', `curl --cookie session.txt \
  "$RUMAHL/api/v1/shell/apps/io.home-assistant.app/ports?installationId=0199…"

curl --cookie session.txt -X PUT \
  -H "Origin: $RUMAHL" -H "Content-Type: application/json" \
  -d '{"ports":[
    {"key":"main:8123","port":8123,"unauthenticated":true,"interfaces":["eth0"]},
    {"key":"main:9000","port":9000,"unauthenticated":false,"interfaces":[],"custom":{"service":"main","containerPort":9000,"protocols":["tcp","udp"]}}
  ]}' \
  "$RUMAHL/api/v1/shell/apps/io.home-assistant.app/ports?installationId=0199…"`, 'shell')}
${code('json', `{
  "portsVersion": 1,
  "id": "io.home-assistant.app",
  "installationId": "0199…",
  "services": ["main"],
  "interfaces": [{"name": "eth0", "addresses": ["192.168.1.20"]}],
  "ports": [{
    "key": "main:8123",
    "service": "main",
    "containerPort": 8123,
    "protocols": ["tcp"],
    "requestedPort": 8123,
    "automaticPort": 20000,
    "staticPort": 8123,
    "hostPort": 8123,
    "origin": "endpoint",
    "manual": true,
    "unauthenticatedRequested": false,
    "unauthenticatedAllowed": true,
    "unauthenticatedAsked": false,
    "unauthenticatedInterfaces": ["eth0"]
  }],
  "restarted": true
}`, 'ports response (shape)')}
<p>Use <code>remove: true</code> with a custom port key to delete a user-added internal port. Saving restarts a running app so the runtime host mappings update immediately. The app host still requires a valid OS session or lease unless <code>unauthenticatedAllowed</code> is true for the selected interfaces. See <a href="/docs/os-store/#ports">Store → network ports</a>.</p>

<h2 id="errors">Status codes and error handling</h2>
${table(['Status', 'Meaning', 'Action'], [
  ['<code>400</code>', 'Malformed body, query or content type', 'Fix the request; do not retry unchanged'],
  ['<code>401</code>', 'No live session', 'Log in again'],
  ['<code>403</code>', 'Wrong origin, CSRF, missing grant or policy denial', 'Do not retry; show the consent or sign-in path'],
  ['<code>404</code>', 'Unknown or unauthorized app/resource', 'Treat as not found; do not infer existence'],
  ['<code>413</code>', 'Body above the route limit', 'Reduce the payload'],
  ['<code>415</code>', 'Unsupported content type', 'Send <code>application/json</code>'],
  ['<code>423</code>', 'Safe mode or locked state', 'Open recovery; do not loop'],
  ['<code>428</code>', 'Certificate trust required', 'Show the fingerprint and ask the user'],
  ['<code>500</code>', 'Unexpected server error', 'Retry once, then show diagnostics'],
  ['<code>503</code>', 'Storage or runtime unavailable', 'Retry later; fail closed'],
])}
${callout('note', 'Private responses are not cached', 'Do not store shell or app responses in a service worker, localStorage or a shared proxy. The platform sends <code>no-store</code> for a reason.')}

<h2 id="limits">Request limits</h2>
${table(['Route', 'Body limit'], [
  ['<code>POST /api/v1/shell/apps/{id}/launch</code>', '1 KiB'],
  ['<code>POST /api/v1/shell/apps/{id}/runtime</code>', '1 KiB'],
  ['<code>POST /api/v1/shell/capabilities/invoke</code>', '4 KiB'],
  ['<code>POST /api/v1/shell/report</code>', '4 KiB'],
  ['<code>DELETE /api/v1/shell/apps/{id}</code>', '2 KiB'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/settings</code>', '256 KiB'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/environment</code>', '64 KiB'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/memory</code>', '4 KiB'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/lifecycle</code>', '4 KiB'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/ports</code>', '16 KiB'],
  ['<code>POST /api/v1/shell/apps/import</code>', '64 MiB'],
  ['<code>POST /api/v1/shell/surfaces/{id}/frame</code>', '2 KiB'],
  ['<code>PUT /api/v1/shell/apps/{id}/files/content</code>', '16 MiB'],
  ['<code>PUT /api/v1/files/content</code> / <code>PUT /api/v1/shell/fs/content</code>', 'Streamed to disk; no fixed transport body limit (per-file policy, account quota and free space apply)'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/grants</code>', '16 KiB'],
  ['<code>GET/PUT/DELETE /api/v1/shell/apps/{id}/network/consent</code>', '4 KiB'],
  ['<code>POST /api/v1/shell/apps/{id}/network/request</code>', '512 KiB'],
  ['<code>GET/PUT /api/v1/shell/store/updates</code>', '64 KiB'],
  ['<code>GET/PUT /api/v1/shell/system-updates</code>', '4 KiB'],
  ['<code>POST /api/v1/shell/system-updates/*</code>', '2 KiB'],
  ['<code>POST /api/v1/shell/warnings/*</code>', '64 KiB'],
  ['<code>POST /api/v1/shell/streams/{id}/file-picker</code>', '4 KiB'],
  ['<code>POST /api/v1/shell/streams/{id}/window-action</code>', '2 KiB'],
  ['<code>POST /api/v1/shell/processes/action</code>', '4 KiB'],
])}

<h2 id="routes">Route catalog</h2>
<p>The complete grouped route list lives in the <a href="/docs/api/">API reference</a>. These are the groups a developer uses most often:</p>
${group('Apps', 'The catalog is session-filtered. Launch, operations and diagnostics authorize the live account, installation and policy again.', [
  ['GET', '/api/v1/shell/apps', 'Bounded, session-filtered app catalog'],
  ['GET', '/api/v1/shell/apps/status', 'Runtime states and optional usage'],
  ['GET', '/api/v1/shell/apps/operations', 'Recent app operations'],
  ['GET', '/api/v1/shell/apps/operations/{id}', 'Operation progress and result'],
  ['POST', '/api/v1/shell/apps/{id}/launch', 'Authorize launch (web lease or stream session)'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/settings', 'Read or write manifest settings'],
  ['GET', '/api/v1/shell/apps/{id}/runtime', 'Runtime status'],
  ['POST', '/api/v1/shell/apps/{id}/runtime', 'Start or stop a runtime'],
  ['GET', '/api/v1/shell/apps/{id}/logs', 'Bounded container logs'],
  ['GET/POST', '/api/v1/shell/apps/{id}/memory', 'Read or set an app memory limit'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/environment', 'Read or set custom environment entries'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/ports', 'Read or update dynamic/static host ports, custom internal ports and unauthenticated access'],
  ['POST', '/api/v1/shell/apps/import', 'Import a verified package'],
  ['DELETE', '/api/v1/shell/apps/{id}', 'Uninstall an app'],
  ['POST', '/api/v1/shell/capabilities/invoke', 'Invoke a declared capability'],
])}
${group('Consent, network and files', 'Installation grants nothing. Each request is checked against the live installation, account, session and explicit consent.', [
  ['GET/PUT', '/api/v1/shell/apps/{id}/grants', 'Read or issue explicit consent'],
  ['DELETE', '/api/v1/shell/apps/{id}/grants/{grant}', 'Revoke one grant'],
  ['GET/PUT', '/api/v1/shell/apps/{id}/files/content', 'Read or write consented app files'],
  ['GET/PUT/DELETE', '/api/v1/shell/apps/{id}/network/consent', 'List, approve or revoke an origin'],
  ['POST', '/api/v1/shell/apps/{id}/network/request', 'Brokered HTTP(S) request'],
  ['GET/POST/PUT/DELETE', '/api/v1/files', 'Personal file list/create/move/remove'],
  ['GET/PUT', '/api/v1/files/content', 'Personal file download or write'],
  ['GET/POST/PUT/DELETE', '/api/v1/shell/fs', 'Shell workspace browse/write'],
  ['PUT', '/api/v1/shell/fs/move', 'Move shell workspace entry'],
  ['GET', '/api/v1/shell/fs/resolve', 'Resolve shell path'],
])}
${group('Store and streams', 'Sources are untrusted catalogue providers. Streams are gated by a 60-second ticket cookie and server-side engine credentials.', [
  ['GET', '/api/v1/shell/store/fetch', 'Fetch a store index or package document'],
  ['GET', '/api/v1/shell/store/image', 'Proxy and validate source artwork'],
  ['POST', '/api/v1/shell/store/trust', 'Pin a source certificate'],
  ['GET/PUT', '/api/v1/shell/store/updates', 'Read or save app auto-update policy'],
  ['GET', '/api/v1/shell/streams', 'List live stream sessions'],
  ['POST', '/api/v1/shell/streams/{id}/grant', 'Issue stream ticket and frame URL'],
  ['GET', '/api/v1/shell/streams/{id}/', 'Stream document proxy'],
  ['GET', '/api/v1/shell/streams/{id}/{tail}', 'Stream asset proxy'],
  ['GET', '/api/v1/shell/streams/{id}/api/websockets', 'WebSocket transport proxy'],
  ['GET', '/api/v1/shell/streams/{id}/api/webrtc/signaling', 'WebRTC signaling proxy'],
  ['GET/POST', '/api/v1/shell/streams/{id}/file-picker', 'Stream file-picker request/reply'],
  ['GET/POST', '/api/v1/shell/streams/{id}/subapps', 'Stream sub-app list/launch'],
  ['GET', '/api/v1/shell/streams/{id}/windows', 'Guest window inventory'],
  ['POST', '/api/v1/shell/streams/{id}/window-action', 'Guest window action'],
])}
${group('System and updates', 'System information, network settings, web settings and signed A/B update controls.', [
  ['GET', '/api/v1/shell/system', 'System information'],
  ['GET', '/api/v1/shell/system/storage', 'Storage overview'],
  ['GET', '/api/v1/shell/system/network-settings', 'Observed network configuration'],
  ['GET/POST', '/api/v1/shell/system/web-settings', 'Read or apply HTTP/HTTPS web settings'],
  ['POST', '/api/v1/shell/system/network/wired', 'Apply wired network settings'],
  ['POST', '/api/v1/shell/system/network/wifi', 'Wi-Fi scan/join'],
  ['GET/PUT', '/api/v1/shell/system-updates', 'Update state or policy'],
  ['POST', '/api/v1/shell/system-updates/check', 'Check releases now'],
  ['POST', '/api/v1/shell/system-updates/download', 'Download selected release'],
  ['POST', '/api/v1/shell/system-updates/install', 'Apply downloaded release'],
  ['POST', '/api/v1/shell/system-updates/rollback', 'Roll back to previous slot'],
])}
${group('Shell events and surfaces', 'Authenticated shell state and signed surface frames.', [
  ['GET', '/api/v1/shell/events', 'WebSocket shell event stream'],
  ['POST', '/api/v1/shell/surfaces/{id}/frame', 'Resolve a shell surface frame and lease'],
  ['GET', '/api/v1/shell/warnings', 'Active weather warnings'],
  ['POST', '/api/v1/shell/warnings/register', 'Register warning source'],
  ['POST', '/api/v1/shell/warnings/publish', 'Publish warning batch'],
  ['POST', '/api/v1/shell/warnings/clear', 'Clear warnings'],
])}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/api/">API reference</a> — every route in the current release.</li>
  <li><a href="/docs/bridge-reference/">Bridge SDK reference</a> — the app-side contract.</li>
  <li><a href="/docs/permissions/">Permissions</a> — grants, scopes and consent.</li>
  <li><a href="/docs/troubleshooting/">Troubleshooting</a> — status codes and diagnostics.</li>
</ul>
</div>`,
};
