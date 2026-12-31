import {callout, table} from './ui.mjs';

export const osSettings = {
  title: 'Settings reference — rumahl.dev',
  description: 'Every rumahl OS Settings page: account, personalization, dock, accessibility, mobile, apps, store sources, updates, OS mode, hardware, network, storage, system, client, administration and policies.',
  slug: 'os-settings',
  active: 'os-settings',
  canonical: '/docs/os-settings/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/os/">rumahl OS</a><span>/</span><span>Settings</span></div>
<p class="eyebrow">rumahl OS · Settings</p>
<h1>Every preference in one place.</h1>
<p class="doc-lead">Settings is a native window with its own resizable navigation and search. It groups personal preferences, app management, system resources, updates and administration so the same pages work on a desktop and a phone.</p>
<div class="doc-meta"><span>15 min read</span><span>Updated 31 December 2026</span><span>Personal · Apps · System · Administration</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="overview">Overview and search</h2>
<p>Open Settings from the launcher, the dock or the command palette. The start page lists every available group with a title and short description; the navigation can be resized by dragging its handle (double-click resets it), and the search field filters pages and rows by name or description. On mobile, the navigation becomes a sheet and each group opens as a list of rows. Administrators additionally see the <strong>Administration</strong> group.</p>
<p>The System area also links to <strong>About</strong>, <strong>Activity Manager</strong>, <strong>Activitys</strong> and <strong>Licenses</strong>, so logs and diagnostics are never more than one step away. The same storage warning marker appears next to Settings → System → Storage when a volume crosses the warning threshold.</p>

<h2 id="account">Account</h2>
<p>Shows your display name, language, role and the current session, with shortcuts to manage sessions and sign out.</p>
<ul>
  <li><strong>Sessions:</strong> each signed-in browser session lists device, browser, last IP address, MAC address (when known), creation/expiry and <strong>Last seen</strong>, which updates while the session is active. Active and revoked sessions are listed; you can end single sessions or all other sessions. Ending a session signs that browser out immediately.</li>
  <li><strong>Sign out:</strong> ends this browser session and clears the local lock state for the next sign-in.</li>
  <li><strong>Lock:</strong> the quick-settings lock hides the desktop and survives reloads and new tabs; unlocking asks for your account password again and records the attempt in the activity log.</li>
</ul>

<h2 id="personalization">Personalization</h2>
<p>The Personalization page collects appearance, layout and workspace preferences. Changes can be scoped to your account or to the device, with explicit precedence between user, device and inherited defaults.</p>
${table(['Section', 'Options'], [
  ['<strong>Shell mode</strong>', 'Desktop, Launcher or Mobile (phones default to Mobile). The mode changes the presentation, not the platform.'],
  ['<strong>Theme</strong>', 'Gallery of built-in, installed and Store themes with preview; apply, export, remove and install a theme package (JSON or ZIP with <code>theme.json</code>). Themes may include code: sandboxed code is the default, while full system access is a separate explicit choice with a warning and can be disabled by device policy.'],
  ['<strong>Colour mode</strong>', 'Automatic, light or dark, depending on what the active theme supports.'],
  ['<strong>Wallpaper</strong>', 'Bundled wallpapers, solid colours and your own pictures or videos chosen from Files (JPEG, PNG, WebP, MP4, WebM or MOV; videos under 250 MB). Custom wallpaper media is collected in a reusable manager with previews, assignment and reset; background blur, saturation and brightness can be tuned.'],
  ['<strong>Typography</strong>', 'Font presets, text size presets, a custom size from 75 % to 200 % and adaptive sizing that fits 100 % to the current display.'],
  ['<strong>Surface effects</strong>', 'Transparency and glass materials, wallpaper tinting, animated backgrounds and test image/video. Glass variant: <strong>Liquid Glass</strong> (Glass-Cards shader, marked as extremely GPU-intensive) or <strong>Old Glass</strong> (previous glass engine; clocks and widgets keep the same look, with <strong>Old Glass Color</strong> for the earlier widget tint). Technique (automatic, SVG refraction, WebGL, CSS blur), blur/clarity, quality slider between performance and quality with automatic mode, video glass quality, refraction, colour fringes, saturation, border and glass colour.'],
  ['<strong>Performance</strong>', 'Performance mode, animation switch, and a warning banner when glass effects were reduced automatically for performance, with an Undo action.'],
  ['<strong>Surface overrides and material tune</strong>', 'Optional fine-tuning for panel, text and material values; automatic values are the default.'],
  ['<strong>Workspace and windows</strong>', 'Fullscreen chrome behavior (hide top bar, hide dock, keep dock clearance) and app folders; preferences are saved per account or device.'],
])}
${callout('note', 'Accessibility still wins', 'Accessibility settings such as reduced motion, reduced transparency and text size override theme and performance choices. A theme cannot force motion or transparency against those preferences.')}

<h2 id="dock">Dock and Start Menu</h2>
<p>Customize the dock by dragging apps from Settings into the real dock, reordering them directly or with the keyboard (arrow keys to reorder, Delete to remove), and dragging dock icons back into Settings to unpin them. Settings stays pinned so you can always return to the layout. Reset restores the default arrangement. Open apps can be shown as a separate group, alongside pinned apps or hidden while editing; the preview updates live.</p>
<p>The Start menu section controls how recent apps and folders appear in the menu, with a reset for the defaults.</p>

<h2 id="accessibility">Accessibility</h2>
<ul>
  <li><strong>Text size:</strong> a slider with a live preview and an Apply button; the chosen size affects the whole shell.</li>
  <li><strong>Reading and display:</strong> stronger secondary text, reduced transparency and still backgrounds.</li>
  <li><strong>Keyboard and links:</strong> stronger focus outline, underlined links and reduced motion.</li>
  <li><strong>System motion:</strong> if your operating system requests reduced motion, the page notes it and the shell honours it.</li>
  <li><strong>Scope:</strong> text contrast, focus outlines and link underlines are saved in this browser; the rest follows the device preferences.</li>
</ul>
<p>The same options appear in the setup wizard and are saved to the device preferences file, so a choice made during setup is available immediately after first sign-in.</p>

<h2 id="mobile">Mobile</h2>
<p>Visible when the shell is in Mobile mode. It explains the phone shell and offers the short tour again, the app-switcher overview, the SVG glass navigation-bar switch and the experimental desktop mode: enabling it keeps the Mobile shell in portrait and opens the desktop after rotating the phone to landscape.</p>

<h2 id="apps">Apps and Store sources</h2>
<p><strong>Settings → Apps</strong> lists installed apps, runtime sub-apps and system apps with enable/disable switches, status (running, disabled, background), and links into each app’s management page. App status dots in the launcher can be toggled here.</p>
<p><strong>Settings → Store sources</strong> manages the catalogs the Store reads. The official rumahl Store is available as a source, and you can add, enable, disable or remove custom sources. A source’s trust is checked before packages from it are installed; source failures and unavailable stores appear in the Store instead of hiding apps silently. App installation, automatic app updates and removal can be restricted by administrator policy.</p>

<h2 id="updates">Updates</h2>
<p>The Updates page checks the rumahl OS system image, apps and themes. There is no separate web frontend update: the shell and the offline service worker ship inside each OS slot and change only when a system update is installed. “Check for updates” runs the available checks and shows the last checked time and separate results.</p>
${table(['Area', 'What you can do'], [
  ['<strong>rumahl OS</strong>', 'Choose stable or beta releases, enable automatic download of stable updates and enable sequential installation of intermediate versions. Check the system, choose among offered versions (patch, minor or major) and read “What’s new” from the release description. Download shows received bytes and progress; download can be deleted before install. Installing and rolling back require an administrator.'],
  ['<strong>Web shell</strong>', 'Ships with the OS image and updates only with a system update. After an OS update, reload to use the new shell. Opening the shell or a deep link without a session returns the sign-in page directly; the first visit without the bootstrap marker sends a one-time <code>Clear-Site-Data: &quot;storage&quot;</code> header and re-registers the worker, so a legacy service worker cannot keep an old dead shell on screen.'],
  ['<strong>Restart to finish</strong>', 'After an update is written to the inactive slot, the page shows a clear restart-required state with an explicit <strong>Restart rumahl OS</strong> button. The frontend waits and reconnects when the device is back; it never reboots automatically.'],
  ['<strong>Rollback</strong>', 'When a previous slot and a pre-update state backup exist, an administrator can roll back to the previous version and its data state.'],
  ['<strong>Apps</strong>', 'Installed apps and system components with installed version, available update and individual Update actions. Automatic app updates can be enabled. A missing store certificate or unreachable source is reported per app.'],
  ['<strong>Themes</strong>', 'Installed theme packages with their available updates, managed from here or the theme manager.'],
])}
<p>System updates are verified signed A/B bundles: the signature is checked before writing, the running slot is never modified, a schema check and database backup run before the update, and GRUB boots the new slot with retry protection and automatic fallback. The full release workflow and recovery behaviour are covered in <a href="/docs/storage-updates/">Storage &amp; updates</a>.</p>

<h2 id="os-mode">OS mode</h2>
<p>OS mode controls how much of the system is exposed to this account. Raising the mode above Guided requires the account password; lowering it does not.</p>
${table(['Mode', 'Exposure'], [
  ['<strong>Guided</strong>', 'Everything is handled for you — the safe default for everyday use. Terminal and advanced system views are hidden.'],
  ['<strong>Advanced</strong>', 'Most of the system without developer tools; system and app data views become available in Files.'],
  ['<strong>Developer</strong>', 'Full access plus Terminal, SSH and web console where enabled. Additional options appear here: keep Terminal in other modes for this browser, and friendly folder names in Files (Desktop, Documents, Download, Shared instead of raw folder names).'],
])}
<p>The mode is stored per account in this browser by default; a device override can apply a mode to every profile on the device, and administrators can both switch off advanced mode and restrict device overrides by policy.</p>

<h2 id="hardware">Hardware</h2>
<p>Shows attached devices (disks and partitions with filesystem and mount state), processor model, memory and ZRAM swap, live CPU load, temperature, and per-disk/volume storage cards. Storage warning markers and per-volume warning text appear directly on the affected device or partition, matching the warning level in Storage settings.</p>

<h2 id="network">Network</h2>
<p>A status card shows connected/disconnected state, the active adapter and its IP address. Below it are:</p>
<ul>
  <li><strong>Connectivity test:</strong> checks gateway reachability, DNS server, name resolution and internet reachability separately.</li>
  <li><strong>Web access:</strong> a switch for <strong>Redirect HTTP to HTTPS</strong>. It is off by default; when off, port 80 and port 443 serve rumahl OS and app hosts in parallel with no forced redirect or HSTS. Turning it on forwards HTTP requests (including app HTTP addresses) to HTTPS.</li>
  <li><strong>Wired connection:</strong> automatic (DHCP) or manual/static IPv4 with address, subnet prefix, gateway and DNS servers. Validation errors are shown inline; applying briefly interrupts the connection and is an administrator action.</li>
  <li><strong>Wi-Fi networks:</strong> saved networks with security type and hidden flag, join a WPA2/WPA3 or open network (including hidden SSIDs), and forget saved networks with confirmation. If no Wi-Fi adapter is detected, saved networks are kept for when one appears.</li>
  <li><strong>Connection details and adapters:</strong> hostname, gateway, DNS servers and search domains; each interface shows addresses, MAC/hardware address, MTU, link speed, received and sent traffic.</li>
  <li><strong>Access addresses:</strong> the addresses other devices can use to open rumahl OS; each address has its own sign-in.</li>
</ul>

<h2 id="storage">Storage</h2>
<p>Storage is the detailed view of the data volume and all attached disks. The page shows:</p>
<ul>
  <li><strong>Drives and volumes:</strong> system volume, drives, partitions and other volumes with usage bars, used/available/capacity and warning markers at 90 % and 95 %.</li>
  <li><strong>Personal files:</strong> space used by your documents in Files, your storage limit (unlimited by default, bounded by free disk) and an <strong>Open Files</strong> button.</li>
  <li><strong>Storage breakdown:</strong> Apps, Personal files, and System and other, each with its own usage.</li>
  <li><strong>App data:</strong> a searchable list of installed apps with used space, effective app-data budget and a link to manage the app. Budgets grow automatically with free disk space.</li>
  <li><strong>Storage limits (administrators):</strong> set a personal files limit in GB or leave it unlimited, and set a minimum app-data budget in MiB; the effective budget still grows with free space.</li>
</ul>
<p>The data partition is created at 20 GiB and grows automatically at boot and online when the underlying disk is larger. Free space is checked before installs and updates, and the page warns once via the global toast only at the critical threshold.</p>

<h2 id="system">System, client and about</h2>
${table(['Page', 'Contents'], [
  ['<strong>System</strong>', 'Operating system version, build, revision, host name, kernel, language, CPU cores, uptime, memory, sensors, status, protection, installed apps and last activity, with links into hardware, network, storage, client, releases, About, Activity Manager, Activitys and Licenses.'],
  ['<strong>Client</strong>', 'What this display device is using: browser and display mode, standalone/PWA state, offline kit version and cached resources, service-worker registration state and app installation/update checks.'],
  ['<strong>About</strong>', 'Version, session summary, licence (Apache 2.0), copyright, website and source links, and third-party component notices.'],
  ['<strong>Licenses</strong>', 'License notices and the open-source components rumahl OS builds on.'],
  ['<strong>Software releases</strong>', 'Stable or beta channel, automatic download and sequential update installation; reachable from System and Updates.'],
])}

<h2 id="admin">Administration</h2>
<p>Only administrators and the owner see the Administration group:</p>
${table(['Page', 'What it manages'], [
  ['<strong>Users</strong>', 'Create accounts (full name, username, temporary password, role), change display name and username, enable or disable access, reset passwords (which signs out existing sessions), review sessions, and remove accounts while keeping personal files. Roles are Standard, Manager, Administrator and Owner. At least one administrator must remain.'],
  ['<strong>Policies</strong>', 'Rules for the device, a group or a single account, with user values winning over group and group over device. Categories include passwords and lockout (minimum length, character classes, failed attempts, lockout duration), session lifetime, login (always hide usernames on the sign-in page, otherwise usernames are shown only from private network addresses), operating system (advanced mode, full-access themes), home directories, personal files (quota, largest file), apps (install/uninstall allowed, durable grants, app-data budget, trusted publishers, native apps and publisher list), and cross-user read for administrators. Each rule has a clear help text, an inherited default, and can be cleared back to the default.'],
  ['<strong>Groups</strong>', 'Create groups, add or remove members, and use a group as the subject of shared policy rules.'],
  ['<strong>Audit log</strong>', 'Recent security, application and administration events across accounts, newest first.'],
])}
<p>Account changes update the Linux console login database on the data volume, so user names, enabled/disabled state and passwords stay in sync between the web OS, Terminal and <code>tty1</code>.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/device-setup/">Device setup &amp; network</a> — first boot, console and the setup wizard.</li>
  <li><a href="/docs/storage-updates/">Storage &amp; updates</a> — volumes, A/B updates and rollback.</li>
  <li><a href="/docs/os-recovery/">Recovery environment</a> — live and boot recovery tools.</li>
  <li><a href="/docs/identity/">Identity &amp; OIDC</a> — accounts, roles and sessions in depth.</li>
</ul>
</div>`,
};
