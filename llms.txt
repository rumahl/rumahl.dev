# rumahl.dev

> Developer documentation and API reference for rumahl OS, a local-first open-source platform for home apps and services.

Canonical site: https://rumahl.dev/
Documentation: https://rumahl.dev/docs/
API reference: https://rumahl.dev/docs/api/

- [Documentation](https://rumahl.dev/docs/): Guides for building apps, connecting services and working with the rumahl OS platform APIs.
- [Local setup](https://rumahl.dev/docs/quickstart/): Install the rumahl OS developer environment, trust the local certificate and open your first local session.
- [Architecture](https://rumahl.dev/docs/architecture/): The platform invariants, repository boundaries and request path from the OS shell to the Rust domain core.
- [Build your first app](https://rumahl.dev/docs/build-an-app/): A complete guide to packaging, signing, importing and launching a web app on rumahl OS.
- [App packages and manifest](https://rumahl.dev/docs/app-packages/): The signed app package, manifest fields, runtime kinds, settings, permissions and the signing CLI.
- [Hosting and bridge](https://rumahl.dev/docs/app-hosting/): Catalog, launch authority, isolated app origins, leases, the rumahl.bridge.v1 protocol and capability channels.
- [App lifecycle and data](https://rumahl.dev/docs/app-lifecycle/): The durable install and uninstall journal, app databases, secrets, OIDC registration and crash recovery.
- [Connect a service](https://rumahl.dev/docs/integrations/): Integration levels, connector bundles, brokered network access and OpenID Connect for local services.
- [Permissions and capabilities](https://rumahl.dev/docs/permissions/): Permission scopes, grants, the OS catalog, bridge capabilities and app-to-app communication through the platform.
- [Identity and OpenID Connect](https://rumahl.dev/docs/identity/): Local accounts, sessions, the OpenID Provider and consent for installed applications.
- [Create a theme](https://rumahl.dev/docs/themes/): Author, package and install a rumahl UI theme: tokens, modes, parameters, CSS, safe code and validation.
- [Secrets and storage](https://rumahl.dev/docs/secrets/): How app secrets are sealed at rest, delivered to the runtime and kept out of logs, bundles and the frontend.
- [Storage and updates](https://rumahl.dev/docs/storage-updates/): Volumes, private state, schema safety and the current boundary around system updates.
- [Runtime kinds](https://rumahl.dev/docs/runtime-kinds/): What web, container and native apps can do today, what the package contract requires and where the current implementation stops.
- [Shell and UI contracts](https://rumahl.dev/docs/shell-ui/): One address, two presentations, route ownership, shell snapshots, preferences and theme contracts.
- [Testing and release](https://rumahl.dev/docs/testing/): The frontend, Rust, browser, shell and Buildroot checks expected before shipping a rumahl change.
- [Build your own store](https://rumahl.dev/docs/store/): Understand the three store types, publish an index from HTTPS or GitHub, design the common storefront metadata and add a custom frontend within the store guidelines.
- [Publish an app](https://rumahl.dev/docs/publish/): Prepare a signed package, create the store package document and publish app metadata for a rumahl store source.
- [Certification and trust](https://rumahl.dev/docs/certification/): What package signatures, publisher identity, source trust and install review actually prove — and what is not yet a certification program.
- [API reference](https://rumahl.dev/docs/api/): The current rumahl OS route catalog: shell, apps, files, streams, consent, admin, recovery, OIDC and the bridge.
- [SDKs and tools](https://rumahl.dev/docs/sdks/): The RUI component package, bridge client, contracts, shell workspace and package CLI available to rumahl developers.
- [Contributing](https://rumahl.dev/docs/contributing/): How to prepare a focused change, run the checks, sign off commits and review documentation against the implementation.

The project is in active development. No public signed hardware installer, general app catalog or stable update channel is available yet. API routes and authorization are described in the API reference.
