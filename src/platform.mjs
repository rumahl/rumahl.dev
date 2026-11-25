import {rulesSection} from './rules.mjs';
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

const platformRules = {
  scene: 'platform',
  title: 'Rules for the platform.',
  lead: 'The platform is local-first, but local does not mean unguarded. Identity, installations, grants and secrets are checked against live state every time an operation crosses a boundary.',
  dos: [
    {icon: 'shield', text: 'Authorize from the live account, installation and grants at launch and at each capability call.'},
    {icon: 'server', text: 'Keep data on the machine unless a user explicitly connects an external service.'},
    {icon: 'key', text: 'Use short-lived leases and re-check them instead of caching a decision forever.'},
    {icon: 'book', text: 'Document available, contract-only and blocked states explicitly.'},
    {icon: 'terminal', text: 'Keep the developer listener on loopback and use SSH forwarding for remote work.'},
  ],
  donts: [
    {icon: 'lock', text: 'Trust a manifest path, a cached grant or a claim made by the client.'},
    {icon: 'network', text: 'Expose the developer server as the public OS interface.'},
    {icon: 'plug', text: 'Bypass the platform by calling an app service directly.'},
    {icon: 'key', text: 'Store secrets in a theme, a storefront or a client-side bundle.'},
    {icon: 'warning', text: 'Promise production stability for a development checkout.'},
  ],
};

export const platform = {
  title: 'Platform — rumahl.dev',
  description: 'The rumahl OS platform: architecture, local identity, themes, secrets, storage, shell contracts and release checks.',
  slug: 'platform',
  active: 'platform',
  canonical: '/docs/platform/',
  bodyClass: 'docs',
  layout: 'section',
  content: `<section class="section-hero">
  <div class="section-hero-copy">
    <span class="content-eyebrow">${icon('shield')} Platform</span>
    <h1>The platform behind the <span class="gradient-text">shell.</span></h1>
    <p class="lead">Architecture, local identity, appearance, data and the contracts that keep the OS boundary intact. Every operation has an identity; resources are logical references.</p>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="/docs/architecture/">Read the architecture ${icon('arrow-right')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/identity/">Identity & OIDC</a>
    </div>
    <div class="page-tags">
      <span class="rwds-tag" data-tone="accent">Local-first</span>
      <span class="rwds-tag">OIDC provider</span>
      <span class="rwds-tag">Encrypted at rest</span>
    </div>
  </div>
  <div class="pixel-panel">
    <span class="pixel-panel-grid"></span>
    <span class="pixel-panel-label">platform / contracts</span>
    ${pixelIcon('platform', 152, 'pixel-hero')}
    <span class="pixel-spark spark-one">${pixelIcon('sparkle', 20)}</span>
    <span class="pixel-spark spark-two">${pixelIcon('sparkle', 14)}</span>
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Core contracts</span>
      <h2>How the system fits together.</h2>
      <p>The shell is a client of the platform, not a privileged shortcut. These pages define the boundaries between them.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/architecture/', 'platform', 'Model', 'Architecture', 'Invariants, repository boundaries and the request path.', 'Read the architecture')}
    ${card('/docs/identity/', 'reference', 'Identity', 'Identity & OIDC', 'Local accounts, sessions, PKCE and the OpenID Provider.', 'Read identity')}
    ${card('/docs/themes/', 'theme', 'Appearance', 'Themes', 'Tokens, modes, parameters and portable theme packages.', 'Create a theme')}
    ${card('/docs/shell-ui/', 'terminal', 'Shell', 'Shell & UI', 'Routes, snapshots, surfaces and the custom front page.', 'Read the shell contract')}
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Data and operations</span>
      <h2>Keep data and updates inside the boundary.</h2>
      <p>Secrets are write-only, storage is addressed through resources and updates must agree with the runtime and the journal.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/secrets/', 'reference', 'Security', 'Secrets & storage', 'Write-only secrets, encryption at rest and runtime delivery.', 'Read the secret model')}
    ${card('/docs/storage-updates/', 'platform', 'Operations', 'Storage & updates', 'Volumes, schema safety and the current update boundary.', 'Read storage')}
    ${card('/docs/testing/', 'terminal', 'Quality', 'Testing & release', 'Unit, bridge, browser and image checks before shipping.', 'Open the check matrix')}
    ${card('/docs/troubleshooting/', 'apps', 'Diagnostics', 'Troubleshooting', 'Import, launch, bridge, store and consent failures.', 'Troubleshoot')}
  </div>
</section>

${rulesSection(platformRules)}

<section class="docs-section-body">
  <div class="callout-next">
    <div>
      <span class="content-eyebrow">Next</span>
      <h2>Build on the platform.</h2>
      <p>Apps consume the platform contracts; the Apps area has the package, API and bridge guides.</p>
    </div>
    <a class="rwds-button" data-variant="primary" href="/docs/apps/">Go to Apps ${icon('arrow-right')}</a>
  </div>
</section>`,
};
