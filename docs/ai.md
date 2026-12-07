# rumahl.dev agent documentation

> Model-readable documentation for rumahl OS, a local-first platform for home apps and services.

Canonical site: https://rumahl.dev/
Agent guide: https://rumahl.dev/docs/agents/
Compact index: https://rumahl.dev/llms.txt
Full documentation: https://rumahl.dev/llms-full.txt

## What this is

This is the documentation surface for LLMs and AI coding assistants. It is generated from the same source as the human documentation, but it is meant to be read as one corpus rather than clicked as pages.

## Grounding rules

- Describe the current implementation, not an imagined roadmap.
- Web, container and native apps are available. Container apps launch through an HTTP app-host proxy; native apps run headless in a bubblewrap sandbox under a default-deny policy. Apps and themes are distributed through the public store at store.rumahl.com; package downloads and updates come from github.com/rumahl/apps.
- A signed package and a GitHub-verified developer identity are not an independent security certification, a review or an endorsement.
- An app talks to the OS through the bridge. Apps do not call each other directly.
- Use the exact route, bridge method, version or path when answering. Do not invent endpoints or fields.
- Never claim an independent security certification, a support promise or a general self-service submission flow exists. GitHub developer verification exists in the store.
- The public store is store.rumahl.com; its catalog API is at /api/catalog and is separate from github.com/rumahl/apps, which serves downloads and updates. Themes use the same store.
- If a page labels something as unavailable, repeat that limit in the answer.

## Current status

rumahl OS is in development. The developer server runs the real Rust platform and the React shell. The API reference is generated from the current release. Web, container and native runtimes are implemented, including trust revocation. The public store is live at store.rumahl.com (deployed on Vercel), with downloads and updates from github.com/rumahl/apps. A UEFI image can be flashed or installed from the setup page. It has A/B slots, signed update bundles with automatic rollback and an optional Secure Boot signing step; hardware acceptance, independent security certification and a support promise are not released. The store can show a GitHub-verified developer identity.

## Documentation areas

- Apps: build, package, host, connect, APIs and SDKs.
- Stores: sources, custom storefronts, publishing and trust.
- Themes: RUI theme authoring, tokens, packaging and install.
- Platform: architecture, identity, data and shell contracts.

## Changelog

https://rumahl.dev/changelog/


## Start here

