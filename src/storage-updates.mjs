import {callout, code, table} from './ui.mjs';

export const storageUpdates = {
  title: 'Storage and updates — rumahl.dev',
  description: 'Volumes, the 20 GiB auto-growing data partition, storage budgets and warnings, schema backup, signed A/B system updates, rollback and the boot menu.',
  slug: 'storage-updates',
  active: 'storage-updates',
  canonical: '/docs/storage-updates/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Storage &amp; updates</span></div>
<p class="eyebrow">Platform · operations</p>
<h1>Storage you can reason about.</h1>
<p class="doc-lead">The system lives in two read-only A/B slots; apps, personal files and state live on one persistent data volume. Updates replace the inactive slot without touching the data and back up the state databases before any migration.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 31 December 2026</span><span>A/B updates · signed bundles · data growth</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="volumes">Volumes and layout</h2>
${table(['Area', 'Purpose', 'Lifecycle'], [
  ['<strong>System slot A / B</strong>', 'Read-only root filesystem with the OS, rumahl services and per-slot kernel.', 'Replaced by an A/B update; never written while running.'],
  ['<strong>Persistent data volume</strong>', '<code>rumahl-data</code>, mounted at <code>/var</code> with <code>/user</code>, <code>/apps</code> and state under <code>/var/lib/rumahl</code>.', 'Survives updates and both slots; backed up by recovery.'],
  ['<strong>User homes</strong>', '<code>/user/&lt;name&gt;</code> with real Linux ownership and POSIX ACLs; <code>/user/shared</code> is shared by every account.', 'Persistent and included in complete backups.'],
  ['<strong>App data</strong>', '<code>/apps/&lt;appId&gt;</code> private to each installed app plus provider-managed storage.', 'Kept across app updates; removable through uninstall or recovery backups.'],
  ['<strong>State and secrets</strong>', 'SQLite account, platform, preference and file databases plus the secret store and recovery state.', 'Owner-only private state; never mounted into app-visible paths.'],
])}
<p>The system disk is read-only at runtime, which is why <code>/system</code> (including <code>/system/root</code>) cannot change while the OS runs. Personal file content is sealed per row with AES-256-GCM under the OS key provider (TPM-sealed when a usable TPM key is present, otherwise a local owner-only key). App settings and secrets are write-only from the browser and encrypted in storage.</p>

<h2 id="growth">Data partition growth</h2>
<p>The UEFI image ships a 20 GiB <code>rumahl-data</code> partition so apps have room out of the box. It is not fixed to that size:</p>
<ul>
  <li>At boot, <code>rumahl-grow-data.service</code> expands the last partition to the end of a larger disk and grows the ext4 filesystem before <code>/var</code> is mounted. Flashing the image onto a 256 GB disk needs no manual partitioning.</li>
  <li>While the system runs, <code>rumahl-grow-data-online.timer</code> re-checks the disk in the background (throttled to 30-second real checks and skipped during first-run setup) and grows the last partition and mounted ext4 filesystem live when the disk was enlarged.</li>
  <li><code>flash.sh --grow</code> can also grow the partition immediately after writing the image.</li>
  <li>Free space is measured on the real data volume (<code>/var</code>) everywhere in the UI. Before downloading or installing a system update and before installing or updating apps, the OS checks available space, keeps a reserve and rejects the action with a readable <code>storage-full</code> error instead of failing mid-write.</li>
</ul>

<h2 id="budgets">Storage budgets, memory and warnings</h2>
<h3>Personal files and app data</h3>
<p>Personal file size and account storage are unlimited by default and bounded only by free disk space; administrators can set per-account limits in GB or leave them unlimited. App data starts from a 16 GiB baseline budget, but the effective budget grows dynamically with free space so apps with large libraries are possible, including beyond 16 GiB. The storage page shows the effective budget per app and lets administrators set a minimum budget rather than a hard cap that starves apps when disk space is available.</p>
<h3>App memory</h3>
<p>Each container app gets an automatic memory budget equal to the device’s RAM minus a reserve for rumahl OS services and page cache (25 % of RAM, clamped between 512 MiB and 2 GiB). There is no 16 GiB cap on large devices. An administrator can set a smaller custom limit; when the app reaches 75 % of that limit, it grows automatically (doubling and adding headroom, capped at the app budget) without restarting the app and without taking the OS reserve. rumahl OS services are protected from app memory pressure by cgroup priority/OOM ordering and are never throttled or OOM-killed by an app limit.</p>
<h3>Warnings</h3>
${table(['Usage', 'Level', 'Where it appears'], [
  ['Below 90 %', 'Normal', 'No warning.'],
  ['90 % and above', 'Warning', 'Storage settings show the warning on the system volume and on each affected volume; an exclamation marker appears on Settings → System → Storage and on volumes in Hardware; the Activity Manager overview shows a storage banner with free space and a Manage storage action.'],
  ['95 % and above', 'Critical', 'All of the above switch to the critical message, and a single global toast warns once with Manage storage and Later. The global toast is reserved for this critical level and does not return for the same condition after dismissal; installations and updates stop on free-space checks.'],
])}

<h2 id="schema">Schema safety and state snapshots</h2>
<ul>
  <li>Database representations stay outside domain types. Every state database records its schema version in <code>PRAGMA user_version</code>; startup verifies it and refuses to run against a database written by a newer binary.</li>
  <li>A new slot migrates in a transaction. Before an update touches the schema, the updater snapshots the state databases into an owner-only pre-update backup directory.</li>
  <li>Apps cannot choose a host path, DSN or database engine; logical resources are resolved by the platform.</li>
  <li>App installs and updates use a durable operation journal so a crash between providers can be resumed or compensated.</li>
</ul>

<h2 id="system-updates">System updates</h2>
<p>System updates come from releases of <a href="https://github.com/rumahl/rumahl">github.com/rumahl/rumahl</a>. Stable and beta channels are device settings; stable releases are downloaded automatically only when that option is on. An unsigned bundle, an unknown key, a modified manifest or a digest mismatch is rejected before any partition is written.</p>
${code('text', `release check (stable/beta channel)
  → signed bundle rumahl-update-<version>.tar.zst
    contains rumahl-update.json, rumahl-update.sig.json, rootfs.ext4, bzImage
  → Ed25519 signature + payload sizes + SHA-256 digests verified
  → compatibility, minimum installed version and schema range checked
  → free-space check on the data volume
  → snapshot state databases (pre-update backup)
  → write inactive root slot + matching kernel
  → arm GRUB: pending=<inactive>, fallback=<running>, tries=3
  → explicit Restart rumahl OS (never automatic)
  → new slot boots, platform starts, slot is confirmed
  → failure before confirmation: automatic fallback restores previous slot + database backup`, 'system update contract')}
<ul>
  <li><strong>Version choice:</strong> the update center offers the newest patch on the current minor line, the newest release on the current major line and the newest overall release (patch, minor or major). A major jump is never merged with current-version patches; the administrator chooses. The recommended default prefers patching the current major line when one is available.</li>
  <li><strong>Administrator only:</strong> installing a system update and rolling back require an administrator account. Downloading can be prepared beforehand; the downloaded bundle can be deleted again before install, and the disk is checked before download.</li>
  <li><strong>Release notes:</strong> the update detail shows “What’s new” taken from the GitHub release body (annotated tag message, <code>RELEASE_NOTES.md</code> or commit message fallback), not a separately invented description.</li>
  <li><strong>No automatic reboot:</strong> after the inactive slot is armed the update page shows “Restart required to finish the update” with an explicit <strong>Restart rumahl OS</strong> button. The frontend shows the restart handover, polls until the device is healthy again and returns to the shell. Setup likewise never reboots on its own.</li>
  <li><strong>The web shell ships with the OS:</strong> there is no separate frontend update. The shell bundle and offline service worker live in the OS slot and change only when a system update installs a new slot. After the restart, browsers load the matching shell from the new slot.</li>
  <li><strong>Legacy service-worker recovery:</strong> unauthenticated requests to <code>/</code> or any shell deep link return the sign-in page directly with HTTP 200 (no <code>303</code> redirect that an old worker could mishandle). The first visit without the <code>rumahl_bootstrap=2</code> cookie receives one-time <code>Clear-Site-Data: &quot;storage&quot;</code> so stale Cache Storage and old local caches are dropped, and <code>os-client.js</code> calls <code>registration.update()</code>. An old pre-update cached shell therefore cannot trap the browser after an OS upgrade.</li>
  <li><strong>Sequential updates:</strong> with <em>Install updates one after another</em> enabled, the updater persists the selected target and walks every intermediate release up to it one reboot at a time, passing each schema migration and boot confirmation automatically. Changing channel, disabling the feature, a manual rollback or a failed apply clears the chain.</li>
  <li><strong>Rollback:</strong> after a successful update, an administrator can explicitly roll back to the previous slot; the pre-update database backup is restored before the previous platform binary opens the databases. Rollback is armed for the next boot and, like an update, waits for an explicit restart.</li>
  <li><strong>Development builds:</strong> a normal dev/debug build does not contact the release repository and reports system updates as disabled. An image explicitly built with <code>--update-server http://&lt;private-ip&gt;:3400</code> accepts only that baked private origin and still verifies every bundle signature against the baked update trust store.</li>
  <li><strong>Release workflow:</strong> a <code>v*</code> tag builds the UEFI image, signed update bundle, <code>SHA256SUMS</code> and GitHub Release automatically using the repository signing secret. <code>build.sh --update-key</code> produces the same signed bundle locally.</li>
</ul>
${callout('warning', 'Hardware acceptance is still pending', 'The A/B slot switch, boot counter, automatic fallback, database restore and manual rollback are covered by tests and the release workflow. Physical hardware acceptance and power-loss fault injection should be recorded before relying on OTA in production; Secure Boot enforcement and TPM-bound update policy are separate open work.')}

<h2 id="app-updates">App updates and backups</h2>
<p>App updates are separate from OS updates. An app update uses the OS-owned install journal, keeps app data, takes provider snapshots where needed, migrates, starts the updated runtime, runs a health check and commits or rolls back runtime and data together. The platform never advertises a new version before the updated runtime passes its health check, and the Store certificate for a source must be trusted before its update can install. Automatic app updates are a setting in Settings → Updates.</p>
<p>Recovery provides complete state backups (accounts, personal files, apps, containers and state), restore with an additional safety backup, and scheduled automatic backups. Restore requires a compatible backup for the same device, configuration and system build, reboots into safe mode and invalidates all login sessions. See <a href="/docs/os-recovery/#backups">Recovery → backups</a>.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/os-recovery/">Recovery environment</a> — backups, repair and safe mode.</li>
  <li><a href="/docs/device-setup/">Device setup</a> — flashing, first boot and networking.</li>
  <li><a href="/docs/os-settings/#updates">Settings → Updates</a> — the user-facing update centre.</li>
  <li><a href="/docs/app-lifecycle/">App lifecycle and data</a> — the app operation journal.</li>
</ul>
</div>`,
};
