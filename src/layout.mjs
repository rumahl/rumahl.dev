import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {icon, pixelIcon} from './ui.mjs';

const assetVersion = (() => {
  const hash = createHash('sha256');
  for (const file of ['../assets/rwds-tokens.css', '../assets/rwds.css', '../assets/site.css', '../assets/site.js']) {
    hash.update(readFileSync(new URL(file, import.meta.url)));
  }
  return hash.digest('hex').slice(0, 12);
})();

export const docsSections = {
  apps: {
    label: 'Apps',
    href: '/docs/apps/',
    slugs: [
      'apps', 'quickstart', 'build-an-app', 'custom-apps', 'app-packages', 'app-hosting', 'app-lifecycle',
      'runtime-kinds', 'streams', 'shell-surfaces', 'shell-events', 'publisher-signing',
      'integrations', 'permissions', 'guides', 'notifications', 'settings-secrets',
      'network-requests', 'app-to-app', 'personal-files', 'weather-warnings',
      'app-diagnostics', 'reference', 'api', 'api-guide', 'bridge-reference', 'sdks',
      'versioning',
    ],
  },
  stores: {
    label: 'Stores',
    href: '/docs/stores/',
    slugs: ['stores', 'store', 'community-store', 'storefront', 'store-guidelines', 'store-example', 'publish', 'review', 'certification'],
  },
  themes: {
    label: 'Themes',
    href: '/docs/themes/',
    slugs: ['themes', 'theme-authoring', 'theme-tokens', 'theme-packages'],
  },
  platform: {
    label: 'Platform',
    href: '/docs/platform/',
    slugs: ['platform', 'architecture', 'device-setup', 'identity', 'secrets', 'storage-updates', 'shell-ui', 'testing', 'troubleshooting'],
  },
  os: {
    label: 'rumahl OS',
    href: '/docs/os/',
    slugs: [
      'os', 'os-desktop', 'os-files', 'os-editor', 'os-terminal', 'os-store',
      'os-activity', 'os-settings', 'os-recovery',
    ],
  },
};
function sectionFor(active) {
  for (const [key, section] of Object.entries(docsSections)) {
    if (section.slugs.includes(active)) return key;
  }
  return null;
}

