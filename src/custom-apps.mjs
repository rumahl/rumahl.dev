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

<h2 id="icons">Icons: app icon and App Store icon</h2>
<p>An app can use a different icon in the OS than it shows in the App Store listing. The Store resolves two artwork roles while reading the ZIP or a Store package:</p>
<ul>
  <li><strong>App icon</strong> — used in the launcher, desktop, dock and other installed-app surfaces: <code>app.iconPath</code> (package-relative file path) or <code>app.icon</code> (path or inline <code>data:image/…;base64</code> URL).</li>
  <li><strong>App Store icon</strong> — used in App Store listings and installed-app cards: <code>app.storeIconPath</code> (path) or <code>app.storeIcon</code> (path or data URL).</li>
  <li><strong>One icon for both</strong> — if only one of the two roles is supplied, or only one conventional icon file exists, the app and App Store use the same image. If both roles are supplied with different images, the app icon and the App Store icon stay separate.</li>
  <li><strong>Top-level aliases</strong> — <code>icon</code>, <code>iconPath</code>, <code>storeIcon</code> and <code>storeIconPath</code> at the manifest root are accepted as legacy/compatibility fallbacks; the <code>app.*</code> fields take precedence.</li>
</ul>
<p>Without explicit icon fields, the Store scans conventional names up to two directory levels deep: <code>icon.png</code>, <code>app-icon.png</code>, <code>appicon.png</code> or <code>logo.png</code> for the app icon, and <code>store-icon.png</code>, <code>storeicon.png</code> or <code>store-logo.png</code> for a separate Store icon. Supported formats are PNG, JPEG, WebP, GIF, AVIF and SVG up to 256 KiB. Icon files that are not listed in the manifest are used for the device icon cache but are not uploaded/signed as payload; a signed package must list every icon file it ships in <code>files[]</code>. If no icon is found the app uses its normal monogram artwork; runtime icons remain available everywhere after install.</p>
<p>Resolved app and App Store icons are stored in the device icon cache, so the launcher, desktop and Store keep them after a reboot or in a fresh browser. An app update replaces the stored icons with the new package’s icons; if an update drops an icon role, that stored role is cleared and falls back to the remaining icon, the catalog icon or the monogram.</p>

<h2 id="builder">Custom App Builder (Beta)</h2>
<p>Besides installing a ZIP, the Store includes a <strong>Custom App Builder</strong> (marked Beta) under <strong>Store → Installed Apps</strong>. It builds a local container app package from a digest-pinned Docker image (<code>name@sha256:&lt;64 hex&gt;</code>) without a marketplace or manifest editor:</p>
<ul>
  <li><strong>Guided wizard, image first</strong> — four steps (Image, Details &amp; icons, Services &amp; storage, Updates &amp; export) with an explanation on each step. The first step asks for the image: official Docker names and tags such as <code>nginx</code> or <code>nginx:latest</code>, a Docker Hub URL, a full registry reference or a digest-pinned reference are all accepted. Names and tags are resolved automatically to their current <code>sha256</code> digest before continuing. Matching Store data then prefills app details, version, HTTP port, shared services, environment variables, volumes and icons; everything remains editable, and unmatched images derive the app name, ID and a common port from the repository name.</li>
  <li><strong>App details &amp; icons</strong> — name, app ID, version and HTTP port (leave empty for a background container). Upload optional PNG/JPEG/WebP/GIF/AVIF/SVG images (up to 256 KiB) for the app icon and separately for the App Store icon. Choosing one icon applies it to both; with neither, a monogram is generated from the app name.</li>
  <li><strong>Shared Services &amp; storage</strong> — optionally select PostgreSQL, MariaDB, MySQL, Valkey or Redis. A compatible installed provider is used automatically when available; otherwise the app starts an isolated private copy. Conventional connection variables are shown in the builder and added to the container environment. Plain or generated-secret variables, persistent volumes, image-user and read-only-rootfs options are edited in the same step.</li>
  <li><strong>Optional image updates</strong> — enable <em>Update automatically</em> to install a new digest when the tracked repository tag changes (<code>latest</code> by default; a tag entered during image resolution is kept), and/or <em>Show in Update Center</em> to list available image updates under Settings → Updates. Both options are off by default and can be changed later in the app settings. Automatic image updates keep app data and bump the package patch version, but a new image can be incompatible with configuration or data, so back up important app data first.</li>
  <li><strong>Manifest export</strong> — the builder labels its apps as <em>Custom App Builder</em> in the review dialog, app settings and Update Center. <em>Export manifest</em> downloads the exact generated <code>package.json</code> without builder-only metadata, so it can be signed and imported 1:1 into a store (use a store-compatible app ID and publisher).</li>
  <li><strong>Review &amp; install</strong> — the builder generates the package and opens the normal custom-app review with the unsigned warning and explicit consent. Installing the same app ID and version again asks to overwrite the installed version.</li>
</ul>
<p>The builder output is an ordinary local custom package: it is unsigned, not store-reviewed, and runs with the normal sandbox, permission and runtime rules. Builder metadata (source manifest, tracked image and update options) is stored by the OS separately from the exported manifest. See <a href="/docs/app-packages/">App packages</a> for the exact manifest fields.</p>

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
