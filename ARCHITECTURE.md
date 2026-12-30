# Architecture and boundaries

This repository is an independent, dependency-free JavaScript toolkit. All public examples use fictional data. Core functions accept inputs and return computed results; no network, authentication, storage, analytics, production configuration or deployments are required.

The private CA Edu Co. application and its production hosting/data services remain separate. There is no automatic public-to-production update path, shared credentials or deployment workflow in this repository. Public fork or pull-request permission does not grant write or administrative access. The maintainer reviews proposed changes; any future production adoption must be explicitly authorized, independently tested and performed from the private project. Never put production access tokens, student records, private histories or third-party study materials here.

CI uses a pinned checkout action, read-only contents permission, no persisted Git credentials and no secret-dependent or deployment steps. Repository rules and workflow permissions are separate GitHub settings and must be checked by the owner; this policy is not proof of enforced branch protection.
