import {callout, code, table} from './ui.mjs';

export const review = {
  title: 'Review and release — rumahl.dev',
  description: 'A practical preflight review for signed rumahl apps and store listings: automated verification, manual QA, permission justification, security, accessibility, release and revocation.',
  slug: 'review',
  active: 'review',
  canonical: '/docs/review/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/publish/">Publish</a><span>/</span><span>Review & release</span></div>
<p class="eyebrow">Stores · release</p>
<h1>Review and release.</h1>
<p class="doc-lead">A repeatable preflight before a package reaches a store. This is not an independent security certification program; it is the work a publisher can do today to make a package safe to install and honest to list.</p>
<div class="doc-meta"><span>11 min read</span><span>Updated 31 December 2026</span><span>Publisher preflight</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="pipelines">Two separate security pipelines</h2>
<p>Keep automated package integrity and privileged trust decisions in two separate pipelines. They have different triggers, different permissions and different people accountable for them:</p>
${table(['Pipeline', 'Trigger', 'Scope', 'Output'], [
  ['<strong>1 · Automated integrity</strong>', 'Every pull request, push and submission issue.', 'Manifest, listing and theme schema; Ed25519 signature and every SHA-256 digest; file limits; forbidden keys, symlinks and path traversal; generated-file discipline; deterministic package documents; build/tests.', 'Read-only pass/fail check usable on forks. No signing key and no trust-store write.'],
  ['<strong>2 · Security &amp; trust review</strong>', 'Trust keys, publisher registrations, revocations, validator/script/workflow/store-config changes, new app admission and security advisories.', 'Publisher identity and proof of possession; key rotation/revocation; permissions, capabilities, network classes and data flow; new app installed and tested in rumahl OS; incident and removal handling.', 'Maintainer approval and a separate <code>security-approved</code> decision. Runs trusted base-branch workflow code only and isolates signing secrets.'],
])}
${callout('important', 'Do not merge the two gates', 'Pipeline 1 proves the bytes and metadata are internally consistent and safe to process on untrusted pull requests. It does not decide whether a publisher should be trusted or whether an app is safe. Pipeline 2 makes those decisions with a human maintainer and privileged access. Custom ZIP apps are outside both store pipelines and always require explicit local consent.')}

<h2 id="status">What review means today</h2>
${table(['Check', 'Who performs it', 'Automatic?'], [
  ['Package signature and file digests', 'The Rust importer', 'Yes'],
  ['Manifest schema and package limits', 'The Rust importer', 'Yes'],
  ['Source TLS and certificate pinning', 'The store bridge and the user', 'Partly'],
  ['Permission and capability declarations', 'The manifest parser and platform', 'Yes'],
  ['App behaviour and security', 'The publisher; not rumahl', 'No'],
  ['Listing truthfulness', 'The publisher; not rumahl', 'No'],
  ['Independent security certification against published criteria', 'No independent authority exists yet', 'No'],
  ['Local custom ZIP apps', 'The device user, through explicit custom-app consent', 'No store review; the runtime and permission model still apply'],
])}
${callout('important', 'Review is not an independent certification', 'A completed review proves that you checked your own release. It does not create an independent security certification or an endorsement. A GitHub-verified developer mark is a separate identity check. Use the exact words: signed, tested, reviewed by the publisher.')}

<h2 id="automated">Pipeline 1 · Automated integrity gate</h2>
<p>Run the same checks the importer will run, against the same trust store the target device uses.</p>
${code('bash', `rumahl-package verify \\
  --package dist/notes \\
  --trust-store trust.json

# Confirm the package is deterministic and the manifest is unchanged.
sha256sum dist/notes/package.json
find dist/notes -type f -print0 | sort -z | xargs -0 sha256sum`, 'shell')}
${table(['Check', 'Pass condition'], [
  ['Signature', 'Detached Ed25519 signature verifies over the exact manifest bytes'],
  ['Payload digests', 'Every declared file matches its SHA-256 and size'],
  ['File limit', 'At most 2,048 files'],
  ['Single file', 'At most 64 MiB'],
  ['Total payload', 'At most 256 MiB'],
  ['Manifest', 'At most 1 MiB and no unknown fields'],
  ['Identity', 'Stable publisher ID, app ID and a newer version'],
  ['Secrets', 'No key, token, database or private source map in the payload'],
])}
<p>Store the verification output with the release record. It is evidence for the exact package bytes you shipped, not a claim about behaviour.</p>

<h2 id="permissions">2. Permission and capability review</h2>
<ul>
  <li>Every requested permission is used by a visible feature.</li>
  <li>No permission is requested “for later”.</li>
  <li>A required permission has a clear explanation and a working denial path.</li>
  <li>Optional permissions are optional in the UI, not silently required.</li>
  <li>Network origins are specific; do not request a broad origin when one host is enough.</li>
  <li>Secrets are write-only and never logged, rendered or returned to the app.</li>
  <li>Provided capabilities are named in your publisher namespace and documented.</li>
  <li>Capability handlers validate the resource and return bounded results.</li>
</ul>
${code('json', `"permissions": [
  {
    "id": "com.rumahl.os.network",
    "scope": "user-selected",
    "required": true,
    "reason": "Reach the NAS address the user configures"
  },
  {
    "id": "rumahl.files.read",
    "scope": "user-selected",
    "required": false,
    "reason": "Attach a note from a file the user picks"
  }
]`, 'permission justification')}

<h2 id="qa">3. Manual QA matrix</h2>
${table(['Area', 'Test'], [
  ['Install', 'Fresh install, upgrade from the previous version, uninstall and reinstall'],
  ['Launch', 'Desktop, launcher, narrow window, fullscreen, reload and close'],
  ['Lease', 'Stay open past 90 seconds and confirm renewal'],
  ['Bridge', 'Handshake, info, theme, notification, settings and window controls'],
  ['Denial', 'Refuse a required permission and every optional permission'],
  ['Network', 'Approved origin, denied origin, revoked grant, timeout and 3xx'],
  ['Files', 'Picker cancel, read, write and a revoked grant'],
  ['Theme', 'Light, dark, system change and reduced motion'],
  ['Keyboard', 'Complete every primary task without a pointer'],
  ['Zoom', '200% zoom and 390 px width without horizontal scrolling'],
  ['Offline', 'Launch without a network and show a useful state'],
  ['Uninstall', 'Confirm grants, consents and runtime resources are removed'],
])}
<p>Run the matrix against the signed package, not a development build with different assets.</p>

<h2 id="security">Pipeline 2 · Security and privacy review</h2>
<ul>
  <li>Threat model the app: what can a malicious provider, a compromised origin or a stolen token do?</li>
  <li>Treat every catalogue field and every capability response as untrusted input.</li>
  <li>Do not put secrets in URLs, logs, analytics, screenshots or error messages.</li>
  <li>Use the brokered network call; do not ask the user to disable TLS verification.</li>
  <li>Keep dependencies current and record the lockfile version used for the release.</li>
  <li>Provide a security contact and a response time for vulnerability reports.</li>
  <li>Describe what data leaves the device and where it goes.</li>
  <li>Do not use dark patterns to obtain consent.</li>
</ul>
${callout('warning', 'A capability is an authorization boundary', 'Validate the caller’s resource, return only what the operation needs and never expose a broader file or network primitive through a capability.')}

<h2 id="listing">5. Listing review</h2>
${table(['Field', 'Review'], [
  ['Title', 'Matches the manifest display name; no claim beyond the package'],
  ['Summary', 'Describes the actual app in plain language'],
  ['Publisher', 'The real publisher identity, not a rumahl mark'],
  ['Version', 'Matches the signed manifest'],
  ['Rating / downloads', 'Real measurements or omitted'],
  ['Permissions', 'Matches the manifest or omitted'],
  ['External dependency', 'Service or account named; affected feature and limits stated'],
  ['Screenshots', 'Show the real app; no invented features'],
  ['Featured', 'An editorial choice, not a paid ranking'],
  ['Badges', 'No “certified”, “security-reviewed” or “reviewed by rumahl” claim; GitHub developer verification is a separate identity annotation'],
])}
<p>For a custom storefront, also review identity, accessibility, privacy, support and the absence of an unsigned install path. See the <a href="/docs/store-guidelines/">Store guidelines</a>.</p>

<h2 id="release">6. Release and rollback</h2>
<ol>
  <li>Build once, sign once, and keep the verified package bytes immutable.</li>
  <li>Publish the package document and the index entry together.</li>
  <li>Keep the previous package document reachable for rollback.</li>
  <li>Use a new version for every change. Never reuse a version number.</li>
  <li>Test the update path from the published previous version.</li>
  <li>Record the release version, signature key ID and verification output.</li>
  <li>Announce security-relevant changes and the supported version.</li>
</ol>
${code('text', `release/
├── 1.4.0/
│   ├── notes.package.json
│   ├── package.json
│   ├── package.sig.json
│   └── verify.txt
├── 1.3.0/          # kept for rollback
└── index.json      # points at the current version`, 'release layout')}

<h2 id="incident">7. Incident response</h2>
<ul>
  <li>Remove the affected version from the public catalog at <code>store.rumahl.com</code> and the package source in <code>github.com/rumahl/apps</code>, then point to a fixed version.</li>
  <li>Do not reuse the compromised version number or signature key.</li>
  <li>Publish a clear notice: what happened, who is affected and what to do.</li>
  <li>Ask users to uninstall if the app cannot be made safe.</li>
  <li>Rotate publisher keys if the private key may have leaked; a new key is a new publisher identity for update purposes.</li>
  <li>Revoke the publisher or signing key in the device trust store. After the platform restart, installs and updates are blocked and installed apps cannot launch or start.</li>
  <li>Keep the install journal and verification evidence for the investigation.</li>
</ul>

<h2 id="custom">Custom apps and local packages</h2>
<p>A ZIP installed from <strong>Store → Installed Apps → Install ZIP</strong> does not pass either store pipeline. It may be unsigned, the Store warns and requires confirmation, and it never gains a store trust badge. The runtime still enforces manifest validation, sandboxing, permissions, network consent and cleanup; privileged system packages are rejected. See <a href="/docs/custom-apps/">Custom apps and local ZIP installs</a> for the limits and icon rules.</p>

<h2 id="certification">What an independent security certification would add</h2>
<p>The current release gate is technical verification plus publisher review. A real independent certification program would need more than a badge:</p>
<ul>
  <li>Published security and behaviour criteria.</li>
  <li>A named authority and reviewer identity.</li>
  <li>Evidence standards and a reproducible review record.</li>
  <li>Publisher key custody and identity requirements.</li>
  <li>Permission and data-flow review.</li>
  <li>Expiry, revocation and a vulnerability response process.</li>
  <li>A way to prove the reviewed bytes are the published bytes.</li>
</ul>
<p>Until that exists, the honest labels are “signed package”, “developer verified” and “publisher review”. See <a href="/docs/certification/">Certification and trust</a>.</p>

<h2 id="checklist">Release checklist</h2>
<ul>
  <li>Package verifies against the intended trust store.</li>
  <li>Manifest, index and listing agree on ID, version and publisher.</li>
  <li>Every permission has a reason and a denial path.</li>
  <li>No secret or private key is in the payload.</li>
  <li>The QA matrix passes on the signed package.</li>
  <li>Accessibility, keyboard and zoom checks pass.</li>
  <li>Privacy notice and security contact are published.</li>
  <li>Update and rollback paths are tested.</li>
  <li>No independent security certification or endorsement is claimed; developer verification is an identity check.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/publish/">Publish an app</a> — package document and catalogue entry.</li>
  <li><a href="/docs/certification/">Certification and trust</a> — the exact trust vocabulary.</li>
  <li><a href="/docs/testing/">Testing and release</a> — runtime checks.</li>
  <li><a href="/docs/store-guidelines/">Store guidelines</a> — listing and storefront rules.</li>
  <li><a href="/docs/community-store/">Build your own store</a> — community and private stores with the same two-pipeline pattern.</li>
  <li><a href="/docs/custom-apps/">Custom apps</a> — local ZIP apps and unsigned consent.</li>
</ul>
</div>`,
};
