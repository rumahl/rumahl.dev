# rumahl.dev

> Developer documentation and API reference for rumahl OS, a local-first open-source platform for home apps and services.

Canonical site: https://rumahl.dev/
Documentation: https://rumahl.dev/docs/
API reference: https://rumahl.dev/docs/api/

- [Documentation](https://rumahl.dev/docs/): Developer documentation for rumahl OS: build apps, publish a store, author a theme, connect services and use the platform APIs.
- [Apps](https://rumahl.dev/docs/apps/): Build, package, host and connect apps for rumahl OS: signed web packages, the bridge, permissions, settings and local services.
- [Stores](https://rumahl.dev/docs/stores/): Build a store source, add a custom storefront, publish signed apps and understand the shared OS Store frontend and trust rules.
- [Themes](https://rumahl.dev/docs/themes/): Author, package and install RUI themes for rumahl OS: the data contract, token roles, ports, parameters and safe code.
- [Platform](https://rumahl.dev/docs/platform/): The rumahl OS platform: architecture, local identity, themes, secrets, storage, shell contracts and release checks.
- [Local setup](https://rumahl.dev/docs/quickstart/): Install the rumahl OS developer environment, trust the local certificate and open your first local session.
- [Architecture](https://rumahl.dev/docs/architecture/): The platform invariants, repository boundaries and request path from the OS shell to the Rust domain core.
- [Build your first app](https://rumahl.dev/docs/build-an-app/): A complete guide to packaging, signing, importing and launching a web app on rumahl OS.
- [App packages and manifest](https://rumahl.dev/docs/app-packages/): The signed app package, manifest fields, runtime kinds, settings, permissions and the signing CLI.
- [Hosting and bridge](https://rumahl.dev/docs/app-hosting/): Catalog, launch authority, isolated app origins, leases, the rumahl.bridge.v1 protocol and capability channels.
- [App lifecycle and data](https://rumahl.dev/docs/app-lifecycle/): The durable install and uninstall journal, app databases, secrets, OIDC registration and crash recovery.
- [Connect a service](https://rumahl.dev/docs/integrations/): Integration levels, connector bundles, brokered network access and OpenID Connect for local services.
- [Permissions and capabilities](https://rumahl.dev/docs/permissions/): Permission scopes, grants, the OS catalog, bridge capabilities and app-to-app communication through the platform.
- [Identity and OpenID Connect](https://rumahl.dev/docs/identity/): Local accounts, sessions, the OpenID Provider and consent for installed applications.
- [Create a theme](https://rumahl.dev/docs/themes/authoring/): Author, package and install a rumahl UI theme: tokens, modes, parameters, CSS, safe code and validation.
- [Theme tokens and parameters](https://rumahl.dev/docs/themes/tokens/): The complete RUI theme token and parameter contract: colour, material, shape, motion, typography, modes, variants and control kinds.
- [Theme packages and install](https://rumahl.dev/docs/themes/packages/): Package, validate and install an RUI theme: theme.json, ZIP layout, styles.css, code trust, previews, uninstall and troubleshooting.
- [Secrets and storage](https://rumahl.dev/docs/secrets/): How app secrets are sealed at rest, delivered to the runtime and kept out of logs, bundles and the frontend.
- [Storage and updates](https://rumahl.dev/docs/storage-updates/): Volumes, private state, schema safety and the current boundary around system updates.
- [Runtime kinds](https://rumahl.dev/docs/runtime-kinds/): What web, container and native apps can do today, what the package contract requires and where the current implementation stops.
- [Shell and UI contracts](https://rumahl.dev/docs/shell-ui/): One address, two presentations, route ownership, shell snapshots, preferences and theme contracts.
- [Testing and release](https://rumahl.dev/docs/testing/): The frontend, Rust, browser, shell and Buildroot checks expected before shipping a rumahl change.
- [Build your own store](https://rumahl.dev/docs/store/): Understand the three store types, publish an index from HTTPS or GitHub, design the common storefront metadata and add a custom frontend within the store guidelines.
- [Build a custom storefront](https://rumahl.dev/docs/storefront/): Build an external storefront website for a rumahl store source: read the public index, present signed packages honestly and send users to the common OS Store for installation.
- [Store guidelines](https://rumahl.dev/docs/store-guidelines/): The rules every rumahl store source and every custom storefront must follow: one OS frontend, signed packages, truthful metadata, clear identity, accessibility, privacy and support.
- [A complete store source](https://rumahl.dev/docs/store-example/): An end-to-end example of a rumahl store repository: signed packages, store.json, package documents, a static storefront and a GitHub Pages deployment.
- [Publish an app](https://rumahl.dev/docs/publish/): Prepare a signed package, create the store package document and publish app metadata for a rumahl store source.
- [Review and release](https://rumahl.dev/docs/review/): A practical preflight review for signed rumahl apps and store listings: automated verification, manual QA, permission justification, security, accessibility, release and revocation.
- [Certification and trust](https://rumahl.dev/docs/certification/): What package signatures, publisher identity, source trust and install review actually prove — and what is not yet a certification program.
- [API reference](https://rumahl.dev/docs/api/): The current rumahl OS route catalog: shell, apps, files, streams, consent, admin, recovery, OIDC and the bridge.
- [HTTP API guide](https://rumahl.dev/docs/api-guide/): How to call the rumahl OS HTTP API: sessions, origin checks, request bodies, response shapes, limits, errors and complete examples for apps, settings, capabilities and the store.
- [Bridge SDK reference](https://rumahl.dev/docs/bridge-reference/): The complete rumahl.bridge.v1 app-side contract: handshake, methods, types, settings, network requests, capability providers and error handling.
- [SDKs and tools](https://rumahl.dev/docs/sdks/): The RUI component package, bridge client, contracts, shell workspace and package CLI available to rumahl developers.
- [Troubleshooting](https://rumahl.dev/docs/troubleshooting/): Diagnose package import, app launch, bridge, store source, certificate, network consent and settings failures in rumahl OS.
- [Versions and compatibility](https://rumahl.dev/docs/versioning/): The versioned contracts in rumahl OS: package format, bridge protocol, store index, API response versions, app identity and the current compatibility policy.
- [Documentation changelog](https://rumahl.dev/docs/changelog/): Recent changes to the rumahl developer documentation, the store guides, the API reference and the site itself.
- [Contributing](https://rumahl.dev/docs/contributing/): How to prepare a focused change, run the checks, sign off commits and review documentation against the implementation.

The project is in active development. No public signed hardware installer, general app catalog or stable update channel is available yet. API routes and authorization are described in the API reference.
