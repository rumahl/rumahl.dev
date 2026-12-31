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
- Web and container apps are available. Container apps launch through an HTTP app-host proxy and can use shared service providers. Native packages are restricted to signed rumahl system apps/services; ordinary native apps are rejected. Streamed apps and rumahl Linux Runtime (RLR) use the Display Engine and are early/alpha. Apps and themes are distributed through the public store at store.rumahl.com; package downloads and updates come from github.com/rumahl/apps.
- A signed package and a GitHub-verified developer identity are not an independent security certification, a review or an endorsement.
- An app talks to the OS through the bridge. Apps do not call each other directly.
- The operating system uses its own layout (/user, /apps, /system, /system/root), shells rsh/rumahl/rml and rml install; there is no apt or dpkg. Never describe rumahl OS as a Linux distribution with Debian tooling.
- Use the exact route, bridge method, version or path when answering. Do not invent endpoints or fields.
- Never claim an independent security certification, a support promise or a general self-service submission flow exists. GitHub developer verification exists in the store. Community/private stores are created from the user’s own GitHub repository; local custom ZIP apps install only with explicit consent. Community/private stores are created from the user’s own GitHub repository; local custom ZIP apps install only with explicit consent.
- The public store is store.rumahl.com; its catalog API is at /api/catalog and is separate from github.com/rumahl/apps, which serves downloads and updates. Themes use the same store. A community or private homelab store can be a GitHub repository with store.json; custom ZIP apps are local and require explicit consent.
- rumahl OS is a full browser-based desktop OS over Linux. The user guide for the desktop, built-in apps, Store, Activity Manager, Settings, recovery and updates lives in the rumahl OS area at /docs/os/; developer contracts stay in Apps, Stores, Themes and Platform.
- The operating system uses its own layout (/user, /apps, /system, /system/root), shells rsh/rumahl/rml and rml install; there is no apt or dpkg. Never describe rumahl OS as a Linux distribution with Debian tooling.
- If a page labels something as unavailable, repeat that limit in the answer.

## Current status

rumahl OS is in development; the current development image is 1.0.65. The developer server runs the real Rust platform and the React shell. The API reference is generated from the current release. Web, container and signed system packages are implemented, including trust revocation; streamed apps and rumahl Linux Runtime (RLR) are implemented as early/alpha paths through the Display Engine. The public store is live at store.rumahl.com (deployed on Vercel), with downloads and updates from github.com/rumahl/apps. A UEFI disk image can be flashed with flash.sh and boots into a console setup screen and a five-step web setup wizard; there is no production installer media yet. The image has local Linux accounts shared with tty1, Desktop/Launcher/Mobile shell modes, built-in Files, Editor, Terminal, Store, Activity Manager, Activitys and Settings apps, shared service providers (PostgreSQL and Valkey), HTTP/HTTPS on 80 and 443 in parallel, always-available Live Recovery with a web-guard fallback and a Boot Recovery Environment with root console and web root terminal, signed A/B update bundles with schema backup, sequential update chains, explicit restart and rollback, and a 20 GiB data partition that grows automatically. Hardware acceptance, full-disk encryption, Secure Boot enforcement, independent security certification and a support promise are not released. The store can show a GitHub-verified developer identity. The shell includes Liquid Glass and Old Glass variants, configurable glass widgets with quality/video controls, natural mobile touch behavior, titlebar recovery when a window leaves the visible screen, custom ZIP apps with explicit consent, per-container-port dynamic and static host ports with authenticated app access and opt-in unauthenticated interface selection, and public Live Recovery access. Community and private homelab stores can be built from a GitHub repository; local custom apps install from a ZIP without a store.

## Documentation areas

