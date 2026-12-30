import {recoverBacklog} from '../../src/index.js';
const form=document.getElementById('form'),result=document.getElementById('result');
function render(){
  try{
    const data=new FormData(form), budget=Number(data.get('budget'));
    const plan=recoverBacklog({startDate:data.get('date'),dailyBudget:budget,backlogs:[{id:'sample',sourceMinutes:Number(data.get('source')),speed:Number(data.get('speed')),dailyLimit:budget}]});
    result.textContent=plan.sessions.map(s=>s.date+': '+s.minutes+' minutes').join('\n')+'\nUnallocated: '+plan.unallocated+' minutes';
  }catch(error){result.textContent='Invalid input: '+error.message;}
}
form.addEventListener('submit',event=>{event.preventDefault();render()});render();
