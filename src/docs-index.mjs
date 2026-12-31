import {icon, pixelIcon, pixelScene} from './ui.mjs';

function startCard(href, iconName, label, title, body, action) {
  return `<a class="rwds-card content-card docs-start-card" href="${href}">
    <span class="docs-card-icon">${pixelIcon(iconName, 28)}</span>
    <span class="content-area-label">${label}</span>
    <h3>${title}</h3>
    <p>${body}</p>
    <b>${action} ${icon('arrow-right')}</b>
  </a>`;
}

function guideLink(href, label, title) {
  return `<a class="guide-index-row" href="${href}">
    <span class="content-area-label">${label}</span>
    <strong>${title}</strong>
    ${icon('arrow-right')}
  </a>`;
}

export const docsIndex = {
  title: 'Documentation — rumahl.dev',
  description: 'Developer documentation for rumahl OS: quickstart, task guides, reference contracts and the full rumahl OS user guide.',
  slug: 'overview',
  active: 'overview',
  canonical: '/docs/',
  bodyClass: 'docs',
  content: `<section class="page-header docs-page-header">
  <div class="page-header-inner">
    <div class="page-header-copy">
      <span class="content-eyebrow">${icon('book')} rumahl.dev documentation</span>
      <h1>Find your way <span class="gradient-text">in one step.</span></h1>
      <p class="lead">Start with a task, follow a guide or look up an exact contract. The developer docs cover Apps, Stores, Themes and Platform; the rumahl OS area covers installing and using the operating system itself.</p>
      <button class="content-search" type="button" data-search-open>${icon('search')}<span>Search guides, APIs and contracts…</span><kbd data-search-kbd>⌘K</kbd></button>
    </div>
    <div class="entry-art">${pixelScene('library', 576)}</div>
  </div>
</section>

<section class="content-section" id="start">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Start here</span>
      <h2>What do you need right now?</h2>
      <p>Four entry points for four different jobs. You do not need to read everything before your first package runs.</p>
    </div>
  </div>
  <div class="content-grid docs-onboarding">
    ${startCard('/docs/quickstart/', 'setup', 'I am new', 'Run the developer shell', 'Install the tools, trust the local certificate and sign in to the local rumahl OS shell.', 'Open quickstart')}
    ${startCard('/docs/guides/', 'terminal', 'I have a task', 'Open a how-to guide', 'Send notifications, save settings, call a service or share data between apps — with copyable code.', 'Browse guides')}
    ${startCard('/docs/reference/', 'reference', 'I need a contract', 'Use the reference', 'Bridge methods, permission IDs, HTTP route groups, manifest fields, limits and errors in lookup tables.', 'Open reference')}
    ${startCard('/docs/os/', 'browser', 'I use rumahl OS', 'Read the OS guide', 'Device setup, desktop, Files, Editor, Terminal, Store, Activity Manager, Settings and recovery.', 'Open OS guide')}
  </div>
</section>

<section class="content-section" id="guides">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">How-to guides</span>
      <h2>Solve a concrete task.</h2>
      <p>Each guide names the manifest change, shows the bridge call and explains what happens on denial.</p>
    </div>
    <a class="rwds-link" href="/docs/guides/">All guides ${icon('arrow-right')}</a>
  </div>
  <div class="guide-index">
    ${guideLink('/docs/notifications/', 'Notifications', 'Send notifications and progress updates')}
    ${guideLink('/docs/settings-secrets/', 'Settings', 'Save preferences and write-only secrets')}
    ${guideLink('/docs/network-requests/', 'Network', 'Call a local or remote HTTP service')}
    ${guideLink('/docs/app-to-app/', 'Capabilities', 'Share data between two apps')}
    ${guideLink('/docs/personal-files/', 'Files', 'Read or write personal files the user picks')}
    ${guideLink('/docs/weather-warnings/', 'Warnings', 'Publish OS-owned weather warnings')}
    ${guideLink('/docs/app-diagnostics/', 'Diagnostics', 'Badges, activity reports and permission prompts')}
    ${guideLink('/docs/shell-surfaces/', 'Surfaces', 'Add a companion card or isolated shell panel')}
    ${guideLink('/docs/streams/', 'Streaming', 'Stream container, system and RLR apps')}
    ${guideLink('/docs/publisher-signing/', 'Publishing', 'Download rumahl-package and register your own signing key')}
    ${guideLink('/docs/build-an-app/', 'Tutorial', 'Build, sign, import and launch your first app')}
    ${guideLink('/docs/custom-apps/', 'Local', 'Build and install a custom app ZIP with explicit consent')}
    ${guideLink('/docs/community-store/', 'Stores', 'Build a community or private homelab store from a GitHub repository')}
    ${guideLink('/docs/publish/', 'Distribution', 'Publish an app to the public store')}
  </div>
</section>

<section class="content-section" id="areas">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Documentation areas</span>
      <h2>Explore the full library.</h2>
      <p>Every area has its own sidebar, a reference section and a Do / Don’t checklist.</p>
    </div>
  </div>
  <div class="docs-category-tiles">
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('apps', 280)}</div>
      <span class="content-area-label">Apps</span>
      <h3>Build, host and connect apps</h3>
      <p>From a first web app to container stacks, bridge contracts, permissions and SDKs.</p>
      <ul>
        <li><a href="/docs/apps/">Apps overview</a></li>
        <li><a href="/docs/quickstart/">Quickstart</a></li>
        <li><a href="/docs/build-an-app/">Build your first app</a></li>
        <li><a href="/docs/custom-apps/">Custom apps &amp; ZIPs</a></li>
        <li><a href="/docs/guides/">How-to guides</a></li>
        <li><a href="/docs/app-packages/">Packages &amp; manifest</a></li>
        <li><a href="/docs/runtime-kinds/">Runtime kinds</a></li>
        <li><a href="/docs/reference/">Reference hub</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/apps/">Explore Apps ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('stores', 280)}</div>
      <span class="content-area-label">Stores</span>
      <h3>Publish and distribute</h3>
      <p>The public store at store.rumahl.com, or your own signed catalog and storefront.</p>
      <ul>
        <li><a href="/docs/stores/">Stores overview</a></li>
        <li><a href="/docs/store/">Store contract</a></li>
        <li><a href="/docs/community-store/">Build your own store</a></li>
        <li><a href="/docs/storefront/">Custom storefront</a></li>
        <li><a href="/docs/store-example/">Complete store example</a></li>
        <li><a href="/docs/publish/">Publish an app</a></li>
        <li><a href="/docs/review/">Review &amp; release</a></li>
        <li><a href="/docs/certification/">Certification &amp; trust</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/stores/">Explore Stores ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('themes', 280)}</div>
      <span class="content-area-label">Themes</span>
      <h3>Shape the shell</h3>
      <p>Author RUI themes with semantic tokens, modes and parameters, then package and install them.</p>
      <ul>
        <li><a href="/docs/themes/">Themes overview</a></li>
        <li><a href="/docs/themes/authoring/">Create a theme</a></li>
        <li><a href="/docs/themes/tokens/">Tokens &amp; parameters</a></li>
        <li><a href="/docs/themes/packages/">Package &amp; install</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/themes/">Explore Themes ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('platform', 280)}</div>
      <span class="content-area-label">Platform</span>
      <h3>Understand the system</h3>
      <p>Architecture, local identity, secrets, storage, shell contracts, testing and troubleshooting.</p>
      <ul>
        <li><a href="/docs/platform/">Platform overview</a></li>
        <li><a href="/docs/architecture/">Architecture</a></li>
        <li><a href="/docs/status/">Project status</a></li>
        <li><a href="/docs/identity/">Identity &amp; OIDC</a></li>
        <li><a href="/docs/secrets/">Secrets &amp; storage</a></li>
        <li><a href="/docs/testing/">Testing &amp; release</a></li>
        <li><a href="/docs/troubleshooting/">Troubleshooting</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/platform/">Explore Platform ${icon('arrow-right')}</a>
    </article>
    <article class="docs-category-tile">
      <div class="docs-tile-scene">${pixelScene('workbench', 280)}</div>
      <span class="content-area-label">rumahl OS</span>
      <h3>Use the operating system</h3>
      <p>The user guide for setup, the desktop, built-in apps, Store, recovery and updates.</p>
      <ul>
        <li><a href="/docs/os/">rumahl OS overview</a></li>
        <li><a href="/docs/device-setup/">Device setup &amp; network</a></li>
        <li><a href="/docs/os-desktop/">Desktop, launcher &amp; windows</a></li>
        <li><a href="/docs/os-store/">Store &amp; installed apps</a></li>
        <li><a href="/docs/os-settings/">Settings reference</a></li>
        <li><a href="/docs/os-recovery/">Recovery environment</a></li>
        <li><a href="/docs/storage-updates/">Storage &amp; updates</a></li>
      </ul>
      <a class="docs-tile-link" href="/docs/os/">Explore rumahl OS ${icon('arrow-right')}</a>
    </article>
  </div>
</section>

<section class="content-section" id="reference">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Reference</span>
      <h2>Look it up without reading the manual.</h2>
      <p>Common exact contracts, one click away. The reference hub has the complete lookup tables.</p>
    </div>
    <a class="rwds-link" href="/docs/reference/">Open reference hub ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid docs-legend">
    <a class="rwds-card content-card" href="/docs/bridge-reference/">
      <span class="content-area-label">Bridge</span>
      <h3>Bridge SDK reference</h3>
      <p>Methods, wire protocol, typed helpers, settings, network, capabilities and errors.</p>
      <b>Open the bridge reference ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card" href="/docs/api/">
      <span class="content-area-label">HTTP</span>
      <h3>API reference</h3>
      <p>Every current route grouped by resource and authorization boundary.</p>
      <b>Open API reference ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card" href="/docs/app-packages/">
      <span class="content-area-label">Package</span>
      <h3>App packages &amp; manifest</h3>
      <p>Runtime kinds, entrypoints, settings, permissions, limits and signing.</p>
      <b>Read the package contract ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card" href="/docs/permissions/">
      <span class="content-area-label">Security</span>
      <h3>Permissions &amp; capabilities</h3>
      <p>Scopes, grants, consent, OS permission catalog and app-to-app calls.</p>
      <b>Open the permission catalog ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card" href="/docs/shell-events/">
      <span class="content-area-label">Events</span>
      <h3>Shell events</h3>
      <p>WebSocket event shapes, app operation progress and reconnect rules.</p>
      <b>Open shell events ${icon('arrow-right')}</b>
    </a>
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
