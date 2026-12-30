# CA Edu Co. Open Source

The official public software initiative of [CA Edu Co.](https://ca-edu-co.netlify.app), an independent educational platform for CA Foundation and Intermediate preparation.

## Learning Core 0.3.1

Dependency-free, offline JavaScript primitives for educational applications: study planning, spaced revision, assessment summaries, chapter-progress metrics, backlog recovery and five general numerical calculators, deterministic concept retrieval and source-preserving note annotation.

```sh
git clone https://github.com/anantgarg18/ca-edu-co-open-source.git
cd ca-edu-co-open-source
npm test
npm run example
npm run example:academic
npm run example:knowledge
```

For a downloadable, single-file offline lab and local npm package, open the latest successful [CI run](https://github.com/anantgarg18/ca-edu-co-open-source/actions) and download its distribution artifact while available, or run `npm run build:distribution` from a clean checkout with an empty `dist` folder. The lab does not need a local server. GitHub Pages landing source is ready; hosting requires the repository owner's Pages setting.

Node.js 20+; no installation of runtime dependencies, account, API key or paid service required.

```js
import { planStudy, nextReview } from './src/index.js';
const result = planStudy({
  days: [{date:'2027-01-04', available:[{start:360,end:540}], budget:120}],
  tasks: [{id:'practice',minutes:90,deadline:'2027-01-04'}]
});
const review = nextReview({date:'2027-01-04',recalled:true});
```

- [Accessibility](docs/ACCESSIBILITY.md) · [Adoption pilot](docs/ADOPTION.md) · [Project evidence](docs/PROJECT-EVIDENCE.md)
- [First contribution](docs/ONBOARDING.md) · [Verification](docs/VERIFICATION.md) · [Release process](docs/RELEASE.md)
- [Integration guide and local browser demo](docs/INTEGRATION.md)
- [API and limitations](docs/API.md)
- [Project history and provenance](PROJECT-HISTORY.md)
- [Architecture and production separation](ARCHITECTURE.md)
- [Roadmap](ROADMAP.md)
- [Maintainer](MAINTAINER.md)
- [Impact evidence](IMPACT.md)
- [Contributing](CONTRIBUTING.md) and [security](SECURITY.md)

The production website began development in December 2026; this public repository began on 30 December 2026. The toolkit is an independently usable release and has not yet been integrated into the live website. The revision metrics module adapts selected pure computations from the earlier application; the main planning primitives are standalone implementations inspired by its workflows. Backlog recovery, structured numerical calculators, concept retrieval and note annotation adapt additional V3 computations without application-specific storage or knowledge content. No private Git history, student data, production configuration or third-party study materials are included. Independent project, not affiliated with ICAI.

The MIT licence applies to this public repository, not to the private production repository or the CA Edu Co. brand. Public contributions never automatically deploy to the live website.
