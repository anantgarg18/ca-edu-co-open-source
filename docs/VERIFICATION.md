# Verification

Automated tests are reproducible checks, not an external audit. Use synthetic data only. The retrieval tests assert hand-specified expected matches, unknown-query refusal, ambiguity, filters, and source preservation. Annotation tests compare offsets against the original text, reconstruct exact input and check literal mode; the browser smoke test exercises the actual demo in local headless Chrome, including hostile-looking text rendered as text, with no production connection. Existing formula and scheduling tests remain in place.

Run npm test, npm run test:browser (set CHROME_BIN if needed), npm run check:package, npm run example, npm run example:academic, npm run example:knowledge. Record commit and CI link when reporting results. Browser smoke is not comprehensive device or accessibility testing; independent academic verification and external integrations remain open.

For an independent contribution, choose a real minimal use case, calculate the expected result without importing Learning Core, then add a test comparing it with the library output. Report limitations and failed cases, not only successful results. See public issues for actual work items.
