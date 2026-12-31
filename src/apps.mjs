import {rulesSection} from './rules.mjs';
import {callout, icon, pixelIcon, pixelScene} from './ui.mjs';

function card(href, iconName, label, title, body, action) {
  return `<a class="rwds-card content-card docs-start-card" href="${href}">
    <span class="docs-card-icon">${pixelIcon(iconName, 28)}</span>
    <span class="content-area-label">${label}</span>
    <h3>${title}</h3>
    <p>${body}</p>
    <b>${action} ${icon('arrow-right')}</b>
  </a>`;
}

const appRules = {
  scene: 'apps',
  title: 'Rules for apps.',
  lead: 'An app is a guest. It owns its interface, but the platform owns identity, data and the decision to launch. These rules keep the package honest and the app useful when the network is not.',
  dos: [
    {icon: 'package', text: 'Sign the exact manifest bytes and authenticate every payload file with SHA-256.'},
    {icon: 'shield', text: 'Request the smallest permission set; handle denial as a normal state, not an error.'},
    {icon: 'plug', text: 'Use the bridge for platform data, secrets and network access instead of reaching around it.'},
    {icon: 'browser', text: 'Test import, launch, denial, update and uninstall against a clean profile.'},
    {icon: 'platform', text: 'State the runtime kind honestly: web and container apps are available; native is reserved for signed rumahl system packages; upstream/RLR is alpha.'},
    {icon: 'file', text: 'Bundle CSS, JavaScript, fonts, icons, images and default copy; render from relative paths.'},
    {icon: 'account', text: 'Label an external account or service, the feature it powers and what still works without it.'},
    {icon: 'check', text: 'Keep local features usable when an optional service or account is unavailable.'},
  ],
  donts: [
    {icon: 'warning', text: 'Ship a host directory or an unsigned manifest and expect the platform to infer trust.'},
    {icon: 'lock', text: 'Read or relay the shell session from inside an app frame.'},
    {icon: 'settings', text: 'Ask for a broad permission because it makes the demo shorter.'},
    {icon: 'link', text: 'Depend on another app’s internal URL or storage instead of a declared capability.'},
    {icon: 'warning', text: 'Hide a failed verification step or leave the developer listener reachable beyond loopback.'},
    {icon: 'platform', text: 'Promise an independent security certification or a support window that does not exist, or present a custom storefront as the official store.rumahl.com frontend.'},
    {icon: 'cloudOff', text: 'Load UI assets from a CDN or hotlink fonts, icons and images.'},
    {icon: 'account', text: 'Hide an account requirement or block local features behind a sign-in wall.'},
  ],
};

