import {callout, table} from './ui.mjs';

export const osDesktop = {
  title: 'Desktop, launcher and windows — rumahl.dev',
  description: 'Use the rumahl OS shell: desktop and launcher, windows, dock, widgets, notifications, search, lock screen, power, keyboard shortcuts, mobile layout and offline support.',
  slug: 'os-desktop',
  active: 'os-desktop',
  canonical: '/docs/os-desktop/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/os/">rumahl OS</a><span>/</span><span>Desktop &amp; windows</span></div>
<p class="eyebrow">rumahl OS · desktop</p>
<h1>The desktop, windows and launcher.</h1>
<p class="doc-lead">The rumahl OS shell owns the desktop, app windows, dock, launcher, notifications, lock screen and presentation modes. Apps open inside that shell instead of replacing it.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 31 December 2026</span><span>Shell · workspace</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="modes">Desktop, launcher and mobile</h2>
<p>The same account can use the desktop shell in three layouts. The shell mode is a presentation preference, not a different OS:</p>
${table(['Mode', 'What it shows'], [
  ['<strong>Desktop</strong>', 'A wallpaper with desktop icons, optional widgets, a top bar and a dock or taskbar. Windows float, snap or maximize inside the workspace.'],
  ['<strong>Launcher</strong>', 'A phone/tablet-style home surface with pages, folders, an app drawer and card view. Apps still run in the same window layer.'],
  ['<strong>Mobile</strong>', 'A compact layout with natural touch gestures, touch-sized controls and a bottom navigation island. It adapts the same apps and settings pages to small screens.'],
])}
<p>Change the mode in <strong>Settings → Display</strong>. Widgets, folders, pinned items and free grid cells for desktop/launcher icons are saved in the account workspace and follow the account to other devices; open windows and their positions stay device-specific.</p>

<h2 id="windows">Windows and multitasking</h2>
<ul>
  <li><strong>Move and resize:</strong> drag a window by its titlebar; resize from the rounded corner grips. Double-click the titlebar to maximize or restore.</li>
  <li><strong>Window controls:</strong> minimize, maximize/restore and close. The always-on window menu offers close, resize, snap and management actions without hiding the titlebar.</li>
  <li><strong>Snapping and placement:</strong> snap windows left or right, keep a floating size or maximize to the workspace. Available space respects widgets and the dock clearance setting.</li>
  <li><strong>Titlebar recovery:</strong> floating windows may be moved freely, including partially off-screen, but if the titlebar leaves the visible desktop (for example after a shell refresh, an accidental drag, a rotation or opening a window last used on a larger monitor) rumahl OS automatically centers it in the visible work area. Opening a window from a large desktop on a phone or narrow screen fits and centers it instead of leaving the titlebar unreachable.</li>
  <li><strong>Task switching:</strong> use the dock or taskbar and its window previews to focus open windows; minimizing hides a window without stopping the app.</li>
  <li><strong>Custom titlebars:</strong> first-party apps such as Files, Editor, Terminal, Store and Activity Manager render their quick actions into the shell titlebar. When fullscreen hides the bar, those actions move into the app surface.</li>
  <li><strong>System apps and services:</strong> system components without a window (background apps and shared services) stay visible in Settings → Apps and Activity Manager instead of appearing as dead app tiles.</li>
</ul>
${callout('note', 'Agents and dialogs', 'Dialogs stay above the window that opened them, trap keyboard focus and close with Escape. Right-click context menus work in the desktop, files, editor, terminal and supported apps.')}

<h2 id="desktop">Desktop, dock and launcher</h2>
<ul>
  <li><strong>Desktop shortcuts:</strong> open an app, open a folder or create app folders. Show or hide shortcuts from the desktop menu and reset the arrangement if needed.</li>
  <li><strong>Widgets and workspace layout:</strong> desktop widgets include the clock (Glass digits, contour/analog and more), calendar, weather, system resources, notes and extension widgets. Free-placement grids let widgets and shortcuts share the widget area; widgets can be resized, configured and hidden, and their grid cells sync with the account workspace. Glass widgets work in both Liquid Glass and Old Glass, including the old glass colour.</li>
  <li><strong>Dock:</strong> pinned and running apps, window groups with hover previews, notification badges and status indicators. Pinned apps, open-app grouping and the dock layout are configured in Settings → Personalization → Dock and Start Menu.</li>
  <li><strong>Launcher:</strong> folders, pages, app search, recently used apps, app drawer and cards views. App icons consistently use the app’s real artwork.</li>
  <li><strong>App icons:</strong> first-party apps use their bundled icon everywhere (launcher, dock, activity manager, files, settings and window switcher); installed apps reuse the cached Store artwork.</li>
</ul>

<h2 id="notifications">Notifications and app badges</h2>
<p>Notifications from the OS and apps collect in the notification center and appear as toasts above the desktop. Repeated messages with the same id stack into a deck with a count badge, expire in order and can be dismissed, opened or expanded without losing the burst.</p>
<ul>
  <li><strong>Runtime notifications:</strong> container and streamed apps can send desktop notifications that open or focus the matching app window.</li>
  <li><strong>PWA badges:</strong> installed web app shortcuts and the rumahl OS PWA show unread counts on app icons and the OS badge counter.</li>
  <li><strong>Control center:</strong> quick controls for appearance, lock and power live in the top bar islands. Critical notifications stay once globally instead of repeating on every screen.</li>
  <li><strong>Mobile:</strong> notifications open as a sheet or page and respect touch targets and safe areas.</li>
</ul>

<h2 id="search">Search, command palette and shortcuts</h2>
<p>The shell search and command palette find apps, settings pages and commands from the keyboard. Press <code>⌘K</code>/<code>Ctrl+K</code> or the search button to find apps and pages. Outside a text field, pressing <code>r</code> opens the in-shell command palette with commands such as <strong>Open Settings</strong>, <strong>Switch to desktop</strong>, <strong>Switch to launcher</strong>, <strong>Open Activity Manager</strong>, <strong>Go home</strong> and <strong>RRE · rumahl Recovery Environment</strong>.</p>
${table(['Action', 'Where to find it'], [
  ['Open app/page search', '<code>⌘K</code> or <code>Ctrl+K</code>, or the top-bar search button'],
  ['Open in-shell command palette', '<code>r</code> outside a text field'],
  ['Open recovery tools', '<code>Ctrl+Alt+E</code>, <code>Ctrl+Alt+Del</code>, <code>Ctrl+Shift+Esc</code> or <code>/recovery</code>'],
  ['Show desktop', 'Dock / taskbar action or the desktop menu'],
  ['Escape / close dialogs', '<code>Esc</code> closes menus, dialogs and overlays'],
  ['External restart / shutdown', 'On the device console, <code>Ctrl+Alt+Del</code>, the ACPI power button, <code>reboot</code>/<code>poweroff</code> and <code>systemctl</code> use the same handover and stop apps first'],
  ['Desktop widgets', 'Clock and extension widgets in the desktop widget area; widgets can be resized and hidden'],
])}

<h2 id="session">Sign-in, lock screen and power</h2>
<ul>
  <li><strong>Sign-in:</strong> choose an account, enter its password and continue to the requested deep link. The login page adapts to small screens and download links for the device certificate live on the setup and sign-in pages.</li>
  <li><strong>Lock:</strong> quick settings locks the desktop. The lock survives reloads and new tabs and asks for the password again before unlocking; the attempt is audited.</li>
  <li><strong>Sessions:</strong> Settings → Account → Sessions and the admin session list show device/browser, IP address, MAC address and last-seen time, updated while the session is active. End single or all other sessions there.</li>
  <li><strong>Sign out:</strong> ends the browser session and clears the lock state for the next login.</li>
  <li><strong>Restart / shut down:</strong> administrator action with confirmation. All running apps are stopped cleanly first; open browsers receive a restart or shutdown handover and show progress until the device is ready or off.</li>
  <li><strong>External power requests:</strong> systemd, <code>reboot</code>, <code>shutdown</code>, <code>Ctrl+Alt+Del</code> and the power button use the same handover and app-shutdown hook.</li>
</ul>

<h2 id="appearance">Appearance, accessibility and themes</h2>
<p>Settings → Display controls light/dark mode, theme, wallpaper, typography, window materials, dock placement, fullscreen chrome and desktop widgets. Settings → Accessibility adds larger text, stronger secondary text, a stronger focus outline, underlined links, reduced motion, reduced transparency and still backgrounds.</p>
<ul>
  <li>Reduced motion is honoured by shell animations, login transitions and setup; reduced transparency switches surfaces to solid materials.</li>
  <li>Themes apply RUI tokens across shell and apps; theme packages install from the Store or local packages.</li>
  <li>Accessibility choices made during setup are remembered in the browser and the device preferences file; they can be changed at any time in Settings.</li>
</ul>

<h2 id="pwa">PWA, offline kit and updates</h2>
<p>rumahl OS can be installed as a Progressive Web App with its own window, dock icon, shortcuts and badge counters. The service worker caches only the public offline kit and splash screen; private files, sessions and app content are never cached offline. HTTP connections do not register a service worker, so the offline kit needs a trusted HTTPS certificate. The shell itself still boots over plain HTTP: UUIDs and SHA-256 use portable fallbacks when <code>crypto.randomUUID</code> or <code>crypto.subtle</code> are unavailable outside a secure context.</p>
<p>There is no separate frontend update: the shell and offline service worker are part of the OS image and change with a system update. Opening the shell or a deep link without a session returns the sign-in page directly with HTTP 200; without the <code>rumahl_bootstrap=2</code> cookie the first load sends one-time <code>Clear-Site-Data: &quot;storage&quot;</code> and calls <code>registration.update()</code>, so a legacy cached worker from before an upgrade is replaced instead of keeping a dead shell on screen. New workers activate immediately.</p>
<p>Settings → System → This device shows browser, display mode, standalone state, offline kit version, cached resources, registration status and app installation state. It also offers app installation and the offline worker registration/update check. Failed registration is retryable.</p>
${callout('warning', 'Offline is a recovery page, not an offline desktop', 'When the network drops, the OS shows the offline/recovery handover page and reconnects when the device returns. Sign-in, private files and apps still require the device.')}

<h2 id="boot">Boot screen and handover</h2>
<p>While the platform gateway starts, nginx or the web guard serves the self-contained rumahl OS boot screen. It polls the readiness endpoint and redirects to the shell, setup, login or recovery screen when ready. If the platform service fails, the web guard takes over with the live Recovery Environment; if the desktop renderer disappears, browser navigation hands over to recovery after a short grace period.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/os-files/">Files</a> — personal folders, uploads and the file picker.</li>
  <li><a href="/docs/os-settings/">Settings</a> — every preference page and admin tool.</li>
  <li><a href="/docs/os-recovery/">Recovery environment</a> — live and boot recovery tools.</li>
</ul>
</div>`,
};
