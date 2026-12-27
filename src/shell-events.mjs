import {callout, code, table} from './ui.mjs';

export const shellEvents = {
  title: 'Shell events — rumahl.dev',
  description: 'The rumahl OS shell WebSocket event stream: authentication, event kinds, bounds, reconnect rules and the app-bridge event difference.',
  slug: 'shell-events',
  active: 'shell-events',
  canonical: '/docs/shell-events/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Shell events</span></div>
<p class="eyebrow">Reference · shell events</p>
<h1>Shell event stream.</h1>
<p class="doc-lead">The shell keeps its snapshot and app state current from one authenticated WebSocket. Events are small invalidation signals or authoritative operation progress, never full snapshots or private data.</p>
<div class="doc-meta"><span>7 min read</span><span>Updated 27 December 2026</span><span>eventVersion 1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Shell events are not app bridge events', 'A hosted web app never opens this socket. It receives shell-pushed bridge events such as <code>os.theme.changed</code> and <code>os.notification.action</code> through <code>rumahl.on(topic, listener)</code>. The WebSocket below is for the shell and a trusted same-origin client.')}

<h2 id="connect">Connect</h2>
${code('text', `GET /api/v1/shell/events
Upgrade: websocket
Cookie: __Host-rumahl_session=…
Origin: https://<shell-host>`, 'WebSocket request')}
<ul>
  <li>The route requires a live shell session, the exact shell origin and the normal Host check.</li>
  <li>Only server-pushed text frames are used. The server accepts pings and closes; client application messages are not part of the protocol.</li>
  <li>Maximum message and frame size is 1024 bytes; every event parser also rejects a frame over 1024 characters.</li>
  <li>The connection is re-authenticated every 30 seconds and before forwarding an event. A revoked session emits <code>session_revoked</code> and closes.</li>
  <li>Events targeted at another account are never delivered. OS-wide events such as <code>warnings_changed</code> and <code>system_lifecycle</code> go to every connected client.</li>
</ul>
<p>The connection does not replay missed events. On reconnect, reload the snapshot, app catalog/status, active warnings or open operation state from their HTTP APIs, then continue listening.</p>

<h2 id="events">Event shapes</h2>
<p>Every frame is JSON with <code>eventVersion: 1</code> and a <code>kind</code>. Unknown fields or an unknown version are invalid.</p>
${code('json', `{ "eventVersion": 1, "kind": "snapshot_changed", "revision": "1760000000000-3" }
{ "eventVersion": 1, "kind": "session_revoked" }
{ "eventVersion": 1, "kind": "system_lifecycle", "state": "restarting" }
{ "eventVersion": 1, "kind": "warnings_changed" }
{ "eventVersion": 1, "kind": "app_status_changed" }
{ "eventVersion": 1, "kind": "app_catalog_changed" }
{ "eventVersion": 1, "kind": "state_changed" }
{
  "eventVersion": 1,
  "kind": "app_operation",
  "operationId": "0199…",
  "appId": "com.example.notes",
  "action": "install",
  "state": "running",
  "stage": "verifying",
  "progress": 42,
  "detail": "Checking signature"
}`, 'event examples')}
${table(['Kind', 'Fields', 'Client response'], [
  ['<code>snapshot_changed</code>', '<code>revision</code> matching <code>[A-Za-z0-9._-]{1,128}</code>', 'Reload <code>/api/v1/shell/snapshot</code> when the revision differs'],
  ['<code>session_revoked</code>', 'none', 'Stop the socket, clear private in-memory state and require a new login'],
  ['<code>system_lifecycle</code>', '<code>state: "restarting" \\| "shutting-down"</code>', 'Show the lifecycle/restart screen; do not guess from timeouts'],
  ['<code>warnings_changed</code>', 'none', 'Reload <code>GET /api/v1/shell/warnings</code>'],
  ['<code>app_status_changed</code>', 'none', 'Reload <code>GET /api/v1/shell/apps/status</code>'],
  ['<code>app_catalog_changed</code>', 'none', 'Reload <code>GET /api/v1/shell/apps</code>; grants or availability may have changed'],
  ['<code>state_changed</code>', 'none', 'Reload the snapshot or the affected user-visible platform state'],
  ['<code>app_operation</code>', 'See below', 'Update the operation row and the open progress view'],
])}

<h2 id="operations">App operation events</h2>
<p>Install, update, uninstall, start and stop are tracked as durable operations by the platform. Each operation returns an initial snapshot and then publishes stage changes on this stream until a terminal state.</p>
${code('json', `{
  "eventVersion": 1,
  "kind": "app_operation",
  "operationId": "0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f",
  "appId": "com.example.notes",
  "action": "update",
  "state": "running",
  "stage": "activating",
  "progress": 80,
  "detail": "Starting runtime"
}`, 'app_operation event')}
${table(['Field', 'Values / bounds'], [
  ['<code>operationId</code>', '<code>[A-Za-z0-9._-]{1,64}</code>'],
  ['<code>appId</code>', 'Optional <code>[A-Za-z0-9._-]{1,255}</code>'],
  ['<code>action</code>', '<code>install</code>, <code>update</code>, <code>uninstall</code>, <code>start</code>, <code>stop</code>'],
  ['<code>state</code>', '<code>running</code>, <code>succeeded</code>, <code>failed</code>'],
  ['<code>stage</code>', 'Token <code>[A-Za-z0-9._-]{1,64}</code>'],
  ['<code>progress</code>', 'Optional integer 0–100; progress is capped at 99 until a terminal state'],
  ['<code>detail</code>', 'Optional plain text, at most 200 bytes, control characters rejected'],
  ['<code>errorCode</code>', 'Optional token, at most 64 characters'],
  ['<code>errorDetail</code>', 'Optional plain text, at most 300 bytes, control characters rejected'],
])}
<p>The authoritative operation record is also available from <code>GET /api/v1/shell/apps/operations</code> and <code>GET /api/v1/shell/apps/operations/{id}</code>; it includes the stage log and structured error with <code>code</code>, <code>detail</code> and <code>retryable</code>. A second operation for the same app is refused while one is running for that user.</p>

<h2 id="client">Client handling</h2>
${code('ts', `import { parseShellEvent } from "@rumahl/contracts/events";

function connect(snapshotRevision: string) {
  let current = snapshotRevision;
  const protocol = location.protocol === "https:" ? "wss:" : "ws:";
  const socket = new WebSocket(\`\${protocol}//\${location.host}/api/v1/shell/events\`);
  socket.onmessage = (event) => {
    if (typeof event.data !== "string") return;
    const value = parseShellEvent(event.data);
    if (value.kind === "snapshot_changed") {
      if (value.revision !== current) void refreshSnapshot();
    } else if (value.kind === "session_revoked") {
      socket.close();
      showLogin();
    } else if (value.kind === "warnings_changed") {
      void refreshWarnings();
    } else if (value.kind === "app_operation") {
      updateOperation(value);
    }
  };
  socket.onclose = (event) => {
    if (event.code === 4401 || event.code === 4403) showLogin();
    else scheduleReconnect();
  };
  return socket;
}`, 'shell-events.ts')}
${callout('warning', 'Treat every event as untrusted input and fail closed', 'Reject an oversized, malformed or unknown-version frame, close the socket and reconnect with a fresh reload. Never treat an event payload as authorization or as a full snapshot.')}
<p>Event publication is in-memory and best-effort: a slow subscriber can lag and be disconnected. Use the HTTP APIs as the source of truth after reconnect.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/shell-ui/">Shell &amp; UI</a> — routes, snapshot and presentation contracts.</li>
  <li><a href="/docs/app-diagnostics/">Diagnostics &amp; permissions prompts</a> — app operations and logs.</li>
  <li><a href="/docs/api/#shell">API reference: shell</a> — every shell route.</li>
  <li><a href="/docs/bridge-reference/">Bridge SDK reference</a> — app-facing bridge events.</li>
</ul>
</div>`,
};
