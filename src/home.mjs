import {code, icon, pixelIcon, pixelScene} from './ui.mjs';

function pathCard(href, scene, label, title, body, action) {
  return `<a class="rwds-card content-card home-path" href="${href}">
      <div class="home-card-scene">${pixelScene(scene, 320)}</div>
      <span class="content-area-label">${label}</span>
      <h3>${title}</h3>
      <p>${body}</p>
      <b>${action} ${icon('arrow-right')}</b>
    </a>`;
}

function runtimeCard(iconName, title, status, body, href, action) {
  return `<article class="runtime-card">
    <div class="runtime-card-head">
      <span class="runtime-card-icon">${pixelIcon(iconName, 30)}</span>
      <div>
        <span class="content-area-label">${status}</span>
        <h3>${title}</h3>
      </div>
    </div>
    <p>${body}</p>
    <a class="rwds-link" href="${href}">${action} ${icon('arrow-right')}</a>
  </article>`;
}

function guideCard(href, iconName, label, title, body) {
  return `<a class="rwds-card content-card home-guide-card" href="${href}">
    <span class="home-guide-icon">${icon(iconName, 20)}</span>
    <span class="content-area-label">${label}</span>
    <h3>${title}</h3>
    <p>${body}</p>
    <b>Read the guide ${icon('arrow-right')}</b>
  </a>`;
}

