import {callout, code, table} from './ui.mjs';

export const runtimeKinds = {
  title: 'Runtime kinds — rumahl.dev',
  description: 'What web, container and native apps can do today, what the package contract requires and where the current implementation stops.',
  slug: 'runtime-kinds',
  active: 'runtime-kinds',
  canonical: '/docs/runtime-kinds/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Runtime kinds</span></div>
<p class="eyebrow">Apps · runtimes</p>
<h1>Web, container, native.</h1>
<p class="doc-lead">The manifest has three runtime kinds, but they are not equally usable today. This page states exactly what the current implementation supports so nobody plans around a contract that stops at the package boundary.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 25 November 2026</span><span>Current working tree</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Short answer', 'A web app and a RUI theme can be built end-to-end from this documentation today. A container package can be prepared and validated, but the current shell does not complete a container launch. A native app cannot be installed or launched at all: the validator rejects it because the native trust policy is not available.')}
<h2 id="status">Status at a glance</h2>
${table(['Runtime', 'Package', 'Install / launch', 'Use it today?'], [
  ['<code>web</code>', 'Signed directory package with a <code>web-asset</code> entrypoint', 'Import, launch lease, sandboxed iframe, bridge', '<strong>Yes</strong> — current developer path'],
  ['<code>container</code>', 'Signed package with a <code>container-artifact</code> and endpoint entrypoints', 'Import/staging exists; the current shell launch path is web-only', '<strong>Not end-to-end</strong> — prepare and test against the contract'],
  ['<code>native</code>', 'Declared in core with an <code>endpoint</code>', 'Rejected by the validator: native trust policy is not available', '<strong>No</strong> — do not publish a native install flow'],
])}
${callout('important', 'A manifest is not a launch promise', 'The package validator accepts a container manifest, but that does not mean the current shell can launch the container app. A native manifest is rejected outright until a trust policy exists.')}

<h2 id="web">Web runtime</h2>
<p>This is the supported path for the current developer build. The app is published under the installation asset root and served from an isolated app origin. The iframe uses <code>sandbox="allow-scripts"</code> without <code>allow-same-origin</code>.</p>
${code('json', `{
  "runtime": {
    "kind": "web",
    "entrypoints": [
      { "id": "main", "kind": "web-asset", "path": "index.html" }
    ]
  },
  "lifecycle": "on-demand"
}`, 'manifest excerpt')}
<p>Start with <a href="/docs/build-an-app/">Build your first app</a>. It covers signing, import, launch, settings, capability delivery and denial tests.</p>

<h2 id="container">Container runtime</h2>
<p>The package format and core runtime contracts describe a container artifact plus an endpoint. A container can have an <code>always-on</code> lifecycle; a web app cannot. OIDC clients for containers are confidential, not public.</p>
${code('json', `{
  "runtime": {
    "kind": "container",
    "entrypoints": [
      {
        "id": "service",
        "kind": "container-artifact",
        "path": "runtime/server.oci"
      },
      {
        "id": "main",
        "kind": "endpoint",
        "endpoint": "web"
      }
    ]
  },
  "lifecycle": "always-on",
  "connectors": [
    { "target": "nextcloud", "entrypoint": "service" }
  ]
}`, 'manifest excerpt')}
<p>A connector must reference a container-artifact entrypoint in the same app. A connector bundle is not an arbitrary executable attached to a web manifest.</p>
<h3>What exists</h3>
<ul>
  <li>Manifest parsing and validation for container artifacts and endpoint entrypoints.</li>
  <li>Package signing and SHA-256 payload authentication.</li>
  <li>Runtime supervisor contracts and staging of a container image reference.</li>
  <li>Connector bundles and confidential OIDC client registration.</li>
</ul>
<h3>What does not exist yet</h3>
<ul>
  <li>An end-user launch path for container apps through the current shell.</li>
  <li>Container web proxies, networked app backends and a general app bridge for non-web runtimes.</li>
  <li>A public container app catalog and general self-service installation.</li>
</ul>
${callout('warning', 'Do not ship a container tutorial as “launch this now”', 'The contract is real, but the current shell does not complete the launch. Use container packages for contract testing and image integration until the runtime path is documented as available.')}

<h2 id="native">Native runtime</h2>
<p>Native apps are defined in core with an endpoint, but installation is rejected by the validator. The required native runtime trust policy is not available. There is no supported way to install, launch or distribute a native app from this documentation today.</p>
${code('text', `validator:
  RuntimeKind::Native
    → NativeRuntimeUnsupported
  "native runtime installation requires a trust policy
   that is not available"`, 'validator result')}
<p>A native package can be useful as a design and contract exercise, but do not present it as installable. A native trust policy needs an explicit decision about identity, signing, capabilities and host access before any install path is added.</p>

<h2 id="choose">Choosing a runtime</h2>
${table(['If you need…', 'Choose'], [
  ['A signed app with a UI and local state today', 'Web'],
  ['A static app that consumes capabilities or broker network access', 'Web'],
  ['An always-on service or connector bundle', 'Container contract — not launchable end-to-end yet'],
  ['Direct host integration', 'Not available through an app; use an isolated platform service by design'],
])}

<h2 id="missing">What is still missing</h2>
<p>The three runtime tags describe packaging and launch support, not the whole product. A web app is the only app runtime that works end-to-end today; themes are also available, but only as local packages.</p>
${table(['Area', 'What exists', 'What is missing'], [
  ['<strong>Web</strong>', 'Signed web package, import, launch lease, sandboxed iframe and bridge', 'Production installer, stable update channel, public app catalog and a support window'],
  ['<strong>Container</strong>', 'Manifest, signing, image staging and supervisor contracts', 'End-user launch path, container web proxy, networked backend, general bridge and public catalog'],
  ['<strong>Native</strong>', 'Core runtime type and endpoint declaration', 'Native trust policy, validator acceptance, install, launch and distribution'],
  ['<strong>Themes</strong>', 'Local theme package, RUI tokens, modes, parameters and install', 'Public theme marketplace and general third-party distribution'],
  ['<strong>Trust</strong>', 'Signed packages, publisher identity and publisher review', 'Certification program, review authority, revocation policy and a stable support promise'],
])}
${callout('important', 'Availability depends on the path', '“Web · available” means the developer path in this checkout, not a production OS install. “Themes · available” means local installation, not a public marketplace. Do not turn either label into a support promise.')}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-packages/">App packages and manifest</a> — every field and limit.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — what the current shell launches.</li>
  <li><a href="/docs/api/">API reference</a> — runtime, package and launch routes.</li>
</ul>
</div>`,
};
