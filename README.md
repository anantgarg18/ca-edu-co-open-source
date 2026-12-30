# CA Edu Co. Open Source

The official public software initiative of [CA Edu Co.](https://ca-edu-co.netlify.app), an independent educational platform for CA Foundation and Intermediate preparation.

## Learning Core 0.1.0

Dependency-free, offline JavaScript primitives for educational applications: study planning, spaced revision, assessment summaries and chapter-progress metrics.

```sh
git clone https://github.com/anantgarg18/ca-edu-co-open-source.git
cd ca-edu-co-open-source
npm test
npm run example
```

Node.js 20+; no installation of runtime dependencies, account, API key or paid service required.

```js
import { planStudy, nextReview } from './src/index.js';
const result = planStudy({
  days: [{date:'2027-01-04', available:[{start:360,end:540}], budget:120}],
  tasks: [{id:'practice',minutes:90,deadline:'2027-01-04'}]
});
const review = nextReview({date:'2027-01-04',recalled:true});
```

- [API and limitations](docs/API.md)
- [Project history and provenance](PROJECT-HISTORY.md)
- [Architecture and production separation](ARCHITECTURE.md)
- [Roadmap](ROADMAP.md)
- [Maintainer](MAINTAINER.md)
- [Impact evidence](IMPACT.md)
- [Contributing](CONTRIBUTING.md) and [security](SECURITY.md)

The production website began development in December 2026; this public repository began on 30 December 2026. The toolkit is an independently usable release and has not yet been integrated into the live website. The revision metrics module adapts selected pure computations from the earlier application; the main planning primitives are standalone implementations inspired by its workflows. No private Git history, student data, production configuration or third-party study materials are included. Independent project, not affiliated with ICAI.

The MIT licence applies to this public repository, not to the private production repository or the CA Edu Co. brand. Public contributions never automatically deploy to the live website.
