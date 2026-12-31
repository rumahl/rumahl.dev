import {access, cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {page, navGroups} from './src/layout.mjs';
import {home} from './src/home.mjs';
import {docsIndex} from './src/docs-index.mjs';
import {agents, agentsMarkdown} from './src/agents.mjs';
import {os} from './src/os.mjs';
import {osDesktop} from './src/os-desktop.mjs';
import {osFiles} from './src/os-files.mjs';
import {osEditor} from './src/os-editor.mjs';
import {osTerminal} from './src/os-terminal.mjs';
import {osStore} from './src/os-store.mjs';
import {osActivity} from './src/os-activity.mjs';
import {osSettings} from './src/os-settings.mjs';
import {osRecovery} from './src/os-recovery.mjs';
import {apps} from './src/apps.mjs';
import {customApps} from './src/custom-apps.mjs';
import {stores} from './src/stores.mjs';
import {communityStore} from './src/community-store.mjs';
import {platform} from './src/platform.mjs';
import {deviceSetup} from './src/device-setup.mjs';
import {quickstart} from './src/quickstart.mjs';
import {buildApp} from './src/build-app.mjs';
import {appPackages} from './src/app-packages.mjs';
import {appHosting} from './src/app-hosting.mjs';
import {integrations} from './src/integrations.mjs';
import {api} from './src/api.mjs';
import {architecture} from './src/architecture.mjs';
import {appLifecycle} from './src/app-lifecycle.mjs';
import {identity} from './src/identity.mjs';
import {secrets} from './src/secrets.mjs';
import {storageUpdates} from './src/storage-updates.mjs';
import {themes} from './src/themes.mjs';
import {themeAuthoring} from './src/theme-authoring.mjs';
import {themeTokens} from './src/theme-tokens.mjs';
import {themePackages} from './src/theme-packages.mjs';
import {runtimeKinds} from './src/runtime-kinds.mjs';
import {shellUi} from './src/shell-ui.mjs';
import {testing} from './src/testing.mjs';
import {contributing} from './src/contributing.mjs';
import {permissions} from './src/permissions.mjs';
import {status} from './src/status.mjs';
import {store} from './src/store.mjs';
import {storefront} from './src/storefront.mjs';
import {storeGuidelines} from './src/store-guidelines.mjs';
import {storeExample} from './src/store-example.mjs';
import {publish} from './src/publish.mjs';
import {review} from './src/review.mjs';
import {certification} from './src/certification.mjs';
import {sdks} from './src/sdks.mjs';
import {bridgeReference} from './src/bridge-reference.mjs';
import {apiExamples} from './src/api-guide.mjs';
import {guides} from './src/guides.mjs';
import {notifications} from './src/notifications.mjs';
import {settingsSecrets} from './src/settings-secrets.mjs';
import {networkRequests} from './src/network-requests.mjs';
import {appToApp} from './src/app-to-app.mjs';
import {personalFiles} from './src/personal-files.mjs';
import {weatherWarnings} from './src/weather-warnings.mjs';
import {shellSurfaces} from './src/shell-surfaces.mjs';
import {shellEvents} from './src/shell-events.mjs';
import {streams} from './src/streams.mjs';
import {appDiagnostics} from './src/app-diagnostics.mjs';
import {publisherSigning} from './src/publisher-signing.mjs';
import {reference} from './src/reference.mjs';
import {troubleshooting} from './src/troubleshooting.mjs';
import {versioning} from './src/versioning.mjs';
import {changelog} from './src/changelog.mjs';
import {notFound} from './src/not-found.mjs';

// `RUMAHL_OUT` lets Vercel build into a clean output directory while the
// repository keeps the committed static pages for plain hosting.
const root = new URL('.', import.meta.url).pathname;
const out = process.env.RUMAHL_OUT
  ? resolve(process.env.RUMAHL_OUT)
  : root;

// A clean output directory needs the static assets too: CSS, JS, fonts, the
// favicon and the SVG marks live in assets/ and are not generated.
await mkdir(out, {recursive: true});
if (resolve(out) !== resolve(root)) {
  await cp(join(root, 'assets'), join(out, 'assets'), {recursive: true});
}
const written = [];
const docs = [docsIndex, agents, os, osDesktop, osFiles, osEditor, osTerminal, osStore, osActivity, osSettings, osRecovery, apps, customApps, stores, communityStore, themes, platform, status, deviceSetup, quickstart, architecture, buildApp, guides, notifications, settingsSecrets, networkRequests, appToApp, personalFiles, weatherWarnings, shellSurfaces, shellEvents, streams, appDiagnostics, publisherSigning, reference, appPackages, appHosting, appLifecycle, integrations, permissions, identity, themeAuthoring, themeTokens, themePackages, secrets, storageUpdates, runtimeKinds, shellUi, testing, store, storefront, storeGuidelines, storeExample, publish, review, certification, api, apiExamples, bridgeReference, sdks, troubleshooting, versioning, changelog, contributing];

async function write(relative, body) {
  const file = join(out, relative);
  await mkdir(dirname(file), {recursive: true});
  await writeFile(file, body, 'utf8');
  written.push(relative);
  console.log('write', relative);
}

await write('index.html', page(home));
await write('404.html', page(notFound));
for (const doc of docs) {
  const relative = doc.slug === 'overview' ? 'docs/index.html' : doc.slug === 'changelog' ? 'changelog/index.html' : `docs/${doc.slug}/index.html`;
  await write(relative, page(doc));
}

const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const search = [
  {title: 'Developer home', description: 'Build apps, connect services and use the rumahl OS platform APIs.', href: '/', group: 'Overview', keywords: 'start home platform apps integrations api'},
  ...docs.map((doc) => ({
    title: doc.title.replace(' — rumahl.dev', ''),
    description: doc.description,
    href: doc.slug === 'overview' ? '/docs/' : doc.slug === 'changelog' ? '/changelog/' : `/docs/${doc.slug}/`,
    group: doc.slug === 'overview' ? 'Docs' : doc.slug === 'changelog' ? 'Changelog' : doc.slug?.startsWith('os') ? 'rumahl OS' : ['guides', 'notifications', 'settings-secrets', 'network-requests', 'app-to-app', 'personal-files', 'weather-warnings', 'app-diagnostics', 'publisher-signing'].includes(doc.slug) ? 'Guides' : ['reference', 'api', 'api-guide', 'bridge-reference', 'shell-events', 'sdks', 'permissions', 'app-packages', 'versioning', 'runtime-kinds'].includes(doc.slug) ? 'Reference' : doc.slug === 'build-an-app' ? 'Tutorial' : 'Guide',
    keywords: strip(doc.content).slice(0, 1600),
  })),
];
await write('assets/search-index.json', JSON.stringify(search, null, 2));

const urls = ['/', '/docs/', ...docs.filter((doc) => doc.slug !== 'overview').map((doc) => doc.slug === 'changelog' ? '/changelog/' : `/docs/${doc.slug}/`)];

const decodeEntities = (value) => String(value)
  .replace(/&nbsp;/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&amp;/g, '&')
  .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
  .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)));