- rumahl OS: setup and networking, desktop, files, editor, terminal, Store and apps, Activity Manager and logs, Settings, recovery, storage and updates.
- Apps: build, package, host, connect, APIs and SDKs.
- Guides: task-oriented recipes for notifications, settings and secrets, HTTP requests, personal files, weather warnings, diagnostics/permission prompts, shell surfaces, streaming/RLR and app-to-app capabilities.
- Reference: lookup tables for bridge methods, permissions, manifest fields, HTTP routes, limits and errors.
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
<div class="doc-meta"><span>LLM guide</span><span>Updated 31 December 2026</span><span>Same source · separate format</span></div>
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
  <li>Web and container apps are available. Container apps launch through an HTTP app-host proxy and can use shared service providers. Native packages are restricted to signed rumahl system apps/services; ordinary native apps are rejected. Streamed apps and rumahl Linux Runtime (RLR) use the Display Engine and are early/alpha. Apps and themes are distributed through the public store at store.rumahl.com; package downloads and updates come from github.com/rumahl/apps.</li>
  <li>A signed package and a GitHub-verified developer identity are not an independent security certification, a review or an endorsement.</li>
  <li>An app talks to the OS through the bridge. Apps do not call each other directly.</li>
  <li>Use the exact route, bridge method, version or path when answering. Do not invent endpoints or fields.</li>
  <li>Never claim an independent security certification, a support promise or a general self-service submission flow exists. GitHub developer verification exists in the store.</li>
  <li>The public store is store.rumahl.com; its catalog API is at /api/catalog and is separate from github.com/rumahl/apps, which serves downloads and updates. Themes use the same store. A community or private homelab store can be a GitHub repository with store.json; custom ZIP apps are local and require explicit consent.</li>
  <li>rumahl OS is a full browser-based desktop OS over Linux. The user guide for the desktop, built-in apps, Store, Activity Manager, Settings, recovery and updates lives in the rumahl OS area at /docs/os/; developer contracts stay in Apps, Stores, Themes and Platform.</li>
  <li>If a page labels something as unavailable, repeat that limit in the answer.</li>
  <li>Task guides are at <code>/docs/guides/</code> and exact lookup tables are at <code>/docs/reference/</code>.</li>
</ul>

<h2 id="status">Current status</h2>
<p>rumahl OS is in development; the current development image is 1.0.65. The developer server runs the real Rust platform and the React shell. The API reference is generated from the current release. Web, container and signed system packages are implemented, including trust revocation; streamed apps and rumahl Linux Runtime (RLR) are implemented as early/alpha paths through the Display Engine. The public store is live at store.rumahl.com (deployed on Vercel), with downloads and updates from github.com/rumahl/apps. A UEFI disk image can be flashed with <code>flash.sh</code> and boots into a console setup screen and a five-step web setup wizard; there is no production installer media yet. The image has local Linux accounts shared with <code>tty1</code>, Desktop/Launcher/Mobile shell modes, built-in Files, Editor, Terminal, Store, Activity Manager, Activitys and Settings apps, shared service providers (PostgreSQL and Valkey), HTTP/HTTPS on 80 and 443 in parallel, always-available Live Recovery with a web-guard fallback and a Boot Recovery Environment with root console and web root terminal, signed A/B update bundles with schema backup, sequential update chains, explicit restart and rollback, and a 20 GiB data partition that grows automatically. Hardware acceptance, full-disk encryption, Secure Boot enforcement, independent security certification and a support promise are not released. The store can show a GitHub-verified developer identity. The shell includes Liquid Glass and Old Glass variants, configurable glass widgets with quality/video controls, natural mobile touch behavior, titlebar recovery when a window leaves the visible screen, custom ZIP apps with explicit consent, per-container-port dynamic and static host ports with authenticated app access and opt-in unauthenticated interface selection, and public Live Recovery access. Community and private homelab stores can be built from a GitHub repository; local custom apps install from a ZIP without a store.</p>

<h2 id="areas">Documentation areas</h2>
${table(['Area', 'What it covers'], [
  ['<a href="/docs/os/">rumahl OS</a>', 'Setup and networking, desktop, files, editor, terminal, Store and apps, Activity Manager and logs, Settings, recovery, storage and updates'],
  ['<a href="/docs/apps/">Apps</a>', 'Build, package, custom ZIP apps, host, connect, APIs and SDKs — the largest developer area'],
  ['<a href="/docs/guides/">Guides</a>', 'Task recipes: notifications, settings, HTTP, personal files, weather warnings, diagnostics, surfaces, streaming and app-to-app capabilities'],
  ['<a href="/docs/reference/">Reference</a>', 'Lookup tables for bridge methods, permissions, manifest fields, routes, shell events, limits and errors'],
  ['<a href="/docs/stores/">Stores</a>', 'Sources, community/private stores, custom storefronts, publishing and trust — see Build your own store'],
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