export const navGroups = [
  {
    label: 'rumahl OS',
    links: [
      {href: '/docs/os/', label: 'rumahl OS overview', slug: 'os'},
      {href: '/docs/os-desktop/', label: 'Desktop, launcher & windows', slug: 'os-desktop'},
      {href: '/docs/os-files/', label: 'Files & file picker', slug: 'os-files'},
      {href: '/docs/os-editor/', label: 'Text Editor', slug: 'os-editor'},
      {href: '/docs/os-terminal/', label: 'Terminal', slug: 'os-terminal'},
      {href: '/docs/os-store/', label: 'Store & installed apps', slug: 'os-store'},
      {href: '/docs/os-activity/', label: 'Activity Manager & Activitys', slug: 'os-activity'},
      {href: '/docs/os-settings/', label: 'Settings reference', slug: 'os-settings'},
      {href: '/docs/os-recovery/', label: 'Recovery environment', slug: 'os-recovery'},
    ],
  },
  {
    label: 'Apps',
    links: [
      {href: '/docs/apps/', label: 'Apps overview', slug: 'apps'},
      {href: '/docs/quickstart/', label: 'Quickstart', slug: 'quickstart'},
      {href: '/docs/build-an-app/', label: 'Build your first app', slug: 'build-an-app'},
      {href: '/docs/custom-apps/', label: 'Custom apps & local ZIPs', slug: 'custom-apps'},
      {href: '/docs/app-packages/', label: 'App packages', slug: 'app-packages'},
      {href: '/docs/app-hosting/', label: 'Hosting & bridge', slug: 'app-hosting'},
      {href: '/docs/app-lifecycle/', label: 'Lifecycle & data', slug: 'app-lifecycle'},
      {href: '/docs/runtime-kinds/', label: 'Runtime kinds', slug: 'runtime-kinds'},
      {href: '/docs/streams/', label: 'Streams & RLR', slug: 'streams'},
      {href: '/docs/shell-surfaces/', label: 'Shell surfaces', slug: 'shell-surfaces'},
      {href: '/docs/publisher-signing/', label: 'Publisher signing', slug: 'publisher-signing'},
      {href: '/docs/integrations/', label: 'Connect a service', slug: 'integrations'},
    ],
  },
  {
    label: 'Guides',
    links: [
      {href: '/docs/guides/', label: 'How-to guides', slug: 'guides'},
      {href: '/docs/notifications/', label: 'Send notifications', slug: 'notifications'},
      {href: '/docs/settings-secrets/', label: 'Save settings & secrets', slug: 'settings-secrets'},
      {href: '/docs/network-requests/', label: 'Call a service over HTTP', slug: 'network-requests'},
      {href: '/docs/app-to-app/', label: 'Share data between apps', slug: 'app-to-app'},
      {href: '/docs/personal-files/', label: 'Access personal files', slug: 'personal-files'},
      {href: '/docs/weather-warnings/', label: 'Publish weather warnings', slug: 'weather-warnings'},
      {href: '/docs/app-diagnostics/', label: 'Diagnostics & permission prompts', slug: 'app-diagnostics'},
    ],
  },
  {
    label: 'Reference',
    links: [
      {href: '/docs/reference/', label: 'Reference hub', slug: 'reference'},
      {href: '/docs/permissions/', label: 'Permissions & capabilities', slug: 'permissions'},
      {href: '/docs/api/', label: 'API reference', slug: 'api'},
      {href: '/docs/api-guide/', label: 'HTTP API guide', slug: 'api-guide'},
      {href: '/docs/bridge-reference/', label: 'Bridge SDK', slug: 'bridge-reference'},
      {href: '/docs/shell-events/', label: 'Shell events', slug: 'shell-events'},
      {href: '/docs/sdks/', label: 'SDKs & npm', slug: 'sdks'},
      {href: '/docs/versioning/', label: 'Versions & compatibility', slug: 'versioning'},
    ],
  },
  {
    label: 'Stores',
    links: [
      {href: '/docs/stores/', label: 'Stores overview', slug: 'stores'},
      {href: '/docs/store/', label: 'Store contract', slug: 'store'},
      {href: '/docs/community-store/', label: 'Build your own store', slug: 'community-store'},
      {href: '/docs/storefront/', label: 'Custom storefront', slug: 'storefront'},
      {href: '/docs/store-guidelines/', label: 'Store guidelines', slug: 'store-guidelines'},
      {href: '/docs/store-example/', label: 'Complete store example', slug: 'store-example'},
      {href: '/docs/publish/', label: 'Publish an app', slug: 'publish'},
      {href: '/docs/review/', label: 'Review & release', slug: 'review'},
      {href: '/docs/certification/', label: 'Certification & trust', slug: 'certification'},
    ],
  },
  {
    label: 'Themes',
    links: [
      {href: '/docs/themes/', label: 'Themes overview', slug: 'themes'},
      {href: '/docs/themes/authoring/', label: 'Create a theme', slug: 'theme-authoring'},
      {href: '/docs/themes/tokens/', label: 'Tokens & parameters', slug: 'theme-tokens'},
      {href: '/docs/themes/packages/', label: 'Package & install', slug: 'theme-packages'},
    ],
  },
  {
    label: 'Platform',
    links: [
      {href: '/docs/platform/', label: 'Platform overview', slug: 'platform'},
      {href: '/docs/status/', label: 'Project status', slug: 'status'},
      {href: '/docs/architecture/', label: 'Architecture', slug: 'architecture'},
      {href: '/docs/device-setup/', label: 'Device setup & network', slug: 'device-setup'},
      {href: '/docs/identity/', label: 'Identity & OIDC', slug: 'identity'},
      {href: '/docs/secrets/', label: 'Secrets & storage', slug: 'secrets'},
      {href: '/docs/storage-updates/', label: 'Storage & updates', slug: 'storage-updates'},
      {href: '/docs/shell-ui/', label: 'Shell & UI', slug: 'shell-ui'},
      {href: '/docs/testing/', label: 'Testing & release', slug: 'testing'},
      {href: '/docs/troubleshooting/', label: 'Troubleshooting', slug: 'troubleshooting'},
    ],
  },
];

