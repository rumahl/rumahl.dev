import {callout, code, icon, step, table, pixelScene} from './ui.mjs';

export const buildApp = {
  title: 'Build your first app — rumahl.dev',
  description: 'A complete, working guide to bundling, signing, importing and launching a web app on rumahl OS.',
  slug: 'build-an-app',
  active: 'build-an-app',
  canonical: '/docs/build-an-app/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Build an app</span></div>
<p class="eyebrow">Apps · tutorial</p>
<h1>Build your first app.</h1>
<p class="doc-lead">Build a small Notes app that runs in the rumahl shell. You’ll sign and import a web package, use the bridge to expose search to other apps and check what happens when the user denies access.</p>
<div class="doc-meta"><span>25 min</span><span>Updated 31 December 2026</span><span>Web runtime</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<p>Before starting, open the shell and sign in with the test account from the <a href="/docs/quickstart/">local setup guide</a>.</p>
<div class="guide-art">${pixelScene('notes', 576)}</div>
<h2 id="what-you-will-build">What you will build</h2>
<p>A web app called <strong>Notes</strong> with one screen. It runs in a sandboxed browser window that cannot read the shell session, provides a search capability to other apps and requests only the window permission it needs. The app is packaged, signed and imported through the platform API.</p>
<p>You do not need to publish this app to a store yet. The goal is to understand the full path from a folder to a running app.</p>
${table(['Piece', 'Value in this tutorial'], [
  ['App ID', '<code>com.example.notes</code>'],
  ['Runtime', '<code>web</code> with a <code>web-asset</code> entrypoint'],
  ['Lifecycle', '<code>on-demand</code>'],
  ['Permission', '<code>com.rumahl.os.window</code>, scope <code>user-own</code>'],
  ['Capability', '<code>com.example.notes.search</code>'],
  ['Hosting', 'Assets published under the installation asset root'],
])}
${callout('important', 'A working app is more than a page', 'The platform does not trust a manifest path or a host directory. The package must be signed, every payload file must be authenticated, and the live account, installation and grants are checked again at launch.')}

<h2 id="what-you-will-learn">What you will learn</h2>
<ul>
  <li>How a signed app package is structured.</li>
  <li>How to sign a manifest and verify every payload file.</li>
  <li>How the shell imports and launches an app.</li>
  <li>How the bridge connects an app to the platform.</li>
  <li>How permissions, denial and uninstall behave in practice.</li>
</ul>

<h2 id="prerequisites">Prerequisites</h2>
<ul>
  <li>A running developer server, as described in <a href="/docs/quickstart/">quickstart</a>.</li>
  <li>The standalone <code>rumahl-package</code> binary (download link below), or a rumahl source checkout to build it.</li>
  <li>Node.js 22+ and pnpm for the app project and its bundler.</li>
  <li>A terminal and a dedicated browser profile that trusts the development certificate.</li>
</ul>
<p>The app project uses the published npm packages for the bridge and contracts, and <code>esbuild</code> to produce one local bundle. The signing CLI is a standalone binary from the <code>rumahl-package-v0.1.0</code> release; you can also build it from the rumahl repository.</p>

${callout('note', 'First time here?', 'Complete <a href="/docs/quickstart/">Quickstart</a> first. You need a running developer server and a browser profile that trusts the local certificate before the import steps will work.')}
${callout('note', 'Using an existing rumahl OS device?', 'This tutorial imports a local test package through the developer server. A real device installs signed packages through the Store or a local custom ZIP in Store → Installed Apps; use the developer server for building and testing the package before you publish it. See <a href="/docs/custom-apps/">Custom apps</a> for the local ZIP path and <a href="/docs/community-store/">Build your own store</a> for your own GitHub repository.')}

<h2 id="boundaries">Understand the three boundaries</h2>
<h3>The package boundary</h3>
<p>An app is a signed directory. <code>package.json</code> is the manifest. The signature covers the exact manifest bytes, and every payload file is listed with a SHA-256 digest. The importer rejects unknown manifest fields rather than silently ignoring them.</p>
<h3>The runtime boundary</h3>
<p>A web app is served from an isolated app origin and launched inside <code>&lt;iframe sandbox="allow-scripts"&gt;</code> without <code>allow-same-origin</code>. It has an opaque origin, no shell session token and no broad platform bearer credential.</p>
<h3>The authority boundary</h3>
<p>The shell asks the platform to launch the app. Rust re-reads the live account, session, installation and grants. A lease is short-lived, bound to one session and installation, and cannot authorize a shell API call or an arbitrary file.</p>
<div class="diagram">
  <div class="diagram-track">
    <div class="diagram-node"><strong>Signed package</strong><span>manifest + SHA-256 payload</span></div>
    <span class="diagram-arrow">${icon('arrow-right')}</span>
    <div class="diagram-node"><strong>Import</strong><span>verify, publish, install</span></div>
    <span class="diagram-arrow">${icon('arrow-right')}</span>
    <div class="diagram-node primary"><strong>Launch</strong><span>account + grants + lease</span></div>
    <span class="diagram-arrow">${icon('arrow-right')}</span>
    <div class="diagram-node"><strong>Bridge</strong><span>declared methods only</span></div>
  </div>
</div>

<h2 id="scaffold">1. Create the app project</h2>
<p>Start with a clean directory outside the shell source. The folder name is not the app identity; the manifest decides that. Keep source files in <code>src/</code> and the signed package in <code>dist/notes/</code>.</p>
${code('bash', `mkdir -p notes-app/src notes-app/dist/notes
cd notes-app
pnpm init
pnpm add @rumahl/bridge-client@0.1.0 @rumahl/contracts@0.1.0
pnpm add -D esbuild

cat > src/index.html <<'HTML'
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Notes</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main class="notes">
      <header><h1>Notes</h1><p>Local notes, one window.</p></header>
      <ul id="notes"></ul>
    </main>
    <script type="module" src="./main.js"></script>
  </body>
</html>
HTML

cat > src/style.css <<'CSS'
body {
  margin: 0;
  font: 16px/1.6 system-ui, sans-serif;
  background: #f6f8f5;
  color: #18201c;
}
.notes { max-width: 38rem; margin: 3rem auto; padding: 0 1.25rem; }
.notes ul { padding-left: 1.1rem; }
CSS`, 'shell')}
<p>Keep every URL relative. The app is served under a lease path, not at the host root, and navigation must not assume a fixed mount point. The build copies only the public output into <code>dist/notes/</code>.</p>

<h2 id="manifest">2. Write the manifest</h2>
<p>The manifest is the contract. It declares the app identity, runtime, entrypoint, lifecycle, requested permissions and the settings the app can persist.</p>
${code('json', `{
  "formatVersion": 1,
  "publisherId": "com.example",
  "app": {
    "appId": "com.example.notes",
    "version": "0.1.0",
    "displayName": "Notes",
    "runtime": {
      "kind": "web",
      "entrypoints": [
        { "id": "main", "kind": "web-asset", "path": "index.html" }
      ]
    },
    "lifecycle": "on-demand",
    "permissions": [
      {
        "id": "com.rumahl.os.window",
        "scope": "user-own",
        "required": true,
        "reason": "Control its own window"
      }
    ],
    "providedCapabilities": ["com.example.notes.search"],
    "settings": [
      {
        "key": "notes.title",
        "title": "Window title",
        "type": "text",
        "required": false
      }
    ]
  },
  "files": []
}`, 'manifest.template.json')}
<p>Write this as <code>notes-app/manifest.template.json</code>, outside the package root. The signing command below reads the template, hashes every payload file in <code>dist/notes/</code>, writes the final <code>dist/notes/package.json</code> and creates <code>dist/notes/package.sig.json</code>.</p>
${callout('note', 'The signer owns the file list', 'Do not hand-edit digests. <code>rumahl-package sign</code> recomputes every file size and SHA-256 digest and replaces <code>files[]</code> in the signed manifest.')}
<h3>What each field means</h3>
${table(['Field', 'Why it exists'], [
  ['<code>formatVersion</code>', 'Allows the package format to evolve without ambiguity.'],
  ['<code>publisherId</code>', 'Stable publisher identity used by the trust store.'],
  ['<code>appId</code>', 'Stable app identity. A new installation ID does not silently inherit old data.'],
  ['<code>runtime.kind</code>', 'Selects the hosting and isolation model. This tutorial uses <code>web</code>.'],
  ['<code>entrypoints</code>', 'Declares which paths the host may publish and serve.'],
  ['<code>permissions</code>', 'Requests a capability; it does not grant it.'],
  ['<code>providedCapabilities</code>', 'Names the operations this app can serve to other apps.'],
])}

<h2 id="settings">3. Add the app logic and bundle it</h2>
<p>The app must not fetch the shell API with a session cookie it does not have. It talks through the bridge, and the platform decides what the app is allowed to do. Because the bridge client is an npm package, bundle it into a local file before signing.</p>
${code('bash', `cat > src/main.js <<'JS'
import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
if (rumahl.available) await rumahl.ready();

const notes = [
  { id: "1", title: "Buy oats", body: "The good ones, not the dust." },
  { id: "2", title: "Water the monstera", body: "Every second Tuesday." }
];

// Publish a capability. The platform decides whether a caller may invoke it.
rumahl.provide("com.example.notes.search", async (invocation) => {
  const query = String(invocation.resource?.key ?? "").toLowerCase();
  return notes
    .filter((note) => (note.title + " " + note.body).toLowerCase().includes(query))
    .map((note) => ({ id: note.id, title: note.title }));
});
JS

pnpm exec esbuild src/main.js --bundle --format=esm --outfile=dist/notes/main.js
cp src/index.html src/style.css dist/notes/`, 'shell')}
<p>Now <code>dist/notes/</code> contains <code>index.html</code>, <code>style.css</code> and the bundled <code>main.js</code>. The import uses relative paths only. If you need to change the UI, edit <code>src/</code> and rerun the build and sign steps.</p>
<p>The client is framework-agnostic and safe outside rumahl OS: when there is no parent shell, <code>available</code> is <code>false</code> and calls reject instead of hanging. It performs the <code>hello</code>/<code>welcome</code> handshake before exposing typed helpers.</p>
<p>Keep the return shape of a capability stable and document it with the app. A caller receives the result through the platform, not through a direct app-to-app channel.</p>

<h2 id="sign">4. Sign and verify</h2>
<p>Signing is a build step, not a runtime step. The private key belongs in a keystore that is never published inside the app assets. Download the standalone binary from the release (or build it from a rumahl checkout), verify its checksum, and run it from <code>notes-app</code>.</p>
${code('bash', `# Download the standalone CLI (Linux x86_64; use -linux-aarch64 on ARM64)
curl --fail --location --output rumahl-package-linux-x86_64 \\
  https://github.com/rumahl/rumahl-package/releases/download/rumahl-package-v0.1.0/rumahl-package-linux-x86_64
curl --fail --location --output SHA256SUMS \\
  https://github.com/rumahl/rumahl-package/releases/download/rumahl-package-v0.1.0/SHA256SUMS
sha256sum --check SHA256SUMS --ignore-missing
chmod +x rumahl-package-linux-x86_64
mv rumahl-package-linux-x86_64 rumahl-package

./rumahl-package --version

./rumahl-package keygen \\
  --key-id com.example-2026-1 \\
  --publisher com.example \\
  --keystore keys/example.json \\
  --trust-store trust.json

./rumahl-package sign \\
  --package dist/notes \\
  --manifest manifest.template.json \\
  --keystore keys/example.json

./rumahl-package verify \\
  --package dist/notes \\
  --trust-store trust.json`, 'shell')}
<p>To publish under your own publisher identity instead of the curated <code>com.rumahl</code> path, register the public key with <a href="/docs/publisher-signing/">Publisher signing</a>.</p>
<p>A successful verify proves the manifest bytes and every listed payload file are intact. It does not prove the app is safe, useful or compatible with the current OS build.</p>
<p>After signing, <code>dist/notes/</code> contains <code>package.json</code>, <code>package.sig.json</code>, <code>index.html</code>, <code>style.css</code> and <code>main.js</code>. Keep <code>keys/</code> and <code>trust.json</code> outside the package root.</p>

<h2 id="import">5. Import the package</h2>
<p>Use a live shell session and the exact shell origin. The import endpoint is a mutating request and requires the same-origin check. It accepts a JSON envelope, not a raw archive, and the Rust importer checks the signature and every digest again.</p>
<p>You need two values from your signed-in local browser: the session cookie and the browser profile id. In the browser console on <code>https://localhost:8443</code>, print the profile id:</p>
${code('js', `localStorage.getItem("rumahl.browser-profile.v1")`, 'browser console')}
<p>Copy the <code>__Host-rumahl_session</code> cookie from the same dedicated browser profile into a local <code>session.txt</code> cookie jar. Never commit the cookie or the jar.</p>
${code('bash', `export RUMAHL=https://localhost:8443
export RUMAHL_DEVICE="<browser-profile-id-from-the-console>"`, 'terminal')}
<p>Generate a complete envelope from every file in the package root, including <code>style.css</code>:</p>
${code('bash', `node <<'NODE'
const fs = require("node:fs");
const path = require("node:path");

const dir = "dist/notes";
const files = ["package.json", "package.sig.json", "index.html", "style.css", "main.js"];
const document = {
  importVersion: 1,
  files: files.map((file) => ({
    path: file,
    content: fs.readFileSync(path.join(dir, file)).toString("base64")
  })),
  device: process.env.RUMAHL_DEVICE,
  installOrigin: "store"
};
fs.writeFileSync("import.json", JSON.stringify(document));
NODE`, 'shell')}
${code('bash', `curl --cookie session.txt \\
  -H "Origin: $RUMAHL" \\
  -H "Content-Type: application/json" \\
  --data-binary @import.json \\
  "$RUMAHL/api/v1/shell/apps/import"`, 'shell')}
${code('json', `{
  "importVersion": 1,
  "id": "com.example.notes",
  "installationId": "0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f",
  "title": "Notes",
  "version": "0.1.0"
}`, 'import response')}
<p>The import endpoint accepts up to 64 MiB. If you add another asset, add it to the <code>files</code> array and to the manifest entrypoint tree; an unlisted file inside the package is rejected by verification.</p>
<p>The successful response contains the installation identity. Keep that value: launch, settings and data routes are scoped to the installation, not just the app ID.</p>
${callout('warning', 'Import is not installation consent', 'The importer verifies the package. It does not grant network origins, file access or every capability the app declares. Those are separate consent decisions.')}

<h2 id="launch">6. Launch and connect</h2>
<p>The shell obtains the session-filtered catalog and asks the platform to launch one installation.</p>
${code('bash', `GET  /api/v1/shell/apps
POST /api/v1/shell/apps/{id}/launch

{
  "installationId": "6f18…a2"
}`, 'HTTP')}
<p>The response includes <code>presentation: "web"</code>, a frame URL, a lease and a renewal interval. The lease expires quickly and is renewed while the window remains open. Losing renewal should close the frame and offer Retry, not reuse a stale URL.</p>
<p>Because the manifest marks <code>com.rumahl.os.window</code> as <code>required: true</code>, the shell shows a first-launch permission confirmation before opening the frame and records a durable grant. Optional permissions can be requested later with <code>rumahl.requestPermission()</code>.</p>
${code('js', `// Inside the hosted app, the bridge is the only route to the shell.
// Methods are declared and capability-gated.
rumahl.provide('com.example.notes.search', async (invocation) => {
  return searchNotes(invocation);
});`, 'bridge')}

<h2 id="settings-network">7. Settings and local network access</h2>
<p>Two resources make an app genuinely useful without giving it a socket: own settings and a brokered HTTP(S) request.</p>
<h3>Settings</h3>
<p>Declare <code>com.rumahl.os.settings</code> and a settings schema in the manifest. The platform stores values per installation. A <code>secret</code> value is write-only and encrypted at rest; the app never receives it back.</p>
${code('json', `"permissions": [
  { "id": "com.rumahl.os.settings", "scope": "app-private", "required": true },
  { "id": "com.rumahl.os.network", "scope": "user-selected", "required": true }
],
"settings": [
  { "key": "ha.url", "title": "Home Assistant address", "type": "text", "required": true },
  { "key": "ha.token", "title": "Access token", "type": "secret", "required": true }
]`, 'manifest excerpt')}
<h3>Network consent</h3>
<p>The app never receives a cookie jar or a secret in plaintext. It asks the platform to make the request after the user approves the exact origin for that installation.</p>
${code('bash', `GET  /api/v1/shell/apps/{id}/network/consent
PUT  /api/v1/shell/apps/{id}/network/consent
POST /api/v1/shell/apps/{id}/network/request

# a denied request returns 403 with a reason
{ "reason": "approval-required", "origin": "http://homeassistant.local:8123" }`, 'HTTP')}
${callout('important', 'Consent is per installation, user and origin', 'A durable grant can expire and can be revoked. A session grant is cleared when the browser session ends. Revocation takes effect on the next request.')}

<h2 id="capabilities">8. Expose and invoke a capability</h2>
<p>A capability is an operation, not a permission. First-party and third-party apps use the same contract.</p>
${code('js', `const rumahl = connectRumahlBridge();
if (rumahl.available) await rumahl.ready();

// Provider: register a handler inside the hosted app.
rumahl.provide('com.example.notes.search', async (invocation) => {
  return searchNotes(invocation);
});

// Caller: the shell authorizes and delivers it through the platform.
const result = await rumahl.invokeCapability('com.example.notes.search', {
  namespace: 'com.example.notes',
  kind: 'query',
  key: 'monstera'
});`, 'bridge')}
<p>Callers use the declared bridge method <code>os.capabilities.invoke</code> through <code>invokeCapability</code>. The shell delivers the request to the provider through the platform; apps never open a direct channel to each other.</p>
<p>The exact authorization is repeated by Rust. A caller that saw a button in the UI still needs a live account, installation and grant. A disabled UI state is not an authorization decision.</p>

<h2 id="test">9. Test the boundaries</h2>
<p>Test the app in the same order the platform checks it. A successful page load is the weakest possible signal.</p>
${table(['Check', 'Expected result'], [
  ['Launch without permission', 'Denied, not a rendered app with a hidden button'],
  ['Wrong or expired lease', 'Frame rejected; renewal or retry required'],
  ['Unknown bridge method', 'Refused, never silently executed'],
  ['Settings secret read', 'Never returned as plaintext'],
  ['Network request without consent', 'Consent dialog opens; declining leaves the feature unavailable'],
  ['Uninstall', 'Grants and consents are revoked; data follows the retention policy'],
  ['A second account', 'Sees only its own catalog, grants and settings'],
])}
${callout('note', 'Test denial', 'A review that only demonstrates the happy path has not tested the platform boundary. Add at least one denial case for every permission you request.')}

<h2 id="publish">10. Publish checklist</h2>
<ul>
  <li>The manifest contains no unknown fields and no secrets.</li>
  <li>The signature verifies against the intended publisher trust store.</li>
  <li>Every asset is public-only; no keystore, source map with secrets or local database is inside the payload.</li>
  <li>The entrypoint works under a lease path and uses relative URLs.</li>
  <li>Settings are validated against the manifest; required values are handled.</li>
  <li>Network origins are narrow, explicit and revocable.</li>
  <li>At least one denial path is tested for each permission.</li>
  <li>The public store is <code>store.rumahl.com</code>; package downloads and updates resolve to <code>github.com/rumahl/apps</code>.</li>
  <li>An independent security certification program, a support promise and staged rollback policy are not released.</li>
</ul>
${callout('warning', 'The store is available; the support program is not', 'Signed packages, the install journal, container launch, signed system packages (native is system-only), revocation, GitHub developer verification and the public store exist. An independent security certification, a long-term support promise, universal self-service submission and staged rollback policy are not released. Do not promise a support window or an independent certification from this guide.')}

<h2 id="next">Where to go next</h2>
<ul>
  <li><a href="/docs/guides/">How-to guides</a> — notifications, settings, HTTP, personal files, weather warnings, diagnostics, surfaces, streaming and app-to-app capabilities.</li>
  <li><a href="/docs/app-diagnostics/">Diagnostics &amp; permission prompts</a> — badges, activity reports and on-demand consent.</li>
  <li><a href="/docs/app-packages/">App packages and manifest</a> — every field, limit and runtime kind.</li>
  <li><a href="/docs/streams/">Streams &amp; Display Engine</a> — streamed apps and RLR.</li>
  <li><a href="/docs/api/">API reference</a> — every documented route and method.</li>
</ul>
</div>`,
};
