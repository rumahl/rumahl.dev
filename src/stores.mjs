import {rulesSection} from './rules.mjs';
import {icon, pixelIcon, pixelScene} from './ui.mjs';

function card(href, iconName, label, title, body, action) {
  return `<a class="rwds-card content-card docs-start-card" href="${href}">
    <span class="docs-card-icon">${pixelIcon(iconName, 28)}</span>
    <span class="content-area-label">${label}</span>
    <h3>${title}</h3>
    <p>${body}</p>
    <b>${action} ${icon('arrow-right')}</b>
  </a>`;
}

const storeRules = {
  scene: 'stores',
  title: 'Rules for stores.',
  lead: 'Every store uses the same OS Store frontend for install and updates. A custom storefront may help people discover packages, but it does not replace the OS Store or its rules.',
  dos: [
    {icon: 'package', text: 'Serve signed packages with clear source metadata, versions and compatibility notes.'},
    {icon: 'check', text: 'Run the publisher preflight before every release and fix what it reports.'},
    {icon: 'store', text: 'Keep one common OS Store frontend for installation, updates and removal.'},
    {icon: 'info', text: 'State limits, support expectations and the current runtime status in the listing.'},
    {icon: 'update', text: 'Link to the exact package and version a user is about to install.'},
  ],
  donts: [
    {icon: 'warning', text: 'Present a signed package as reviewed, certified or endorsed by rumahl.'},
    {icon: 'store', text: 'Build a storefront that replaces installation, checkout or update handling inside the OS.'},
    {icon: 'network', text: 'Mirror packages you do not control or cannot verify.'},
    {icon: 'warning', text: 'Hide a failed preflight, an unsigned artifact or a missing compatibility note.'},
    {icon: 'reference', text: 'Use a custom storefront to bypass the store guidelines that apply to every source.'},
  ],
};

