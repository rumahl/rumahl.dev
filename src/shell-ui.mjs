import {callout, code, table} from './ui.mjs';

export const shellUi = {
  title: 'Shell and UI contracts — rumahl.dev',
  description: 'One address, three presentations, route ownership, shell snapshots, preferences and theme contracts.',
  slug: 'shell-ui',
  active: 'shell-ui',
  canonical: '/docs/shell-ui/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Shell & UI</span></div>
<p class="eyebrow">Platform · frontend</p>
<h1>One shell. Three presentations.</h1>
<p class="doc-lead">The rumahl OS shell owns OS-level navigation, window behavior, notifications, the file picker and preference state. Apps provide content through explicit contracts; they do not take over the shell. For the user-facing guide see <a href="/docs/os-desktop/">Desktop, launcher and windows</a>.</p>
<div class="doc-meta"><span>9 min read</span><span>Updated 27 December 2026</span><span>Shell contracts</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="address">One address, three presentations</h2>
<p>The same origin serves the authenticated shell over HTTP or HTTPS and the login/setup/SSR entry. The gateway preserves the request origin for session, cookie and CSRF checks. Desktop, Launcher and Mobile are presentation modes of the same shell and platform boundary; on phones the Mobile shell is the default and the experimental desktop opens after rotation.</p>
${table(['Route area', 'Owner'], [
  ['<code>/</code>', 'Shell document and client router'],
  ['<code>/app/:appId/*</code>', 'Installed app host or first-party app window resolved by the platform'],
  ['<code>/streams/:sessionId</code>', 'Display Engine stream window for a streamed app session'],
  ['<code>/settings/*</code>', 'Shell settings surfaces (account, personalization, apps, updates, OS mode, system, administration)'],
  ['<code>/activity</code>', 'Activitys: events, system journal, container archive, app logs and app operations'],
  ['<code>/recovery</code>', 'Separate Live/Boot Recovery Environment served independently of the shell bundles'],
  ['<code>/setup</code>, <code>/login</code>', 'First-run web setup and sign-in served by the gateway'],
  ['<code>/api/v1/*</code>', 'Platform API, never app-rendered'],
])}
<p>First-party apps and installed apps share the same window chrome. First-party apps may declare a <code>customTopbar</code> so their search, actions and titles live in the native titlebar while dragging, window controls and fullscreen remain owned by the shell. When fullscreen hides the titlebar, those actions move into the app surface. The shell also intercepts browser file inputs from web and server/container apps and opens the rumahl OS file picker instead of a native OS dialog. The platform injects a small file-picker script into proxied container HTML to do this without exposing a general bridge.</p>

<h2 id="snapshot">Snapshot contracts</h2>
<p>Rust is authoritative for the shell snapshot and authorization. The frontend consumes a bounded snapshot; it does not derive permission from a visible control or a local preference.</p>
<ul>
  <li>Account and session state are explicit.</li>
  <li>App catalog entries are session-filtered and bounded.</li>
  <li>Preferences are versioned and persisted by the platform.</li>
  <li>Live events (<code>snapshot_changed</code>, <code>state_changed</code>, <code>app_catalog_changed</code>, <code>app_status_changed</code>, <code>app_operation</code>, <code>warnings_changed</code>, <code>system_lifecycle</code>, <code>session_revoked</code>) update the shell; a reconnect must re-establish authorization and reload authoritative HTTP state. See <a href="/docs/shell-events/">Shell events</a>.</li>
</ul>

<h2 id="front-page">Custom front page in the browser</h2>
<p>The shell front page is owned by the shell. It is not a user-supplied HTML slot. Customize it through the supported presentation settings: desktop or launcher mode, launcher/shell layout variants, the active RUI theme, wallpaper and account/device preferences. A web app can be a useful front-page experience, but it opens in an app window; it cannot replace the shell or inject arbitrary chrome.</p>
<ul>
  <li>Use <a href="/docs/themes/authoring/">a theme package</a> for visual identity.</li>
  <li>Use shell and launcher variants for structure, not for embedding arbitrary markup.</li>
  <li>Use a storefront source for a custom catalogue front page; see <a href="/docs/community-store/">Build your own store</a>, <a href="/docs/store/">Store contract</a> and <a href="/docs/storefront/">Build a custom storefront</a>.</li>
  <li>There is no documented browser new-tab or shell-homepage plugin API. Do not assume one.</li>
</ul>
${callout('note', 'Storefront front page is metadata-driven', 'A store source controls featured apps, categories, ratings, downloads, icons and screenshots. It cannot inject JavaScript, CSS or a custom layout into the Store.')}

<h2 id="bridge">Installed app hosting and surfaces</h2>
<p>A web app runs in an isolated iframe. The shell owns the frame host, the launch lease and the bridge channel. The app owns only its own document and uses declared bridge methods for information, diagnostics, theme, settings, notifications, badges, windows, network, files, warnings, permissions and capabilities. Container, streamed and system apps use their own presentation contracts.</p>
<p>Installed apps can also declare signed <code>app.surfaces[]</code>: a declarative shell card (Tier A) or an isolated web surface frame (Tier B) rendered on the app origin with a per-surface lease. See <a href="/docs/shell-surfaces/">Shell surfaces</a>.</p>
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
  <li><a href="/docs/os-desktop/">Desktop, launcher and windows</a> — the user-facing shell guide.</li>
  <li><a href="/docs/os-settings/">Settings reference</a> — themes, accessibility, OS mode and administration.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — launch leases and isolation.</li>
  <li><a href="/docs/testing/">Testing and release</a> — browser and shell checks.</li>
  <li><a href="/docs/api/">API reference</a> — shell and preference routes.</li>
</ul>
</div>`,
};
