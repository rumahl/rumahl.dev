import {callout, code, table, pixelScene} from './ui.mjs';

export const themeAuthoring = {
  title: 'Create a theme — rumahl.dev',
  description: 'Author, package and install a rumahl UI theme: tokens, modes, parameters, CSS, safe code and validation.',
  slug: 'themes/authoring',
  active: 'theme-authoring',
  canonical: '/docs/themes/authoring/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/themes/">Themes</a><span>/</span><span>Create a theme</span></div>
<p class="eyebrow">Themes · authoring</p>
<h1>Create a theme for the OS.</h1>
<p class="doc-lead">Create a theme that changes how the rumahl shell looks using RUI tokens. Start with a base theme, define light and dark values, then package the theme and try it in Settings.</p>
<div class="doc-meta"><span>15 min read</span><span>Updated 26 November 2026</span><span>RUI · theme package</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<p>Use the <a href="/docs/themes/tokens/">tokens and parameters reference</a> to choose roles before you add package files.</p>
<div class="guide-art">${pixelScene('appearance', 576)}</div>
<h2 id="what-is-a-theme">What a theme is</h2>
<p>RUI is the operating-system design system. A theme is a resolved set of token values, a variant selection and optional metadata. The shell projects it onto the document root as <code>--rumahl-ui-*</code> custom properties. An app never needs to know which theme is active.</p>
${table(['Part', 'Purpose'], [
  ['<code>id</code> / <code>name</code>', 'Stable identity and the label shown in Settings'],
  ['<code>tokens</code>', 'Semantic values for color, material, shape, motion, typography and layout'],
  ['<code>modes</code>', 'Which appearance modes the theme supports: <code>light</code>, <code>dark</code> or both'],
  ['<code>variants</code>', 'Shell layout, launcher layout and window chrome'],
  ['<code>parameters</code>', 'Optional user-facing controls that tune a token'],
  ['<code>css</code>', 'Optional presentation-only stylesheet'],
  ['<code>code</code>', 'Optional theme module; sandboxed by default, full access only with explicit trust'],
  ['<code>preview</code>', 'Optional real preview image in a package'],
])}
${callout('important', 'RUI, not RWDS', 'This page is for the rumahl OS shell and installed apps. Websites, docs and editorial surfaces use RWDS. Do not ship an RUI theme as a website theme.')}

<h2 id="author">1. Author the theme</h2>
<p>Use the public SDK when the theme lives in the RUI workspace. Omitted tokens fall back to the default base, so a theme is always complete.</p>
${code('ts', `import { defineTheme, registerTheme } from "@rumahl/ui/sdk";

export const ocean = registerTheme(defineTheme({
  id: "com.example.ocean",
  name: "Ocean",
  description: "A cool, low-contrast theme for dim rooms.",
  modes: ["light", "dark"],
  base: "iris",
  tokens: {
    "color.accent": "#0b6ea8",
    "color.accent.strong": "#3b9ad1",
    "color.canvas.background": "#071a24",
    "color.panel.background": "#0d2733",
    "color.text.primary": "#eaf4f9",
    "color.text.muted": "#9ab4c2",
    "color.outline": "#ffffff24",
    "shape.radius.window": "16px",
    "material.opacity": "0.72",
    "typography.display": "\\"Fraunces Variable\\", Georgia, serif"
  }
}));`, 'theme.ts')}
<p>Use <code>base: "ground"</code> only when the theme owns its presentation and should not inherit Iris chrome. For most themes, start with Iris and change tokens.</p>

<h2 id="tokens">2. Choose tokens, not pixels</h2>
${table(['Group', 'Typical roles'], [
  ['<code>color.*</code>', 'accent, accent.strong, on.accent, canvas, panel, surface, text.primary, text.muted, outline, shadow'],
  ['<code>material.*</code>', 'blur, saturation, opacity, morphism'],
  ['<code>shape.*</code>', 'window, dock, icon and control radii'],
  ['<code>motion.*</code>', 'duration and easing roles'],
  ['<code>typography.*</code>', 'UI and display families and the type scale'],
  ['<code>layout.*</code>', 'layout primitives for shell and app surfaces'],
  ['<code>texture.wallpaper</code>', 'wallpaper-aware surface treatment'],
  ['<code>icon.gradient</code>', 'system icon artwork'],
])}
<p>Do not hard-code a component color or radius. If a value is missing, add a semantic role to the theme contract rather than reaching into component CSS.</p>
<p>The complete token family and parameter reference is in <a href="/docs/themes/tokens/">Theme tokens and parameters</a>.</p>

<h2 id="package">3. Make a portable package</h2>
<p>The OS installs a <code>theme.json</code> file or a ZIP with <code>theme.json</code> at its root (or one directory deep). A ZIP can name sibling <code>styles.css</code>, <code>code.js</code> and a preview image; their contents are inlined into the installed theme.</p>
${code('text', `ocean/
  theme.json
  styles.css      # optional
  code.js         # optional
  preview.png     # optional
`, 'package layout')}
${code('json', `{
  "id": "com.example.ocean",
  "name": "Ocean",
  "description": "A cool theme for dim rooms.",
  "version": "0.1.0",
  "author": "com.example",
  "modes": ["light", "dark"],
  "variants": {
    "shellLayout": "dock",
    "launcherLayout": "springboard",
    "windowChrome": "standard"
  },
  "tokens": {
    "color.accent": "#0b6ea8",
    "color.canvas.background": "#071a24",
    "color.panel.background": "#0d2733",
    "color.text.primary": "#eaf4f9",
    "shape.radius.window": "16px"
  },
  "css": "styles.css"
}`, 'theme.json')}
${callout('note', 'CSS is presentation only', 'The installed stylesheet is applied CSP-safely. It cannot replace a component contract or grant a capability. Theme code is a separate, explicit trust decision.')}

<h2 id="self-contained">4. Keep the theme self-contained</h2>
<p>A theme must render with the network disconnected. Remote fonts, images, stylesheets and scripts are not theme assets; they are dependencies that can fail, track the user or change after installation. The package already inlines <code>styles.css</code> and optional code.</p>
${table(['Resource', 'Do', 'Don’t'], [
  ['Fonts', 'A system stack or an OS-bundled face', 'Google Fonts, remote <code>@font-face</code> or <code>@import</code>'],
  ['Images and wallpaper', 'Gradients, patterns and token-driven surfaces', 'Remote background images, hotlinked wallpaper or a CDN'],
  ['CSS', 'Local <code>styles.css</code> inlined by the package', '<code>url(https://…)</code> or a remote <code>@import</code>'],
  ['Code', 'Presentation-only theme lifecycle code', '<code>fetch</code>, XHR, WebSocket or a remote script'],
  ['Icons', 'Built-in RUI artwork or tokens', 'A remote icon font or icon CDN'],
  ['Preview', '<code>preview.png</code> for the gallery only', 'Using the preview as a runtime background'],
])}
${code('css', `@import url("https://fonts.googleapis.com/css2?family=Fraunces");
.hero {
  background-image: url("https://cdn.example/wallpaper.jpg");
}`, "don't: remote resources")}
${code('css', `/* Token values come from theme.json; the stylesheet stays local. */
.surface {
  font-family: var(--rumahl-ui-typography-ui);
  background-image:
    linear-gradient(135deg, #0d273300, #0d273366),
    repeating-linear-gradient(90deg, #ffffff08 0 2px, transparent 2px 8px);
}`, 'do: system fonts and local CSS')}
${callout('important', 'No remote asset field in a theme package', 'A package names <code>theme.json</code>, <code>styles.css</code>, <code>code.js</code> and <code>preview.png</code>; their contents are inlined. There is no remote font, image or stylesheet field. If a resource is not packaged or provided by the OS, it is not part of the theme.')}
<p><code>preview.png</code> is gallery metadata. Do not reference it as a runtime background; use tokens, gradients and CSS patterns instead.</p>
<p>If a visual idea seems to require a remote resource, it is not essential to the theme contract. Use a local fallback, a system asset or a token. A theme that cannot render offline is not ready to install.</p>

<h2 id="parameters">5. Add tunable parameters</h2>
<p>A parameter points at one token and asks the shell to render a control. Ranges are clamped; choices are discrete; colours can seed derived roles.</p>
${code('json', `"parameters": [
  {
    "kind": "range",
    "id": "corner",
    "token": "shape.radius.window",
    "min": 0,
    "max": 24,
    "step": 1,
    "label": { "en": "Window corners", "de": "Fensterecken" }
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
]`, 'theme.json excerpt')}
<p>Parameters that reference an unknown token are rejected. A theme can ship its own labels in English and German. See <a href="/docs/themes/tokens/">Tokens and parameters</a> for the complete kinds and rules.</p>

<h2 id="install">6. Test and install</h2>
<ol>
  <li>Open <strong>Settings → Display → Themes</strong>.</li>
  <li>Choose <strong>Install theme</strong> and select the <code>.json</code> or <code>.zip</code> package.</li>
  <li>Review the validation report. A code theme runs sandboxed by default; full shell access needs explicit consent and a trusted code hash.</li>
  <li>Select the theme, switch light/dark and test the parameter controls.</li>
  <li>Check a narrow window, long app titles, reduced motion and a high-contrast display.</li>
  <li>Uninstall or reset to verify the shell returns to a built-in theme cleanly.</li>
</ol>
${callout('warning', 'No code injection from a data theme', 'A JSON theme cannot run JavaScript. If a package contains <code>code.js</code>, review what it does before granting full shell access. Sandboxed code cannot read the shell DOM, cookies or platform APIs.')}

<h2 id="checks">Theme quality checks</h2>
<ul>
  <li>Body and control text keep readable contrast in every supported mode.</li>
  <li>Focus rings remain visible on every surface.</li>
  <li>Reduced motion removes decorative motion without hiding content.</li>
  <li>Long labels and German strings do not clip controls.</li>
  <li>The theme does not depend on a particular wallpaper.</li>
  <li>The theme renders with the network disconnected: no remote font, image, CSS or code request.</li>
  <li>Every parameter writes only its declared token.</li>
  <li>Uninstall restores the previous theme and preferences.</li>
</ul>

<h2 id="distribution">Public distribution</h2>
<p>Themes are distributed through the same public store as apps at <code>store.rumahl.com</code>; package downloads and updates resolve to <code>github.com/rumahl/apps</code>. Local installation still exists for development, offline use and private themes.</p>
<h2 id="limits">Current limits</h2>
<p>Independent theme security certification, a support promise and theme-wide revocation rules are still missing.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/themes/">Themes overview</a> — the four theme docs.</li>
  <li><a href="/docs/themes/tokens/">Tokens and parameters</a> — the complete contract.</li>
  <li><a href="/docs/themes/packages/">Package and install</a> — theme.json, ZIP, trust and validation.</li>
  <li><a href="/docs/shell-ui/">Shell and UI contracts</a> — how themes are applied.</li>
</ul>
</div>`,
};