const stripTags = (value) => decodeEntities(String(value).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();

function htmlToMarkdown(html) {
  let out = String(html);
  out = out.replace(/<svg[\s\S]*?<\/svg>/g, '');
  out = out.replace(/<button[\s\S]*?<\/button>/g, '');
  out = out.replace(/<div class="breadcrumb">[\s\S]*?<\/div>/g, '');
  out = out.replace(/<p class="eyebrow">[\s\S]*?<\/p>/g, '');
  out = out.replace(/<div class="doc-meta">[\s\S]*?<\/div>/g, '');
  out = out.replace(/<h1[^>]*>[\s\S]*?<\/h1>/g, '');
  out = out.replace(/<hr class="doc-divider" \/>/g, '');
  const codeBlocks = [];
  out = out.replace(/<figure class="code"[^>]*>([\s\S]*?)<\/figure>/g, (_, inner) => {
    const caption = inner.match(/<figcaption>[\s\S]*?<span>([\s\S]*?)<\/span>/)?.[1] ?? 'code';
    const body = inner.match(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/)?.[1] ?? '';
    const block = `\n\n**${stripTags(caption)}**\n\n\`\`\`\n${decodeEntities(body)}\n\`\`\`\n\n`;
    codeBlocks.push(block);
    return `\n\n@@CODEBLOCK_${codeBlocks.length - 1}@@\n\n`;
  });
  out = out.replace(/<table[^>]*>([\s\S]*?)<\/table>/g, (_, inner) => {
    const rows = [...inner.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)]
      .map((row) => [...row[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((cell) => stripTags(cell[1]).replace(/\|/g, '\\|')))
      .filter((row) => row.length);
    if (!rows.length) return '';
    const width = Math.max(...rows.map((row) => row.length));
    const normalized = rows.map((row) => [...row, ...Array(width - row.length).fill('')]);
    return `\n\n${[normalized[0], Array(width).fill('---'), ...normalized.slice(1)].map((row) => `| ${row.join(' | ')} |`).join('\n')}\n\n`;
  });
  out = out.replace(/<aside class="rwds-callout"[^>]*>([\s\S]*?)<\/aside>/g, (_, inner) => {
    const title = inner.match(/<strong>([\s\S]*?)<\/strong>/)?.[1] ?? '';
    const body = inner.replace(/<strong>[\s\S]*?<\/strong>/, '');
    return `\n\n> **${stripTags(title)}**\n> ${stripTags(body)}\n\n`;
  });
  out = out.replace(/<h([2-4])[^>]*>([\s\S]*?)<\/h\1>/g, (_, level, text) => `\n\n${'#'.repeat(Number(level))} ${stripTags(text)}\n\n`);
  out = out.replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, text) => `[${stripTags(text)}](${decodeEntities(href)})`);
  out = out.replace(/<strong[^>]*>([\s\S]*?)<\/strong>/g, '**$1**');
  out = out.replace(/<em[^>]*>([\s\S]*?)<\/em>/g, '*$1*');
  out = out.replace(/<code[^>]*>([\s\S]*?)<\/code>/g, '`$1`');
  out = out.replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_, text) => `\n- ${stripTags(text)}`);
  out = out.replace(/<p[^>]*>([\s\S]*?)<\/p>/g, (_, text) => `\n\n${stripTags(text)}\n\n`);
  out = out.replace(/<br\s*\/?>/g, '\n');
  out = out.replace(/<[^>]+>/g, ' ');
  out = decodeEntities(out);
  out = out.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').replace(/^\s+|\s+$/g, '');
  return out.replace(/@@CODEBLOCK_(\d+)@@/g, (_, index) => codeBlocks[Number(index)] ?? '');
}

