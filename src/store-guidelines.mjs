import {callout, code, table} from './ui.mjs';

export const storeGuidelines = {
  title: 'Store guidelines — rumahl.dev',
  description: 'The rules every rumahl store source and every custom storefront must follow: one OS frontend, signed packages, truthful metadata, clear identity, accessibility, privacy and support.',
  slug: 'store-guidelines',
  active: 'store-guidelines',
  canonical: '/docs/store-guidelines/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/store/">Build a store</a><span>/</span><span>Store guidelines</span></div>
<p class="eyebrow">Stores · policy</p>
<h1>Store guidelines.</h1>
<p class="doc-lead">A store is a source of signed packages and descriptive metadata. These rules apply to every source and to every custom storefront that presents it. They exist so a store can be independent without becoming a second platform.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 31 December 2026</span><span>All store types</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="scope">What these guidelines cover</h2>
<p>These guidelines apply to:</p>
<ul>
  <li>The public store at <code>store.rumahl.com</code> and its catalog API.</li>
  <li>An HTTPS store index and its package documents.</li>
  <li>A GitHub repository used as a store.</li>
  <li>A custom storefront website that presents the same catalogue.</li>
  <li>Metadata, artwork and claims shown in any of the above.</li>
</ul>
<p>They do not replace package signature verification, the permission model or the rumahl OS terms. A store cannot grant itself an exception to any platform check.</p>

<h2 id="one-frontend">One storefront inside rumahl OS</h2>
${callout('important', 'The OS Store is the common frontend', 'Every configured source is browsed, searched and installed through the same Store app. The public storefront is <code>store.rumahl.com</code>; a custom storefront is an additional website outside the shell. It is not embedded in the OS Store and it does not replace the Store UI.')}
<p>This is a product guarantee, not a limitation you can opt out of. A source controls its catalogue and metadata. rumahl OS controls the Store frontend, the package verification, the install journal and the permission prompts.</p>
${table(['Surface', 'Who owns it', 'May be customised?'], [
  ['Store window, navigation, search and app detail page', 'rumahl OS', 'No. Shared by every source.'],
  ['Catalogue index and app metadata', 'The store', 'Yes, within this document.'],
  ['Package contents and signature', 'The publisher', 'Yes. The signature must stay valid.'],
  ['External storefront website', 'The store', 'Yes, within this document.'],
  ['Install consent, journal and grants', 'rumahl OS', 'No.'],
])}

<h2 id="types">Store types</h2>
${table(['Type', 'What you publish', 'What users see in rumahl OS'], [
  ['Public rumahl store', 'The catalog and storefront at <code>store.rumahl.com</code>; app and theme packages in <code>github.com/rumahl/apps</code>.', 'The public catalogue inside the common Store frontend.'],
  ['API-only', 'An HTTPS index and signed package URLs. No website of your own.', 'Your catalogue inside the common Store frontend.'],
  ['API + custom storefront', 'The same index and packages, plus an external discovery website.', 'The same common Store frontend. The external website is separate.'],
  ['Git repository', 'A GitHub repository containing <code>store.json</code> and package documents.', 'The same common Store frontend, resolved from the raw GitHub URL.'],
  ['Private homelab store', 'A repository or LAN HTTPS index kept for a household; own apps, themes and packages.', 'The same common Store frontend after the user adds the source.'],
  ['Community store', 'A GitHub repository with community submissions, curation and automated validation.', 'The same common Store frontend; the community decides its catalogue.'],
])}
<p>Local custom ZIP apps are not a store type and never pass through store review; they are installed only with explicit local consent and are covered by <a href="/docs/custom-apps/">Custom apps</a>. A storefront for a private or community store follows the same guidelines as any other source.</p>
<p>A custom storefront does not change the install path. It is an additional presentation layer for a source that already follows the index contract. The public store’s downloads and updates come from <code>github.com/rumahl/apps</code>; its storefront/API implementation is a separate repository.</p>

<h2 id="source-requirements">Requirements for every source</h2>
<h3 id="https">HTTPS and stable URLs</h3>
<ul>
  <li>Serve the index over HTTPS. HTTP, embedded credentials and fragments are rejected.</li>
  <li>Keep the index URL stable. The URL is the source identity on the device.</li>
  <li>Do not redirect the index or package document. The fetch bridge does not follow redirects.</li>
  <li>Use a certificate that validates normally. A self-signed certificate requires an explicit user trust decision and is a development tool, not a production shortcut.</li>
</ul>
<h3 id="packages">Signed packages only</h3>
<ul>
  <li>Every <code>packageUrl</code> must serve a package document whose files match a valid Ed25519 signature and SHA-256 digests.</li>
  <li>Do not modify, repack or re-sign another publisher’s package. Publish your own package under your own publisher identity.</li>
  <li>Do not present a package document as an installer that runs outside rumahl OS. The supported install path is the OS Store.</li>
  <li>An update must use the same publisher identity and a newer version.</li>
</ul>
<h3 id="truth">Truthful metadata</h3>
<ul>
  <li>The app ID, version and publisher in the index must match the signed manifest.</li>
  <li>Ratings and download counts must be real measurements. If you do not have them, omit them.</li>
  <li><code>featured</code> is an editorial choice, not a paid ranking. Do not describe it as one.</li>
  <li>Permissions shown in the index must match the signed manifest or be omitted. The manifest is authoritative.</li>
  <li>Screenshots and icons must show the actual app. Do not show a feature the package does not contain.</li>
  <li>Do not use “certified”, “security-reviewed” or a checkmark badge unless the claim is defined and true. The store can show a GitHub-verified developer identity and a signed package; it has no independent app security certification program.</li>
  <li>If the app needs an external service or account, name the feature and state what works without it. Do not hide the dependency behind a sign-in wall or a vague “cloud” claim.</li>
</ul>
${callout('warning', 'A signature is not an endorsement', 'A valid package signature proves the publisher key and the bytes. It does not prove safety, quality or review. A store listing must not imply otherwise.')}

<h2 id="storefront-requirements">Requirements for custom storefronts</h2>
<p>A custom storefront is allowed. It must remain a storefront, not a parallel operating system or an unauthorised installer.</p>
<h3 id="identity">Clear identity and no impersonation</h3>
<ul>
  <li>State the store’s name, publisher and relationship to rumahl. Do not present the site as an official rumahl property.</li>
  <li>Do not copy the rumahl name, logo, Store interface or domain in a way that suggests endorsement.</li>
  <li>Do not call your website “the rumahl Store”. Use a distinct store name and explain that it is a third-party source.</li>
  <li>Link to these guidelines and to the rumahl trademark policy where appropriate.</li>
</ul>
<h3 id="install-path">One supported install path</h3>
<ul>
  <li>Explain that the source must be added in <strong>Settings → Store sources</strong> inside rumahl OS.</li>
  <li>Provide the exact source URL in copyable form. Do not hide it behind a button that only works in one browser.</li>
  <li>Do not offer a “direct install”, “sideload” or “download and run” path that bypasses the OS Store.</li>
  <li>Do not link to a raw package document as if opening it installed the app.</li>
  <li>Do not claim that a website can trigger an install today. There is no supported web-to-OS install API.</li>
</ul>
<h3 id="metadata">Use the same catalogue</h3>
<ul>
  <li>Render the same app IDs, versions and package URLs that the source index returns.</li>
  <li>A detail page may be richer than the index, but it must not contradict the index or the signed manifest.</li>
  <li>If the live index fails, show the failure. Do not silently substitute stale or invented data.</li>
  <li>Do not reorder or filter the catalogue in a way that hides security-relevant facts, such as the publisher or requested permissions.</li>
</ul>
<h3 id="commerce">Commerce and disclosure</h3>
<ul>
  <li>If an app or placement is sponsored, label it clearly as sponsored.</li>
  <li>Do not sell a ranking or a “verified” badge that does not exist.</li>
  <li>State who receives payment and what the user gets before any purchase.</li>
  <li>Do not make an app’s availability conditional on granting unrelated permissions or accepting marketing.</li>
</ul>
<h3 id="accessibility">Accessibility</h3>
<ul>
  <li>Target WCAG 2.2 AA for the storefront: keyboard access, visible focus, semantic headings, form labels and sufficient contrast.</li>
  <li>Do not rely on colour alone for status, price or availability.</li>
  <li>Respect <code>prefers-reduced-motion</code> and <code>prefers-color-scheme</code>.</li>
  <li>Images need meaningful alt text; decorative artwork uses empty alt text.</li>
  <li>Test at 200% zoom and at 390 px width without horizontal scrolling.</li>
</ul>
<h3 id="privacy">Privacy and data minimisation</h3>
<ul>
  <li>Do not require an account to browse a public catalogue unless there is a clear reason.</li>
  <li>Collect only the data the storefront needs, explain why, and provide a privacy notice.</li>
  <li>Do not fingerprint, track across sites or sell visitor data.</li>
  <li>Do not ask for rumahl OS credentials. A storefront never needs them.</li>
  <li>Do not place secrets or private package data in a public repository or frontend bundle.</li>
</ul>
<h3 id="security">Security</h3>
<ul>
  <li>Serve the storefront and index over HTTPS with a valid certificate.</li>
  <li>Set a Content Security Policy and other standard security headers. Avoid inline scripts where possible.</li>
  <li>Sanitise any catalogue text before inserting it into HTML. The index is data, not markup.</li>
  <li>Do not proxy arbitrary URLs through your server without an allowlist.</li>
  <li>Report a security issue with a documented contact and a response process.</li>
</ul>
${code('text', `Content-Security-Policy: default-src 'self'; img-src 'self' https: data:; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'
Strict-Transport-Security: max-age=31536000; includeSubDomains
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff`, 'baseline headers')}

<h2 id="artwork">Artwork and screenshots</h2>
<ul>
  <li>Use a square icon and at least one wide screenshot that shows the real interface.</li>
  <li>Keep artwork on the same HTTPS origin as the index. Cross-origin artwork is rejected by the Store image bridge.</li>
  <li>PNG, JPEG, WebP, GIF and AVIF are accepted. Keep each image under 8 MiB.</li>
  <li>Do not use rumahl trademarks as your app icon or store logo.</li>
  <li>Do not put essential text only inside an image.</li>
</ul>

<h2 id="support">Support, removal and changes</h2>
<ul>
  <li>Publish a support contact and a security contact.</li>
  <li>State how users can report a broken app, a malicious listing or a privacy concern.</li>
  <li>When you remove an app from the index, explain that installed copies remain on devices until uninstalled.</li>
  <li>When you remove a source, its catalogue becomes unreachable; it does not uninstall or revoke already installed packages.</li>
  <li>If a package is compromised, publish a security notice and a replacement version. Do not reuse the compromised version number.</li>
</ul>

<h2 id="enforcement">Enforcement and limits</h2>
<p>rumahl does not review every source before it is added. The platform enforces the technical boundary: signatures, package limits, TLS trust, permissions and installation. A source that violates these guidelines can still be removed from a device, blocked by the user or reported to its host.</p>
${table(['Violation', 'Technical effect', 'Storefront consequence'], [
  ['Invalid or missing signature', 'Install is rejected', 'Listing must not claim installability'],
  ['HTTP package URL', 'Package fetch is rejected', 'Remove the listing or fix the URL'],
  ['Impersonating rumahl', 'No platform exception', 'Store can be reported and removed'],
  ['Unsigned install path', 'Outside the platform', 'Prohibited by these guidelines'],
  ['False rating or download count', 'No platform verification', 'Listing is misleading and can be removed'],
  ['Hidden permissions', 'Manifest remains authoritative', 'Listing violates truthful metadata rules'],
])}
${callout('note', 'No independent security certification', 'Following these guidelines does not make an app security-certified, independently reviewed or endorsed. A GitHub-verified developer is an identity check, not a security audit. See <a href="/docs/certification/">Certification and trust</a> for the exact vocabulary.')}

<h2 id="checklist">Store review checklist</h2>
<ul>
  <li>The source is HTTPS, stable and does not redirect.</li>
  <li><code>storeVersion: 1</code> and valid app IDs.</li>
  <li>Every package verifies against the intended trust store.</li>
  <li>Index and manifest agree on ID, version and publisher.</li>
  <li>Ratings, downloads, screenshots and permissions are real.</li>
  <li>No unsigned install path and no claim of certification.</li>
  <li>The custom storefront identifies its publisher and links to these guidelines.</li>
  <li>Keyboard, contrast, zoom and mobile checks pass.</li>
  <li>A support and security contact is published.</li>
  <li>The common OS Store still presents the same catalogue correctly.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/store/">Build a store</a> — the index, source types and testing.</li>
  <li><a href="/docs/storefront/">Build a custom storefront</a> — the external website contract.</li>
  <li><a href="/docs/publish/">Publish an app</a> — package document and catalogue entry.</li>
  <li><a href="/docs/certification/">Certification and trust</a> — what is and is not verified.</li>
</ul>
</div>`,
};
