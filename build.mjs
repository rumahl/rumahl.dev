import {mkdir, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {page} from './src/layout.mjs';
import {home} from './src/home.mjs';
import {docsIndex} from './src/docs-index.mjs';
import {apps} from './src/apps.mjs';
import {stores} from './src/stores.mjs';
import {platform} from './src/platform.mjs';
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
import {troubleshooting} from './src/troubleshooting.mjs';
import {versioning} from './src/versioning.mjs';
import {changelog} from './src/changelog.mjs';
import {notFound} from './src/not-found.mjs';

const out = new URL('.', import.meta.url).pathname;
const docs = [docsIndex, apps, stores, themes, platform, quickstart, architecture, buildApp, appPackages, appHosting, appLifecycle, integrations, permissions, identity, themeAuthoring, themeTokens, themePackages, secrets, storageUpdates, runtimeKinds, shellUi, testing, store, storefront, storeGuidelines, storeExample, publish, review, certification, api, apiExamples, bridgeReference, sdks, troubleshooting, versioning, changelog, contributing];

async function write(relative, body) {
  const file = join(out, relative);
  await mkdir(dirname(file), {recursive: true});
  await writeFile(file, body, 'utf8');
  console.log('write', relative);
}

await write('index.html', page(home));
await write('404.html', page(notFound));
for (const doc of docs) {
  const relative = doc.slug === 'overview' ? 'docs/index.html' : `docs/${doc.slug}/index.html`;
  await write(relative, page(doc));
}

const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const search = [
  {title: 'Developer home', description: 'Build apps, connect services and use the rumahl OS platform APIs.', href: '/', group: 'Overview', keywords: 'start home platform apps integrations api'},
  ...docs.map((doc) => ({
    title: doc.title.replace(' — rumahl.dev', ''),
    description: doc.description,
    href: doc.slug === 'overview' ? '/docs/' : `/docs/${doc.slug}/`,
    group: doc.slug === 'overview' ? 'Docs' : doc.slug === 'api' ? 'Reference' : doc.slug === 'build-an-app' ? 'Tutorial' : 'Guide',
    keywords: strip(doc.content).slice(0, 1600),
  })),
];
await write('assets/search-index.json', JSON.stringify(search, null, 2));

const urls = ['/', '/docs/', ...docs.filter((doc) => doc.slug !== 'overview').map((doc) => `/docs/${doc.slug}/`)];
const agentIndex = `# rumahl.dev

> Developer documentation and API reference for rumahl OS, a local-first open-source platform for home apps and services.

Canonical site: https://rumahl.dev/
Documentation: https://rumahl.dev/docs/
API reference: https://rumahl.dev/docs/api/

${docs.map((doc) => `- [${doc.title.replace(' — rumahl.dev', '')}](https://rumahl.dev${doc.slug === 'overview' ? '/docs/' : '/docs/' + doc.slug + '/'}): ${doc.description}`).join('\n')}

The project is in active development. No public signed hardware installer, general app catalog or stable update channel is available yet. API routes and authorization are described in the API reference.
`;
await write('llms.txt', agentIndex);
await write('docs/ai.md', agentIndex);
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>https://rumahl.dev${url}</loc></url>`).join('\n')}
</urlset>\n`);
await write('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: https://rumahl.dev/sitemap.xml\n');
