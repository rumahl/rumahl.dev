import {icon, pixelIcon} from './ui.mjs';

function card(href, iconName, label, title, body, action) {
  return `<a class="rwds-card content-card docs-start-card" href="${href}">
    <span class="docs-card-icon">${pixelIcon(iconName, 28)}</span>
    <span class="content-area-label">${label}</span>
    <h3>${title}</h3>
    <p>${body}</p>
    <b>${action} ${icon('arrow-right')}</b>
  </a>`;
}

export const themes = {
  title: 'Themes — rumahl.dev',
  description: 'Author, package and install RUI themes for rumahl OS: the data contract, token roles, ports, parameters and safe code.',
  slug: 'themes',
  active: 'themes',
  canonical: '/docs/themes/',
  bodyClass: 'docs',
  layout: 'section',
  content: `<section class="section-hero">
  <div class="section-hero-copy">
    <span class="content-eyebrow">${icon('theme')} Themes</span>
    <h1>Themes for rumahl <span class="gradient-text">OS.</span></h1>
    <p class="lead">A theme is data, not a fork of the shell. It supplies semantic tokens, appearance modes and optional presentation; components read the tokens, so one package can restyle the whole OS.</p>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="/docs/themes/authoring/">Create a theme ${icon('arrow-right')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/themes/tokens/">Tokens & parameters</a>
    </div>
    <div class="page-tags">
      <span class="rwds-tag" data-tone="accent">RUI · not RWDS</span>
      <span class="rwds-tag">Light & dark</span>
      <span class="rwds-tag">Sandboxed code</span>
    </div>
  </div>
  <div class="pixel-panel">
    <span class="pixel-panel-grid"></span>
    <span class="pixel-panel-label">themes / appearance</span>
    ${pixelIcon('theme', 152, 'pixel-hero')}
    <span class="pixel-spark spark-one">${pixelIcon('sparkle', 20)}</span>
    <span class="pixel-spark spark-two">${pixelIcon('sparkle', 14)}</span>
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">The contract</span>
      <h2>One theme, every surface.</h2>
      <p>RUI themes change colour, material, shape, motion and typography by writing semantic token values. Components never need to know which theme is active.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/themes/authoring/', 'theme', 'Authoring', 'Create a theme', 'Start from Iris or Ground, define tokens and add user-facing parameters.', 'Start authoring')}
    ${card('/docs/themes/tokens/', 'reference', 'Contract', 'Tokens & parameters', 'Colour, material, shape, motion, typography and parameter kinds.', 'Read the token reference')}
    ${card('/docs/themes/packages/', 'package', 'Packaging', 'Package & install', 'theme.json, ZIP layout, validation, trust and uninstall.', 'Read packaging')}
    ${card('/docs/shell-ui/', 'platform', 'Runtime', 'How themes are applied', 'The shell projects semantic tokens onto the document root.', 'Read the shell contract')}
  </div>
</section>

<section class="docs-section-body">
  <div class="callout-next">
    <div>
      <span class="content-eyebrow">Before you start</span>
      <h2>Themes are RUI, not RWDS.</h2>
      <p>RUI is the operating-system design system. Websites, docs and editorial surfaces use RWDS. Do not ship an RUI theme as a website theme, and do not mix the two token families.</p>
    </div>
    <a class="rwds-button" data-variant="primary" href="/docs/themes/authoring/">Create a theme ${icon('arrow-right')}</a>
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Current state</span>
      <h2>Local packages, not a marketplace.</h2>
      <p>Local installation and validation exist. A public theme marketplace and general third-party distribution are not the same thing as a local package.</p>
    </div>
  </div>
  <ul class="theme-facts">
    <li><strong>Package</strong><span>theme.json, or a ZIP with theme.json at the root or one directory deep.</span></li>
    <li><strong>Modes</strong><span>Light, dark or both; the shell falls back to a supported mode.</span></li>
    <li><strong>Code</strong><span>Optional theme code is sandboxed by default; full shell access needs explicit trust.</span></li>
    <li><strong>Limits</strong><span>No public theme marketplace is available today.</span></li>
  </ul>
</section>`,
};
