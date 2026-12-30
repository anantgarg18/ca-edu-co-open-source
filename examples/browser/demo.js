import {recoverBacklog,searchConcepts,annotateNotes} from '../../src/index.js';
import {concepts,aliases} from '../knowledge-data.js';
const $=id=>document.getElementById(id);
function bind(formId,resultId,render){
  const form=$(formId),result=$(resultId);
  const run=()=>{try{render(new FormData(form),result)}catch(error){result.textContent='Invalid input: '+error.message;if(formId==='notes')$('note-result').replaceChildren();}};
  form.addEventListener('submit',event=>{event.preventDefault();run()});run();
}
bind('form','result',(data,result)=>{
  const budget=Number(data.get('budget'));
  const plan=recoverBacklog({startDate:data.get('date'),dailyBudget:budget,backlogs:[{id:'sample',sourceMinutes:Number(data.get('source')),speed:Number(data.get('speed')),dailyLimit:budget}]});
  result.textContent=plan.sessions.map(s=>s.date+': '+s.minutes+' minutes').join('\n')+'\nUnallocated: '+plan.unallocated+' minutes';
});
bind('lookup','matches',(data,result)=>{
  const subject=data.get('subject')||undefined;
  const hits=searchConcepts({query:data.get('query'),entries:concepts,aliases,subject});
  result.textContent=hits.status==='no-match'?'No matching concept in the sample corpus.':hits.results.map(h=>h.term+' — '+h.definition+'\nSource: '+h.source).join('\n\n');
});
bind('notes','note-status',(data,status)=>{
  const notes=annotateNotes(data.get('text'),{literal:data.has('literal')});
  const target=$('note-result');target.replaceChildren();
  for(const row of notes.lines){
    const node=document.createElement('div');node.className='note-line '+row.kind;
    let pos=0;
    for(const h of row.highlights){
      node.append(document.createTextNode(row.raw.slice(pos,h.start)));
      const mark=document.createElement('mark');mark.className=h.kind;mark.textContent=h.text;node.append(mark);pos=h.end;
    }
    node.append(document.createTextNode(row.raw.slice(pos)));target.append(node);
  }
  status.textContent=notes.wordCount+' words · '+notes.highlightCount+' highlighted terms';
});