const areaGroups = {
  os: [
    {
      label: 'Get started',
      icon: 'settings',
      links: [
        {href: '/docs/os/', label: 'rumahl OS overview', slug: 'os', icon: 'book'},
        {href: '/docs/os-desktop/', label: 'Desktop, launcher & windows', slug: 'os-desktop', icon: 'layer'},
      ],
    },
    {
      label: 'Workspace',
      icon: 'file',
      links: [
        {href: '/docs/os-files/', label: 'Files & file picker', slug: 'os-files', icon: 'copy'},
        {href: '/docs/os-editor/', label: 'Text Editor', slug: 'os-editor', icon: 'pencil'},
        {href: '/docs/os-terminal/', label: 'Terminal', slug: 'os-terminal', icon: 'terminal'},
      ],
    },
    {
      label: 'Apps & system',
      icon: 'apps',
      links: [
        {href: '/docs/os-store/', label: 'Store & installed apps', slug: 'os-store', icon: 'package'},
        {href: '/docs/os-activity/', label: 'Activity Manager & Activitys', slug: 'os-activity', icon: 'search'},
        {href: '/docs/os-settings/', label: 'Settings reference', slug: 'os-settings', icon: 'code'},
      ],
    },
    {
      label: 'Recovery',
      icon: 'shield',
      links: [
        {href: '/docs/os-recovery/', label: 'Recovery environment', slug: 'os-recovery', icon: 'shield'},
      ],
    },
  ],
  apps: [
    {
      label: 'Get started',
      icon: 'apps',
      links: [
        {href: '/docs/apps/', label: 'Apps overview', slug: 'apps'},
        {href: '/docs/quickstart/', label: 'Quickstart', slug: 'quickstart'},
        {href: '/docs/build-an-app/', label: 'Build your first app', slug: 'build-an-app'},
        {href: '/docs/custom-apps/', label: 'Custom apps & local ZIPs', slug: 'custom-apps'},
      ],
    },
    {
      label: 'How-to guides',
      icon: 'terminal',
      links: [
        {href: '/docs/guides/', label: 'All guides', slug: 'guides'},
        {href: '/docs/notifications/', label: 'Send notifications', slug: 'notifications'},
        {href: '/docs/settings-secrets/', label: 'Save settings & secrets', slug: 'settings-secrets'},
        {href: '/docs/network-requests/', label: 'Call a service over HTTP', slug: 'network-requests'},
        {href: '/docs/app-to-app/', label: 'Share data between apps', slug: 'app-to-app'},
        {href: '/docs/personal-files/', label: 'Access personal files', slug: 'personal-files'},
        {href: '/docs/weather-warnings/', label: 'Publish weather warnings', slug: 'weather-warnings'},
        {href: '/docs/app-diagnostics/', label: 'Diagnostics & permission prompts', slug: 'app-diagnostics'},
      ],
    },
    {
      label: 'Build & host',
      icon: 'package',
      links: [
        {href: '/docs/app-packages/', label: 'App packages', slug: 'app-packages'},
        {href: '/docs/app-hosting/', label: 'Hosting & bridge', slug: 'app-hosting'},
        {href: '/docs/app-lifecycle/', label: 'Lifecycle & data', slug: 'app-lifecycle'},
        {href: '/docs/runtime-kinds/', label: 'Runtime kinds', slug: 'runtime-kinds'},
        {href: '/docs/streams/', label: 'Streams & RLR', slug: 'streams'},
        {href: '/docs/shell-surfaces/', label: 'Shell surfaces', slug: 'shell-surfaces'},
        {href: '/docs/publisher-signing/', label: 'Publisher signing', slug: 'publisher-signing'},
      ],
    },
    {
      label: 'Connect & secure',
      icon: 'shield',
      links: [
        {href: '/docs/integrations/', label: 'Connect a service', slug: 'integrations'},
        {href: '/docs/permissions/', label: 'Permissions & capabilities', slug: 'permissions'},
      ],
    },
    {
      label: 'Reference',
      icon: 'book',
      links: [
        {href: '/docs/reference/', label: 'Reference hub', slug: 'reference'},
        {href: '/docs/api/', label: 'API reference', slug: 'api'},
        {href: '/docs/api-guide/', label: 'HTTP API guide', slug: 'api-guide'},
        {href: '/docs/bridge-reference/', label: 'Bridge SDK', slug: 'bridge-reference'},
        {href: '/docs/shell-events/', label: 'Shell events', slug: 'shell-events'},
        {href: '/docs/sdks/', label: 'SDKs & npm', slug: 'sdks'},
        {href: '/docs/versioning/', label: 'Versions & compatibility', slug: 'versioning'},
      ],
    },
  ],
  stores: [
    {
      label: 'Sources',
      icon: 'store',
      links: [
        {href: '/docs/stores/', label: 'Stores overview', slug: 'stores'},
        {href: '/docs/store/', label: 'Store contract', slug: 'store'},
        {href: '/docs/community-store/', label: 'Build your own store', slug: 'community-store'},
        {href: '/docs/storefront/', label: 'Custom storefront', slug: 'storefront'},
        {href: '/docs/store-example/', label: 'Complete store example', slug: 'store-example'},
      ],
    },
    {
      label: 'Publish & trust',
      icon: 'package',
      links: [
        {href: '/docs/publish/', label: 'Publish an app', slug: 'publish'},
        {href: '/docs/review/', label: 'Review & release', slug: 'review'},
        {href: '/docs/certification/', label: 'Certification & trust', slug: 'certification'},
        {href: '/docs/store-guidelines/', label: 'Store guidelines', slug: 'store-guidelines'},
      ],
    },
  ],
  themes: [
    {
      label: 'Start',
      icon: 'theme',
      links: [
        {href: '/docs/themes/', label: 'Themes overview', slug: 'themes'},
        {href: '/docs/themes/authoring/', label: 'Create a theme', slug: 'theme-authoring'},
      ],
    },
    {
      label: 'Reference',
      icon: 'reference',
      links: [
        {href: '/docs/themes/tokens/', label: 'Tokens & parameters', slug: 'theme-tokens'},
        {href: '/docs/themes/packages/', label: 'Package & install', slug: 'theme-packages'},
      ],
    },
  ],
  platform: [
    {
      label: 'Architecture',
      icon: 'platform',
      links: [
        {href: '/docs/platform/', label: 'Platform overview', slug: 'platform', icon: 'book'},
        {href: '/docs/status/', label: 'Project status', slug: 'status', icon: 'info'},
        {href: '/docs/architecture/', label: 'Architecture', slug: 'architecture', icon: 'layer'},
        {href: '/docs/device-setup/', label: 'Device setup & network', slug: 'device-setup', icon: 'desktop'},
        {href: '/docs/shell-ui/', label: 'Shell & UI', slug: 'shell-ui', icon: 'code'},
      ],
    },
    {
      label: 'Security & data',
      icon: 'shield',
      links: [
        {href: '/docs/identity/', label: 'Identity & OIDC', slug: 'identity', icon: 'shield'},
        {href: '/docs/secrets/', label: 'Secrets & storage', slug: 'secrets', icon: 'shield'},
        {href: '/docs/storage-updates/', label: 'Storage & updates', slug: 'storage-updates', icon: 'package'},
      ],
    },
    {
      label: 'Operations',
      icon: 'terminal',
      links: [
        {href: '/docs/testing/', label: 'Testing & release', slug: 'testing', icon: 'check'},
        {href: '/docs/troubleshooting/', label: 'Troubleshooting', slug: 'troubleshooting', icon: 'info'},
      ],
    },
  ],
};