const docsByActive = new Map(docs.map((doc) => [doc.active, doc]));
const docHref = (doc) => doc.slug === 'overview' ? '/docs/' : doc.slug === 'changelog' ? '/changelog/' : `/docs/${doc.slug}/`;
const startDocs = ['overview', 'agents', 'changelog', 'contributing'].map((slug) => docsByActive.get(slug)).filter(Boolean);
const startSlugs = new Set(startDocs.map((doc) => doc.active));
const groupedPages = [
  {label: 'Start here', docs: startDocs},
  ...navGroups.map((group) => ({
    label: group.label,
    docs: group.links.map((link) => docsByActive.get(link.slug)).filter((doc) => doc && !startSlugs.has(doc.active)),
  })),
];
const seen = new Set();
for (const group of groupedPages) {
  group.docs = group.docs.filter((doc) => {
    if (!doc || seen.has(doc.active)) return false;
    seen.add(doc.active);
    return true;
  });
}

const compactIndex = `# rumahl.dev

> rumahl OS user guide, developer documentation and API reference for a local-first open-source operating system for home apps and services.

Canonical site: https://rumahl.dev/
Documentation: https://rumahl.dev/docs/
Agent guide: https://rumahl.dev/docs/agents/
Full documentation: https://rumahl.dev/llms-full.txt

${groupedPages.filter((group) => group.docs.length).map((group) => `## ${group.label}\n\n${group.docs.map((doc) => `- [${doc.title.replace(' — rumahl.dev', '')}](https://rumahl.dev${docHref(doc)}): ${doc.description}`).join('\n')}`).join('\n\n')}

