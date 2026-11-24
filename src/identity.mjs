import {callout, code, table} from './ui.mjs';

export const identity = {
  title: 'Identity and OpenID Connect — rumahl.dev',
  description: 'Local accounts, sessions, the OpenID Provider and consent for installed applications.',
  slug: 'identity',
  active: 'identity',
  canonical: '/docs/identity/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Identity & OIDC</span></div>
<p class="eyebrow">Identity & security</p>
<h1>Local accounts. Standards-based identity.</h1>
<p class="doc-lead">rumahl OS owns local accounts and acts as its own OpenID Provider. Installed applications can authenticate through a live local session without turning rumahl into a cloud account provider.</p>
<div class="doc-meta"><span>7 min read</span><span>Updated 24 November 2026</span><span>OAuth 2.0 · OpenID Connect</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="accounts">Local accounts</h2>
<p>rumahl supports multiple local user accounts. Account selection and session state are explicit: changing the active desktop account must not silently change an existing app or OAuth session.</p>
<ul>
  <li>A local password login issues a fresh 12-hour <code>__Host-</code> session cookie.</li>
  <li>Credentials and sessions are stored in SQLite and survive server restarts.</li>
  <li>There is no public account-registration endpoint and no universal default password.</li>
  <li>Development credentials are generated into the local state directory, never embedded in source.</li>
</ul>

<h2 id="provider">The OpenID Provider</h2>
<p>rumahl OS is a standards-compliant OpenID Provider for installed applications. Protocol DTOs, tokens and signing keys stay outside the domain core; the account and consent decisions remain local.</p>
${table(['Endpoint', 'Purpose'], [
  ['<code>GET /.well-known/openid-configuration</code>', 'Provider metadata'],
  ['<code>GET /oauth2/jwks</code>', 'Public signing keys'],
  ['<code>GET /oauth2/authorize</code>', 'Authorization request'],
  ['<code>POST /oauth2/authorize/approve</code>', 'Explicit consent'],
  ['<code>POST /oauth2/token</code>', 'Code exchange or refresh'],
  ['<code>GET /oauth2/userinfo</code>', 'User information for authorized clients'],
])}

<h2 id="flow">Flow rules</h2>
<ul>
  <li>Use Authorization Code with PKCE for installed applications.</li>
  <li>No resource-owner password grant is exposed.</li>
  <li>Consent is explicit and revocable. A new scope is a new decision.</li>
  <li>Uninstalling an app revokes its authorization codes, consents, refresh-token family and client registration.</li>
  <li>Local accounts and OIDC sessions are separate from the website account or GitHub account.</li>
</ul>
${callout('important', 'OIDC is optional', 'An app can use local settings, capabilities and data without OIDC. A web app that does not need an external identity should not ask for it.')}

<h2 id="sessions">Sessions and revocation</h2>
<p>A session is a live authorization input, not a permanent identity. Rust revalidates the live account, session, installation and grants at launch and on renewal. An explicit grant for a removed installation cannot authorize its replacement.</p>
<p>The shell should fail closed on a revoked session: close the frame, clear private in-memory state and offer a new login. Do not replay a stale lease or reuse a cached private response.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/secrets/">Secrets and storage</a> — encryption and delivery.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — launch authority.</li>
  <li><a href="/docs/api/">API reference</a> — OIDC and session routes.</li>
</ul>
</div>`,
};
