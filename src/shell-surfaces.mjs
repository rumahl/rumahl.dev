import {callout, code, table} from './ui.mjs';

export const shellSurfaces = {
  title: 'Shell surfaces — rumahl.dev',
  description: 'Declare safe shell surfaces in a signed app package: declarative companion cards or isolated web surface frames on the app origin.',
  slug: 'shell-surfaces',
  active: 'shell-surfaces',
  canonical: '/docs/shell-surfaces/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/guides/">Guides</a><span>/</span><span>Shell surfaces</span></div>
<p class="eyebrow">Apps · guide · shell surfaces</p>
<h1>Add a surface to the shell.</h1>
<p class="doc-lead">A surface is a small layer the shell renders outside a normal app window: a desktop companion, badge or panel. Installed apps declare one in their signed manifest. The shell owns placement, chrome, z-order and lifecycle; the app never injects code into the shell realm.</p>
<div class="doc-meta"><span>7 min read</span><span>Updated 27 December 2026</span><span>Package format v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Two tiers', '<strong>Tier A</strong> is declarative: the manifest names enums only and the shell renders the card with its own components (<code>slot</code>, <code>kind</code>, <code>size</code>, <code>placement</code>, <code>tone</code>, <code>icon</code>). <strong>Tier B</strong> adds <code>entrypoint</code> and draws the surface in an isolated, script-only frame on the app origin with a per-surface lease.')}

<h2 id="manifest">Manifest declaration</h2>
<p><code>app.surfaces[]</code> accepts at most four declarations. Each <code>id</code> is a contribution ID and must be unique within the app. Native packages cannot declare surfaces.</p>
${code('json', `{
  "app": {
    "surfaces": [
      {
        "id": "com.example.clock.desktop",
        "slot": "both",
        "kind": "companion",
        "size": "medium",
        "placement": "bottom-right",
        "tone": "accent",
        "icon": "pulse"
      }
    ]
  }
}`, 'Tier A declarative surface')}
${table(['Field', 'Values', 'Meaning'], [
  ['<code>id</code>', 'Contribution ID, e.g. <code>com.example.clock.desktop</code>', 'Stable surface identity'],
  ['<code>slot</code>', '<code>desktop</code>, <code>launcher</code>, <code>both</code>', 'Where the shell shows it'],
  ['<code>kind</code>', '<code>companion</code>, <code>badge</code>, <code>panel</code>', 'Shell-rendered card style'],
  ['<code>size</code>', '<code>small</code>, <code>medium</code>, <code>large</code>', 'Relative card size'],
  ['<code>placement</code>', '<code>top-left</code>, <code>top-right</code>, <code>bottom-left</code>, <code>bottom-right</code>', 'Corner group in the surface layer'],
  ['<code>tone</code>', '<code>accent</code>, <code>neutral</code>, <code>warm</code>, <code>cool</code>, <code>rose</code>, <code>mint</code>', 'Allowlisted tone token'],
  ['<code>icon</code>', '<code>dot</code>, <code>star</code>, <code>bolt</code>, <code>leaf</code>, <code>moon</code>, <code>heart</code>, <code>orbit</code>, <code>pulse</code>', 'Allowlisted shell glyph'],
  ['<code>entrypoint</code>', 'Optional declared <code>web-asset</code> entrypoint ID', 'Tier B: app-authored surface frame'],
])}
<p>For Tier A, clicking the surface opens the app's normal isolated window. The app title comes from the installed catalog; the manifest does not carry arbitrary text, markup or styles.</p>

<h2 id="frame">Tier B: isolated surface frame</h2>
<p>Add an <code>entrypoint</code> that names a declared <code>web-asset</code> entrypoint of the same package. The shell renders it in an iframe with <code>sandbox="allow-scripts"</code> (no <code>allow-same-origin</code>), resolves a short-lived lease on the app's isolated origin and falls back to the Tier A card if the frame cannot be resolved.</p>
${code('json', `{
  "app": {
    "runtime": {
      "kind": "web",
      "entrypoints": [
        { "id": "main", "kind": "web-asset", "path": "index.html" },
        { "id": "overlay", "kind": "web-asset", "path": "overlay.html" }
      ]
    },
    "surfaces": [
      {
        "id": "com.example.weather.overlay",
        "slot": "desktop",
        "kind": "panel",
        "size": "medium",
        "placement": "top-right",
        "tone": "cool",
        "icon": "pulse",
        "entrypoint": "overlay"
      }
    ]
  }
}`, 'Tier B surface with entrypoint')}
<p>Frame URLs must use HTTPS on an isolated app host and must not carry credentials, query or fragment. The frame has no shell cookies, no shell API access and no <code>rumahl.bridge.v1</code> by default. If a surface needs capabilities, that requires a separate consented contract; installation alone is not a grant.</p>

<h2 id="route">Frame route</h2>
${code('http', `POST /api/v1/shell/surfaces/{id}/frame HTTP/1.1
Host: localhost:8443
Origin: https://localhost:8443
Cookie: __Host-rumahl_session=…
Content-Type: application/json

{
  "installationId": "0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f"
}`, 'request a surface frame')}
${code('json', `{
  "frameVersion": 1,
  "surfaceId": "com.example.weather.overlay",
  "appId": "com.example.weather",
  "installationId": "0199a0d2-7e1c-7c2a-9b6e-6f6a1c2d3e4f",
  "lease": "…64 hex…",
  "frameUrl": "https://0199….apps.localhost/launch/…/overlay.html",
  "renewAfterSeconds": 30
}`, 'frame response')}
${table(['Field', 'Meaning'], [
  ['<code>installationId</code>', 'Required installation ID; must belong to the live account'],
  ['<code>lease</code>', 'Optional 64-hex lease from the previous response to renew'],
  ['<code>frameUrl</code>', 'Same-origin lease URL on the app host'],
  ['<code>renewAfterSeconds</code>', 'Renew before the lease expires; an unrenewed frame is removed'],
  ['<code>423</code>', 'Safe mode; response carries <code>{"surfaceError":"safe-mode"}</code>'],
])}
<p>Mutations require the exact shell origin and JSON content type. The body accepts only <code>installationId</code> and optional <code>lease</code>; any other key is rejected with <code>400</code>.</p>

<h2 id="lifecycle">Lifecycle and restrictions</h2>
<ul>
  <li>Surfaces appear in the shell snapshot as contributions and disappear when the app is disabled, uninstalled, hidden in safe mode or unavailable in login/recovery.</li>
  <li>The shell owns placement, z-order and lifecycle; a surface cannot move or cover normal app windows.</li>
  <li>Surface declarations are signed package data. They cannot carry HTML, CSS, SVG, JavaScript URLs or shell code.</li>
  <li>Tier B frames use the app's published web assets only, with relative asset URLs and the same lease isolation as app windows.</li>
  <li>First-party trusted React surfaces are a build-time shell registry, not an installed-app API. Third-party apps use the signed manifest declaration.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-packages/">App packages and manifest</a> — complete manifest schema and signing.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — leases, isolation and hosted apps.</li>
  <li><a href="/docs/api/#apps">API reference: Apps</a> — surface frame and related routes.</li>
  <li><a href="/docs/shell-ui/">Shell &amp; UI</a> — shell routes, snapshots and presentation.</li>
</ul>
</div>`,
};
