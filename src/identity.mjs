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
<div class="doc-meta"><span>12 min read</span><span>Updated 24 November 2026</span><span>OAuth 2.0 · OpenID Connect</span></div>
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
  ['<code>POST /oauth2/token</code>', 'Authorization-code exchange'],
  ['<code>GET /oauth2/userinfo</code>', 'User information for authorized clients'],
])}
<p>The discovery document advertises Authorization Code only, PKCE <code>S256</code>, pairwise subjects, EdDSA ID tokens and the <code>openid</code>, <code>profile</code> and <code>email</code> scopes. There is no implicit flow, password grant or refresh-token grant in the current provider.</p>
${code('json', `{
  "issuer": "https://localhost:8443",
  "authorization_endpoint": "https://localhost:8443/oauth2/authorize",
  "token_endpoint": "https://localhost:8443/oauth2/token",
  "userinfo_endpoint": "https://localhost:8443/oauth2/userinfo",
  "jwks_uri": "https://localhost:8443/oauth2/jwks",
  "response_types_supported": ["code"],
  "grant_types_supported": ["authorization_code"],
  "subject_types_supported": ["pairwise"],
  "id_token_signing_alg_values_supported": ["EdDSA"],
  "code_challenge_methods_supported": ["S256"],
  "token_endpoint_auth_methods_supported": ["client_secret_basic", "none"],
  "scopes_supported": ["openid", "profile", "email"]
}`, 'discovery (shape)')}

<h2 id="flow">Authorization Code + PKCE</h2>
<p>Generate a high-entropy verifier, send its SHA-256 challenge, then present the verifier at the token endpoint. Never put a client secret or a token in a URL.</p>
${code('http', `GET /oauth2/authorize?
  response_type=code&
  client_id=com.example.notes&
  redirect_uri=https%3A%2F%2Fnotes.example%2Fcallback&
  scope=openid%20profile&
  state=<random-state>&
  nonce=<random-nonce>&
  code_challenge=<BASE64URL(SHA256(verifier))>&
  code_challenge_method=S256 HTTP/1.1
Host: localhost:8443`, 'authorization request')}
<p>The provider shows a local consent page. The user approves or denies the requested scopes for the live local account and session. Approval is a same-origin form post, not a JSON API.</p>
${code('http', `POST /oauth2/token HTTP/1.1
Host: localhost:8443
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&
code=<authorization-code>&
redirect_uri=https%3A%2F%2Fnotes.example%2Fcallback&
client_id=com.example.notes&
code_verifier=<original-verifier>`, 'token exchange')}
${code('json', `{
  "access_token": "…",
  "id_token": "…",
  "token_type": "Bearer",
  "expires_in": 900,
  "scope": "openid profile"
}`, 'token response')}
<p>Access tokens and ID tokens expire after 15 minutes. The current provider does not issue refresh tokens; re-run the authorization flow when a token expires. The <code>id_token</code> is signed with EdDSA and uses a pairwise subject per client.</p>

<h2 id="userinfo">UserInfo and claims</h2>
${code('http', `GET /oauth2/userinfo HTTP/1.1
Host: localhost:8443
Authorization: Bearer <access-token>`, 'userinfo request')}
${code('json', `{
  "sub": "<pairwise-subject>",
  "name": "Ada",
  "email": "ada@example.invalid",
  "email_verified": true
}`, 'userinfo response (shape)')}
${table(['Claim', 'Scope', 'Notes'], [
  ['<code>sub</code>', '<code>openid</code>', 'Pairwise subject; stable for this client, not global across clients'],
  ['<code>name</code>', '<code>profile</code>', 'Display name when available'],
  ['<code>email</code>', '<code>email</code>', 'Email when available'],
  ['<code>email_verified</code>', '<code>email</code>', 'Whether the account marked the address verified'],
  ['<code>auth_time</code>', '<code>openid</code>', 'ID token claim for the authentication time'],
  ['<code>nonce</code>', '<code>openid</code>', 'Echoed into the ID token for replay protection'],
])}

<h2 id="errors">Protocol errors</h2>
${table(['Error', 'Meaning'], [
  ['<code>invalid_request</code>', 'Missing or malformed parameter'],
  ['<code>invalid_client</code>', 'Unknown client or failed client authentication'],
  ['<code>invalid_grant</code>', 'Bad, expired or already-used authorization code; wrong redirect or verifier'],
  ['<code>unsupported_response_type</code>', 'Only <code>code</code> is supported'],
  ['<code>invalid_scope</code>', 'A scope the client is not allowed to request'],
  ['<code>access_denied</code>', 'The user denied consent'],
])}

<h2 id="rules">Flow rules</h2>
<ul>
  <li>Use Authorization Code with PKCE for installed applications.</li>
  <li>No resource-owner password grant, implicit flow or refresh-token grant is exposed.</li>
  <li>Consent is explicit and revocable. A new scope is a new decision.</li>
  <li>Uninstalling an app revokes its authorization codes, consents, access tokens and client registration.</li>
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