- [Documentation](https://rumahl.dev/docs/): Developer documentation for rumahl OS: build apps, publish a store, author a theme, connect services and use the platform APIs.
- [Agent documentation](https://rumahl.dev/docs/agents/): A separate documentation surface for LLMs and AI agents: compact index, full text, grounding rules and current rumahl OS limits.
- [Changelog](https://rumahl.dev/changelog/): Product, documentation and site changes for rumahl.dev and the rumahl developer platform.
- [Contributing](https://rumahl.dev/docs/contributing/): How to prepare a focused change, run the checks, sign off commits and review documentation against the implementation.

## Apps

- [Apps](https://rumahl.dev/docs/apps/): Build, package, host and connect apps for rumahl OS: signed web, container and native packages, the bridge, permissions, settings and local services.
- [Local setup](https://rumahl.dev/docs/quickstart/): Install the rumahl OS developer environment, trust the local certificate and open your first local session.
- [Build your first app](https://rumahl.dev/docs/build-an-app/): A complete guide to packaging, signing, importing and launching a web app on rumahl OS.
- [App packages and manifest](https://rumahl.dev/docs/app-packages/): The signed app package, manifest fields, runtime kinds, settings, permissions and the signing CLI.
- [Hosting and bridge](https://rumahl.dev/docs/app-hosting/): Catalog, launch authority, isolated app origins, leases, the rumahl.bridge.v1 protocol and capability channels.
- [App lifecycle and data](https://rumahl.dev/docs/app-lifecycle/): The durable install and uninstall journal, app databases, secrets, OIDC registration and crash recovery.
- [Runtime kinds](https://rumahl.dev/docs/runtime-kinds/): How web, container and native apps are installed and launched on rumahl OS, what isolation each runtime gets, and which distribution and trust programs are still missing.
- [Connect a service](https://rumahl.dev/docs/integrations/): Integration levels, connector bundles, brokered network access and OpenID Connect for local services.
- [Permissions and capabilities](https://rumahl.dev/docs/permissions/): Permission scopes, grants, the OS catalog, bridge capabilities and app-to-app communication through the platform.
- [API reference](https://rumahl.dev/docs/api/): The current rumahl OS route catalog: shell, apps, files, streams, consent, admin, recovery, OIDC and the bridge.
- [HTTP API guide](https://rumahl.dev/docs/api-guide/): How to call the rumahl OS HTTP API: sessions, origin checks, request bodies, response shapes, limits, errors and complete examples for apps, settings, capabilities and the store.
- [Bridge SDK reference](https://rumahl.dev/docs/bridge-reference/): The complete rumahl.bridge.v1 app-side contract: handshake, methods, types, settings, network requests, capability providers and error handling.
- [SDKs and npm packages](https://rumahl.dev/docs/sdks/): The published npm packages for rumahl OS: @rumahl/ui, @rumahl/bridge-client and @rumahl/contracts, plus the workspace packages and package CLI.
- [Versions and compatibility](https://rumahl.dev/docs/versioning/): The versioned contracts in rumahl OS: package format, bridge protocol, store index, API response versions, app identity and the current compatibility policy.

## Stores

- [Stores](https://rumahl.dev/docs/stores/): Build a store source, add a custom storefront, publish signed apps and understand the shared OS Store frontend and trust rules.
- [Stores, the public store and custom sources](https://rumahl.dev/docs/store/): Understand the public store at store.rumahl.com, its catalog API and GitHub package source, plus custom store sources and storefronts.
- [Build a custom storefront](https://rumahl.dev/docs/storefront/): Build an external storefront website for a rumahl store source: read the public index, present signed packages honestly and send users to the common OS Store for installation.
- [Store guidelines](https://rumahl.dev/docs/store-guidelines/): The rules every rumahl store source and every custom storefront must follow: one OS frontend, signed packages, truthful metadata, clear identity, accessibility, privacy and support.
- [A complete store source](https://rumahl.dev/docs/store-example/): An end-to-end example of a rumahl store repository: signed packages, store.json, package documents, a static storefront and a GitHub Pages deployment.
- [Publish an app](https://rumahl.dev/docs/publish/): Prepare a signed package, create the store package document and publish app metadata for a rumahl store source.
- [Review and release](https://rumahl.dev/docs/review/): A practical preflight review for signed rumahl apps and store listings: automated verification, manual QA, permission justification, security, accessibility, release and revocation.
- [Certification and trust](https://rumahl.dev/docs/certification/): What package signatures, GitHub-verified developer identity, source trust and install review prove in the rumahl store — and what still needs an independent security certification.

## Themes

- [Themes](https://rumahl.dev/docs/themes/): Author, package and distribute RUI themes for rumahl OS: the data contract, token roles, parameters, safe code and the public store.
- [Create a theme](https://rumahl.dev/docs/themes/authoring/): Author, package and install a rumahl UI theme: tokens, modes, parameters, CSS, safe code and validation.
- [Theme tokens and parameters](https://rumahl.dev/docs/themes/tokens/): The complete RUI theme token and parameter contract: colour, material, shape, motion, typography, modes, variants and control kinds.
- [Theme packages and install](https://rumahl.dev/docs/themes/packages/): Package, validate and install an RUI theme: theme.json, ZIP layout, styles.css, code trust, previews, uninstall and troubleshooting.

## Platform

- [Platform](https://rumahl.dev/docs/platform/): The rumahl OS platform: architecture, local identity, themes, secrets, storage, shell contracts and release checks.
- [Project status](https://rumahl.dev/docs/status/): rumahl OS is bootable. What works today, what still needs hardware evidence and what is missing for a public release.
- [Architecture](https://rumahl.dev/docs/architecture/): The platform invariants, repository boundaries and request path from the OS shell to the Rust domain core.
- [Device setup and network](https://rumahl.dev/docs/device-setup/): Set up a rumahl OS device in the browser: flash or install the image, account, DHCP, static and Wi-Fi networking, session lock, the default firewall, Secure Boot and A/B updates.
- [Identity and OpenID Connect](https://rumahl.dev/docs/identity/): Local accounts, sessions, the OpenID Provider and consent for installed applications.
- [Secrets and storage](https://rumahl.dev/docs/secrets/): How app secrets are sealed at rest, delivered to the runtime and kept out of logs, bundles and the frontend.
- [Storage and updates](https://rumahl.dev/docs/storage-updates/): Volumes, private state, schema safety and the current boundary around system updates.
- [Shell and UI contracts](https://rumahl.dev/docs/shell-ui/): One address, two presentations, route ownership, shell snapshots, preferences and theme contracts.
- [Testing and release](https://rumahl.dev/docs/testing/): The frontend, Rust, browser, shell and Buildroot checks expected before shipping a rumahl change.
- [Troubleshooting](https://rumahl.dev/docs/troubleshooting/): Diagnose package import, app launch, bridge, store source, certificate, network consent and settings failures in rumahl OS.

## Full text

- [llms-full.txt](https://rumahl.dev/llms-full.txt)
