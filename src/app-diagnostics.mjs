import {callout, code, table} from './ui.mjs';

export const appDiagnostics = {
  title: 'Diagnostics, badges and permission prompts — rumahl.dev',
  description: 'Use os.diagnostics, os.badge.set and os.permissions.request from a rumahl OS app, and inspect app operations, logs, environment and runtime controls through the platform API.',
  slug: 'app-diagnostics',
  active: 'app-diagnostics',
  canonical: '/docs/app-diagnostics/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/guides/">Guides</a><span>/</span><span>Diagnostics &amp; prompts</span></div>
<p class="eyebrow">Apps · guide · diagnostics</p>
<h1>Diagnostics, badges and permission prompts.</h1>
<p class="doc-lead">Report activity and failures to the OS log, show a counter on the app icon and ask for a declared permission at the moment the user needs it. Beyond the bridge, the platform exposes runtime status, logs, environment and operation progress to the shell and trusted clients.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 27 December 2026</span><span>Web apps · Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Quick answer', 'Use <code>rumahl.reportActivity(name)</code> and automatic error reporting through <code>os.diagnostics</code> (<code>com.rumahl.os.info</code>). Use <code>rumahl.setBadge(count)</code> / <code>clearBadge()</code> through <code>os.badge.set</code> (<code>com.rumahl.os.badge</code>). Ask for a manifest-declared permission with <code>rumahl.requestPermission(permission, reason)</code> through <code>os.permissions.request</code>.')}

<h2 id="diagnostics">1. Diagnostics and activity</h2>
<p><code>os.diagnostics</code> sends bounded, non-sensitive diagnostic records from the app to the shell and central activity log. It requires <code>com.rumahl.os.info</code>.</p>
${table(['Param', 'Values', 'Rule'], [
  ['<code>event</code>', '<code>background-error</code> or <code>app-activity</code>', 'Required; other values are rejected'],
  ['<code>action</code>', 'Lowercase token, e.g. <code>sync-failed</code> or <code>opened-settings</code>', '<code>[a-z][a-z0-9._-]{0,63}</code>'],
])}
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
if (rumahl.available) await rumahl.ready();

// A named, non-sensitive activity entry.
await rumahl.reportActivity("sync-completed");

// A background failure without stack traces, tokens or file paths.
await rumahl.call("os.diagnostics", {
  event: "background-error",
  action: "sync-failed"
});`, 'src/diagnostics.ts')}
<p>When the app uses <code>@rumahl/bridge-client</code> and the welcome message includes <code>os.diagnostics</code>, the client reports uncaught <code>error</code> and <code>unhandledrejection</code> frames as <code>background-error</code> with the actions <code>script-error</code> and <code>unhandled-rejection</code>, rate-limited to one report per action every five seconds. It suppresses the browser context menu inside the app frame.</p>
${callout('warning', 'Never put secrets or personal data in diagnostics', 'Diagnostics records are short action tokens, not log lines. They are visible in the OS activity log; do not include tokens, URLs with credentials, file paths or message bodies.')}

<h2 id="badge">2. App icon badge</h2>
<p>An app with <code>com.rumahl.os.badge</code> can set an integer counter on its own app icon. The shell clamps the value to 0–9999, renders 99+ above 99 and persists explicit badges per account in the browser profile. An explicit badge overrides notification-derived counts; <code>0</code> clears it.</p>
${code('json', `"permissions": [
  { "id": "com.rumahl.os.badge", "scope": "user-own", "required": false, "reason": "Show unread items on the app icon" }
]`, 'manifest excerpt')}
${code('ts', `await rumahl.setBadge(4);        // { count: 4 }
await rumahl.clearBadge();      // { count: 0 }
// Equivalent raw call:
await rumahl.call("os.badge.set", { count: 12 });`, 'src/badge.ts')}
${table(['Method', 'Params', 'Result', 'Errors'], [
  ['<code>os.badge.set</code>', '<code>{ count: integer 0..9999 }</code>', '<code>{ count }</code>', '<code>invalid-params</code> for non-integers or unknown keys; <code>denied</code> if capability or shell handler is missing'],
])}
<p>The badge is presentation state only. Clearing it, uninstalling or losing the browser storage removes it; it is never an authorization signal.</p>

<h2 id="permissions">3. Ask for a declared permission</h2>
<p>Required non-file permissions are confirmed on the app's first launch with a durable grant dialog. Optional permissions can be requested later, at the moment the feature is used, with <code>os.permissions.request</code>. The permission must already be declared in the signed manifest; an undeclared permission is refused before any dialog opens.</p>
${code('json', `"permissions": [
  {
    "id": "com.rumahl.os.notification",
    "scope": "user-own",
    "required": false,
    "reason": "Tell you when a sync finishes"
  }
]`, 'manifest excerpt')}
${code('ts', `try {
  const grant = await rumahl.requestPermission(
    "com.rumahl.os.notification",
    "Tell you when a sync finishes"
  );
  // { permission, granted: true, validity: "session" | "durable" }
  if (grant.validity === "session") {
    showHint("Permission is active for this session.");
  }
} catch (error) {
  // code "denied": the user declined or the permission was not declared
  showPermissionHelp();
}`, 'src/permission.ts')}
${table(['Param / result', 'Rule'], [
  ['<code>permission</code>', 'Required; must match a manifest permission and <code>[A-Za-z0-9._:-]{1,255}</code>'],
  ['<code>reason</code>', 'Optional plain-language text, at most 512 characters after trimming'],
  ['Result', '<code>{ permission, granted: true, validity: "session" \\| "durable" }</code>'],
  ['Declined', 'Bridge error <code>denied</code>; no grant is recorded'],
  ['Existing active grant', 'Returns immediately with its current validity'],
])}
<p>The consent dialog shows the permission label, description and optional reason, and lets the user choose session or durable validity. The grant is issued through <code>PUT /api/v1/shell/apps/{id}/grants?installationId=…</code>. Resource-scoped permissions such as <code>rumahl.files.read</code>/<code>write</code> are not granted from this dialog; use the file picker described in <a href="/docs/personal-files/">Personal files</a>.</p>
<p>Admin policy can cap grants at session scope (<code>durable-grants-disabled</code>); handle that refusal by offering session use or explaining the policy. Grant/revoke routes are listed in <a href="/docs/permissions/#grants">Permissions &amp; capabilities</a>.</p>

<h2 id="runtime">4. Runtime state, logs and operations</h2>
<p>The shell and a trusted same-origin client can inspect and control an installation. App iframes cannot call these routes directly.</p>
${table(['Route', 'What it gives you'], [
  ['<code>GET /api/v1/shell/apps/{id}/runtime?installationId=…</code>', 'Current runtime state: <code>running</code> or <code>stopped</code>'],
  ['<code>POST /api/v1/shell/apps/{id}/runtime</code>', 'Body <code>{ installationId, action: "start" | "stop" }</code>; records an operation and audit event'],
  ['<code>GET /api/v1/shell/apps/{id}/logs?installationId=…&amp;tail=…&amp;since=…&amp;until=…</code>', 'Bounded container output: <code>tail</code> 1–1000 (default 500), timestamp filters, <code>truncated</code> flag'],
  ['<code>GET /api/v1/shell/apps/status?usage=true</code>', 'Runtime state for every catalog app; optional CPU/memory usage'],
  ['<code>GET /api/v1/shell/apps/operations</code>', 'Recent install/update/uninstall/start/stop operations for the caller'],
  ['<code>GET /api/v1/shell/apps/operations/{id}</code>', 'One operation with stage log, progress, result and structured error'],
  ['<code>GET /api/v1/shell/apps/{id}/environment?installationId=…</code>', 'Runtime and image environment entries (advanced mode; secret-like names filtered)'],
  ['<code>PUT /api/v1/shell/apps/{id}/environment</code>', 'Persist custom per-installation environment variables; running container restarts'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/lifecycle?installationId=…</code>', 'Read or override on-demand / always-on lifecycle where the manifest permits'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/ports?installationId=…</code>', 'Read or update dynamic/static host ports, custom internal container ports and unauthenticated access interfaces'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/memory?installationId=…</code>', 'Read or set the per-app memory limit (minimum 64 MiB, capped by the OS app budget)'],
  ['<code>GET /api/v1/shell/apps/{id}/storage?installationId=…&amp;device=…</code>', 'Storage usage and quota diagnostics'],
  ['<code>GET /api/v1/shell/apps/{id}/image?installationId=…&amp;device=…</code>', 'Recorded image environment diagnostics'],
  ['<code>GET /api/v1/shell/apps/{id}/data?installationId=…&amp;device=…&amp;path=…</code>', 'Read-only view of the app private data root in advanced mode'],
  ['<code>GET /api/v1/shell/apps/{id}/dependents?installationId=…</code>', 'Apps that depend on this installation (for example system capabilities)'],
  ['<code>GET /api/v1/shell/apps/{id}/subapps?installationId=…</code>', 'Installed sub-applications for a streamed parent app'],
  ['<code>GET /api/v1/shell/activity/journal?channel=system|containers</code>', 'Administrator view of the retained host journal with paging filters'],
])}
<p>Install, update, uninstall, start and stop also publish <code>app_operation</code> events on the shell event stream. Track progress from those events or reload the operation record after reconnect; polling timers are only a fallback. A second action for the same app is refused while one is running for that user.</p>
${code('ts', `const response = await fetch(
  "/api/v1/shell/apps/operations/0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f",
  { credentials: "same-origin", headers: { Accept: "application/json" } }
);
const operation = await response.json();
// { operationVersion: 1, action, state, stage, progress, detail, log, error, result, … }`, 'read-operation.ts')}
${callout('note', 'App data is private', 'Uninstall retains app databases in inaccessible storage; physical purge is a separate policy. Logs never include secrets, and diagnostics/environment names are filtered before they reach a shell route.')}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/shell-events/">Shell events</a> — operation, warning and lifecycle events.</li>
  <li><a href="/docs/permissions/">Permissions &amp; capabilities</a> — catalog, grants and first-run consent.</li>
  <li><a href="/docs/api/#apps">API reference: Apps</a> — all app routes and limits.</li>
  <li><a href="/docs/troubleshooting/">Troubleshooting</a> — diagnostics and failure patterns.</li>
</ul>
</div>`,
};
