import {callout, code, table} from './ui.mjs';

export const customApps = {
  title: 'Custom apps and local ZIP installs — rumahl.dev',
  description: 'Build and install custom rumahl OS apps from a ZIP without a store: package layout, limits, unsigned consent, icons, themes and how custom apps relate to store sources and security pipelines.',
  slug: 'custom-apps',
  active: 'custom-apps',
  canonical: '/docs/custom-apps/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/apps/">Apps</a><span>/</span><span>Custom apps</span></div>
<p class="eyebrow">Apps · distribution</p>
<h1>Custom apps and local ZIP installs.</h1>
<p class="doc-lead">Install an app directly from a ZIP file without a store or marketplace. Custom apps are the fastest route for homelab tools, prototypes and private packages; they keep the ordinary sandbox, permissions and consent model, but nobody reviewed them for you.</p>
<div class="doc-meta"><span>7 min read</span><span>Updated 31 December 2026</span><span>Local ZIP · unsigned consent · Store → Installed Apps</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="what">What a custom app is</h2>
<p>In rumahl OS, <strong>Store → Installed Apps → Install ZIP</strong> accepts an app package as a local ZIP file. The entry is not from a marketplace and is not tied to a store source. The Store shows the app ID, title, version, file count and icon, warns that custom apps are not checked, and requires an explicit checkbox before installing.</p>
${table(['Custom app', 'Store app'], [
  ['Installed from a local ZIP in Store → Installed Apps.', 'Installed from an HTTPS or GitHub store index.'],
  ['May be unsigned; explicit user consent is required. If <code>package.sig.json</code> is present, the signature is still verified normally.', 'Must verify as a signed package against the device trust store.'],
  ['No marketplace review, rating or curated listing.', 'May carry signed-package metadata, publisher identity and optional developer verification.'],
  ['Runs with the same web/container runtime isolation and the normal permission/consent prompts.', 'Runs with the same runtime isolation and permission model.'],
  ['Cannot declare a privileged <code>app.system</code> package.', 'System packages only through the signed official system-store path.'],
])}
${callout('warning', 'The warning is the trust model', 'A custom ZIP has not been checked by a store or marketplace. Only install files from sources you trust. The Store warns before install and still enforces the normal permissions, network consent, storage limits and uninstall cleanup.')}

<h2 id="zip">ZIP layout and limits</h2>
<p>The ZIP contains <code>package.json</code> at its root or inside one top-level folder. Keep every payload file exactly as listed in the manifest; extra files, path traversal and duplicate paths are rejected.</p>
${code('text', `notes.zip
├── package.json          # signed manifest (app identity, runtime, files)
├── package.sig.json      # optional: if present it must verify
└── frontend/
    ├── index.html
    ├── style.css
    └── main.js`, 'custom app ZIP')}
${table(['Limit', 'Value'], [
  ['ZIP file size (Store reader)', '64 MiB; larger local packages fail before upload'],
  ['Files per archive', '2,048'],
  ['Uncompressed payload total', '32 MiB for the Store ZIP reader; the importer enforces its own 256 MiB total package limit'],
  ['Manifest size', '1 MiB'],
  ['Compression', 'Stored and deflate entries; encrypted archives are rejected'],
  ['Paths', 'Relative only; no absolute paths, <code>.</code> or <code>..</code>, symlinks or unlisted files'],
])}
<p>A signed package directory produced by <code>rumahl-package sign</code> already has the correct <code>package.json</code>, <code>package.sig.json</code> and payload layout. Zip those files to get a verified custom app. To install it as an explicitly unsigned custom app, omit <code>package.sig.json</code> while keeping the manifest and file digests intact.</p>

<h2 id="build">Build a custom ZIP</h2>
${code('bash', `# Build the payload and manifest as in Build your first app
rumahl-package sign \\
  --package dist/notes \\
  --manifest manifest.template.json \\
  --keystore ~/keys/home-2026-1.json

# Option A: signed custom ZIP (signature is verified on install)
(cd dist/notes && zip -r ../../notes.zip .)

# Option B: unsigned custom ZIP for local use (explicit consent in Store)
rm dist/notes/package.sig.json
(cd dist/notes && zip -r ../../notes-unsigned.zip .)`, 'shell')}
${code('bash', `# Developer/terminal route: installs through the same OS pipeline
rml install --file notes.zip
rml install --file notes-unsigned.zip --allow-unsigned`, 'terminal')}
<p>Use a stable reverse-DNS app ID and publisher ID. Updates keep the same identity; a new installation does not inherit another app's grants or data. The app still declares its runtime, entrypoint, permissions and settings in the signed manifest. See <a href="/docs/build-an-app/">Build your first app</a> and <a href="/docs/app-packages/">App packages</a>.</p>

<h2 id="icons">Icons</h2>
<p>The Store extracts a custom app icon while reading the ZIP. It looks for a manifest-declared icon path first, then conventional raster/SVG names such as <code>icon.png</code>, <code>app-icon.png</code>, <code>appicon.png</code> or <code>logo.png</code> near the package root (up to two directory levels). Supported formats are PNG, JPEG, WebP, GIF, AVIF and SVG up to 256 KiB. If no icon is found the app uses its normal monogram artwork; runtime icons remain available everywhere after install.</p>

<h2 id="themes">Custom themes</h2>
<p>Themes use their own package path, not Install ZIP. Open <strong>Settings → Display → Themes → Install theme</strong> and select a <code>.json</code> or <code>.zip</code> with <code>theme.json</code> at the root (or one directory deep). Themes are data by default; optional code needs separate trust. See <a href="/docs/themes/packages/">Theme packages</a>.</p>

<h2 id="security">Security and how it fits the pipelines</h2>
<p>Custom apps are deliberately outside the store submission pipelines. They do not pass a catalog review, publisher trust check or community admission. Keep the distinction explicit:</p>
${table(['Pipeline', 'Handles custom ZIP apps?', 'What still applies'], [
  ['<strong>Store pipeline 1 · Automated integrity</strong>', 'No; it validates store package submissions.', 'For signed custom ZIPs the normal import signature and payload digest verification still runs.'],
  ['<strong>Store pipeline 2 · Security &amp; trust review</strong>', 'No; it reviews publisher keys, trust and tooling for the store.', 'Custom apps never gain store trust or an official badge; the user confirms the custom-app warning locally.'],
  ['<strong>Runtime enforcement</strong>', 'Yes, always.', 'Manifest validation, sandboxed runtime, explicit permission/network consent, app host authentication, resource limits, audit log and uninstall cleanup apply to custom apps exactly as to store apps.'],
])}
${callout('important', 'Custom does not mean unrestricted', 'Installing an unsigned custom app is an explicit local trust decision. It does not grant permissions, bypass the app host or allow privileged system packages. A custom app that needs network origins, files or secrets still asks the user in rumahl OS.')}

<h2 id="store">Moving from custom ZIP to a store</h2>
<p>When a custom app is ready to share, publish it through a store source: sign it with your publisher key, generate a package document and add a <code>store.json</code> entry. See <a href="/docs/community-store/">Build your own store</a> for a GitHub repository that works as a private homelab store or a community store, and <a href="/docs/publish/">Publish an app</a> for the public store.</p>
${callout('note', 'Trust keys for private stores', 'Store sources verify packages against the device package trust store. A private store can reuse a trusted key, build its own device image with <code>build.sh --trust-store</code>, or distribute local apps as custom ZIPs instead. A custom store source cannot add publisher keys to a device.')}

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/build-an-app/">Build your first app</a> — the manifest, payload and signer.</li>
  <li><a href="/docs/community-store/">Build your own store</a> — GitHub community and private homelab stores.</li>
  <li><a href="/docs/os-store/">Store and installed apps</a> — Install ZIP in the OS interface.</li>
  <li><a href="/docs/review/">Review and release</a> — the two security pipelines.</li>
</ul>
</div>`,
};
