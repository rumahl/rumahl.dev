import {callout, code, table} from './ui.mjs';

export const versioning = {
  title: 'Versions and compatibility — rumahl.dev',
  description: 'The versioned contracts in rumahl OS: package format, bridge protocol, store index, API response versions, app identity and the current compatibility policy.',
  slug: 'versioning',
  active: 'versioning',
  canonical: '/docs/versioning/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Versions & compatibility</span></div>
<p class="eyebrow">Reference · compatibility</p>
<h1>Versions and compatibility.</h1>
<p class="doc-lead">rumahl versions its contracts independently of the operating system release. A package format, a store index and a bridge protocol are separate promises; do not infer one from another.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 31 December 2026</span><span>Current contract versions</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="surfaces">Versioned surfaces</h2>
${table(['Contract', 'Current version', 'Where it appears'], [
  ['Package format', '<code>formatVersion: 1</code>', '<code>package.json</code>'],
  ['Package document envelope', '<code>packageVersion: 1</code>', 'Store package URL'],
  ['Store index', '<code>storeVersion: 1</code>', '<code>store.json</code>'],
  ['Bridge protocol', '<code>rumahl.bridge.v1</code>', '<code>hello</code>, <code>welcome</code>, requests and events'],
  ['Persistent channel', '<code>rumahl.channel.v1</code>', 'Always-on services capability channel'],
  ['Shell events', '<code>eventVersion: 1</code>', '<code>/api/v1/shell/events</code>, parsed by <code>@rumahl/contracts/events</code>'],
  ['App catalog response', '<code>catalogVersion: 1</code>', '<code>GET /api/v1/shell/apps</code>'],
  ['App status response', '<code>statusVersion: 1</code>', '<code>GET /api/v1/shell/apps/status</code>'],
  ['App operation', '<code>operationVersion: 1</code> / <code>operationListVersion: 1</code>', '<code>/api/v1/shell/apps/operations</code> and operation responses'],
  ['Launch response', '<code>launchVersion: 1</code>', '<code>POST /api/v1/shell/apps/{id}/launch</code> (web or stream presentation)'],
  ['Import response', '<code>importVersion: 1</code>', '<code>POST /api/v1/shell/apps/import</code>'],
  ['Settings response', '<code>settingsVersion: 1</code>', '<code>/apps/{id}/settings</code>'],
  ['App logs response', '<code>logsVersion: 1</code>', '<code>/apps/{id}/logs</code>'],
  ['App environment response', '<code>environmentVersion: 1</code>', '<code>/apps/{id}/environment</code>'],
  ['Network response', '<code>networkVersion: 1</code>', '<code>/apps/{id}/network/request</code>'],
  ['App ports response', '<code>portsVersion: 1</code>', '<code>/api/v1/shell/apps/{id}/ports</code>'],
  ['Capability response', '<code>capabilityVersion: 1</code>', '<code>/api/v1/shell/capabilities/invoke</code>'],
  ['Surface frame response', '<code>frameVersion: 1</code>', '<code>/api/v1/shell/surfaces/{id}/frame</code>'],
  ['Warnings response/events', '<code>warningsVersion: 1</code> / <code>registrationVersion</code> / <code>publishVersion</code> / <code>clearVersion</code>', '<code>/api/v1/shell/warnings</code> and variants'],
  ['Runtime notifications', '<code>notifications</code> list', '<code>/api/v1/shell/runtime-notifications</code>'],
  ['Theme package', 'Package-defined', 'ZIP with <code>theme.json</code>'],
  ['Shell preferences', '<code>settingsVersion: 1</code>', '<code>/api/v1/shell/preferences</code>'],
])}
<p>The operating system version is not a protocol version. A new OS release can add methods; it does not silently change the meaning of <code>formatVersion: 1</code>.</p>

<h2 id="npm-packages">npm package versions</h2>
<p>The public SDK packages have their own version line. They are not the OS release and they are not the bridge protocol.</p>
${table(['Package', 'Latest tag', 'Notes'], [
  ['<code>@rumahl/ui</code>', '<code>0.1.0</code>', '<code>0.1.1</code> exists on the registry but is not tagged <code>latest</code>'],
  ['<code>@rumahl/bridge-client</code>', '<code>0.1.0</code>', 'Depends on <code>@rumahl/contracts@0.1.0</code>'],
  ['<code>@rumahl/contracts</code>', '<code>0.1.0</code>', 'Types and parsers for the v1 contracts (bridge, events, parse)'],
  ['<code>@rumahl/shell</code>', 'Not published', 'First-party workspace package'],
  ['<code>@rumahl/ssr</code>', 'Not published', 'First-party workspace package'],
])}
${callout('note', 'Pin exact SDK versions', 'The packages are pre-1.0. Use exact versions in the lockfile and check the exports you import. See <a href="/docs/sdks/">SDKs and npm packages</a>.')}

<h2 id="rules">Compatibility rules</h2>
<ul>
  <li>An unknown required version is unsupported. Do not guess a shape.</li>
  <li>New optional response fields may be added within a version; ignore fields you do not know.</li>
  <li>New bridge methods are additive. A caller must still check the app’s declared methods and handle refusal.</li>
  <li>Removing a method, changing a field type or changing a permission requirement is a new version.</li>
  <li>An app update keeps its app ID but may raise the app version; the publisher identity must remain stable.</li>
  <li>A changed publisher is a different trust identity, not an update of the old app.</li>
</ul>
${callout('warning', 'No stable support window yet', 'The project is in active development. There is no long-term support promise and no published deprecation calendar. System updates have stable and beta channels, signed A/B bundles and explicit rollback; pin the app and SDK versions you tested and verify them against the checkout you deploy.')}

<h2 id="detect">Feature detection</h2>
<p>Do not infer bridge support from the OS version. Use the welcome message and the declared permissions.</p>
${code('ts', `const welcome = await rumahl.ready();

if (!welcome.methods.includes("os.net.request")) {
  // This installation or shell does not expose brokered network access.
  showUnsupported("Network access is not available in this shell.");
}

const capabilities = new Set(welcome.methods);`, 'app/feature-detect.ts')}
<p>For HTTP responses, check the version field before reading the rest of the document:</p>
${code('ts', `const response = await fetch("/api/v1/shell/apps");
const catalog = await response.json();

if (catalog.catalogVersion !== 1) {
  throw new Error(\`Unsupported catalog version: \${catalog.catalogVersion}\`);
}`, 'catalog-check.ts')}

<h2 id="identity">App identity and versions</h2>
${table(['Field', 'Changes when'], [
  ['<code>publisherId</code>', 'The publisher identity changes; treat it as a new trust relationship'],
  ['<code>appId</code>', 'The app is a different product; do not reuse an ID for a fork'],
  ['<code>app.version</code>', 'The app payload changes'],
  ['<code>formatVersion</code>', 'The package contract changes'],
  ['<code>package.sig.json.keyId</code>', 'The signing key changes; the trust store decides whether to accept it'],
])}
<p>An update is identified by the installation and the publisher. A package with the same app ID but a different publisher does not inherit the old grants, consents or data.</p>

<h2 id="store">Store and package compatibility</h2>
<ul>
  <li>A source can serve apps for multiple OS versions, but each package declares its own runtime and requirements.</li>
  <li>An index entry must use the same app ID and version as the signed manifest.</li>
  <li>The package document is transport; it does not add a second manifest version.</li>
  <li>A source that cannot parse an index must fail visibly rather than silently dropping apps.</li>
</ul>

<h2 id="deprecation">Deprecation checklist for a future contract</h2>
<ul>
  <li>Publish the replacement and the migration path before removing the old form.</li>
  <li>Keep the old version readable for at least one announced window.</li>
  <li>Surface a clear error for an unsupported version, not a generic failure.</li>
  <li>Document the exact fields that changed and the security consequences.</li>
  <li>Provide a test fixture for both versions during the transition.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-packages/">App packages</a> — the manifest contract.</li>
  <li><a href="/docs/bridge-reference/">Bridge SDK reference</a> — the v1 method surface.</li>
  <li><a href="/docs/store/">Build a store</a> — the index contract.</li>
  <li><a href="/docs/review/">Review and release</a> — preflight and rollback.</li>
</ul>
</div>`,
};
