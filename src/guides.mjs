import {callout, code, icon, pixelScene, table} from './ui.mjs';

function guideCard(href, iconName, label, title, body, action) {
  return `<a class="rwds-card content-card guide-card" href="${href}">
    <span class="guide-card-icon">${icon(iconName, 20)}</span>
    <span class="content-area-label">${label}</span>
    <h3>${title}</h3>
    <p>${body}</p>
    <b>${action} ${icon('arrow-right')}</b>
  </a>`;
}

export const guides = {
  title: 'How-to guides and examples — rumahl.dev',
  description: 'Task-oriented guides for rumahl OS app development: send notifications, save settings and secrets, call a local service, share data between apps and ship a package.',
  slug: 'guides',
  active: 'guides',
  canonical: '/docs/guides/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>How-to guides</span></div>
<p class="eyebrow">Apps · how-to guides</p>
<h1>Start with a task.</h1>
<p class="doc-lead">Short, complete recipes for the things apps actually do: notify the user, remember settings, call a service, read picked files, publish weather warnings, ask for permissions, stream a desktop app and talk to another app. Each guide names the manifest change, shows the code and links to the exact reference when you need every field.</p>
<div class="doc-meta"><span>Task-oriented guides</span><span>Updated 27 December 2026</span><span>Web apps · Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('note', 'Looking for the exact contract instead?', 'Use the <a href="/docs/reference/">reference hub</a> for bridge methods, permissions, HTTP routes, manifest fields, limits and error codes.')}

<h2 id="task-map">Choose by task</h2>
${table(['I want to…', 'Declare in manifest', 'Call from the app'], [
  ['Send a notification or progress update', '<code>com.rumahl.os.notification</code>', '<code>rumahl.notify(...)</code> / <code>os.notification</code>'],
  ['Send an urgent, persistent notification', '<code>com.rumahl.os.notification</code> + <code>com.rumahl.os.emergency</code>', '<code>rumahl.notify({ emergency: true, … })</code>'],
  ['Remember a URL, preference or secret', '<code>com.rumahl.os.settings</code> + <code>settings[]</code>', '<code>rumahl.settings()</code> / <code>rumahl.setSettings()</code>'],
  ['Call a local or remote HTTP service', '<code>com.rumahl.os.network</code> (+ <code>.private</code> / <code>.internal</code> for those address classes)', '<code>rumahl.requestNetwork(...)</code>'],
  ['Let another app call this app', '<code>providedCapabilities[]</code>', '<code>rumahl.provide(...)</code>'],
  ['Call another app from this app', '<code>com.rumahl.os.capabilities</code>', '<code>rumahl.invokeCapability(...)</code>'],
  ['Read a theme in the app UI', '<code>com.rumahl.os.theme</code>', '<code>rumahl.watchTheme(...)</code>'],
  ['Use my own publisher key and signature', '<code>publisherId</code> + registered key', '<code>rumahl-package keygen/register/sign</code>'],
  ['Read or write a personal file the user picks', '<code>rumahl.files.read</code> / <code>write</code>', '<code>rumahl.call("os.files.request")</code> then <code>os.files.read/write</code>'],
  ['Publish weather warnings', '<code>com.rumahl.os.warnings</code>', '<code>os.warnings.register/publish/clear</code>'],
  ['Show a badge, report activity or ask for a permission', '<code>com.rumahl.os.badge</code> / <code>info</code> / declared permission', '<code>rumahl.setBadge()</code>, <code>reportActivity()</code>, <code>requestPermission()</code>'],
  ['Add a desktop companion card or panel', '<code>app.surfaces[]</code>', 'Declarative manifest; optional isolated web frame'],
  ['Stream a container or RLR app window', '<code>app.streamPresentation</code>', 'Display Engine launch and stream routes'],
])}

