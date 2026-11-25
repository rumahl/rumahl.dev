import {callout, code, table} from './ui.mjs';

export const shellUi = {
  title: 'Shell and UI contracts — rumahl.dev',
  description: 'One address, two presentations, route ownership, shell snapshots, preferences and theme contracts.',
  slug: 'shell-ui',
  active: 'shell-ui',
  canonical: '/docs/shell-ui/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Shell & UI</span></div>
<p class="eyebrow">Platform · frontend</p>
<h1>One shell. Two presentations.</h1>
<p class="doc-lead">The rumahl OS shell owns OS-level navigation, window behavior and preference state. Apps provide content through explicit contracts; they do not take over the shell.</p>
<div class="doc-meta"><span>7 min read</span><span>Updated 24 November 2026</span><span>Shell contracts</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="address">One address, two presentations</h2>
<p>The same HTTPS origin serves the authenticated desktop shell and the login/SSR entry. The gateway preserves the exact origin for session and CSRF checks. The shell can render desktop and launcher modes without changing the platform boundary.</p>
${table(['Route area', 'Owner'], [
  ['<code>/</code>', 'Shell document and client router'],
  ['<code>/app/:appId/*</code>', 'Installed app host, resolved by the platform'],
  ['<code>/settings/*</code>', 'Shell settings surfaces'],
  ['<code>/recovery</code>', 'Separate recovery environment served by Rust'],
  ['<code>/api/v1/*</code>', 'Platform API, never app-rendered'],
])}

<h2 id="snapshot">Snapshot contracts</h2>
<p>Rust is authoritative for the shell snapshot and authorization. The frontend consumes a bounded snapshot; it does not derive permission from a visible control or a local preference.</p>
<ul>
  <li>Account and session state are explicit.</li>
  <li>App catalog entries are session-filtered and bounded.</li>
  <li>Preferences are versioned and persisted by the platform.</li>
  <li>Live events update the snapshot; a reconnect must re-establish authorization.</li>
</ul>

<h2 id="front-page">Custom front page in the browser</h2>
<p>The shell front page is owned by the shell. It is not a user-supplied HTML slot. Customize it through the supported presentation settings: desktop or launcher mode, launcher/shell layout variants, the active RUI theme, wallpaper and account/device preferences. A web app can be a useful front-page experience, but it opens in an app window; it cannot replace the shell or inject arbitrary chrome.</p>
<ul>
  <li>Use <a href="/docs/themes/authoring/">a theme package</a> for visual identity.</li>
  <li>Use shell and launcher variants for structure, not for embedding arbitrary markup.</li>
  <li>Use a storefront source for a custom catalogue front page; see <a href="/docs/store/">Build a store</a> and <a href="/docs/storefront/">Build a custom storefront</a>.</li>
  <li>There is no documented browser new-tab or shell-homepage plugin API. Do not assume one.</li>
</ul>
${callout('note', 'Storefront front page is metadata-driven', 'A store source controls featured apps, categories, ratings, downloads, icons and screenshots. It cannot inject JavaScript, CSS or a custom layout into the Store.')}

<h2 id="bridge">App surfaces</h2>
<p>An installed app runs in an isolated iframe. The shell owns the frame host, the launch lease and the bridge channel. The app owns only its own document and uses declared bridge methods for information, theme, settings, notifications, windows and capabilities.</p>
${code('text', `shell frame host
   │  postMessage · rumahl.bridge.v1
   ▼
app iframe (opaque origin)
   │  declared methods only
   ▼
platform authorization
   │
   ▼
capability / settings / notification result`, 'bridge boundary')}
${callout('warning', 'No direct app-to-app calls', 'Apps must not open a direct channel to another app. A capability call goes through the platform, which knows the caller, installation and current grants.')}

<h2 id="preferences">Preferences and themes</h2>
<p>The shell owns the active theme and presentation preferences. A theme supplies semantic tokens; components read those tokens rather than local colors. Theme changes are pushed to apps as semantic variables and must respect the user’s reduced-motion setting.</p>
<ul>
  <li>Desktop and launcher modes are shell state, not app routes.</li>
  <li>An app window does not silently change the account session.</li>
  <li>Preferences survive a reload and remain scoped to the account or device as defined.</li>
  <li>Theme variables are projections of tokens, not a second color system.</li>
</ul>

<h2 id="quality">Quality checks</h2>
<p>Shell changes must be checked in the real shell at desktop and narrow widths, with keyboard focus, long app titles, missing app data and revoked sessions. A fixture-only demo cannot validate authentication, persistence or backend permissions.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — launch leases and isolation.</li>
  <li><a href="/docs/testing/">Testing and release</a> — browser and shell checks.</li>
  <li><a href="/docs/api/">API reference</a> — shell and preference routes.</li>
</ul>
</div>`,
};
