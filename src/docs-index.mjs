import {code, icon, pixelIcon} from './ui.mjs';

export const docsIndex = {
  title: 'Documentation — rumahl.dev',
  description: 'Developer documentation for rumahl OS: build apps, publish a store, author a theme, connect services and use the platform APIs.',
  slug: 'overview',
  active: 'overview',
  canonical: '/docs/',
  bodyClass: 'docs',
  content: `<section class="page-header docs-page-header">
  <div class="page-header-inner">
    <div class="page-header-copy">
      <span class="content-eyebrow">${icon('book')} rumahl developers</span>
      <h1>Build on <span class="gradient-text">rumahl.</span></h1>
      <p class="lead">Everything you need to package an app, publish a store, author a theme and work with the platform. Written against the current implementation, with the rough edges left visible.</p>
      <button class="content-search" type="button" data-search-open>${icon('search')}<span>Search guides, APIs and contracts…</span><kbd>⌘K</kbd></button>
      <div class="page-tags">
        <a class="rwds-tag" data-tone="accent" href="/docs/build-an-app/">Web · available</a>
        <a class="rwds-tag" data-tone="warning" href="/docs/runtime-kinds/">Container · contract only</a>
        <a class="rwds-tag" href="/docs/runtime-kinds/">Native · not available</a>
      </div>
    </div>
    <div class="page-header-code">
      ${code('bash', `$ curl --cookie session.txt \\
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
      <div class="page-code-note"><span>The platform boundary</span><span>bridge · HTTP · leases</span></div>
    </div>
  </div>
</section>

<section class="content-section" id="paths">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Start here</span>
      <h2>Choose a path.</h2>
      <p>Four areas, one platform. Each area links to the guides and references you need, without a generic detour.</p>
    </div>
    <a class="rwds-link" href="/docs/quickstart/">Set up locally ${icon('arrow-right')}</a>
  </div>
  <div class="docs-category-tiles">
    <article class="docs-category-tile">
      <span class="docs-tile-icon">${pixelIcon('apps', 36)}</span>
      <span class="content-area-label">Apps · largest area</span>
      <h3>Build, host and connect apps</h3>
      <p>The main developer path: package, sign, host, bridge, permissions, APIs and SDKs.</p>
      <ul>
        <li><a href="/docs/apps/">Apps overview</a></li>
        <li><a href="/docs/build-an-app/">Build your first app</a></li>
        <li><a href="/docs/app-packages/">App packages & manifest</a></li>
        <li><a href="/docs/app-hosting/">Hosting & bridge</a></li>
        <li><a href="/docs/permissions/">Permissions & capabilities</a></li>
        <li><a href="/docs/api/">HTTP API reference</a></li>
        <li><a href="/docs/bridge-reference/">Bridge SDK</a></li>
        <li><a href="/docs/sdks/">SDKs & tools</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/apps/">Explore Apps ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <span class="docs-tile-icon">${pixelIcon('store', 36)}</span>
      <span class="content-area-label">Stores</span>
      <h3>Publish and distribute</h3>
      <p>Build a store source, add a custom storefront and publish signed packages that users can install.</p>
      <ul>
        <li><a href="/docs/stores/">Stores overview</a></li>
        <li><a href="/docs/store/">Build a store</a></li>
        <li><a href="/docs/storefront/">Build a custom storefront</a></li>
        <li><a href="/docs/store-guidelines/">Store guidelines</a></li>
        <li><a href="/docs/publish/">Publish an app</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/stores/">Explore Stores ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <span class="docs-tile-icon">${pixelIcon('theme', 36)}</span>
      <span class="content-area-label">Themes</span>
      <h3>Shape the operating system</h3>
      <p>Author RUI themes, define semantic tokens, add parameters and package the result.</p>
      <ul>
        <li><a href="/docs/themes/">Themes overview</a></li>
        <li><a href="/docs/themes/authoring/">Create a theme</a></li>
        <li><a href="/docs/themes/tokens/">Tokens & parameters</a></li>
        <li><a href="/docs/themes/packages/">Package & install</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/themes/">Explore Themes ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <span class="docs-tile-icon">${pixelIcon('platform', 36)}</span>
      <span class="content-area-label">Platform</span>
      <h3>Understand the system</h3>
      <p>Architecture, local identity, secrets, storage and the contracts between shell and platform.</p>
      <ul>
        <li><a href="/docs/platform/">Platform overview</a></li>
        <li><a href="/docs/architecture/">Architecture</a></li>
        <li><a href="/docs/identity/">Identity & OIDC</a></li>
        <li><a href="/docs/secrets/">Secrets & storage</a></li>
        <li><a href="/docs/shell-ui/">Shell & UI</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/platform/">Explore Platform ${icon('arrow-right')}</a>
    </article>
  </div>
</section>

<section class="content-section" id="featured">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Featured</span>
      <h2>Start with a guide.</h2>
      <p>The eight pages that answer the most common questions first.</p>
    </div>
    <a class="rwds-link" href="/docs/build-an-app/">Start the tutorial ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid docs-start-grid">
    <a class="rwds-card content-card docs-start-card" href="/docs/build-an-app/">
      <span class="docs-card-icon">${pixelIcon('apps', 28)}</span>
      <span class="content-area-label">Apps</span>
      <h3>Build your first app</h3>
      <p>From an empty folder to a signed, launchable web app with a bridge connection.</p>
      <b>Start the tutorial ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/store/">
      <span class="docs-card-icon">${pixelIcon('store', 28)}</span>
      <span class="content-area-label">Stores</span>
      <h3>Build a store</h3>
      <p>Three store types, the common OS Store frontend and the signed-package path.</p>
      <b>Open the store guide ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/storefront/">
      <span class="docs-card-icon">${pixelIcon('apps', 28)}</span>
      <span class="content-area-label">Stores</span>
      <h3>Custom storefront</h3>
      <p>Build an external website for discovery without replacing the OS Store.</p>
      <b>Build a storefront ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/permissions/">
      <span class="docs-card-icon">${pixelIcon('platform', 28)}</span>
      <span class="content-area-label">Apps</span>
      <h3>Permissions & capabilities</h3>
      <p>Scopes, grants, consent and app-to-app communication through the platform.</p>
      <b>Read the model ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/bridge-reference/">
      <span class="docs-card-icon">${pixelIcon('terminal', 28)}</span>
      <span class="content-area-label">Apps</span>
      <h3>Bridge SDK</h3>
      <p>Handshake, methods, settings, network requests and capability providers.</p>
      <b>Open the SDK reference ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/runtime-kinds/">
      <span class="docs-card-icon">${pixelIcon('platform', 28)}</span>
      <span class="content-area-label">Apps</span>
      <h3>Runtime status</h3>
      <p>What web, container and native apps can do today — and what is blocked.</p>
      <b>Check the matrix ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/themes/">
      <span class="docs-card-icon">${pixelIcon('palette', 28)}</span>
      <span class="content-area-label">Platform</span>
      <h3>Themes</h3>
      <p>Tokens, modes, parameters and portable theme packages for the OS.</p>
      <b>Create a theme ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/store-example/">
      <span class="docs-card-icon">${pixelIcon('package', 28)}</span>
      <span class="content-area-label">Stores</span>
      <h3>Complete store example</h3>
      <p>Signed packages, a catalogue, a storefront and a deployment workflow.</p>
      <b>Open the example ${icon('arrow-right')}</b>
    </a>
  </div>
</section>

<section class="content-section" id="contracts">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Contracts</span>
      <h2>Find the exact contract.</h2>
      <p>Routes, protocol versions, error paths and the policies behind them.</p>
    </div>
  </div>
  <div class="content-grid home-reference-grid">
    <a class="rwds-card content-card home-reference" href="/docs/api/">${icon('code')}<span><strong>HTTP API</strong><small>All 72 routes in the current checkout</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/api-guide/">${icon('terminal')}<span><strong>API guide</strong><small>Sessions, limits, examples and status codes</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/app-packages/">${icon('package')}<span><strong>Package manifest</strong><small>Runtime kinds, settings, permissions and limits</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/versioning/">${icon('layer')}<span><strong>Versions</strong><small>Package, store, bridge and API compatibility</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/store-guidelines/">${icon('shield')}<span><strong>Store guidelines</strong><small>Rules for every source and custom storefront</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/troubleshooting/">${icon('info')}<span><strong>Troubleshooting</strong><small>Import, launch, bridge, store and consent failures</small></span>${icon('arrow-right')}</a>
  </div>
</section>

<section class="content-section" id="all">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">All documentation</span>
      <h2>Every page in the library.</h2>
      <p>38 pages across apps, stores, themes, platform and the agent guide.</p>
    </div>
  </div>
  <div class="docs-all-grid">
    <div class="docs-all-group">
      <h3>Get started</h3>
      <ul>
        <li><a href="/docs/">Documentation</a></li>
        <li><a href="/docs/agents/">Agent documentation</a></li>
        <li><a href="/docs/changelog/">Changelog</a></li>
        <li><a href="/docs/contributing/">Contributing</a></li>
      </ul>
    </div>
    <div class="docs-all-group">
      <h3>Apps</h3>
      <ul>
        <li><a href="/docs/apps/">Apps overview</a></li>
        <li><a href="/docs/quickstart/">Local setup</a></li>
        <li><a href="/docs/build-an-app/">Build your first app</a></li>
        <li><a href="/docs/app-packages/">App packages</a></li>
        <li><a href="/docs/app-hosting/">Hosting & bridge</a></li>
        <li><a href="/docs/app-lifecycle/">Lifecycle & data</a></li>
        <li><a href="/docs/runtime-kinds/">Runtime kinds</a></li>
        <li><a href="/docs/integrations/">Connect a service</a></li>
        <li><a href="/docs/permissions/">Permissions & capabilities</a></li>
        <li><a href="/docs/api/">HTTP API</a></li>
        <li><a href="/docs/api-guide/">HTTP API guide</a></li>
        <li><a href="/docs/bridge-reference/">Bridge SDK</a></li>
        <li><a href="/docs/sdks/">SDKs & tools</a></li>
        <li><a href="/docs/versioning/">Versions & compatibility</a></li>
      </ul>
    </div>
    <div class="docs-all-group">
      <h3>Stores</h3>
      <ul>
        <li><a href="/docs/stores/">Stores overview</a></li>
        <li><a href="/docs/store/">Build a store</a></li>
        <li><a href="/docs/storefront/">Custom storefront</a></li>
        <li><a href="/docs/store-guidelines/">Store guidelines</a></li>
        <li><a href="/docs/store-example/">Complete store example</a></li>
        <li><a href="/docs/publish/">Publish an app</a></li>
        <li><a href="/docs/review/">Review & release</a></li>
        <li><a href="/docs/certification/">Certification & trust</a></li>
      </ul>
    </div>
    <div class="docs-all-group">
      <h3>Themes</h3>
      <ul>
        <li><a href="/docs/themes/">Themes overview</a></li>
        <li><a href="/docs/themes/authoring/">Create a theme</a></li>
        <li><a href="/docs/themes/tokens/">Tokens & parameters</a></li>
        <li><a href="/docs/themes/packages/">Package & install</a></li>
      </ul>
    </div>
    <div class="docs-all-group">
      <h3>Platform</h3>
      <ul>
        <li><a href="/docs/platform/">Platform overview</a></li>
        <li><a href="/docs/architecture/">Architecture</a></li>
        <li><a href="/docs/identity/">Identity & OIDC</a></li>
        <li><a href="/docs/secrets/">Secrets & storage</a></li>
        <li><a href="/docs/storage-updates/">Storage & updates</a></li>
        <li><a href="/docs/shell-ui/">Shell & UI</a></li>
        <li><a href="/docs/testing/">Testing & release</a></li>
        <li><a href="/docs/troubleshooting/">Troubleshooting</a></li>
      </ul>
    </div>
  </div>
</section>

<section class="content-section" id="ai">
  <div class="docs-ai-panel">
    <span class="docs-ai-icon">${icon('info')}</span>
    <div>
      <h2>Agent documentation</h2>
      <p>A separate documentation surface for LLMs and AI agents. Use the compact index for discovery or the full text for complete retrieval.</p>
    </div>
    <div class="docs-ai-actions">
      <a class="rwds-button" data-variant="primary" data-size="sm" href="/docs/agents/">Open agent docs</a>
      <a class="rwds-link" href="/llms.txt">llms.txt</a>
      <a class="rwds-link" href="/llms-full.txt">Full text</a>
    </div>
  </div>
</section>`,
  tocContent: '',
};
