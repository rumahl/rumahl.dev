import {callout, code, table} from './ui.mjs';

export const publisherSigning = {
  title: 'Publisher signing — rumahl.dev',
  description: 'How independent publishers create their own Ed25519 signing key, register it securely with a signed request, sign releases with rumahl-package and handle rotation and revocation.',
  slug: 'publisher-signing',
  active: 'publisher-signing',
  canonical: '/docs/publisher-signing/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/apps/">Apps</a><span>/</span><span>Publisher signing</span></div>
<p class="eyebrow">Apps · publishing · keys</p>
<h1>Sign with your own publisher key.</h1>
<p class="doc-lead">In the curated official store rumahl signs reviewed packages as <code>com.rumahl</code>. Independent publishers can instead keep their own Ed25519 key, prove possession with a signed registration request, and sign releases themselves. The private key never leaves the publisher.</p>
<div class="doc-meta"><span>12 min read</span><span>Updated 28 December 2026</span><span>rumahl-package 0.1.0</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Two publisher paths', '<strong>Curated:</strong> submit the app; rumahl signs the reviewed package under <code>publisherId: com.rumahl</code> and you need no key. <strong>Verified publisher:</strong> generate your own Ed25519 key, register the public key with a signed request, and sign releases with your key under your own publisher ID.')}

<h2 id="download">1. Download the standalone CLI</h2>
<p><code>rumahl-package</code> is a single Linux binary per architecture. It needs no Rust toolchain, Node.js or source checkout. Download it from the <a href="https://github.com/rumahl/rumahl-package/releases/tag/rumahl-package-v0.1.0"><code>rumahl-package-v0.1.0</code> release</a>, verify the checksum, and put it on your <code>PATH</code>:</p>
${code('bash', `# Linux x86_64 — use rumahl-package-linux-aarch64 on ARM64
curl --fail --location --output rumahl-package-linux-x86_64 \\
  https://github.com/rumahl/rumahl-package/releases/download/rumahl-package-v0.1.0/rumahl-package-linux-x86_64
curl --fail --location --output SHA256SUMS \\
  https://github.com/rumahl/rumahl-package/releases/download/rumahl-package-v0.1.0/SHA256SUMS
sha256sum --check SHA256SUMS --ignore-missing
chmod +x rumahl-package-linux-x86_64
mkdir -p ~/.local/bin
mv rumahl-package-linux-x86_64 ~/.local/bin/rumahl-package

rumahl-package --version`, 'download and verify')}
${table(['Asset', 'Platform'], [
  ['<code>rumahl-package-linux-x86_64</code>', 'Linux x86_64'],
  ['<code>rumahl-package-linux-aarch64</code>', 'Linux ARM64'],
  ['<code>SHA256SUMS</code>', 'Checksums for both binaries'],
])}
<p>Verify the checksum before running the binary. Contributors can build the same tool from a checkout with <code>cargo build --release -p rumahl-app-packages --bin rumahl-package</code>; the release binary is built from the same crate in CI.</p>

<h2 id="keygen">2. Generate your key</h2>
<p>A key ID is a short, stable label for one Ed25519 key pair, for example <code>com.example-2026-1</code>. It is not derived from the key. Never reuse a key ID for another key.</p>
${code('bash', `rumahl-package keygen \\
  --key-id com.example-2026-1 \\
  --publisher com.example \\
  --keystore ~/keys/com.example-2026-1.json`, 'create key')}
<p>The tool refuses to overwrite an existing file and writes the keystore with owner-only permissions (<code>0600</code>). The JSON keystore contains the 32-byte private seed; anyone with it can sign packages as your publisher identity.</p>
${callout('warning', 'Keep the private key private', 'Never commit the keystore, paste it into an issue or PR, or send it to the Store. The Store only ever receives a signed public registration request and signed package manifests. Back up the keystore securely; there is no key-recovery service.')}

<h2 id="register">3. Create a signed publisher registration</h2>
<p>The registration request proves you control the private key and binds the public key to your GitHub account and optional organization.</p>
${code('bash', `rumahl-package register \\
  --keystore ~/keys/com.example-2026-1.json \\
  --publisher com.example \\
  --github alice \\
  --github-org example-org \\
  --out ~/keys/publisher-registration.json

rumahl-package verify-registration \\
  --file ~/keys/publisher-registration.json`, 'registration request')}
<p>Omit <code>--github-org</code> for a personal publisher. The output is public data, safe to share:</p>
${code('json', `{
  "formatVersion": 1,
  "kind": "rumahl.publisher-registration.v1",
  "publisherId": "com.example",
  "keyId": "com.example-2026-1",
  "publicKey": "…base64url 32-byte Ed25519 public key…",
  "githubAccount": "alice",
  "githubOrg": "example-org",
  "createdAt": 1798496353,
  "proof": "…base64url Ed25519 signature…"
}`, 'publisher-registration.json')}
<p>The proof signs these exact UTF-8 lines with your publisher key, including the trailing newline:</p>
${code('text', `rumahl.publisher-registration.v1
publisherId=com.example
keyId=com.example-2026-1
publicKey=<base64url public key>
githubAccount=alice
githubOrg=example-org
createdAt=1798496353`, 'canonical proof input')}
${callout('note', 'Proof of possession, not a grant', 'A valid proof shows that you control the private key. It does not make the key trusted yet. Trust is only established when the maintainer adds the public key to the root-signed store trust document.')}

<h2 id="submit">4. Submit the registration</h2>
<p>Open a pull request to <a href="https://github.com/rumahl/apps">rumahl/apps</a> adding the request as:</p>
${code('text', `publishers/com.example/com.example-2026-1.json`, 'registration path')}
<p>The PR must come from the GitHub account named in <code>githubAccount</code>, or a maintainer must confirm the organization membership. The automated validation checks:</p>
<ul>
  <li>the versioned schema, field limits and 8 KiB size cap,</li>
  <li>that path, <code>publisherId</code> and <code>keyId</code> agree,</li>
  <li>the Ed25519 proof against the public key,</li>
  <li>that the key ID is not duplicated or conflicting in <code>trust/trust-store.json</code>.</li>
</ul>
<p>The private keystore is never part of the PR. The repository validator rejects private key files anywhere in the tree.</p>

<h2 id="approval">5. Maintainer approval and root signing</h2>
<p>Automation verifies the proof; a maintainer still checks identity and reviews the trust change. The maintainer runs:</p>
${code('bash', `# Dry run: verify proof, path and print the public key entry
node scripts/verify-publisher-registration.mjs \\
  --file publishers/com.example/com.example-2026-1.json

# Add the public key to trust/trust-store.json and trust/store-trust.json
node scripts/approve-publisher.mjs \\
  --request publishers/com.example/com.example-2026-1.json --apply

# Sign the trust document offline with the root key, then verify
node scripts/sign-store-trust.mjs \\
  --key /run/secrets/rumahl-store-root-2026-1.pem \\
  --key-id rumahl-store-root-2026-1
node scripts/verify-store-trust.mjs
node scripts/validate.mjs`, 'maintainer flow')}
<p>The root-signed <code>trust/store-trust.json</code> is served byte-for-byte at <code>https://store.rumahl.com/api/trust</code> with its signature at <code>/api/trust-signature</code>. Devices verify the root signature, reject rollbacks and expired documents, and merge the publisher keys into their runtime trust store. New publisher keys reach devices without an OS update, typically within about six hours.</p>
${callout('note', 'The storefront cannot add keys', 'A compromised storefront cannot forge the root signature. Only the offline root key authorizes a publisher key, key revocation or catalog key change.')}

<h2 id="sign">6. Sign a release</h2>
<p>Use the same key ID and publisher ID in the manifest and the keystore. The manifest <code>publisherId</code> must match the registered publisher; the signature envelope records the key ID.</p>
${code('bash', `rumahl-package sign \\
  --package dist/notes \\
  --manifest manifest.template.json \\
  --keystore ~/keys/com.example-2026-1.json

rumahl-package verify \\
  --package dist/notes \\
  --trust-store trust.json`, 'sign and verify')}
<p>The signer hashes every payload file in the package and writes the signed <code>package.json</code> and <code>package.sig.json</code>. It preserves the complete supported manifest, including container <code>runtime.services[]</code>, <code>app.service</code>, settings <code>env</code>/<code>default</code>, shell <code>surfaces[]</code>, <code>streamPresentation</code> and <code>distribution</code> metadata.</p>
${code('json', `{
  "formatVersion": 1,
  "keys": [
    {
      "keyId": "com.example-2026-1",
      "publisherId": "com.example",
      "publicKey": "…"
    }
  ]
}`, 'local trust.json for offline verify')}
<p>For a release in the public store, the catalog index must point at the signed package document and use the same app ID, version and publisher. The package signature and every payload digest are verified again before installation.</p>

<h2 id="rotation">7. Rotation and revocation</h2>
${table(['Action', 'Procedure'], [
  ['Rotate a key', 'Create a new key with a new key ID, register it through the same signed-request flow, switch releases to the new key ID, then remove the old key once no installable release depends on it.'],
  ['Revoke a key', 'Add the key ID to <code>revokedKeys</code> in both trust files. Bump <code>version</code>, sign <code>store-trust.json</code> offline and run <code>verify-store-trust.mjs</code>.'],
  ['Revoke a publisher', 'Add the publisher ID to <code>revokedPublishers</code> in both trust files and re-sign the trust document.'],
  ['Lost key', 'There is no recovery. Register a new key before revoking the old one; keep the old key trusted only as long as needed for existing releases.'],
])}
<p>Revocation blocks install, update, launch and start. An already-running process can still be stopped and the app uninstalled. Key custody is your responsibility: keep the private keystore offline or owner-only, and never reuse a key ID for a different key.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/app-packages/">App packages and manifest</a> — package fields, limits and signing.</li>
  <li><a href="/docs/publish/">Publish an app</a> — store listing, package document and release automation.</li>
  <li><a href="/docs/certification/">Certification and trust</a> — what signatures prove and what they do not.</li>
  <li><a href="https://github.com/rumahl/apps/blob/main/docs/signing-keys.md">Signing keys in rumahl/apps</a> — maintainer approval and device trust details.</li>
</ul>
</div>`,
};
