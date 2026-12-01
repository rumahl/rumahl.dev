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
<div class="doc-meta"><span>8 min read</span><span>Updated 1 December 2026</span><span>Operation journal</span></div>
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
revoke OIDC client
remove prepared runtime
retain app databases
store removed platform snapshot`, 'uninstall')}
<p>An interrupted uninstall resumes forward. Databases are moved into inaccessible retained storage; physical deletion is a separate purge policy that is not implemented yet.</p>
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

<h2 id="databases">App databases</h2>
<p>Databases are optional and declared by logical names. The host path, engine, credentials and connection details belong to the provider, never the manifest.</p>
${code('json', `"databases": [
  { "id": "primary" },
  { "id": "search-index" }
]`, 'manifest')}
<ul>
  <li>Every active database is addressed by <code>(installationId, appDatabaseId)</code>.</li>
  <li>An app can declare at most eight databases.</li>
  <li>SQLite is the first local provider. PostgreSQL remains a separate adapter; native apps have no database delivery contract in this release.</li>
  <li>A new installation never inherits an old installation’s database.</li>
  <li>Uninstall removes the binding; retained data is not silently reattached on reinstall.</li>
</ul>

<h2 id="oidc">OIDC registration</h2>
<p>A web or container app may register as an OIDC relying party during installation. The journal treats registration as one more participant: a failed install compensates the client, and uninstall revokes it. OIDC is optional and is not required for a local web app. Native apps have no OIDC client contract and the validator rejects a native OIDC declaration.</p>

<h2 id="status">Current status</h2>
${callout('note', 'App updates are OS-owned; staged rollout is not', 'The OS checks enabled store sources, applies the all-apps or selected-app auto-update policy and runs updates as resumable platform jobs. App data is kept. Staged rollout, health-gated rollback and a public support window are still missing; do not promise a support period.')}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/secrets/">Secrets and storage</a> — encryption and runtime delivery.</li>
  <li><a href="/docs/identity/">Identity and OIDC</a> — account and consent contracts.</li>
  <li><a href="/docs/testing/">Testing and release</a> — how the journal is exercised.</li>
</ul>
</div>`,
};
