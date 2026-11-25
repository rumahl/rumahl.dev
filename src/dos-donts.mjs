import {callout, icon, pixelIcon, pixelScene, table} from './ui.mjs';

const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

const topic = ({id, scene, label, title, intro, dos, donts}) => `<section class="dosdonts-topic">
  <div class="dosdonts-topic-head">
    <div class="dosdonts-topic-scene">${pixelScene(scene, 380)}</div>
    <div class="dosdonts-topic-copy">
      <span class="content-area-label">${label}</span>
      <h2 id="${id}">${title}</h2>
      <p>${intro}</p>
    </div>
  </div>
  <div class="dosdonts-grid">
    <div class="dosdonts-card dos">
      <div class="dosdonts-card-head">${icon('check')}<span>Do</span></div>
      ${list(dos)}
    </div>
    <div class="dosdonts-card dont">
      <div class="dosdonts-card-head">${icon('x')}<span>Don’t</span></div>
      ${list(donts)}
    </div>
  </div>
</section>`;

export const dosDonts = {
  title: 'Dos and don’ts — rumahl.dev',
  description: 'Practical rules for building apps, publishing stores, authoring themes and working with the rumahl OS platform.',
  slug: 'dos-and-donts',
  active: 'dos-and-donts',
  canonical: '/docs/dos-and-donts/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Dos and don’ts</span></div>
<p class="eyebrow">Start here · guidelines</p>
<h1>Dos and don’ts.</h1>
<p class="doc-lead">The platform is small enough to learn in an afternoon. Most failures come from skipping a boundary, not from missing features. These are the rules that keep an app installable, a store trustworthy and a theme portable.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 25 November 2026</span><span>All areas</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<p>Each area has its own contract. The lists below describe what the current checkout actually enforces, and which habits make the next release easier. They are guidelines, not a certification: rumahl does not run a formal app certification program.</p>
${callout('note', 'Signed is not certified', 'A valid signature proves who published a package and that the bytes were not changed. It does not mean the app was reviewed, endorsed or tested by rumahl. Say “signed”, not “certified”.')}
<nav class="dosdonts-jump" aria-label="Jump to a topic">
  <a href="#apps">${pixelIcon('apps', 16)} Apps</a>
  <a href="#themes">${pixelIcon('theme', 16)} Themes</a>
  <a href="#stores">${pixelIcon('store', 16)} Stores</a>
  <a href="#platform">${pixelIcon('platform', 16)} Platform</a>
  <a href="#checklist">${icon('check')} Checklist</a>
</nav>

${topic({
  id: 'apps',
  scene: 'apps',
  label: 'Apps · the largest area',
  title: 'Build an app that can be trusted at launch.',
  intro: 'An app is a guest. It owns its interface, but the platform owns identity, data, permissions and the decision to launch. The package is the only thing the platform trusts, and only after verification.',
  dos: [
    'Sign the exact manifest bytes and authenticate every payload file with SHA-256.',
    'Request the smallest permission set the app can ship with, then grow it only when a feature needs it.',
    'Use the bridge for platform data, secrets and network access instead of reaching around it.',
    'Handle denial as a normal state. A denied permission is not an error; it is a choice the user is allowed to make.',
    'Test import, launch, denial, update and uninstall against a clean profile.',
    'State the runtime kind honestly: <code>web</code> is available, <code>container</code> is contract-only, and native apps are not installable.',
  ],
  donts: [
    'Ship a host directory or an unsigned manifest and expect the platform to infer trust.',
    'Read or relay the shell session from inside an app frame.',
    'Ask for a broad permission because it makes the demo shorter.',
    'Depend on another app’s internal URL or storage instead of a declared capability.',
    'Hide a failed verification step or leave the developer listener reachable beyond loopback.',
    'Promise native installation or a complete container launch path that the checkout does not have.',
  ],
})}

${topic({
  id: 'themes',
  scene: 'themes',
  label: 'Themes · shape the operating system',
  title: 'Change the look without breaking the contract.',
  intro: 'A theme changes semantic tokens, not component structure. It should survive a new component, a new mode and a different screen without knowing which app is on screen.',
  dos: [
    'Start from the semantic token set and keep the light and dark roles paired.',
    'Use parameters for user choices such as accent, density or radius; keep layout structure in the components.',
    'Test every bundled mode, both color schemes and a 390px viewport.',
    'Ship tokens, assets and the manifest together, and bump the version when any of them changes.',
    'Give every parameter a safe default so the theme still renders when a value is missing.',
  ],
  donts: [
    'Hard-code raw colors outside the token set, or override component internals with theme CSS.',
    'Depend on a specific app, store catalogue or page being present.',
    'Edit the synced RWDS files in place instead of extending them.',
    'Use a parameter to change information architecture or hide required controls.',
    'Publish a theme package without its assets or with a version that did not change.',
  ],
})}

${topic({
  id: 'stores',
  scene: 'stores',
  label: 'Stores · publish and distribute',
  title: 'Make discovery honest and installation boring.',
  intro: 'Every store uses the same OS Store frontend for install and updates. A custom storefront may help people discover packages, but it does not replace the OS Store or its rules.',
  dos: [
    'Serve signed packages with clear source metadata, versions and compatibility notes.',
    'Run the publisher preflight before every release and fix what it reports.',
    'Keep one common OS Store frontend for installation, updates and removal.',
    'State limits, support expectations and the current runtime status in the listing.',
    'Link to the exact package and version a user is about to install.',
  ],
  donts: [
    'Present a signed package as reviewed, certified or endorsed by rumahl.',
    'Build a storefront that replaces installation, checkout or update handling inside the OS.',
    'Mirror packages you do not control or cannot verify.',
    'Hide a failed preflight, an unsigned artifact or a missing compatibility note.',
    'Use a custom storefront to bypass the store guidelines that apply to every source.',
  ],
})}

${topic({
  id: 'platform',
  scene: 'platform',
  label: 'Platform · architecture, security and data',
  title: 'Treat the live state as the only authority.',
  intro: 'The platform is local-first, but local does not mean unguarded. Identity, installations, grants and secrets are checked against live state every time an operation crosses a boundary.',
  dos: [
    'Authorize from the live account, installation and grants at launch and at each capability call.',
    'Keep data on the machine unless a user explicitly connects an external service.',
    'Use short-lived leases and re-check them instead of caching a decision forever.',
    'Document available, contract-only and blocked states explicitly.',
    'Keep the developer listener on loopback and use SSH forwarding for remote work.',
  ],
  donts: [
    'Trust a manifest path, a cached grant or a claim made by the client.',
    'Expose the developer server as the public OS interface.',
    'Bypass the platform by calling an app service directly.',
    'Store secrets in a theme, a storefront or a client-side bundle.',
    'Promise production stability for a development checkout.',
  ],
})}

<h2 id="checklist">The short checklist.</h2>
<p>If a release feels risky, these are the checks that usually find the problem first.</p>
${table(['Before you ship', 'What good looks like'], [
  ['Package', 'Signed manifest, every payload file verified, limits inside policy.'],
  ['Permissions', 'Minimum scopes, denial handled, no session access from the frame.'],
  ['Launch', 'Import, launch and a fresh account tested on a clean profile.'],
  ['Theme', 'Light and dark modes, every parameter default, 390px checked.'],
  ['Store', 'Preflight passes, version and compatibility stated, no certification claim.'],
  ['Platform', 'Live grants checked, secrets local, listener on loopback only.'],
])}
${callout('important', 'When the rules and the code disagree', 'The code wins, and the documentation is the bug. Open an issue or send a patch instead of documenting a workaround as the contract.')}
<p>Ready to apply this? Start with <a href="/docs/quickstart/">Local setup</a>, then <a href="/docs/build-an-app/">build your first app</a>. For area-specific rules, read the <a href="/docs/store-guidelines/">store guidelines</a>, the <a href="/docs/themes/authoring/">theme authoring guide</a> and the <a href="/docs/permissions/">permissions model</a>.</p>
</div>`,
};
