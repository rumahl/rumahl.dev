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
<div class="doc-meta"><span>9 min read</span><span>Updated 2 December 2026</span><span>A/B updates · signed bundles</span></div>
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
${callout('warning', 'App updates and OS updates are different programs', 'App updates use the OS-owned install journal and keep app data. OS updates have a fixed release source but no A/B activation or rollback yet; an image that does not ship the privileged updater reports system updates as unsupported and must be reflashed.')}

<h2 id="system-updates">System updates</h2>
<p>The platform checks the fixed repository <a href="https://github.com/rumahl/rumahl">github.com/rumahl/rumahl</a>. Releases are selected by channel: stable releases are not pre-releases; beta includes pre-releases and <code>-beta</code>/<code>-rc</code> tags. The channel and stable auto-download are device settings.</p>
<ul>
  <li>The platform fetches the release list, downloads the signed A/B bundle named <code>rumahl-update-&lt;version&gt;.tar.zst</code> and verifies its digest. The full disk image is a reflash artifact and is never applied in place.</li>
  <li>A bundle is a zstd-compressed tar with a <code>manifest.json</code>, <code>rootfs.ext4</code> and <code>bzImage</code>. The manifest is signed with Ed25519 over the version and both payload digests.</li>
  <li>Applying requires an administrator. The platform asks the root host-config broker; the privileged updater verifies the signature against <code>/etc/rumahl/system-update-keys.json</code>, verifies both digests, writes the inactive slot and its kernel, and arms the GRUB environment block.</li>
  <li>GRUB boots the new slot once. <code>rumahl-boot-ok.service</code> marks a successful start; two unsuccessful starts switch back to the previous slot. The running slot is never written.</li>
  <li>An unsigned bundle, an unknown key or a digest mismatch is rejected before any partition is written. CI only builds the bundle as <code>*.tar.zst.unsigned</code>; a maintainer signs it offline with <code>scripts/sign-system-update.sh</code>.</li>
  <li>An image without A/B slots or the updater reports system updates as <strong>unsupported</strong> and disables install. Debug builds and <code>RUMAHL_OS_CHANNEL=dev</code> never contact the release repository.</li>
</ul>
<p>The release workflow builds the UEFI image on a <code>v*</code> tag, compresses it to <code>rumahl-os-&lt;version&gt;.img.zst</code>, builds the unsigned update bundle, publishes <code>SHA256SUMS</code> and creates the GitHub release. The installed version comes from <code>RUMAHL_OS_VERSION</code> in the image environment.</p>
${callout('warning', 'A/B is implemented, hardware acceptance is pending', 'The slot switch and rollback are covered by unit tests and the acceptance checklist. Do not promise production OTA until the real-hardware run is recorded.')}

<h2 id="updates">App update boundary</h2>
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
