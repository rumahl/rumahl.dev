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
- Web and container apps are available. Container apps launch through an HTTP app-host proxy and can use shared service providers. Native packages are restricted to signed rumahl system apps/services; ordinary native apps are rejected. Streamed apps and rumahl Linux Runtime (RLR) use the Display Engine and are early/alpha. Apps and themes are distributed through the public store at store.rumahl.com; package downloads and updates come from github.com/rumahl/apps.
- A signed package and a GitHub-verified developer identity are not an independent security certification, a review or an endorsement.
- An app talks to the OS through the bridge. Apps do not call each other directly.
- The operating system uses its own layout (/user, /apps, /system, /system/root), shells rsh/rumahl/rml and rml install; there is no apt or dpkg. Never describe rumahl OS as a Linux distribution with Debian tooling.
- Use the exact route, bridge method, version or path when answering. Do not invent endpoints or fields.
- Never claim an independent security certification, a support promise or a general self-service submission flow exists. GitHub developer verification exists in the store. Community/private stores are created from the user’s own GitHub repository; local custom ZIP apps install only with explicit consent. Community/private stores are created from the user’s own GitHub repository; local custom ZIP apps install only with explicit consent.
- The public store is store.rumahl.com; its catalog API is at /api/catalog and is separate from github.com/rumahl/apps, which serves downloads and updates. Themes use the same store. A community or private homelab store can be a GitHub repository with store.json; custom ZIP apps are local and require explicit consent.
- rumahl OS is a full browser-based desktop OS over Linux. The user guide for the desktop, built-in apps, Store, Activity Manager, Settings, recovery and updates lives in the rumahl OS area at /docs/os/; developer contracts stay in Apps, Stores, Themes and Platform.
- The operating system uses its own layout (/user, /apps, /system, /system/root), shells rsh/rumahl/rml and rml install; there is no apt or dpkg. Never describe rumahl OS as a Linux distribution with Debian tooling.
- If a page labels something as unavailable, repeat that limit in the answer.

## Current status

rumahl OS is in development; the current development image is 1.0.65. The developer server runs the real Rust platform and the React shell. The API reference is generated from the current release. Web, container and signed system packages are implemented, including trust revocation; streamed apps and rumahl Linux Runtime (RLR) are implemented as early/alpha paths through the Display Engine. The public store is live at store.rumahl.com (deployed on Vercel), with downloads and updates from github.com/rumahl/apps. A UEFI disk image can be flashed with flash.sh and boots into a console setup screen and a five-step web setup wizard; there is no production installer media yet. The image has local Linux accounts shared with tty1, Desktop/Launcher/Mobile shell modes, built-in Files, Editor, Terminal, Store, Activity Manager, Activitys and Settings apps, shared service providers (PostgreSQL and Valkey), HTTP/HTTPS on 80 and 443 in parallel, always-available Live Recovery with a web-guard fallback and a Boot Recovery Environment with root console and web root terminal, signed A/B update bundles with schema backup, sequential update chains, explicit restart and rollback, and a 20 GiB data partition that grows automatically. Hardware acceptance, full-disk encryption, Secure Boot enforcement, independent security certification and a support promise are not released. The store can show a GitHub-verified developer identity. The shell includes Liquid Glass and Old Glass variants, configurable glass widgets with quality/video controls, natural mobile touch behavior, titlebar recovery when a window leaves the visible screen, custom ZIP apps with explicit consent, per-container-port dynamic and static host ports with authenticated app access and opt-in unauthenticated interface selection, and public Live Recovery access. Community and private homelab stores can be built from a GitHub repository; local custom apps install from a ZIP without a store.

## Documentation areas

- rumahl OS: setup and networking, desktop, files, editor, terminal, Store and apps, Activity Manager and logs, Settings, recovery, storage and updates.
- Apps: build, package, host, connect, APIs and SDKs.
- Guides: task-oriented recipes for notifications, settings and secrets, HTTP requests, personal files, weather warnings, diagnostics/permission prompts, shell surfaces, streaming/RLR and app-to-app capabilities.
- Reference: lookup tables for bridge methods, permissions, manifest fields, HTTP routes, limits and errors.
- Stores: sources, custom storefronts, publishing and trust.
- Themes: RUI theme authoring, tokens, packaging and install.
- Platform: architecture, identity, data and shell contracts.

## Changelog

https://rumahl.dev/changelog/


## Start here

