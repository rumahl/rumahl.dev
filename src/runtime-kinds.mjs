import {callout, code, table} from './ui.mjs';

export const runtimeKinds = {
  title: 'Runtime kinds — rumahl.dev',
  description: 'How web, container, native system and upstream/RLR apps are packaged, installed and launched on rumahl OS, what isolation each runtime gets, and what is still alpha or missing.',
  slug: 'runtime-kinds',
  active: 'runtime-kinds',
  canonical: '/docs/runtime-kinds/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Runtime kinds</span></div>
<p class="eyebrow">Apps · runtimes</p>
<h1>Web, container, upstream/RLR and native system packages.</h1>
<p class="doc-lead">Web, container and signed system packages share signed packages and the OS Store, while rumahl Linux Runtime (RLR) runs classic Linux apps through signed upstream distributions and the Display Engine. They differ in isolation, launch surface and which capabilities exist. This page states what ships in the 1.0.65 line and what is still missing or alpha.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 31 December 2026</span><span>Current release</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Status labels', '<strong>Web · available</strong>: signed package, sandboxed frame, launch lease and bridge. <strong>Container · available</strong>: signed package with an embedded image or digest-pinned runtime services, private network, HTTP endpoint readiness, app-host proxy and shared service providers. <strong>Native · system-only</strong>: reserved for signed rumahl system apps/services verified by the separate system trust store; ordinary apps are rejected. <strong>Upstream/RLR · alpha</strong>: signed vendor distribution installed into a per-installation rootfs and streamed through the Display Engine. <strong>Store/Themes/Trust</strong> remain as described below; independent security certification and a support promise do not exist yet.')}

<h2 id="status">Status at a glance</h2>
${table(['Runtime', 'Status', 'What that means'], [
  ['<code>web</code>', '<strong>available</strong>', 'Signed package, import, sandboxed iframe, launch lease and bridge. Published assets are served on the isolated app origin.'],
  ['<code>container</code>', '<strong>available</strong>', 'Signed package with one embedded image or digest-pinned <code>runtime.services[]</code>, per-app Docker network, HTTP endpoint readiness, app-host launch, file-picker injection and shared service providers.'],
  ['<code>native</code>', '<strong>system-only</strong>', 'Only a package declaring <code>app.system</code> and published under <code>com.rumahl</code>, verified by the system trust store and installed through the official Store system path. Not available to ordinary third-party apps.'],
  ['<code>upstream</code> / RLR', '<strong>alpha</strong>', 'Signed vendor distribution for classic Linux apps; vendor package downloaded and verified through apt into a per-installation rootfs, streamed through the Display Engine.'],
  ['Themes', '<strong>available</strong>', 'Theme packages install locally and are distributed through the same public store as apps. Independent theme certification and support rules are missing.'],
  ['Store', '<strong>available</strong>', 'Public storefront and catalog API at <code>store.rumahl.com</code> (<code>/api/catalog</code>). Package downloads and updates resolve to <code>github.com/rumahl/apps</code>; store implementation is <code>github.com/rumahl/store.rumahl.com</code>.'],
  ['Trust', '<strong>revocation</strong>', 'Signed packages, publisher identity, GitHub developer verification, and publisher/signing-key revocation exist. Revocation blocks install, update, launch and start; stop and uninstall remain available.'],
])}

<h2 id="missing">What is still missing or alpha</h2>
${table(['Area', 'Current boundary'], [
  ['<strong>Web</strong>', 'Long-term support/compatibility promise and a production installer ecosystem are still open.'],
  ['<strong>Container</strong>', 'A general bidirectional action bridge for non-HTTP containers is still missing; automatic migration between private and shared services is not implemented.'],
  ['<strong>Native / system</strong>', 'Native packages are restricted to signed rumahl system apps/services. The native process supervisor hardening, native update/rollback and server-side official-index proof remain open work.'],
  ['<strong>Upstream / RLR</strong>', 'Alpha catalog and signed upstream flow; third-party RLR authoring, compatibility and support promises are early. Guest chrome, window protocol and stream file/drag bridge are partially implemented.'],
  ['<strong>Themes</strong>', 'Independent theme security certification, support rules and full theme revocation are missing.'],
  ['<strong>Trust</strong>', 'Independent security certification, review authority and a stable support promise do not exist.'],
  ['<strong>System updates</strong>', 'Signed A/B bundles, schema backup, explicit restart and rollback are implemented; hardware acceptance is pending.'],
  ['<strong>Installer</strong>', 'Web setup and the flashed UEFI disk image exist; a guided disk installer, supported hardware list, Secure Boot enforcement and full-disk encryption are still missing.'],
])}
${callout('warning', 'These are gaps, not roadmap commitments', 'The list describes what does not exist or is early in this release. It is not a promise that every item will ship, or a support window for any runtime.')}

<h2 id="web">Web — available</h2>
<p>A web app is a signed directory package with a <code>web-asset</code> entrypoint. The shell imports it, publishes the asset tree under the installation root, authorizes a launch lease and hosts the app in a sandboxed iframe without <code>allow-same-origin</code>. Platform features go through <code>rumahl.bridge.v1</code>; the app never receives the shell session token.</p>
${code('json', `{
  "runtime": {
    "kind": "web",
    "entrypoints": [
      { "id": "main", "kind": "web-asset", "path": "index.html" }
    ]
  },
  "lifecycle": "on-demand"
}`, 'web manifest excerpt')}
<p>Web apps can declare <a href="/docs/shell-surfaces/">Shell surfaces</a> for declarative cards or isolated surface frames. Start with <a href="/docs/build-an-app/">Build your first app</a> and the <a href="/docs/guides/">how-to guides</a>.</p>
<h3>Still missing</h3>
<ul>
  <li>A long-term support period and compatibility promise for the web bridge and shell.</li>
  <li>Universal self-service store submission and independent security certification.</li>
</ul>

<h2 id="container">Container — available</h2>
<p>A container app declares either one embedded OCI/Docker image or a stack of digest-pinned registry services. A stack can contain the app plus databases, caches or brokers. A service-only package has no HTTP endpoint when it is a shared provider.</p>
<p>For a multi-service stack, the signed manifest lists <code>runtime.services[]</code>. The supervisor pulls every image by digest, creates the services on the app's private network, starts them in <code>dependsOn</code> order and waits for the single declared HTTP endpoint. Environment, volumes, ports, capabilities, devices and the user are declared per service. <code>secret</code> environment entries are generated once per installation and shared by services that use the same secret name.</p>
<h3 id="container-sharing">Shared service providers</h3>
<p>A service can name a stable <code>serviceKind</code> such as <code>postgresql</code>, <code>valkey</code> or <code>mariadb</code> and set <code>sharing</code> to <code>optional</code> (default) or <code>unsupported</code>. A standalone service package adds a signed <code>app.service</code> block with the kind and an isolation mode:</p>
<ul>
  <li><code>database</code>: the provider creates a separate database and role for each app.</li>
  <li><code>keyspace</code>: the provider gives each app a separate cache keyspace.</li>
</ul>
<p>When the user allows shared services, the supervisor finds a compatible provider of the same kind, binds the consumer service to the provider and injects the connection values. A consumer may require a <code>minVersion</code> or exact <code>fixedVersion</code>; without one the supervisor prefers a running provider, then the newest installed one. Service packages can be installed in several versions side by side. Apps that need a custom image or extension declare <code>sharing: "unsupported"</code> and keep their private service. Existing installations keep the mode they were installed with.</p>
<p>Service packages are normal signed app packages with <code>lifecycle: always-on</code> and no HTTP entrypoint. They appear in the Store as installable service listings and are not launchable windows.</p>
${code('json', `{
  "appId": "service.postgresql",
  "service": { "kind": "postgresql", "isolation": "database" },
  "runtime": {
    "kind": "container",
    "services": [
      {
        "id": "postgres",
        "serviceKind": "postgresql",
        "sharing": "optional",
        "image": "docker.io/library/postgres@sha256:…",
        "environment": [
          { "name": "POSTGRES_USER", "value": "rumahl" },
          { "name": "POSTGRES_PASSWORD", "secret": "admin-password" },
          { "name": "POSTGRES_DB", "value": "rumahl" }
        ],
        "volumes": [{ "name": "data", "path": "/var/lib/postgresql/data" }]
      }
    ],
    "entrypoints": []
  },
  "lifecycle": "always-on"
}`, 'service provider manifest excerpt')}
${code('json', `{
  "runtime": {
    "kind": "container",
    "services": [
      {
        "id": "database",
        "serviceKind": "postgresql",
        "sharing": "optional",
        "sharingEnv": {
          "host": "DB_HOSTNAME",
          "port": "DB_PORT",
          "database": "DB_DATABASE_NAME",
          "user": "DB_USERNAME",
          "password": "DB_PASSWORD"
        },
        "image": "docker.io/library/postgres@sha256:…"
      },
      {
        "id": "app",
        "image": "ghcr.io/example/app@sha256:…",
        "dependsOn": ["database"]
      }
    ],
    "entrypoints": [
      { "id": "main", "kind": "endpoint", "service": "app", "endpoint": "web", "protocol": "http", "port": 8080, "path": "/", "health": "/health" }
    ]
  }
}`, 'consumer service stack manifest excerpt')}
<p>Existing packages that use a standard upstream image are matched by repository or declared <code>serviceKind</code>. A fork with a custom image stays dedicated to the app that ships it unless it has a matching provider.</p>
<ul>
  <li>Launch is authorized for one live account, installation and lease; the app host sets a <code>__Host-</code> launch cookie and redirects to the declared endpoint. Every subsequent app-host request still requires a valid rumahl OS session or a session-bound launch lease, so apps and their ports are not directly reachable without sign-in.</li>
  <li><strong>Container ports:</strong> every known internal container port — manifest <code>ports[]</code>, the declared HTTP endpoint (for example Home Assistant <code>8123</code>) or a user-added custom internal port — gets a dynamic OS host port in <code>20000–29999</code>. A user can optionally add a static host port; dynamic and static mappings are active together. Ports <code>80</code> and <code>443</code> are reserved for rumahl OS. Custom internal ports can be added or removed in the app settings without a manifest change.</li>
  <li><strong>Public unauthenticated access is opt-in:</strong> an app may request it for any port, but the user must approve it; the user can also turn it on or off manually for any port. When enabled, the user chooses all host interfaces or a specific multi-select list. Denied, malformed or missing interface choices fail closed.</li>
  <li>Containers are read-only, non-root, capability-free, <code>no-new-privileges</code>, PID- and memory-limited, with a private data mount.</li>
  <li>Egress is isolated unless the manifest requests a network permission class (<code>com.rumahl.os.network</code>, <code>.private</code>, <code>.internal</code>).</li>
  <li>Activation waits for the declared endpoint and optional health path; an unreachable service is stopped instead of being left running behind a broken route.</li>
  <li><code>always-on</code> services restart with <code>unless-stopped</code>; on-demand apps start on launch and stay stopped after a manual Stop.</li>
  <li>WebSocket traffic is proxied through the same authenticated app host.</li>
  <li>Container HTML gets an injected file picker bridge: standard <code>&lt;input type="file"&gt;</code>, <code>showPicker()</code> and <code>showOpenFilePicker()</code> open the rumahl OS chooser and return one-time files.</li>
  <li>A shared provider cannot be uninstalled while another installation still uses it; there is no general bridge on container origins (host APIs are reached over HTTP).</li>
</ul>
${callout('warning', 'Registry images are pinned, not independently signed', 'The package signature covers the manifest and every declared digest. A registry service image is pulled by its immutable <code>sha256</code> digest, but the image itself is not separately signed. The app-host proxy protects browser routing; it does not make every local process on the device unable to reach the container bridge address.')}
<h3>Still missing</h3>
<ul>
  <li>A general bidirectional action bridge for containers that are not plain HTTP services.</li>
  <li>Automatic migration of an existing installation between private and shared services.</li>
</ul>

<h2 id="native">Native — signed system packages only</h2>
<p>Native is not a general third-party runtime in this release. The manifest validator rejects a <code>native</code> runtime unless the package also declares <code>app.system</code> (<code>"app"</code> or <code>"service"</code>) and is published by <code>com.rumahl</code> / <code>com.rumahl.*</code>. System packages verify against the separate <code>system-trust.json</code>, install once per device through the official Store system path with an administrator/owner, and may use a <code>native-artifact</code> entrypoint with a host-matching ABI.</p>
${code('json', `{
  "publisherId": "com.rumahl",
  "app": {
    "appId": "com.rumahl.streaming",
    "version": "1.0.0",
    "displayName": "rumahl Display Engine",
    "runtime": {
      "kind": "native",
      "entrypoints": [
        { "id": "engine", "kind": "native-artifact", "path": "runtime/engine" }
      ]
    },
    "lifecycle": "always-on",
    "system": "service",
    "providedCapabilities": ["com.rumahl.streaming.v1"]
  }
}`, 'native system service excerpt')}
<ul>
  <li><code>system</code> is <code>"app"</code> or <code>"service"</code>. A system service is background-only, must be <code>always-on</code>, and is hidden from ordinary desktop/launcher grids.</li>
  <li>A system app/service is recorded once per device. The last provider of a required system capability (for example <code>com.rumahl.streaming.v1</code>) cannot be removed while a dependent remains installed.</li>
  <li>Reserved system capabilities cannot be provided by an ordinary package.</li>
  <li>Native packages have no web bridge. Streamed system apps use <code>streamPresentation</code> and the Display Engine instead.</li>
  <li>Native updates/rollback and the full process-supervisor hardening remain open work; container and web updates follow the normal staged path.</li>
</ul>
${callout('warning', 'Native is not a third-party escape hatch', 'Do not plan an ordinary app around the native runtime. The signed system trust chain, <code>com.rumahl</code> publisher restriction and system declaration are hard requirements; a normal app key cannot sign a system package.')}
<h3>Still missing</h3>
<ul>
  <li>A hardened native process supervisor with fixed environment, user, capabilities and restart policy.</li>
  <li>Native update and rollback under the versioned artifact root.</li>
  <li>Server-side proof that a system package came from the official system index.</li>
  <li>Store UI for managing installed system services outside the normal app grid.</li>
</ul>

<h2 id="linux-runtime">rumahl Linux Runtime (upstream / RLR) — alpha</h2>
<p>RLR runs classic graphical Linux applications in isolated per-installation sessions and streams their windows through the rumahl Display Engine. It is a system runtime rather than a normal app SDK. A normal user-visible streamed app is a signed package with a <code>streamPresentation</code>; an upstream package also declares a signed <code>distribution</code> whose vendor source, key fingerprint and executable are verified by the platform.</p>
<ul>
  <li><strong>System components:</strong> the Store lists <code>com.rumahl.linux-runtime</code> (system app) and <code>com.rumahl.streaming</code> (system service, capability <code>com.rumahl.streaming.v1</code>). They are installed once for the device; apps depend on them through <code>requires</code> and required system capabilities.</li>
  <li><strong>Distribution:</strong> <code>distribution.type</code> is <code>bundled</code>, <code>upstream</code> or <code>external</code>. <code>upstream</code> packages name an HTTPS vendor repository, package, key URL, key fingerprint and relative executable; the platform downloads and pins the vendor repo, verifies vendor metadata and extracts the package into a per-installation rootfs.</li>
  <li><strong>Stream presentation:</strong> <code>streamPresentation.appEntrypoint</code> names the container artifact, native system artifact or the stable <code>main</code> entrypoint for upstream apps. Preferences are bounded, not grants.</li>
  <li><strong>Window hosting:</strong> streamed apps use the Display Engine window surface; the guest window protocol reports toplevels/gestures and typed host intents. Guest-owned chrome is used for upstream apps.</li>
  <li><strong>Permissions:</strong> runtime/streamed apps declare <code>com.rumahl.os.background</code> (keep session alive after the last window), network classes, <code>com.rumahl.os.files</code>, <code>com.rumahl.os.clipboard</code> and <code>com.rumahl.os.notification</code> as needed. Clipboard sync is enabled for RLR; file transfers, microphone, camera and printing start disabled.</li>
  <li><strong>Current boundary:</strong> RLR/upstream is alpha. Do not promise stable third-party RLR compatibility or support; web, container or system packages are the supported routes.</li>
</ul>
${callout('warning', 'Do not mix RLR with the web bridge', 'RLR and other streamed apps do not receive <code>rumahl.bridge.v1</code>. Their contract is the stream presentation, Display Engine session/window protocol and stream routes. If you need notifications, settings, capabilities or brokered HTTP for a normal app, choose the web runtime.')}
<p>See <a href="/docs/streams/">Streams, Display Engine and RLR</a> for the complete developer contract and route list.</p>

<h2 id="themes">Themes — distributed through the public store</h2>
<p>RUI theme packages install and run locally: tokens, modes, parameters, code layers and consent are documented in the theme guides. Distributed themes use the same public marketplace as apps: the catalog and storefront are at <code>store.rumahl.com</code>, and downloads and updates resolve to <code>github.com/rumahl/apps</code>.</p>
<p>Local package installation remains for development, offline use and private themes.</p>
<h3>Missing</h3>
<ul>
  <li>Independent theme security certification and a support promise.</li>
  <li>Theme revocation and update rules that match app packages.</li>
</ul>
<p>See <a href="/docs/themes/">Themes</a> and <a href="/docs/themes/packages/">Theme packages</a> for the package workflow.</p>

<h2 id="trust">Trust — signatures, publisher identity and revocation</h2>
<p>Packages are verified against the device trust store: Ed25519 over the exact manifest bytes and SHA-256 over every payload file. System packages use a separate system trust store. The trust store can also revoke a publisher or a signing key.</p>
<ul>
  <li><code>revokedPublishers</code> and <code>revokedKeys</code> are explicit arrays in the trust store. A revoked package cannot be previewed as installable, installed or updated.</li>
  <li>The store can show a GitHub-verified developer identity from <code>developerVerified</code>, including an optional organization membership check. It is an identity annotation, not an independent security certification.</li>
  <li>The platform loads revocations on startup. A matching installed app stays visible for inspection and uninstall, but launch and start are denied. Status remains readable, and an already-running process can still be stopped.</li>
  <li>Changing the trust store requires a platform restart. A malformed configured trust store stops startup instead of silently dropping revocations.</li>
  <li>Theme packages are not covered by package revocation yet.</li>
</ul>
<h3>Missing</h3>
<ul>
  <li>An independent security certification program and review authority.</li>
  <li>A stable support promise with an owner and an expiry policy.</li>
  <li>Revocation and independent certification rules for distributed themes.</li>
</ul>
<p>See <a href="/docs/review/">Review</a>, <a href="/docs/certification/">Certification and trust</a> and <a href="/docs/store/">Store</a> for the current review and store process.</p>

<h2 id="choose">Choosing a runtime</h2>
${table(['If you need…', 'Choose'], [
  ['A signed app with a UI, bridge and local state', 'Web'],
  ['A static app that consumes capabilities or brokered network access', 'Web'],
  ['An always-on HTTP service with or without a container stack', 'Container'],
  ['A shared PostgreSQL, MariaDB or Valkey provider', 'Container service package (always-on, no HTTP endpoint)'],
  ['A rumahl system app/service with a trusted native artifact', 'Native system package (<code>com.rumahl</code> only, separate trust store)'],
  ['A classic Linux GUI application in the alpha catalog', 'Upstream distribution + RLR/Display Engine (alpha)'],
  ['A web app with a desktop companion card or isolated panel', 'Web + <code>surfaces[]</code>'],
  ['A theme for the shell', 'The public store at store.rumahl.com, or a local package'],
])}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-packages/">App packages and manifest</a> — every field and limit.</li>
  <li><a href="/docs/streams/">Streams, Display Engine and RLR</a> — streamed app contract.</li>
  <li><a href="/docs/shell-surfaces/">Shell surfaces</a> — declarative cards and isolated frames.</li>
  <li><a href="/docs/api/">API reference</a> — current routes.</li>
</ul>
</div>`,
};
