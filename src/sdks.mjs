import {callout, code, pixelScene, table} from './ui.mjs';

export const sdks = {
  title: 'SDKs and npm packages — rumahl.dev',
  description: 'The published npm packages for rumahl OS: @rumahl/ui, @rumahl/bridge-client and @rumahl/contracts, plus the workspace packages and package CLI.',
  slug: 'sdks',
  active: 'sdks',
  canonical: '/docs/sdks/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>SDKs & npm</span></div>
<p class="eyebrow">Reference · toolkit</p>
<h1>SDKs and npm packages.</h1>
<p class="doc-lead">Three packages are published on npm for building apps and themes against rumahl OS. The shell and the SSR server stay inside the workspace, because they are the platform rather than an app dependency.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 25 November 2026</span><span>npm 0.1.0</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Registry status on 25 November 2026', 'The <code>latest</code> tag points to <code>@rumahl/ui@0.1.0</code>, <code>@rumahl/bridge-client@0.1.0</code> and <code>@rumahl/contracts@0.1.0</code>. <code>@rumahl/ui@0.1.1</code> exists on the registry but is not the <code>latest</code> tag. <code>@rumahl/shell</code> and <code>@rumahl/ssr</code> are not published.')}

<h2 id="packages">Published packages</h2>
${table(['Package', 'Latest', 'Use', 'Where'], [
  ['<code>@rumahl/ui</code>', '<code>0.1.0</code>', 'RUI components, tokens, themes, icons and CSS', 'npm'],
  ['<code>@rumahl/bridge-client</code>', '<code>0.1.0</code>', 'Typed client for <code>rumahl.bridge.v1</code>', 'npm'],
  ['<code>@rumahl/contracts</code>', '<code>0.1.0</code>', 'Bridge, event, surface and snapshot types', 'npm'],
  ['<code>@rumahl/shell</code>', '—', 'The first-party OS shell React app', 'workspace'],
  ['<code>@rumahl/ssr</code>', '—', 'Server rendering and shell response', 'workspace'],
  ['<code>rumahl-package</code>', '<code>0.1.0</code>', 'Keygen, register, sign and verify packages', 'GitHub Release binary'],
])}
<figure class="doc-illustration">
  ${pixelScene('packages', 420)}
  <figcaption><span>Three public packages</span><span>Workspace-only shell</span></figcaption>
</figure>

<h2 id="install">Install</h2>
<p>Install the three public packages with the version you verified. The bridge client depends on the matching contracts version.</p>
${code('bash', `# pnpm
pnpm add @rumahl/ui@0.1.0 @rumahl/bridge-client@0.1.0 @rumahl/contracts@0.1.0

# npm
npm install @rumahl/ui@0.1.0 @rumahl/bridge-client@0.1.0 @rumahl/contracts@0.1.0`, 'install')}
${table(['Requirement', 'What you need'], [
  ['Node.js', '<code>&gt;=20</code> for every published package'],
  ['React', '<code>&gt;=19</code> as a peer dependency of <code>@rumahl/ui</code>'],
  ['Bundler', 'ESM support and CSS imports, for example Vite or Next.js'],
  ['Next.js', 'Add <code>@rumahl/ui</code> to <code>transpilePackages</code> if your setup does not transpile package JavaScript automatically'],
])}
${callout('warning', 'Pin exact versions for now', 'The packages are pre-1.0. Use exact versions in the lockfile and read the package README before upgrading. A floating range can move the package underneath an app or theme that was tested against a different export surface.')}

<h2 id="ui">RUI components and themes</h2>
<p><code>@rumahl/ui</code> is the operating-system design system. It is not RWDS. Import the styles once, wrap the app in <code>ThemeProvider</code> and use semantic tokens instead of local colors.</p>
${code('tsx', `import { Button, GroupContainer, GroupRow } from "@rumahl/ui/components";
import "@rumahl/ui/base.css";
import "@rumahl/ui/primitives.css";

export function Example() {
  return (
    <GroupContainer>
      <GroupRow>
        <Button variant="primary">Continue</Button>
      </GroupRow>
    </GroupContainer>
  );
}`, 'Example.tsx')}
${table(['Entry point', 'What it exposes'], [
  ['<code>@rumahl/ui</code>', 'Tokens, color helpers, theme registry, slots and the SDK'],
  ['<code>@rumahl/ui/components</code>', 'React components and controls'],
  ['<code>@rumahl/ui/icons</code>', 'The system icon set'],
  ['<code>@rumahl/ui/i18n</code>', 'The German and English message catalog provider'],
  ['<code>@rumahl/ui/*.css</code>', 'Base, materials, primitives, controls and component styles'],
])}
<p>See <a href="/docs/themes/authoring/">Create a theme</a> for the token and package workflow. The theme package format is separate from the npm component package.</p>

<h2 id="bridge-client">Bridge client</h2>
<p><code>@rumahl/bridge-client</code> is framework-agnostic. It performs the <code>hello</code>/<code>welcome</code> handshake, binds messages to the parent frame and exposes typed helpers. Outside the shell, <code>available</code> is false and calls reject instead of hanging.</p>
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
await rumahl.ready();

const info = await rumahl.info();
const theme = await rumahl.theme();
const settings = await rumahl.settings();
await rumahl.notify({ message: "Synced", variant: "success" });
await rumahl.reportActivity("sync-completed");
await rumahl.setBadge(2);

rumahl.watchTheme((next) => applyTheme(next));
rumahl.window.minimize();`, 'bridge.ts')}
${table(['Helper', 'Purpose'], [
  ['<code>info()</code>', 'Bounded app and account information'],
  ['<code>reportActivity()</code>', 'Write a named, non-sensitive activity entry through <code>os.diagnostics</code>'],
  ['<code>theme()</code> / <code>watchTheme()</code>', 'Read the semantic palette and follow changes'],
  ['<code>notify()</code>', 'Send a user notification (and optional emergency alert)'],
  ['<code>setBadge()</code> / <code>clearBadge()</code>', 'Set or clear the app icon badge counter'],
  ['<code>settings()</code> / <code>setSettings()</code>', 'Read or write the app’s own settings; secrets are write-only'],
  ['<code>requestNetwork()</code>', 'Brokered HTTP(S) request to a consented origin and address class'],
  ['<code>requestPermission()</code>', 'Ask the OS consent dialog for a manifest-declared permission'],
  ['<code>provide()</code>', 'Register a provided capability handler'],
  ['<code>invokeCapability()</code>', 'Call another app’s capability through the platform'],
  ['<code>window.*</code>', 'Close, minimize or focus the app window'],
  ['<code>call()</code>', 'Raw bridge method call for files and warnings today'],
])}
<p>A method is refused unless the signed manifest declares the matching capability. The npm package does not bypass the platform’s consent, lease or origin checks.</p>

<h2 id="contracts">Contracts</h2>
<p><code>@rumahl/contracts/bridge</code> owns the protocol version, the complete method union, capability ids and message types. Use it instead of copying string literals into an app.</p>
${code('ts', `import {
  RUMAHL_BRIDGE,
  RUMAHL_BRIDGE_VERSION,
  BRIDGE_METHODS,
  BRIDGE_CAPABILITIES
} from "@rumahl/contracts/bridge";

RUMAHL_BRIDGE;              // "rumahl.bridge.v1"
RUMAHL_BRIDGE_VERSION;      // 1
BRIDGE_METHODS;             // the complete v1 method surface
BRIDGE_CAPABILITIES.window; // "com.rumahl.os.window"`, 'contracts.ts')}
${table(['Entry point', 'What it validates or exposes'], [
  ['<code>@rumahl/contracts</code>', 'Snapshot and contribution types for UI contract v1'],
  ['<code>@rumahl/contracts/parse</code>', 'Bounded shell snapshot parsers'],
  ['<code>@rumahl/contracts/events</code>', 'Shell event parser for all eventVersion 1 kinds'],
  ['<code>@rumahl/contracts/bridge</code>', 'The <code>rumahl.bridge.v1</code> message contract and method/capability unions'],
])}
<p>The protocol is versioned. New methods are additive; a caller should still check the app’s declared capabilities and handle a refusal.</p>

<h2 id="workspace">Workspace-only packages</h2>
<p><code>@rumahl/shell</code> and <code>@rumahl/ssr</code> are first-party applications, not an SDK. They are consumed inside the rumahl frontend workspace and are not published to npm. Cloning the repository is the supported way to run or modify them.</p>
${code('bash', `git clone https://github.com/rumahl/rumahl.git
cd rumahl
pnpm --dir frontend install --frozen-lockfile`, 'workspace')}
<p>The workspace package manifests keep <code>private: true</code>. The public tarballs are built artifacts; do not infer that the source tree and the registry metadata are byte-identical.</p>

<h2 id="cli">Package CLI</h2>
<p><code>rumahl-package</code> is a standalone Linux binary for x86_64 and aarch64, published with checksums on the <a href="https://github.com/rumahl/rumahl-package/releases/tag/rumahl-package-v0.1.0"><code>rumahl-package-v0.1.0</code> release</a>. It needs no Rust toolchain, npm install or shell session. Contributors can also build it from a checkout with <code>cargo build --release -p rumahl-app-packages --bin rumahl-package</code>.</p>
${code('bash', `# Linux x86_64; use rumahl-package-linux-aarch64 on ARM64
curl --fail --location --output rumahl-package-linux-x86_64 \\
  https://github.com/rumahl/rumahl-package/releases/download/rumahl-package-v0.1.0/rumahl-package-linux-x86_64
curl --fail --location --output SHA256SUMS \\
  https://github.com/rumahl/rumahl-package/releases/download/rumahl-package-v0.1.0/SHA256SUMS
sha256sum --check SHA256SUMS --ignore-missing
chmod +x rumahl-package-linux-x86_64
mv rumahl-package-linux-x86_64 rumahl-package

./rumahl-package keygen \\
  --key-id com.example-2026-1 --publisher com.example --keystore keys/example.json
./rumahl-package register \\
  --keystore keys/example.json --publisher com.example --github alice \\
  --out publisher-registration.json
./rumahl-package sign \\
  --package dist/notes --manifest manifest.template.json \\
  --keystore keys/example.json
./rumahl-package verify \\
  --package dist/notes --trust-store trust.json`, 'shell')}
<p>See <a href="/docs/publisher-signing/">Publisher signing</a> for the complete download/checksum, registration, approval, rotation and revocation flow.</p>

<h2 id="versions">Versions and compatibility</h2>
<p>Package versions, contract versions and the OS release are separate promises. A new SDK patch does not silently change <code>formatVersion</code> or <code>rumahl.bridge.v1</code>.</p>
${table(['Version surface', 'Current', 'Rule'], [
  ['<code>@rumahl/ui</code>', '<code>0.1.0</code>', 'Pin exact; 0.1.1 exists but is not the latest tag'],
  ['<code>@rumahl/bridge-client</code>', '<code>0.1.0</code>', 'Keep it aligned with contracts 0.1.0'],
  ['<code>@rumahl/contracts</code>', '<code>0.1.0</code>', 'Use the matching protocol version'],
  ['Bridge protocol', '<code>rumahl.bridge.v1</code>', 'Additive methods; unknown required versions are unsupported'],
  ['Package format', '<code>formatVersion: 1</code>', 'The signed manifest is authoritative'],
])}
<p>See <a href="/docs/versioning/">Versions and compatibility</a> for the complete contract table and the rules for updates.</p>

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
