import {callout, code, table} from './ui.mjs';

export const storeExample = {
  title: 'A complete store source — rumahl.dev',
  description: 'An end-to-end example of a rumahl store repository: signed packages, store.json, package documents, a static storefront and a GitHub Pages deployment.',
  slug: 'store-example',
  active: 'store-example',
  canonical: '/docs/store-example/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/store/">Build a store</a><span>/</span><span>Complete example</span></div>
<p class="eyebrow">Stores · tutorial</p>
<h1>A complete store source.</h1>
<p class="doc-lead">One repository that produces signed packages, a valid <code>store.json</code>, a custom storefront and a GitHub source. This is the smallest end-to-end shape that works in rumahl OS.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 31 December 2026</span><span>Static hosting · GitHub</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="target">What you will build</h2>
${code('text', `my-store/
├── apps/
│   └── notes/
│       ├── manifest.json
│       └── frontend/
│           ├── index.html
│           └── main.js
├── keys/                  # never commit the private keystore
├── scripts/
│   ├── package.mjs        # signed directory -> package document
│   └── index.mjs          # catalogue entry generation
├── site/
│   ├── index.html         # your custom storefront (optional)
│   ├── app.js
│   ├── store.json
│   ├── packages/
│   │   └── notes.package.json
│   └── media/
│       ├── notes-icon.png
│       └── notes-screen.png
└── trust.json             # development verification only`, 'repository')}
<p>The same <code>site/</code> directory is both an HTTPS source and a custom storefront. Inside rumahl OS, only <code>store.json</code> and the signed packages matter; the website is an additional discovery surface. The public rumahl store is different: <code>store.rumahl.com</code> serves the public storefront and catalog API, while downloads and updates resolve to <code>github.com/rumahl/apps</code>.</p>

<h2 id="manifest">1. The app manifest</h2>
${code('json', `{
  "formatVersion": 1,
  "publisherId": "com.example",
  "app": {
    "appId": "com.example.notes",
    "version": "1.0.0",
    "displayName": "Notes",
    "runtime": {
      "kind": "web",
      "entrypoints": [
        { "id": "main", "kind": "web-asset", "path": "frontend/index.html" }
      ]
    },
    "lifecycle": "on-demand",
    "permissions": [
      { "id": "com.rumahl.os.window", "scope": "user-own", "required": true },
      { "id": "com.rumahl.os.theme", "scope": "user-own", "required": true }
    ],
    "settings": []
  }
}`, 'apps/notes/manifest.json')}
<p>The exact bytes of this file are what the signature covers. The importer validates the schema, entrypoints, permissions and every payload digest.</p>

<h2 id="sign">2. Sign the package</h2>
${code('bash', `cargo run -p rumahl-app-packages --bin rumahl-package -- keygen \\
  --key-id example-1 --publisher com.example \\
  --keystore keys/example.json --trust-store trust.json

cargo run -p rumahl-app-packages --bin rumahl-package -- sign \\
  --package build/notes \\
  --manifest apps/notes/manifest.json \\
  --keystore keys/example.json

cargo run -p rumahl-app-packages --bin rumahl-package -- verify \\
  --package build/notes --trust-store trust.json`, 'shell')}
<p>The signed directory now contains <code>package.json</code>, <code>package.sig.json</code> and the payload. Keep <code>keys/example.json</code> out of the repository and out of CI logs.</p>

<h2 id="document">3. Build the package document</h2>
<p>A package URL returns a JSON envelope with base64 file contents. The shell sends the same files through the authenticated import endpoint; the Rust importer still verifies the signature.</p>
${code('js', `import {readdir, readFile, writeFile, mkdir} from "node:fs/promises";
import {join, relative} from "node:path";

async function filesUnder(root, current = root) {
  const entries = await readdir(current, {withFileTypes: true});
  const files = [];
  for (const entry of entries) {
    const path = join(current, entry.name);
    if (entry.isDirectory()) files.push(...await filesUnder(root, path));
    else files.push(path);
  }
  return files;
}

export async function packageDocument(packageDir, output) {
  const files = [];
  for (const path of (await filesUnder(packageDir)).sort()) {
    files.push({
      path: relative(packageDir, path).split("\\\\").join("/"),
      content: (await readFile(path)).toString("base64")
    });
  }
  await mkdir(join(output, "packages"), {recursive: true});
  await writeFile(
    join(output, "packages", "notes.package.json"),
    JSON.stringify({packageVersion: 1, files})
  );
}`, 'scripts/package.mjs')}
${callout('warning', 'Paths are part of the package', 'Keep every path exactly as it appears in the signed manifest. Do not rename, rewrite or normalise files while building the package document.')}

<h2 id="index">4. Generate the index</h2>
${code('js', `import {writeFile} from "node:fs/promises";

const store = {
  storeVersion: 1,
  name: "Example Store",
  description: "Small local-first apps for the home.",
  apps: [
    {
      id: "com.example.notes",
      title: "Notes",
      version: "1.0.0",
      summary: "A local-first notes app.",
      publisher: "Example",
      packageUrl: "packages/notes.package.json",
      category: "Productivity",
      iconUrl: "media/notes-icon.png",
      screenshots: ["media/notes-screen.png"],
      permissions: ["Control its own window", "Follow the OS theme"]
    }
  ]
};

await writeFile("site/store.json", JSON.stringify(store, null, 2) + "\\n");`, 'scripts/index.mjs')}
<p><code>packageUrl</code> is relative to the index URL, so the same index works on HTTPS and on a GitHub raw URL. Optional fields are omitted when you do not have real values.</p>
${callout('note', 'Do not invent ratings', 'There is no need for <code>rating</code>, <code>downloads</code> or <code>featured</code>. The Store falls back to the catalogue and does not invent a verified badge.')}

<h2 id="host">5. Host the source</h2>
${table(['Option', 'Index URL', 'Notes'], [
  ['Static HTTPS host', '<code>https://store.example/store.json</code>', 'Serve the whole <code>site/</code> directory'],
  ['GitHub repository', '<code>github:example/store</code>', 'The shell resolves <code>raw.githubusercontent.com/example/store/main/store.json</code>'],
  ['GitHub directory', '<code>github:example/store@main/catalog</code>', 'The index is <code>catalog/store.json</code>'],
  ['GitHub tree URL', '<code>https://github.com/example/store/tree/main/catalog</code>', 'Equivalent to the directory form'],
])}
<p>For a GitHub source, relative package URLs resolve against the raw index URL. Keep the <code>packages/</code> and <code>media/</code> directories next to <code>store.json</code>.</p>
${code('yaml', `name: Publish store

on:
  push:
    tags: ["v*"]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: dtolnay/rust-toolchain@stable
      - name: Restore signing key
        run: |
          mkdir -p keys
          echo "$RUMAHL_KEYSTORE" | base64 -d > keys/example.json
          chmod 600 keys/example.json
        env:
          RUMAHL_KEYSTORE: \${{ secrets.RUMAHL_KEYSTORE }}
      - name: Build package CLI
        run: cargo build --locked -p rumahl-app-packages --bin rumahl-package
      - name: Sign and package
        run: |
          mkdir -p build/notes
          cp -R apps/notes/frontend build/notes/frontend
          target/debug/rumahl-package sign \\
            --package build/notes \\
            --manifest apps/notes/manifest.json \\
            --keystore keys/example.json
          node scripts/package.mjs
          node scripts/index.mjs
      - uses: actions/upload-pages-artifact@v3
        with:
          path: site
      - uses: actions/deploy-pages@v4`, 'github-pages.yml')}
<p>Store the keystore as an encrypted repository secret. A leaked signing key lets an attacker publish as your publisher identity; rotate the key and treat the old identity as compromised.</p>

<h2 id="test">6. Test end to end</h2>
<ol>
  <li>Run the repository’s example store: <code>scripts/dev-example-store.sh</code>.</li>
  <li>Add the local HTTPS URL in <strong>Settings → Store sources</strong>.</li>
  <li>Confirm the certificate once.</li>
  <li>Install the app and verify the signed package and install journal.</li>
  <li>Open the custom storefront and follow the same source URL instructions.</li>
  <li>Disable the source and confirm the catalogue disappears from the Store navigation.</li>
</ol>
${code('bash', `scripts/dev-example-store.sh
# builds and signs example apps, serves the site, and mirrors a GitHub source tree`, 'shell')}

<h2 id="custom">7. Add the custom storefront</h2>
<p>The optional <code>site/index.html</code> reads the same <code>store.json</code>. It must follow the <a href="/docs/store-guidelines/">Store guidelines</a>: identify the publisher, never offer an unsigned install path, tell users to add the source in Settings, and keep the metadata truthful.</p>
<p>The complete external website contract is in <a href="/docs/storefront/">Build a custom storefront</a>.</p>

<h2 id="checklist">Publish checklist</h2>
<ul>
  <li>The source is HTTPS, stable and does not redirect.</li>
  <li>Each package verifies against the intended trust store.</li>
  <li><code>store.json</code> has <code>storeVersion: 1</code> and valid app IDs.</li>
  <li>Index and manifest agree on ID, version and publisher.</li>
  <li>Package and image URLs resolve on the same host or GitHub raw host.</li>
  <li>No private key, token or database is in the repository or <code>site/</code>.</li>
  <li>The OS Store and the custom storefront show the same catalogue.</li>
  <li>No independent security review or certification is claimed; developer verification is a separate identity annotation.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/publish/">Publish an app</a> — the package document in detail.</li>
  <li><a href="/docs/community-store/">Build your own store</a> — community/private store workflow, curation and security pipelines.</li>
  <li><a href="/docs/storefront/">Build a custom storefront</a> — the external website contract.</li>
  <li><a href="/docs/store-guidelines/">Store guidelines</a> — the rules for every source.</li>
  <li><a href="/docs/review/">Review & release</a> — preflight and rollback.</li>
</ul>
</div>`,
};
