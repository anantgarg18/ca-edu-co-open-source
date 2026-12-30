// Standalone learning primitives. No I/O, accounts, storage or dependencies.
const DAY = 86400000;
const integer = (n, min, max, label) => {
  if (!Number.isSafeInteger(n) || n < min || n > max) throw new RangeError(label);
  return n;
};
function dayMs(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new RangeError('Expected YYYY-MM-DD');
  const t = Date.parse(s + 'T00:00:00Z');
  if (!Number.isFinite(t) || new Date(t).toISOString().slice(0,10) !== s) throw new RangeError('Invalid calendar date');
  return t;
}
function iso(t) {
  const s = new Date(t).toISOString().split('T')[0];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new RangeError('Date out of range');
  return s;
}
function range(w) {
  if (!w || typeof w !== 'object') throw new TypeError('Invalid time interval');
  const start = integer(w.start, 0, 1439, 'start minute');
  const end = integer(w.end, 1, 1440, 'end minute');
  if (end <= start) throw new RangeError('Interval must have positive duration');
  return {start,end};
}
function merge(items) {
  const out = [];
  for (const x of items.map(range).sort((a,b)=>a.start-b.start || a.end-b.end)) {
    const last = out.at(-1);
    if (last && x.start <= last.end) last.end = Math.max(last.end,x.end);
    else out.push({...x});
  }
  return out;
}
/** Subtract blocked intervals from available intervals in local clock minutes. */
export function freeWindows(available, blocked = []) {
  const busy = merge(blocked), result=[];
  for (const w of merge(available)) {
    let start=w.start;
    for (const b of busy) {
      if(b.end<=start) continue;
      if(b.start>=w.end) break;
      if(b.start>start) result.push({start,end:Math.min(b.start,w.end)});
      start=Math.max(start,b.end);
      if(start>=w.end) break;
    }
    if(start<w.end) result.push({start,end:w.end});
  }
  return result;
}
/** Deterministic greedy planner: earliest deadline, then priority, then input order. */
export function planStudy({days, tasks, maxSession=50, breakMinutes=10}) {
  integer(maxSession,1,1440,'maxSession'); integer(breakMinutes,0,1440,'breakMinutes');
  if (!Array.isArray(days)||!Array.isArray(tasks)) throw new TypeError('days and tasks must be arrays');
  if(days.length>366 || tasks.length>1000) throw new RangeError('Planning horizon/task count exceeded');
  const ids=new Set(), dates=new Set();
  const queue=tasks.map((t,i)=>{
    if(typeof t.id!=='string'||!t.id.trim()||ids.has(t.id)) throw new TypeError('Unique non-empty task id required');
    ids.add(t.id);
    return {id:t.id,remaining:integer(t.minutes,1,1000000,'task minutes'),deadline:t.deadline==null?Infinity:dayMs(t.deadline),priority:integer(t.priority??0,0,100,'priority'),i};
  }).sort((a,b)=> (a.deadline===b.deadline?0:a.deadline<b.deadline?-1:1)||b.priority-a.priority||a.i-b.i);
  const calendar=days.map(d=>{
    const date=dayMs(d.date); if(dates.has(date)) throw new RangeError('Duplicate day'); dates.add(date);
    return {date,windows:freeWindows(d.available,d.blocked??[]),budget:integer(d.budget??1440,0,1440,'daily budget')};
  }).sort((a,b)=>a.date-b.date);
  const sessions=[];
  for(const d of calendar) {
    let budget=d.budget;
    let nextStart=0;
    for(const w of d.windows){
      let start=Math.max(w.start,nextStart);
      while(start<w.end&&budget>0){
        const t=queue.find(x=>x.remaining>0&&x.deadline>=d.date);
        if(!t) break;
        const duration=Math.min(w.end-start,budget,maxSession,t.remaining);
        sessions.push({date:iso(d.date),taskId:t.id,start,end:start+duration,minutes:duration});
        t.remaining-=duration; budget-=duration;
        nextStart=start+duration+breakMinutes; start=nextStart;
      }
    }
  }
  return {sessions, unallocated:queue.filter(t=>t.remaining>0).sort((a,b)=>a.i-b.i).map(t=>({taskId:t.id,minutes:t.remaining}))};
}
/** Simple interval-based revision policy; missed recall resets the interval. */
export function nextReview({date,stage=0,recalled,intervals=[1,3,7,14,30,60]}) {
  const t=dayMs(date);
  if(!Array.isArray(intervals)||!intervals.length||intervals.length>100) throw new RangeError('Invalid intervals');
  intervals.forEach(n=>integer(n,1,3650,'interval days'));
  if(intervals.some((n,i)=>i>0&&n<intervals[i-1])) throw new RangeError('Intervals must be nondecreasing');
  integer(stage,0,intervals.length-1,'revision stage');
  if(typeof recalled!=='boolean') throw new TypeError('recalled must be boolean');
  const index=recalled?stage:0;
  return {due:iso(t+intervals[index]*DAY),stage:recalled?Math.min(stage+1,intervals.length-1):0,intervalDays:intervals[index]};
}
/** Weighted score based only on attempted, explicitly supplied assessments. */
export function assessmentSummary(records) {
  if(!Array.isArray(records)) throw new TypeError('Expected assessment array');
  let earned=0,possible=0;
  for(const r of records){
    if(!Number.isFinite(r.earned)||!Number.isFinite(r.possible)||r.possible<=0||r.earned<0||r.earned>r.possible) throw new RangeError('Invalid assessment score');
    earned+=r.earned; possible+=r.possible;
    if(!Number.isFinite(earned)||!Number.isFinite(possible)) throw new RangeError('Assessment totals out of range');
  }
  return {attempts:records.length,earned,possible,percentage:possible===0?null:100*(earned/possible)};
}
export {chapterProgress, reviewCard} from './revision.js';

export {reservedStudyMinutes, remainingViewingMinutes, recoverBacklog} from './backlog.js';
export {calculateAcademic, calculatorNames} from './calculators.js';

export {searchConcepts} from './knowledge.js';
export {annotateNotes} from './notes.js';
