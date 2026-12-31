import {callout, code, table, pixelScene} from './ui.mjs';

export const storefront = {
  title: 'Build a custom storefront — rumahl.dev',
  description: 'Build an external storefront website for a rumahl store source: read the public index, present signed packages honestly and send users to the common OS Store for installation.',
  slug: 'storefront',
  active: 'storefront',
  canonical: '/docs/storefront/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/store/">Build a store</a><span>/</span><span>Custom storefront</span></div>
<p class="eyebrow">Stores · storefront</p>
<h1>Build a custom storefront.</h1>
<p class="doc-lead">Build a public website where people can find your apps, read release details and copy your source URL. The official rumahl storefront is <code>store.rumahl.com</code>; this guide is for a custom source that keeps the same signed-package and OS Store rules.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 31 December 2026</span><span>External website · store.json</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<p>If you still need an index, define your source and publish a catalogue with the <a href="/docs/store/">store source guide</a>, or follow <a href="/docs/community-store/">Build your own store</a> for a GitHub repository with all of it in one place.</p>
<p><strong>Fast path:</strong> if you do not want to design a storefront from scratch, the public implementation at <a href="https://github.com/rumahl/store.rumahl.com">rumahl/store.rumahl.com</a> is a small Next.js storefront that reads a catalog URL at request time. Fork or self-host it, set <code>CATALOG_URL</code> to your raw <code>store.json</code> (or catalog API) and <code>STORE_SOURCE_URL</code> to your source, then replace the rumahl name, wordmark and demo content with your own store branding. Do not present the fork as the official rumahl store. Static hosting with your own <code>site/index.html</code> remains a lighter alternative.</p>
<div class="guide-art">${pixelScene('catalog', 576)}</div>
<h2 id="what">What a custom storefront is</h2>
<p>It is a normal website hosted by the store. It reads the same public <code>store.json</code> index that rumahl OS reads inside the Store app. It can have a landing page, categories, editorial collections, search and app detail pages. It is not the public <code>store.rumahl.com</code> frontend and must not present itself as one.</p>
<p>It is <strong>not</strong> a replacement for the OS Store and it is not embedded in the shell. When a user adds your source URL in rumahl OS, the common Store frontend presents your catalogue. Your website is a separate discovery surface.</p>
<p>A custom storefront can also be the start page of a normal browser. It still cannot replace the shell front page or inject itself into rumahl OS. There is no documented new-tab or shell-homepage plugin API.</p>
${table(['You can', 'You cannot'], [
  ['Design your own storefront website', 'Replace the Store UI inside rumahl OS'],
  ['Read and present the public index', 'Inject HTML, CSS or JavaScript into the OS Store'],
  ['Link users to the source URL', 'Trigger a signed install from a web page today'],
  ['Publish editorial content and collections', 'Bypass package signatures or permission prompts'],
  ['Use your own domain and visual identity', 'Impersonate rumahl or call your site the official Store'],
])}
${callout('important', 'No web-to-OS install API', 'There is currently no supported API for a website to install an app into rumahl OS. Do not build a “direct install” button or claim that one exists. The supported path is: add the source in Settings → Store sources, then install in the Store.')}

<h2 id="architecture">A simple architecture</h2>
${code('text', `store.example
├── index.html              your storefront
├── app.js                  fetches and renders the catalogue
├── catalog/store.json      the same index used by rumahl OS
├── packages/notes.package.json
└── media/notes-icon.png`, 'static storefront')}
<ol>
  <li>Publish <code>store.json</code> at the source URL you will give users.</li>
  <li>Publish a signed package document for every app.</li>
  <li>Build a static or server-rendered website that reads the index.</li>
  <li>Tell users to add the index URL in rumahl OS.</li>
  <li>Keep the website and the index in sync.</li>
</ol>
<p>If your website is on a different origin from the index, serve CORS headers that allow <code>GET</code>. If you cannot allow CORS, proxy the index through your own server and validate the response before rendering it.</p>
<p>The catalog also carries the current container services, maintained release lines, search tags, vendor distribution metadata, requirements and version history. Use <code>services[]</code> to show what an app installs, <code>service</code> to identify a standalone service package, <code>requires[]</code> for runtime/service dependencies, <code>distribution</code> for vendor provenance, <code>releaseLines[]</code> for the head of each maintained line and channel, <code>searchTags[]</code> for discovery, and <code>versionHistory[].publishedAt</code>, <code>versionHistory[].line</code>, <code>versionHistory[].channel</code> and <code>versionHistory[].security</code> for the per-release metadata. A service entry’s <code>shareable</code> flag describes capability only; whether an app uses a shared provider is chosen by the user in rumahl OS. There is no storefront install path that can make that choice for them. System and alpha entries are official-store concepts; do not present a community copy as system or certified.</p>
<p>Search can be exact or fuzzy. A storefront should match title and <code>searchTags[]</code> first, then categories, summary and description, and should tolerate missing spaces, partial words and small typos. The official storefront and the rumahl OS app directory implement the same ranking.</p>

<h2 id="index">Read the index</h2>
<p>The index is deliberately small and source-owned. Required fields fail the catalogue when missing; optional fields can be omitted. The optional <code>editorial</code> block lets the public storefront and the native RUI Store show the same hero, five featured apps and curated collections. A custom storefront may render it or derive its own layout.</p>
${code('ts', `type StoreIndex = {
  storeVersion: 1;
  name: string;
  description?: string;
  editorial?: {
    hero: {
      eyebrow?: string;
      title: string;
      summary: string;
      cta?: string;
      target?: string;
      image?: string;
    };
    featured?: string[];
    popular?: string[];
    recent?: string[];
    feature?: {
      eyebrow?: string;
      title: string;
      summary: string;
      cta?: string;
      target?: string;
      appIds?: string[];
    };
    collections?: Array<{
      id: string;
      title: string;
      summary: string;
      category: string;
      image?: string;
    }>;
  };
  apps: StoreApp[];
  themes?: StoreTheme[];
  // Optional web-storefront example listings. Ignored by the OS installer.
  showcase?: StoreApp[];
  showcaseEditorial?: unknown;
};

type StoreApp = {
  id: string;
  title: string;
  version: string;
  summary?: string;
  publisher?: string;
  packageUrl: string;
  sourceUrl?: string;
  category?: string;
  categories?: string[];
  rating?: number;
  downloads?: number;
  featured?: boolean;
  permissions?: string[];
  runtime?: "web" | "container" | "native" | "upstream" | "runtime";
  lifecycle?: "on-demand" | "always-on";
  developer?: string;
  maintainer?: string;
  license?: string;
  ai?: boolean;
  alpha?: boolean;
  system?: "app" | "service";
  fullAccess?: boolean;
  requires?: Array<{ appId?: string; capability?: string; role?: "runtime" | "service" | "component"; minVersion?: string }>;
  distribution?: {
    type: "bundled" | "upstream" | "external";
    redistribution?: boolean;
    source?: string;
    package?: string;
    terms?: string;
    key?: string;
    keyFingerprint?: string;
    executable?: string;
  };
  infoBox?: string | { title?: string; body: string; tone?: "info" | "warning" };
  services?: Array<{
    id: string;
    image: string;
    kind?: string;
    shareable?: boolean;
    sharingEnv?: {
      host?: string;
      port?: string;
      database?: string;
      user?: string;
      password?: string;
    };
    dependsOn?: string[];
  }>;
  service?: { kind: string; isolation: "database" | "keyspace" };
  versionHistory?: Array<{
    version: string;
    publishedAt?: string;
    packageUrl?: string;
    signed?: boolean;
  }>;
  iconUrl?: string;
  screenshots?: string[];
};

type StoreTheme = {
  id: string;
  title: string;
  version: string;
  summary?: string;
  author?: string;
  packageUrl: string;
  categories?: string[];
  modes: string[];
  iconUrl?: string;
  screenshots?: string[];
};`, 'storefront/index.ts')}
${code('js', `const INDEX_URL = "/catalog/store.json";

export async function loadStore() {
  const response = await fetch(INDEX_URL, {headers: {accept: "application/json"}});
  if (!response.ok) throw new Error(\`Store index returned \${response.status}\`);
  const value = await response.json();
  if (value?.storeVersion !== 1 || !Array.isArray(value.apps)) {
    throw new Error("Unsupported store index");
  }
  return value;
}`, 'storefront/store.js')}
${callout('warning', 'Treat the index as untrusted data', 'Never insert catalogue strings with innerHTML. Use textContent or a templating layer that escapes by default. The index is data, not markup.')}

<h2 id="render">Render a catalogue</h2>
<p>A useful storefront answers four questions quickly: what is this app, who publishes it, what does it need, and how do I get it in rumahl OS.</p>
${code('js', `import {loadStore} from "./store.js";

const grid = document.querySelector("[data-apps]");

function card(app) {
  const article = document.createElement("article");
  article.className = "app-card";

  const title = document.createElement("h2");
  title.textContent = app.title;

  const summary = document.createElement("p");
  summary.textContent = app.summary ?? "No summary provided.";

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = [app.publisher, app.category, app.version]
    .filter(Boolean)
    .join(" · ");

  const permissions = document.createElement("p");
  permissions.className = "permissions";
  permissions.textContent = app.permissions?.length
    ? \`Requests: \${app.permissions.join(", ")}\`
    : "No permissions listed by the source.";

  const link = document.createElement("a");
  link.href = \`/app/?id=\${encodeURIComponent(app.id)}\`;
  link.textContent = "View app";

  article.append(title, summary, meta, permissions, link);
  return article;
}

const store = await loadStore();
grid.replaceChildren(...store.apps.map(card));`, 'storefront/render.js')}
<p>Use the signed manifest as the authority for permissions and version. If the index omits an app or cannot be fetched, show the failure instead of silently using stale data.</p>

<h2 id="install">Send users to rumahl OS</h2>
<p>There is no install API and no documented custom URL scheme for adding a source. The reliable flow is explicit and copyable:</p>
<ol>
  <li>Show the source URL and a <strong>Copy source URL</strong> button.</li>
  <li>Tell the user to open <strong>Settings → Store sources</strong> in rumahl OS.</li>
  <li>Add the URL and confirm the certificate if prompted.</li>
  <li>Open the Store, choose the source and install the signed package.</li>
</ol>
${code('html', `<section class="source-url" aria-labelledby="source-heading">
  <h2 id="source-heading">Add this store to rumahl OS</h2>
  <p>Open Settings → Store sources, then add this URL.</p>
  <div class="source-row">
    <code id="store-url">https://store.example/catalog/store.json</code>
    <button type="button" data-copy-source>Copy source URL</button>
  </div>
  <p class="hint">Installation happens in the Store. This website cannot install apps directly.</p>
</section>`, 'storefront/source.html')}
${callout('note', 'The external website is not the installer', 'The package document is transport for the signed package. Opening it in a browser does not install anything, and it must not be presented as a download-and-run installer.')}

<h2 id="detail">App detail pages</h2>
<ul>
  <li>Use the app ID in the URL, for example <code>/app/?id=com.example.notes</code>, and resolve it from the live index.</li>
  <li>Show publisher, version, categories and the source-declared permissions.</li>
  <li>Link back to the source URL instructions, not to a raw package file.</li>
  <li>Do not invent ratings, download counts or a “verified” badge.</li>
  <li>If an app is removed from the index, return a clear not-found state.</li>
</ul>
${code('js', `const params = new URLSearchParams(location.search);
const id = params.get("id");
const store = await loadStore();
const app = store.apps.find((entry) => entry.id === id);

if (!app) {
  document.querySelector("[data-app]").textContent =
    "This app is not in the current catalogue.";
} else {
  renderApp(app);
}`, 'storefront/detail.js')}

<h2 id="guidelines">Follow the store guidelines</h2>
<p>A custom storefront must follow the same rules as the source it presents. The most important ones are:</p>
<ul>
  <li>State your store identity and do not impersonate rumahl.</li>
  <li>Never offer an unsigned or direct install path.</li>
  <li>Keep metadata truthful and consistent with the signed manifest.</li>
  <li>Meet WCAG 2.2 AA, respect reduced motion and support narrow screens.</li>
  <li>Publish a privacy notice, support contact and security contact.</li>
</ul>
<p>Read the complete <a href="/docs/store-guidelines/">Store guidelines</a> before launch.</p>

<h2 id="quality">Quality checklist</h2>
<ul>
  <li>The page works with JavaScript disabled at least for the source instructions.</li>
  <li>Catalogue text is inserted as text, never as raw HTML.</li>
  <li>Every app card links to a detail page or a stable anchor.</li>
  <li>The source URL can be copied with a keyboard.</li>
  <li>Focus is visible and headings follow a logical order.</li>
  <li>Images have alt text and width/height attributes.</li>
  <li>The layout works at 390 px and at 200% zoom.</li>
  <li>Failed index requests show an error and a retry path.</li>
  <li>The custom storefront and the OS Store show the same app IDs and versions.</li>
  <li>No claim of independent security review or certification appears anywhere.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/store-guidelines/">Store guidelines</a> — the complete policy.</li>
  <li><a href="/docs/community-store/">Build your own store</a> — community/private store from one GitHub repository, with optional storefront.</li>
  <li><a href="/docs/store/">Store contract</a> — index, source types and certificate trust.</li>
  <li><a href="/docs/publish/">Publish an app</a> — signed package and catalogue entry.</li>
  <li><a href="/docs/certification/">Certification and trust</a> — what a signature and developer verification prove.</li>
</ul>
</div>`,
};
