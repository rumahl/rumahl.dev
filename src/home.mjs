import {code, icon} from './ui.mjs';

export const home = {
  title: 'rumahl.dev — Build apps for the home',
  description: 'Developer documentation for rumahl OS: build signed apps, connect local services, use the bridge and work with the platform APIs.',
  slug: 'home',
  bodyClass: 'home',
  canonical: '/',
  content: `<section class="home-hero">
  <div class="hero-panel">
    <div class="hero-copy">
      <p class="eyebrow">${icon('terminal')} rumahl.dev · developer platform</p>
      <h1>Build software that lives <em>at home.</em></h1>
      <p class="hero-lead">Apps, integrations and APIs for rumahl OS — a local platform for the services people already run. Signed packages, explicit permissions and a bridge built for real apps.</p>
      <div class="hero-actions">
        <a class="rwds-button" data-variant="inverse" href="/docs/build-an-app/">Start building ${icon('arrow-right')}</a>
        <a class="rwds-button" data-variant="secondary" href="/docs/api/">Read the API</a>
      </div>
      <div class="hero-meta">
        <span><i class="status-dot"></i> rumahl OS 0.8 · in development</span>
        <span>Apache-2.0 code</span>
        <span>${icon('shield')} local-first by design</span>
      </div>
    </div>
    <div class="hero-visual">
      ${code('bash', `$ rumahl-package verify --package dist/notes
✓ manifest signature  ed25519:9f2c…41ad
✓ 14 payload files       sha256 verified
✓ limits                 within package policy
✓ trust store            publisher com.example

$ rumahl-package sign --package dist/notes
→ dist/notes/package.sig

# import through the shell API
POST /api/v1/shell/apps/import
201 Created · installation 6f18…a2`, 'terminal / package')
    }
      <div class="hero-note"><span>One package. One installation.</span><span>POST /apps/import</span></div>
    </div>
  </div>
</section>

<section class="home-section">
  <div class="section-head">
    <div>
      <p class="eyebrow">Choose your path</p>
      <h2>Start with the thing you want to build.</h2>
    </div>
    <p>Four entry points into the same platform. Each path links to the contracts and examples you need, without a generic quickstart detour.</p>
  </div>
  <div class="path-grid">
    <a class="rwds-card path-card" href="/docs/build-an-app/">
      <span class="card-index">01 / Apps</span>
      <h3>Build your first app</h3>
      <p>Package a web app, sign it, import it and connect it to the shell through the bridge.</p>
      <span class="text-link">Open the tutorial ${icon('arrow-right')}</span>
    </a>
    <a class="rwds-card path-card" href="/docs/integrations/">
      <span class="card-index">02 / Integrations</span>
      <h3>Connect a local service</h3>
      <p>Bring a NAS, private cloud or smart-home system alongside rumahl without replacing it.</p>
      <span class="text-link">Read the integration model ${icon('arrow-right')}</span>
    </a>
    <a class="rwds-card path-card" href="/docs/api/">
      <span class="card-index">03 / APIs</span>
      <h3>Work with the platform API</h3>
      <p>Shell state, app launch, capabilities, streams, settings, consent and the OIDC surface.</p>
      <span class="text-link">Open the reference ${icon('arrow-right')}</span>
    </a>
    <a class="rwds-card path-card" href="/docs/app-hosting/">
      <span class="card-index">04 / Runtime</span>
      <h3>Understand hosting and the bridge</h3>
      <p>Isolated app origins, short-lived launch leases, theme events and capability calls.</p>
      <span class="text-link">Read the runtime contract ${icon('arrow-right')}</span>
    </a>
  </div>
</section>

<section class="home-section">
  <div class="section-head">
    <div>
      <p class="eyebrow">The shape of the platform</p>
      <h2>An app is a guest. The platform is the host.</h2>
    </div>
    <p>Apps never talk to each other directly. They ask the platform, the platform checks the live installation, account and grants, and only then does the operation run.</p>
  </div>
  <div class="diagram">
    <div class="diagram-track">
      <div class="diagram-node"><strong>Your app</strong><span>Sandboxed iframe, opaque origin</span></div>
      <span class="diagram-arrow">→</span>
      <div class="diagram-node primary"><strong>rumahl OS</strong><span>Bridge · permissions · capabilities · leases</span></div>
      <span class="diagram-arrow">→</span>
      <div class="diagram-node"><strong>Platform service</strong><span>Rust domain, accounts and persistence</span></div>
      <span class="diagram-arrow">→</span>
      <div class="diagram-node"><strong>Your services</strong><span>NAS, cloud, smart home — independent</span></div>
    </div>
  </div>
</section>

<section class="home-section">
  <div class="section-head">
    <div>
      <p class="eyebrow">From zero to launch</p>
      <h2>The short version.</h2>
    </div>
    <p>The full walkthrough is detailed. These are the three boundaries every app crosses.</p>
  </div>
  <div class="steps-list">
    <div class="step-card">
      <h3>Package</h3>
      <p>Describe the runtime, entrypoint and requested permissions in a signed manifest.</p>
      ${code('json', `{
  "app": {
    "appId": "com.example.notes",
    "runtime": { "kind": "web" }
  }
}`)}
    </div>
    <div class="step-card">
      <h3>Sign</h3>
      <p>The manifest is covered by Ed25519; every payload file is authenticated by SHA-256.</p>
      ${code('bash', `rumahl-package sign \\
  --package dist/notes \\
  --manifest dist/notes/package.json \\
  --keystore keys/example.json`)}
    </div>
    <div class="step-card">
      <h3>Launch</h3>
      <p>The platform imports, authorizes a launch and hands the app a short-lived lease.</p>
      ${code('bash', `POST /api/v1/shell/apps/import
POST /api/v1/shell/apps/{id}/launch

# frameUrl + 90s renewable lease`)}
    </div>
  </div>
</section>

<section class="home-section">
  <div class="section-head">
    <div>
      <p class="eyebrow">Reference, not guesswork</p>
      <h2>Every contract in one place.</h2>
    </div>
    <p>The API reference is generated from the current checkout, including the routes that are easy to miss.</p>
  </div>
  <div class="ref-grid">
    <a class="ref-card" href="/docs/api/"><span class="ref-icon">${icon('code')}</span><span><strong>HTTP API</strong><span>Shell, apps, files, streams, admin and recovery</span></span>${icon('arrow-right')}</a>
    <a class="ref-card" href="/docs/app-hosting/"><span class="ref-icon">${icon('plug')}</span><span><strong>Bridge protocol</strong><span>rumahl.bridge.v1 methods and channels</span></span>${icon('arrow-right')}</a>
    <a class="ref-card" href="/docs/app-packages/"><span class="ref-icon">${icon('package')}</span><span><strong>Package manifest</strong><span>Runtime kinds, settings, permissions and limits</span></span>${icon('arrow-right')}</a>
    <a class="ref-card" href="/docs/integrations/"><span class="ref-icon">${icon('link')}</span><span><strong>Connectors & OIDC</strong><span>External services and local identity</span></span>${icon('arrow-right')}</a>
  </div>
</section>

<section class="home-cta">
  <div class="home-cta-inner">
    <div>
      <p class="eyebrow">Read the source</p>
      <h2>Build the missing piece.</h2>
      <p>rumahl is developed in public. Architecture, tests, package tooling and this documentation live in the repository.</p>
    </div>
    <div class="home-cta-actions">
      <a class="rwds-button" data-variant="inverse" href="https://github.com/rumahl/rumahl" target="_blank" rel="noreferrer">Open GitHub ${icon('external')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/">Read the docs</a>
    </div>
  </div>
</section>`,
};