export const home = {
  title: 'rumahl.dev — build apps, stores and integrations for rumahl OS',
  description: 'The developer platform for rumahl OS. Start a local shell, build apps, themes and your own community or private store, and look up the exact bridge, manifest and API contracts.',
  slug: 'home',
  bodyClass: 'home',
  canonical: '/',
  content: `<section class="page-header home-page-header dev-home-hero">
  <div class="page-header-inner">
    <div class="page-header-copy">
      <span class="content-eyebrow">${icon('terminal')} RUMAHL DEVELOPER PLATFORM</span>
      <h1>Build for a more <span class="gradient-text">connected home.</span></h1>
      <p class="lead">Create apps, stores, themes and integrations for rumahl OS. Open source, local-first and built around the user — with a clear permission model instead of a pile of cloud accounts.</p>
      <div class="page-actions">
        <a class="rwds-button" data-variant="primary" href="/docs/quickstart/">Start building ${icon('arrow-right')}</a>
        <a class="rwds-button" data-variant="secondary" href="/docs/">Browse the docs</a>
        <a class="rwds-button" data-variant="secondary" href="https://demo.rumahl.com" target="_blank" rel="noreferrer">Open live demo ${icon('external')}</a>
      </div>
      <div class="page-tags">
        <span class="rwds-tag">Open source · Apache-2.0</span>
        <span class="rwds-tag">rumahl OS 1.0.65 · in active development</span>
        <span class="rwds-tag">npm 0.1.0</span>
      </div>
    </div>
    <div class="entry-art">${pixelScene('workbench', 576)}</div>
  </div>
</section>

<section class="content-section" id="paths">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Choose a path</span>
      <h2>What will you build?</h2>
      <p>Four ways into the platform. Each one has a start guide and an exact reference behind it.</p>
    </div>
    <a class="rwds-link" href="/docs/">Documentation overview ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid home-path-grid">
    ${pathCard('/docs/apps/', 'apps', 'Apps', 'Build experiences for every shell', 'Web, container, streamed and signed system packages share one signed package model, permissions and consent. Start with a web app in minutes.', 'Explore Apps')}
    ${pathCard('/docs/stores/', 'stores', 'Stores', 'Create your own distribution source', 'Publish to the public store or turn a GitHub repository into your own community or private homelab store. The OS Store stays the frontend.', 'Explore Stores')}
    ${pathCard('/docs/themes/', 'themes', 'Themes', 'Give rumahl OS a different personality', 'Author RUI themes with semantic tokens, light and dark modes and safe parameters. Distribute through the same store.', 'Explore Themes')}
    ${pathCard('/docs/integrations/', 'platform', 'Integrations', 'Connect services without replacing them', 'Integrate Home Assistant, Nextcloud or a local service over consented HTTP, OAuth/OIDC and provider capabilities.', 'Explore Integrations')}
  </div>
</section>

<section class="content-section" id="start">
  <div class="home-start-grid">
    <div class="home-start-copy">
      <span class="content-eyebrow">Start here</span>
      <h2>From zero to a running shell in one terminal.</h2>
      <p>The developer server runs the real Rust platform and the React shell on your machine. Trust the local certificate, sign in with the generated account and start building.</p>
      <div class="home-start-options">
        <a class="rwds-card content-card home-start-card" href="/docs/quickstart/">
          <span class="content-area-label">Quickstart · 5 min</span>
          <h3>Run the local shell</h3>
          <p>Clone the repository, start the developer server and open <code>https://localhost:8443</code>.</p>
          <b>Open quickstart ${icon('arrow-right')}</b>
        </a>
        <a class="rwds-card content-card home-start-card" href="/docs/build-an-app/">
          <span class="content-area-label">Full guide · 25 min</span>
          <h3>Build your first app</h3>
          <p>Bundle, sign, import and launch a Notes app with a working bridge connection.</p>
          <b>Start the tutorial ${icon('arrow-right')}</b>
        </a>
      </div>
    </div>
    <div class="home-start-terminal">
      <span class="content-eyebrow">Terminal</span>
      ${code('bash', `git clone https://github.com/rumahl/rumahl.git
cd rumahl

pnpm --dir frontend install --frozen-lockfile
pnpm --dir frontend dev

# open https://localhost:8443`, 'quickstart')}
      <p class="home-start-note">The first start builds the Rust platform and can take a few minutes. Later starts are fast.</p>
    </div>
  </div>
</section>

<section class="content-section" id="runtimes">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Runtime matrix</span>
      <h2>Pick the right runtime before you write code.</h2>
      <p>All runtimes share signed packages and the Store. They differ in isolation, how the UI is hosted and which platform capabilities are available.</p>
    </div>
    <a class="rwds-link" href="/docs/runtime-kinds/">Compare runtimes ${icon('arrow-right')}</a>
  </div>
  <div class="runtime-grid">
    ${runtimeCard('browser', 'Web apps', 'Available · Bridge v1', 'HTML, CSS, JavaScript, React or Vue in an isolated iframe. Use the bridge for notifications, files, settings, network, badges, warnings and capabilities.', '/docs/runtime-kinds/#web', 'Web runtime')}
    ${runtimeCard('server', 'Container apps', 'Available · Service stacks', 'HTTP services with digest-pinned images, private data, optional shared PostgreSQL/MariaDB/Valkey providers and an injected file picker.', '/docs/runtime-kinds/#container', 'Container runtime')}
    ${runtimeCard('terminal', 'Native system packages', 'Signed system only · com.rumahl', 'Native artifacts are reserved for signed rumahl system apps and services verified by the separate system trust store.', '/docs/runtime-kinds/#native', 'System packages')}
    ${runtimeCard('desktop', 'Streamed apps & RLR', 'Display Engine · Alpha', 'Container, native system and upstream Linux apps streamed through the Display Engine. RLR is a system runtime, not a normal app SDK.', '/docs/streams/', 'Streams & RLR')}
  </div>
</section>

<section class="content-section" id="guides">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">How-to guides</span>
      <h2>Start with a task, not a manual.</h2>
      <p>Short recipes with the manifest change, the exact call and the failure cases. No need to read the whole reference first.</p>
    </div>
    <a class="rwds-link" href="/docs/guides/">All how-to guides ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid home-guide-grid">
    ${guideCard('/docs/notifications/', 'info', 'Notifications', 'Send a notification', 'Declare the capability, call rumahl.notify() and respond to action buttons.')}
    ${guideCard('/docs/settings-secrets/', 'key', 'Settings & secrets', 'Remember settings safely', 'Store URLs and preferences per installation and keep API tokens write-only.')}
    ${guideCard('/docs/network-requests/', 'link', 'Network', 'Call a local service', 'Use the brokered HTTP client with explicit origin consent and server-side secrets.')}
    ${guideCard('/docs/app-to-app/', 'plug', 'Capabilities', 'Share data between apps', 'Provide a capability in one app and invoke it from another through the platform.')}
    ${guideCard('/docs/personal-files/', 'file', 'Files', 'Access personal files', 'Open the OS file picker and read or write only the files the user selected.')}
    ${guideCard('/docs/weather-warnings/', 'info', 'Warnings', 'Publish weather warnings', 'Register as a weather-warning source and publish bounded OS-owned alerts.')}
    ${guideCard('/docs/shell-surfaces/', 'layer', 'Surfaces', 'Add a shell surface', 'Declare a companion card or isolated panel in the signed manifest.')}
    ${guideCard('/docs/streams/', 'desktop', 'Streaming', 'Stream a desktop app', 'Use streamPresentation, the Display Engine and the RLR/upstream contract.')}
    ${guideCard('/docs/community-store/', 'store', 'Build your own store', 'Run a community or homelab store from GitHub', 'Store index, packages and themes in one repository, with optional storefront and two separate security pipelines.')}
    ${guideCard('/docs/custom-apps/', 'package', 'Custom apps', 'Install a local app ZIP', 'Package, icon and consent rules for custom apps outside a marketplace.')}
    ${guideCard('/docs/publisher-signing/', 'key', 'Publishing', 'Sign with your own key', 'Download rumahl-package, register your publisher key and sign releases.')}
  </div>
</section>

<section class="content-section" id="why">
  <div class="home-local">
    <div class="home-local-visual">
      <div class="home-local-scene">${pixelScene('home', 520)}</div>
      <div class="home-local-caption"><span>Integrate, don’t replace</span><span>Build once · connect more</span></div>
    </div>
    <div class="home-local-copy">
      <span class="content-eyebrow">The platform model</span>
      <h2>Your services stay independent. <span class="gradient-text">The user stays in control.</span></h2>
      <p>rumahl OS connects the services people already run instead of forcing a migration. Apps get explicit permissions, scoped network consent and a broker that checks every call.</p>
      <div class="home-local-points">
        <div><span>${icon('plug')}</span><strong>Integrate existing services</strong><p>A NAS, Home Assistant, Nextcloud or a small local API remains its own system. An app connects over approved origins or capabilities.</p></div>
        <div><span>${icon('shield')}</span><strong>Explicit boundaries</strong><p>A signed manifest declares needs; the platform grants, checks and revokes them per installation, account and call.</p></div>
        <div><span>${icon('package')}</span><strong>Signed packages, open source</strong><p>Every payload file has a SHA-256 digest and the manifest is signed with Ed25519. The platform is built in public.</p></div>
      </div>
      <a class="rwds-link" href="/docs/integrations/">How integrations work ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<section class="content-section" id="reference">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Reference</span>
      <h2>Need the exact contract?</h2>
      <p>Jump straight to the lookup tables: bridge methods, permission IDs, manifest fields, HTTP route groups, limits and error codes.</p>
    </div>
    <a class="rwds-link" href="/docs/reference/">Open the reference hub ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid home-reference-grid">
    <a class="rwds-card content-card home-reference" href="/docs/reference/">${icon('book')}<span><strong>Reference hub</strong><small>All lookup tables in one place</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/bridge-reference/">${icon('plug')}<span><strong>Bridge SDK</strong><small>Methods, events, types and errors</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/api/">${icon('terminal')}<span><strong>HTTP API</strong><small>Current routes across shell, apps, streams, recovery</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/app-packages/">${icon('package')}<span><strong>Package manifest</strong><small>Runtime, permissions, settings and limits</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/permissions/">${icon('shield')}<span><strong>Permissions</strong><small>Scopes, grants, consent and capabilities</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/shell-events/">${icon('terminal')}<span><strong>Shell events</strong><small>WebSocket events and operation progress</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/versioning/">${icon('layer')}<span><strong>Versions</strong><small>Package, bridge, store and API compatibility</small></span>${icon('arrow-right')}</a>
  </div>
</section>

<section class="home-cta-section">
  <div class="home-cta-card">
    <div>
      <span class="content-eyebrow">Docs for humans and agents</span>
      <h2>Open source, open contracts.</h2>
      <p>Read the source on GitHub, use the generated <code>llms.txt</code> and <code>llms-full.txt</code> for coding agents, or join the community.</p>
    </div>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="https://github.com/rumahl/rumahl" target="_blank" rel="noreferrer">Open GitHub ${icon('external')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/agents/">Agent documentation</a>
    </div>
  </div>
</section>`,
};
