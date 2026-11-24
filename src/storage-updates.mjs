import {callout, code, table} from './ui.mjs';

export const storageUpdates = {
  title: 'Storage and updates — rumahl.dev',
  description: 'Volumes, private state, schema safety and the current boundary around system updates.',
  slug: 'storage-updates',
  active: 'storage-updates',
  canonical: '/docs/storage-updates/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Storage & updates</span></div>
<p class="eyebrow">Platform · operations</p>
<h1>Storage you can reason about.</h1>
<p class="doc-lead">The state volume is private platform data. Apps address resources; the platform resolves paths and owns the update boundary.</p>
<div class="doc-meta"><span>6 min read</span><span>Updated 24 November 2026</span><span>Current boundary</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="volumes">Volumes</h2>
${table(['Area', 'Purpose'], [
  ['State volume', 'Platform database, accounts, operations, app settings, secrets and asset roots'],
  ['App assets', 'Published immutable web assets under the installation root'],
  ['App data', 'Provider-managed storage disclosed through logical resources'],
  ['Recovery state', 'Diagnostics, quarantine and recovery settings behind the recovery broker'],
])}
<p>The state volume is not a public web root. App hosts serve only their own published asset tree; shell APIs never route to arbitrary host paths.</p>

<h2 id="schema">Schema safety</h2>
<ul>
  <li>Database representations stay outside domain types.</li>
  <li>Migrations are ordered and validated against the current schema.</li>
  <li>A provider snapshot precedes a schema migration; a failed health check rolls back with the runtime.</li>
  <li>Apps cannot choose a host path, DSN or database engine.</li>
  <li>Uninstall retains data in an inaccessible state until an explicit purge policy exists.</li>
</ul>
${callout('warning', 'Do not present updates as complete', 'A stable update channel, signed boot activation and user-facing rollback are still implementation milestones. The current developer image is not a production update path.')}

<h2 id="updates">Update boundary</h2>
<p>An app update needs more than replacing files: provider snapshot, schema migration, health check and rollback must agree. The platform must not advertise a new version before the updated runtime passes its health check.</p>
${code('text', `stage update
  → provider snapshot
  → migrate
  → start updated runtime
  → health check
  → commit or rollback runtime + data together`, 'update contract')}

<h2 id="backups">Backups and recovery</h2>
<p>Recovery has its own Rust-served surface and a separate trust boundary. Host power and maintenance actions require the recovery broker, peer-UID checks and an explicit operator allowlist. A shell session does not grant maintenance rights.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-lifecycle/">App lifecycle and data</a> — the operation journal.</li>
  <li><a href="/docs/secrets/">Secrets and storage</a> — encryption and delivery.</li>
  <li><a href="/docs/api/">API reference</a> — recovery and filesystem routes.</li>
</ul>
</div>`,
};
