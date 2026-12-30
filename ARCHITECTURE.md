# Architecture and boundaries

This repository is an independent, dependency-free JavaScript toolkit. All public examples use fictional data. Core functions accept inputs and return computed results; no network, authentication, storage, analytics, production configuration or deployments are required.

The private CA Edu Co. application and its production hosting/data services remain separate. There is no automatic public-to-production update path, shared credentials or deployment workflow in this repository. Public fork or pull-request permission does not grant write or administrative access. The maintainer reviews proposed changes; any future production adoption must be explicitly authorized, independently tested and performed from the private project. Never put production access tokens, student records, private histories or third-party study materials here.

CI uses a pinned checkout action, read-only contents permission, no persisted Git credentials and no secret-dependent or deployment steps. Repository rules and workflow permissions are separate GitHub settings and must be checked by the owner; this policy is not proof of enforced branch protection.

The release workflow produces only allowlisted public files and uploads artifacts on successful main pushes. The offline demo includes no external script/style, network connection or persistence; its content security policy uses build-time hashes. Public Pages hosting, if separately enabled by the owner, serves only the already-public repository and has no relationship to the production website.
