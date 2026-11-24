import {callout, code, step, table} from './ui.mjs';

export const quickstart = {
  title: 'Local setup — rumahl.dev',
  description: 'Install the rumahl OS developer environment, trust the local certificate and open your first local session.',
  slug: 'quickstart',
  active: 'quickstart',
  canonical: '/docs/quickstart/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Local setup</span></div>
<p class="eyebrow">Get started</p>
<h1>Run rumahl locally.</h1>
<p class="doc-lead">The developer server runs the real Rust platform, SQLite accounts and the React shell behind one HTTPS origin. It is the fastest way to work on apps, capabilities and the bridge.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 24 November 2026</span><span>Linux / WSL2</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="before-you-start">Before you start</h2>
<p>The developer server is for development and testing. It is not a production installer, it listens on loopback and it should never be exposed as the public OS interface.</p>
${table(['Requirement', 'What you need'], [
  ['Operating system', 'Linux, or WSL2 on Windows'],
  ['Node.js', '22.12+ or 24 with ICU support'],
  ['pnpm', '11.19.0'],
  ['Rust', 'The toolchain pinned by the repository'],
  ['OpenSSL', 'For local certificate handling'],
  ['Browser', 'A dedicated profile for local HTTPS certificates'],
])}
${callout('warning', 'Do not use this as your household server', 'The development listener binds to <code>127.0.0.1</code>. For remote development, use SSH port forwarding rather than exposing the port.')}

<h2 id="check-out">Check out the repository</h2>
<p>All commands below run from the root of the rumahl repository, not the documentation project.</p>
${code('bash', `git clone https://github.com/rumahl/rumahl.git
cd rumahl

node --version
pnpm --version
rustc --version
openssl version`, 'shell')}

<h2 id="install">Install dependencies</h2>
${code('bash', `pnpm --dir frontend install --frozen-lockfile`, 'shell')}
<p>Use the repository lockfile. The frontend workspace owns the shell, the bridge client and the UI package.</p>

<h2 id="start">Start the developer server</h2>
${code('bash', `pnpm --dir frontend dev`, 'shell')}
<p>The first run builds the Rust platform and can take longer than later starts. Wait for the HTTPS origin in the terminal. The default is <code>https://localhost:8443</code>.</p>
${callout('note', 'Custom port', 'Use <code>pnpm --dir frontend dev --port 9443</code> if the default port is occupied. A second developer process must not share the same state directory.')}

<h2 id="certificate">Trust the local certificate</h2>
<p>The development server creates a short-lived localhost certificate under <code>.rumahl-dev/tls</code>. Trust the public certificate in a dedicated browser profile, or supply a locally trusted certificate with <code>--cert</code> and <code>--key</code>.</p>
${callout('important', 'A dismissed warning is not a working setup', 'A page can render after dismissing a certificate warning while service-worker registration, WSS and hot reload remain broken. Trust the certificate before diagnosing anything else.')}

<h2 id="login">Sign in</h2>
<p>The first start creates a local developer account and writes its credentials to <code>.rumahl-dev/credentials.json</code>. These are local development credentials, not your GitHub account.</p>
${code('bash', `cat .rumahl-dev/credentials.json`, 'shell')}
<p>Use the account name and password from that file. There is no universal default password and no public registration endpoint.</p>

<h2 id="first-session">Your first session</h2>
<div class="step"><span class="step-number">1</span><div class="step-body"><h3>Open the shell</h3><p>Visit the HTTPS origin printed by the server and sign in with the generated account.</p></div></div>
<div class="step"><span class="step-number">2</span><div class="step-body"><h3>Inspect the app catalog</h3><p>The catalog is session-filtered. An empty catalog is not automatically a broken installation; it can mean no app has been imported or granted.</p></div></div>
<div class="step"><span class="step-number">3</span><div class="step-body"><h3>Check persistence</h3><p>Sign out, sign in again, then restart the server. Local accounts and sessions live in SQLite and survive a restart.</p></div></div>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/build-an-app/">Build your first app</a> — package, sign, import and launch.</li>
  <li><a href="/docs/app-hosting/">Hosting and bridge</a> — leases, isolation and capability calls.</li>
  <li><a href="/docs/api/">API reference</a> — routes and authorization rules.</li>
</ul>
</div>`,
};
