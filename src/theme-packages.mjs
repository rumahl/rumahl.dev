import {callout, code, table} from './ui.mjs';

export const themePackages = {
  title: 'Theme packages and install — rumahl.dev',
  description: 'Package, validate and install an RUI theme: theme.json, ZIP layout, styles.css, code trust, previews, uninstall and troubleshooting.',
  slug: 'themes/packages',
  active: 'theme-packages',
  canonical: '/docs/themes/packages/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/themes/">Themes</a><span>/</span><span>Package & install</span></div>
<p class="eyebrow">Themes · packaging</p>
<h1>Package and install a theme.</h1>
<p class="doc-lead">A theme package is a JSON document or a ZIP with <code>theme.json</code> at its root. Styling is data; code is a separate trust decision.</p>
<div class="doc-meta"><span>9 min read</span><span>Updated 26 November 2026</span><span>RUI · package</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="format">Package format</h2>
<p>The OS accepts a single <code>.json</code> file or a <code>.zip</code> with <code>theme.json</code> at the root or one directory deep. A ZIP may name sibling <code>styles.css</code>, <code>code.js</code> and a preview image; their contents are inlined into the installed theme.</p>
${code('text', `ocean/
  theme.json
  styles.css      # optional
  code.js         # optional
  preview.png     # optional
`, 'package layout')}
${table(['File', 'Required', 'Purpose'], [
  ['<code>theme.json</code>', 'Yes', 'Theme identity, modes, variants, tokens and parameters'],
  ['<code>styles.css</code>', 'No', 'Presentation-only CSS, applied CSP-safely'],
  ['<code>code.js</code>', 'No', 'Optional theme code; sandboxed by default'],
  ['<code>preview.png</code>', 'No', 'Real preview image shown in the gallery'],
])}
<h2 id="self-contained">Self-contained package</h2>
<p>A theme package is self-contained by design. The files in the package are inlined; there is no remote asset field. A theme that loads a remote font, image or stylesheet is not portable and not offline-safe.</p>
${callout('warning', 'No remote assets in a theme package', 'A package inlines <code>theme.json</code>, <code>styles.css</code>, <code>code.js</code> and <code>preview.png</code>. It has no field for a remote font, image or stylesheet. A remote <code>@import</code>, <code>url(https://…)</code> or <code>fetch()</code> makes the theme dependent on a third party; remove it before install.')}

<h2 id="manifest">theme.json</h2>
${code('json', `{
  "id": "com.example.ocean",
  "name": "Ocean",
  "description": "A cool theme for dim rooms.",
  "version": "0.1.0",
  "author": "com.example",
  "modes": ["light", "dark"],
  "base": "iris",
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
  "parameters": [],
  "css": "styles.css"
}`, 'theme.json')}
<p>Omitted tokens fall back to the selected base. Use a stable <code>id</code>; the name is display metadata, not identity.</p>

<h2 id="install">Install and test</h2>
<ol>
  <li>Open <strong>Settings → Display → Themes</strong>.</li>
  <li>Choose <strong>Install theme</strong> and select the <code>.json</code> or <code>.zip</code> package.</li>
  <li>Review the validation report. An invalid token, duplicate id or unknown parameter is rejected.</li>
  <li>Select the theme, switch light/dark and test every parameter control.</li>
  <li>Check a narrow window, long app titles, reduced motion and a high-contrast display.</li>
  <li>Uninstall or reset to verify the shell returns to a built-in theme cleanly.</li>
</ol>
${callout('warning', 'Code is not data', 'A JSON theme cannot run JavaScript. If a package contains <code>code.js</code>, review what it does before granting full shell access. Sandboxed code cannot read the shell DOM, cookies or platform APIs.')}

<h2 id="trust">Code, sandbox and full access</h2>
${table(['Runtime', 'What it can do', 'Trust'], [
  ['No code', 'Tokens, CSS and parameters only', 'No extra consent'],
  ['Sandboxed code', 'Draw inside an isolated layer', 'Sandboxed by default'],
  ['Shell code', 'Legacy full-access module API', 'Explicit consent and trusted code hash'],
])}
<p>A theme that declares no runtime is treated as a shell-code theme for legacy compatibility and needs explicit consent before execution. Prefer data-only or sandboxed themes.</p>

<h2 id="validation">Validation and troubleshooting</h2>
${table(['Symptom', 'Likely cause', 'Fix'], [
  ['Unknown token', 'Parameter or token not in the contract', 'Use a declared token or add the role to the contract'],
  ['Duplicate theme id', 'Another installed theme has the same id', 'Use a stable unique id'],
  ['Invalid mode', 'Mode not in <code>light</code> / <code>dark</code>', 'Declare supported modes only'],
  ['Preview missing', 'No sibling preview image', 'Optional; omit or add a real preview'],
  ['Theme looks incomplete', 'Required base roles omitted', 'Start from the base and override the roles that define the theme'],
  ['Remote URL or network call', 'Theme depends on a remote font, image or request', 'Remove it; use system resources, tokens or local CSS'],
  ['Code does not run', 'Runtime not declared or trust not granted', 'Review the code and grant trust explicitly'],
])}

<h2 id="distribution">Public distribution</h2>
<p>The public store at <code>store.rumahl.com</code> lists themes in the same catalog as apps. Package downloads and updates resolve to <code>github.com/rumahl/apps</code>. Local installation remains for development, offline use and private themes.</p>
<h2 id="limits">Current limits</h2>
<p>Independent theme security certification, a support promise and theme-wide revocation rules are still missing. Uninstall removes the installed theme and its settings; export is available for local packages.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/themes/">Themes overview</a> — the four theme docs.</li>
  <li><a href="/docs/themes/authoring/">Create a theme</a> — the authoring flow.</li>
  <li><a href="/docs/themes/tokens/">Tokens & parameters</a> — the complete contract.</li>
  <li><a href="/docs/shell-ui/">Shell & UI</a> — how the shell applies a theme.</li>
</ul>
</div>`,
};