## Optional

- [Full documentation](https://rumahl.dev/llms-full.txt): Every page in one text file.
- [Sitemap](https://rumahl.dev/sitemap.xml): Canonical URLs.

The project is in active development. The public app catalog and storefront are live. A UEFI disk image can be flashed; rumahl OS 1.0.65 includes the five-step web setup, local Linux accounts, the Liquid Glass and Old Glass shell, the Store and Activity Manager, custom ZIP apps, Live and Boot recovery environments, and signed A/B system updates with schema backup and rollback. Hardware acceptance, a production installer, full-disk encryption, Secure Boot enforcement and a support promise are still pending.
`;
await write('llms.txt', compactIndex);

const pageIndex = groupedPages.filter((group) => group.docs.length).map((group) => `## ${group.label}\n\n${group.docs.map((doc) => `- [${doc.title.replace(' — rumahl.dev', '')}](https://rumahl.dev${docHref(doc)}): ${doc.description}`).join('\n')}`).join('\n\n');
await write('docs/ai.md', `${agentsMarkdown}\n\n${pageIndex}\n\n## Full text\n\n- [llms-full.txt](https://rumahl.dev/llms-full.txt)\n`);

const fullGroups = groupedPages
  .map((group) => ({...group, docs: group.docs.filter((doc) => doc.active !== 'overview')}))
  .filter((group) => group.docs.length);
const full = `# rumahl.dev — full documentation

> Generated from the same source as the human documentation. The docs start page and navigation index are omitted here; area landing pages are included because they carry the area rules. Use llms.txt for the page index.

Canonical site: https://rumahl.dev/
Documentation: https://rumahl.dev/docs/
Agent guide: https://rumahl.dev/docs/agents/
Compact index: https://rumahl.dev/llms.txt

${fullGroups.map((group) => `# ${group.label}\n\n${group.docs.map((doc) => `## ${doc.title.replace(' — rumahl.dev', '')}\n\nURL: https://rumahl.dev${docHref(doc)}\n\n${doc.description}\n\n${htmlToMarkdown(doc.content)}\n\n---`).join('\n\n')}`).join('\n\n')}
`;
await write('llms-full.txt', `${full.replace(/[ \t]+$/gm, '').trim()}\n`);
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>https://rumahl.dev${url}</loc></url>`).join('\n')}
</urlset>\n`);
await write('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: https://rumahl.dev/sitemap.xml\n');

// A page that references a missing stylesheet or script is a broken release.
// Check every `/assets/...` reference against the output directory.
const referenced = new Set();
for (const relative of written.filter((file) => file.endsWith('.html'))) {
  const html = await readFile(join(out, relative), 'utf8');
  for (const match of html.matchAll(/(?:href|src)="\/assets\/([^"?#]+)/g)) {
    referenced.add(match[1]);
  }
}
const missing = [];
for (const name of referenced) {
  try {
    await access(join(out, 'assets', name));
  } catch {
    missing.push(name);
  }
}
if (missing.length) {
  console.error(`missing assets in ${out}: ${missing.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log(`assets ok (${referenced.size} referenced files)`);
}
