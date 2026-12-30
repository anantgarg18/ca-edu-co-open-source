# Release and distribution

Learning Core 0.3.1: verify the exact public commit passes npm test, npm run build:distribution, npm run test:browser, and all three examples. Build only from the public repository. Inspect the diff for private data and rights-restricted material. No production deployment or registry publishing.

The distribution script checks package file allowlists, emits a versioned npm tarball, a single-file offline lab with SHA-256 CSP hashes, LICENSE, QUICKSTART.txt and SHA256SUMS. Run from a clean checkout with an empty dist folder. The offline lab works by opening the HTML file; optional links navigate externally only when clicked. CI uploads the versioned files for successful main pushes only, with finite retention; it never publishes to a registry, creates tags or deploys. GitHub may require sign-in to download artifacts.

Permanent release: after verifying CI, open GitHub Releases > Draft a new release, create tag v0.3.1 targeting the verified public commit, use the changelog, attach the verified tarball, offline HTML, LICENSE, QUICKSTART and SHA256SUMS from the CI artifact. Review before publishing. This owner action is separate from preparing a distribution. The npm package remains marked private to prevent accidental registry publication; the MIT-licensed package can be installed locally.

Optional free public Pages demo: public repository Settings > Pages > Deploy from a branch > main > / (root) > Save. The root landing page and example lab are ready; .nojekyll keeps the static structure. Check the published URL only after GitHub confirms the deployment. Do not enable Pages or change hosting in the private repository.

Use reviewed pull requests and read-only CI; never create an automatic public-to-production update path.
