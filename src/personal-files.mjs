import {callout, code, table} from './ui.mjs';

export const personalFiles = {
  title: 'Personal files — rumahl.dev',
  description: 'Let a rumahl OS app read or write personal files the user explicitly picks: permissions, grants, bridge methods, base64 limits and container file pickers.',
  slug: 'personal-files',
  active: 'personal-files',
  canonical: '/docs/personal-files/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/guides/">Guides</a><span>/</span><span>Personal files</span></div>
<p class="eyebrow">Apps · guide · files</p>
<h1>Access personal files the user chooses.</h1>
<p class="doc-lead">An app never browses a folder or learns a host path. It asks the shell to open the OS file picker, receives IDs for the exact files the user selected, then reads or writes only those files through the platform.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 31 December 2026</span><span>Web apps · Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Quick answer', 'Declare <code>rumahl.files.read</code> and/or <code>rumahl.files.write</code> with scope <code>user-selected</code>. Call <code>rumahl.call("os.files.request", { access: "read" })</code>, keep the returned file IDs, then call <code>os.files.read</code> with <code>{ key }</code> or <code>os.files.write</code> with <code>{ key, contentBase64 }</code>.')}
${callout('note', 'Typed helpers', 'The bridge client exposes the low-level <code>call(method, params)</code> method for files and warnings today; use the method names below directly.')}

<h2 id="manifest">1. Declare the file permission</h2>
<p>Personal files use the OS-owned <code>rumahl.files.*</code> permissions. They are validated against the OS catalog and only accept <code>user-selected</code> or <code>explicit</code> scope.</p>
${code('json', `{
  "app": {
    "permissions": [
      {
        "id": "rumahl.files.read",
        "scope": "user-selected",
        "required": false,
        "reason": "Open a document the user picks"
      },
      {
        "id": "rumahl.files.write",
        "scope": "user-selected",
        "required": false,
        "reason": "Save changes back to a file the user picked"
      }
    ]
  }
}`, 'package manifest excerpt')}
${table(['Permission', 'Unlocks', 'Consent'], [
  ['<code>rumahl.files.read</code>', '<code>os.files.request</code> for read, <code>os.files.read</code>', 'User picks the exact files; the grant names those IDs'],
  ['<code>rumahl.files.write</code>', '<code>os.files.request</code> for write, <code>os.files.write</code>', 'User picks the exact files; a durable write grant also asks for the account password'],
])}
<p>Declaring read does not unlock write or vice versa. <code>os.files.request</code> is available when either permission is declared; the access value chooses which grant the shell records.</p>
${callout('warning', 'Not the same as local-files runtime permission', '<code>com.rumahl.os.files</code> is a runtime/streamed-app consent surface. Web apps use <code>rumahl.files.read</code> and <code>rumahl.files.write</code> through the bridge.')}

<h2 id="picker">2. Ask the user to pick files</h2>
<p>The picker is the consent surface. The app supplies only <code>access</code>; the user sees the rumahl OS file explorer dialog and chooses the files. The shell creates an explicit grant for those resource IDs and returns only their metadata.</p>
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
if (rumahl.available) await rumahl.ready();

const picked = await rumahl.call<{
  files: Array<{ id: string; name: string; size: number }>;
}>("os.files.request", { access: "read" });

// picked.files: [{ id: "9f1c…32 hex chars…", name: "notes.txt", size: 2048 }]
const fileId = picked.files[0]?.id;`, 'src/pick.ts')}
<ul>
  <li><code>access</code> must be <code>"read"</code> or <code>"write"</code>.</li>
  <li>A declined or cancelled picker rejects with bridge error <code>denied</code>. It does not return an empty grant.</li>
  <li>The two choices in the picker are session validity and durable validity. A durable <code>rumahl.files.write</code> grant requires the account password at picker time.</li>
  <li>Changing the picked set means running the picker again; an app cannot guess or enumerate file IDs.</li>
  <li>Remember the file IDs for the current session if the app needs to read the same choice again. File names and sizes are display metadata; the ID is the resource key.</li>
</ul>

<h2 id="read-write">3. Read and write</h2>
<p>Read returns the file bytes as base64 together with its name and size. Write accepts base64 content and returns the resulting name and size.</p>
${code('ts', `// Read a picked file
const file = await rumahl.call<{ name: string; size: number; contentBase64: string }>(
  "os.files.read",
  { key: fileId }
);
const bytes = Uint8Array.from(atob(file.contentBase64), (char) => char.charCodeAt(0));
const text = new TextDecoder().decode(bytes);

// Write back to the same picked file (requires rumahl.files.write and a write grant)
const encoded = btoa(String.fromCharCode(...new TextEncoder().encode(text)));
const saved = await rumahl.call<{ name: string; size: number }>(
  "os.files.write",
  { key: fileId, contentBase64: encoded }
);`, 'src/files.ts')}
<p>Use <code>TextEncoder</code>/<code>TextDecoder</code> for UTF-8. Base64 is the transport encoding, not a file format. For larger files, chunk the app's own data model before calling the bridge; the bridge call itself is bounded.</p>
${table(['Rule', 'Value'], [
  ['File key format', '32 lowercase hexadecimal characters, exactly as returned by the picker'],
  ['Read result', '<code>{ name, size, contentBase64 }</code>'],
  ['Write params', '<code>{ key, contentBase64 }</code>'],
  ['Write result', '<code>{ name, size }</code>'],
  ['Bridge content cap', '12 MiB decoded bytes per read or write (base64 expands by about one third)'],
  ['Platform file routes', 'Personal and shell-workspace file routes stream to disk without a fixed transport body cap; the default file/account limits are unlimited and bounded by free space, unless an administrator sets a per-file cap or quota'],
  ['Grant resources', 'Up to 64 file IDs in one grant issue (the picker creates one grant for the selected set)'],
  ['Wrong or malformed params', '<code>invalid-params</code> before the shell handles the request'],
])}
${callout('warning', 'Do not use host paths', 'The bridge never accepts <code>/home/…</code>, <code>rumahl://…</code> or a filesystem path. Only the opaque picked ID is valid. Host filesystem browsing is a separate shell API with its own mode gate.')}

<h2 id="grants">4. Consent, revocation and errors</h2>
<p>Every read or write is authorized again for the live account, session, installation, file grant and resource scope. A revoked or expired grant fails on the next call.</p>
${table(['Layer', 'Failure', 'Meaning'], [
  ['Bridge', '<code>denied</code>', 'Files capability missing, picker declined, or no valid grant'],
  ['Bridge', '<code>invalid-params</code>', 'Bad access value, malformed key, invalid base64 or content over 12 MiB'],
  ['Bridge', '<code>failed</code>', 'The platform refused the read/write (revoked grant, file missing, quota, transport)'],
  ['HTTP grant/file route', '<code>403</code> with <code>reason</code>', '<code>no-grant</code>, <code>approval-required</code> or <code>outside-scope</code>'],
  ['HTTP grant/file route', '<code>404</code>', 'Unknown app, installation or personal file'],
  ['HTTP grant/file route', '<code>413</code> / <code>reason: quota</code>', 'The account storage quota would be exceeded'],
])}
<p>Show a friendly “Choose files” action again when access is denied or revoked. Do not silently retry without a user gesture.</p>

<h2 id="container-picker">Container apps: browser file picker bridge</h2>
<p>Container apps run on their own origin and are not given <code>rumahl.bridge.v1</code>. When a container app is proxied by the app host, the platform injects a small script into HTML responses that turns standard browser file pickers into the rumahl OS picker.</p>
<ul>
  <li><code>&lt;input type="file"&gt;</code> clicks, <code>showPicker()</code> and <code>window.showOpenFilePicker()</code> are intercepted.</li>
  <li>The shell opens the rumahl OS file chooser with <code>multiple</code> and <code>accept</code> hints and posts selected bytes back to the app frame as <code>File</code> objects.</li>
  <li>The picker result is a one-time file selection with read-only handles; it is not a persistent personal-file grant or a path.</li>
  <li>Cancelled or timed-out requests reject with an <code>AbortError</code>.</li>
  <li>For persistent read/write access, use a web app with the bridge contract, or use the stream file-picker routes for streamed apps.</li>
</ul>

<h2 id="http">Shell and custom-client HTTP routes</h2>
<p>Installed app iframes must use the bridge. The shell and a trusted same-origin client can inspect the same resources through the session-authenticated API:</p>
${table(['Route', 'Purpose'], [
  ['<code>GET/POST/PUT/DELETE /api/v1/files</code>', 'List, create, move/rename or remove personal files; uses file IDs and <code>parent=root</code>'],
  ['<code>GET/PUT /api/v1/files/content</code>', 'Download or replace personal file bytes (streamed; bounded by per-file policy, account quota and free space)'],
  ['<code>PUT /api/v1/files/permissions</code>', 'Change personal-file permissions'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/grants</code>', 'Read requests/grants or issue an explicit file grant'],
  ['<code>DELETE /api/v1/shell/apps/{id}/grants/{grant}</code>', 'Revoke one grant'],
  ['<code>GET/PUT /api/v1/shell/apps/{id}/files/content</code>', 'Read or write a granted file for an installation (16 MiB write body limit)'],
])}
<p>Every app/file route requires the live session cookie, exact origin on mutation, and the <code>installationId</code> query parameter where applicable. Uninstall revokes grants and consents; app updates keep them. See the <a href="/docs/api/#files">API reference</a> for all routes.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/bridge-reference/">Bridge SDK reference</a> — method table and error codes.</li>
  <li><a href="/docs/permissions/">Permissions &amp; capabilities</a> — grants, scopes and consent.</li>
  <li><a href="/docs/streams/">Streams &amp; Display Engine</a> — file picker and drag-and-drop for streamed apps.</li>
  <li><a href="/docs/app-diagnostics/">Diagnostics &amp; permissions prompts</a> — <code>os.permissions.request</code> for other manifest permissions.</li>
</ul>
</div>`,
};
