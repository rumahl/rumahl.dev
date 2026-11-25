import {icon, pixelIcon} from './ui.mjs';

function card(href, iconName, label, title, body, action) {
  return `<a class="rwds-card content-card docs-start-card" href="${href}">
    <span class="docs-card-icon">${pixelIcon(iconName, 28)}</span>
    <span class="content-area-label">${label}</span>
    <h3>${title}</h3>
    <p>${body}</p>
    <b>${action} ${icon('arrow-right')}</b>
  </a>`;
}

export const reference = {
  title: 'Reference — rumahl.dev',
  description: 'The rumahl OS reference: 72 HTTP routes, the bridge SDK, workspace SDKs, versioned contracts, troubleshooting and the docs changelog.',
  slug: 'reference',
  active: 'reference',
  canonical: '/docs/reference/',
  bodyClass: 'docs',
  layout: 'section',
  content: `<section class="section-hero">
  <div class="section-hero-copy">
    <span class="content-eyebrow">${icon('code')} Reference</span>
    <h1>Every contract in <span class="gradient-text">one place.</span></h1>
    <p class="lead">All 72 routes in the current checkout, the complete <code>rumahl.bridge.v1</code> method surface, the workspace SDKs and the version fields that tie them together.</p>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="/docs/api/">Open the API ${icon('arrow-right')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/bridge-reference/">Bridge SDK</a>
    </div>
    <div class="page-tags">
      <span class="rwds-tag" data-tone="accent">72 routes</span>
      <span class="rwds-tag">Bridge v1</span>
      <span class="rwds-tag">Current checkout</span>
    </div>
  </div>
  <div class="pixel-panel">
    <span class="pixel-panel-grid"></span>
    <span class="pixel-panel-label">reference / contracts</span>
    ${pixelIcon('reference', 152, 'pixel-hero')}
    <span class="pixel-spark spark-one">${pixelIcon('sparkle', 20)}</span>
    <span class="pixel-spark spark-two">${pixelIcon('sparkle', 14)}</span>
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">HTTP and app contracts</span>
      <h2>Call the platform with confidence.</h2>
      <p>Sessions, origins, request limits, response shapes and the app-side bridge all follow the same authorization boundary.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/api/', 'terminal', 'HTTP', 'API reference', 'All 72 routes, grouped by resource and authorization boundary.', 'Open the reference')}
    ${card('/docs/api-guide/', 'reference', 'HTTP', 'HTTP API guide', 'Sessions, limits, request/response examples and status codes.', 'Read the guide')}
    ${card('/docs/bridge-reference/', 'apps', 'Bridge', 'Bridge SDK', 'Handshake, methods, settings, network and capability providers.', 'Open the SDK')}
    ${card('/docs/sdks/', 'package', 'Toolkit', 'SDKs & tools', 'Workspace packages, contracts and the package CLI.', 'Open the toolkit')}
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Compatibility and help</span>
      <h2>Know the version and the failure.</h2>
      <p>Version fields are independent contracts. A failure should point to the boundary that refused it.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/versioning/', 'reference', 'Compatibility', 'Versions & compatibility', 'Package, store, bridge and API versions in one table.', 'Read versions')}
    ${card('/docs/changelog/', 'terminal', 'Docs', 'Changelog', 'Recent changes to the docs, references and the site.', 'Open the changelog')}
    ${card('/docs/troubleshooting/', 'apps', 'Diagnostics', 'Troubleshooting', 'Import, launch, bridge, store and consent failures.', 'Troubleshoot')}
    ${card('/docs/contributing/', 'platform', 'Project', 'Contributing', 'Repository boundaries, checks and review expectations.', 'Contribute')}
  </div>
</section>

<section class="docs-section-body">
  <div class="callout-next">
    <div>
      <span class="content-eyebrow">Next</span>
      <h2>Build the app, then publish it.</h2>
      <p>The reference is only useful when it points back to the product path. Apps and Stores are the two main ones.</p>
    </div>
    <a class="rwds-button" data-variant="primary" href="/docs/apps/">Go to Apps ${icon('arrow-right')}</a>
  </div>
</section>`,
};
