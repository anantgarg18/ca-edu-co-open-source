# Integration guide

Use the library without an account or paid API. Clone the repository, run Node 20+ and `npm test`, then `npm run example` and `npm run example:academic`. Import from src/index.js in a JavaScript application or serve the folder with a local static server for the browser demo at examples/browser/index.html (e.g. python3 -m http.server 8000 --bind 127.0.0.1). Do not run a public server containing private files.

## Example workflow

1. Convert outstanding lecture duration to viewing minutes with remainingViewingMinutes.
2. Pass fictional IDs and explicit daily budgets to recoverBacklog. Supply existing planned or recorded study minutes and link matching records with bookingId.
3. Present proposed additional sessions and unallocated work. Obtain the learner's approval before saving anything in the calling application.
4. Use planStudy when exact clock windows are needed. recoverBacklog returns date-level budgets, not clock positions.
5. Use calculateAcademic for a structured numerical calculation; show its formula and assumptions, not an invented syllabus answer.

See the runnable examples for synthetic inputs. No telemetry or production access. Keep actual learner data in your own application under your own consent, retention and security controls.

## Feedback

If you try the library, report a reproducible use case, expected and observed result, Node/browser version and a fictional minimal example in GitHub Issues. Optional public links to integrations are welcome, not required. Do not submit student data or credentials. We welcome substantive fixes, documentation and independent examples; no request for stars or artificial engagement.

## Knowledge and notes lab

Run npm run example:knowledge and open the local browser lab to try concept retrieval and note annotation. Supply only rights-cleared, synthetic entries and test exact/no-match/ambiguous queries. Treat returned source labels as caller-supplied metadata. Preserve notes by using raw text and offsets; render with textContent, not innerHTML. See docs/ONBOARDING.md and docs/VERIFICATION.md.

## Offline distribution

Run npm run build:distribution with an empty dist folder or download the successful public CI distribution artifact. Extract it, verify SHA256SUMS and open the offline HTML directly; no local server is needed. Developers can install the included tarball in a separate project using npm install /path/to/file.tgz; no npm registry publication is needed. Use fictional data in the demonstration. See docs/RELEASE.md and docs/ACCESSIBILITY.md.