export const apps = {
  title: 'Apps — rumahl.dev',
  description: 'Build, package, host and connect apps for rumahl OS: signed web, container and native packages, the bridge, permissions, settings and local services.',
  slug: 'apps',
  active: 'apps',
  canonical: '/docs/apps/',
  bodyClass: 'docs',
  layout: 'section',
  content: `<section class="section-hero">
  <div class="section-hero-copy">
    <span class="content-eyebrow">${icon('package')} Apps</span>
    <h1>Build apps for <span class="gradient-text">rumahl.</span></h1>
    <p class="lead">Bundle your web app, sign its manifest and launch it in the rumahl shell. Publish it through <a href="https://store.rumahl.com/">store.rumahl.com</a>, with package downloads and updates served from <a href="https://github.com/rumahl/apps">github.com/rumahl/apps</a>. Use the bridge to request platform features, from opening a window to calling a capability exposed by another app.</p>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="/docs/build-an-app/">Start building ${icon('arrow-right')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/app-packages/">App packages</a>
    </div>
    <div class="page-tags">
      <span class="rwds-tag" data-tone="accent">Web · available</span>
      <span class="rwds-tag">Bridge v1</span>
      <span class="rwds-tag">Signed packages</span>
      <span class="rwds-tag">Local assets first</span>
    </div>
  </div>
  <div class="entry-art">${pixelScene('notes', 576)}</div>
</section>

<section class="docs-section-body">
  ${callout('note', 'New to rumahl apps?', 'Start with <a href="/docs/quickstart/">Local setup</a>, then follow <a href="/docs/build-an-app/">Build your first app</a>. You do not need to read the API or bridge reference before your first package works.')}
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Build and host</span>
      <h2>From a folder to a running app.</h2>
      <p>Start with the web runtime. Bundle the interface and its assets, then sign the manifest and import the package into your local shell. When you launch it, the shell opens an isolated frame and the platform issues a short-lived lease for bridge requests.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/build-an-app/', 'apps', 'Tutorial', 'Build your first app', 'From an empty folder to a signed, launchable web app.', 'Start the tutorial')}
    ${card('/docs/custom-apps/', 'package', 'Distribution', 'Custom apps & local ZIPs', 'Install a local app ZIP with explicit consent, icon rules, limits and how it differs from a store app.', 'Build a custom app')}
    ${card('/docs/app-packages/', 'package', 'Contract', 'App packages & manifest', 'Every field, limit, entrypoint, permission and digest.', 'Read the package contract')}
    ${card('/docs/app-hosting/', 'platform', 'Runtime', 'Hosting & bridge', 'Catalog, launch authority, leases, isolation and the bridge.', 'Read the hosting contract')}
    ${card('/docs/app-lifecycle/', 'terminal', 'Operations', 'Lifecycle & data', 'Install journal, app operations, logs, environment and uninstall order.', 'Read the lifecycle')}
    ${card('/docs/streams/', 'desktop', 'Streaming', 'Streams & RLR', 'StreamPresentation, Display Engine, window protocol and upstream packages.', 'Read the stream contract')}
    ${card('/docs/shell-surfaces/', 'layer', 'Surfaces', 'Shell surfaces', 'Declarative companion cards and isolated surface frames.', 'Read the surface contract')}
    ${card('/docs/app-packages/#services', 'package', 'Container', 'Service stacks & sharing', 'Multi-service stacks, service-only packages and shared providers.', 'Read the service contract')}
  </div>
</section>

<section class="docs-section-body" id="local-assets">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Local assets first</span>
      <h2>Package the interface, not a stack of CDNs.</h2>
      <p>An app should render from its signed package. Fonts, icons, styles, images and scripts that can live in the package should live there; the network is for data and services that are genuinely remote.</p>
    </div>
    <a class="rwds-link" href="/docs/app-packages/#local-assets">Read the asset rules ${icon('arrow-right')}</a>
  </div>
  <div class="asset-feature">
    <div class="asset-feature-visual">
      <div class="asset-feature-scene">${pixelScene('localApp', 520)}</div>
      <div class="asset-feature-caption"><span>Signed package</span><span>No remote UI assets</span></div>
    </div>
    <div class="asset-feature-copy">
      <h3>If the network is down, the interface still works.</h3>
      <p>Bundle CSS, JavaScript, fonts, icons, images and default copy. Use the brokered network only for live data, a user-connected service or an external account that is genuinely part of the feature.</p>
      <ul class="asset-feature-list">
        <li><strong>Bundle what you can.</strong> A relative path inside the package is easier to verify, cache and launch offline.</li>
        <li><strong>Keep remote content essential.</strong> No CDN for a UI kit, no Google Fonts, no hotlinked images or analytics.</li>
        <li><strong>Label what stays remote.</strong> Name the service or account, the feature it powers and what still works without it.</li>
      </ul>
      <a class="rwds-link" href="/docs/app-packages/#external-services">Read the disclosure rules ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Connect and secure</span>
      <h2>Give the app only what it needs.</h2>
      <p>Identify the operations your app needs before you request permissions. If it needs data from an external service, use the brokered network and tell users which feature depends on that service. When a user declines access, keep the app’s local features available.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/permissions/', 'reference', 'Platform', 'Permissions & capabilities', 'Scopes, grants, consent and app-to-app calls through the platform.', 'Read the model')}
    ${card('/docs/app-diagnostics/', 'search', 'Operations', 'Diagnostics &amp; prompts', 'Activity reports, badges, permission prompts, logs and app operations.', 'Read the guide')}
    ${card('/docs/integrations/', 'platform', 'Integration', 'Connect a service', 'Connectors, OIDC, settings and user-approved network origins.', 'Read the integration model')}
    ${card('/docs/runtime-kinds/', 'package', 'Status', 'Runtime kinds', 'What web, container, system and upstream/RLR packages can do today.', 'Check runtime support')}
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
    ${card('/docs/api/', 'terminal', 'HTTP', 'API reference', 'Every current route, grouped by resource and authorization boundary.', 'Open the API reference')}
    ${card('/docs/api-guide/', 'reference', 'HTTP', 'HTTP API guide', 'Sessions, limits, request/response examples and status codes.', 'Read the API guide')}
    ${card('/docs/sdks/', 'package', 'Toolkit', 'SDKs & npm', 'Published npm packages, bridge client, contracts and the package CLI.', 'Open the toolkit')}
    ${card('/docs/versioning/', 'reference', 'Compatibility', 'Versions & compatibility', 'Package, store, bridge and API versions in one table.', 'Read versions')}
  </div>
</section>

${rulesSection(appRules)}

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
