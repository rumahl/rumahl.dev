import {callout, code, pixelScene, table} from './ui.mjs';

export const appPackages = {
  title: 'App packages and manifest — rumahl.dev',
  description: 'The signed app package, manifest fields, runtime kinds, settings, permissions and the signing CLI.',
  slug: 'app-packages',
  active: 'app-packages',
  canonical: '/docs/app-packages/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>App packages</span></div>
<p class="eyebrow">Apps · package contract</p>
<h1>App packages and manifest.</h1>
<p class="doc-lead">An app is a signed directory package. The manifest is the contract; the signature covers the exact manifest bytes and every payload file is authenticated.</p>
<div class="doc-meta"><span>22 min read</span><span>Updated 31 December 2026</span><span>Package format v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="boundary">The package boundary</h2>
<p>The importer never trusts manifest paths or host directories. It verifies the detached Ed25519 signature, authenticates each payload file with SHA-256, rejects unknown manifest fields and only then publishes the verified assets or stages a container image reference.</p>
<p>The complete field-by-field reference is below; the end-to-end build and signing flow is in <a href="/docs/build-an-app/">Build your first app</a>.</p>
${table(['Limit', 'Value'], [
  ['Manifest filename', '<code>package.json</code>'],
  ['Manifest size', '1 MiB'],
  ['Payload files', '2,048 maximum'],
  ['Single file', '64 MiB maximum'],
  ['Total payload', '256 MiB maximum'],
  ['Unknown fields', 'Rejected'],
])}
${callout('warning', 'Public assets only', 'The published web tree must contain public assets only. Never put keystores, credentials, source maps with secrets or local databases inside the installed payload.')}

<h2 id="local-assets">Bundle what the app can serve locally</h2>
<p>The installed package is the app’s asset root. A web app should render its own interface from that tree: HTML, CSS, JavaScript, fonts, icons, images and default copy. A CDN request is not part of the installation and can change or disappear after the package was signed.</p>
${table(['Asset', 'Bundle it', 'Avoid'], [
  ['CSS and JavaScript', 'Local files such as <code>./ui.css</code>, <code>./app.js</code> or local chunks', 'CDN links, remote <code>@import</code> or a third-party script tag'],
  ['Fonts', 'Bundled WOFF2 with <code>@font-face</code>, or a system stack', 'Google Fonts, a remote font stylesheet or a hotlinked font file'],
  ['Icons and images', 'Local SVG, PNG, WebP or AVIF under <code>./media/</code>', 'Remote icon sets, hotlinked screenshots or image CDNs'],
  ['Default copy and data', 'Bundled JSON or constants required to render the first screen', 'A remote config fetch before the app can start'],
  ['Live data', 'Brokered network with explicit origin consent', 'Using the network for the app shell, fonts or analytics'],
])}
${code('html', `<!-- Don't: third-party requests before the app can render -->
<link rel="stylesheet" href="https://cdn.example/ui.css">
<style>
  @import url("https://fonts.example/inter.css");
</style>
<script src="https://cdn.example/chart.js"></script>
<img src="https://cdn.example/hero.png" alt="">`, "don't: remote UI assets")}
${code('html', `<!-- Do: every asset ships in the signed package -->
<link rel="stylesheet" href="./ui.css">
<style>
  @font-face {
    font-family: "Inter";
    src: url("./fonts/inter.woff2") format("woff2");
    font-display: swap;
  }
</style>
<script src="./chart.js" defer></script>
<img src="./media/hero.png" alt="Notes overview">`, 'do: signed package assets')}
${callout('note', 'Relative paths stay inside the package', 'An absolute URL is a network dependency. Use paths relative to the app asset root and include every referenced file in <code>files[]</code> with its digest.')}
<p>Bundling also keeps the release deterministic: the signature covers the bytes the user runs, the app starts offline and there is no silent third-party update between signing and launch.</p>

<h3 id="external-services">Label external services and accounts</h3>
<p>Some apps genuinely need a remote service, a server address or an account. That is allowed; hiding it is not. The listing summary or description and the app must say which feature needs the dependency and what remains possible without it.</p>
<figure class="doc-illustration">
  ${pixelScene('externalAccount', 420)}
  <figcaption><span>Local features</span><span>Account-gated features</span></figcaption>
</figure>
${table(['Disclose', 'What to write'], [
  ['Service or provider', 'Name the service and whether the user supplies the server URL.'],
  ['Feature', 'List every feature that needs it: sync, sharing, live data or device control.'],
  ['Works without', 'List the local features that still work: editing, search, export or settings.'],
  ['Does not work', 'State the exact limits: no sync, no sharing, no multi-device access.'],
  ['Account', 'Say whether an account is required, optional or only needed for one feature.'],
  ['Data destination', 'Say what leaves the device and which server receives it.'],
])}
${code('text', `Notes

Local notes, search and export work without an account.

Requires: Nextcloud account and server URL for two-way sync and sharing.
Without it: notes stay on this device; sync, sharing and multi-device access are unavailable.`, 'listing disclosure')}
<p>Use the same three lines in the listing and in the app. Do not replace them with a vague “cloud features” claim.</p>
${table(['Feature', 'Without the external account'], [
  ['Local note editing and search', 'Works'],
  ['Export to a local file', 'Works'],
  ['Two-way sync', 'Requires Nextcloud'],
  ['Sharing and multi-device access', 'Requires Nextcloud'],
])}
${callout('warning', 'Use listing text and the app UI, not an unknown manifest field', 'The manifest parser rejects unknown fields. There is no documented manifest field for an external account. Put the disclosure in the existing listing summary or description and in the app before sign-in; keep the package manifest valid.')}
<p>In the app, show the same disclosure before the first sign-in or connection attempt and keep the local path usable. Do not put a sign-in wall in front of features that work without an account.</p>

<h2 id="runtime">Runtime kinds</h2>
${table(['Kind', 'Entrypoint', 'Current behaviour'], [
  ['<code>web</code>', '<code>web-asset</code>', 'Published under the installation asset root and hosted in a sandboxed iframe with the bridge'],
  ['<code>container</code>', '<code>container-artifact</code>, <code>endpoint</code> or <code>runtime.services[]</code>', 'Embedded image or digest-pinned registry service stack, per-app network, app-host proxy; lifecycle <code>on-demand</code> or <code>always-on</code>'],
  ['<code>native</code>', '<code>native-artifact</code> with <code>abi</code>', 'Signed system app/service only (<code>app.system</code>, <code>com.rumahl</code> publisher, system trust store); ordinary apps are rejected'],
  ['<code>upstream</code>', '<code>runtime.kind: "upstream"</code> plus <code>distribution</code> and optional <code>streamPresentation</code>', 'Signed vendor distribution downloaded and extracted into a per-installation rootfs for RLR/Display Engine; alpha'],
])}
<p>This guide uses the web runtime for the first examples. Container apps can use one embedded image or a registry service stack. Native packages are restricted to signed system apps/services; ordinary native apps are not accepted. App and theme packages are distributed through the public store at <code>store.rumahl.com</code>; independent security certification and support programs are separate. See <a href="/docs/runtime-kinds/">Runtime kinds</a> and <a href="/docs/streams/">Streams &amp; RLR</a>.</p>

<h2 id="services">Container service stacks and sharing</h2>
<p>A container package can declare <code>runtime.services[]</code> instead of one embedded <code>container-artifact</code>. Each service has a stable id, a digest-pinned image and optional environment, volumes, dependencies, ports, capabilities, devices, sysctls, network, user, read-only root filesystem and command. The stack still declares at most one HTTP endpoint, and a service-only package can have none.</p>
${table(['Service field', 'Purpose'], [
  ['<code>id</code>', 'Stable lowercase service id used by entrypoints and <code>dependsOn</code>.'],
  ['<code>image</code>', 'Immutable registry reference with an <code>@sha256:</code> digest.'],
  ['<code>serviceKind</code>', 'Stable upstream kind, for example <code>postgresql</code>, <code>valkey</code> or <code>minio</code>.'],
  ['<code>sharing</code>', '<code>optional</code> (default) or <code>unsupported</code> for an app that needs its private service.'],
  ['<code>sharingEnv</code>', 'Environment names a shared provider fills in: host, port, database, user and password.'],
  ['<code>minVersion</code>', 'Optional minimum provider version, for example <code>17.0.0</code>.'],
  ['<code>fixedVersion</code>', 'Optional exact provider version, for example <code>19.0.0</code>. Mutually exclusive with <code>minVersion</code>.'],
  ['<code>environment[]</code>', 'Literal value or a per-installation <code>secret</code> name.'],
  ['<code>volumes[]</code>', 'Stable data name and absolute container path.'],
  ['<code>dependsOn[]</code>', 'Start-order dependencies inside the stack.'],
  ['<code>ports[]</code>', 'Optional loopback-published ports for a service inside the stack; external LAN access goes through the app host.'],
  ['<code>capabilities[]</code>, <code>devices[]</code>, <code>sysctls[]</code>', 'Small allowlisted privileges for a specific service.'],
  ['<code>runtime.ports[]</code>', 'Declares an internal container port and an optional requested host-port hint (<code>{container, host, protocol?}</code>). rumahl OS assigns each container port a dynamic host port in <code>20000–29999</code>; users can add a static host port or custom internal ports in Settings. Ports 80/443 stay reserved. Host network cannot publish ports.'],
  ['<code>user</code>, <code>network</code>, <code>readOnlyRootfs</code>, <code>command[]</code>', 'Per-service runtime identity, network mode, root filesystem and command arguments.'],
])}
<p>An <code>endpoint</code> entrypoint names a <code>service</code> and <code>endpoint</code>, and may add <code>protocol: "http"</code>, <code>port</code>, <code>path</code> and <code>health</code>. A stack may declare at most one HTTP endpoint; a service-only provider has none. Registry services cannot also ship payload files.</p>
${code('json', `"runtime": {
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
      "image": "docker.io/library/postgres@sha256:…",
      "volumes": [{ "name": "data", "path": "/var/lib/postgresql/data" }]
    },
    {
      "id": "app",
      "image": "ghcr.io/example/app@sha256:…",
      "dependsOn": ["database"],
      "volumes": [{ "name": "data", "path": "/data" }]
    }
  ],
  "entrypoints": [
    { "id": "main", "kind": "endpoint", "service": "app", "endpoint": "web", "port": 8080, "path": "/" }
  ]
}`, 'multi-service manifest excerpt')}
<p>A standalone service package marks itself as a provider with <code>app.service</code>. It has no HTTP entrypoint and is installed as an always-on service:</p>
${code('json', `"app": {
  "appId": "service.postgresql",
  "version": "17.12.0",
  "displayName": "PostgreSQL",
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
<p><code>isolation</code> is <code>database</code> for a server that gives each app its own database and role, or <code>keyspace</code> for a cache that gives each app its own namespace. The Store lists service packages as installable services; the OS never launches them as app windows.</p>
${callout('important', 'Sharing is a user choice, with an app opt-out', 'An app that can run against a shared provider leaves <code>sharing</code> at <code>optional</code> and maps its connection variables in <code>sharingEnv</code>. The user decides at install whether to reuse a provider or keep a private copy. Apps that need a custom image, extension or pinned fork set <code>sharing: "unsupported"</code>. Existing installations keep the mode they were installed with.')}
<p>A consumer can also constrain the provider version. <code>fixedVersion</code> requires exactly that release; <code>minVersion</code> accepts that release or newer. Both are optional and mutually exclusive. Service packages can be installed in several versions next to each other, so PostgreSQL 17, 18 and 19 can coexist. The supervisor prefers a running provider that satisfies the constraint, then the newest installed one. With no constraint it prefers the newest running provider, then the newest installed provider, and the store offers the newest release when nothing is installed yet.</p>
<p>The supervisor connects the provider to the consumer network, injects the connection values and provisions an isolated database/role or cache keyspace. A provider cannot be uninstalled while another installation uses it. The runtime page has the full lifecycle and status matrix.</p>

<h2 id="manifest">Manifest fields</h2>
${table(['Field', 'Purpose'], [
  ['<code>formatVersion</code>', 'Package format version; must be <code>1</code>.'],
  ['<code>publisherId</code>', 'Publisher identity used by the trust store.'],
  ['<code>app.appId</code>', 'Stable app identity.'],
  ['<code>app.version</code>', 'App version, independent of the package format.'],
  ['<code>app.displayName</code>', 'Display title, 1–120 characters after trimming.'],
  ['<code>app.runtime</code>', 'Runtime kind, entrypoints and optional <code>services[]</code>.'],
  ['<code>app.runtime.entrypoints[]</code>', '<code>web-asset</code>, <code>container-artifact</code>, <code>endpoint</code> or <code>native-artifact</code> (system packages only).'],
  ['<code>app.runtime.services[]</code>', 'Container service stack; required for registry images and multi-service apps.'],
  ['<code>app.service</code>', 'Standalone shared service provider: kind and <code>database</code>/<code>keyspace</code> isolation.'],
  ['<code>app.system</code>', 'Optional <code>app</code> or <code>service</code>; only <code>com.rumahl</code>/<code>com.rumahl.*</code>; native and reserved system capabilities require it.'],
  ['<code>app.lifecycle</code>', '<code>on-demand</code> or <code>always-on</code>; always-on requires container or native system runtime.'],
  ['<code>app.permissions[]</code>', 'Requested permissions with id, allowed scope, <code>required</code> and optional <code>reason</code>.'],
  ['<code>app.providedCapabilities[]</code>', 'Operations the app can serve through the bridge; reserved system capabilities need system declaration.'],
  ['<code>app.settings[]</code>', 'Manifest-declared settings: <code>text</code>, <code>number</code>, <code>boolean</code>, <code>select</code>, <code>secret</code>; optional <code>env</code> and plain <code>default</code>.'],
  ['<code>app.connectors[]</code>', 'External service target plus container entrypoint.'],
  ['<code>app.surfaces[]</code>', 'Up to four shell surfaces (declarative card or isolated web frame). See <a href="/docs/shell-surfaces/">Shell surfaces</a>.'],
  ['<code>app.streamPresentation</code>', 'Optional streamed presentation: entrypoint, size/fps preferences and minimum engine version. See <a href="/docs/streams/">Streams</a>.'],
  ['<code>app.distribution</code>', 'Signed provenance for <code>bundled</code>, <code>upstream</code> or <code>external</code> vendor software.'],
  ['<code>app.icon</code> / <code>app.iconPath</code>', 'Optional app icon for the launcher, desktop and installed-app surfaces. Value is an inline <code>data:image/…;base64</code> URL or a package-relative file path; icon files in a signed package must be listed in <code>files[]</code>.'],
  ['<code>app.storeIcon</code> / <code>app.storeIconPath</code>', 'Optional separate App Store listing icon. If only one icon is supplied (one role or a conventional icon file), both the app and App Store use the same icon.'],
  ['<code>icon</code>, <code>iconPath</code>, <code>storeIcon</code>, <code>storeIconPath</code>', 'Optional top-level compatibility aliases for the same two roles; app-scoped fields take precedence.'],
  ['<code>files[]</code>', 'Path, size and SHA-256 digest for every payload file.'],
])}
<p>Artwork hints are part of the manifest contract and are preserved by <code>rumahl-package sign</code>; unknown fields are still rejected. The parser accepts exactly these camelCase artwork field names. Icon files must be listed in <code>files[]</code> in signed packages (every payload file is verified), while inline <code>data:image/…;base64</code> icons need no payload file. An app icon and a Store icon may differ; if only one is given, both surfaces use it. Resolved icons are cached on the device and replaced or cleared when the app is updated.</p>
${callout('note', 'Not package-manifest fields', 'Database declarations and OIDC client declarations exist in the core platform for first-party/system resources, but the v1 package manifest parser does not accept <code>databases</code>, <code>oidc</code> or <code>eventSubscriptions</code>. Do not put them in a package template.')}

<h2 id="permissions">Permissions, capabilities and settings</h2>
<p>A permission request declares what the app needs. The platform decides whether it is granted. A capability is a named operation an app provides to other apps. Requesting a capability is not a grant; providing one is not a contribution.</p>
${code('json', `"permissions": [
  { "id": "com.rumahl.os.window", "scope": "user-own", "required": true },
  { "id": "com.rumahl.os.settings", "scope": "app-private", "required": true },
  { "id": "com.rumahl.os.network", "scope": "user-selected", "required": true }
],
"settings": [
  { "key": "server.url", "title": "Server address", "type": "text", "required": true },
  { "key": "server.token", "title": "Access token", "type": "secret", "required": true }
]`, 'manifest excerpt')}
<p>A <code>secret</code> is a write-only setting kind. It is encrypted at rest; the read shape reports only that the secret is configured. Plain values are validated against the manifest kind. An optional <code>env</code> maps a non-secret setting to a container environment variable; optional <code>default</code> is a signed plain default (text up to 4096 bytes, number, boolean or select value). Secrets cannot declare a default or <code>options</code>.</p>
${callout('important', 'Installation is not consent', 'Installing an app does not grant network origins or personal file access. The current account and session must approve the exact origin or resource.')}

<h2 id="streams-surfaces">Shell surfaces, streaming and system packages</h2>
<p>These optional signed blocks extend the same manifest:</p>
${code('json', `{
  "appId": "com.example.clock",
  "surfaces": [
    {
      "id": "com.example.clock.desktop",
      "slot": "both",
      "kind": "companion",
      "size": "medium",
      "placement": "bottom-right",
      "tone": "accent",
      "icon": "pulse",
      "entrypoint": "main"
    }
  ]
}`, 'surface declaration')}
${code('json', `{
  "appId": "com.example.streamdemo",
  "runtime": {
    "kind": "container",
    "entrypoints": [
      { "id": "desktop", "kind": "container-artifact", "path": "runtime/server.oci" }
    ]
  },
  "streamPresentation": {
    "appEntrypoint": "desktop",
    "preferredSize": { "width": 1280, "height": 720 },
    "preferredFrameRate": 30,
    "minEngineVersion": "1.0.0"
  }
}`, 'stream presentation')}
${code('json', `{
  "appId": "com.rumahl.streaming",
  "publisherId": "com.rumahl",
  "runtime": {
    "kind": "native",
    "entrypoints": [
      { "id": "engine", "kind": "native-artifact", "path": "runtime/engine", "abi": "aarch64-unknown-linux-gnu" }
    ]
  },
  "system": "service",
  "lifecycle": "always-on",
  "providedCapabilities": ["com.rumahl.streaming.v1"]
}`, 'native system service')}
${code('json', `{
  "appId": "com.rumahl.chrome",
  "runtime": { "kind": "upstream", "entrypoints": [] },
  "streamPresentation": { "appEntrypoint": "main" },
  "distribution": {
    "type": "upstream",
    "redistribution": false,
    "source": "https://dl.google.com/linux/chrome/deb/",
    "package": "google-chrome-stable",
    "terms": "https://www.google.com/chrome/terms/",
    "key": "https://dl.google.com/linux/linux_signing_key.pub",
    "keyFingerprint": "…40 hex…",
    "executable": "opt/google/chrome/google-chrome"
  }
}`, 'signed upstream distribution')}
<p>Surface details and frame rules are in <a href="/docs/shell-surfaces/">Shell surfaces</a>. Streamed presentations and RLR/upstream boundaries are in <a href="/docs/streams/">Streams &amp; RLR</a>; system package trust rules are in <a href="/docs/runtime-kinds/#native">Runtime kinds</a>.</p>

<h2 id="sign">Sign and verify</h2>
<p>Download the standalone <a href="https://github.com/rumahl/rumahl-package/releases/tag/rumahl-package-v0.1.0"><code>rumahl-package</code></a> binary and verify its checksum (x86_64 and aarch64 Linux; no Rust toolchain needed), or build it from a checkout. The tool preserves the complete supported manifest when it signs.</p>
${code('bash', `# Linux x86_64; use rumahl-package-linux-aarch64 on ARM64
curl --fail --location --output rumahl-package-linux-x86_64 \\
  https://github.com/rumahl/rumahl-package/releases/download/rumahl-package-v0.1.0/rumahl-package-linux-x86_64
curl --fail --location --output SHA256SUMS \\
  https://github.com/rumahl/rumahl-package/releases/download/rumahl-package-v0.1.0/SHA256SUMS
sha256sum --check SHA256SUMS --ignore-missing
chmod +x rumahl-package-linux-x86_64
mv rumahl-package-linux-x86_64 rumahl-package

./rumahl-package keygen \\
  --key-id com.example-2026-1 \\
  --publisher com.example \\
  --keystore keys/example.json

./rumahl-package sign \\
  --package dist/notes \\
  --manifest manifest.template.json \\
  --keystore keys/example.json

./rumahl-package verify \\
  --package dist/notes \\
  --trust-store trust.json`, 'shell')}
<p>Keep the private key out of the package and the repository. Verification is a build and import gate; it is not a claim that the app’s behaviour is safe. To publish under your own publisher identity, follow <a href="/docs/publisher-signing/">Publisher signing</a> to create and register the public key.</p>

<h2 id="import">Import and uninstall</h2>
<p>A signed package can also be zipped and installed locally as a custom app from <strong>Store → Installed Apps → Install ZIP</strong>; an unsigned ZIP requires explicit consent and cannot declare a system package. See <a href="/docs/custom-apps/">Custom apps and local ZIP installs</a>.</p>
${table(['Route', 'Purpose'], [
  ['<code>POST /api/v1/shell/apps/import</code>', 'Import a verified package'],
  ['<code>GET /api/v1/shell/apps</code>', 'Session-filtered catalog'],
  ['<code>POST /api/v1/shell/apps/{id}/launch</code>', 'Authorize launch and return a lease'],
  ['<code>DELETE /api/v1/shell/apps/{id}</code>', 'Uninstall an app'],
])}
<p>Uninstall revokes the app’s grants and network consents and removes its runtime resources. Databases are retained in inaccessible storage; physical deletion is a separate purge policy.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/build-an-app/">Build your first app</a> — the complete tutorial.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — what happens after import.</li>
  <li><a href="/docs/api/">API reference</a> — routes and enforcement.</li>
</ul>
</div>`,
};