const utilityGroup = {
  label: 'Start here',
  links: [
    {href: '/docs/agents/', label: 'Agent docs', slug: 'agents'},
    {href: '/changelog/', label: 'Changelog', slug: 'changelog'},
    {href: '/docs/contributing/', label: 'Contributing', slug: 'contributing'},
  ],
};

function sidebar(active) {
  const current = sectionFor(active);
  const groups = current ? areaGroups[current] : [utilityGroup];
  const areaLabel = current ? docsSections[current].label : 'Start here';
  const areaIcon = current ? {os: 'browser', apps: 'apps', stores: 'store', themes: 'theme', platform: 'platform'}[current] : 'reference';
  return `<aside class="sidebar" id="sidebar" data-sheet aria-label="Documentation navigation">
    <div class="sheet-grab" data-sheet-grab aria-hidden="true"></div>
    <div class="sidebar-inner">
      <div class="sidebar-title">${pixelIcon(areaIcon, 22)}<span>${areaLabel}</span></div>
      <label class="sidebar-filter">${icon('search')}<input type="search" data-nav-filter placeholder="Filter docs" aria-label="Filter documentation" autocomplete="off" /></label>
      <nav class="sidebar-shortcuts" aria-label="Quick links">
        <a href="/docs/guides/"${['guides', 'notifications', 'settings-secrets', 'network-requests', 'app-to-app', 'personal-files', 'weather-warnings', 'app-diagnostics'].includes(active) ? ' aria-current="page"' : ''}>${icon('terminal')} How-to guides</a>
        <a href="/docs/reference/"${active === 'reference' ? ' aria-current="page"' : ''}>${icon('book')} Reference</a>
      </nav>
      <nav class="sidebar-areas" aria-label="Documentation areas">
        ${Object.entries(docsSections).map(([key, section]) => `<a href="${section.href}"${sectionFor(active) === key ? ' aria-current="page"' : ''}>${section.label}</a>`).join('')}
        <a href="/changelog/"${active === 'changelog' ? ' aria-current="page"' : ''}>Changelog</a>
      </nav>
      <nav class="docs-nav" aria-label="Documentation sections">
      ${groups
        .map(
          (group) => {
            const open = Boolean(current) ? group.links.some((link) => link.slug === active) : true;
            return `<details class="nav-group"${open ? ' open' : ''}>
            <summary class="nav-label">${group.icon ? pixelIcon(group.icon, 18) : ''}<span>${group.label}</span>${icon('chevron')}</summary>
            <ul>${group.links
              .map(
                (link) => `<li><a href="${link.href}"${link.slug === active ? ' class="active" aria-current="page"' : ''}>${link.icon ? `<span class="nav-link-icon">${icon(link.icon, 14)}</span>` : ''}${link.label}</a></li>`
              )
              .join('')}</ul>
          </details>`;
          }
        )
        .join('')}
      </nav>
      <div class="sidebar-foot">
        <p>rumahl OS is in development.</p>
        <a href="https://github.com/rumahl/rumahl" target="_blank" rel="noreferrer">Source on GitHub ${icon('external')}</a>
      </div>
    </div>
  </aside>`;
}

