import {callout, code, table} from './ui.mjs';

export const appToApp = {
  title: 'Share data between apps — rumahl.dev',
  description: 'How to provide and invoke a capability between two rumahl OS apps through the platform bridge, with manifest declarations, result handling and denial cases.',
  slug: 'app-to-app',
  active: 'app-to-app',
  canonical: '/docs/app-to-app/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/guides/">Guides</a><span>/</span><span>Share data between apps</span></div>
<p class="eyebrow">Apps · guide · capabilities</p>
<h1>Share data between apps.</h1>
<p class="doc-lead">Apps never open a direct channel to each other. A provider declares a capability and registers a handler; a caller asks the platform to invoke it. The platform checks the live installation, account and grants on every call.</p>
<div class="doc-meta"><span>6 min read</span><span>Updated 27 December 2026</span><span>Web apps · Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Quick answer', 'The provider lists its operation in <code>providedCapabilities</code> and calls <code>rumahl.provide(id, handler)</code>. The caller declares <code>com.rumahl.os.capabilities</code> and calls <code>rumahl.invokeCapability(id, resource)</code>.')}

<h2 id="provider">1. Provide a capability</h2>
<p>Use your publisher namespace for the capability id. Declaration says what the app can serve; it does not grant another app access to it.</p>
${code('json', `{
  "app": {
    "appId": "com.example.notes",
    "providedCapabilities": ["com.example.notes.search"]
  }
}`, 'provider manifest excerpt')}
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
if (rumahl.available) await rumahl.ready();

const unregister = rumahl.provide(
  "com.example.notes.search",
  async (invocation) => {
    const key = String(invocation.resource?.key ?? "").toLowerCase();
    return notes
      .filter((note) => note.title.toLowerCase().includes(key))
      .map((note) => ({ id: note.id, title: note.title }));
  }
);

// Call when the app unmounts or the provider stops offering the operation.
// unregister();`, 'provider/src/main.ts')}
<p>A provider can return JSON-serializable data or throw an error. Keep the result shape and error behaviour stable so callers can rely on it.</p>

<h2 id="caller">2. Call the capability</h2>
${code('json', `{
  "app": {
    "permissions": [
      {
        "id": "com.rumahl.os.capabilities",
        "scope": "user-own",
        "required": true,
        "reason": "Search notes provided by an installed notes app"
      }
    ]
  }
}`, 'caller manifest excerpt')}
${code('ts', `const result = await rumahl.invokeCapability(
  "com.example.notes.search",
  { namespace: "com.example.notes", kind: "query", key: "monstera" }
);

if (result.outcome === "invoked") {
  console.log(result.result);
} else {
  showUnavailable(result.outcome);
}`, 'caller/src/main.ts')}
${code('json', `{
  "capability": "com.example.notes.search",
  "outcome": "invoked",
  "result": [{ "id": "2", "title": "Water the monstera" }]
}`, 'BridgeCapabilityResult')}
<p>A resource has the optional fields <code>namespace</code>, <code>kind</code> and <code>key</code>. Use them to describe the query or operation; do not pass host file paths or credentials.</p>

<h2 id="delivery">How delivery works</h2>
<ol>
  <li>The shell asks the platform for the capability. The platform checks the caller’s installation, account, session and permission.</li>
  <li>For a running web provider, the platform returns a browser delivery instruction. The shell delivers <code>provider.invoke</code> to the provider’s frame and returns the result to the caller.</li>
  <li>Always-on container services use the persistent <code>rumahl.channel.v1</code> loopback channel instead of an iframe.</li>
  <li>Apps never learn each other’s iframe references, origins or storage.</li>
</ol>
${callout('note', 'The provider must be available', 'A web capability handler exists only while the provider window is mounted and has completed its bridge handshake. If the provider is closed, the call fails with a missing-provider error; open the provider or offer an inline fallback.')}

<h2 id="errors">Errors and denial</h2>
${table(['Symptom', 'Cause', 'What to do'], [
  ['<code>denied</code>', 'Caller did not declare <code>com.rumahl.os.capabilities</code>, or the live check refused the call', 'Declare the permission and explain the denial to the user'],
  ['<code>invalid-params</code>', 'Missing capability id or malformed resource', 'Send a capability string and valid resource fields'],
  ['<code>no-provider</code> / no provider handler', 'Provider is not installed, not running or did not register the handler', 'Offer a retry or open the provider app'],
  ['<code>failed</code>', 'Provider handler threw or the platform operation failed', 'Show the message and keep the caller usable'],
  ['<code>timeout</code>', 'Provider did not answer within the bridge timeout', 'Retry with a clear pending state'],
])}
<p>A disabled button or hidden menu is not authorization. The platform rechecks every invocation, so a caller that saw a capability in the UI can still be refused.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/permissions/">Permissions and capabilities</a> — scopes, grants and consent.</li>
  <li><a href="/docs/bridge-reference/#capabilities">Bridge reference: capabilities</a> — full result types.</li>
  <li><a href="/docs/reference/">Reference hub</a> — all bridge methods and permissions.</li>
</ul>
</div>`,
};
