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

const themeRules = {
  scene: 'themes',
  title: 'Rules for themes.',
  lead: 'A theme changes semantic tokens, not component structure. It should survive a new component, a new mode and a different screen without knowing which app is on screen — and it should render without the network.',
  dos: [
    {icon: 'palette', text: 'Start from the semantic token set and keep the light and dark roles paired.'},
    {icon: 'settings', text: 'Use parameters for user choices such as accent, density or radius; keep layout structure in the components.'},
    {icon: 'theme', text: 'Test every bundled mode, both color schemes and a 390px viewport.'},
    {icon: 'package', text: 'Ship tokens, assets and the manifest together, and bump the version when any of them changes.'},
    {icon: 'check', text: 'Give every parameter a safe default so the theme still renders when a value is missing.'},
    {icon: 'file', text: 'Keep the theme self-contained: system fonts, tokens and local CSS.'},
    {icon: 'cloudOff', text: 'Test with the network disconnected and keep <code>preview.png</code> out of runtime CSS.'},
  ],
  donts: [
    {icon: 'palette', text: 'Hard-code raw colors outside the token set, or override component internals with theme CSS.'},
    {icon: 'apps', text: 'Depend on a specific app, store catalogue or page being present.'},
    {icon: 'warning', text: 'Edit the synced RWDS files in place instead of extending them.'},
    {icon: 'settings', text: 'Use a parameter to change information architecture or hide required controls.'},
    {icon: 'package', text: 'Publish a theme package without its assets or with a version that did not change.'},
    {icon: 'cloudOff', text: 'Use remote <code>@import</code>, fonts, wallpapers or images.'},
    {icon: 'network', text: 'Fetch data from theme code or make rendering depend on a network call.'},
  ],
};

export const themes = {
  title: 'Themes — rumahl.dev',
  description: 'Author, package and distribute RUI themes for rumahl OS: the data contract, token roles, parameters, safe code and the public store.',
  slug: 'themes',
  active: 'themes',
  canonical: '/docs/themes/',
  bodyClass: 'docs',
  layout: 'section',
  content: `<section class="section-hero">
  <div class="section-hero-copy">
    <span class="content-eyebrow">${icon('theme')} Themes</span>
    <h1>Themes for rumahl <span class="gradient-text">OS.</span></h1>
    <p class="lead">Define the colours, shapes and typography of rumahl OS with RUI tokens. Build light and dark modes, expose settings such as accent colour and package everything the shell needs to render the theme offline. Distribute themes through the same <a href="https://store.rumahl.com/">public store</a> as apps.</p>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="/docs/themes/authoring/">Create a theme ${icon('arrow-right')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/themes/tokens/">Tokens & parameters</a>
    </div>
    <div class="page-tags">
      <span class="rwds-tag" data-tone="accent">RUI · not RWDS</span>
      <span class="rwds-tag">Light & dark</span>
      <span class="rwds-tag">Sandboxed code</span>
      <span class="rwds-tag">No remote assets</span>
      <span class="rwds-tag">store.rumahl.com</span>
    </div>
  </div>
  <div class="entry-art">${pixelScene('appearance', 576)}</div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">The contract</span>
      <h2>One theme, every surface.</h2>
      <p>Start with a base theme and set semantic roles such as surface, text and accent. Define values for both appearance modes if you support them, then use parameters with safe defaults for choices users can adjust in Settings.</p>
    </div>
  </div>
  <div class="content-grid docs-start-grid">
    ${card('/docs/themes/authoring/', 'theme', 'Authoring', 'Create a theme', 'Start from Iris or Ground, define tokens and add user-facing parameters.', 'Start authoring')}
    ${card('/docs/themes/tokens/', 'reference', 'Contract', 'Tokens & parameters', 'Colour, material, shape, motion, typography and parameter kinds.', 'Read the token reference')}
    ${card('/docs/themes/packages/', 'package', 'Packaging', 'Package & install', 'theme.json, ZIP layout, validation, trust and uninstall.', 'Read packaging')}
    ${card('/docs/shell-ui/', 'platform', 'Runtime', 'How themes are applied', 'The shell projects semantic tokens onto the document root.', 'Read the shell contract')}
  </div>
</section>

<section class="docs-section-body" id="self-contained">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Self-contained by default</span>
      <h2>A theme must render without the network.</h2>
      <p>A theme is visual data. Remote fonts, images, styles or scripts are dependencies, not theme assets. Use tokens, local CSS and system resources; keep the preview image for the gallery, not the runtime.</p>
    </div>
    <a class="rwds-link" href="/docs/themes/authoring/#self-contained">Read the theme rules ${icon('arrow-right')}</a>
  </div>
  <div class="asset-feature">
    <div class="asset-feature-visual">
      <div class="asset-feature-scene">${pixelScene('localTheme', 520)}</div>
      <div class="asset-feature-caption"><span>Theme package</span><span>No remote fonts or images</span></div>
    </div>
    <div class="asset-feature-copy">
      <h3>Tokens and local CSS, not a remote asset bundle.</h3>
      <p>The theme package inlines its styles and optional code. It has no remote font or image field, so a theme that needs a CDN is not portable and not offline-safe.</p>
      <ul class="asset-feature-list">
        <li><strong>Fonts:</strong> a system stack or an OS-bundled face; no Google Fonts or remote <code>@font-face</code>.</li>
        <li><strong>Images:</strong> gradients, patterns and token-driven surfaces; <code>preview.png</code> is gallery metadata, not a runtime background.</li>
        <li><strong>Code:</strong> presentation only; no <code>fetch</code>, XHR, WebSocket or remote scripts.</li>
      </ul>
      <a class="rwds-link" href="/docs/themes/packages/#self-contained">Read the packaging check ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<section class="docs-section-body">
  <div class="callout-next">
    <div>
      <span class="content-eyebrow">Before you start</span>
      <h2>Use RUI tokens for the shell</h2>
      <p>Use the RUI token reference when you choose values for the shell, launcher and windows. The RWDS token set belongs to websites and documentation.</p>
    </div>
    <a class="rwds-button" data-variant="primary" href="/docs/themes/authoring/">Create a theme ${icon('arrow-right')}</a>
  </div>
</section>

<section class="docs-section-body">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">Current state</span>
      <h2>Local packages and the public store.</h2>
      <p>Themes install and validate locally, and are distributed through the same public store as apps at <code>store.rumahl.com</code>. Package downloads and updates resolve to <code>github.com/rumahl/apps</code>; local install remains for development, offline use and private themes.</p>
    </div>
  </div>
  <ul class="theme-facts">
    <li><strong>Package</strong><span>theme.json, or a ZIP with theme.json at the root or one directory deep.</span></li>
    <li><strong>Modes</strong><span>Light, dark or both; the shell falls back to a supported mode.</span></li>
    <li><strong>Code</strong><span>Optional theme code is sandboxed by default; full shell access needs explicit trust.</span></li>
    <li><strong>Distribution</strong><span>The public store at store.rumahl.com; downloads and updates from github.com/rumahl/apps.</span></li>
    <li><strong>Limits</strong><span>No independent theme security certification or support promise yet.</span></li>
  </ul>
</section>

${rulesSection(themeRules)}`,
};
