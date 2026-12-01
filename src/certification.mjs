import {callout, code, table} from './ui.mjs';

export const certification = {
  title: 'Certification and trust — rumahl.dev',
  description: 'What package signatures, publisher identity, source trust and install review actually prove — and what is not yet a certification program.',
  slug: 'certification',
  active: 'certification',
  canonical: '/docs/certification/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Certification & trust</span></div>
<p class="eyebrow">Stores · trust</p>
<h1>Certification and trust.</h1>
<p class="doc-lead">rumahl verifies packages and shows source provenance. It does not yet have an app certification program, a verified-publisher badge or a behavioral review authority. This page separates what exists from what does not.</p>
<div class="doc-meta"><span>6 min read</span><span>Updated 26 November 2026</span><span>No formal certification yet</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="answers">Short answers</h2>
${table(['Question', 'Current answer'], [
  ['Is every package signature verified?', '<strong>Yes</strong>, server-side, before install.'],
  ['Does a signature prove the app is safe?', '<strong>No.</strong> It proves the bytes and publisher key.'],
  ['Is there a verified-publisher badge?', '<strong>No.</strong> The Store does not invent one from metadata.'],
  ['Is there an app certification program?', '<strong>No.</strong> There is no certification schema or authority today.'],
  ['Can a publisher or key be revoked?', '<strong>Yes.</strong> The trust store blocks install, update and launch; revoked apps can still be stopped and uninstalled.'],
  ['Can a store grant permissions?', '<strong>No.</strong> Only the platform and the user consent path can.'],
])}
${callout('warning', 'Do not use the word “certified” for a signed package', 'A signed package is signed. A review is a review. A certification is a policy program with criteria, an authority and its own revocation process. Publisher and key revocation exist separately; the certification program does not.')}

<h2 id="verified">What is verified today</h2>
<ul>
  <li>Detached Ed25519 signature over the exact manifest bytes.</li>
  <li>SHA-256 digest for every payload file listed in the manifest.</li>
  <li>Package limits: manifest size, file count, per-file size and total payload.</li>
  <li>Manifest schema and unknown-field rejection.</li>
  <li>Publisher ID consistency for updates.</li>
  <li>Publisher and signing-key revocation from the trust store.</li>
  <li>OS permission catalog validation and capability declarations.</li>
  <li>Source TLS trust and certificate fingerprint pinning.</li>
  <li>Install journal verification before the platform snapshot is published.</li>
</ul>

<h2 id="trust-store">Trust store and source trust</h2>
<p>Package signatures are checked against the device’s configured trust store. A development image may use a development trust store; that is not a release certification. A store source is a separate trust decision: the source certificate is pinned per OS account and host, and a changed certificate asks again. The public store at <code>store.rumahl.com</code> is the official distribution surface, but its listing is still metadata; the signed package remains the trust anchor.</p>
${code('text', `score:
  package signature          verified
  payload hashes             verified
  publisher identity         verified against trust store
  source TLS                 pinned per account + host
  install journal            verified before snapshot
  publisher/key revocation   supported
  app behavior / security    NOT certified
  publisher review           NOT implemented`, 'trust model')}

<h2 id="levels">Trust vocabulary</h2>
${table(['Label', 'Meaning', 'Available?'], [
  ['Signed', 'The manifest and payload match a publisher key', 'Yes'],
  ['Trusted source', 'The local account pinned the source certificate', 'Yes'],
  ['Reviewed', 'A named reviewer checked behavior and permissions', 'No public program'],
  ['Certified', 'A formal, revocable certification against published criteria', 'No'],
])}
<p>Use the exact label. A source-owned field cannot upgrade a package from signed to reviewed or certified.</p>

<h2 id="review">What a certification program would need</h2>
<ul>
  <li>Published security and behavior criteria, not a vague badge.</li>
  <li>A named authority, review record and evidence standard.</li>
  <li>Publisher identity and key custody requirements.</li>
  <li>Permission justification and data-flow review.</li>
  <li>Revocation, expiry and a response process for vulnerabilities.</li>
  <li>A reproducible way to verify that the reviewed package is the published package.</li>
  <li>Clear wording for a failed, expired or revoked certification.</li>
</ul>

<h2 id="current">Current release gate</h2>
<p>For now, use the package and source checks in <a href="/docs/publish/">Publish an app</a> and the runtime checks in <a href="/docs/testing/">Testing and release</a>. Do not describe a source listing as an endorsement. The Store’s metadata is descriptive; the signed manifest remains authoritative.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/review/">Review and release</a> — a publisher preflight that is not a certification.</li>
  <li><a href="/docs/publish/">Publish an app</a> — package document and index metadata.</li>
  <li><a href="/docs/store/">Build a store</a> — source trust and front page.</li>
  <li><a href="/docs/permissions/">Permissions</a> — what the user actually grants.</li>
</ul>
</div>`,
};
