import {rulesSection} from './rules.mjs';
import {callout, icon, pixelIcon, pixelScene} from './ui.mjs';

function card(href, iconName, label, title, body, action) {
  return `<a class="rwds-card content-card docs-start-card" href="${href}">
    <span class="docs-card-icon">${pixelIcon(iconName, 28)}</span>
    <span class="content-area-label">${label}</span>
    <h3>${title}</h3>
    <p>${body}</p>
    <b>${action} ${icon('arrow-right')}</b>
  </a>`;
}

const osRules = {
  scene: 'workbench',
  title: 'Rules for using rumahl OS.',
  lead: 'rumahl OS is a shared local system. Treat accounts, user files, app data and recovery access as real system boundaries rather than browser conveniences.',
  dos: [
    {icon: 'lock', text: 'Use a separate account per person and keep the recovery password somewhere safe and offline.'},
    {icon: 'shield', text: 'Review app permissions, background services and network ports before starting an app you do not know.'},
    {icon: 'update', text: 'Install updates from the update center, read the release notes and restart when the new system slot is ready.'},
    {icon: 'file', text: 'Keep personal work in your home folders and use Shared when another account on the device needs access.'},
    {icon: 'server', text: 'Use Settings → Storage and Activity Manager to watch memory and free disk space before installing large apps.'},
    {icon: 'terminal', text: 'Use the live recovery environment for repairs while rumahl OS is running; use the boot recovery entry for full root access.'},
  ],
  donts: [
    {icon: 'warning', text: 'Share the owner or administrator account just to give someone access to one app.'},
    {icon: 'key', text: 'Store the recovery password in a browser profile or inside an app.'},
    {icon: 'cloudOff', text: 'Expect apps or personal files to be available offline unless the browser already installed the offline kit.'},
    {icon: 'lock', text: 'Leave the device on a shared admin session or disable the lock screen before handing it over.'},
    {icon: 'update', text: 'Cut power while an update is writing the inactive slot or a backup is running.'},
    {icon: 'warning', text: 'Assume the live recovery tools or the boot recovery console are interchangeable: their access level is deliberately different.'},
  ],
};

