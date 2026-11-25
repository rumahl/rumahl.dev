import {callout, code, table} from './ui.mjs';

export const sdks = {
  title: 'SDKs and tools — rumahl.dev',
  description: 'The RUI component package, bridge client, contracts, shell workspace and package CLI available to rumahl developers.',
  slug: 'sdks',
  active: 'sdks',
  canonical: '/docs/sdks/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>SDKs & tools</span></div>
<p class="eyebrow">Reference · toolkit</p>
<h1>SDKs and tools.</h1>
<p class="doc-lead">The platform is developed as a workspace, not a set of published npm packages. These are the real packages, clients and CLIs you use inside a rumahl checkout today.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 24 November 2026</span><span>Workspace packages</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="packages">Packages</h2>
${table(['Package', 'Use', 'Availability'], [
  ['<code>@rumahl/ui</code>', 'RUI components, tokens, themes, SDK and styles', 'Workspace source; not published to npm'],
  ['<code>@rumahl/bridge-client</code>', 'Typed app-side bridge client', 'Workspace source'],
  ['<code>@rumahl/contracts</code>', 'Bridge methods, capability ids and shared contracts', 'Workspace source'],
  ['<code>@rumahl/shell</code>', 'The first-party OS shell React app', 'First-party workspace'],
  ['<code>@rumahl/ssr</code>', 'Server rendering and shell response pipeline', 'First-party workspace'],
  ['<code>rumahl-package</code>', 'Keygen, sign and verify app packages', 'Rust binary in the repository'],
])}
${callout('note', 'Not an npm release yet', 'Importing <code>@rumahl/ui</code> or <code>@rumahl/bridge-client</code> works inside the rumahl frontend workspace. A standalone npm consumer should not assume a published package, a CDN build or a semver support window.')}

<h2 id="bridge-client">Bridge client</h2>
<p><code>@rumahl/bridge-client</code> is framework-agnostic. It performs the <code>hello</code>/<code>welcome</code> handshake, binds messages to the parent frame and exposes typed helpers. Outside the shell, <code>available</code> is false and calls reject.</p>
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
await rumahl.ready();

const info = await rumahl.info();
const theme = await rumahl.theme();
const settings = await rumahl.settings();
await rumahl.notify({ message: "Synced", variant: "success" });

rumahl.watchTheme((next) => applyTheme(next));
rumahl.window.minimize();`, 'bridge.ts')}
${table(['Helper', 'Purpose'], [
  ['<code>info()</code>', 'Bounded app and account information'],
  ['<code>theme()</code> / <code>watchTheme()</code>', 'Read the semantic palette and follow changes'],
  ['<code>notify()</code>', 'Send a user notification'],
  ['<code>settings()</code> / <code>setSettings()</code>', 'Read or write the app’s own settings; secrets are write-only'],
  ['<code>requestNetwork()</code>', 'Brokered HTTP(S) request to a consented origin'],
  ['<code>provide()</code>', 'Register a provided capability handler'],
  ['<code>invokeCapability()</code>', 'Call another app’s capability through the platform'],
  ['<code>window.*</code>', 'Close, minimize or focus the app window'],
])}

<h2 id="contracts">Contracts</h2>
<p><code>@rumahl/contracts/bridge</code> owns the protocol version, the complete method union, capability ids and message types. Use it instead of copying string literals into an app.</p>
${code('ts', `import {
  RUMAHL_BRIDGE,
  BRIDGE_METHODS,
  BRIDGE_CAPABILITIES
} from "@rumahl/contracts/bridge";

RUMAHL_BRIDGE;             // "rumahl.bridge.v1"
BRIDGE_METHODS;             // the complete v1 method surface
BRIDGE_CAPABILITIES.window; // "com.rumahl.os.window"`, 'contracts.ts')}
<p>The protocol is versioned. New methods are additive; a caller should still check the app’s declared capabilities and handle a refusal.</p>

<h2 id="ui">RUI components and themes</h2>
<p><code>@rumahl/ui</code> is the OS design system. It is not RWDS. Import styles once, wrap the app in <code>ThemeProvider</code> and use tokens rather than local colors.</p>
${code('tsx', `import { ThemeProvider } from "@rumahl/ui";
import { Button } from "@rumahl/ui/components";
import "@rumahl/ui/default-theme.css";
import "@rumahl/ui/components/controls.css";

export function App() {
  return (
    <ThemeProvider>
      <Button variant="primary">Save</Button>
    </ThemeProvider>
  );
}`, 'App.tsx')}
<p>See <a href="/docs/themes/authoring/">Create a theme</a> for the complete token and package workflow.</p>

<h2 id="cli">Package CLI</h2>
${code('bash', `cargo run -p rumahl-app-packages --bin rumahl-package -- keygen \\
  --key-id example-1 --publisher com.example --keystore keys/example.json

cargo run -p rumahl-app-packages --bin rumahl-package -- sign \\
  --package dist/notes --manifest dist/notes/package.json \\
  --keystore keys/example.json

cargo run -p rumahl-app-packages --bin rumahl-package -- verify \\
  --package dist/notes --trust-store trust.json`, 'shell')}

<h2 id="api">Platform APIs</h2>
<p>The HTTP API, bridge, OIDC and store source endpoints are documented in the <a href="/docs/api/">API reference</a>. SDK helpers do not change the server-side authorization boundary; they only make the calls typed.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/bridge-reference/">Bridge SDK reference</a> — the complete app-side contract.</li>
  <li><a href="/docs/permissions/">Permissions and capabilities</a> — app-to-app calls.</li>
  <li><a href="/docs/publish/">Publish an app</a> — package and store metadata.</li>
  <li><a href="/docs/themes/authoring/">Create a theme</a> — RUI tokens and packages.</li>
</ul>
</div>`,
};
