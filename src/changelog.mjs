import {icon} from './ui.mjs';

export const changelog = {
  title: 'Documentation changelog — rumahl.dev',
  description: 'Recent changes to the rumahl developer documentation, the store guides, the API reference and the site itself.',
  slug: 'changelog',
  active: 'changelog',
  canonical: '/docs/changelog/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Changelog</span></div>
<p class="eyebrow">Reference · docs</p>
<h1>Documentation changelog.</h1>
<p class="doc-lead">What changed in the developer docs, the references and the site. Dates are the publication date, not a promise of API stability.</p>
<div class="doc-meta"><span>Living page</span><span>Updated 25 November 2026</span><span>Newest first</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<div class="changelog-entry">
  <span class="changelog-date">25 November 2026</span>
  <h2 id="pixel-icons">Pixel icons, dither backgrounds and scoped areas</h2>
  <ul>
    <li>Every functional and content icon in the docs now uses the pixel glyph set.</li>
    <li>Page headers and section heroes carry a subtle accent checker/dither pattern built from RWDS colour roles.</li>
    <li>The sidebar is scoped to the current area: Apps, Stores, Platform or Reference.</li>
    <li>The mobile drawer gets area pills for switching between docs areas.</li>
    <li>The navbar now uses the rumahl.dev wordmark, the footer and favicon use redrawn pixel lockups, and Themes is surfaced in the featured guides.</li>
  </ul>
</div>
<div class="changelog-entry">
  <span class="changelog-date">24 November 2026</span>
  <h2 id="docs-frame">Shopify-style documentation frame</h2>
  <ul>
    <li>Docs now use a white reading frame with a filterable, collapsible section sidebar and an on-this-page rail.</li>
    <li>Every article has a feedback prompt, previous/next navigation and a copy-link action.</li>
    <li>The shell follows the rumahl Design microsite with a blue wayfinding theme.</li>
    <li>The docs landing page has a search-first header, three product-area tiles and a complete page index.</li>
  </ul>
</div>
<div class="changelog-entry">
  <span class="changelog-date">24 November 2026</span>
  <h2 id="storefronts">Storefronts, publishing and trust</h2>
  <ul>
    <li>Documented API-only stores, API stores with a custom storefront and GitHub repositories.</li>
    <li>Added <a href="/docs/storefront/">Build a custom storefront</a>, <a href="/docs/store-guidelines/">Store guidelines</a> and <a href="/docs/store-example/">A complete store source</a>.</li>
    <li>Added <a href="/docs/review/">Review and release</a> and clarified that no certification program exists.</li>
    <li>Documented single-app GitHub sources, package documents and full-access listings.</li>
  </ul>
</div>
<div class="changelog-entry">
  <span class="changelog-date">24 November 2026</span>
  <h2 id="permissions">Permissions and app-to-app communication</h2>
  <ul>
    <li>Added <a href="/docs/permissions/">Permissions and capabilities</a> with scopes, grants and bridge capabilities.</li>
    <li>Added <a href="/docs/bridge-reference/">Bridge SDK reference</a> with the complete <code>rumahl.bridge.v1</code> method surface.</li>
    <li>Added <a href="/docs/api-guide/">HTTP API guide</a> with sessions, limits, request/response examples and status codes.</li>
    <li>Added <a href="/docs/versioning/">Versions and compatibility</a> and <a href="/docs/troubleshooting/">Troubleshooting</a>.</li>
  </ul>
</div>
<div class="changelog-entry">
  <span class="changelog-date">24 November 2026</span>
  <h2 id="store-publish">Store, publish and SDK foundations</h2>
  <ul>
    <li>Added the original <a href="/docs/store/">Build a store</a> and <a href="/docs/publish/">Publish an app</a> guides.</li>
    <li>Added <a href="/docs/certification/">Certification and trust</a>, separating signatures from review and endorsement.</li>
    <li>Added the <a href="/docs/sdks/">SDKs and tools</a> overview for the workspace packages and package CLI.</li>
    <li>Documented the current web, container and native runtime support boundaries.</li>
  </ul>
</div>
<div class="changelog-entry">
  <span class="changelog-date">24 November 2026</span>
  <h2 id="first-site">First complete developer site</h2>
  <ul>
    <li>Published the first local version of rumahl.dev.</li>
    <li>Covered architecture, local setup, app packages, hosting, lifecycle, identity, themes, secrets, storage, shell UI and testing.</li>
    <li>Published the API reference for the 72 <code>/api/</code> routes in the current checkout.</li>
  </ul>
</div>
<p class="changelog-end">${icon('info')} For releases of rumahl OS itself, use the project repository. This page tracks documentation and site changes only.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/">Documentation home</a> — start with a path.</li>
  <li><a href="/docs/versioning/">Versions and compatibility</a> — what the version fields mean.</li>
  <li><a href="/docs/review/">Review and release</a> — ship a signed app with a preflight.</li>
</ul>
</div>`,
};
