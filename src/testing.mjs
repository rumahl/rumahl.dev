import {callout, code, table} from './ui.mjs';

export const testing = {
  title: 'Testing and release — rumahl.dev',
  description: 'The frontend, Rust, browser, shell and Buildroot checks expected before shipping a rumahl change.',
  slug: 'testing',
  active: 'testing',
  canonical: '/docs/testing/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Testing & release</span></div>
<p class="eyebrow">Platform · release</p>
<h1>Test the boundary, not only the screen.</h1>
<p class="doc-lead">A green unit test does not prove that an image boots or that a permission is enforced. Check the smallest boundary you changed, then the integration path that actually ships.</p>
<div class="doc-meta"><span>7 min read</span><span>Updated 26 November 2026</span><span>Check matrix</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="frontend">Frontend checks</h2>
${code('bash', `pnpm --dir frontend typecheck
pnpm --dir frontend lint
pnpm --dir frontend test
pnpm --dir frontend build`, 'shell')}
<p>Run the checks from the repository root. A change to shared contracts can pass a component test and still break the SSR or client boundary; run both the unit suite and the production build.</p>

<h2 id="rust">Rust checks</h2>
${code('bash', `cargo fmt --all -- --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked`, 'shell')}
<p>Dependency changes must respect <code>deny.toml</code>. Do not add a wildcard requirement or a dependency outside the license allowlist.</p>

<h2 id="integration">Integration and browser checks</h2>
${code('bash', `python3 tests/e2e/development/check.py
python3 tests/e2e/development/check.py --browser
python3 tests/e2e/shell/check.py
python3 -m unittest discover -s platform-buildroot/recovery -p "test_*.py" -v`, 'shell')}
${table(['Check', 'What it proves'], [
  ['Development check', 'Prebuilt mode, verified HTTPS, login/SSR, origin and file boundaries, HMR, SSR output, lock behavior and persisted sessions'],
  ['Browser check', 'Native form login, hydration, React state preservation and CSS hot updates'],
  ['Shell check', 'Real HTTPS gateway, SQLite, two users, immutable assets, sessions, WebSocket revocation and recovery independence'],
  ['Recovery unit tests', 'Recovery parsing and behavior without touching the host'],
])}

<h2 id="release">Release acceptance</h2>
<p>Process-level tests do not prove that a Buildroot image boots. Use the production HTTPS test and Buildroot acceptance documented in their READMEs before shipping an image, including a booted VM or device test.</p>
${callout('warning', 'Separate development from release', 'The developer server serves source code and must never be exposed as the public OS interface. Production keeps immutable bundles, strict CSP and content-derived build IDs.')}

<h2 id="app">App-specific checks</h2>
<ul>
  <li>Launch without the required grant is denied, not merely hidden.</li>
  <li>An expired lease is rejected and the frame offers retry.</li>
  <li>Unknown bridge methods and malformed manifests are refused.</li>
  <li>A secret is never returned as plaintext.</li>
  <li>Network consent revocation applies on the next request.</li>
  <li>A container without <code>com.rumahl.os.network</code> cannot reach the LAN or internet.</li>
  <li>A native app cannot read the host home, platform state, Docker socket or another app’s data.</li>
  <li>A revoked publisher blocks launch and start, while stop and uninstall remain available.</li>
  <li>Uninstall revokes grants and consents and does not expose retained data.</li>
  <li>A second account sees only its own catalog, grants and settings.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/architecture/">Architecture</a> — the boundaries under test.</li>
  <li><a href="/docs/app-lifecycle/">App lifecycle</a> — install and uninstall journal.</li>
  <li><a href="/docs/contributing/">Contributing</a> — branch, DCO and review.</li>
</ul>
</div>`,
};
