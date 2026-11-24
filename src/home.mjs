import {code, icon} from './ui.mjs';

export const home = {
  title: 'rumahl.dev — Build apps for the home',
  description: 'Developer documentation for rumahl OS: build signed apps, publish a store, build a custom storefront, connect services and use the bridge and platform APIs.',
  slug: 'home',
  bodyClass: 'home',
  canonical: '/',
  content: `<section class="content-hero home-hero">
  <div class="content-hero-inner home-hero-inner">
    <div class="home-hero-copy">
      <span class="content-eyebrow">${icon('terminal')} rumahl.dev · developer platform</span>
      <h1>Build software that lives <span class="gradient-text">at home.</span></h1>
      <p class="lead">Apps, stores and APIs for rumahl OS — a local-first platform for the services people already run. Signed packages, explicit permissions and one shared Store frontend.</p>
      <div class="home-actions">
        <a class="rwds-button" data-variant="primary" href="/docs/build-an-app/">Start building ${icon('arrow-right')}</a>
        <a class="rwds-button" data-variant="secondary" href="/docs/api/">Read the API</a>
      </div>
      <div class="content-pills">
        <a class="content-pill" href="/docs/store/">${icon('package')} Build a store</a>
        <a class="content-pill" href="/docs/storefront/">${icon('external')} Custom storefront</a>
        <a class="content-pill" href="/docs/bridge-reference/">${icon('plug')} Bridge reference</a>
        <a class="content-pill" href="/docs/permissions/">${icon('shield')} Permissions</a>
      </div>
      <p class="home-status"><span><i class="status-dot"></i> rumahl OS 0.8 · in development</span><span>Apache-2.0 code</span><span>Local-first by design</span></p>
    </div>
    <div class="home-hero-code">
      ${code('bash', `$ rumahl-package verify --package dist/notes
✓ manifest signature   ed25519:9f2c…41ad
✓ 14 payload files      sha256 verified
✓ limits                within package policy
✓ trust store           publisher com.example

$ rumahl-package sign --package dist/notes
→ dist/notes/package.sig

# import through the shell API
POST /api/v1/shell/apps/import
201 Created · installation 6f18…a2`, 'terminal / package')}
      <div class="home-code-note"><span>One package. One installation.</span><span>POST /apps/import</span></div>
    </div>
  </div>
</section>

<section class="content-section" id="paths">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Choose your path</span>
      <h2>Start with the thing you want to <span class="gradient-text">build.</span></h2>
      <p>Four entry points into the same platform. Each one links to the contract and the examples you need, without a generic detour.</p>
    </div>
    <a class="rwds-link" href="/docs/">Browse all documentation ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid home-path-grid">
    <a class="rwds-card content-card home-path" href="/docs/build-an-app/">
      <span class="home-card-icon">${icon('package')}</span>
      <span class="content-area-label">01 / Apps</span>
      <h3>Build your first app</h3>
      <p>Package a web app, sign it, import it and connect it to the shell through the bridge.</p>
      <b>Open the tutorial ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card home-path" href="/docs/storefront/">
      <span class="home-card-icon">${icon('external')}</span>
      <span class="content-area-label">02 / Stores</span>
      <h3>Build a custom storefront</h3>
      <p>Read the public index, present signed packages on your own site and send users to the common OS Store.</p>
      <b>Read the storefront guide ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card home-path" href="/docs/api/">
      <span class="home-card-icon">${icon('code')}</span>
      <span class="content-area-label">03 / APIs</span>
      <h3>Work with the platform API</h3>
      <p>Shell state, app launch, capabilities, settings, streams, consent and the OIDC surface.</p>
      <b>Open the reference ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card home-path" href="/docs/runtime-kinds/">
      <span class="home-card-icon">${icon('layer')}</span>
      <span class="content-area-label">04 / Runtime</span>
      <h3>Understand what runs today</h3>
      <p>Web apps are available. Container apps are a contract. Native apps are not installable yet.</p>
      <b>Read the runtime status ${icon('arrow-right')}</b>
    </a>
  </div>
</section>

<section class="content-section home-platform" id="platform">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">The shape of the platform</span>
      <h2>An app is a guest. The platform is the <span class="gradient-text">host.</span></h2>
      <p>Apps never talk to each other directly. They ask the platform; the platform checks the live installation, account and grants, and only then does the operation run.</p>
    </div>
  </div>
  <div class="platform-diagram">
    <div class="platform-node"><span class="platform-node-icon">${icon('code')}</span><strong>Your app</strong><span>Sandboxed iframe, opaque origin</span></div>
    <span class="platform-arrow">${icon('arrow-right')}</span>
    <div class="platform-node platform-node-primary"><span class="platform-node-icon">${icon('shield')}</span><strong>rumahl OS</strong><span>Bridge · permissions · capabilities · leases</span></div>
    <span class="platform-arrow">${icon('arrow-right')}</span>
    <div class="platform-node"><span class="platform-node-icon">${icon('terminal')}</span><strong>Platform service</strong><span>Rust domain, accounts and persistence</span></div>
    <span class="platform-arrow">${icon('arrow-right')}</span>
    <div class="platform-node"><span class="platform-node-icon">${icon('link')}</span><strong>Your services</strong><span>NAS, cloud, smart home — independent</span></div>
  </div>
</section>

<section class="content-section" id="launch">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">From zero to launch</span>
      <h2>The short <span class="gradient-text">version.</span></h2>
      <p>The full walkthrough is detailed. These are the three boundaries every app crosses.</p>
    </div>
  </div>
  <div class="home-steps">
    <div class="home-step">
      <span class="content-area-label">01 / Package</span>
      <h3>Describe the app</h3>
      <p>The signed manifest names the runtime, entrypoint, permissions, settings and capabilities.</p>
      ${code('json', `{
  "formatVersion": 1,
  "publisherId": "com.example",
  "app": {
    "appId": "com.example.notes",
    "version": "1.0.0",
    "runtime": { "kind": "web", "entrypoints": [] },
    "permissions": []
  }
}`)}
    </div>
    <div class="home-step">
      <span class="content-area-label">02 / Sign</span>
      <h3>Authenticate the bytes</h3>
      <p>Ed25519 covers the exact manifest bytes; every payload file is authenticated by SHA-256.</p>
      ${code('bash', `rumahl-package sign \\
  --package dist/notes \\
  --manifest dist/notes/package.json \\
  --keystore keys/example.json`)}
    </div>
    <div class="home-step">
      <span class="content-area-label">03 / Launch</span>
      <h3>Ask the platform</h3>
      <p>The platform imports, authorizes a launch and hands the app a short-lived lease.</p>
      ${code('bash', `POST /api/v1/shell/apps/import
POST /api/v1/shell/apps/{id}/launch

# frameUrl + 90s renewable lease`)}
    </div>
  </div>
</section>

<section class="content-section" id="reference">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Reference, not guesswork</span>
      <h2>Every contract in <span class="gradient-text">one place.</span></h2>
      <p>Written against the current checkout. The API reference lists all 72 routes, including the ones that are easy to miss.</p>
    </div>
    <a class="rwds-link" href="/docs/api/">Open the API reference ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid home-reference-grid">
    <a class="rwds-card content-card home-reference" href="/docs/api/">${icon('code')}<span><strong>HTTP API</strong><small>Shell, apps, files, streams, admin and recovery</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/bridge-reference/">${icon('plug')}<span><strong>Bridge SDK</strong><small>rumahl.bridge.v1 methods, events and errors</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/app-packages/">${icon('package')}<span><strong>Package manifest</strong><small>Runtime kinds, settings, permissions and limits</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/store/">${icon('package')}<span><strong>Store sources</strong><small>API-only, custom storefront and GitHub repositories</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/permissions/">${icon('shield')}<span><strong>Permissions</strong><small>Grants, consent and app-to-app capabilities</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/troubleshooting/">${icon('info')}<span><strong>Troubleshooting</strong><small>Import, launch, bridge, store and consent failures</small></span>${icon('arrow-right')}</a>
  </div>
</section>

<section class="home-cta-section">
  <div class="home-cta-panel">
    <div>
      <span class="content-eyebrow">Read the source</span>
      <h2>Build the missing piece.</h2>
      <p>rumahl is developed in public. Architecture, tests, package tooling and this documentation live in the repository.</p>
    </div>
    <div class="home-actions">
      <a class="rwds-button" data-variant="inverse" href="https://github.com/rumahl/rumahl" target="_blank" rel="noreferrer">Open GitHub ${icon('external')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/">Read the docs</a>
    </div>
  </div>
</section>`,
};