- [Documentation](https://rumahl.dev/docs/): Developer documentation for rumahl OS: quickstart, task guides, reference contracts and the full rumahl OS user guide.
- [Agent documentation](https://rumahl.dev/docs/agents/): A separate documentation surface for LLMs and AI agents: compact index, full text, grounding rules and current rumahl OS limits.
- [Changelog](https://rumahl.dev/changelog/): Product, documentation and site changes for rumahl.dev and the rumahl developer platform.
- [Contributing](https://rumahl.dev/docs/contributing/): How to prepare a focused change, run the checks, sign off commits and review documentation against the implementation.

## rumahl OS

- [rumahl OS](https://rumahl.dev/docs/os/): User guide to rumahl OS: desktop, windows, Files, Text Editor, Terminal, Store, Activity Manager, Settings, recovery environment, setup and system updates.
- [Desktop, launcher and windows](https://rumahl.dev/docs/os-desktop/): Use the rumahl OS shell: desktop and launcher, windows, dock, widgets, notifications, search, lock screen, power, keyboard shortcuts, mobile layout and offline support.
- [Files and file picker](https://rumahl.dev/docs/os-files/): Use the rumahl OS Files app: home folders, views, uploads, search, drag and drop, context menus, Open With, properties and the OS file selector.
- [Text Editor](https://rumahl.dev/docs/os-editor/): Use the rumahl OS Text Editor: plain text and Markdown, visual and source modes, formatting, tabs, Save as, opening history and context menus.
- [Terminal](https://rumahl.dev/docs/os-terminal/): Use the rumahl OS Terminal: account shells without a second login, tabs, copy and paste, context menu, colours and glass settings, rsh, rumahl and rml commands.
- [Store and installed apps](https://rumahl.dev/docs/os-store/): Use the rumahl OS Store and app management: discover, install, update and remove apps, install custom ZIP apps, and configure app variables, network ports, security and shared services.
- [Activity Manager and Activitys](https://rumahl.dev/docs/os-activity/): Use the rumahl OS Activity Manager and Activitys: live usage, processes, running programs, background services, resource history, logs and failure causes.
- [Settings reference](https://rumahl.dev/docs/os-settings/): Every rumahl OS Settings page: account, personalization, dock, accessibility, mobile, apps, store sources, updates, OS mode, hardware, network, storage, system, client, administration and policies.
- [Recovery environment](https://rumahl.dev/docs/os-recovery/): The rumahl Recovery Environment: the always-available Live recovery while rumahl OS runs and the Boot recovery environment with full root access, diagnostics, backups and repair tools.

## Apps

- [Apps](https://rumahl.dev/docs/apps/): Build, package, host and connect apps for rumahl OS: signed web, container and native packages, the bridge, permissions, settings and local services.
- [Quickstart — run the rumahl shell](https://rumahl.dev/docs/quickstart/): Quickstart for rumahl OS: start the developer shell in a few commands, trust the local certificate, sign in and move on to your first app.
- [Build your first app](https://rumahl.dev/docs/build-an-app/): A complete, working guide to bundling, signing, importing and launching a web app on rumahl OS.
- [Custom apps and local ZIP installs](https://rumahl.dev/docs/custom-apps/): Build and install custom rumahl OS apps from a ZIP without a store: package layout, limits, unsigned consent, icons, themes and how custom apps relate to store sources and security pipelines.
- [App packages and manifest](https://rumahl.dev/docs/app-packages/): The signed app package, manifest fields, runtime kinds, settings, permissions and the signing CLI.
- [Hosting and bridge](https://rumahl.dev/docs/app-hosting/): Catalog, launch authority, isolated app origins, leases, the rumahl.bridge.v1 protocol and capability channels.
- [App lifecycle and data](https://rumahl.dev/docs/app-lifecycle/): The durable install and uninstall journal, app databases, secrets, OIDC registration and crash recovery.
- [Runtime kinds](https://rumahl.dev/docs/runtime-kinds/): How web, container, native system and upstream/RLR apps are packaged, installed and launched on rumahl OS, what isolation each runtime gets, and what is still alpha or missing.
- [Streams, Display Engine and RLR](https://rumahl.dev/docs/streams/): How streamed apps work in rumahl OS: streamPresentation in the signed manifest, Display Engine capability, launch presentation, stream proxy routes, window bridge and rumahl Linux Runtime boundaries.
- [Shell surfaces](https://rumahl.dev/docs/shell-surfaces/): Declare safe shell surfaces in a signed app package: declarative companion cards or isolated web surface frames on the app origin.
- [Publisher signing](https://rumahl.dev/docs/publisher-signing/): How independent publishers create their own Ed25519 signing key, register it securely with a signed request, sign releases with rumahl-package and handle rotation and revocation.
- [Connect a service](https://rumahl.dev/docs/integrations/): Integration levels, connector bundles, brokered network access and OpenID Connect for local services.

## Guides

- [How-to guides and examples](https://rumahl.dev/docs/guides/): Task-oriented guides for rumahl OS app development: send notifications, save settings and secrets, call a local service, share data between apps and ship a package.
- [Send notifications](https://rumahl.dev/docs/notifications/): How to send app notifications in rumahl OS: declare the permission, call rumahl.notify, handle buttons, progress and emergency notifications, and debug failures.
- [Save settings and secrets](https://rumahl.dev/docs/settings-secrets/): How to declare app settings, persist values per installation, store write-only API secrets and read them back safely in rumahl OS.
- [Call a service over HTTP](https://rumahl.dev/docs/network-requests/): How to call a local or remote HTTP service from a rumahl OS web app with the brokered network client, consent, stored secrets and safe error handling.
- [Share data between apps](https://rumahl.dev/docs/app-to-app/): How to provide and invoke a capability between two rumahl OS apps through the platform bridge, with manifest declarations, result handling and denial cases.
- [Personal files](https://rumahl.dev/docs/personal-files/): Let a rumahl OS app read or write personal files the user explicitly picks: permissions, grants, bridge methods, base64 limits and container file pickers.
- [Weather warnings](https://rumahl.dev/docs/weather-warnings/): Register an app as a rumahl OS weather-warning source, publish bounded warnings over the bridge and HTTP API, handle test warnings, expiry and clearing.
- [Diagnostics, badges and permission prompts](https://rumahl.dev/docs/app-diagnostics/): Use os.diagnostics, os.badge.set and os.permissions.request from a rumahl OS app, and inspect app operations, logs, environment and runtime controls through the platform API.

## Reference

- [Reference hub](https://rumahl.dev/docs/reference/): Look up rumahl OS bridge methods, permissions, HTTP API routes, manifest fields, limits and error codes from one reference page.
- [Permissions and capabilities](https://rumahl.dev/docs/permissions/): Permission scopes, the OS permission catalog, grants, consent prompts, bridge capabilities and app-to-app communication in rumahl OS.
- [API reference](https://rumahl.dev/docs/api/): The current rumahl OS HTTP route catalog: shell, system, apps, files, consent, streams, store, warnings, admin, recovery, OIDC and the bridge.
- [HTTP API guide](https://rumahl.dev/docs/api-guide/): How to call the rumahl OS HTTP API: sessions, origin checks, request bodies, response shapes, limits, errors and complete examples for apps, settings, capabilities and the store.
- [Bridge SDK reference](https://rumahl.dev/docs/bridge-reference/): The complete rumahl.bridge.v1 app-side contract: handshake, methods, types, settings, network requests, capability providers and error handling.
- [Shell events](https://rumahl.dev/docs/shell-events/): The rumahl OS shell WebSocket event stream: authentication, event kinds, bounds, reconnect rules and the app-bridge event difference.
- [SDKs and npm packages](https://rumahl.dev/docs/sdks/): The published npm packages for rumahl OS: @rumahl/ui, @rumahl/bridge-client and @rumahl/contracts, plus the workspace packages and package CLI.
- [Versions and compatibility](https://rumahl.dev/docs/versioning/): The versioned contracts in rumahl OS: package format, bridge protocol, store index, API response versions, app identity and the current compatibility policy.

## Stores

- [Stores](https://rumahl.dev/docs/stores/): Build a store source from a GitHub repository, run a community or private homelab store with apps, themes and packages, add an optional storefront, publish signed apps and understand the shared OS Store frontend and trust rules.
- [Stores, the public store and custom sources](https://rumahl.dev/docs/store/): Understand the public store at store.rumahl.com, its catalog API and GitHub package source, plus custom store sources and storefronts.
- [Build your own community or private store](https://rumahl.dev/docs/community-store/): Turn a GitHub repository into a working rumahl Community Store or private homelab store: store.json, packages, themes, optional storefront, community curation and two separate security pipelines.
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
- [Project status](https://rumahl.dev/docs/status/): rumahl OS 1.0.65 status: what works today on the development image, what still needs physical hardware acceptance and what is missing for a public release.
- [Architecture](https://rumahl.dev/docs/architecture/): The platform invariants, repository boundaries and request path from the OS shell to the Rust domain core.
- [Device setup and network](https://rumahl.dev/docs/device-setup/): Set up a flashed rumahl OS device: UEFI disk image, first boot, the five-step web setup wizard, Linux console accounts, persistent networking, HTTP/HTTPS and recovery.
- [Identity and OpenID Connect](https://rumahl.dev/docs/identity/): Local accounts, sessions, the OpenID Provider and consent for installed applications.
- [Secrets and storage](https://rumahl.dev/docs/secrets/): How app secrets are sealed at rest, delivered to the runtime and kept out of logs, bundles and the frontend.
- [Storage and updates](https://rumahl.dev/docs/storage-updates/): Volumes, the 20 GiB auto-growing data partition, storage budgets and warnings, schema backup, signed A/B system updates, rollback and the boot menu.
- [Shell and UI contracts](https://rumahl.dev/docs/shell-ui/): One address, three presentations, route ownership, shell snapshots, preferences and theme contracts.
- [Testing and release](https://rumahl.dev/docs/testing/): The frontend, Rust, browser, shell and Buildroot checks expected before shipping a rumahl change.
- [Troubleshooting](https://rumahl.dev/docs/troubleshooting/): Diagnose package import, app launch, bridge, store source, certificate, network consent and settings failures in rumahl OS.

## Full text

- [llms-full.txt](https://rumahl.dev/llms-full.txt)