function toc(content) {
  const headings = [...content.matchAll(/<h([23]) id="([^"]+)"[^>]*>(.*?)<\/h\1>/g)].map((m) => ({
    level: Number(m[1]),
    id: m[2],
    text: m[3].replace(/<[^>]+>/g, ''),
  }));
  if (!headings.length) return '';
  return `<aside class="toc" aria-label="On this page">
    <p class="toc-label">On this page</p>
    <nav>${headings.map((h) => `<a href="#${h.id}" data-toc-link="${h.id}" class="toc-level-${h.level}">${h.text}</a>`).join('')}</nav>
    <div class="toc-foot"><a href="https://github.com/rumahl/rumahl" target="_blank" rel="noreferrer">${icon('pencil')} Edit this page</a><button type="button" data-copy-link>${icon('link')} <span>Copy link</span></button></div>
  </aside>`;
}


function pageNav(active) {
  const group = navGroups.find((entry) => entry.links.some((link) => link.slug === active))
    ?? (utilityGroup.links.some((link) => link.slug === active) ? utilityGroup : null);
  if (!group) return '';
  const links = group.links;
  const index = links.findIndex((link) => link.slug === active);
  if (index < 0) return '';
  const previous = index > 0 ? links[index - 1] : null;
  const next = index < links.length - 1 ? links[index + 1] : null;
  if (!previous && !next) return '';
  const prevLink = previous ? `<a class="doc-page-link previous" href="${previous.href}"><span>Previous</span><strong>${icon('arrow-right')} ${previous.label}</strong></a>` : '<span></span>';
  const nextLink = next ? `<a class="doc-page-link next" href="${next.href}"><span>Next</span><strong>${next.label} ${icon('arrow-right')}</strong></a>` : '';
  return `<nav class="doc-pagination" aria-label="Documentation pages">${prevLink}${nextLink}</nav>`;
}

