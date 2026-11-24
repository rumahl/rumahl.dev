import {code, icon} from './ui.mjs';

export const docsIndex = {
  title: 'Documentation — rumahl.dev',
  description: 'Developer documentation for rumahl OS: build apps, publish a store, build a custom storefront, connect services and use the platform APIs.',
  slug: 'overview',
  active: 'overview',
  canonical: '/docs/',
  bodyClass: 'docs',
  content: `<section class="content-hero docs-hero">
  <div class="content-hero-inner docs-hero-inner">
    <div class="docs-hero-copy">
    <span class="content-eyebrow">${icon('book')} Documentation</span>
    <h1>Build on <span class="gradient-text">rumahl.</span></h1>
    <p class="lead">Everything you need to package an app, publish a store, build a custom storefront and work with the platform. Written against the current implementation, with the rough edges left visible.</p>
    <button class="content-search" type="button" data-search-open>${icon('search')}<span>Search guides, APIs and contracts…</span><kbd>⌘K</kbd></button>
    <div class="content-pills">
      <a class="content-pill" href="/docs/build-an-app/">${icon('package')} Build an app</a>
      <a class="content-pill" href="/docs/storefront/">${icon('external')} Custom storefront</a>
      <a class="content-pill" href="/docs/api/">${icon('code')} API reference</a>
      <a class="content-pill" href="/docs/bridge-reference/">${icon('plug')} Bridge SDK</a>
    </div>
    <div class="runtime-strip">
      <span class="content-eyebrow">Runtime support</span>
      <a class="rwds-tag" data-tone="accent" href="/docs/build-an-app/">Web · available</a>
      <a class="rwds-tag" data-tone="warning" href="/docs/runtime-kinds/">Container · contract only</a>
      <a class="rwds-tag" href="/docs/runtime-kinds/">Native · not available</a>
    </div>
    </div>
    <aside class="docs-hero-aside" aria-label="API request example">
      <span class="docs-aside-label">The platform boundary</span>
      ${code('bash', `$ curl --cookie session.txt \
  "$RUMAHL/api/v1/shell/apps"

{
  "catalogVersion": 1,
  "apps": [
    { "id": "com.example.notes", "launchable": true }
  ]
}

# every launch is authorized again
POST /api/v1/shell/apps/{id}/launch
# → frameUrl + short-lived lease`, 'first request')}
    </aside>
  </div>
</section>

<section class="content-section" id="start">
  <div class="content-head">
    <div>
      <h2>Start with a <span class="gradient-text">path.</span></h2>
      <p>Six ways into the platform. Each page ends with the next contract to read.</p>
    </div>
    <a class="rwds-link" href="/docs/quickstart/">Set up locally ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid docs-start-grid">
    <a class="rwds-card content-card docs-start-card" href="/docs/build-an-app/">
      <span class="docs-card-icon">${icon('package')}</span>
      <span class="content-area-label">Tutorial</span>
      <h3>Build your first app</h3>
      <p>From an empty folder to a signed, launchable web app with a bridge connection.</p>
      <b>Start the tutorial ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/store/">
      <span class="docs-card-icon">${icon('package')}</span>
      <span class="content-area-label">Distribution</span>
      <h3>Build a store</h3>
      <p>Three store types, the common OS Store frontend and the signed-package path.</p>
      <b>Open the store guide ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/storefront/">
      <span class="docs-card-icon">${icon('external')}</span>
      <span class="content-area-label">Distribution</span>
      <h3>Custom storefront</h3>
      <p>Build an external website for discovery without replacing the OS Store.</p>
      <b>Build a storefront ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/permissions/">
      <span class="docs-card-icon">${icon('shield')}</span>
      <span class="content-area-label">Platform</span>
      <h3>Permissions & capabilities</h3>
      <p>Scopes, grants, consent and app-to-app communication through the platform.</p>
      <b>Read the model ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/api/">
      <span class="docs-card-icon">${icon('code')}</span>
      <span class="content-area-label">Reference</span>
      <h3>API reference</h3>
      <p>Every documented route, the bridge and the authorization boundary.</p>
      <b>Open the reference ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/runtime-kinds/">
      <span class="docs-card-icon">${icon('layer')}</span>
      <span class="content-area-label">Status</span>
      <h3>Runtime status</h3>
      <p>What web, container and native apps can do today — and what is blocked.</p>
      <b>Check the matrix ${icon('arrow-right')}</b>
    </a>
  </div>
</section>

<section class="content-section" id="browse">
  <div class="content-head">
    <div>
      <h2>Browse the <span class="gradient-text">library.</span></h2>
      <p>30 pages across build, distribution, platform and reference. The counts are real; nothing here is a placeholder.</p>
    </div>
  </div>
  <div class="docs-category-grid">
    <div class="docs-category">
      <h3>Build</h3>
      <ul>
        <li><a href="/docs/quickstart/"><strong>Set up locally</strong><span>Run the Rust platform, local accounts and the shell.</span></a></li>
        <li><a href="/docs/architecture/"><strong>Architecture</strong><span>Shell, SSR, gateway, Rust service and storage.</span></a></li>
        <li><a href="/docs/app-packages/"><strong>App packages</strong><span>Manifest fields, limits, signing and verification.</span></a></li>
        <li><a href="/docs/app-hosting/"><strong>Hosting & bridge</strong><span>Catalog, leases, iframe isolation and delivery.</span></a></li>
        <li><a href="/docs/app-lifecycle/"><strong>Lifecycle & data</strong><span>Install, update, uninstall and retained data.</span></a></li>
        <li><a href="/docs/integrations/"><strong>Connect a service</strong><span>Connectors, OIDC, settings and brokered network.</span></a></li>
        <li><a href="/docs/runtime-kinds/"><strong>Runtime kinds</strong><span>Web, container and native support today.</span></a></li>
      </ul>
    </div>
    <div class="docs-category">
      <h3>Distribute</h3>
      <ul>
        <li><a href="/docs/store/"><strong>Build a store</strong><span>API-only, custom storefront and GitHub sources.</span></a></li>
        <li><a href="/docs/storefront/"><strong>Custom storefront</strong><span>An external website on the same signed packages.</span></a></li>
        <li><a href="/docs/store-guidelines/"><strong>Store guidelines</strong><span>One OS frontend, truthful metadata and support.</span></a></li>
        <li><a href="/docs/store-example/"><strong>Complete store example</strong><span>Signed packages, index, storefront and deployment.</span></a></li>
        <li><a href="/docs/publish/"><strong>Publish an app</strong><span>Package document, catalogue entry and updates.</span></a></li>
        <li><a href="/docs/review/"><strong>Review & release</strong><span>A publisher preflight, not a certification.</span></a></li>
        <li><a href="/docs/certification/"><strong>Certification & trust</strong><span>What signatures and source trust actually prove.</span></a></li>
      </ul>
    </div>
    <div class="docs-category">
      <h3>Platform</h3>
      <ul>
        <li><a href="/docs/permissions/"><strong>Permissions & capabilities</strong><span>Scopes, grants and app-to-app calls.</span></a></li>
        <li><a href="/docs/identity/"><strong>Identity & OIDC</strong><span>Local accounts, sessions and the provider.</span></a></li>
        <li><a href="/docs/themes/"><strong>Themes</strong><span>Tokens, modes and portable theme packages.</span></a></li>
        <li><a href="/docs/secrets/"><strong>Secrets & storage</strong><span>Write-only settings, databases and files.</span></a></li>
        <li><a href="/docs/storage-updates/"><strong>Storage & updates</strong><span>State layout, upgrades and retention.</span></a></li>
        <li><a href="/docs/shell-ui/"><strong>Shell & UI</strong><span>Surfaces, windows and the front page.</span></a></li>
        <li><a href="/docs/testing/"><strong>Testing & release</strong><span>Unit, bridge, browser and image checks.</span></a></li>
      </ul>
    </div>
    <div class="docs-category">
      <h3>Reference</h3>
      <ul>
        <li><a href="/docs/api/"><strong>API reference</strong><span>All 72 routes in the current checkout.</span></a></li>
        <li><a href="/docs/api-guide/"><strong>HTTP API guide</strong><span>Sessions, limits, examples and status codes.</span></a></li>
        <li><a href="/docs/bridge-reference/"><strong>Bridge SDK</strong><span>Methods, types, events, settings and errors.</span></a></li>
        <li><a href="/docs/sdks/"><strong>SDKs & tools</strong><span>Workspace packages, contracts and CLI.</span></a></li>
        <li><a href="/docs/troubleshooting/"><strong>Troubleshooting</strong><span>Import, launch, bridge, store and consent failures.</span></a></li>
        <li><a href="/docs/contributing/"><strong>Contributing</strong><span>Repository, tests and review expectations.</span></a></li>
      </ul>
    </div>
  </div>
</section>

<section class="content-section" id="ai">
  <div class="docs-ai-panel">
    <span class="docs-ai-icon">${icon('info')}</span>
    <div>
      <h2>For AI agents</h2>
      <p>A direct Markdown entry point with the current status, answering rules and links to every article. Use the compact index for discovery or the full text for retrieval.</p>
    </div>
    <div class="docs-ai-actions">
      <a class="rwds-button" data-variant="primary" data-size="sm" href="/docs/ai.md">Open ai.md</a>
      <a class="rwds-link" href="/llms.txt">llms.txt</a>
      <a class="rwds-link" href="/sitemap.xml">Sitemap</a>
    </div>
  </div>
</section>`,
  tocContent: '',
};
