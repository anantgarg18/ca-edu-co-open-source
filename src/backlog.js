// Adapted from CA Edu Co. V3 revision-desk recovery and linked booking accounting.
// No account, storage, UI, production configuration or network integration.
const DAY=86400000;
function date(s){
  if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))throw new RangeError('Expected ISO date');
  const t=Date.parse(s+'T00:00:00Z');
  if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==s)throw new RangeError('Invalid date');
  return t;
}
function int(n,min,max){if(!Number.isSafeInteger(n)||n<min||n>max)throw new RangeError('Invalid integer');return n;}
function id(s){if(typeof s!=='string'||!s.trim()||s.length>200)throw new TypeError('Invalid id');return s;}
function records(rows){
  if(!Array.isArray(rows)||rows.length>20000)throw new RangeError('Invalid records');
  return rows.map(r=>{
    if(!r||!['planned','actual'].includes(r.kind))throw new TypeError('Invalid record kind');
    return {date:date(r.date),kind:r.kind,minutes:int(r.minutes,0,1440),bookingId:r.bookingId==null?null:id(r.bookingId),backlogId:r.backlogId==null?null:id(r.backlogId),done:r.done===true};
  });
}
function total(rows){
  const linked=new Map();let minutes=0;
  for(const r of rows){
    if(r.bookingId===null){minutes+=r.minutes;continue;}
    const g=linked.get(r.bookingId)||{planned:0,actual:0};
    g[r.kind]+=r.minutes;linked.set(r.bookingId,g);
  }
  for(const g of linked.values())minutes+=Math.max(g.planned,g.actual);
  return minutes;
}
/** One day's reservation is max(plan, recording) per link, plus unlinked minutes. */
export function reservedStudyMinutes(rows){
  const groups=new Map();
  for(const r of records(rows)){const list=groups.get(r.date)||[];list.push(r);groups.set(r.date,list);}
  return [...groups.values()].reduce((sum,list)=>sum+total(list),0);
}
/** Remaining viewing minutes at a playback multiplier. Source minutes are not viewing minutes. */
export function remainingViewingMinutes({sourceMinutes,completedSourceMinutes=0,speed=1}){
  int(sourceMinutes,0,10000000);int(completedSourceMinutes,0,sourceMinutes);
  if(typeof speed!=='number'||!Number.isFinite(speed)||speed<0.25||speed>4)throw new RangeError('Playback speed must be 0.25–4');
  const result=(sourceMinutes-completedSourceMinutes)/speed;
  return Math.max(0, Math.ceil(result-1e-9));
}
/** Propose additional backlog minutes without modifying existing reservations. */
export function recoverBacklog({startDate,examDate,days=7,dailyBudget,minimumSession=15,backlogs,existing=[]}){
  const start=date(startDate),exam=examDate==null?Infinity:date(examDate);
  int(days,1,90);int(dailyBudget,0,1440);int(minimumSession,1,1440);
  if(!Array.isArray(backlogs)||backlogs.length>1000)throw new RangeError('Invalid backlogs');
  const ids=new Set();
  const queue=backlogs.map(b=>{
    const key=id(b.id);if(ids.has(key))throw new RangeError('Duplicate backlog id');ids.add(key);
    const required=remainingViewingMinutes(b);
    return {id:key,required,left:required,limit:int(b.dailyLimit,0,1440),credited:0,allocated:0};
  });
  const rows=records(existing), perDay=new Map(), credits=new Map(), creditedLinks=new Set();
  const byId=new Map(queue.map(b=>[b.id,b]));
  for(const r of rows){
    if(r.date<start||r.date>=exam||r.date>=start+days*DAY)continue;
    const list=perDay.get(r.date)||[];list.push(r);perDay.set(r.date,list);
    if(r.kind!=='planned'||r.done||!byId.has(r.backlogId))continue;
    // Credit an existing planned booking at most once per date. Distinct
    // unlinked rows are distinct commitments; callers must deduplicate inputs.
    const key=r.bookingId===null?null:JSON.stringify([r.date,r.bookingId]);
    if(key!==null&&creditedLinks.has(key))continue;
    if(key!==null)creditedLinks.add(key);
    const b=byId.get(r.backlogId), usedKey=JSON.stringify([r.date,b.id]);
    const credited=Math.min(r.minutes,b.left);
    b.left-=credited;b.credited+=credited;
    credits.set(usedKey,(credits.get(usedKey)||0)+r.minutes);
  }
  const sessions=[];
  for(let i=0;i<days&&start+i*DAY<exam;i++){
    const time=start+i*DAY,iso=new Date(time).toISOString().slice(0,10);date(iso);
    let free=Math.max(0,dailyBudget-total(perDay.get(time)||[]));
    for(let j=0;j<queue.length&&free>0;j++){
      const b=queue[(i+j)%queue.length];
      const amount=Math.min(free,b.left,Math.max(0,b.limit-(credits.get(JSON.stringify([time,b.id]))||0)));
      if(amount<minimumSession)continue;
      sessions.push({date:iso,backlogId:b.id,minutes:amount});
      b.left-=amount;b.allocated+=amount;free-=amount;
    }
  }
  return {sessions,backlogs:queue.map(b=>({id:b.id,required:b.required,credited:b.credited,allocated:b.allocated,unallocated:b.left})),unallocated:queue.reduce((sum,b)=>sum+b.left,0)};
}
