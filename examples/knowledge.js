import {searchConcepts,annotateNotes} from '../src/index.js';
import {concepts,aliases} from './knowledge-data.js';
console.log(JSON.stringify({lookup:searchConcepts({query:'Explain BEP',entries:concepts,aliases}),notes:annotateNotes('# Revision\nContribution = Price − Variable cost\nReview only verified inputs.')},null,2));
