import {code, icon, pixelScene} from './ui.mjs';

export const home = {
  title: 'rumahl.dev — rumahl OS guides and developer documentation',
  description: 'Guides for using rumahl OS on real hardware and developer documentation to build signed apps, publish a store, author a theme, connect services and use the bridge and platform APIs.',
  slug: 'home',
  bodyClass: 'home',
  canonical: '/',
  content: `<section class="page-header home-page-header">
  <div class="page-header-inner">
    <div class="page-header-copy">
      <span class="content-eyebrow">${icon('terminal')} rumahl OS</span>
      <h1>Run rumahl OS.<br /><span class="gradient-text">Build for it.</span></h1>
      <p class="lead">Use rumahl OS on real hardware — desktop, Files, Text Editor, Terminal, Store, Activity Manager, Settings, recovery and A/B updates — or build signed apps, stores and themes for it. These guides cover both sides of the system.</p>
      <div class="page-actions">
        <a class="rwds-button" data-variant="primary" href="/docs/os/">Explore rumahl OS</a>
        <a class="rwds-button" data-variant="secondary" href="/docs/build-an-app/">Build your first app</a>
        <a class="rwds-button" data-variant="secondary" href="/docs/">Browse the docs</a>
      </div>
      <div class="page-tags">
        <span class="rwds-tag">rumahl OS 1.0.32 · in development</span>
        <span class="rwds-tag">Apache-2.0</span>
        <span class="rwds-tag">npm · 0.1.0</span>
      </div>
    </div>
    <div class="entry-art">${pixelScene('workbench', 576)}</div>
  </div>
</section>

<section class="content-section" id="os">
  <div class="asset-feature">
    <div class="asset-feature-visual">
      <div class="asset-feature-scene">${pixelScene('workbench', 520)}</div>
      <div class="asset-feature-caption"><span>rumahl OS 1.0.32</span><span>Desktop · apps · recovery</span></div>
    </div>
    <div class="asset-feature-copy">
      <span class="content-eyebrow">The operating system</span>
      <h3>Everything people see on the device.</h3>
      <p>rumahl OS boots into a five-step web setup, creates a real Linux account for every user, and opens a browser-based desktop with its own apps, Store, Activity Manager and Settings. Live recovery stays available at all times; Boot recovery from the GRUB menu provides the full root console and root web terminal.</p>
      <ul class="asset-feature-list">
        <li><strong>Get started:</strong> <a href="/docs/device-setup/">device setup &amp; network</a>, <a href="/docs/storage-updates/">storage, A/B updates &amp; boot menu</a>.</li>
        <li><strong>Use the OS:</strong> <a href="/docs/os-desktop/">desktop &amp; windows</a>, <a href="/docs/os-files/">Files</a>, <a href="/docs/os-editor/">Text Editor</a>, <a href="/docs/os-terminal/">Terminal</a>.</li>
        <li><strong>Apps &amp; control:</strong> <a href="/docs/os-store/">Store &amp; installed apps</a>, <a href="/docs/os-activity/">Activity Manager &amp; Activitys</a>, <a href="/docs/os-settings/">Settings</a>, <a href="/docs/os-recovery/">Recovery environment</a>.</li>
      </ul>
      <a class="rwds-link" href="/docs/os/">Open the rumahl OS guide ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<section class="content-section" id="paths">
  <div class="content-head">
    <h2>What are you building?</h2>
    <a class="rwds-link" href="/docs/">Browse all documentation ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid home-path-grid">
    <a class="rwds-card content-card home-path" href="/docs/apps/">
      <div class="home-card-scene">${pixelScene('apps', 320)}</div>
      <span class="content-area-label">Apps</span>
      <h3>Build, host and connect apps</h3>
      <p>Bundle a web, container or native app as a signed package, launch it through the platform runtime and use the bridge where the runtime supports it.</p>
      <b>Explore Apps ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card home-path" href="/docs/stores/">
      <div class="home-card-scene">${pixelScene('stores', 320)}</div>
      <span class="content-area-label">Stores</span>
      <h3>Publish and distribute</h3>
      <p>Publish through store.rumahl.com, where the public storefront and catalog API meet packages in github.com/rumahl/apps. Custom signed sources still work.</p>
      <b>Explore Stores ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card home-path" href="/docs/themes/">
      <div class="home-card-scene">${pixelScene('themes', 320)}</div>
      <span class="content-area-label">Themes</span>
      <h3>Design a theme for the shell</h3>
      <p>Use RUI tokens to define colour, typography and appearance modes. Distribute the theme through the same public store as apps.</p>
      <b>Explore Themes ${icon('arrow-right')}</b>
    </a>
    <a class="rwds-card content-card home-path" href="/docs/platform/">
      <div class="home-card-scene">${pixelScene('platform', 320)}</div>
      <span class="content-area-label">Platform</span>
      <h3>Work with platform APIs</h3>
      <p>Follow a request from the shell to the platform, then look up how accounts, permissions and storage work.</p>
      <b>Explore Platform ${icon('arrow-right')}</b>
    </a>
  </div>
</section>

<section class="content-section" id="why">
  <div class="home-local">
    <div class="home-local-visual">
      <div class="home-local-scene">${pixelScene('home', 520)}</div>
      <div class="home-local-caption"><span>Your hardware</span><span>One HTTPS origin</span></div>
    </div>
    <div class="home-local-copy">
      <span class="content-eyebrow">Why local-first</span>
      <h2>Run apps on <span class="gradient-text">your own hardware.</span></h2>
      <p>rumahl OS runs on a machine you control, such as a mini PC or a spare Linux box. An app can use local storage for its core features and ask for access to a NAS, a cloud drive or another service when a feature needs it.</p>
      <div class="home-local-points">
        <div><span>${icon('shield')}</span><strong>Explicit boundaries</strong><p>Permissions, capabilities and short-lived leases are checked by the platform, not trusted from the client.</p></div>
        <div><span>${icon('package')}</span><strong>Signed packages</strong><p>A manifest signature plus a SHA-256 digest for every payload file. No directory paths are trusted.</p></div>
        <div><span>${icon('plug')}</span><strong>Services stay independent</strong><p>A NAS, cloud drive or smart-home bridge is an integration — never a dependency of the OS.</p></div>
      </div>
      <a class="rwds-link" href="/docs/architecture/">Read the architecture ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<section class="content-section" id="npm">
  <div class="asset-feature">
    <div class="asset-feature-visual">
      <div class="asset-feature-scene">${pixelScene('packages', 520)}</div>
      <div class="asset-feature-caption"><span>Public npm packages</span><span>0.1.0 · latest</span></div>
    </div>
    <div class="asset-feature-copy">
      <span class="content-eyebrow">Install the toolkit</span>
      <h3>Three packages. Not the whole OS.</h3>
      <p>Use the component system, the bridge client and the typed contracts in any ESM project. The shell and the SSR server stay in the workspace because they are the platform, not an app dependency.</p>
      <ul class="asset-feature-list">
        <li><strong>@rumahl/ui</strong> — RUI components, tokens, themes and CSS.</li>
        <li><strong>@rumahl/bridge-client</strong> — typed bridge calls from an installed app.</li>
        <li><strong>@rumahl/contracts</strong> — bridge, event, widget and snapshot contracts.</li>
      </ul>
      ${code('bash', `pnpm add @rumahl/ui@0.1.0 \\
  @rumahl/bridge-client@0.1.0 \\
  @rumahl/contracts@0.1.0`, 'install')}
      <a class="rwds-link" href="/docs/sdks/">Open SDKs & npm ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<section class="content-section home-platform" id="platform">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">The shape of the platform</span>
      <h2>How apps reach <span class="gradient-text">local services.</span></h2>
      <p>An app calls the bridge when it needs a platform feature or a capability provided by another app. The platform checks the current installation, account and grants before it runs the operation.</p>
    </div>
  </div>
  <div class="platform-diagram">
    <div class="platform-node"><span class="platform-node-icon">${icon('code')}</span><strong>Your app</strong><span>Sandboxed iframe, opaque origin</span></div>
    <span class="platform-arrow">${icon('arrow-right')}</span>
    <div class="platform-node platform-node-primary"><span class="platform-node-icon">${icon('shield')}</span><strong>rumahl OS</strong><span>Bridge · permissions · capabilities · leases</span></div>
    <span class="platform-arrow">${icon('arrow-right')}</span>
    <div class="platform-node"><span class="platform-node-icon">${icon('terminal')}</span><strong>Platform service</strong><span>Rust domain, accounts and persistence</span></div>
    <span class="platform-arrow">${icon('arrow-right')}</span>
    <div class="platform-node"><span class="platform-node-icon">${icon('link')}</span><strong>Your services</strong><span>NAS, cloud, smart home — independent</span></div>
  </div>
</section>

<section class="content-section" id="launch">
  <div class="content-head">
    <div>
      <span class="content-eyebrow">From zero to launch</span>
      <h2>From signed package to running app</h2>
      <p>Follow the package through three stages. The <a href="/docs/build-an-app/">Notes tutorial</a> includes the files and commands to complete each stage locally.</p>
    </div>
  </div>
  <div class="home-steps">
    <div class="home-step">
      <div class="home-step-scene">${pixelScene('package', 260)}</div>
      <span class="content-area-label">01 / Package</span>
      <h3>Describe the app</h3>
      <p>The signed manifest names the runtime, entrypoint, permissions, settings and capabilities.</p>
      ${code('json', `{
  "formatVersion": 1,
  "publisherId": "com.example",
  "app": {
    "appId": "com.example.notes",
    "version": "1.0.0",
    "runtime": {
      "kind": "web",
      "entrypoints": [
        { "id": "main", "kind": "web-asset", "path": "index.html" }
      ]
    },
    "permissions": []
  }
}`, 'manifest excerpt')}
    </div>
    <div class="home-step">
      <div class="home-step-scene">${pixelScene('sign', 260)}</div>
      <span class="content-area-label">02 / Sign</span>
      <h3>Sign the manifest</h3>
      <p>Sign the exact manifest bytes with Ed25519. The manifest records a SHA-256 digest for each payload file so the platform can verify it on import.</p>
      ${code('bash', `rumahl-package sign \\
  --package dist/notes \\
  --manifest dist/notes/package.json \\
  --keystore keys/example.json`)}
    </div>
    <div class="home-step">
      <div class="home-step-scene">${pixelScene('launch', 260)}</div>
      <span class="content-area-label">03 / Launch</span>
      <h3>Import and launch in the shell</h3>
      <p>The platform imports, authorizes a launch and hands the app a short-lived lease.</p>
      ${code('bash', `POST /api/v1/shell/apps/import
POST /api/v1/shell/apps/{id}/launch

# frameUrl + 90s renewable lease`)}
    </div>
  </div>
</section>

<section class="content-section" id="rules">
  <div class="home-rules">
    <div class="home-rules-scene">${pixelScene('guidelines', 420)}</div>
    <div class="home-rules-copy">
      <span class="content-eyebrow">Dos and don’ts</span>
      <h2>Check the rules before release</h2>
      <p>Before sharing a package, review how it handles permissions, assets and external accounts. The rules for each area include cases you can test during development.</p>
      <div class="home-rules-lists">
        <div class="home-rules-list">
          <strong>${icon('check')} Do</strong>
          <ul>
            <li>Sign the exact manifest bytes.</li>
            <li>Bundle UI assets in the package.</li>
            <li>Label external accounts and their limits.</li>
          </ul>
        </div>
        <div class="home-rules-list home-rules-dont">
          <strong>${icon('x')} Don’t</strong>
          <ul>
            <li>Trust a manifest path or cached grant.</li>
            <li>Relay the shell session into an app.</li>
            <li>Load the UI from a CDN.</li>
          </ul>
        </div>
      </div>
      <div class="home-rules-links">
        <a class="rwds-link" href="/docs/os/#dos-and-donts">OS rules ${icon('arrow-right')}</a>
        <a class="rwds-link" href="/docs/apps/#dos-and-donts">Apps rules ${icon('arrow-right')}</a>
        <a class="rwds-link" href="/docs/themes/#dos-and-donts">Themes rules ${icon('arrow-right')}</a>
        <a class="rwds-link" href="/docs/stores/#dos-and-donts">Stores rules ${icon('arrow-right')}</a>
        <a class="rwds-link" href="/docs/platform/#dos-and-donts">Platform rules ${icon('arrow-right')}</a>
      </div>
    </div>
  </div>
</section>

<section class="content-section" id="reference">
  <div class="content-head">
    <div>
      <h2>API and package reference</h2>
      <p>Look up HTTP routes, bridge methods and manifest fields when you need the exact contract. The troubleshooting guide covers common failures during import, launch and consent.</p>
    </div>
    <a class="rwds-link" href="/docs/api/">Open the API reference ${icon('arrow-right')}</a>
  </div>
  <div class="content-grid home-reference-grid">
    <a class="rwds-card content-card home-reference" href="/docs/api/">${icon('code')}<span><strong>HTTP API</strong><small>Shell, apps, files, streams, admin and recovery</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/bridge-reference/">${icon('plug')}<span><strong>Bridge SDK</strong><small>rumahl.bridge.v1 methods, events and errors</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/app-packages/">${icon('package')}<span><strong>Package manifest</strong><small>Runtime kinds, settings, permissions and limits</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/store/">${icon('package')}<span><strong>Store sources</strong><small>API-only, custom storefront and GitHub repositories</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/permissions/">${icon('shield')}<span><strong>Permissions</strong><small>Grants, consent and app-to-app capabilities</small></span>${icon('arrow-right')}</a>
    <a class="rwds-card content-card home-reference" href="/docs/troubleshooting/">${icon('info')}<span><strong>Troubleshooting</strong><small>Import, launch, bridge, store and consent failures</small></span>${icon('arrow-right')}</a>
  </div>
</section>

<section class="home-cta-section">
  <div class="home-cta-card">
    <div>
      <span class="content-eyebrow">Read the source</span>
      <h2>Contribute to rumahl</h2>
      <p>Browse the platform source and package tooling on GitHub. The contributing guide shows where to make a change and how to verify it locally.</p>
    </div>
    <div class="page-actions">
      <a class="rwds-button" data-variant="primary" href="https://github.com/rumahl/rumahl" target="_blank" rel="noreferrer">Open GitHub ${icon('external')}</a>
      <a class="rwds-button" data-variant="secondary" href="/docs/contributing/">Read the contributing guide</a>
    </div>
  </div>
</section>`,
};
