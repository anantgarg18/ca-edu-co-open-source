# Release process

Learning Core 0.3.0 is a versioned source candidate. Before creating a GitHub release, verify that the exact public commit passes npm test, npm run test:browser (Chrome required), npm run check:package and all three examples. Inspect the diff for secrets, private data and rights-restricted content. Review the public changelog and preserve the MIT licence. No deployment or registry publication is required.

From a clean checkout of the verified commit: run npm pack --ignore-scripts to create a versioned local tarball. npm run check:package checks the explicit package file allowlist. Use the GitHub Releases UI to create tag v0.3.0 on that verified commit, paste the 0.3.0 changelog section and optionally attach the tarball. A tag/release is not created by this document. The package is marked private to prevent accidental npm registry publication; that does not restrict the MIT-licensed source. Do not attach production files or credentials.

Use normal reviewed pull requests for subsequent changes. Never create a public-to-production deployment workflow.
