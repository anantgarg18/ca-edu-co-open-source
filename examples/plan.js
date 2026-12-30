import {planStudy,nextReview,chapterProgress} from '../src/index.js';
const result = planStudy({days:[{date:'2027-01-04',available:[{start:360,end:540}],blocked:[{start:420,end:450}],budget:120}],tasks:[{id:'practice',minutes:90,deadline:'2027-01-04',priority:2}]});
console.log(JSON.stringify({plan:result,review:nextReview({date:'2027-01-04',recalled:true}),progress:chapterProgress([{done:true},{done:false}])},null,2));
