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
<div class="docs-paths" style="max-width:720px">
  <a class="docs-path" href="/docs/">${icon('book')}<strong>Documentation</strong><span>Guides, tutorials and API reference.</span></a>
  <a class="docs-path" href="/docs/api/">${icon('code')}<strong>API reference</strong><span>Every documented route and bridge method.</span></a>
</div>`,
  tocContent: '',
};
