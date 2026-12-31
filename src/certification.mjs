import {callout, code, table} from './ui.mjs';

export const certification = {
  title: 'Certification and trust — rumahl.dev',
  description: 'What package signatures, GitHub-verified developer identity, source trust and install review prove in the rumahl store — and what still needs an independent security certification.',
  slug: 'certification',
  active: 'certification',
  canonical: '/docs/certification/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><span>Certification & trust</span></div>
<p class="eyebrow">Stores · trust</p>
<h1>Certification and trust.</h1>
<p class="doc-lead">The store verifies package signatures, GitHub developer identity and source trust. That verified identity plus the signed package is the certification surface today. It is not an independent security audit of the app's behaviour.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 31 December 2026</span><span>Developer verification · signed packages</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="answers">Short answers</h2>
${table(['Question', 'Current answer'], [
  ['Is every package signature verified?', '<strong>Yes</strong>, server-side, before install.'],
  ['Does a signature prove the app is safe?', '<strong>No.</strong> It proves the bytes and publisher key.'],
  ['Is the developer identity verified?', '<strong>Yes, when annotated.</strong> A maintainer can record a GitHub account and organization membership check in <code>developerVerified</code>; the store shows a verified-developer badge.'],
  ['Is there a verified-publisher badge?', '<strong>No.</strong> The verified-developer annotation is an identity check, not a publisher certification.'],
  ['Is there an independent security certification?', '<strong>No.</strong> There is no independent authority, audit evidence or security certification schema today.'],
  ['Can a publisher or key be revoked?', '<strong>Yes.</strong> The trust store blocks install, update and launch; revoked apps can still be stopped and uninstalled.'],
  ['Can a store grant permissions?', '<strong>No.</strong> Only the platform and the user consent path can.'],
  ['Is a local custom ZIP app reviewed?', '<strong>No.</strong> It is installed only with explicit custom-app consent, may be unsigned, and never gets a store trust badge. Runtime isolation and permissions still apply.'],
])}
${callout('warning', '“Verified developer” is not “certified app”', 'A GitHub-verified developer shows that a maintainer checked the account and organization at a point in time. A signed package shows the signer and integrity. Neither is a security review. Do not present either as a certified app.')}

<h2 id="verified">What is verified today</h2>
<ul>
  <li>Detached Ed25519 signature over the exact manifest bytes.</li>
  <li>SHA-256 digest for every payload file listed in the manifest.</li>
  <li>Package limits: manifest size, file count, per-file size and total payload.</li>
  <li>Manifest schema and unknown-field rejection.</li>
  <li>Publisher ID consistency for updates.</li>
  <li>Publisher and signing-key revocation from the trust store.</li>
  <li>GitHub developer identity and optional organization membership, recorded by a maintainer with the verification CLI.</li>
  <li>OS permission catalog validation and capability declarations.</li>
  <li>Source TLS trust and certificate fingerprint pinning.</li>
  <li>Install journal verification before the platform snapshot is published.</li>
</ul>

<h2 id="developer-verification">Verified developer identity</h2>
<p>A listing can carry a <code>developerVerified</code> annotation. The store shows the GitHub-verified developer badge and links the account and organization. The annotation is written by a maintainer, not by the app and not by the signing key.</p>
${code('json', `{
  "developer": "Example Project",
  "developerGithub": "alice",
  "developerOrg": "example-org",
  "developerVerified": {
    "method": "github-cli",
    "user": "alice",
    "org": "example-org",
    "checkedAt": "2026-12-02T11:55:11Z"
  }
}`, 'developer verification in listing.json')}
<p>The check runs on a machine with an authenticated GitHub CLI. It confirms that the account exists and, when an organization is supplied, that the account is a member. The timestamp records when the check ran; it is not a live membership check. Private organization membership can only be confirmed with an appropriate token.</p>
<p>This is an identity signal. It is not a code review, a security audit or a support promise. Remove the fields to withdraw the mark, and re-run the check after a developer or organization change. The package repository documents the exact command in <a href="https://github.com/rumahl/apps/blob/main/docs/developer-verification.md">developer verification</a>.</p>

<h2 id="trust-store">Trust store and source trust</h2>
<p>Package signatures are checked against the device’s configured trust store. The store ships a built-in fallback trust store and refreshes a root-signed trust document from <code>store.rumahl.com/api/trust</code>; devices reject expired, rolled-back or wrongly signed documents. A new publisher key can therefore be added without an OS update, while a root key change needs an image update. A development image may use a development trust store; that is not a release certification.</p>
<p>Curated apps are signed as <code>com.rumahl</code> after review. Independent publishers use <a href="/docs/publisher-signing/">their own Ed25519 key</a>: the public key is registered with a signed proof-of-possession request, verified by a maintainer and authorized by the offline root key. The private key is never sent to the Store. A store source is a separate trust decision: the source certificate is pinned per OS account and host, and a changed certificate asks again. The public store at <code>store.rumahl.com</code> is the official distribution surface, but its listing is still metadata; the signed package remains the trust anchor.</p>
${code('text', `score:
  package signature          verified
  payload hashes             verified
  publisher identity         verified against trust store
  developer identity         GitHub account/org annotation
  source TLS                 pinned per account + host
  install journal            verified before snapshot
  publisher/key revocation   supported
  app behavior / security    NOT independently certified
  publisher review           NOT a security certification`, 'trust model')}

<h2 id="levels">Trust vocabulary</h2>
${table(['Label', 'Meaning', 'Available?'], [
  ['Signed', 'The manifest and payload match a publisher key', 'Yes'],
  ['Trusted source', 'The account pinned the source certificate', 'Yes'],
  ['Developer verified', 'A maintainer checked the GitHub account and optional organization membership', 'Yes, when annotated'],
  ['Reviewed', 'A named reviewer checked behavior and permissions', 'No independent public program'],
  ['Certified', 'An independent, revocable security certification against published criteria', 'No'],
])}
<p>Use the exact label. A source-owned field cannot upgrade a package from signed to reviewed or certified. The verified-developer mark is an identity check, not a security certification.</p>

<h2 id="review">What an independent security certification would need</h2>
<ul>
  <li>Published security and behavior criteria, not a vague badge.</li>
  <li>An independent authority, review record and evidence standard.</li>
  <li>Publisher identity and key custody requirements beyond a GitHub account check.</li>
  <li>Permission justification and data-flow review.</li>
  <li>Revocation, expiry and a response process for vulnerabilities.</li>
  <li>A reproducible way to verify that the reviewed package is the published package.</li>
  <li>Clear wording for a failed, expired or revoked certification.</li>
</ul>

<h2 id="current">Current release gate</h2>
<p>For now, use the package and source checks in <a href="/docs/publish/">Publish an app</a> and the runtime checks in <a href="/docs/testing/">Testing and release</a>. The store can show a verified developer and a signed package; it cannot show an independent security certification. Do not describe a source listing as an endorsement.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/review/">Review and release</a> — a publisher preflight that is not an independent certification.</li>
  <li><a href="/docs/publish/">Publish an app</a> — package document and index metadata.</li>
  <li><a href="/docs/store/">Build a store</a> — source trust and front page.</li>
  <li><a href="/docs/permissions/">Permissions</a> — what the user actually grants.</li>
</ul>
</div>`,
};