export const stores = {
  title: 'Stores — rumahl.dev',
  description: 'Build a store source from a GitHub repository, run a community or private homelab store with apps, themes and packages, add an optional storefront, publish signed apps and understand the shared OS Store frontend and trust rules.',
  slug: 'stores',
  active: 'stores',
  canonical: '/docs/stores/',
  bodyClass: 'docs',
  layout: 'section',
  content: `<section class="section-hero">
  <div class="section-hero-copy">
    <span class="content-eyebrow">${icon('package')} Stores</span>
    <h1>Publish and <span class="gradient-text">distribute.</span></h1>
    <p class="lead">The public rumahl store is <a href="https://store.rumahl.com/">store.rumahl.com</a>: a storefront and the catalog API at <code>/api/catalog</code> for apps and themes. Package downloads and updates resolve to <a href="https://github.com/rumahl/apps">github.com/rumahl/apps</a>. You do not need a complete distribution platform to run your own: a GitHub repository with <code>store.json</code>, packages and optional themes is a working Community Store or private homelab store, with an optional custom storefront later. Users install and update through the shared Store inside rumahl OS.</p>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="/docs/store/">Build a store ${icon('arrow-right')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/store-guidelines/">Store guidelines</a>
    </div>
    <div class="page-tags">
      <span class="rwds-tag" data-tone="accent">store.rumahl.com</span>
      <span class="rwds-tag">Apps and themes</span>
      <span class="rwds-tag">One OS frontend</span>
      <span class="rwds-tag">Signed packages</span>
    </div>
  </div>
  <div class="entry-art">${pixelScene('catalog', 576)}</div>
</section>

<section class="docs-section-body">
  <div class="callout-next">
    <div>
      <span class="content-eyebrow">The rule that matters</span>
      <h2>One frontend inside rumahl OS.</h2>
      <p>Every configured source is browsed, searched and installed through the common Store app. A custom storefront is an additional website outside the shell, not a replacement for the OS Store.</p>
    </div>
    <a class="rwds-button" data-variant="secondary" href="/docs/store-guidelines/">Read the guidelines ${icon('arrow-right')}</a>
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Sources</span>
      <h2>Choose the store type.</h2>
      <p>The public store at <code>store.rumahl.com</code> is the default destination for apps and themes; its package downloads and updates come from <code>github.com/rumahl/apps</code>. You can also host an HTTPS <code>store.json</code> index, add a custom storefront or use a GitHub source.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/store/', 'store', 'Public store', 'store.rumahl.com', 'The public storefront and catalog API for apps and themes; packages live in github.com/rumahl/apps.', 'Read the store contract')}
    ${card('/docs/store/', 'store', 'API-only', 'The store source contract', 'Every store.json field, source type, trust rule and the shared front page.', 'Read the contract')}
    ${card('/docs/community-store/', 'github', 'GitHub store', 'Build your own store', 'Turn a GitHub repository into a working Community Store or private homelab store for apps, themes and packages, with optional storefront and two security pipelines.', 'Build your own store')}
    ${card('/docs/storefront/', 'apps', 'Custom storefront', 'Add a custom storefront', 'Optional external discovery website for the same signed packages.', 'Build a storefront')}
    ${card('/docs/store-example/', 'package', 'Repository', 'A complete store source', 'A full repository with signing, index, storefront and deployment.', 'Open the example')}
    ${card('/docs/store/#front-page', 'apps', 'Catalogue', 'Store metadata', 'Featured apps, categories, ratings and artwork on the common Store frontend.', 'Read the metadata contract')}
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Publish and trust</span>
      <h2>Make the listing honest.</h2>
      <p>Put the app version, compatibility and support details in the catalogue entry. Sign each release and run the publisher preflight before updating the index. A valid signature identifies the package signer and attests to the integrity of the package. Independent security certification is a separate claim.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/publish/', 'package', 'Publishing', 'Publish an app', 'Package document, catalogue entry, updates and removal.', 'Publish an app')}
    ${card('/docs/review/', 'reference', 'Release', 'Review & release', 'A repeatable publisher preflight, QA and rollback path.', 'Review a release')}
    ${card('/docs/certification/', 'platform', 'Trust', 'Certification & trust', 'What signatures, GitHub developer identity and source trust prove.', 'Read the trust model')}
    ${card('/docs/store-guidelines/', 'terminal', 'Policy', 'Store guidelines', 'The rules for sources, custom storefronts and metadata.', 'Read the rules')}
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Community &amp; homelab</span>
      <h2>Distribution for everyone, not just the official store.</h2>
      <p>A GitHub repository can host your own apps, themes and packages for a household or a public community. The community curates what enters the catalogue; validation, packaging, catalogue generation, updates and advisory sync are automated. Keep integrity checks and trust decisions in two separate pipelines so maintenance grows with releases, not hand edits.</p>
    </div>
    <a class="rwds-link" href="/docs/community-store/">Build your own store ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/community-store/', 'github', 'Guide', 'Build your own store from GitHub', 'Create a working community or private homelab store, optional storefront, curation model and the two security pipelines.', 'Open the guide')}
    ${card('/docs/community-store/#private', 'shield', 'Homelab', 'Private store for your home', 'Own apps, themes and packages without publishing anything publicly.', 'Private store setup')}
    ${card('/docs/custom-apps/', 'package', 'Local', 'Custom apps and ZIP installs', 'The fastest local route for prototypes and private tools, with explicit consent and icon handling.', 'Install custom apps')}
  </div>
</section>

${rulesSection(storeRules)}

<section class="docs-section-body">
  <div class="callout-next">
    <div>
      <span class="content-eyebrow">Next</span>
      <h2>Need to build the app first?</h2>
      <p>Apps covers the package, bridge and permission model that a store distributes.</p>
    </div>
    <a class="rwds-button" data-variant="primary" href="/docs/apps/">Go to Apps ${icon('arrow-right')}</a>
  </div>
</section>`,
};
