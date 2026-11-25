import {callout, code, table, pixelScene} from './ui.mjs';

export const architecture = {
  title: 'Architecture — rumahl.dev',
  description: 'The platform invariants, repository boundaries and request path from the OS shell to the Rust domain core.',
  slug: 'architecture',
  active: 'architecture',
  canonical: '/docs/architecture/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Architecture</span></div>
<p class="eyebrow">Platform · architecture</p>
<h1>Architecture.</h1>
<p class="doc-lead">Trace how rumahl OS handles a request from the shell or an installed app. The path explains where the caller’s identity is established, where access is checked and which layer performs the work.</p>
<div class="doc-meta"><span>9 min read</span><span>Updated 24 November 2026</span><span>Source of truth: ARCHITECTURE.md</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<p>For a concrete example of how the platform evaluates grants between apps, see the <a href="/docs/permissions/">permissions and capabilities guide</a>.</p>
<div class="guide-art">${pixelScene('requestPath', 576)}</div>
<h2 id="invariants">Platform invariants</h2>
<ul>
  <li>Core provides mechanisms, not products. Core contains no app-specific behavior.</li>
  <li>Apps never communicate directly with other apps.</li>
  <li>Apps depend on capabilities, not concrete providers.</li>
  <li>Permission request is not permission grant. Capability is not contribution.</li>
  <li>Every operation has an identity.</li>
  <li>Resources are logical references, never host paths.</li>
  <li>First-party and third-party apps use the same platform contracts.</li>
  <li>Privileged OS operations run in isolated services.</li>
  <li>Transport, persistence, authentication and UI concerns stay outside the domain core.</li>
</ul>
${callout('important', 'Boundaries before features', 'A feature that bypasses identity, capability or resource policy is not a shortcut. It is a second architecture.')}

<h2 id="request-path">Request path</h2>
${code('text', `OS shell / app window
        │  same-origin request or bridge call
        ▼
platform-web / platform-api
        │  Host, Origin, CSRF, session
        ▼
platform-service
        │  account, installation, grants, policy
        ▼
domain core
        │  identity, resources, lifecycle
        ▼
persistence / host adapter`, 'flow')}
<p>The frontend and installed apps never perform privileged host operations. A request passes through platform contracts so identity, permissions, resource ownership and policy can be enforced before work leaves the domain.</p>
<p>In a development server, Vite and React SSR sit in front of the same Rust HTTP gateway. Production uses immutable bundles, strict CSP and content-derived build IDs; the authorization boundary is the same.</p>

<h2 id="source-map">Source map</h2>
${table(['Path', 'Responsibility'], [
  ['<code>core/</code>', 'Domain concepts, policies and platform invariants'],
  ['<code>platform-api/</code>', 'Stable contracts without implementation leakage'],
  ['<code>platform-service/</code>', 'Composition of core, auth, persistence and app operations'],
  ['<code>platform-web/</code>', 'HTTP/HTTPS gateway, shell snapshot, apps and OIDC adapter'],
  ['<code>frontend/</code>', 'React shell, SSR, bridge client, UI kit and Storybook'],
  ['<code>ui-contracts/</code>', 'Engine-neutral snapshot, theme and extension contracts'],
  ['<code>account-auth/ · oidc-provider/</code>', 'Local accounts and OpenID Connect'],
  ['<code>app-packages/</code>', 'Signed package manifest, verification, import and CLI'],
  ['<code>app-operations/</code>', 'Durable install/uninstall journal across providers'],
  ['<code>persistence-sqlite/</code>', 'Snapshots, accounts, operations, databases and secrets'],
  ['<code>platform-buildroot/</code>', 'System image and service integration'],
])}

<h2 id="boundaries">Where new code belongs</h2>
<h3>A new permission rule</h3>
<p>It belongs at the backend authorization boundary and in the UI explanation. Hiding a button is not authorization. If the rule changes resource semantics, it belongs in core policy first.</p>
<h3>A new app runtime</h3>
<p>It belongs behind the runtime adapter and the package contract. Do not teach <code>platform-web</code> about a specific container engine or a specific app.</p>
<h3>A new host operation</h3>
<p>It belongs in an isolated service with an explicit contract. The shell should receive a bounded result, never a host path or a privileged socket.</p>
<h3>A new UI state</h3>
<p>If it changes a platform decision, it is not only a UI state. Model it in the contracts and test denial, reconnect and restart behavior.</p>

<h2 id="identity">Identity and resources</h2>
<p>Every relevant operation has an identity. The platform must determine which user, application or service is responsible before privileged work happens. Resources are logical references; the platform resolves them and controls access.</p>
<p>Callers do not select a host path. They name a resource and an operation. The resolution and the authorization are platform work.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-lifecycle/">App lifecycle and data</a> — install, uninstall and databases.</li>
  <li><a href="/docs/identity/">Identity and OIDC</a> — local accounts and consent.</li>
  <li><a href="/docs/testing/">Testing and release</a> — the check matrix.</li>
</ul>
</div>`,
};