function feedback() {
  return `<div class="doc-feedback">
    <p>Was this page helpful?</p>
    <div class="doc-feedback-actions">
      <button type="button" data-feedback="yes" aria-pressed="false">Yes</button>
      <button type="button" data-feedback="no" aria-pressed="false">No</button>
    </div>
    <span class="doc-feedback-note" data-feedback-note hidden>Thanks for the feedback.</span>
  </div>`;
}

function homeMenu(title = 'Explore rumahl.dev') {
  const links = [
    ['Documentation', '/docs/'],
    ['How-to guides', '/docs/guides/'],
    ['Reference', '/docs/reference/'],
    ...Object.entries(docsSections).map(([, section]) => [section.label, section.href]),
    ['Changelog', '/changelog/'],
    ['Public store', 'https://store.rumahl.com'],
  ];
  return `<aside class="sidebar home-sidebar" id="sidebar" data-sheet aria-label="Site navigation">
    <div class="sheet-grab" data-sheet-grab aria-hidden="true"></div>
    <div class="sidebar-inner">
      <div class="sidebar-title">${pixelIcon('reference', 22)}<span>${title}</span></div>
      <nav class="docs-nav" aria-label="Documentation sections">
        <div class="nav-group">
          <p class="nav-label">Docs and project</p>
          <ul>${links.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>
        </div>
      </nav>
      <div class="sidebar-foot">
        <p>rumahl OS guide, developer docs and API reference.</p>
        <a href="/docs/status/">Project status ${icon('arrow-right')}</a>
      </div>
    </div>
  </aside>`;
}

function dockMenu() {
  return `<button class="site-menu site-menu--dock" type="button" data-menu-toggle aria-label="Open menu" aria-expanded="false"><span class="site-menu-open">${icon('menu')}<span class="site-menu-label">Menu</span></span><span class="site-menu-close">${icon('x')}<span class="site-menu-label">Close</span></span></button>`;
}

