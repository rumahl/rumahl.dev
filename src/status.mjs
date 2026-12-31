import {callout, table} from './ui.mjs';

export const status = {
  title: 'Project status — rumahl.dev',
  description: 'rumahl OS 1.0.65 status: what works today on the development image, what still needs physical hardware acceptance and what is missing for a public release.',
  slug: 'status',
  active: 'status',
  canonical: '/docs/status/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Project status</span></div>
<p class="eyebrow">Platform · status</p>
<h1>rumahl OS 1.0.65 is bootable and usable. <span class="gradient-text">It is not release-ready yet.</span></h1>
<p class="doc-lead">The current development image reaches the five-step web setup, the desktop shell, the Store and Activity Manager, both Recovery Environments and the signed A/B update path. This page separates what is implemented from what still needs physical hardware evidence and from what is intentionally left for later.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 31 December 2026</span><span>Status, not a promise</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Bootable is not the same as safe to ship', 'The image starts, provisions local accounts and supports app installs, recovery and A/B updates in development. Physical hardware acceptance, installer media, full-disk encryption, Secure Boot enforcement and a support promise remain open.')}

<h2 id="works">Works today</h2>
${table(['Area', 'Implemented'], [
  ['<strong>System and boot</strong>', 'Buildroot x86_64 UEFI GPT image with a boot partition, two read-only A/B slots with per-slot kernels and a 20 GiB data partition that grows automatically at boot and online. GRUB boot menu with <code>rumahl OS</code>, <code>rumahl OS (Backup)</code> and <code>rumahl Recovery Environment</code>; three boot attempts with automatic fallback and <code>panic=10</code>. Per-slot read-only system tree, persistent <code>/etc</code> overlay, ZRAM, TUN device for container VPNs, persistent machine ID and DHCP client identity, Linux login on <code>tty1</code> with an address banner.'],
  ['<strong>Setup and accounts</strong>', 'Console setup screen with all current addresses, then a five-step web wizard (language and region, account and device, security, accessibility, review) with a logo splash and a no-JavaScript form fallback. Every account is a real Linux account under <code>/user/&lt;name&gt;</code> with synchronized password and home; the owner account cannot be reassigned; the recovery password is independent and Argon2id-verified. Setup completes without an automatic reboot and offers a separate restart button.'],
  ['<strong>Networking</strong>', 'DHCP with a persistent client identifier and previous IPv4 request, link-local fallback, static IPv4 with validation and Wi-Fi via iwd (including hidden networks) in Settings → Network. HTTP and HTTPS serve shell and apps in parallel on 80 and 443 with no forced redirect or HSTS; optional “Redirect HTTP to HTTPS” is off by default. The shell also boots over plain HTTP using portable UUID and SHA-256 fallbacks when Web Crypto is unavailable in an insecure context; only the optional offline service worker needs trusted HTTPS. Device certificate download at <code>/device-ca.pem</code>, mDNS device name, connectivity tests and access addresses.'],
  ['<strong>Shell and built-in apps</strong>', 'Desktop, Launcher and Mobile presentations with natural touch gestures; movable, resizable, minimizable, maximizable and snappable windows with custom titlebars that recover to the center when the titlebar leaves the visible screen; dock with pinned/grouped open apps; configurable widgets including Glass clock digits and contour faces, with free grid cells and workspace layout synced to the account; Liquid Glass and Old Glass (Old Glass Color) renderers with quality/video glass controls and wallpaper manager; notifications, command palette and keyboard shortcuts; lock screen and admin-confirmed restart/shutdown handover. Files with streamed uploads/downloads and a reusable file picker, Text Editor, Terminal (<code>rumahl</code>, <code>rml</code>, <code>rsh</code>), Store, Activity Manager, Activitys and Settings. Real app icons everywhere; custom shell error screens instead of proxy/iframe error pages; right-click menus in Files, Editor and Terminal.'],
  ['<strong>Apps, Store and services</strong>', 'Web, container, signed system (native <code>com.rumahl</code> only) and upstream/RLR alpha packages; signed Store packages, catalogs, community sources and custom ZIP apps with explicit consent and icon extraction; install/update/remove operations with progress events; app details with Info &amp; Control, Settings and Logs; typed app variables with env/default and masked secrets; custom per-app environment variables; per-container-port host mappings (dynamic OS port 20000–29999 plus optional static host port, custom internal ports, TCP/UDP, 80/443 reserved) with authenticated app host and opt-in unauthenticated access with interface selection; always-on or on-demand lifecycle and background permission for streamed sessions; shared service providers such as <code>service.postgresql</code> and <code>service.valkey</code> with per-app databases and isolated networks; app data cleanup; dynamic storage and memory budgets with automatic growth; shared services and app logs with live/history/activity filters.'],
  ['<strong>Activity and diagnostics</strong>', 'Activity Manager with overview, live usage and per-core history, processes, running programs and background services; protected OS core processes; current actions and latest problems; storage banner at warning/critical levels. Activitys with Events, System journal, Container archive, App logs and App operations; failed and denied actions recorded with HTTP status and concrete cause; file operations logged; terminal escapes stripped and app log formats parsed.'],
  ['<strong>Storage and updates</strong>', '40/95 storage warning thresholds (90 % warning, 95 % critical) with Settings markers, volume warnings, Activity Manager banner and a single critical global toast; free-space checks before installs and updates. Signed A/B system update bundles verified with Ed25519; schema range checks and pre-update database snapshots; automatic fallback and explicit manual rollback; stable/beta channels, sequential update chains, patch/minor/major choice with administrator-only install/rollback, release notes from GitHub releases, explicit restart button and frontend status polling. The web shell and offline service worker ship inside the OS slot and update only with a system update; unauthenticated shell and deep-link requests return the sign-in page with HTTP 200, one-time Clear-Site-Data and a fresh worker registration recover legacy service workers. Complete state backups, restore and automatic backups in Recovery.'],
  ['<strong>Recovery</strong>', 'Live rumahl Recovery Environment available while the OS runs and also reachable on a forwarded public host, with its own password, diagnostics, logs, network and storage tools, app start/stop/restart, crash history, complete backups and maintenance actions; exiting from the shell asks whether to exit only or sign out and exit; the web availability guard takes over port 80/443 and serves Live recovery when nginx or the platform fails, can start the platform service again, protects first-run setup from false fallback and hands renderer failures over after about 20 seconds. Boot rumahl Recovery Environment from the boot menu adds full root access, a root console on <code>tty1</code> and a web root terminal (xterm). Normal boots never expose root. Safe mode and automatic crash repair are available.'],
])}

<h2 id="pending">Not yet verified on physical hardware</h2>
<ul>
  <li>Full first boot and the five-step setup on physical UEFI hardware, including the serial/local console setup screen and self-signed certificate flow.</li>
  <li>A/B system update, boot confirmation, automatic fallback and manual rollback on a real disk and NIC, including power loss during update or restore.</li>
  <li>Persistent DHCP identity, static networking, Wi-Fi join/forget and mDNS on real adapters.</li>
  <li>Automatic 20 GiB data partition growth on a larger physical disk.</li>
  <li>TPM-sealed secret storage on real TPM 2.0 hardware, and booting without a TPM.</li>
  <li>Full hardware acceptance of the desktop, Store, Activity Manager, container runtime, shared services and recovery tools on low-end and mobile clients.</li>
</ul>
<p>The last local validation of the development build covered the Python, setup, platform-web, frontend and Rust checks noted in the repository; it is not a substitute for the hardware checklist.</p>

<h2 id="missing">Still missing for a public release</h2>
${table(['Priority', 'Item'], [
  ['P0', 'Installer media and a guided disk installer. The current path is writing the whole UEFI disk image with <code>flash.sh</code> and booting it.'],
  ['P0', 'Full-disk encryption decision or implementation. Personal file content is encrypted at rest, but the data partition itself is not encrypted as a whole; TPM PCR/measured-boot binding is open.'],
  ['P0', 'Secure Boot signing and kernel-signature enforcement; the current image must boot with Secure Boot off.'],
  ['P0', 'Recorded physical hardware acceptance for imaging, updates, rollback, recovery and power loss; no support promise before that evidence exists.'],
  ['P0', 'Focused security review of the privileged paths (host-config broker, recovery broker, web guard, network changes, update signing keys and TPM handling), plus a published release-key rotation plan.'],
  ['P0', 'Legal and content review: Impressum/Datenschutz, store submission and removal policy, licence and icon attribution, REUSE compliance, release notes and support/security contact.'],
  ['P1', 'Broader board and hardware support beyond the x86-64 UEFI target; additional drivers and firmware testing.'],
  ['P1', 'Accessibility and performance pass on low-end hardware and real phones, and a documented backup portability story beyond restoring on the same device/build.'],
  ['P2', 'Independent theme security certification and revocation policy, store channels and bundles, publishing CLI polish, and further shared-service migrations.'],
  ['P2', 'Optional opt-in diagnostics, remote management and multi-architecture images.'],
])}

<h2 id="not-planned">Intentionally not planned</h2>
<p>Event-subscription permissions and manifest event subscriptions are not part of the v1 model; apps observe state through their runtime or poll documented APIs. <code>com.rumahl.os.background</code> exists as a declared and granted permission for streamed sessions, not as a generic always-on web-app background mode.</p>

<h2 id="evidence">Where the detail lives</h2>
<p>Use the <a href="/docs/os/">rumahl OS guide</a> for the user-facing behaviour, <a href="/docs/storage-updates/">Storage &amp; updates</a> for the A/B and data contract, and the repository checklist for the acceptance procedure:</p>
<ul>
  <li><a href="https://github.com/rumahl/rumahl/blob/main/docs/release-checklist.md">Release checklist</a></li>
  <li><a href="https://github.com/rumahl/rumahl/blob/main/docs/architecture/real-hardware-acceptance.md">Real-hardware acceptance</a></li>
  <li><a href="https://github.com/rumahl/rumahl/blob/main/docs/architecture/storage-and-updates.md">Storage and update contract</a></li>
  <li><a href="https://github.com/rumahl/rumahl">Source repository</a></li>
</ul>
${callout('note', 'Status pages age', 'Treat this page as a snapshot for rumahl OS 1.0.65. The release checklist is the source of truth when the two disagree.')}
</div>`,
};
