import {callout, code, table} from './ui.mjs';

export const notifications = {
  title: 'Send notifications — rumahl.dev',
  description: 'How to send app notifications in rumahl OS: declare the permission, call rumahl.notify, handle buttons, progress and emergency notifications, and debug failures.',
  slug: 'notifications',
  active: 'notifications',
  canonical: '/docs/notifications/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/guides/">Guides</a><span>/</span><span>Send notifications</span></div>
<p class="eyebrow">Apps · guide · notifications</p>
<h1>Send a notification from your app.</h1>
<p class="doc-lead">Notifying the user takes three steps: declare the notification capability in the signed manifest, connect to the bridge and call <code>rumahl.notify()</code>. The shell renders the notification with the app’s identity.</p>
<div class="doc-meta"><span>5 min read</span><span>Updated 27 December 2026</span><span>Web apps · Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Quick answer', 'Add <code>com.rumahl.os.notification</code> with scope <code>user-own</code> to the manifest, then call <code>await rumahl.notify({ message: "Saved", variant: "success" })</code>. Buttons, progress and urgent emergency notifications are optional fields on the same call.')}

<h2 id="permission">1. Declare the permission</h2>
<p>Add the notification capability to your manifest template before signing. Installation alone does not grant it; the platform checks the declared capability on every call.</p>
${code('json', `{
  "app": {
    "permissions": [
      {
        "id": "com.rumahl.os.notification",
        "scope": "user-own",
        "required": true,
        "reason": "Notify when a backup or sync finishes"
      }
    ]
  }
}`, 'package manifest excerpt')}
<p>If the notification is optional for the app, set <code>required</code> to <code>false</code> and handle a <code>denied</code> error gracefully. For urgent alerts, declare the separate <code>com.rumahl.os.emergency</code> permission as well; see <a href="#emergency">Emergency notifications</a>.</p>

<h2 id="install">2. Install the bridge client</h2>
<p>Web apps talk to the shell through <code>@rumahl/bridge-client</code>. The package is published on npm and performs the handshake with the parent shell.</p>
${code('bash', `pnpm add @rumahl/bridge-client@0.1.0 @rumahl/contracts@0.1.0`, 'terminal')}
<p>Bundle the dependency into your app before signing so the installed package contains no remote script. The <a href="/docs/build-an-app/">first-app tutorial</a> shows a complete esbuild setup.</p>

<h2 id="send">3. Connect and send</h2>
<p>Connect once when the app starts. Check <code>available</code> before awaiting the handshake so a plain browser preview does not wait forever for a parent shell.</p>
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();

if (rumahl.available) {
  await rumahl.ready();

  await rumahl.notify({
    title: "Backup complete",
    message: "42 files copied to the NAS.",
    description: "Last run took 18 seconds.",
    variant: "success",
    duration: 5000
  });
} else {
  // Standalone browser preview: render your own inline status.
  showInlineStatus("Backup complete");
}`, 'src/main.ts')}
<p>Outside the shell, <code>rumahl.available</code> is <code>false</code> and bridge calls reject with <code>not-embedded</code>. Use that to keep a standalone preview usable.</p>

<h2 id="fields">Fields and limits</h2>
${table(['Field', 'Type', 'Rule / meaning'], [
  ['<code>message</code>', '<code>string</code>', 'Required. 1–512 characters.'],
  ['<code>title</code>', '<code>string</code>', 'Optional heading, up to 128 characters.'],
  ['<code>description</code>', '<code>string</code>', 'Optional secondary line, up to 512 characters.'],
  ['<code>variant</code>', '<code>success | warning | info | error | loading</code>', 'Visual tone. Errors and loading notifications stay until dismissed unless <code>duration</code> is set.'],
  ['<code>duration</code>', '<code>number | null</code>', 'Milliseconds before auto-dismiss (0–3,600,000) or <code>null</code> to stay open.'],
  ['<code>progress</code>', '<code>number</code>', '0 to 1; renders a progress bar for uploads or background jobs.'],
  ['<code>image</code>', '<code>string</code>', 'Optional HTTPS or <code>data:image/</code> URL up to 2048 characters.'],
  ['<code>meta</code>', '<code>string</code>', 'Optional small label up to 64 characters. Defaults to the app title.'],
  ['<code>buttons</code>', '<code>{ id, label }[]</code>', 'Optional, at most two buttons. IDs must match <code>[A-Za-z0-9._-]{1,64}</code>; labels are up to 64 characters.'],
  ['<code>emergency</code>', '<code>boolean</code>', 'Persistent, high-contrast alert. Requires <code>com.rumahl.os.emergency</code>.'],
])}
<p>Notifications are rendered by the shell with the app’s icon and title. There is no bridge method to list, update or dismiss an existing notification in v1; each <code>notify()</code> call is a new notification (identical consecutive messages may be grouped by the shell).</p>

<h2 id="progress">Show progress</h2>
<p>Use <code>variant: "loading"</code> with <code>progress</code> and <code>duration: null</code> for a long-running job. Send a final success or error notification when the job completes.</p>
${code('ts', `await rumahl.notify({
  title: "Uploading backups",
  message: "3 of 12 files",
  variant: "loading",
  progress: 0.25,
  duration: null
});

// Later, after the job finishes:
await rumahl.notify({
  title: "Backup complete",
  message: "12 files copied to the NAS.",
  variant: "success",
  progress: 1,
  duration: 5000
});`, 'src/backup.ts')}

<h2 id="buttons">Action buttons</h2>
<p>Add up to two buttons to offer a quick action. The shell sends an <code>os.notification.action</code> event to the app that created the notification.</p>
${code('ts', `import type { BridgeNotificationAction } from "@rumahl/contracts/bridge";

const stop = rumahl.on("os.notification.action", (payload) => {
  const action = payload as BridgeNotificationAction;
  if (action.actionId === "open") openBackupFolder();
  if (action.actionId === "dismiss") stop();
});

await rumahl.notify({
  title: "Backup complete",
  message: "42 files copied to the NAS.",
  variant: "success",
  buttons: [
    { id: "open", label: "Open folder" },
    { id: "dismiss", label: "Dismiss" }
  ]
});`, 'src/main.ts')}
${callout('note', 'Buttons need a live app window', 'The action event is delivered to the app’s running frame. If the window is already closed, the button has nowhere to deliver the event. Use notifications for lightweight acknowledgements rather than as a background job queue.')}

<h2 id="emergency">Emergency notifications</h2>
<p>An emergency notification is persistent, uses the error treatment and is announced as an alert. It requires the separate <code>com.rumahl.os.emergency</code> capability with scope <code>user-own</code>:</p>
${code('json', `{
  "permissions": [
    { "id": "com.rumahl.os.notification", "scope": "user-own", "required": true },
    { "id": "com.rumahl.os.emergency", "scope": "user-own", "required": true }
  ]
}`, 'manifest excerpt')}
${code('ts', `await rumahl.notify({
  title: "Leak detected",
  message: "Water sensor 2 reports a leak.",
  description: "Check the laundry room immediately.",
  variant: "error",
  emergency: true,
  duration: null
});`, 'urgent alert')}
${callout('warning', 'Request emergency access only when you need it', 'Without <code>com.rumahl.os.emergency</code>, a call with <code>emergency: true</code> is rejected with <code>denied</code>. Never use emergency alerts for routine errors or marketing.')}

<h2 id="errors">Handle errors</h2>
${code('ts', `import { RumahlBridgeError } from "@rumahl/bridge-client";

try {
  await rumahl.notify({ message: "Saved", variant: "success" });
} catch (error) {
  if (error instanceof RumahlBridgeError) {
    if (error.code === "not-embedded") showInlineStatus("Saved");
    else if (error.code === "denied") showMissingPermissionHelp();
    else if (error.code === "invalid-params") console.error("Check notification fields", error.message);
    else if (error.code === "timeout") retryOrReport();
  }
}`, 'src/main.ts')}
${table(['Error code', 'Likely cause', 'What to do'], [
  ['<code>not-embedded</code>', 'Opened outside the rumahl shell', 'Use the standalone fallback'],
  ['<code>denied</code>', 'Manifest does not declare the capability (or emergency permission is missing)', 'Add the permission, sign and install the updated package'],
  ['<code>invalid-params</code>', 'Missing <code>message</code> or a field outside its limit', 'Fix the payload'],
  ['<code>timeout</code>', 'The shell did not answer in time', 'Retry or show a connection state'],
  ['<code>disposed</code>', 'The bridge was disposed', 'Create a new bridge after remounting'],
])}

<h2 id="troubleshooting">Troubleshooting checklist</h2>
<ul>
  <li><strong>Nothing appears:</strong> verify the signed manifest declares <code>com.rumahl.os.notification</code> and the app version was reinstalled after changing the manifest.</li>
  <li><strong>Buttons do nothing:</strong> check the listener is registered before the click and the app window is still open.</li>
  <li><strong>Notification disappears too soon:</strong> set <code>duration: null</code> or a larger millisecond value.</li>
  <li><strong>Emergency call returns denied:</strong> declare <code>com.rumahl.os.emergency</code> and update the package.</li>
  <li><strong>Works only in the shell:</strong> that is expected; check <code>rumahl.available</code> for standalone previews.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/bridge-reference/#notification">Bridge reference: notifications</a> — full type and event reference.</li>
  <li><a href="/docs/settings-secrets/">Save settings and secrets</a> — remember the user’s notification preferences.</li>
  <li><a href="/docs/reference/">Reference hub</a> — permissions, methods and limits.</li>
</ul>
</div>`,
};