function header(active = '') {
  return `<header class="site-header">
    <div class="site-header-inner">
      <a class="site-brand" href="/" aria-label="rumahl.dev home">
        <span class="brand-name">rumahl<span class="brand-dot">.dev</span></span>
      </a>
      <nav class="site-nav" aria-label="Main">
        <a href="/docs/"${active === 'overview' ? ' aria-current="page"' : ''}>Docs</a>
        ${Object.entries(docsSections).map(([key, section]) => `<a href="${section.href}"${sectionFor(active) === key ? ' aria-current="page"' : ''}>${section.label}</a>`).join('')}
        <a href="/changelog/"${active === 'changelog' ? ' aria-current="page"' : ''}>Changelog</a>
      </nav>
      <div class="site-actions">
        <button class="site-search" type="button" data-search-open>${icon('search')}<span>Search docs</span><kbd data-search-kbd>⌘K</kbd></button>
        <a class="site-icon site-github" href="https://github.com/rumahl/rumahl" target="_blank" rel="noreferrer" aria-label="GitHub repository">${icon('github')}</a>
        <button class="site-icon" type="button" data-theme-toggle aria-label="Switch color theme">${icon('sun')}${icon('moon')}</button>
      </div>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <span class="footer-wordmark" role="img" aria-label="rumahl">rumahl</span>
        <p>An independent open-source platform for local apps and home services. Built in public.</p>
      </div>
      <div class="footer-cols">
        <div><p>rumahl OS</p><a href="/docs/os/">OS overview</a><a href="/docs/os-desktop/">Desktop &amp; windows</a><a href="/docs/os-files/">Files</a><a href="/docs/os-store/">Store &amp; apps</a><a href="/docs/os-settings/">Settings</a><a href="/docs/os-recovery/">Recovery</a></div>
        <div><p>Apps</p><a href="/docs/apps/">Apps overview</a><a href="/docs/quickstart/">Quickstart</a><a href="/docs/guides/">How-to guides</a><a href="/docs/reference/">Reference</a><a href="/docs/build-an-app/">Build an app</a><a href="/docs/custom-apps/">Custom apps</a><a href="/docs/app-packages/">Packages</a><a href="/docs/permissions/">Permissions</a><a href="/docs/apps/#dos-and-donts">Dos &amp; don’ts</a></div>
        <div><p>Stores</p><a href="https://store.rumahl.com">Public store</a><a href="/docs/stores/">Stores overview</a><a href="/docs/store/">Store contract</a><a href="/docs/community-store/">Build your own store</a><a href="/docs/storefront/">Custom storefront</a><a href="/docs/publish/">Publish an app</a><a href="/docs/stores/#dos-and-donts">Dos &amp; don’ts</a></div>
        <div><p>Themes</p><a href="/docs/themes/">Themes overview</a><a href="/docs/themes/authoring/">Create a theme</a><a href="/docs/themes/tokens/">Tokens</a><a href="/docs/themes/packages/">Packages</a><a href="/docs/themes/#dos-and-donts">Dos &amp; don’ts</a></div>
        <div><p>Platform</p><a href="/docs/platform/">Platform overview</a><a href="/docs/architecture/">Architecture</a><a href="/docs/identity/">Identity</a><a href="/docs/shell-ui/">Shell &amp; UI</a><a href="/docs/platform/#dos-and-donts">Dos &amp; don’ts</a></div>
        <div><p>Project</p><a href="https://rumahl.com">rumahl.com</a><a href="https://rumahl.com/design">Design systems</a><a href="https://community.rumahl.com" target="_blank" rel="noreferrer">Community ${icon('external')}</a><a href="/changelog/">Changelog</a><a href="https://rumahl.com/security">Security</a></div>
      </div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} rumahl</span><span>rumahl.dev</span></div>
  </footer>`;
}

function search() {
  return `<div class="search-overlay" data-search-overlay hidden>
    <div class="search-dialog" role="dialog" aria-modal="true" aria-label="Search documentation">
      <div class="search-head">${icon('search')}<input type="search" data-search-input placeholder="Search guides, APIs and contracts…" autocomplete="off" /><kbd>Esc</kbd></div>
      <div class="search-results" data-search-results><p class="search-hint">Start typing to search the documentation.</p></div>
      <div class="search-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> open</span><span>rumahl.dev docs</span></div>
    </div>
  </div>`;
}