<h2 id="guides">Guides</h2>
<div class="content-grid guide-grid">
  ${guideCard('/docs/notifications/', 'info', '5 min · Notifications', 'Send notifications', 'Show success, warning, progress and emergency notifications, add action buttons and respond to clicks safely.', 'Read the guide')}
  ${guideCard('/docs/settings-secrets/', 'key', '5 min · Settings', 'Save settings and secrets', 'Declare app settings, persist preferences per installation and keep API tokens write-only.', 'Read the guide')}
  ${guideCard('/docs/network-requests/', 'link', '7 min · Network', 'Call a service over HTTP', 'Reach Home Assistant, Nextcloud or another local service through the consented network broker.', 'Read the guide')}
  ${guideCard('/docs/app-to-app/', 'plug', '6 min · Capabilities', 'Share data between apps', 'Expose a capability, call it through the platform and handle denial or a missing provider.', 'Read the guide')}
  ${guideCard('/docs/personal-files/', 'file', '8 min · Files', 'Access personal files', 'Open the OS picker, keep the picked file IDs and read or write file content safely.', 'Read the guide')}
  ${guideCard('/docs/weather-warnings/', 'info', '9 min · Warnings', 'Publish weather warnings', 'Register as a warning source, publish bounded updates, test warnings and clear them.', 'Read the guide')}
  ${guideCard('/docs/app-diagnostics/', 'search', '10 min · Diagnostics', 'Diagnostics, badges & prompts', 'Report activity, set an app badge and ask for a declared permission at the right moment.', 'Read the guide')}
  ${guideCard('/docs/shell-surfaces/', 'layer', '7 min · Surfaces', 'Add a shell surface', 'Declare a safe companion card or an isolated surface frame in the signed package.', 'Read the guide')}
  ${guideCard('/docs/streams/', 'desktop', '12 min · Streaming', 'Stream a desktop app', 'Use streamPresentation, the Display Engine and the RLR/upstream distribution contract.', 'Read the guide')}
  ${guideCard('/docs/publisher-signing/', 'key', '12 min · Publishing', 'Sign with your own key', 'Download rumahl-package, register a publisher key securely and sign releases yourself.', 'Read the guide')}
  ${guideCard('/docs/build-an-app/', 'apps', 'Full guide · Tutorial', 'Build your first app', 'Bundle a web app, sign the manifest, import it into a running shell and launch it.', 'Open the tutorial')}
  ${guideCard('/docs/publish/', 'package', 'Guide · Distribution', 'Publish an app', 'Prepare the listing, package metadata and submission path for the public store.', 'Open the guide')}
</div>

<h2 id="examples">What the examples look like</h2>
<p>Every guide is self-contained and uses the published <code>@rumahl/bridge-client</code> package. This is the shape of a notification call; the guide covers the manifest permission, buttons and error handling.</p>
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
if (rumahl.available) await rumahl.ready();

await rumahl.notify({
  title: "Backup complete",
  message: "42 files copied to the NAS.",
  variant: "success",
  duration: 5000
});`, 'notification example')}
<figure class="doc-illustration">
  ${pixelScene('requestPath', 520)}
  <figcaption><span>App → bridge → shell</span><span>Only declared abilities are exposed</span></figcaption>
</figure>

<h2 id="when-to-use">When to use a guide or a reference</h2>
<div class="content-grid docs-legend">
  <a class="rwds-card content-card" href="/docs/quickstart/">
    <span class="content-area-label">Start here</span>
    <h3>Run the developer stack</h3>
    <p>Install the tools, trust the local certificate and sign in to the local shell.</p>
    <b>Open quickstart ${icon('arrow-right')}</b>
  </a>
  <a class="rwds-card content-card" href="/docs/runtime-kinds/">
    <span class="content-area-label">Choose a runtime</span>
    <h3>Web, container, native or RLR?</h3>
    <p>Compare isolation, capabilities and launch behaviour before writing the manifest.</p>
    <b>Compare runtimes ${icon('arrow-right')}</b>
  </a>
  <a class="rwds-card content-card" href="/docs/reference/">
    <span class="content-area-label">Look it up</span>
    <h3>Exact contracts</h3>
    <p>Bridge methods, route prefixes, permissions, limits and error codes in one place.</p>
    <b>Open reference ${icon('arrow-right')}</b>
  </a>
  <a class="rwds-card content-card" href="/docs/troubleshooting/">
    <span class="content-area-label">Debug</span>
    <h3>Something failed?</h3>
    <p>Diagnose import, launch, bridge, consent and store failures.</p>
    <b>Open troubleshooting ${icon('arrow-right')}</b>
  </a>
</div>
</div>`,
};
