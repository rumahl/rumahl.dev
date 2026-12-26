import {icon, pixelIcon, pixelScene} from './ui.mjs';

export const docsIndex = {
  title: 'Documentation — rumahl.dev',
  description: 'Documentation for rumahl OS: use the desktop, apps, Store, Activity Manager, Settings and recovery, and build apps, stores and themes on the platform.',
  slug: 'overview',
  active: 'overview',
  canonical: '/docs/',
  bodyClass: 'docs',
  content: `<section class="page-header docs-page-header">
  <div class="page-header-inner">
    <div class="page-header-copy">
      <span class="content-eyebrow">${icon('book')} rumahl OS documentation</span>
      <h1>rumahl OS <span class="gradient-text">documentation.</span></h1>
      <p class="lead">Set up a real device, use the desktop and built-in apps, run recovery and updates, or build your first app and publish a signed package. The rumahl OS area covers the operating system from setup to recovery; Apps, Stores, Themes and Platform document the developer contracts.</p>
      <button class="content-search" type="button" data-search-open>${icon('search')}<span>Search guides, APIs and contracts…</span><kbd>⌘K</kbd></button>
    </div>
    <div class="entry-art">${pixelScene('library', 576)}</div>
  </div>
</section>

<section class="content-section" id="new">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">New to rumahl?</span>
      <h2>Run, build and connect</h2>
      <p>Flash a device and follow the <a href="/docs/device-setup/">setup guide</a>, or start the developer server and sign in to the shell. From there, package a Notes app, launch it locally and use the bridge to connect an app feature to the platform.</p>
      <p>Before a release, check each area’s Dos and don’ts: <a href="/docs/os/#dos-and-donts">rumahl OS</a>, <a href="/docs/apps/#dos-and-donts">Apps</a>, <a href="/docs/themes/#dos-and-donts">Themes</a>, <a href="/docs/stores/#dos-and-donts">Stores</a> and <a href="/docs/platform/#dos-and-donts">Platform</a>.</p>
    </div>
  </div>
  <div class="content-grid docs-onboarding">
    <a class="rwds-card content-card docs-start-card" href="/docs/quickstart/">
      <div class="onboarding-art">${pixelScene('setup', 288)}</div>
      <span class="content-area-label">Step 1</span>
      <h3>Run the developer server</h3>
      <p>Install the development tools, trust the local HTTPS certificate and create an account for testing.</p>
      <b>Open local setup ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/build-an-app/">
      <div class="onboarding-art">${pixelScene('notes', 288)}</div>
      <span class="content-area-label">Step 2</span>
      <h3>Build a tiny notes app</h3>
      <p>Bundle the Notes interface, sign its manifest and launch the package in the shell.</p>
      <b>Start the tutorial ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/bridge-reference/">
      <div class="onboarding-art">${pixelScene('requestPath', 288)}</div>
      <span class="content-area-label">Step 3</span>
      <h3>Connect to the platform</h3>
      <p>Follow the bridge handshake, call a platform method and handle a denied request in the app.</p>
      <b>Open the bridge reference</b>
    </a>
  </div>
</section>

<section class="content-section" id="how-to-read">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">How to read these docs</span>
      <h2>Four page types.</h2>
      <p>Every page has a job. Start with a tutorial, use guides for a task and references for exact contracts.</p>
    </div>
  </div>
  <div class="content-grid docs-legend">
    <a class="rwds-card content-card" href="/docs/build-an-app/">
      <span class="content-area-label">Tutorial</span>
      <h3>Build along</h3>
      <p>Follow a complete path from an empty folder to a running app.</p>
      <b>Start the tutorial ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card" href="/docs/apps/">
      <span class="content-area-label">Guide</span>
      <h3>Understand a task</h3>
      <p>Learn a boundary, workflow, integration or publishing path.</p>
      <b>Open a guide ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card" href="/docs/api/">
      <span class="content-area-label">Reference</span>
      <h3>Look something up</h3>
      <p>Routes, bridge methods, fields, limits and versions.</p>
      <b>Open the reference ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card" href="/docs/runtime-kinds/">
      <span class="content-area-label">Status</span>
      <h3>Check what exists</h3>
      <p>Available, store-distributed or still missing — stated explicitly.</p>
      <b>Check runtime status ${icon('arrow-right')}</b>
    </a>
  </div>
</section>

<section class="content-section" id="paths">
  <div class="content-head">
    <h2>Explore the five areas</h2>
    <a class="rwds-link" href="/docs/os/">Open the rumahl OS guide ${icon('arrow-right')}</a>
  </div>
  <div class="docs-category-tiles">
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('workbench', 280)}</div>
      <span class="content-area-label">rumahl OS</span>
      <h3>Use the operating system</h3>
      <p>Set up a device, work in the desktop and built-in apps, manage apps and storage, and repair a device with the Recovery Environment.</p>
      <ul>
        <li><a href="/docs/os/">rumahl OS overview</a></li>
        <li><a href="/docs/device-setup/">Device setup &amp; network</a></li>
        <li><a href="/docs/os-desktop/">Desktop, launcher &amp; windows</a></li>
        <li><a href="/docs/os-store/">Store &amp; installed apps</a></li>
        <li><a href="/docs/os-activity/">Activity Manager &amp; Activitys</a></li>
        <li><a href="/docs/os-settings/">Settings reference</a></li>
        <li><a href="/docs/os-recovery/">Recovery environment</a></li>
        <li><a href="/docs/storage-updates/">Storage, updates &amp; boot menu</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/os/">Explore rumahl OS ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('apps', 280)}</div>
      <span class="content-area-label">Apps</span>
      <h3>Build, host and connect apps</h3>
      <p>Build signed web, container or native packages, run them in the shell and connect app features through the bridge.</p>
      <ul>
        <li><a href="/docs/apps/">Apps overview</a></li>
        <li><a href="/docs/build-an-app/">Build your first app</a></li>
        <li><a href="/docs/app-packages/">App packages & manifest</a></li>
        <li><a href="/docs/app-packages/#services">Container services & sharing</a></li>
        <li><a href="/docs/app-hosting/">Hosting & bridge</a></li>
        <li><a href="/docs/permissions/">Permissions & capabilities</a></li>
        <li><a href="/docs/api/">HTTP API reference</a></li>
        <li><a href="/docs/bridge-reference/">Bridge SDK</a></li>
        <li><a href="/docs/sdks/">SDKs & npm</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/apps/">Explore Apps ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('stores', 280)}</div>
      <span class="content-area-label">Stores</span>
      <h3>Publish and distribute</h3>
      <p>Publish through the public store at store.rumahl.com, or build your own signed source, catalog and storefront.</p>
      <ul>
        <li><a href="/docs/stores/">Stores overview</a></li>
        <li><a href="/docs/store/">Build a store</a></li>
        <li><a href="/docs/storefront/">Build a custom storefront</a></li>
        <li><a href="/docs/store-guidelines/">Store guidelines</a></li>
        <li><a href="/docs/publish/">Publish an app</a></li>
        <li><a href="/docs/publish/#release-dates">Release dates</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/stores/">Explore Stores ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('themes', 280)}</div>
      <span class="content-area-label">Themes</span>
      <h3>Shape the operating system</h3>
      <p>Author RUI themes, define semantic tokens, add parameters and distribute them through the same store as apps.</p>
      <ul>
        <li><a href="/docs/themes/">Themes overview</a></li>
        <li><a href="/docs/themes/authoring/">Create a theme</a></li>
        <li><a href="/docs/themes/tokens/">Tokens & parameters</a></li>
        <li><a href="/docs/themes/packages/">Package & install</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/themes/">Explore Themes ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('platform', 280)}</div>
      <span class="content-area-label">Platform</span>
      <h3>Understand the system</h3>
      <p>Architecture, local identity, secrets, storage and the contracts between shell and platform.</p>
      <ul>
        <li><a href="/docs/platform/">Platform overview</a></li>
        <li><a href="/docs/architecture/">Architecture</a></li>
        <li><a href="/docs/identity/">Identity & OIDC</a></li>
        <li><a href="/docs/secrets/">Secrets & storage</a></li>
        <li><a href="/docs/device-setup/">Device setup & network</a></li>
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
      <p>The public store, custom sources, the common OS Store frontend and the signed-package path.</p>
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
      <p>What web, container and native apps can do today — and which programs are still missing.</p>
      <b>Check the matrix ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card docs-start-card" href="/docs/themes/">
      <span class="docs-card-icon">${pixelIcon('palette', 28)}</span>
      <span class="content-area-label">Themes</span>
      <h3>Theme authoring and packaging</h3>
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

<section class="content-section" id="npm">
  <div class="asset-feature">
    <div class="asset-feature-visual">
      <div class="asset-feature-scene">${pixelScene('packages', 520)}</div>
      <div class="asset-feature-caption"><span>Published on npm</span><span>0.1.0 · latest</span></div>
    </div>
    <div class="asset-feature-copy">
      <span class="content-eyebrow">Install the toolkit</span>
      <h3>Three packages you can use today.</h3>
      <p>The component system, bridge client and typed contracts are public npm packages. The shell and the SSR server stay inside the workspace because they are the platform, not an app dependency.</p>
      <ul class="asset-feature-list">
        <li><strong>@rumahl/ui</strong> — RUI components, tokens, themes, icons and CSS.</li>
        <li><strong>@rumahl/bridge-client</strong> — typed app-to-shell bridge for <code>rumahl.bridge.v1</code>.</li>
        <li><strong>@rumahl/contracts</strong> — bridge, event, widget and snapshot contracts.</li>
      </ul>
      <a class="rwds-link" href="/docs/sdks/">Install and version guide ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<section class="content-section" id="contracts">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Contracts</span>
      <h2>Look up APIs and formats</h2>
      <p>Routes, protocol versions, error paths and the policies behind them.</p>
    </div>
  </div>
  <div class="content-grid home-reference-grid">
    <a class="rwds-card content-card home-reference" href="/docs/api/">${icon('code')}<span><strong>HTTP API</strong><small>All 101 routes in the current release</small></span>${icon('arrow-right')}</a>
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
      <h2>Documentation by area</h2>
    </div>
  </div>
  <div class="docs-all-grid">
    <div class="docs-all-group">
      <h3>Get started</h3>
      <ul>
        <li><a href="/docs/">Documentation</a></li>
        <li><a href="/docs/agents/">Agent documentation</a></li>
        <li><a href="/changelog/">Changelog</a></li>
        <li><a href="/docs/contributing/">Contributing</a></li>
      </ul>
    </div>
    <div class="docs-all-group">
      <h3>rumahl OS</h3>
      <ul>
        <li><a href="/docs/os/">rumahl OS overview</a></li>
        <li><a href="/docs/os-desktop/">Desktop, launcher &amp; windows</a></li>
        <li><a href="/docs/os-files/">Files &amp; file picker</a></li>
        <li><a href="/docs/os-editor/">Text Editor</a></li>
        <li><a href="/docs/os-terminal/">Terminal</a></li>
        <li><a href="/docs/os-store/">Store &amp; installed apps</a></li>
        <li><a href="/docs/os-activity/">Activity Manager &amp; Activitys</a></li>
        <li><a href="/docs/os-settings/">Settings reference</a></li>
        <li><a href="/docs/os-recovery/">Recovery environment</a></li>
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
        <li><a href="/docs/sdks/">SDKs & npm</a></li>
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
        <li><a href="/docs/publish/#release-dates">Release dates</a></li>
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
        <li><a href="/docs/device-setup/">Device setup & network</a></li>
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
