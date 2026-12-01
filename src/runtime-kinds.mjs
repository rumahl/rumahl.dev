import {callout, code, table} from './ui.mjs';

export const runtimeKinds = {
  title: 'Runtime kinds — rumahl.dev',
  description: 'How web, container and native apps are installed and launched on rumahl OS, what isolation each runtime gets, and which distribution and trust programs are still missing.',
  slug: 'runtime-kinds',
  active: 'runtime-kinds',
  canonical: '/docs/runtime-kinds/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Runtime kinds</span></div>
<p class="eyebrow">Apps · runtimes</p>
<h1>Web, container, native — and how each one runs.</h1>
<p class="doc-lead">All three runtimes ship with an install and launch path. They differ in isolation, launch surface and operational contract. This page states what ships for each runtime, then lists the platform programs that are still missing.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 2 December 2026</span><span>Current release</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Status labels', '<strong>Web · available</strong> means a signed package, import, a sandboxed frame and the bridge. <strong>Container · available</strong> means a signed artifact, a staged image, a per-app network and an HTTP endpoint launched through the app-host proxy. <strong>Native · available</strong> means a signed executable staged by the supervisor and run in a bubblewrap sandbox under a default-deny policy. <strong>Themes · available</strong> means themes install locally and are distributed through the public store. <strong>Store · available</strong> means the public catalog at <code>store.rumahl.com</code>, with downloads and updates from <code>github.com/rumahl/apps</code>; apps and themes share it. <strong>Trust · revocation</strong> means publisher and key revocation exist; certification does not.')}

<h2 id="status">Status at a glance</h2>
${table(['Runtime', 'Status', 'What that means'], [
  ['<code>web</code>', '<strong>available</strong>', 'Signed package, import, launch lease, sandboxed iframe and bridge. The public catalog is at <code>store.rumahl.com</code>; the installer runs from the setup page, and a support period is a separate program.'],
  ['<code>container</code>', '<strong>available</strong>', 'Signed artifact, staged image, per-app Docker network, HTTP endpoint readiness and app-host proxy launch. A general non-HTTP action bridge is still missing.'],
  ['<code>native</code>', '<strong>available</strong>', 'Signed executable, admin opt-in, publisher allowlist, one-time consent, supervisor staging, bubblewrap sandbox and headless start/stop. Brokered capabilities and syscall hardening are still missing.'],
  ['Themes', '<strong>available</strong>', 'Theme packages install and run locally and are distributed through the same public store as apps. Certification and support rules are still missing.'],
  ['Store', '<strong>available</strong>', 'The public storefront and catalog API live at <code>store.rumahl.com</code> (<code>/api/catalog</code>). Package downloads and updates resolve to <code>github.com/rumahl/apps</code>; the store implementation is <code>github.com/rumahl/store.rumahl.com</code>.'],
  ['Trust', '<strong>revocation</strong>', 'Signed packages and publisher identity exist. Publisher and signing-key revocation block install, update and launch. There is no certification program, review authority or support promise.'],
])}

<h2 id="missing">What is still missing</h2>
<p>These are the remaining gaps between the runtime contracts and a complete public app platform. Some are implementation work; others are product, policy or process decisions.</p>
${table(['Area', 'What is missing'], [
  ['<strong>Web</strong>', 'A long-term support/compatibility promise; the installer exists, a hardware support list does not'],
  ['<strong>Container</strong>', 'General action bridge for non-HTTP container apps'],
  ['<strong>Native</strong>', 'Seccomp/resource policy and brokered file, database, OIDC and channel contracts'],
  ['<strong>Themes</strong>', 'Theme certification and support rules'],
  ['<strong>Trust</strong>', 'Certification program, independent review authority, stable support promise, theme revocation'],
  ['<strong>System updates</strong>', 'Signed A/B bundles, per-slot kernels, a GRUB boot counter and automatic rollback are implemented. The bundle must be signed offline; hardware acceptance is pending.'],
  ['<strong>Installer</strong>', 'The setup page installs the running image to a disk. Supported hardware list, Secure Boot enforcement and data encryption are still missing.'],
])}
${callout('warning', 'These are gaps, not roadmap commitments', 'The list describes what does not exist in this release. It is not a promise that every item will ship, or a support window for any runtime.')}

<h2 id="web">Web — available</h2>
<p>A web app is a signed directory package with a <code>web-asset</code> entrypoint. The shell imports it, publishes the asset tree under the installation root, authorizes a launch lease and hosts the app in a sandboxed iframe without <code>allow-same-origin</code>. Platform features go through <code>rumahl.bridge.v1</code>; the app never receives the shell session.</p>
<p>The public store at <code>store.rumahl.com</code> provides the catalog and storefront. Package downloads and updates resolve to <code>github.com/rumahl/apps</code>. The same public store lists themes.</p>
<h3>Still missing</h3>
<ul>
  <li>A supported installer for a production OS image.</li>
  <li>A long-term support period and compatibility promise for the shell and web apps.</li>
</ul>
${code('json', `{
  "runtime": {
    "kind": "web",
    "entrypoints": [
      { "id": "main", "kind": "web-asset", "path": "index.html" }
    ]
  },
  "lifecycle": "on-demand"
}`, 'web manifest excerpt')}
<p>Start with <a href="/docs/build-an-app/">Build your first app</a> for the working developer path.</p>

<h2 id="container">Container — available</h2>
<p>A container app declares one OCI/Docker image and one HTTP endpoint. The runtime supervisor stages the image through the authenticated image socket, creates a per-installation Docker network and starts the container without publishing a host port. The app host proxy reaches the container's private address, and the root broker writes the installation's nginx upstream.</p>
<ul>
  <li>Launch is authorized for one live account, installation and lease; the app host sets a <code>__Host-</code> launch cookie and redirects to the declared endpoint.</li>
  <li>Containers are read-only, non-root, capability-free, <code>no-new-privileges</code>, PID- and memory-limited, with a private data mount.</li>
  <li>Egress is isolated unless the manifest requests <code>com.rumahl.os.network</code>.</li>
  <li>Activation waits for the declared endpoint and optional health path; an unreachable service is stopped instead of being left running behind a broken route.</li>
  <li><code>always-on</code> services restart with <code>unless-stopped</code>; on-demand apps start on launch and stay stopped after a manual Stop.</li>
  <li>WebSocket traffic is proxied through the same authenticated app host.</li>
</ul>
${code('json', `{
  "runtime": {
    "kind": "container",
    "entrypoints": [
      { "id": "service", "kind": "container-artifact", "path": "runtime/server.oci" },
      { "id": "main", "kind": "endpoint", "endpoint": "web" }
    ]
  },
  "lifecycle": "always-on"
}`, 'container manifest excerpt')}
${callout('warning', 'The image is inside the package signature, not separately signed', 'The package signature covers the image archive and every declared file. The OCI image itself is not independently signed. The app-host proxy protects browser routing; it does not make every local process on the device unable to reach the container bridge address.')}
<h3>Still missing</h3>
<ul>
  <li>A general bidirectional action bridge for containers that are not plain HTTP services.</li>
</ul>

<h2 id="native">Native — available under a default-deny policy</h2>
<p>A native app declares exactly one signed <code>native-artifact</code>: a package-relative executable and a target ABI. The validator accepts it only when the ABI matches the host, and installation additionally requires the administrator to enable native execution and allow the publisher.</p>
<ul>
  <li>Device policies: <code>rumahl.apps.native_enabled</code> defaults to <code>false</code>; <code>rumahl.apps.native_publishers</code> defaults to an empty list.</li>
  <li>Non-web installs require the one-time consent token bound to the user, session, runtime and manifest digest.</li>
  <li>The supervisor stages the executable through the authenticated native socket, verifies the SHA-256 and writes a content-addressed file under the supervisor-owned runtime tree. The platform service cannot write that tree directly.</li>
  <li>The executable runs in an unprivileged bubblewrap sandbox: user, mount, PID, IPC, UTS, cgroup and network namespaces; no capabilities; a cleared environment; a read-only system; a private writable <code>/data</code>; no host home, platform state or Docker socket.</li>
  <li>Native apps are headless. The launcher opens their management page; Start, Stop and Restart use the normal runtime API. There is no iframe and no <code>rumahl.bridge.v1</code> channel.</li>
  <li>Native apps have no app database, OIDC client, runtime secret, channel descriptor or brokered network path in this release. Network egress is all-or-nothing through <code>com.rumahl.os.network</code>.</li>
</ul>
${code('json', `{
  "runtime": {
    "kind": "native",
    "entrypoints": [
      {
        "id": "main",
        "kind": "native-artifact",
        "path": "runtime/helper",
        "abi": "x86_64-unknown-linux-gnu"
      }
    ]
  },
  "lifecycle": "on-demand"
}`, 'native manifest excerpt')}
${callout('warning', 'Native is not a permission bypass', 'The sandbox is the boundary. A native app does not inherit host access from the package signature, and enabling native execution does not grant files, databases, OIDC or the bridge. Those contracts do not exist for native apps yet.')}
<h3>Still missing</h3>
<ul>
  <li>A seccomp or equivalent syscall policy in addition to the namespace and filesystem boundary.</li>
  <li>Brokered file, database, OIDC and channel contracts for native apps.</li>
  <li>Resource accounting and automatic handling of already-running apps when a publisher is revoked.</li>
</ul>
<p>Native packages are distributed through the same public store as web, container and theme packages.</p>

<h2 id="themes">Themes — distributed through the public store</h2>
<p>RUI theme packages install and run locally: tokens, modes, parameters, code layers and consent are documented in the theme guides. Distributed themes use the same public marketplace as apps: the catalog and storefront are at <code>store.rumahl.com</code>, and downloads and updates resolve to <code>github.com/rumahl/apps</code>.</p>
<p>Local package installation remains for development, offline use and private themes.</p>
<h3>Missing</h3>
<ul>
  <li>Theme certification and a support promise.</li>
  <li>Theme revocation and update rules that match app packages.</li>
</ul>
<p>See <a href="/docs/themes/">Themes</a> and <a href="/docs/themes/packages/">Theme packages</a> for the package workflow.</p>

<h2 id="trust">Trust — signatures, publisher identity and revocation</h2>
<p>Packages are verified against the device trust store: Ed25519 over the exact manifest bytes and SHA-256 over every payload file. The trust store can also revoke a publisher or a signing key.</p>
<ul>
  <li><code>revokedPublishers</code> and <code>revokedKeys</code> are explicit arrays in the trust store. A revoked package cannot be previewed as installable, installed or updated.</li>
  <li>The platform loads revocations on startup. A matching installed app stays visible for inspection and uninstall, but launch and start are denied. Status remains readable, and an already-running process can still be stopped.</li>
  <li>Changing the trust store requires a platform restart. A malformed configured trust store stops startup instead of silently dropping revocations.</li>
  <li>Theme packages are not covered by package revocation yet.</li>
</ul>
<h3>Missing</h3>
<ul>
  <li>A certification program and an independent review authority.</li>
  <li>A stable support promise with an owner and an expiry policy.</li>
  <li>Revocation and certification rules for distributed themes.</li>
</ul>
<p>See <a href="/docs/review/">Review</a>, <a href="/docs/certification/">Certification and trust</a> and <a href="/docs/store/">Store</a> for the current review and store process.</p>

<h2 id="choose">Choosing a runtime</h2>
${table(['If you need…', 'Choose'], [
  ['A signed app with a UI and local state', 'Web'],
  ['A static app that consumes capabilities or broker network access', 'Web'],
  ['An always-on service with an HTTP endpoint', 'Container'],
  ['A headless signed executable under an administrator policy', 'Native'],
  ['Direct host integration', 'Not available through an app; use an isolated platform service by design'],
  ['A theme for the shell', 'The public store at store.rumahl.com, or a local package'],
])}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-packages/">App packages and manifest</a> — every field and limit.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — catalog, leases and the web bridge.</li>
  <li><a href="/docs/themes/">Themes</a> — the local theme workflow.</li>
  <li><a href="/docs/api/">API reference</a> — runtime, package and launch routes.</li>
</ul>
</div>`,
};
