import {callout, code, table} from './ui.mjs';

export const appLifecycle = {
  title: 'App lifecycle and data — rumahl.dev',
  description: 'The durable install and uninstall journal, app databases, secrets, OIDC registration and crash recovery.',
  slug: 'app-lifecycle',
  active: 'app-lifecycle',
  canonical: '/docs/app-lifecycle/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>App lifecycle</span></div>
<p class="eyebrow">Apps · lifecycle</p>
<h1>Install, data and removal.</h1>
<p class="doc-lead">Installing an app crosses persistence, runtime, identity and secrets boundaries that cannot share one transaction. rumahl records ordered steps and can resume or compensate after a crash.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 27 December 2026</span><span>Operation journal</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="journal">Why a journal</h2>
<p>The platform snapshot, app databases, runtime preparation, OIDC registration and secret delivery are separate providers. A single process can fail between any two. The journal makes each step visible and recoverable; the platform snapshot is written last so live state cannot advertise resources that were never created.</p>

<h2 id="install">Install order</h2>
${code('text', `optional app databases
prepare runtime instance and secret namespace
optional OIDC client registration
activate runtime instance
store platform snapshot`, 'install')}
<p>App code cannot start before its declared runtime secrets exist. A provider call that may have happened but was not confirmed stays <code>applying</code>; it is not retried blindly.</p>

<h2 id="uninstall">Uninstall order</h2>
${code('text', `stop runtime
remove runtime secrets
revoke app grants and network consents
revoke OIDC client (when registered)
remove prepared runtime
retain app databases
store removed platform snapshot`, 'uninstall')}
<p>An interrupted uninstall resumes forward. Uninstall is an asynchronous operation: the route returns an operation snapshot (<code>202</code>) and progress arrives through <code>app_operation</code> events and the operations API. Databases are moved into inaccessible retained storage; physical deletion is a separate purge policy that is not implemented yet.</p>
${callout('warning', 'Retention is not deletion', 'Uninstall removes access and runtime resources. It does not promise immediate physical erasure of app data. A purge workflow needs an explicit policy and audit path.')}

<h2 id="states">Crash-visible states</h2>
${table(['Phase', 'Meaning'], [
  ['<code>pending</code>', 'Not started'],
  ['<code>applying</code>', 'Provider call may have happened; ambiguous after a crash'],
  ['<code>applied</code>', 'Provider confirmed success'],
  ['<code>compensation-pending</code>', 'A previous step must be reversed'],
  ['<code>compensating</code>', 'Reverse call in progress'],
  ['<code>compensated</code>', 'Reverse call confirmed'],
])}

<h2 id="databases">App databases (core resource)</h2>
<p>The platform core can model optional logical databases addressed by <code>(installationId, appDatabaseId)</code>, with SQLite as the first local provider and provider-owned paths, credentials and connection details. Uninstall removes the active binding; retained data is not silently reattached on reinstall.</p>
${callout('warning', 'Not a v1 package-manifest field', 'The core <code>AppManifest</code> supports database declarations, but the v1 signed package manifest parser does not accept <code>app.databases</code> (nor <code>app.oidc</code> or <code>app.eventSubscriptions</code>). Do not put these fields in a third-party package template; unknown fields are rejected. Use container service stacks or your own app data directory for third-party storage today.')}

<h2 id="oidc">OIDC registration</h2>
<p>The platform core supports OIDC client registration as an optional install participant: a failed install compensates the client, and uninstall revokes it. The same lifecycle applies to connector packages that register a relying party. OIDC is optional and is not required for a local web app; native system packages have no ordinary OIDC client contract.</p>

<h2 id="operations">Operations, logs and runtime controls</h2>
<p>Install, update, uninstall, start and stop are authoritative operations. Each operation has an ID, stage, progress, result or structured error, and a stage log. The shell receives live progress on <a href="/docs/shell-events/#operations">shell events</a>; reconnecting clients reload the records from <code>GET /api/v1/shell/apps/operations</code> or <code>/operations/{id}</code>. A second operation for the same app is refused while one is running for that user.</p>
${table(['Capability', 'Route / surface'], [
  ['Runtime state/control', '<code>GET/POST /api/v1/shell/apps/{id}/runtime</code>'],
  ['App status and usage', '<code>GET /api/v1/shell/apps/status?usage=true</code>'],
  ['Container logs', '<code>GET /api/v1/shell/apps/{id}/logs?installationId=…</code> (tail 1–1000, since/until)'],
  ['Environment overrides', '<code>GET/PUT /api/v1/shell/apps/{id}/environment</code> (max 64 vars, 4 KiB each, 12 KiB total)'],
  ['Lifecycle / ports / memory', '<code>GET/PUT …/lifecycle</code>, <code>…/ports</code>, <code>…/memory</code>'],
  ['Settings and secrets', '<code>GET/PUT …/settings</code>; updates keep stored values because installation identity is stable'],
  ['Diagnostics', '<code>…/storage</code>, <code>…/image</code>, <code>…/data</code>, <code>…/dependents</code>, <code>…/subapps</code>'],
])}
<p>See <a href="/docs/app-diagnostics/">Diagnostics &amp; permission prompts</a> for request details and limits.</p>

<h2 id="status">Current status</h2>
${callout('note', 'App updates are OS-owned; staged rollout is not', 'The OS checks enabled store sources, applies the all-apps or selected-app auto-update policy and runs updates as resumable platform jobs. App data is kept. Container/web updates follow the staged and rollback path; native system-package updates remain open. Staged rollout, health-gated rollback and a public support window are still missing; do not promise a support period.')}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-diagnostics/">Diagnostics &amp; permission prompts</a> — operations, logs, environment and runtime controls.</li>
  <li><a href="/docs/shell-events/">Shell events</a> — live operation and lifecycle events.</li>
  <li><a href="/docs/secrets/">Secrets and storage</a> — encryption and runtime delivery.</li>
  <li><a href="/docs/identity/">Identity and OIDC</a> — account and consent contracts.</li>
</ul>
</div>`,
};
