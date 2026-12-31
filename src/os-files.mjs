import {callout, table} from './ui.mjs';

export const osFiles = {
  title: 'Files and file picker — rumahl.dev',
  description: 'Use the rumahl OS Files app: home folders, views, uploads, search, drag and drop, context menus, Open With, properties and the OS file selector.',
  slug: 'os-files',
  active: 'os-files',
  canonical: '/docs/os-files/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/os/">rumahl OS</a><span>/</span><span>Files</span></div>
<p class="eyebrow">rumahl OS · Files</p>
<h1>Your files, in real home folders.</h1>
<p class="doc-lead">Files is the file browser for the account’s Linux home and, in advanced mode, the protected system and app data areas. It is also the file picker used by the OS and installed apps.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 31 December 2026</span><span>Personal files · file picker</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="locations">Locations</h2>
${table(['Location', 'What it contains'], [
  ['<strong>My files / Home</strong>', '<code>/user/&lt;username&gt;</code> with the real folders Desktop, Documents, Downloads (shown as Download), Music, Pictures, Shared, Templates and Videos.'],
  ['<strong>Desktop</strong>', 'The real <code>/user/&lt;username&gt;/Desktop</code> folder shown on the desktop.'],
  ['<strong>Shared</strong>', '<code>/user/shared/</code>, the OS-wide folder available to every account.'],
  ['<strong>Storage</strong>', 'Mounted personal volumes and the home folder; file and account limits are unlimited by default and bounded by free disk unless an administrator sets a limit.'],
  ['<strong>Apps</strong> (advanced mode)', 'Read-only view of <code>/apps</code> and installed app data directories.'],
  ['<strong>System</strong> (advanced mode)', 'Read-only views of <code>/system</code>, <code>/etc</code> and <code>/usr</code>; the protected <code>/system/root</code> stays hidden.'],
])}
<p>Folders are shown with friendly labels (<code>Desktop</code> as Desktop, <code>Downloads</code> as Download, <code>Shared</code> as Shared; this mapping can be switched off in Developer OS mode) while the address bar always shows the real path. The address editor accepts <code>/</code>, <code>/user/</code>, <code>/user/shared/</code>, <code>/user/&lt;name&gt;/…</code>, <code>/apps</code> and <code>/system</code>.</p>

<h2 id="views">Views, navigation and search</h2>
<ul>
  <li><strong>Grid and list views:</strong> switch from the toolbar; the choice is remembered per browser. Mobile defaults to list view.</li>
  <li><strong>History and path bar:</strong> back, forward, up, clickable breadcrumbs and an editable address field with validation and clear errors for denied, missing or invalid paths.</li>
  <li><strong>Search:</strong> filter the current folder by name from the topbar. Pagination keeps large folders responsive; older entries stay reachable through pages.</li>
  <li><strong>Selection:</strong> click, <code>Ctrl/⌘</code>-click, <code>Shift</code>-click, marquee selection and select-all. Selected items expose bulk actions.</li>
  <li><strong>Drag and drop:</strong> drag files or folders into a folder or onto the desktop to move them; dropping files from the operating system uploads them to a writable folder.</li>
</ul>

<h2 id="actions">Create, edit and manage</h2>
${table(['Action', 'Details'], [
  ['Upload', 'Use the upload button, drag files from the desktop or use the topbar action. Uploads stream to disk without a fixed transport body limit and show progress; the default per-file and account limits are unlimited and bounded by free space, unless an administrator sets a file cap or quota. Files must match the active selection filter when one is used.'],
  ['New folder / new file', 'Create directly in the current writable folder. Inline rename keeps the extension selected when appropriate.'],
  ['Rename, move, delete', 'Context menu, desktop drag or keyboard shortcuts. Deletes ask for confirmation; non-empty folders are not removed silently.'],
  ['Download', 'Download a file from personal storage to the browser.'],
  ['Details', 'Type, location, size, item count, created/opened/modified dates, permissions and app metadata.'],
  ['Permissions', 'Read/write/execute bits are editable for personal files by the owner; system views stay read-only.'],
])}
<p>Keyboard shortcuts include <code>F2</code> rename, <code>Delete</code> delete, <code>Ctrl/⌘+A</code> select all, <code>Ctrl/⌘+X</code>/<code>V</code> cut and paste, <code>F5</code> refresh and <code>Enter</code> open. Escape closes menus and dialogs.</p>

<h2 id="open">Opening files and Open With</h2>
<p>Opening a file uses the OS file opener: the default app for that file type or the app chosen in <strong>Open With</strong>. The picker lists available programs (for example Text Editor, image viewer, media player or PDF viewer) and marks not-installed programs. The chosen app association can be remembered per extension. If no program is registered, Files explains the missing association instead of failing silently.</p>
${callout('note', 'Personal storage is the source of truth', 'Files, the Text Editor and apps read the same account home. Saving a file in the editor makes it immediately visible in Files and in the corresponding folder in the Linux console.')}

<h2 id="picker">The rumahl OS file picker</h2>
<p>When a web app or server app opens a browser file input, the shell intercepts the native picker and opens the rumahl OS file selector instead. This keeps the experience consistent and allows server-side apps such as Immich to select from the user’s rumahl files.</p>
<ul>
  <li><strong>Browse and select:</strong> a file, a folder or either, depending on what the app requested; single or multiple selection and file size/extension limits are enforced.</li>
  <li><strong>Filter dropdown:</strong> choose All files, Images, Images and video, Folders only or a custom filter in the same RUI menu style as the rest of the OS.</li>
  <li><strong>Custom extensions:</strong> edit a comma-separated list of allowed extensions. A leading dot is optional; invalid or empty lists are rejected before applying.</li>
  <li><strong>Upload:</strong> upload a new file from the device into the chosen folder and select it without leaving the picker. Uploaded files appear immediately in Files.</li>
  <li><strong>Errors:</strong> a file that fails the active filter or upload is rejected with the filter name instead of silently accepting the wrong type.</li>
</ul>

<h2 id="storage">Storage and access boundaries</h2>
<ul>
  <li>Personal files are stored under <code>/user/&lt;name&gt;</code> with owner ownership and POSIX ACLs shared with the platform service, so the browser Files app and Linux login see the same files.</li>
  <li>Other accounts cannot read your home. The OS-wide Shared folder is the explicit collaboration location.</li>
  <li>Personal file content is encrypted at rest (TPM-backed where available, with a local key fallback); file operations are logged in Activitys when they change host data.</li>
  <li>App data directories are measured and removed through the privileged host broker; deleting an app’s data is separate from uninstalling the app.</li>
  <li>If the data volume is nearly full, Files reports a storage limit error and Settings/Activity Manager show the storage warning.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/os-editor/">Text Editor</a> — edit text and Markdown files from Files.</li>
  <li><a href="/docs/os-terminal/">Terminal</a> — the same home folder in the Linux shell.</li>
  <li><a href="/docs/os-store/">Store &amp; installed apps</a> — inspect app storage and data.</li>
</ul>
</div>`,
};
