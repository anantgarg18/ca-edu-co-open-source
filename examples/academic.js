import {recoverBacklog,calculateAcademic} from '../src/index.js';
const plan=recoverBacklog({startDate:'2027-01-04',examDate:'2027-01-09',dailyBudget:90,backlogs:[{id:'topic-a',sourceMinutes:360,speed:1.5,dailyLimit:60},{id:'topic-b',sourceMinutes:180,dailyLimit:45}],existing:[{date:'2027-01-04',kind:'planned',minutes:30,bookingId:'sample-1',backlogId:'topic-a'}]});
console.log(JSON.stringify({plan,calculation:calculateAcademic('break-even-units',[10000,40])},null,2));
