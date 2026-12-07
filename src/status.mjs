import {callout, table} from './ui.mjs';

export const status = {
  title: 'Project status — rumahl.dev',
  description: 'rumahl OS is bootable. What works today, what still needs hardware evidence and what is missing for a public release.',
  slug: 'status',
  active: 'status',
  canonical: '/docs/status/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Project status</span></div>
<p class="eyebrow">Platform · status</p>
<h1>rumahl OS is bootable. It is not release-ready yet.</h1>
<p class="doc-lead">The current image reaches the web setup and the shell. This page separates what is implemented and verified from what still needs hardware evidence, and from what is intentionally left for later.</p>
<div class="doc-meta"><span>6 min read</span><span>Updated 7 December 2026</span><span>Status, not a promise</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Bootable is not the same as safe to ship', 'The image starts. Full install, update, rollback, recovery and hardware acceptance are still open, and the data disk is not encrypted yet.')}

<h2 id="works">Works today</h2>
${table(['Area', 'Implemented'], [
  ['System', 'Buildroot image, A/B slots, per-slot kernels, GRUB switch, automatic rollback; browser installer and flash.sh media writer; default-deny nftables firewall with scoped container egress; Settings storage page for system, account, app and container-image usage.'],
  ['Setup', 'Web setup for accounts, DHCP/static networking, Wi-Fi and NTP; lock, power and recovery.'],
  ['Platform', 'Local accounts and OIDC, sessions, roles/policies, audit log; web, container and policy-gated native runtimes; per-app data, quotas, encrypted personal files and SQLite backups.'],
  ['Bridge', 'Notifications, window controls, theme, settings, brokered network (public/private/local), weather warnings, files, capabilities, pets, clipboard, app list and own storage usage. Every method is capability-gated.'],
  ['Store', 'Signed catalog and root-signed trust metadata, key rotation without an OS image, unsigned packages only with explicit consent, GitHub developer verification and a bot-maintained catalog; container services, standalone service providers and release dates are in the catalog.'],
])}

<h2 id="pending">Not verified on hardware</h2>
<ul>
  <li>Full install and flash on a physical UEFI device.</li>
  <li>A/B update, rollback, power loss and a failed boot.</li>
  <li>Firewall and scoped container egress on a real network.</li>
  <li>Secure Boot signing and a boot with signature enforcement.</li>
  <li>Backup and restore, including data retention after a reflash.</li>
</ul>

<h2 id="missing">Still missing for a public release</h2>
${table(['Priority', 'Item'], [
  ['P0', 'Signed system-update bundle: the release produces an unsigned bundle; a maintainer must sign it offline before publishing.'],
  ['P0', 'Data-disk encryption, or an explicit v1 decision with a documented physical-security requirement.'],
  ['P0', 'Focused security review of the privileged paths (network broker, recovery, lock reauthentication, signing and key rotation).'],
  ['P0', 'Per-app update E2E: signed newer version, store update, rollback on failure.'],
  ['P0', 'Legal and content: Impressum/Datenschutz review, store terms/submission/removal policy, app license and icon attribution, REUSE compliance.'],
  ['P0', 'User and admin guides, release notes, support and security contact.'],
  ['P1', 'Automatic data-partition growth, language and timezone selection.'],
  ['P1', 'Catalog rollback/restore, download and image-pull rate limits, accessibility and low-end hardware pass.'],
  ['P2', 'Independent theme security certification and revocation, store channels, app bundles, publishing CLI, automatic migration between private and shared services.'],
  ['P2', 'Model C verified independent publishers and a publisher registry.'],
  ['P2', 'Multi-architecture images, encrypted disk with TPM unlock, opt-in diagnostics, remote management.'],
])}

<h2 id="not-planned">Intentionally not planned</h2>
<p><code>com.rumahl.os.background</code> and event-subscription permissions are not part of the model. Existing always-on apps and manifest event subscriptions would need a migration; the current lifecycle and event contract stays as it is.</p>

<h2 id="evidence">Where the detail lives</h2>
<p>The repository keeps the authoritative checklist and the hardware test procedure:</p>
<ul>
  <li><a href="https://github.com/rumahl/rumahl/blob/main/docs/release-checklist.md">Release checklist</a></li>
  <li><a href="https://github.com/rumahl/rumahl/blob/main/docs/architecture/real-hardware-acceptance.md">Real-hardware acceptance</a></li>
  <li><a href="https://github.com/rumahl/rumahl">Source repository</a></li>
</ul>
${callout('note', 'Status pages age', 'Treat this page as a snapshot. The release checklist is the source of truth when the two disagree.')}
</div>`,
};
