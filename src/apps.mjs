import {callout, icon, pixelIcon} from './ui.mjs';

function card(href, iconName, label, title, body, action) {
  return `<a class="rwds-card content-card docs-start-card" href="${href}">
    <span class="docs-card-icon">${pixelIcon(iconName, 28)}</span>
    <span class="content-area-label">${label}</span>
    <h3>${title}</h3>
    <p>${body}</p>
    <b>${action} ${icon('arrow-right')}</b>
  </a>`;
}

export const apps = {
  title: 'Apps — rumahl.dev',
  description: 'Build, package, host and connect apps for rumahl OS: signed web packages, the bridge, permissions, settings and local services.',
  slug: 'apps',
  active: 'apps',
  canonical: '/docs/apps/',
  bodyClass: 'docs',
  layout: 'section',
  content: `<section class="section-hero">
  <div class="section-hero-copy">
    <span class="content-eyebrow">${icon('package')} Apps</span>
    <h1>Build apps for <span class="gradient-text">rumahl.</span></h1>
    <p class="lead">Package a web app, sign it, connect the bridge and use explicit permissions, APIs and SDKs. Apps run as isolated guests; the platform stays the host.</p>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="/docs/build-an-app/">Start building ${icon('arrow-right')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/app-packages/">App packages</a>
    </div>
    <div class="page-tags">
      <span class="rwds-tag" data-tone="accent">Web · available</span>
      <span class="rwds-tag">Bridge v1</span>
      <span class="rwds-tag">Signed packages</span>
    </div>
  </div>
  <div class="pixel-panel">
    <span class="pixel-panel-grid"></span>
    <span class="pixel-panel-label">apps / web runtime</span>
    ${pixelIcon('apps', 152, 'pixel-hero')}
    <span class="pixel-spark spark-one">${pixelIcon('sparkle', 20)}</span>
    <span class="pixel-spark spark-two">${pixelIcon('sparkle', 14)}</span>
  </div>
</section>

<section class="docs-section-body">
  ${callout('note', 'New to rumahl apps?', 'Start with <a href="/docs/quickstart/">Local setup</a>, then follow <a href="/docs/build-an-app/">Build your first app</a>. You do not need to read the API or bridge reference before your first package works.')}
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Build and host</span>
      <h2>From a folder to a running app.</h2>
      <p>The web runtime is the supported end-to-end path today: signed package, isolated iframe, short-lived lease and the bridge.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/build-an-app/', 'apps', 'Tutorial', 'Build your first app', 'From an empty folder to a signed, launchable web app.', 'Start the tutorial')}
    ${card('/docs/app-packages/', 'package', 'Contract', 'App packages & manifest', 'Every field, limit, entrypoint, permission and digest.', 'Read the package contract')}
    ${card('/docs/app-hosting/', 'platform', 'Runtime', 'Hosting & bridge', 'Catalog, launch authority, leases, isolation and the bridge.', 'Read the hosting contract')}
    ${card('/docs/app-lifecycle/', 'terminal', 'Operations', 'Lifecycle & data', 'Install journal, databases, secrets and uninstall order.', 'Read the lifecycle')}
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Connect and secure</span>
      <h2>Give the app only what it needs.</h2>
      <p>Permissions, settings, brokered network access and capabilities keep the app inside a known boundary.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/permissions/', 'reference', 'Platform', 'Permissions & capabilities', 'Scopes, grants, consent and app-to-app calls through the platform.', 'Read the model')}
    ${card('/docs/integrations/', 'platform', 'Integration', 'Connect a service', 'Connectors, OIDC, settings and user-approved network origins.', 'Read the integration model')}
    ${card('/docs/runtime-kinds/', 'package', 'Status', 'Runtime kinds', 'What web, container and native apps can do today.', 'Check runtime support')}
    ${card('/docs/bridge-reference/', 'terminal', 'Reference', 'Bridge SDK', 'Handshake, methods, settings, network and providers.', 'Open the SDK reference')}
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">API & SDK</span>
      <h2>Build against the platform.</h2>
      <p>Apps is also the home of the HTTP API, bridge SDK and versioned contracts.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/api/', 'terminal', 'HTTP', 'API reference', 'All 72 routes, grouped by resource and authorization boundary.', 'Open the API reference')}
    ${card('/docs/api-guide/', 'reference', 'HTTP', 'HTTP API guide', 'Sessions, limits, request/response examples and status codes.', 'Read the API guide')}
    ${card('/docs/sdks/', 'package', 'Toolkit', 'SDKs & tools', 'Workspace packages, bridge client, contracts and the package CLI.', 'Open the toolkit')}
    ${card('/docs/versioning/', 'reference', 'Compatibility', 'Versions & compatibility', 'Package, store, bridge and API versions in one table.', 'Read versions')}
  </div>
</section>

<section class="docs-section-body">
  <div class="callout-next">
    <div>
      <span class="content-eyebrow">Next</span>
      <h2>Ready to distribute?</h2>
      <p>Stores publish the signed packages you build here. The OS Store frontend stays the same for every source.</p>
    </div>
    <a class="rwds-button" data-variant="primary" href="/docs/stores/">Go to Stores ${icon('arrow-right')}</a>
  </div>
</section>`,
};