export const os = {
  title: 'rumahl OS — rumahl.dev',
  description: 'User guide to rumahl OS: desktop, windows, Files, Text Editor, Terminal, Store, Activity Manager, Settings, recovery environment, setup and system updates.',
  slug: 'os',
  active: 'os',
  canonical: '/docs/os/',
  bodyClass: 'docs',
  layout: 'section',
  content: `<section class="section-hero">
  <div class="section-hero-copy">
    <span class="content-eyebrow">${icon('package')} rumahl OS</span>
    <h1>The desktop, apps and system <span class="gradient-text">in one place.</span></h1>
    <p class="lead">rumahl OS boots into a browser-based desktop with your local accounts, files, apps, settings and recovery tools. This guide maps every built-in page and function: from the launcher and windows to the Text Editor, Terminal, Store, Activity Manager, Settings, updates and the two recovery environments.</p>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="/docs/device-setup/">Set up a device ${icon('arrow-right')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/os-desktop/">Explore the desktop</a>
    </div>
    <div class="page-tags">
      <span class="rwds-tag" data-tone="accent">rumahl OS 1.0.32 · in development</span>
      <span class="rwds-tag">Local accounts</span>
      <span class="rwds-tag">A/B updates</span>
      <span class="rwds-tag">Live &amp; boot recovery</span>
      <span class="rwds-tag">Desktop, launcher, mobile</span>
    </div>
  </div>
  <div class="entry-art">${pixelScene('workbench', 576)}</div>
</section>

<section class="docs-section-body">
  ${callout('note', 'What this area covers', 'These pages describe the operating system people use every day. Developer contracts for building and publishing apps, stores and themes live in the <a href="/docs/apps/">Apps</a>, <a href="/docs/stores/">Stores</a> and <a href="/docs/themes/">Themes</a> areas.')}
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Start here</span>
      <h2>A short tour of the OS.</h2>
      <p>The shell has a desktop and a launcher presentation. Built-in apps run in the same window system, and Settings ties accounts, appearance, apps, storage, updates and administration together under one address.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/os-desktop/', 'settings', 'Shell', 'Desktop, launcher &amp; windows', 'Windows, dock, widgets, notifications, search, lock screen, keyboard shortcuts, mobile layout and offline PWA support.', 'Open the desktop guide')}
    ${card('/docs/os-files/', 'file', 'Files', 'Files &amp; file picker', 'Personal folders, uploads, search, views, move and delete, Open With, properties and the OS file selector.', 'Open Files')}
    ${card('/docs/os-editor/', 'font', 'Editor', 'Text Editor', 'Plain text and Markdown, live preview, formatting ribbon, tabs, save-as and editing history.', 'Open the Text Editor guide')}
    ${card('/docs/os-terminal/', 'terminal', 'Shell', 'Terminal', 'The signed-in Linux account shell, tabs, copy and paste, keyboard controls, rsh, rumahl and rml commands.', 'Open Terminal')}
    ${card('/docs/os-store/', 'store', 'Apps', 'Store &amp; installed apps', 'Discover, install, update and remove apps; app details, variables, ports, shared services, memory and background behaviour.', 'Open Store &amp; apps')}
    ${card('/docs/os-activity/', 'browser', 'Activity', 'Activity Manager &amp; logs', 'Running programs and services, resources, Activitys, failures, app logs and storage or memory warnings.', 'Open Activity Manager')}
    ${card('/docs/os-settings/', 'settings', 'Settings', 'All settings pages', 'Account, display, accessibility, app and store settings, updates, OS mode, system, network, storage and administration.', 'Open Settings reference')}
    ${card('/docs/os-recovery/', 'shield', 'Recovery', 'Recovery environment', 'Live recovery while rumahl OS runs, the boot recovery entry with full root access, backups, repair and reset tools.', 'Open Recovery')}
  </div>
</section>

<section class="docs-section-body" id="desktop">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">The system at a glance</span>
      <h2>One OS, one set of rules.</h2>
      <p>Everything in rumahl OS runs under the same local account and permission model. Apps are isolated, personal files live in real home folders and system changes go through the privileged host layer.</p>
    </div>
    <a class="rwds-link" href="/docs/shell-ui/">Developer shell contracts ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/device-setup/', 'update', 'Setup', 'Setup, network &amp; first boot', 'The five-step setup wizard, language and region, accessibility, DHCP/static/Wi-Fi, Linux console login and persistent IP.', 'Open setup')}
    ${card('/docs/storage-updates/', 'package', 'System', 'Storage, updates &amp; boot menu', 'A/B slots, signed bundles, sequential updates, 20 GiB auto-growing data partition and rollback.', 'Read storage &amp; updates')}
    ${card('/docs/app-lifecycle/', 'server', 'Apps', 'App lifecycle &amp; shared services', 'Always-on or on-demand apps, environment variables, service ports, PostgreSQL and Valkey sharing.', 'Read the app lifecycle')}
    ${card('/docs/status/', 'info', 'Project', 'Current project status', 'What is implemented, what is verified and what is still missing before a public release.', 'Check status')}
  </div>
</section>

<section class="docs-section-body" id="built-in">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Built-in experience</span>
      <h2>Pages you can open from the launcher.</h2>
      <p>First-party apps use the same window, theme, notification and permission shell as installed apps. System surfaces such as Settings, updates and the recovery environment stay available even when third-party apps are stopped.</p>
    </div>
  </div>
  <ul class="theme-facts">
    <li><strong>Desktop &amp; launcher</strong><span>Desktop mode with widgets and free placement, launcher pages, app drawer, cards, folders, status dots and mobile mode.</span></li>
    <li><strong>Files, Editor, Terminal</strong><span>Daily workspace apps with the same titlebar, context menus, tabs, keyboard shortcuts and OS file picker.</span></li>
    <li><strong>Store &amp; Activity Manager</strong><span>Install and manage apps, shared services, variables, ports and storage; watch processes, resources, logs and failures.</span></li>
    <li><strong>Settings</strong><span>Personalisation, accessibility, accounts and sessions, network, storage, updates, OS mode, system information and admin policies.</span></li>
    <li><strong>Pets</strong><span>Optional companion overlay and desktop surface with appearance and accessory choices.</span></li>
    <li><strong>Recovery</strong><span>Always-available live recovery and the boot-menu recovery environment with root console and root terminal.</span></li>
  </ul>
</section>

<section class="docs-section-body" id="accounts">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Accounts &amp; Linux</span>
      <h2>The browser and Linux console share accounts.</h2>
      <p>Every rumahl account is also a real Linux account under <code>/user/&lt;name&gt;</code> with <code>/bin/sh</code>. Passwords and home folders stay in sync between the web OS, the Terminal app and the local <code>tty1</code> login.</p>
    </div>
  </div>
  <div class="asset-feature">
    <div class="asset-feature-visual">
      <div class="asset-feature-scene">${pixelScene('setup', 520)}</div>
      <div class="asset-feature-caption"><span>Local account</span><span>Browser · Terminal · tty1</span></div>
    </div>
    <div class="asset-feature-copy">
      <h3>Your account follows you across the device.</h3>
      <p>Setup creates the owner account and an independent recovery password. The same credentials work at the sign-in page, in the native Terminal and at the Linux console login. The console banner shows the current IP address of the device.</p>
      <ul class="asset-feature-list">
        <li><strong>Homes:</strong> <code>/user/&lt;username&gt;</code> with Desktop, Documents, Downloads, Music, Pictures, Shared, Templates and Videos.</li>
        <li><strong>Shared:</strong> <code>/user/shared/</code> is the OS-wide folder visible to every account.</li>
        <li><strong>Admin roles:</strong> owner and administrator accounts manage users, policies, updates and recovery maintenance.</li>
      </ul>
      <a class="rwds-link" href="/docs/device-setup/#linux-login">Read about Linux login ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

${rulesSection(osRules)}

<section class="docs-section-body">
  <div class="callout-next">
    <div>
      <span class="content-eyebrow">Next</span>
      <h2>Set up a device or build an app?</h2>
      <p>Use the setup guide for a flashed rumahl OS image, or switch to Apps if you want to package, host and publish software for the OS.</p>
    </div>
    <a class="rwds-button" data-variant="primary" href="/docs/os-desktop/">Open the desktop guide ${icon('arrow-right')}</a>
  </div>
</section>`,
};
