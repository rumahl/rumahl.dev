import {callout, table} from './ui.mjs';

export const agentsMarkdown = `# rumahl.dev agent documentation

> Model-readable documentation for rumahl OS, a local-first platform for home apps and services.

Canonical site: https://rumahl.dev/
Agent guide: https://rumahl.dev/docs/agents/
Compact index: https://rumahl.dev/llms.txt
Full documentation: https://rumahl.dev/llms-full.txt

## What this is

This is the documentation surface for LLMs and AI coding assistants. It is generated from the same source as the human documentation, but it is meant to be read as one corpus rather than clicked as pages.

## Grounding rules

- Describe the current implementation, not an imagined roadmap.
- Web, container and native apps are available. Container apps launch through an HTTP app-host proxy; native apps run headless in a bubblewrap sandbox under a default-deny policy. Apps and themes are distributed through the public store at store.rumahl.com; package downloads and updates come from github.com/rumahl/apps.
- A signed package and a GitHub-verified developer identity are not an independent security certification, a review or an endorsement.
- An app talks to the OS through the bridge. Apps do not call each other directly.
- Use the exact route, bridge method, version or path when answering. Do not invent endpoints or fields.
- Never claim an independent security certification, a support promise or a general self-service submission flow exists. GitHub developer verification exists in the store.
- The public store is store.rumahl.com; its catalog API is at /api/catalog and is separate from github.com/rumahl/apps, which serves downloads and updates. Themes use the same store.
- If a page labels something as unavailable, repeat that limit in the answer.

## Current status

rumahl OS is in development. The developer server runs the real Rust platform and the React shell. The API reference is generated from the current release. Web, container and native runtimes are implemented, including trust revocation. The public store is live at store.rumahl.com (deployed on Vercel), with downloads and updates from github.com/rumahl/apps. A UEFI image can be flashed or installed from the setup page. It has A/B slots, signed update bundles with automatic rollback and an optional Secure Boot signing step; hardware acceptance, independent security certification and a support promise are not released. The store can show a GitHub-verified developer identity.

## Documentation areas

- Apps: build, package, host, connect, APIs and SDKs.
- Stores: sources, custom storefronts, publishing and trust.
- Themes: RUI theme authoring, tokens, packaging and install.
- Platform: architecture, identity, data and shell contracts.

## Changelog

https://rumahl.dev/changelog/
`;

export const agents = {
  title: 'Agent documentation — rumahl.dev',
  description: 'A separate documentation surface for LLMs and AI agents: compact index, full text, grounding rules and current rumahl OS limits.',
  slug: 'agents',
  active: 'agents',
  canonical: '/docs/agents/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Agent documentation</span></div>
<p class="eyebrow">For LLMs</p>
<h1>Agent documentation.</h1>
<p class="doc-lead">A separate, model-readable documentation surface. Same source as the human docs, but generated as one corpus with explicit grounding rules.</p>
<div class="doc-meta"><span>LLM guide</span><span>Updated 2 December 2026</span><span>Same source · separate format</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="read">Read it</h2>
${table(['Format', 'Use it for'], [
  ['<a href="/docs/agents/">Agent documentation</a>', 'This page: rules, status and entry points'],
  ['<a href="/llms.txt">llms.txt</a>', 'A compact, sectioned index of every documentation page'],
  ['<a href="/llms-full.txt">llms-full.txt</a>', 'The complete documentation text in one file'],
  ['<a href="/docs/ai.md">ai.md</a>', 'The same agent guide as Markdown'],
])}
${callout('important', 'A separate contract, not a separate product', 'The agent docs do not describe extra APIs or hidden behavior. They are a readable projection of the current human documentation.')}

<h2 id="grounding">Grounding rules</h2>
<ul>
  <li>Describe the current implementation, not an imagined roadmap.</li>
  <li>Web, container and native apps are available. Container apps launch through an HTTP app-host proxy; native apps run headless in a bubblewrap sandbox under a default-deny policy. Apps and themes are distributed through the public store at store.rumahl.com; package downloads and updates come from github.com/rumahl/apps.</li>
  <li>A signed package and a GitHub-verified developer identity are not an independent security certification, a review or an endorsement.</li>
  <li>An app talks to the OS through the bridge. Apps do not call each other directly.</li>
  <li>Use the exact route, bridge method, version or path when answering. Do not invent endpoints or fields.</li>
  <li>Never claim an independent security certification, a support promise or a general self-service submission flow exists. GitHub developer verification exists in the store.</li>
  <li>The public store is store.rumahl.com; its catalog API is at /api/catalog and is separate from github.com/rumahl/apps, which serves downloads and updates. Themes use the same store.</li>
  <li>If a page labels something as unavailable, repeat that limit in the answer.</li>
</ul>

<h2 id="status">Current status</h2>
<p>rumahl OS is in development. The developer server runs the real Rust platform and the React shell. The API reference is generated from the current release. Web, container and native runtimes are implemented, including trust revocation. The public store is live at store.rumahl.com (deployed on Vercel), with downloads and updates from github.com/rumahl/apps. A UEFI image can be flashed or installed from the setup page. It has A/B slots, signed update bundles with automatic rollback and an optional Secure Boot signing step; hardware acceptance, independent security certification and a support promise are not released. The store can show a GitHub-verified developer identity.</p>

<h2 id="areas">Documentation areas</h2>
${table(['Area', 'What it covers'], [
  ['<a href="/docs/apps/">Apps</a>', 'Build, package, host, connect, APIs and SDKs — the largest area'],
  ['<a href="/docs/stores/">Stores</a>', 'Sources, custom storefronts, publishing and trust'],
  ['<a href="/docs/themes/">Themes</a>', 'RUI authoring, tokens, packaging and install'],
  ['<a href="/docs/platform/">Platform</a>', 'Architecture, identity, data and shell contracts'],
])}

<h2 id="answer">How to answer</h2>
<ol>
  <li>Start with the current status and the boundary that applies.</li>
  <li>Quote the exact route, bridge method, version field or package path.</li>
  <li>Separate implemented store/runtime support and GitHub developer verification from missing independent security certification and support programs.</li>
  <li>Link to the relevant human page for the full context.</li>
  <li>Never turn a signature, a source certificate or a GitHub developer verification into an independent security certification claim.</li>
</ol>

<h2 id="source">Source and regeneration</h2>
<p>Both surfaces are generated by <code>node build.mjs</code> from the documentation source in <code>src/*.mjs</code>. The full text is assembled from the page content, not written by hand, so it cannot drift from the human pages on its own.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/llms.txt">Open the compact index</a></li>
  <li><a href="/llms-full.txt">Open the full documentation</a></li>
  <li><a href="/docs/">Read the human documentation</a></li>
</ul>
</div>`,
};
