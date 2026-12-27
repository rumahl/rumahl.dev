import {callout, table} from './ui.mjs';

export const osStore = {
  title: 'Store and installed apps — rumahl.dev',
  description: 'Use the rumahl OS Store and app management: discover, install, update and remove apps; app details, variables, environment, ports, shared services, resources and logs.',
  slug: 'os-store',
  active: 'os-store',
  canonical: '/docs/os-store/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/os/">rumahl OS</a><span>/</span><span>Store &amp; apps</span></div>
<p class="eyebrow">rumahl OS · Store</p>
<h1>Discover, install and manage apps.</h1>
<p class="doc-lead">The Store is a native rumahl OS app, and installed apps are managed under Settings → Apps. Together they cover installing signed packages, updating them, configuring app variables and ports and understanding what an app stores and runs.</p>
<div class="doc-meta"><span>14 min read</span><span>Updated 26 December 2026</span><span>Store · Settings → Apps · shared services</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="store">Inside the Store</h2>
<p>Open the Store from the launcher, the app grid or Settings → Store sources. It uses the shell titlebar for the Store name, global search and refresh; while fullscreen hides the titlebar, those actions move into a compact toolbar.</p>
${table(['Store area', 'What it does'], [
  ['<strong>Discover</strong>', 'Featured apps, popular apps, categories, collections, recently updated apps and Store themes from your enabled sources.'],
  ['<strong>All apps</strong>', 'Every catalog entry with category filters, an installable filter, sorting and the number of listings.'],
  ['<strong>Categories</strong>', 'Browse all categories across sources with app counts.'],
  ['<strong>Search</strong>', 'Search names, publishers and categories across enabled sources, tolerating small typos and partial words.'],
  ['<strong>Installed Apps</strong>', 'Apps installed on this device, active installs and updates under “In progress”, and the Install ZIP action for a local package.'],
  ['<strong>Installations</strong>', 'Running app actions with progress and step details, plus a filterable history of finished, failed and successful operations.'],
  ['<strong>Sources</strong>', 'Your enabled sources with status and app counts, and a link to Settings → Store sources.'],
])}
<p>App detail pages show screenshots, the app description, developer information, version, runtime type, licence, distribution and download source, signed-by information, declared permissions, lifecycle (always on or on demand), requirements, related apps and links to source code, package JSON and terms. Installing never opens a remote page in place of the Store; signed packages and their files are verified before install.</p>
${callout('note', 'Install progress lives under Installed Apps', 'App details do not show a separate installing panel. Opening an app or starting an install puts progress under <strong>Installed Apps → In progress</strong> and in <strong>Installations</strong>, where you can open the app details while it continues in the background.')}

<h2 id="install">Installing, updating and removing</h2>
<ul>
  <li><strong>Install:</strong> choose an app and press Install. Signed packages are checked (manifest signature and every payload file) before the platform stages the app, its runtime and its data.</li>
  <li><strong>Update:</strong> an installed app with a newer version shows Update. Updates keep app data and use the same operation journal and progress view.</li>
  <li><strong>Open / Manage:</strong> installed apps show Open when they have a window; background and server apps open their management page in Settings → Apps instead of a dead tile.</li>
  <li><strong>Uninstall:</strong> removes the app, its runtime and its private data. If other apps depend on a shared service provider, the confirmation lists them first; a provider in use cannot be removed underneath its consumers.</li>
  <li><strong>Install ZIP:</strong> install a local package from Installed Apps. The Store warns that custom apps are not checked by a marketplace, asks you to confirm, and rejects invalid, too-large or unsigned packages with a clear reason.</li>
  <li><strong>Disabled or unavailable:</strong> OS policies can disable app installs; a mode or missing source shows a clear explanation instead of a silent failure.</li>
</ul>
<p>App updates and OS updates are separate. Automatic app updates are configured in Settings → Updates, and a catalog/store certificate must be trusted before an update from that source can be installed.</p>

<h2 id="manage">App management: Info &amp; Control</h2>
<p>Select an app in Settings → Apps to open its management page. The page has three real top-level tabs that stay usable on narrow displays: <strong>Info &amp; Control</strong>, <strong>Settings</strong> and <strong>Logs</strong>.</p>
<p><strong>Info &amp; Control</strong> contains the app identity, what kind of app it is, its running state and the everyday controls:</p>
${table(['Section', 'Details'], [
  ['<strong>General</strong>', 'Version, installation ID, type, enable switch and — for compatible apps — the always-on switch. Types are shown in plain language: Native app, Server app, Background app, Linux Runtime app, System app and System service.'],
  ['<strong>Control</strong>', 'Start, stop and restart for server and background apps, plus the current runtime state and uptime.'],
  ['<strong>Start behaviour</strong>', 'Always active starts the app at system start and restarts it after crashes; switched off, the app starts only when you open it. The choice is stored per installation and overrides the manifest lifecycle.'],
  ['<strong>Resources</strong>', 'Live memory and CPU use for the app and the host resource cards (CPU, memory, temperature).'],
  ['<strong>Connections</strong>', 'External network origins this app may reach, with session or durable consent and a Revoke button.'],
  ['<strong>Sub-apps</strong>', 'Streamed Linux Runtime sub-applications appear as their own entries with their own desktop shortcut setting.'],
])}
<p>For apps without a window (for example a VPN or a database provider), the tile is hidden from desktop, launcher, dock and Files. It stays visible here and in Activity Manager as a background app or service, and is monitored and self-healed like other always-on services.</p>

<h2 id="variables">Variables, secrets and custom environment</h2>
<p>The <strong>Settings</strong> tab groups the per-install configuration of a server or container app. <strong>App variables</strong> come from the signed package manifest. Each declared setting has a title, description, type badge and, where declared, a container environment name and a signed default value:</p>
${table(['Control', 'Use'], [
  ['<strong>Text / Number</strong>', 'Free-form value with validation against the declared type.'],
  ['<strong>On/off</strong>', 'Switch control for boolean flags.'],
  ['<strong>Choice</strong>', 'Select from the allowed options declared by the app.'],
  ['<strong>Secret</strong>', 'Masked dots once configured; the value is write-only and never returned to the browser. Entering a new value replaces it; Clear removes it.'],
])}
<p>Variables marked with an environment name are passed into the app’s container and override package/image defaults. Changing a value that affects the container environment starts a running app automatically so the new value takes effect; values are saved per installation.</p>
<p>Below the manifest options, <strong>Environment variables</strong> let you add up to 64 custom name/value pairs for this installation. Custom variables override app variables and package defaults with the same name, are validated (letters, numbers and underscores, starting with a letter or underscore; no line breaks), and take effect after the app starts or restarts. A save that needs a restart restarts a running app for you, while a stopped app picks the values up on its next start.</p>
${callout('warning', 'Secrets are write-only', 'A configured secret is shown only as masked dots. rumahl OS encrypts stored secrets and never sends the clear value back to the browser; the container receives it through its environment at start.')}

<h2 id="ports">Network ports</h2>
<p>When a container app declares service ports, rumahl OS assigns a fixed host port on this device for each declared port and protocol. The app’s requested port is only a hint shown in the app settings; it is not bound automatically.</p>
<ul>
  <li><strong>Automatic ports:</strong> OS-assigned ports stay in the unprivileged range <code>20000–29999</code> and avoid every other app’s ports, the OS shell ports and app proxy ports. Each port supports TCP and UDP as declared, and an app can declare several ports.</li>
  <li><strong>Manual ports:</strong> in the app’s <strong>Settings → Network ports</strong> you can replace an automatic assignment with a manual port between 1 and 65535, including ports below 1024 when the OS permits it. Ports 80 and 443 are reserved for the OS and rejected. A manual choice is stored per installation; <strong>Use automatic</strong> returns to the OS-assigned port.</li>
  <li><strong>Apply immediately:</strong> saving ports restarts a running app so the forwarding changes at once. Invalid input is rejected before saving.</li>
  <li><strong>No declared ports:</strong> the section explains that the app declares none rather than showing an empty form.</li>
</ul>

<h2 id="shared">Shared services</h2>
<p>Some server apps need a database or cache. Instead of forcing every app to carry its own copy, rumahl OS supports <strong>shared service providers</strong> — signed standalone apps such as <code>service.postgresql</code> and <code>service.valkey</code>. A provider is an always-on app with no window, managed under Settings → Apps and Activity Manager like any other service.</p>
${table(['Step', 'What happens'], [
  ['<strong>Manifest declares a service kind</strong>', 'A container app declares its service with <code>serviceKind</code>, <code>sharing</code>, optional <code>sharingEnv</code>, <code>minVersion</code> and <code>fixedVersion</code>. <code>sharing: "unsupported"</code> always keeps a private copy.'],
  ['<strong>Provider is selected</strong>', 'If a compatible provider is installed and running (respecting minimum/fixed versions), the app prefers it over its own private service copy; otherwise the private service is prepared as before.'],
  ['<strong>Per-app isolation</strong>', 'The provider container joins each consumer’s private app network under the service alias the app expects (for example <code>database</code> or <code>cache</code>). Networks of different apps stay isolated from each other.'],
  ['<strong>Databases and caches</strong>', 'For shared PostgreSQL, MariaDB and MySQL providers, the runtime creates the database and user declared by the app idempotently. Valkey/Redis providers are used directly as cache without a private copy.'],
  ['<strong>Cleanup</strong>', 'Removing a consumer detaches the shared provider from that app’s network before the network is removed. A provider in use cannot be uninstalled until its consumers release it.'],
])}
<p>Store listings show what a container app installs (services, roles and project links), and standalone service packages can also be installed directly from the Store. Existing installations keep their chosen private or shared mode across updates. The Apps and Activity Manager views follow the same naming rule as the rest of the OS: service providers are shown by name rather than internal identifiers.</p>

<h2 id="resources">Resources, storage and logs</h2>
<h3>Memory</h3>
<p>The memory card shows current usage and the configured limit. The automatic budget is the device’s RAM minus a reserved part for rumahl OS (25 % of RAM, clamped between 512 MiB and 2 GiB), so a large app can use more than 16 GiB on a device with enough RAM without a manual change. A custom limit is adjustable by administrators; if the app reaches 75 % of a smaller custom limit, the limit grows automatically toward the app budget without restarting the app and without taking the OS reserve.</p>
<h3>Storage</h3>
<p>Each app’s private data budget starts from a baseline (16 GiB) and grows dynamically with the free space on the data volume, so large libraries are not blocked by a fixed wall. The card shows used and effective budget; in advanced mode, the App data browser lets you inspect the app’s folder read-only. Uninstalling the app can remove its data.</p>
<h3>Container image and network access</h3>
<p>The settings tab lists the container image, its recorded image environment, and every network origin the app has consent to reach. Origins are labelled as public internet or local network, with their expiry and a Revoke action; a revoked origin is no longer reachable through the broker.</p>
<h3>Logs</h3>
<p>The <strong>Logs</strong> tab has three segmented views: <strong>Live log</strong> (streaming container output), <strong>History log</strong> (older container output with paging) and <strong>Activity</strong> (app events, permission decisions and failures). Filters cover level, source, output channel (standard output or standard error), a search box and <strong>Hide routine</strong> for startup noise; errors and warnings always stay visible. Entries show a level colour edge, context and full cleaned message, can be expanded, and the view supports pause, resume and export. Terminal escape codes are stripped and common log formats (NestJS, JSON/Pino and generic level prefixes) are parsed into level, context and message.</p>

<h2 id="linux">Background apps and rumahl Linux Runtime</h2>
<ul>
  <li><strong>Background apps:</strong> container apps without a window (for example Tailscale) are managed only in Settings → Apps and Activity Manager, and appear in the background services list.</li>
  <li><strong>rumahl Linux Runtime (RLR):</strong> Store entries can offer Linux Runtime apps and view them in the alpha catalog with their source, licence, download source and provenance before installation is enabled. RLR itself is a system runtime, not an app tile.</li>
  <li><strong>Display Engine:</strong> streamed apps and RLR apps run their windows through the Display Engine, labelled as such in app details rather than with technical jargon.</li>
  <li><strong>Disabled apps:</strong> disabling an app hides it from Apps, the launcher and the dock without erasing its data; system apps and the OS core are managed separately and cannot be stopped like an ordinary container.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/os-activity/">Activity Manager &amp; Activitys</a> — running processes, services, resource history and the full log.</li>
  <li><a href="/docs/app-lifecycle/">App lifecycle and data</a> — the install journal, update contract and provider model.</li>
  <li><a href="/docs/app-packages/">App packages</a> — manifest fields, services, ports and permissions.</li>
  <li><a href="/docs/os-settings/">Settings</a> — Store sources, Updates and storage limits.</li>
</ul>
</div>`,
};
