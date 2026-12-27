import {callout, code, table} from './ui.mjs';

export const troubleshooting = {
  title: 'Troubleshooting — rumahl.dev',
  description: 'Diagnose package import, app launch, bridge, store source, certificate, network consent and settings failures in rumahl OS.',
  slug: 'troubleshooting',
  active: 'troubleshooting',
  canonical: '/docs/troubleshooting/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Troubleshooting</span></div>
<p class="eyebrow">Platform · diagnostics</p>
<h1>Troubleshooting.</h1>
<p class="doc-lead">Most failures are one of five boundaries: package verification, launch authorization, asset publishing, the bridge channel or user consent. Find the boundary before changing code.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 27 December 2026</span><span>Import · launch · bridge · files · warnings · streams</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="first">First checks</h2>
<ol>
  <li>Is the package signed and unchanged since signing?</li>
  <li>Does the catalog list the app as <code>launchable: true</code>?</li>
  <li>Does the error happen at import, at launch, or after the frame loads?</li>
  <li>Is the app calling the bridge, or is it calling the shell API directly?</li>
  <li>Which grant, origin or certificate is missing?</li>
</ol>
${callout('note', 'Read the boundary', 'A rendered error in the app is not proof that the platform denied the call. Check the network/console boundary first, then the UI.')}

<h2 id="import">Package import fails</h2>
${table(['Symptom', 'Likely cause', 'Fix'], [
  ['Signature does not verify', 'Manifest changed after signing; wrong key or trust store', 'Sign the exact manifest bytes and verify with the intended trust store'],
  ['Unknown field', 'Manifest schema mismatch or a typo', 'Remove the field; unknown fields are rejected'],
  ['File digest mismatch', 'A payload file changed after the manifest was written', 'Regenerate the manifest and sign again'],
  ['Package too large', 'Over 2,048 files, 64 MiB per file or 256 MiB total', 'Reduce the payload'],
  ['Manifest too large', 'Over 1 MiB', 'Move data out of the manifest'],
  ['Native runtime rejected', 'An ordinary package declares <code>runtime.kind: native</code> without <code>app.system</code>, a <code>com.rumahl</code> publisher or the system trust store', 'Use web or container for third-party apps; only signed rumahl system packages may be native'],
  ['Native system package rejected', 'Not signed by the system trust store, missing declared <code>system</code> kind, or ABI mismatch', 'Sign with the system trust store, declare <code>app.system</code> and build for the host ABI'],
  ['System package hidden or not installable', 'Normal store/source or non-administrator session', 'Only the canonical official store system path for an administrator/owner installs system packages'],
  ['Container app is not launchable', 'No declared HTTP endpoint, failed readiness or no app-host proxy', 'Declare the endpoint and health path, then check the runtime supervisor, broker and container state'],
  ['Publisher update rejected', 'Publisher identity changed, runtime kind changed, or version is not newer', 'Keep the same publisher and runtime kind and increase the semantic version'],
  ['Stream package fails install', 'Missing compatible provider of <code>com.rumahl.streaming.v1</code> or invalid <code>streamPresentation</code>', 'Install the Display Engine system service and reference a compatible declared entrypoint'],
  ['Service provider package parse fails', '<code>app.service</code> or setting <code>env</code>/<code>default</code> disappeared after signing', 'Check the signed <code>package.json</code>; the current CLI signer does not serialize those fields'],
  ['Installed app cannot launch', 'Publisher or signing key was revoked', 'Stop the running process if needed and uninstall; revocation is loaded at startup'],
])}
${code('bash', `# Verify exactly what the platform will verify.
rumahl-package verify \\
  --package dist/notes \\
  --trust-store trust.json

# Inspect the signed manifest bytes.
sha256sum dist/notes/package.json
cat dist/notes/package.sig.json`, 'shell')}
<p>Do not edit <code>package.json</code> after signing. Re-signing changes the signature envelope and requires the private key; never put the key in the package.</p>

<h2 id="launch">App will not launch</h2>
${table(['Response', 'Meaning', 'Fix'], [
  ['<code>404</code>', 'Unknown app, wrong account or missing launch grant', 'Check the catalog and the live installation'],
  ['<code>423</code>', 'Safe mode is active', 'Open recovery and leave safe mode'],
  ['<code>503</code>', 'Storage, asset publication or runtime unavailable', 'Check the platform service and published assets'],
  ['Blank frame', 'Entrypoint missing, assets unpublished or wrong path', 'Confirm the entrypoint directory and relative asset URLs'],
  ['Frame disappears after 90 seconds', 'Lease renewal stopped', 'Keep the window open and renew every 30 seconds'],
  ['Works in preview, fails in the shell', 'Absolute URLs or an unsupported browser API', 'Use relative asset URLs and the bridge'],
])}
<p>Web and container apps launch through the frame route; web assets must be published under the installation root, and a container must expose a ready HTTP endpoint. Native apps are headless and use the runtime route instead of a frame. A missing asset, failed readiness check or missing runtime keeps the app not launchable or stopped.</p>
${code('json', `{
  "launchVersion": 1,
  "id": "com.example.notes",
  "installationId": "0199…",
  "lease": "…",
  "frameUrl": "https://0199….apps.localhost/launch/…/index.html",
  "renewAfterSeconds": 30
}`, 'expected launch response')}

<h2 id="bridge">Bridge calls fail</h2>
${table(['Code', 'Meaning', 'Fix'], [
  ['<code>not-embedded</code>', 'The page is not inside a shell frame', 'Use the standalone path or launch from the Store'],
  ['<code>timeout</code>', 'No response within 5 seconds', 'Check the handshake, parent frame and shell logs'],
  ['<code>denied</code>', 'Missing permission, grant or consent', 'Declare the capability and request consent'],
  ['<code>no-provider</code>', 'No handler registered for the capability', 'Open the provider app and register the handler'],
  ['<code>unknown-method</code>', 'Method not in the v1 surface', 'Check <code>@rumahl/contracts/bridge</code>'],
  ['<code>provider.invoke</code> never arrives', 'Provider not running or not handshaken', 'Start the provider; delivery waits for its handshake'],
])}
${code('ts', `const rumahl = connectRumahlBridge();
if (!rumahl.available) {
  // This is a standalone preview.
}
const welcome = await rumahl.ready();
console.log(welcome.appId, welcome.methods);`, 'debug handshake')}
<p>A method is refused if the signed manifest did not declare its capability. The shell does not fall back to a broad baseline for a modern manifest.</p>
${callout('warning', 'Do not call the shell API from an app', 'An installed app has an opaque origin and no shell session token. Use the bridge; the shell performs the authorized request.')}

<h2 id="store">Store source fails</h2>
${table(['Symptom', 'Cause', 'Fix'], [
  ['<code>428</code> with a fingerprint', 'Untrusted source certificate', 'Compare the fingerprint, then trust or cancel'],
  ['Index rejected', 'HTTP URL, credentials, fragment, redirect or invalid JSON', 'Serve stable HTTPS JSON without redirects'],
  ['Index works, app is missing', 'Required field invalid', 'Check the required index fields and app IDs'],
  ['Icons or screenshots missing', 'Cross-origin or unsupported image', 'Use the same origin; PNG, JPEG, WebP, GIF or AVIF under 8 MiB'],
  ['GitHub source is empty', 'Wrong owner, repository, ref or directory', 'Resolve the raw <code>store.json</code> URL and open it directly'],
  ['Package URL rejected', 'HTTP or a different certificate decision', 'Use HTTPS; trust the host once'],
  ['App installs but the custom storefront shows different data', 'The website is reading a stale copy', 'Fetch the live index and show fetch errors'],
])}
${code('text', `GitHub source
  github:owner/repo
  github:owner/repo@main/catalog
  https://github.com/owner/repo/tree/main/catalog

Resolves to
  https://raw.githubusercontent.com/owner/repo/main/catalog/store.json`, 'source resolution')}
<p>Only GitHub is recognized by the current source parser. Another Git host is not a supported GitHub source; use an HTTPS index instead.</p>

<h2 id="network">Network consent fails</h2>
${table(['Response', 'Meaning', 'Fix'], [
  ['<code>403 {"reason":"approval-required"}</code>', 'The exact origin is not approved', 'Show the consent dialog for the origin'],
  ['<code>403 {"reason":"private-approval-required"}</code>', 'A private or loopback target needs <code>allowPrivate</code> consent', 'Explain the LAN/internal target and request consent'],
  ['<code>403 {"reason":"blocked-target"}</code>', 'Forbidden destination (link-local/unspecified/multicast or bad URL)', 'Do not retry; the platform will keep refusing'],
  ['<code>403 {"reason":"not-permitted"}</code>', 'Missing network class permission/grant or target class disabled', 'Declare/grant <code>com.rumahl.os.network</code>, <code>.private</code> or <code>.internal</code>'],
  ['<code>403 {"reason":"upstream-unavailable"}</code>', 'The target could not be reached', 'Show a retry/diagnostics path'],
  ['<code>401</code> from the upstream service', 'The service rejected its own auth', 'Check the secret setting and the upstream account'],
  ['3xx from the upstream service', 'Redirects are not followed', 'Call the final URL directly'],
])}
<p>The origin is <code>scheme://host[:port]</code> only. A path, query or fragment is not part of consent. Revocation applies to the next request; a cached private response is not reused.</p>

<h2 id="settings">Settings and secrets</h2>
<ul>
  <li>A required value must be present after the write, or the write is denied.</li>
  <li>A secret is write-only. A read returns the key in <code>secrets</code>, never the plaintext.</li>
  <li><code>null</code> clears an optional value. An empty secret clears the stored secret.</li>
  <li>Settings belong to one installation. A reinstall does not inherit the old installation.</li>
  <li>Limits: 64 settings, 64 KiB per plain value, 16 KiB per secret.</li>
</ul>

<h2 id="files-warnings">Personal files, warnings and streams fail</h2>
${table(['Symptom', 'Cause', 'Fix'], [
  ['Picker returns <code>denied</code>', 'User cancelled or either file permission is missing', 'Declare <code>rumahl.files.read</code>/<code>write</code> and offer a user-triggered picker'],
  ['Read/write returns <code>failed</code>', 'Grant revoked, wrong picked ID, file missing or quota hit', 'Use the exact ID from the picker and re-pick after revocation'],
  ['File write <code>invalid-params</code>', 'Malformed base64 or over 12 MiB decoded', 'Encode valid base64 and stay within the bridge cap'],
  ['Warning publish <code>invalid-params</code>', 'Bad level/ID/expiry or batch > 8', 'Check limits in Weather warnings'],
  ['Warning HTTP <code>429</code>', '16 warnings per source or 64 active overall reached', 'Update/clear old warnings first'],
  ['Stream launch <code>503</code>', 'No configured Display Engine provider or engine unavailable', 'Install <code>com.rumahl.streaming</code> and check system status/logs'],
  ['Stream cookie rejected', 'Grant expired after 60 seconds or wrong path/session', 'Call <code>/streams/{id}/grant</code> again in the same session'],
  ['Surface frame <code>423</code>', 'Safe mode is active', 'Leave safe mode from recovery'],
  ['Permission prompt <code>denied</code>', 'Permission not declared, user declined or durable policy disabled', 'Declare in manifest and handle session/policy refusal'],
])}

<h2 id="artifacts">What to include in a bug report</h2>
<ul>
  <li>The step: import, launch, bridge call, store fetch or network request.</li>
  <li>The exact status code and response body, with secrets removed.</li>
  <li>The manifest excerpt, app ID and version.</li>
  <li>The source URL and whether its certificate was trusted.</li>
  <li>The bridge method and whether <code>ready()</code> resolved.</li>
  <li>The runtime: development server, installed shell or recovery environment.</li>
  <li>Whether the failure is reproducible after a fresh login and a relaunch.</li>
</ul>
${callout('warning', 'Never paste secrets', 'Remove session cookies, private keys, access tokens, lease URLs and personal file paths before sharing logs.')}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/api-guide/">HTTP API guide</a> — request shapes and status codes.</li>
  <li><a href="/docs/bridge-reference/">Bridge SDK reference</a> — methods and error codes.</li>
  <li><a href="/docs/runtime-kinds/">Runtime status</a> — what is actually launchable.</li>
  <li><a href="/docs/testing/">Testing and release</a> — a repeatable verification path.</li>
</ul>
</div>`,
};
