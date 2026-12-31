import {callout, table} from './ui.mjs';

export const osRecovery = {
  title: 'Recovery environment — rumahl.dev',
  description: 'The rumahl Recovery Environment: the always-available Live recovery while rumahl OS runs and the Boot recovery environment with full root access, diagnostics, backups and repair tools.',
  slug: 'os-recovery',
  active: 'os-recovery',
  canonical: '/docs/os-recovery/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/os/">rumahl OS</a><span>/</span><span>Recovery environment</span></div>
<p class="eyebrow">rumahl OS · Recovery</p>
<h1>The rumahl Recovery Environment.</h1>
<p class="doc-lead">The Recovery Environment (RRE) is a separate, independent surface for diagnosing and repairing the device when rumahl OS or an app is not working. It exists in two deliberately different forms: Live recovery while rumahl OS is running, and Boot recovery with full root access from the boot menu.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 31 December 2026</span><span>Live RRE · Boot RRE · backups · repair</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="access">Opening recovery</h2>
<p>Open the Recovery Environment from the command palette with <strong>RRE · rumahl Recovery Environment</strong>, from the <code>Ctrl+Alt+E</code> shortcut, or directly at <code>/recovery</code>. When rumahl OS fails during start, shutdown or a platform outage, the browser is sent there automatically.</p>
<p>Recovery has its own password, chosen during device setup and independent of every rumahl OS account. Keep it somewhere offline: the recovery password is the only key to the Recovery Environment, and it is not the same as your administrator password. Recovery sessions are separate cookies with a lockout after too many wrong attempts, and <strong>Lock recovery session</strong> ends the current session.</p>
<p>Live recovery can also be reached from outside the local network through a forwarded public host while the normal shell keeps rejecting that host. Opened from the shell, the recovery exit dialog asks whether to leave recovery only or sign out of rumahl OS and exit.</p>

<h2 id="live-boot">Live and Boot recovery</h2>
${table(['Area', 'Live rumahl Recovery Environment', 'Boot rumahl Recovery Environment'], [
  ['<strong>When it runs</strong>', 'While rumahl OS is running, available at all times, and automatically served when the platform service or its web frontend fails.', 'Only when the <code>rumahl Recovery Environment</code> entry is chosen in the device boot menu (kernel argument <code>rumahl.recovery=1</code>).'],
  ['<strong>Access level</strong>', 'Limited recovery access with the independent recovery password; enough to diagnose, restart services, read logs, restore backups and start the platform again.', 'Full system access with root; the dedicated recovery boot.'],
  ['<strong>Console</strong>', 'No root console.', 'A root console on <code>tty1</code> in addition to the web interface.'],
  ['<strong>Web terminal</strong>', 'Not available; the Terminal tool stays hidden.', 'A web root terminal in the Terminal tool using xterm, connected to a root shell.'],
  ['<strong>Normal boots</strong>', 'A normal rumahl OS boot never exposes root or a root terminal and cannot grant root access.', 'Only the explicit boot-menu entry sets the recovery kernel argument.'],
])}
${callout('warning', 'The two modes are not interchangeable', 'Live recovery is for repairing a running system; Boot recovery is for a device that cannot reach its normal OS or for operations that genuinely need root. The normal OS never offers the root terminal, and the Live environment refuses root-only work with a clear message.')}

<h2 id="availability">Always reachable</h2>
<p>The Recovery Environment is deliberately independent of the shell and its bundles, so it does not depend on the same service it is meant to repair:</p>
<ul>
  <li><strong>Web availability guard:</strong> a small guard runs in front of nginx. It keeps login, setup, recovery and the core OS APIs reachable. If nginx or the platform proxy fails, the guard opens the listening ports itself and serves the Live Recovery Environment with its authentication, diagnostics, logs and host actions.</li>
  <li><strong>Platform failure:</strong> when the platform service stops or fails its health probe, the guard switches into emergency mode and serves Live recovery. From there an administrator can press <strong>Start platform service</strong>; the guard waits until the platform is back and reloads the normal OS.</li>
  <li><strong>Renderer failure:</strong> if the desktop renderer disappears, browser navigation hands over to Live recovery after a short grace period (about 20 seconds) instead of leaving a blank window.</li>
  <li><strong>Setup is protected:</strong> a health probe treats any gateway response below HTTP 500 as proof that the platform is alive, so a first-run setup is never interrupted or mistaken for a failed service and pushed into emergency recovery.</li>
  <li><strong>Power and restart handover:</strong> shutdown and restart set a lifecycle state before services stop; open browsers move to the recovery/shutdown screen, wait for the device, and return after a healthy boot instead of hanging.</li>
  <li><strong>Mobile and PWA:</strong> the recovery surface is responsive and works as a standalone page without loading the shell; the service worker is optional and never traps phones in a stale offline page.</li>
</ul>

<h2 id="tools">Recovery tools</h2>
<p>Both environments use the same desktop-style RRE interface with a dock of recovery tools. Each tool opens in its own window, can be moved and resized, and refreshes its data from the real host.</p>
${table(['Tool', 'What it shows and does'], [
  ['<strong>Overview</strong>', 'Health summary with a live status chip, findings from system diagnostics, system checks (platform, renderer, activity log, app supervisor, resources), resource readings, storage usage, and <strong>Download diagnostic report</strong> (JSON). Quick actions: start platform service, restart network services, restart in safe mode and open backups.'],
  ['<strong>Apps</strong>', 'System services with state, memory/CPU use and available actions (open desktop, start platform, restart container runtime, restart network services); installed applications with built-in/application/background-service role, runtime state and Start / Stop / Restart; crash history with Restart and Disable for apps that stopped unexpectedly or hung.'],
  ['<strong>Storage</strong>', 'Disks, partitions, usage and filesystem checks with fsck and fsck repair actions. SMART tests only run when host support is present, and starting one is reported as started rather than as disk health confirmation.'],
  ['<strong>Network</strong>', 'Interfaces, addresses, gateway, DNS, connectivity test (short TCP checks, no data sent) and restart network services.'],
  ['<strong>Logs</strong>', 'Recent platform or system log entries, newest first, limited by system permissions.'],
  ['<strong>Boot</strong>', 'Failed services and errors from the current boot — often the reason recovery was needed.'],
  ['<strong>Activity</strong>', 'System events and recorded recovery/maintenance actions with filters for action, result, actor and target.'],
  ['<strong>Backups</strong>', 'Create a complete state backup (accounts, personal data, apps and container state), list saved backups with compatibility state, restore a backup, and configure automatic backups (interval 6/12/24 hours or weekly; retention 1–10).'],
  ['<strong>System</strong>', 'System version, build, kernel, hostname and current recovery mode; safe mode status; automatic crash repair switch; lock recovery session; restart normally or in safe mode; restore newest backup; factory reset; reinstall; power off.'],
  ['<strong>Terminal</strong>', 'Web root terminal, shown only in Boot recovery. Live recovery keeps the tool hidden and closes any terminal when the mode changes.'],
])}
<p>Host maintenance and power actions use the privileged recovery broker with an explicit operator allowlist, so a browsing session alone never grants maintenance rights. On the development server, host maintenance actions are intentionally unavailable and explain that a real rumahl OS image is required.</p>

<h2 id="backups">Backups, restore and safe mode</h2>
<ul>
  <li><strong>Complete state backup:</strong> stops system services and containers briefly for a consistent snapshot, then starts them again; save unsaved work first. Backups are stored locally on the device.</li>
  <li><strong>Restore:</strong> requires a compatible backup for the same device, configuration and system build. The current state is first saved as an extra backup, then replaced, the device reboots in safe mode and all previous login sessions are invalidated. A restore interrupted mid-way keeps the device locked for manual maintenance instead of continuing with half-written data.</li>
  <li><strong>Automatic backups:</strong> schedule complete backups at a chosen interval and retention count; the device is briefly unavailable while a backup runs.</li>
  <li><strong>Restore newest backup:</strong> replaces the current state with the newest compatible backup and reboots in safe mode. The OS image itself is not changed.</li>
  <li><strong>Safe mode:</strong> the next boot disables the app supervisor and container engine, so third-party apps stay stopped while the system stabilises. Safe mode stays active until a normal restart. New app starts are blocked while safe mode is active, and a restored backup reboots into safe mode deliberately.</li>
  <li><strong>Automatic repair:</strong> when enabled, recovery attempts to restart crashed apps using your permissions. Disabled apps are never restarted automatically.</li>
  <li><strong>Factory reset and reinstall:</strong> erase accounts, personal data and apps and reboot; both are irreversible and require explicit confirmation.</li>
</ul>

<h2 id="boot-menu">Boot menu</h2>
<p>GRUB shows three entries, always naming the active slot, the inactive slot and the recovery boot clearly:</p>
${table(['Entry', 'Boots'], [
  ['<strong>rumahl OS</strong>', 'The active confirmed system slot (A or B).'],
  ['<strong>rumahl OS (Backup)</strong>', 'The other slot, kept as the automatic fallback and rollback target.'],
  ['<strong>rumahl Recovery Environment</strong>', 'The active slot with the recovery kernel argument, giving Boot recovery with the root console and root web terminal.'],
])}
<p>During a system update GRUB is armed with the new slot, a fallback slot and three boot attempts. If the new slot does not complete its boot confirmation within those attempts, GRUB automatically boots the confirmed fallback slot again. The full update and slot flow is documented in <a href="/docs/storage-updates/">Storage &amp; updates</a>.</p>

<h2 id="limitations">Limits</h2>
<ul>
  <li>Live recovery cannot run a root terminal or repair everything a root boot can. Root-only operations require restarting into Boot recovery from the device.</li>
  <li>Recovery access depends on the recovery password being configured; if it is missing, the page explains how to configure it from device setup or the host console.</li>
  <li>Backups currently require the same device/configuration/build; they are not portable system images.</li>
  <li>SMART tests and some host tools need hardware support and report when it is missing.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/storage-updates/">Storage &amp; updates</a> — A/B slots, signed bundles and rollback.</li>
  <li><a href="/docs/device-setup/">Device setup</a> — recovery password and first boot.</li>
  <li><a href="/docs/os-settings/">Settings</a> — Activitys, audit log and storage warnings.</li>
  <li><a href="/docs/troubleshooting/">Troubleshooting</a> — common failure causes and checks.</li>
</ul>
</div>`,
};
