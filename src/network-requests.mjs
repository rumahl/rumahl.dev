import {callout, code, table} from './ui.mjs';

export const networkRequests = {
  title: 'Call a service over HTTP — rumahl.dev',
  description: 'How to call a local or remote HTTP service from a rumahl OS web app with the brokered network client, consent, stored secrets and safe error handling.',
  slug: 'network-requests',
  active: 'network-requests',
  canonical: '/docs/network-requests/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/guides/">Guides</a><span>/</span><span>Call a service over HTTP</span></div>
<p class="eyebrow">Apps · guide · integrations</p>
<h1>Call a service over HTTP.</h1>
<p class="doc-lead">Connect to Home Assistant, Nextcloud or another local service without getting a socket, a cookie jar or the API token. The app asks the platform to perform the request to an origin the user approved.</p>
<div class="doc-meta"><span>7 min read</span><span>Updated 27 December 2026</span><span>Web apps · Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Quick answer', 'Declare <code>com.rumahl.os.network</code> for public destinations, plus <code>com.rumahl.os.network.private</code> for LAN/private addresses or <code>com.rumahl.os.network.internal</code> for loopback/internal services (each <code>user-selected</code>). Call <code>rumahl.requestNetwork({ url, headers, secret })</code>; the shell asks for origin consent and records it.')}

<h2 id="manifest">1. Declare network and settings</h2>
${code('json', `{
  "app": {
    "permissions": [
      { "id": "com.rumahl.os.settings", "scope": "app-private", "required": true },
      { "id": "com.rumahl.os.network", "scope": "user-selected", "required": true },
      { "id": "com.rumahl.os.network.private", "scope": "user-selected", "required": false },
      { "id": "com.rumahl.os.network.internal", "scope": "user-selected", "required": false }
    ],
    "settings": [
      { "key": "server.url", "title": "Server address", "type": "text", "required": true },
      { "key": "server.token", "title": "Access token", "type": "secret", "required": true }
    ]
  }
}`, 'package manifest excerpt')}
<p>Keep the base URL in a plain setting and the credential in a <code>secret</code> setting. A <code>http://homeassistant.local:8123</code> LAN address needs <code>.private</code>; <code>http://127.0.0.1:8080</code> needs <code>.internal</code>; public internet hosts need <code>com.rumahl.os.network</code>. Each class must be both declared and granted.</p>

<h2 id="consent">2. Ask and understand consent</h2>
<p>The broker consent unit is one origin <code>scheme://host[:port]</code> plus its private-network scope. A path, query or fragment is not part of the approval. The user can grant a session-only consent or a durable one, and can revoke it later in the app’s settings.</p>
<ol>
  <li>Your app calls <code>requestNetwork</code> with the target URL.</li>
  <li>If the origin has no consent yet, the shell opens its consent dialog showing the exact origin and app title.</li>
  <li>If the user approves, the request is retried through the platform broker.</li>
  <li>If the user declines, the call fails; offer a short explanation instead of looping.</li>
</ol>
${callout('warning', 'Local and private origins are explicit', 'Private and loopback destinations require the <code>allowPrivate</code> option in the consent dialog and the matching network class permission/grant. Link-local, unspecified, broadcast and multicast targets are always refused, even if DNS resolves to them. An administrator can also restrict durable grants to session-only.')}

<h2 id="request">3. Make the request</h2>
${code('ts', `import {
  connectRumahlBridge,
  RumahlBridgeError
} from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
if (rumahl.available) await rumahl.ready();

const settings = await rumahl.settings();
const baseUrl = String(settings.values["server.url"] ?? "");

if (!baseUrl || !settings.secrets.includes("server.token")) {
  showSetupRequired();
} else {
  try {
    const response = await rumahl.requestNetwork({
      url: new URL("/api/states", baseUrl).toString(),
      method: "GET",
      headers: { Accept: "application/json" },
      secret: "server.token",
      maxBytes: 512 * 1024
    });

    if (response.status === 401) {
      showTokenPrompt();
    } else if (response.status >= 400) {
      throw new Error("Service returned HTTP " + response.status);
    } else {
      const states = JSON.parse(response.body);
      renderStates(states);
    }
  } catch (error) {
    if (error instanceof RumahlBridgeError) {
      if (error.code === "denied") showPermissionHelp();
      else if (error.code === "failed") showConnectionHelp();
      else if (error.code === "invalid-params") console.error(error.message);
      else throw error;
    } else {
      showConnectionHelp();
    }
  }
}`, 'src/home-assistant.ts')}
<p>The platform adds <code>Authorization: Bearer &lt;secret&gt;</code> after decrypting the named secret setting. The app never sees the token, the cookie jar or a socket.</p>

<h2 id="rules">Request and transport rules</h2>
${table(['Rule', 'Value'], [
  ['Schemes', 'HTTP and HTTPS only; no credentials or fragments in the URL'],
  ['Methods', '<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>, <code>HEAD</code>'],
  ['Request body', 'Up to 256 KiB, only on mutating methods'],
  ['Response body', '1 MiB default; up to 2 MiB, additionally clamped by <code>maxBytes</code> (min 1024)'],
  ['Timeout', '20 seconds total, 10 seconds connect'],
  ['Headers', 'Up to 16 from an allow-list: <code>Accept</code>, <code>Content-Type</code>, <code>Cache-Control</code>, <code>If-None-Match</code>, <code>If-Modified-Since</code>'],
  ['Forbidden headers', '<code>Authorization</code>, <code>Cookie</code>, <code>Host</code>, <code>Origin</code>'],
  ['Redirects', 'Not followed; a 3xx response is returned as-is'],
  ['Cookies', 'Never sent; <code>Set-Cookie</code> is never exposed'],
  ['WebSocket / SSE', 'Not available through the bridge yet; poll instead'],
  ['Address classes', '<code>public</code> = <code>com.rumahl.os.network</code>; <code>LAN</code> = <code>.private</code>; <code>loopback/internal</code> = <code>.internal</code>'],
])}

<h2 id="response">Response shape</h2>
${code('ts', `const response = await rumahl.requestNetwork({ url: "https://service.local/api" });
// {
//   status: 200,
//   headers: { "content-type": "application/json" },
//   body: "{\\"ok\\":true}",
//   truncated: false
// }`, 'response example')}
<p><code>status</code> is the upstream HTTP status. Check it explicitly: the bridge call succeeds even when the service answered 404 or 500. If <code>truncated</code> is true, the response exceeded <code>maxBytes</code> or the 2 MiB cap; request a smaller range or use pagination.</p>
<p>The HTTP route returns <code>{"outcome":"denied","reason":"…"}</code> with <code>403</code> for <code>approval-required</code>, <code>private-approval-required</code>, <code>not-permitted</code>, <code>blocked-target</code> or <code>upstream-unavailable</code>. The shell maps consent prompts and failures back to the bridge call.</p>

<h2 id="errors">Handle errors</h2>
${table(['Error code', 'Cause', 'What to do'], [
  ['<code>denied</code>', 'Network capability/class not declared or grant missing', 'Declare the matching <code>com.rumahl.os.network</code> class and explain consent'],
  ['<code>invalid-params</code>', 'Bad URL, method, header, body or maxBytes', 'Validate against the rules above'],
  ['<code>failed</code>', 'Consent declined, upstream failed, blocked target or transport error', 'Show the failure and let the user retry; do not loop silently'],
  ['<code>not-embedded</code>', 'Opened outside the shell', 'Use a local demo or fixture in standalone preview'],
  ['<code>timeout</code>', 'Shell did not answer in time', 'Retry once, then show diagnostics'],
])}
${callout('note', 'Do not rely on a particular failure code for consent', 'The shell can surface a declined consent or a transport problem as <code>failed</code>. Always show a clear retry or settings path rather than assuming the request succeeded.')}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/settings-secrets/">Save settings and secrets</a> — store the base URL and token first.</li>
  <li><a href="/docs/integrations/">Connect a service</a> — integration levels, connectors and OIDC.</li>
  <li><a href="/docs/bridge-reference/#network">Bridge reference: network</a> — request type and limits.</li>
  <li><a href="/docs/api-guide/#settings">HTTP API guide</a> — consent routes and broker internals.</li>
</ul>
</div>`,
};
