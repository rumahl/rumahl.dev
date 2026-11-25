import {code, icon, pixelScene} from './ui.mjs';

export const home = {
  title: 'rumahl.dev — Build apps for the home',
  description: 'Developer documentation for rumahl OS: build signed apps, publish a store, author a theme, connect services and use the bridge and platform APIs.',
  slug: 'home',
  bodyClass: 'home',
  canonical: '/',
  content: `<section class="page-header home-page-header">
  <div class="page-header-inner">
    <div class="page-header-copy">
      <span class="content-eyebrow">${icon('terminal')} rumahl developers</span>
      <h1>Build software that lives <span class="gradient-text">at home.</span></h1>
      <p class="lead">Apps, stores, themes and platform APIs for rumahl OS — a local-first platform for the services people already run. Signed packages, explicit permissions and one shared Store frontend.</p>
      <div class="page-actions">
        <a class="rwds-button" data-variant="primary" href="/docs/build-an-app/">Start building ${icon('arrow-right')}</a>
        <a class="rwds-button" data-variant="secondary" href="/docs/api/">Read the API</a>
      </div>
      <div class="page-tags">
        <span class="rwds-tag">rumahl OS 0.8 · in development</span>
        <span class="rwds-tag">Apache-2.0</span>
        <span class="rwds-tag">Local-first by design</span>
      </div>
    </div>
    <div class="page-header-code">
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
      <div class="page-code-note"><span>One package. One installation.</span><span>POST /apps/import</span></div>
    </div>
  </div>
</section>

<section class="content-section" id="paths">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Choose your path</span>
      <h2>Start with the thing you want to <span class="gradient-text">build.</span></h2>
      <p>Four areas, one platform. Apps is the largest; each area links to the contract and examples you need.</p>
    </div>
    <a class="rwds-link" href="/docs/">Browse all documentation ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid home-path-grid">
    <a class="rwds-card content-card home-path" href="/docs/apps/">
      <div class="home-card-scene">${pixelScene('apps', 320)}</div>
      <span class="content-area-label">01 / Apps · largest area</span>
      <h3>Build, host and connect apps</h3>
      <p>Package a web app, sign it, connect the bridge and use permissions, APIs and SDKs.</p>
      <b>Explore Apps ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card home-path" href="/docs/stores/">
      <div class="home-card-scene">${pixelScene('stores', 320)}</div>
      <span class="content-area-label">02 / Stores</span>
      <h3>Publish and distribute</h3>
      <p>Build a store source, add a custom storefront and publish signed packages that users can install.</p>
      <b>Explore Stores ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card home-path" href="/docs/themes/">
      <div class="home-card-scene">${pixelScene('themes', 320)}</div>
      <span class="content-area-label">03 / Themes</span>
      <h3>Shape the operating system</h3>
      <p>Author RUI themes, define semantic tokens and package the result for local installation.</p>
      <b>Explore Themes ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card home-path" href="/docs/platform/">
      <div class="home-card-scene">${pixelScene('platform', 320)}</div>
      <span class="content-area-label">04 / Platform</span>
      <h3>Understand the system</h3>
      <p>Architecture, identity, storage and the contracts between the shell and the platform.</p>
      <b>Explore Platform ${icon('arrow-right')}</b>
    </a>
  </div>
</section>

<section class="content-section" id="why">
  <div class="home-local">
    <div class="home-local-visual">
      <div class="home-local-scene">${pixelScene('home', 520)}</div>
      <div class="home-local-caption"><span>Your hardware</span><span>One HTTPS origin</span></div>
    </div>
    <div class="home-local-copy">
      <span class="content-eyebrow">Why local-first</span>
      <h2>The server is already in the <span class="gradient-text">house.</span></h2>
      <p>rumahl OS runs on the machine people already own — a NAS, a mini PC or a spare Linux box. Apps do not need an external account, a vendor cloud or a subscription to reach their data.</p>
      <div class="home-local-points">
        <div><span>${icon('shield')}</span><strong>Explicit boundaries</strong><p>Permissions, capabilities and short-lived leases are checked by the platform, not trusted from the client.</p></div>
        <div><span>${icon('package')}</span><strong>Signed packages</strong><p>A manifest signature plus a SHA-256 digest for every payload file. No directory paths are trusted.</p></div>
        <div><span>${icon('plug')}</span><strong>Services stay independent</strong><p>A NAS, cloud drive or smart-home bridge is an integration — never a dependency of the OS.</p></div>
      </div>
      <a class="rwds-link" href="/docs/architecture/">Read the architecture ${icon('arrow-right')}</a>
    </div>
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
      <div class="home-step-scene">${pixelScene('package', 260)}</div>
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
      <div class="home-step-scene">${pixelScene('sign', 260)}</div>
      <span class="content-area-label">02 / Sign</span>
      <h3>Authenticate the bytes</h3>
      <p>Ed25519 covers the exact manifest bytes; every payload file is authenticated by SHA-256.</p>
      ${code('bash', `rumahl-package sign \\
  --package dist/notes \\
  --manifest dist/notes/package.json \\
  --keystore keys/example.json`)}
    </div>
    <div class="home-step">
      <div class="home-step-scene">${pixelScene('launch', 260)}</div>
      <span class="content-area-label">03 / Launch</span>
      <h3>Ask the platform</h3>
      <p>The platform imports, authorizes a launch and hands the app a short-lived lease.</p>
      ${code('bash', `POST /api/v1/shell/apps/import
POST /api/v1/shell/apps/{id}/launch

# frameUrl + 90s renewable lease`)}
    </div>
  </div>
</section>

<section class="content-section" id="rules">
  <div class="home-rules">
    <div class="home-rules-scene">${pixelScene('guidelines', 420)}</div>
    <div class="home-rules-copy">
      <span class="content-eyebrow">Dos and don’ts</span>
      <h2>Most failures are boundary <span class="gradient-text">mistakes.</span></h2>
      <p>Each area has its own rules. They live with the chapter they belong to, so you can read them before a release instead of searching a central list.</p>
      <div class="home-rules-lists">
        <div class="home-rules-list">
          <strong>${icon('check')} Do</strong>
          <ul>
            <li>Sign the exact manifest bytes.</li>
            <li>Bundle UI assets in the package.</li>
            <li>Label external accounts and their limits.</li>
          </ul>
        </div>
        <div class="home-rules-list home-rules-dont">
          <strong>${icon('x')} Don’t</strong>
          <ul>
            <li>Trust a manifest path or cached grant.</li>
            <li>Relay the shell session into an app.</li>
            <li>Load the UI from a CDN.</li>
          </ul>
        </div>
      </div>
      <div class="home-rules-links">
        <a class="rwds-link" href="/docs/apps/#dos-and-donts">Apps rules ${icon('arrow-right')}</a>
        <a class="rwds-link" href="/docs/themes/#dos-and-donts">Themes rules ${icon('arrow-right')}</a>
        <a class="rwds-link" href="/docs/stores/#dos-and-donts">Stores rules ${icon('arrow-right')}</a>
        <a class="rwds-link" href="/docs/platform/#dos-and-donts">Platform rules ${icon('arrow-right')}</a>
      </div>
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
  <div class="home-cta-card">
    <div>
      <span class="content-eyebrow">Read the source</span>
      <h2>Build the missing piece.</h2>
      <p>rumahl is developed in public. Architecture, tests, package tooling and this documentation live in the repository.</p>
    </div>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="https://github.com/rumahl/rumahl" target="_blank" rel="noreferrer">Open GitHub ${icon('external')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/">Read the docs</a>
    </div>
  </div>
</section>`,
};
