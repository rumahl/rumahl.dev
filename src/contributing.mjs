import {callout, code, table} from './ui.mjs';

export const contributing = {
  title: 'Contributing — rumahl.dev',
  description: 'How to prepare a focused change, run the checks, sign off commits and review documentation against the implementation.',
  slug: 'contributing',
  active: 'contributing',
  canonical: '/docs/contributing/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Contributing</span></div>
<p class="eyebrow">Reference · project</p>
<h1>Make a reviewable contribution.</h1>
<p class="doc-lead">rumahl is developed in public. A useful contribution can be a code fix, a reproducible bug report, a clearer guide or a test that names a boundary.</p>
<div class="doc-meta"><span>7 min read</span><span>Updated 24 November 2026</span><span>DCO · Conventional Commits</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="ways">Ways to contribute</h2>
<div class="rwds-table-wrap table-wrap"><table class="rwds-table"><thead><tr><th>Contribution</th><th>Starting point</th></tr></thead><tbody><tr><td>Bug report</td><td>Reproduce on a known revision; include environment, command and result.</td></tr><tr><td>Code</td><td>Read <code>ARCHITECTURE.md</code> first; keep the change scoped to one boundary.</td></tr><tr><td>Documentation</td><td>Run the instructions and fix the first step that fails.</td></tr><tr><td>Artwork</td><td>Belongs in the separate <code>rumahl/assets</code> repository.</td></tr></tbody></table></div>
<p>Read <code>CONTRIBUTING.md</code>, <code>AI_POLICY.md</code> and <code>ARCHITECTURE.md</code> at your checked-out revision. No commercial support or review deadline is implied.</p>

<h2 id="setup">Set up</h2>
${code('bash', `pnpm --dir frontend install --frozen-lockfile
pnpm --dir frontend dev`, 'shell')}
<p>Use Linux or WSL2, the pinned Rust toolchain, Node 22.12+ or Node 24, pnpm 11.19.0 and OpenSSL. The developer server runs the real Rust platform and the React shell. See <a href="/docs/quickstart/">local setup</a>.</p>

<h2 id="change">Shape the change</h2>
<ul>
  <li>Use a typed branch: <code>feat/</code>, <code>fix/</code>, <code>docs/</code>, <code>test/</code>, <code>ci/</code>, <code>refactor/</code>, <code>perf/</code>, <code>build/</code>, <code>chore/</code> or <code>security/</code>.</li>
  <li>Use Conventional Commits in the imperative mood without a trailing period.</li>
  <li>Sign off every commit with <code>git commit -s</code>.</li>
  <li>Keep generated output, credentials and <code>.rumahl-dev</code> out of the diff.</li>
</ul>
${callout('important', 'A hidden button is not authorization', 'If a change affects a permission, resource or identity rule, change the backend boundary and add a denial test. The UI explanation is not the policy.')}

<h2 id="checks">Run the checks</h2>
${code('bash', `# Rust
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked

# Frontend
pnpm --dir frontend lint
pnpm --dir frontend typecheck
pnpm --dir frontend test
pnpm --dir frontend build

# Licensing
reuse lint`, 'shell')}
<p>Use the integration and image checks in <a href="/docs/testing/">testing and release</a> when the change crosses those boundaries. State any check you could not run and why.</p>

<h2 id="review">Prepare the review</h2>
<ul>
  <li>Describe the trigger, expected behavior and current result.</li>
  <li>Include a regression test at the boundary that failed.</li>
  <li>For a visual change, include before/after evidence at the supported widths.</li>
  <li>Link the related issue and state remaining limitations.</li>
  <li>Do not include credentials, tokens, private keys, cookies or personal filenames.</li>
</ul>

<h2 id="security">Security</h2>
<p>Report suspected vulnerabilities through the private security process at <a href="https://rumahl.com/security">rumahl.com/security</a>, never in a public issue or pull request. A security fix should include the denial path and the revocation behavior, not only the happy path.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/architecture/">Architecture</a> — where new code belongs.</li>
  <li><a href="/docs/testing/">Testing and release</a> — the full check matrix.</li>
  <li><a href="https://github.com/rumahl/rumahl" target="_blank" rel="noreferrer">Source on GitHub</a></li>
</ul>
</div>`,
};
