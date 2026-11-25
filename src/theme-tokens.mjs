import {callout, code, table} from './ui.mjs';

export const themeTokens = {
  title: 'Theme tokens and parameters — rumahl.dev',
  description: 'The complete RUI theme token and parameter contract: colour, material, shape, motion, typography, modes, variants and control kinds.',
  slug: 'themes/tokens',
  active: 'theme-tokens',
  canonical: '/docs/themes/tokens/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/themes/">Themes</a><span>/</span><span>Tokens & parameters</span></div>
<p class="eyebrow">Themes · contract</p>
<h1>Theme tokens and parameters.</h1>
<p class="doc-lead">A theme is a set of semantic values, not a pile of component overrides. These are the token families, modes and parameter kinds the shell understands.</p>
<div class="doc-meta"><span>9 min read</span><span>Updated 25 November 2026</span><span>RUI · token contract</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="families">Token families</h2>
${table(['Group', 'Roles'], [
  ['<code>color.*</code>', '<code>accent</code>, <code>accent.strong</code>, <code>on.accent</code>, <code>canvas.background</code>, <code>panel.background</code>, <code>surface</code>, <code>text.primary</code>, <code>text.muted</code>, <code>outline</code>, <code>shadow</code>'],
  ['<code>material.*</code>', '<code>blur</code>, <code>saturation</code>, <code>opacity</code>, <code>morphism</code>'],
  ['<code>shape.*</code>', '<code>window</code>, <code>dock</code>, <code>icon</code> and control radii'],
  ['<code>motion.*</code>', '<code>duration</code> and easing roles'],
  ['<code>typography.*</code>', '<code>family</code>, <code>display</code> and type scale'],
  ['<code>layout.*</code>', 'Layout primitives for shell and app surfaces'],
  ['<code>texture.wallpaper</code>', 'Wallpaper-aware surface treatment'],
  ['<code>icon.gradient</code>', 'System icon artwork'],
])}
<p>Write semantic roles, not component selectors. If a component needs a value the contract does not have, add a role to the theme contract instead of reaching into component CSS.</p>
${callout('important', 'The token is the theme API', 'A theme that hard-codes a component colour or radius is outside the contract. It may render on one shell build and break on the next.')}

<h2 id="modes">Modes, bases and variants</h2>
${table(['Field', 'Values', 'Meaning'], [
  ['<code>modes</code>', '<code>["light"]</code>, <code>["dark"]</code>, both', 'Appearance modes the theme supports'],
  ['<code>base</code>', '<code>iris</code>, <code>ground</code>', 'Native chrome or the flat foundation'],
  ['<code>shellLayout</code>', '<code>desktop</code>, <code>dock</code>, <code>launcher</code>', 'Shell presentation'],
  ['<code>launcherLayout</code>', '<code>grid</code>, <code>springboard</code>', 'Launcher arrangement'],
  ['<code>windowChrome</code>', '<code>standard</code>, <code>compact</code>', 'Window title and controls'],
])}
<p><code>iris</code> inherits the native rumahl chrome and is the right base for most themes. <code>ground</code> is a square, flat, shadow-less foundation for a theme that owns its presentation. It is a base, not a complete theme.</p>
<p>The shell resolves the active mode and variant selection. A theme declares what it supports; it does not force a mode onto the user.</p>

<h2 id="parameters">Parameter kinds</h2>
<p>A parameter points at one token and asks the shell to render a control. The shell clamps ranges, validates choices and resolves labels per locale.</p>
${table(['Kind', 'Fields', 'Use'], [
  ['<code>range</code>', '<code>min</code>, <code>max</code>, <code>step</code>, optional <code>unit</code>, <code>decimals</code>', 'Numeric values such as radius, blur or opacity'],
  ['<code>color</code>', 'optional <code>presets[]</code>, <code>seed</code>', 'A colour token; <code>seed</code> recomputes derived roles'],
  ['<code>choice</code>', '<code>options[]</code>', 'A small set of named values, such as material or layout'],
])}
${code('json', `"parameters": [
  {
    "kind": "range",
    "id": "corner",
    "token": "shape.radius.window",
    "min": 0,
    "max": 24,
    "step": 1,
    "unit": "px",
    "label": { "en": "Window corners", "de": "Fensterecken" }
  },
  {
    "kind": "color",
    "id": "accent",
    "token": "color.accent",
    "seed": true,
    "label": { "en": "Accent" }
  },
  {
    "kind": "choice",
    "id": "material",
    "token": "material.blur",
    "options": [
      { "value": "6px", "label": { "en": "Calm" } },
      { "value": "36px", "label": { "en": "Deep glass" } }
    ],
    "label": { "en": "Glass depth" }
  }
]`, 'theme.json parameters')}
${callout('note', 'Unknown tokens are rejected', 'A parameter that points at an unknown token fails validation. A parameter may write only its declared token.')}

<h2 id="example">A complete token set</h2>
${code('json', `{
  "id": "com.example.ocean",
  "name": "Ocean",
  "modes": ["light", "dark"],
  "base": "iris",
  "tokens": {
    "color.accent": "#0b6ea8",
    "color.accent.strong": "#3b9ad1",
    "color.on.accent": "#ffffff",
    "color.canvas.background": "#071a24",
    "color.panel.background": "#0d2733",
    "color.text.primary": "#eaf4f9",
    "color.text.muted": "#9ab4c2",
    "color.outline": "#ffffff24",
    "shape.radius.window": "16px",
    "material.opacity": "0.72",
    "material.blur": "18px",
    "typography.display": "\\"Fraunces Variable\\", Georgia, serif"
  }
}`, 'theme tokens')}
<p>Omitted tokens fall back to the base, so a theme is always complete. That fallback is a floor, not a reason to omit the roles that define the theme.</p>

<h2 id="quality">Quality rules</h2>
<ul>
  <li>Body and control text keep readable contrast in every supported mode.</li>
  <li>Focus rings are visible on every surface.</li>
  <li>Reduced motion removes decorative motion without hiding content.</li>
  <li>Long labels and German strings do not clip controls.</li>
  <li>The theme does not depend on a particular wallpaper.</li>
  <li>Every parameter writes only its declared token.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/themes/authoring/">Create a theme</a> — the authoring flow.</li>
  <li><a href="/docs/themes/packages/">Package & install</a> — theme.json, ZIP, trust and validation.</li>
  <li><a href="/docs/shell-ui/">Shell & UI</a> — how the shell applies a theme.</li>
  <li><a href="https://rumahl.com/design/rui">RUI design documentation</a></li>
</ul>
</div>`,
};
