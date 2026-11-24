import {icon} from './ui.mjs';

export const docsIndex = {
  title: 'Documentation — rumahl.dev',
  description: 'Guides for building apps, connecting services and working with the rumahl OS platform APIs.',
  slug: 'overview',
  active: 'overview',
  canonical: '/docs/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><span>Documentation</span></div>
<div class="doc-home-hero">
  <p class="eyebrow">${icon('book')} Documentation</p>
  <h1>Build on rumahl.</h1>
  <p class="doc-lead">Everything you need to package an app, connect a local service and work with the platform. Written against the current implementation, with the rough edges left visible.</p>
  <button class="search-trigger" type="button" data-search-open>${icon('search')}<span>Search guides, APIs and contracts…</span><kbd>⌘K</kbd></button>
</div>
<div class="docs-paths">
  <a class="rwds-card docs-path" href="/docs/build-an-app/">${icon('package')}<strong>Build an app</strong><span>A complete walkthrough from an empty folder to a signed, launchable web app.</span></a>
  <a class="rwds-card docs-path" href="/docs/quickstart/">${icon('terminal')}<strong>Set up locally</strong><span>Run the Rust platform, local accounts and the shell on Linux or WSL2.</span></a>
  <a class="rwds-card docs-path" href="/docs/integrations/">${icon('plug')}<strong>Connect a service</strong><span>Bring a NAS, private cloud or smart home alongside rumahl.</span></a>
  <a class="rwds-card docs-path" href="/docs/api/">${icon('code')}<strong>API reference</strong><span>Every documented route, the bridge and the authorization boundary.</span></a>
  <a class="rwds-card docs-path" href="/docs/themes/">${icon('layer')}<strong>Create a theme</strong><span>Tokens, appearance modes, parameters and a portable theme package.</span></a>
  <a class="rwds-card docs-path" href="/docs/runtime-kinds/">${icon('package')}<strong>Runtime kinds</strong><span>What web, container and native apps can do today — and what is blocked.</span></a>
</div>
<div class="runtime-strip">
  <span class="eyebrow">Runtime support</span>
  <a class="rwds-tag" data-tone="accent" href="/docs/build-an-app/">Web · available</a>
  <a class="rwds-tag" data-tone="warning" href="/docs/runtime-kinds/">Container · contract only</a>
  <a class="rwds-tag" href="/docs/runtime-kinds/">Native · not available</a>
</div>
<h2>Featured guides</h2>
<div class="docs-featured">
  <a class="rwds-card docs-feature" href="/docs/build-an-app/"><small>Start here</small><strong>Build your first app</strong><span>Manifest, bridge, capabilities, signing, import and a test checklist.</span></a>
  <a class="rwds-card docs-feature" href="/docs/app-packages/"><small>Reference</small><strong>App packages & manifest</strong><span>Runtime kinds, requested permissions, settings and package limits.</span></a>
  <a class="rwds-card docs-feature" href="/docs/app-hosting/"><small>Runtime</small><strong>Hosting, leases and the bridge</strong><span>Catalog, launch authority, iframe isolation and capability delivery.</span></a>
  <a class="rwds-card docs-feature" href="/docs/integrations/"><small>Integrations</small><strong>Connectors and identity</strong><span>Explicit consent, brokered network access and OpenID Connect.</span></a>
</div>
<h2>Reference</h2>
<div class="ref-grid">
  <a class="ref-card" href="/docs/api/"><span class="ref-icon">${icon('code')}</span><span><strong>API reference</strong><span>HTTP, bridge, OIDC and recovery</span></span>${icon('arrow-right')}</a>
  <a class="ref-card" href="/docs/app-packages/"><span class="ref-icon">${icon('package')}</span><span><strong>Manifest fields</strong><span>Package contract and limits</span></span>${icon('arrow-right')}</a>
  <a class="ref-card" href="/docs/app-hosting/"><span class="ref-icon">${icon('plug')}</span><span><strong>Bridge methods</strong><span>Info, theme, settings and windows</span></span>${icon('arrow-right')}</a>
  <a class="ref-card" href="/docs/quickstart/"><span class="ref-icon">${icon('terminal')}</span><span><strong>Local setup</strong><span>Run the real platform</span></span>${icon('arrow-right')}</a>
  <a class="ref-card" href="/docs/permissions/"><span class="ref-icon">${icon('shield')}</span><span><strong>Permissions & capabilities</strong><span>Grants and app-to-app calls</span></span>${icon('arrow-right')}</a>
  <a class="ref-card" href="/docs/sdks/"><span class="ref-icon">${icon('code')}</span><span><strong>SDKs & tools</strong><span>Bridge client, contracts and CLI</span></span>${icon('arrow-right')}</a>
  <a class="ref-card" href="/docs/store/"><span class="ref-icon">${icon('package')}</span><span><strong>Build a store</strong><span>Sources, metadata and front page</span></span>${icon('arrow-right')}</a>
  <a class="ref-card" href="/docs/publish/"><span class="ref-icon">${icon('external')}</span><span><strong>Publish an app</strong><span>Package document and catalogue entry</span></span>${icon('arrow-right')}</a>
</div>
<p class="doc-meta" style="margin-top:34px">For AI agents: <a href="/docs/ai.md">/docs/ai.md</a> · <a href="/llms.txt">/llms.txt</a></p>`,
  tocContent: '',
};
