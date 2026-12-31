import {icon, pixelScene} from './ui.mjs';

export const changelog = {
  title: 'Changelog — rumahl.dev',
  description: 'Product, documentation and site changes for rumahl.dev and the rumahl developer platform.',
  slug: 'changelog',
  active: 'changelog',
  canonical: '/changelog/',
  bodyClass: 'changelog',
  layout: 'changelog',
  tocContent: '',
  content: `<section class="changelog-hero">
  <div class="changelog-hero-grid">
    <div class="changelog-hero-inner">
      <span class="content-eyebrow">${icon('terminal')} Changelog</span>
      <h1>What’s new on <span class="gradient-text">rumahl.dev.</span></h1>
      <p class="lead">Product, documentation and site changes for rumahl.dev, including the rumahl OS user guide, the developer docs and the published npm packages. This is not the rumahl OS release feed.</p>
      <div class="page-tags">
        <span class="rwds-tag" data-tone="accent">Developer platform</span>
        <span class="rwds-tag">Newest first</span>
        <span class="rwds-tag">rumahl OS 1.0.65</span>
        <span class="rwds-tag">npm · 0.1.0</span>
      </div>
    </div>
    <div class="changelog-hero-scene">${pixelScene('changelog', 420)}</div>
  </div>
</section>

<section class="changelog-body">
  <div class="changelog-summary">
    <span class="changelog-count" data-changelog-count>17 entries</span>
    <span class="changelog-summary-note">Filter in the sidebar</span>
  </div>

  <div class="changelog-list">
    <article class="changelog-item" id="2026-12-31-community-store" data-categories="site docs apps stores platform">
      <div class="changelog-meta"><time datetime="2026-12-31">31 Dec 2026</time><span class="changelog-badge">Latest</span></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Site</span><span>Docs</span><span>Apps</span><span>Stores</span><span>Platform</span></div>
        <h2>rumahl OS 1.0.65 docs, Build your own store, custom apps and two security pipelines</h2>
        <p>The documentation now follows the 1.0.65 development image and opens software distribution to the community: a GitHub repository is enough to run a Community Store or a private homelab store with your own apps, themes and packages, with an optional own storefront later.</p>
        <ul>
          <li>New guide <a href="/docs/community-store/">Build your own store</a>: create a working store from one GitHub repository, publish <code>store.json</code>, package documents, apps and themes, run it privately for a homelab or publicly with community curation, and add a static or self-hosted storefront when wanted.</li>
          <li>New guide <a href="/docs/custom-apps/">Custom apps and local ZIP installs</a>: explicit unsigned consent, 64 MiB ZIP/limit details, icon extraction, clean install without a marketplace and why custom apps stay outside store review but inside runtime permissions.</li>
          <li>Security checks are now documented as two separate pipelines: automated read-only integrity validation for every submission, and a separate privileged Security &amp; trust review for publisher keys, admissions, tooling and advisories. The split is explained for the public store and for your own repository.</li>
          <li>Updated the OS guide for the 1.0.65 features: Liquid Glass and Old Glass with Old Glass Color, configurable glass widgets, titlebar recovery on refresh or monitor change, natural mobile touch, and the new app port model.</li>
          <li>App port documentation now covers internal container ports, dynamic OS ports plus optional static host ports at the same time, custom internal ports, protected app-host access and opt-in unauthenticated access with interface selection; ports 80/443 are reserved.</li>
          <li>Update and PWA docs now state that the web shell never updates separately — it ships inside the OS slot — and explain the one-time legacy service-worker recovery on upgrades.</li>
          <li>File docs now reflect streamed uploads/downloads without a fixed transport body cap (bounded by admin policy, account quota and free space), while the app bridge keeps its own content cap.</li>
          <li>Updated project status, runtime kinds, API reference, API guide, versioning, store contract, storefront, review, certification, agent docs and <code>llms.txt</code> to the 1.0.65 implementation and the private/community store model.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/community-store/">Build your own store ${icon('arrow-right')}</a><a href="/docs/custom-apps/">Custom apps ${icon('arrow-right')}</a><a href="/docs/review/#pipelines">Two security pipelines ${icon('arrow-right')}</a><a href="/docs/status/">Project status ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-12-26-os-guide" data-categories="site docs os platform">
      <div class="changelog-meta"><time datetime="2026-12-26">26 Dec 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Site</span><span>Docs</span><span>rumahl OS</span><span>Platform</span></div>
        <h2>The rumahl OS guide, current setup, storage and recovery</h2>
        <p>rumahl.dev now mirrors the operating system people actually use in rumahl OS 1.0.32, with a dedicated rumahl OS documentation area and corrected setup, storage, update and recovery pages.</p>
        <ul>
          <li>New rumahl OS area with overview, desktop/launcher/windows, Files and file picker, Text Editor, Terminal, Store and installed apps, Activity Manager and Activitys, Settings reference and Recovery environment.</li>
          <li>Setup now documents the console address screen, the five-step wizard (language and region, account and device, security, accessibility, review), real Linux accounts shared with <code>tty1</code>, persistent DHCP identity, Wi-Fi, HTTP/HTTPS dual operation and the explicit restart instead of an automatic reboot.</li>
          <li>Storage and updates now describe the 20 GiB data partition growth, 90 %/95 % storage warnings, dynamic app budgets and memory limits, signed A/B bundles, schema backups, sequential update chains, administrator version choice, rollback and the three-entry GRUB boot menu.</li>
          <li>New recovery documentation separates the always-available Live rumahl Recovery Environment (with its web-guard fallback) from the Boot Recovery Environment with root console on <code>tty1</code> and root web terminal.</li>
          <li>Updated home, docs overview, project status, shell contracts, agent grounding and <code>llms.txt</code> so they no longer claim A/B updates, recovery or the setup wizard are missing.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/os/">rumahl OS overview ${icon('arrow-right')}</a><a href="/docs/device-setup/">Device setup ${icon('arrow-right')}</a><a href="/docs/storage-updates/">Storage &amp; updates ${icon('arrow-right')}</a><a href="/docs/os-recovery/">Recovery environment ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-12-11-search-tags" data-categories="apps stores docs">
      <div class="changelog-meta"><time datetime="2026-12-11">11 Dec 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Apps</span><span>Stores</span><span>Docs</span></div>
        <h2>Search tags, fuzzy search and version filters</h2>
        <p>The store search now understands typos, missing letters, missing spaces and partial words, and apps can publish up to 16 search tags. The version dialog is wider and filters by line, security patch or the current release.</p>
        <ul>
          <li><code>searchTags</code> in a listing is exported as <code>searchTags[]</code>; the store and the later OS app directory rank it next to the title.</li>
          <li>The live search and the full app list share one matcher: exact words, prefixes and substrings first, then concatenated words such as <code>smarthome</code>, then small edit distances.</li>
          <li>The version dialog follows the release lines and offers a line dropdown, a version search and filters for security patches or the current release.</li>
          <li>Home Assistant now carries tags such as Smart Home, Light Control and Local Smart Home; the runtime is listed as the upcoming rumahl Linux Runtime with the rumahl Display Engine.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/publish/#search-tags">Search tags ${icon('arrow-right')}</a><a href="/docs/storefront/#index">Catalog fields ${icon('arrow-right')}</a><a href="/docs/publish/#release-lines">Release lines ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-12-11-release-lines" data-categories="apps stores platform docs">
      <div class="changelog-meta"><time datetime="2026-12-11">11 Dec 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Apps</span><span>Stores</span><span>Platform</span><span>Docs</span></div>
        <h2>Release lines, update kinds and security patches</h2>
        <p>The catalog can offer several maintained lines and channels at once. rumahl OS keeps an installation on its line, classifies updates as major, minor or patch and asks before a major upgrade.</p>
        <ul>
          <li><code>releaseMeta</code> and <code>lineInfo</code> declare lines, channels and LTS windows; the catalog exports <code>releaseLines</code> with the head of each line.</li>
          <li>The store shows maintained lines as a choice and tags each version with its line, channel and security patch.</li>
          <li>The updater publishes every stable upstream release since 2026-08-01; a new <code>--backfill</code> pass seeded the existing version histories.</li>
          <li>Security releases carry an advisory and severity; the store labels them and the OS treats a move to another line as a consent-gated major upgrade.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/publish/#release-lines">Release lines ${icon('arrow-right')}</a><a href="/docs/storefront/#index">Catalog fields ${icon('arrow-right')}</a><a href="/docs/publish/#release-dates">Release dates ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-12-07-shared-services" data-categories="apps stores platform docs">
      <div class="changelog-meta"><time datetime="2026-12-07">7 Dec 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Apps</span><span>Stores</span><span>Platform</span><span>Docs</span></div>
        <h2>Shared container services, release dates and service apps</h2>
        <p>The store now shows what a container app installs, lists PostgreSQL and Valkey as standalone service apps, and can reuse one provider across compatible apps with per-app data isolation.</p>
        <ul>
          <li>The catalog exposes container <code>services</code>, a <code>service</code> provider block and <code>shareable</code> flags; the storefront shows “What it installs” with logos, roles and project links.</li>
          <li>PostgreSQL and Valkey are signed service packages. A provider is always-on, has no app window and can be installed from the Store on its own.</li>
          <li>The supervisor removes a consumer's private service, attaches the provider to the app network and provisions an isolated database/role or cache keyspace. Apps can opt out with <code>sharing: "unsupported"</code>; the user chooses at install.</li>
          <li>Existing installations keep their private/shared mode across updates, and a provider cannot be uninstalled while it is in use.</li>
          <li>Release dates are recorded in <code>listing.json</code> and shown as <code>versionHistory[].publishedAt</code>; existing releases were backfilled from GitHub.</li>
          <li>The store documents GitHub developer verification separately from signed packages: it is an identity check, not an independent security certification.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/runtime-kinds/#container-sharing">Shared services ${icon('arrow-right')}</a><a href="/docs/app-packages/#services">Service manifests ${icon('arrow-right')}</a><a href="/docs/publish/#release-dates">Release dates ${icon('arrow-right')}</a><a href="/docs/certification/#developer-verification">Developer verification ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-12-02-wifi-firewall-ab" data-categories="platform docs">
      <div class="changelog-meta"><time datetime="2026-12-02">2 Dec 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Platform</span><span>Docs</span></div>
        <h2>Wi-Fi, a default firewall and A/B updates</h2>
        <p>The device can join Wi-Fi during setup, the image ships a default-deny inbound policy, and system updates have two slots with signed bundles and rollback.</p>
        <ul>
          <li>Setup and Settings scan for Wi-Fi networks and join them through iwd; the root broker writes the profile with mode 0600.</li>
          <li>The UEFI disk image uses GPT with an ESP, two read-only root slots and a data partition; the image is written with <code>flash.sh</code>.</li>
          <li>System updates use a signed bundle, write the inactive slot and kernel, and roll back automatically after failed boot attempts; later work adds schema backups, manual rollback and explicit restart.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/device-setup/">Device setup ${icon('arrow-right')}</a><a href="/docs/storage-updates/">Storage & updates ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-12-01-setup-store-release" data-categories="apps stores platform docs">
      <div class="changelog-meta"><time datetime="2026-12-01">1 Dec 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Apps</span><span>Stores</span><span>Platform</span><span>Docs</span></div>
        <h2>Browser setup, OS-owned stores and a release path</h2>
        <p>The first-device setup now runs in the browser, the store and its updates are owned by the platform, and tagged images have a reproducible release path.</p>
        <ul>
          <li>Three-step setup (account, network, device) with inline validation, automatic sign-in and a first-run welcome window.</li>
          <li>Network step reports DHCP or a self-assigned 169.254 address; static IPv4, gateway and DNS are applied through the privileged host-config broker.</li>
          <li>Session lock with password re-check, restart/shutdown for administrators, and a persistent get-started card on a fresh desktop.</li>
          <li>Store sources, app auto-update policy and install jobs are OS state. The official store is the default, and installs continue when the Store window is closed.</li>
          <li>System updates use the fixed release repository, stable/beta channels and admin-gated install. A/B activation and rollback do not exist yet; images without the updater report updates as unsupported.</li>
          <li>Tagged builds publish the UEFI image, <code>SHA256SUMS</code> and a GitHub release. The official publisher keys are the default trust store and NTP is enabled.</li>
          <li>The apps repository has validation, a signed-release updater, catalog regeneration and a health watchdog; the public storefront runs on Vercel.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/runtime-kinds/">Runtime kinds ${icon('arrow-right')}</a><a href="/docs/store/">Stores ${icon('arrow-right')}</a><a href="/docs/storage-updates/">Storage & updates ${icon('arrow-right')}</a><a href="/docs/publish/#automation">Publish & release ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-25-runtime-availability" data-categories="apps platform docs">
      <div class="changelog-meta"><time datetime="2026-11-25">25 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Apps</span><span>Platform</span><span>Docs</span></div>
        <h2>Runtimes and the public store are available</h2>
        <p>The runtime matrix now describes what ships: web, container and native apps are installed and launched by the platform, trust revocation is part of the package boundary, and apps and themes share the public store at store.rumahl.com.</p>
        <ul>
          <li>Container apps launch through the app-host proxy, their own network and the readiness-checked HTTP endpoint.</li>
          <li>Native apps are installed from signed artifacts and run headless in a bubblewrap sandbox under a default-deny policy.</li>
          <li>The trust store can revoke publishers and signing keys; revoked apps cannot launch or start.</li>
          <li>The public store is <code>store.rumahl.com</code>, with the storefront and catalog API separate from package downloads and updates in <code>github.com/rumahl/apps</code>. Apps and themes share the same store.</li>
          <li>An independent security certification and a long-term support promise remain separate work.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/runtime-kinds/">Runtime kinds ${icon('arrow-right')}</a><a href="/docs/certification/">Certification and trust ${icon('arrow-right')}</a><a href="/docs/review/">Review and release ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-25-npm-and-sidenav" data-categories="site docs apps themes platform">
      <div class="changelog-meta"><time datetime="2026-11-25">25 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Site</span><span>Docs</span><span>Apps</span><span>Themes</span><span>Platform</span></div>
        <h2>npm packages, a changelog sidebar and more pixel illustrations</h2>
        <p>The documentation now covers the published npm packages, the changelog has its own navigation, and the main entry pages use new pixel scenes and clearer copy.</p>
        <ul>
          <li>The SDK page documents <code>@rumahl/ui@0.1.0</code>, <code>@rumahl/bridge-client@0.1.0</code> and <code>@rumahl/contracts@0.1.0</code>, plus the workspace-only shell and SSR packages.</li>
          <li>Home, the docs overview and versioning explain what is published, how to install it and how to install it.</li>
          <li>Changelog is in the main navigation and has a sidebar with category filters and docs links.</li>
          <li>New pixel scenes cover the workbench, notes, setup, request path, catalog, appearance, library, packages and changelog.</li>
          <li>Runtime status now documents web, container and native apps as available runtimes, including container app-host launch, the native bubblewrap sandbox and publisher/key revocation. Public catalogs, independent security certification and support programs remain separate work.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/sdks/">Open SDKs & npm ${icon('arrow-right')}</a><a href="/docs/versioning/#npm-packages">Package versions ${icon('arrow-right')}</a><a href="/changelog/">Changelog ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-25-rules-per-area" data-categories="docs apps stores themes platform">
      <div class="changelog-meta"><time datetime="2026-11-25">25 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Docs</span><span>Apps</span><span>Stores</span><span>Themes</span><span>Platform</span></div>
        <h2>Dos and don’ts moved into each area</h2>
        <p>The central rules page is gone. Apps, Stores, Themes and Platform now carry their own rules, with a pixel graphic for every point and a clear Do / Don’t split.</p>
        <ul>
          <li>Each area landing page has a Dos and don’ts section with its own illustration.</li>
          <li>Every rule is a card with a pixel graphic; Do is green and Don’t is red.</li>
          <li>Home, the docs overview, the footer and the changelog link to the area sections instead of a central page.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/apps/#dos-and-donts">Apps rules ${icon('arrow-right')}</a><a href="/docs/themes/#dos-and-donts">Themes rules ${icon('arrow-right')}</a><a href="/docs/stores/#dos-and-donts">Stores rules ${icon('arrow-right')}</a><a href="/docs/platform/#dos-and-donts">Platform rules ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-25-local-assets" data-categories="docs apps themes">
      <div class="changelog-meta"><time datetime="2026-11-25">25 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Docs</span><span>Apps</span><span>Themes</span></div>
        <h2>Local assets first, and honest external dependencies</h2>
        <p>Apps and themes are now documented as self-contained by default, with examples for bundling assets and a disclosure format for external services and accounts.</p>
        <ul>
          <li>Apps bundle CSS, JavaScript, fonts, icons and images; the UI no longer depends on a CDN.</li>
          <li>Apps with an external account or service must label the feature and state what still works without it.</li>
          <li>Themes use system fonts, tokens and local CSS; no remote fonts, images, styles or network calls.</li>
          <li>Added pixel illustrations for local app assets, self-contained themes and account-gated features.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/app-packages/#local-assets">Asset rules ${icon('arrow-right')}</a><a href="/docs/themes/authoring/#self-contained">Theme rules ${icon('arrow-right')}</a><a href="/docs/apps/#dos-and-donts">Apps rules ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-25-pixel-overview" data-categories="site docs">
      <div class="changelog-meta"><time datetime="2026-11-25">25 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Site</span><span>Docs</span></div>
        <h2>Pixel illustrations and a larger overview</h2>
        <p>The start page and the documentation overview now use detailed pixel illustrations for every area, and the rules moved into the area pages.</p>
        <ul>
          <li>Area tiles and home path cards show full pixel illustrations instead of abstract icon scenes.</li>
          <li>The overview explains the four page types and the start page adds a local-first section and a release checklist.</li>
          <li>The area pages now carry their own rules, with a full illustration per topic.</li>
          <li>The illustrations are inline SVG, so they adapt to light and dark mode without raster assets.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/">Open the overview ${icon('arrow-right')}</a><a href="/docs/apps/#dos-and-donts">Read the rules ${icon('arrow-right')}</a><a href="/">Start page ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-25-areas" data-categories="site docs apps stores themes platform">
      <div class="changelog-meta"><time datetime="2026-11-25">25 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Site</span><span>Docs</span><span>Apps</span><span>Themes</span><span>Platform</span></div>
        <h2>Four areas, pixel UI and LLM documentation</h2>
        <p>The documentation now has exactly four areas — Apps, Stores, Themes and Platform — with their own scoped sidebars. Apps is the largest area and now owns the HTTP API, bridge and SDK docs.</p>
        <ul>
          <li>The navbar contains Apps, Stores, Themes and Platform. Docs is only the start page, reached through the rumahl.dev wordmark.</li>
          <li>Themes is a full area with overview, authoring, tokens and packaging pages.</li>
          <li>Platform uses collapsible submenus with pixel icons before group and link labels.</li>
          <li>Callouts, code, tables, steps, lists and diagrams use pixel frames while body text stays in RWDS typography.</li>
          <li>Agent documentation is separate: <code>/docs/agents/</code>, <code>/llms.txt</code> and <code>/llms-full.txt</code>.</li>
          <li>The wordmark is now a pixel lockup; the favicon is a blue pixel tile with a white r.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/apps/">Open Apps ${icon('arrow-right')}</a><a href="/docs/themes/">Open Themes ${icon('arrow-right')}</a><a href="/docs/agents/">Agent docs ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-24-stores" data-categories="stores docs">
      <div class="changelog-meta"><time datetime="2026-11-24">24 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Stores</span><span>Docs</span></div>
        <h2>Storefronts, publishing and trust</h2>
        <p>Store documentation now covers the public store, custom sources, the shared OS Store frontend, storefronts and the publisher preflight.</p>
        <ul>
          <li>Added API-only stores, API stores with a custom storefront and GitHub repositories.</li>
          <li>Added the complete store example and Store guidelines.</li>
          <li>Clarified that signed packages and GitHub developer verification are not independent security certifications.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/stores/">Stores overview ${icon('arrow-right')}</a><a href="/docs/store-guidelines/">Store guidelines ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-24-api" data-categories="apps platform docs">
      <div class="changelog-meta"><time datetime="2026-11-24">24 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Apps</span><span>Platform</span></div>
        <h2>Permissions, bridge and HTTP API</h2>
        <p>The app-facing contract is documented end to end, from the first permission to the final capability call.</p>
        <ul>
          <li>Added the permissions and capabilities model for app-to-app communication.</li>
          <li>Added the complete bridge SDK reference and HTTP API guide with request and response examples.</li>
          <li>Added versioning, troubleshooting and the 72-route API catalog.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/permissions/">Permissions ${icon('arrow-right')}</a><a href="/docs/bridge-reference/">Bridge SDK ${icon('arrow-right')}</a><a href="/docs/api/">API reference ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-24-themes" data-categories="themes apps docs">
      <div class="changelog-meta"><time datetime="2026-11-24">24 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Themes</span><span>Docs</span></div>
        <h2>Themes documentation and runtime status</h2>
        <p>Theme authoring moved into its own full area, and runtime support is stated without ambiguity.</p>
        <ul>
          <li>Added theme authoring, token and parameter reference and packaging pages.</li>
          <li>Documented the web, container and native runtime matrix.</li>
          <li>Added the web-app tutorial and the signed-package workflow.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/themes/">Themes ${icon('arrow-right')}</a><a href="/docs/runtime-kinds/">Runtime kinds ${icon('arrow-right')}</a></div>
      </div>
    </article>

    <article class="changelog-item" id="2026-11-24-launch" data-categories="site docs">
      <div class="changelog-meta"><time datetime="2026-11-24">24 Nov 2026</time></div>
      <div class="changelog-card">
        <div class="changelog-tags"><span>Site</span><span>Docs</span></div>
        <h2>The first complete developer site</h2>
        <p>The first version of rumahl.dev documented the platform, the package contract, hosting, identity, data and the API.</p>
        <ul>
          <li>Covered setup, architecture, packages, hosting, lifecycle and shell contracts.</li>
          <li>Published the API reference for the current checkout.</li>
          <li>Established the static, self-contained documentation build.</li>
        </ul>
        <div class="changelog-links"><a href="/docs/">Start page ${icon('arrow-right')}</a></div>
      </div>
    </article>
  </div>

  <p class="changelog-empty" data-changelog-empty hidden>No entries in this category.</p>
</section>`,
};
