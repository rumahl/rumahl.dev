import {icon} from './ui.mjs';

export const notFound = {
  title: 'Page not found — rumahl.dev',
  description: 'The requested developer documentation page does not exist.',
  slug: '404',
  active: '',
  canonical: '/404',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><span>Not found</span></div>
<p class="eyebrow">${icon('info')} 404</p>
<h1>This page has no home.</h1>
<p class="doc-lead">The URL does not match a current guide or reference page. Start from the documentation index or search the surface.</p>
<div class="content-grid not-found-grid">
  <a class="rwds-card content-card" href="/docs/">${icon('book')}<h3>Documentation</h3><p>Guides, tutorials and API reference.</p></a>
  <a class="rwds-card content-card" href="/docs/api/">${icon('code')}<h3>API reference</h3><p>Every documented route and bridge method.</p></a>
</div>`,
  tocContent: '',
};
