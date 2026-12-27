import {callout, code, table} from './ui.mjs';

export const integrations = {
  title: 'Connect a service — rumahl.dev',
  description: 'Integration levels, connector bundles, brokered network access and OpenID Connect for local services.',
  slug: 'integrations',
  active: 'integrations',
  canonical: '/docs/integrations/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Integrations</span></div>
<p class="eyebrow">Apps · integration</p>
<h1>Connect a service without swallowing it.</h1>
<p class="doc-lead">rumahl connects existing services instead of replacing them. The integration level describes who owns installation and updates — not what the app is allowed to do.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 24 November 2026</span><span>Connected · Enhanced · Native</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="levels">Three integration levels</h2>
${table(['Level', 'What rumahl does', 'What stays independent'], [
  ['Connected', 'Links an existing service over its API or URL', 'The service keeps its own lifecycle, accounts and data'],
  ['Enhanced', 'Adds the optional rumahl Connector for deeper capabilities', 'The upstream service remains the system of record'],
  ['Native', 'Installs and manages a supported system', 'The integration still depends on declared capabilities, not installation magic'],
])}
<p>Installation level never grants permissions. A signed system package and a connected app use the same permission and capability checks.</p>

<h2 id="connectors">Connectors</h2>
<p>A connector bundle targets an external service such as Nextcloud, Plex or Home Assistant. The OS installs the bundle, registers the app as an OIDC relying party for that service and exposes the chosen capabilities through the platform.</p>
${code('json', `"connectors": [
  { "target": "nextcloud", "entrypoint": "main" }
]`, 'manifest excerpt')}
${callout('note', 'No frozen universal connector API yet', 'The broader connector specification for arbitrary NAS and smart-home providers is product direction. Provider support varies; the documentation describes current implementation boundaries.')}

<h2 id="network">Brokered network access</h2>
<p>An integration app often needs to reach a LAN service, but it must not receive a socket or a cookie jar. The platform performs the HTTP(S) request after the user approves the exact origin for that installation.</p>
${code('json', `"permissions": [
  { "id": "com.rumahl.os.network", "scope": "user-selected", "required": true },
  { "id": "com.rumahl.os.network.private", "scope": "user-selected", "required": false },
  { "id": "com.rumahl.os.network.internal", "scope": "user-selected", "required": false }
],
"settings": [
  { "key": "ha.url", "title": "Home Assistant address", "type": "text", "required": true },
  { "key": "ha.token", "title": "Access token", "type": "secret", "required": true }
]`, 'manifest excerpt')}
${table(['Contract', 'Boundary'], [
  ['Consent', 'Per installation, user, exact origin and private-network flag; session-bound or durable with an expiry'],
  ['Transport', 'HTTP(S) only, no credentials in the URL, no fragments, no redirect following'],
  ['Targets', 'Public, LAN/private and loopback/internal each require their own permission class and grant; link-local, unspecified, broadcast and multicast are refused even after DNS resolution'],
  ['Secrets', 'Decrypted server-side and attached by the platform; never returned to the app'],
  ['Cookies', 'Never sent; response Set-Cookie is never exposed'],
])}
<p>A denied request returns <code>403</code> with a reason such as <code>approval-required</code>. The shell can then ask the user to approve the exact origin rather than silently retrying.</p>

<h2 id="identity">Identity and OIDC</h2>
<p>rumahl OS is its own standards-compliant OpenID Provider for installed applications. Local accounts stay local; a service can authenticate a user without turning rumahl into a cloud identity provider.</p>
${table(['Endpoint', 'Purpose'], [
  ['<code>/.well-known/openid-configuration</code>', 'Provider metadata'],
  ['<code>/oauth2/jwks</code>', 'Public signing keys'],
  ['<code>/oauth2/authorize</code>', 'Authorization request'],
  ['<code>/oauth2/authorize/approve</code>', 'Explicit consent'],
  ['<code>/oauth2/token</code>', 'Token exchange'],
  ['<code>/oauth2/userinfo</code>', 'User information for authorized clients'],
])}
${callout('important', 'OIDC is not a prerequisite for every app', 'An app can use local data, capabilities or OIDC independently. External services retain their own users and permissions; signing in to rumahl does not silently sign you in to Nextcloud.')}

<h2 id="design">Designing the boundary</h2>
<ul>
  <li>Request the narrowest permission scope that supports the feature.</li>
  <li>Keep service data in the service unless there is a clear reason to copy it.</li>
  <li>Use <code>Resource</code> references, never host paths.</li>
  <li>Test revocation: consent removal must take effect on the next request.</li>
  <li>The integration level is a lifecycle decision, not a shortcut around authorization.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — how a hosted app reaches the platform.</li>
  <li><a href="/docs/app-packages/">App packages</a> — manifest fields and signing.</li>
  <li><a href="/docs/api/">API reference</a> — consent and network routes.</li>
</ul>
</div>`,
};