function changelogSidebar() {
  const filters = [
    ['all', 'All entries'],
    ['site', 'Site'],
    ['docs', 'Docs'],
    ['os', 'OS'],
    ['apps', 'Apps'],
    ['stores', 'Stores'],
    ['themes', 'Themes'],
    ['platform', 'Platform'],
  ];
  return `<aside class="sidebar changelog-sidebar" id="sidebar" data-sheet aria-label="Changelog navigation">
    <div class="sheet-grab" data-sheet-grab aria-hidden="true"></div>
    <div class="sidebar-inner">
      <div class="sidebar-title">${pixelIcon('sparkle', 22)}<span>Changelog</span></div>
      <p class="sidebar-group-label">Filter</p>
      <div class="changelog-nav" role="group" aria-label="Filter changelog entries">
        ${filters.map(([id, label]) => `<button type="button" data-changelog-filter="${id}"${id === 'all' ? ' data-active="true"' : ''}>${label}</button>`).join('')}
      </div>
      <p class="sidebar-group-label">Docs</p>
      <nav class="changelog-docs" aria-label="Documentation">
        <a href="/docs/">Documentation</a>
        <a href="/docs/agents/">Agent docs</a>
        <a href="/docs/contributing/">Contributing</a>
      </nav>
      <div class="sidebar-foot"><p>Product, documentation and site changes. Newest first.</p><a href="/docs/">Open docs ${icon('arrow-right')}</a></div>
    </div>
  </aside>`;
}

export function page({title, description, active = '', content, tocContent = content, bodyClass = '', canonical = '/', layout = 'article'}) {
  const isHome = bodyClass.includes('home');
  const isDocsHome = active === 'overview';
  const isSectionLanding = layout === 'section';
  const isChangelog = layout === 'changelog';
  const section = sectionFor(active);
  const pixel = {os: 'browser', apps: 'apps', stores: 'store', themes: 'theme', platform: 'platform'}[section] ?? 'reference';
  const articleContent = active && !isHome && !isDocsHome && !isSectionLanding
    ? content.replace('<p class="eyebrow">', `<p class="eyebrow"><span class="eyebrow-pixel">${pixelIcon(pixel, 20)}</span>`)
    : content;
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta name="theme-color" content="#0b2244" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://rumahl.dev${canonical}" />
  <meta name="twitter:card" content="summary" />
  <link rel="canonical" href="https://rumahl.dev${canonical}" />
  <link rel="icon" href="/assets/favicon.png" type="image/png" sizes="64x64" />
  <link rel="preload" href="/assets/inter.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/assets/rwds-tokens.css?v=${assetVersion}" />
  <link rel="stylesheet" href="/assets/rwds.css?v=${assetVersion}" />
  <link rel="stylesheet" href="/assets/site.css?v=${assetVersion}" />
  <script>try{const t=localStorage.getItem('rumahl-dev-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.dataset.theme='dark';}catch(e){}</script>
</head>
<body class="${bodyClass}${isDocsHome ? ' docs-home-page' : ''}">
  <a class="skip-link" href="#main">Skip to content</a>
  ${header(active)}
  ${dockMenu()}
  <div class="mobile-scrim" data-menu-close></div>
  ${
    isHome
      ? `${homeMenu()}<main id="main" class="site-main">${content}</main>`
      : isDocsHome
        ? `${homeMenu('Documentation')}<main id="main" class="docs-home-main"><nav class="docs-mobile-nav" aria-label="Documentation sections"><a href="/docs/"${active === 'overview' ? ' aria-current="page"' : ''}>Docs</a>${Object.entries(docsSections).map(([key, section]) => `<a href="${section.href}"${sectionFor(active) === key ? ' aria-current="page"' : ''}>${section.label}</a>`).join('')}<a href="/changelog/"${active === 'changelog' ? ' aria-current="page"' : ''}>Changelog</a></nav>${content}</main>`
        : isChangelog
        ? `<div class="docs-shell changelog-shell">${changelogSidebar()}<main id="main" class="changelog-main">${content}</main></div>`
        : isSectionLanding
        ? `<div class="docs-shell">${sidebar(active)}<main id="main" class="docs-main docs-section-main">${content}</main></div>`
        : `<div class="docs-shell">
          ${sidebar(active)}
          <main id="main" class="docs-main"><div class="docs-grid"><article class="doc">${articleContent}${active ? feedback() + pageNav(active) : ''}</article>${toc(tocContent)}</div></main>
        </div>`
  }
  ${footer()}
  ${search()}
  <script src="/assets/site.js?v=${assetVersion}" defer></script>
</body>
</html>`;
}
