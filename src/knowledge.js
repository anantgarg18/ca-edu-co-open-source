// Adapted from the V3 offline tutor's keyword lookup, without its content.
// Explicit corpus, aliases and filters; retrieval only, not generated answers.
const STOP=new Set(['what','is','the','a','an','of','explain','define','meaning','difference','between','and','please','me','in','how','does','to','for']);
function text(value,max,label,optional=false){
  if(typeof value!=='string'||value.length>max||(!optional&&!value.trim()))throw new TypeError('Invalid '+label);
  return value;
}
const words=s=>s.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
const phrase=s=>words(s).join(' ');
const whole=(hay,needle)=>(' '+hay+' ').includes(' '+needle+' ');
export function searchConcepts({query,entries,subject,course,limit=5,aliases={}}){
  const q=text(query,1000,'query',true);
  if(!Array.isArray(entries)||entries.length>10000)throw new RangeError('Invalid corpus');
  if(!Number.isSafeInteger(limit)||limit<1||limit>50)throw new RangeError('Invalid limit');
  if(subject!==undefined)text(subject,200,'subject');
  if(course!==undefined)text(course,200,'course');
  if(!aliases||typeof aliases!=='object'||Array.isArray(aliases))throw new TypeError('Invalid aliases');
  const pairs=Object.entries(aliases);
  if(pairs.length>200)throw new RangeError('Too many aliases');
  const dictionary=new Map();
  for(const [k,v] of pairs){
    const key=words(text(k,100,'alias'));
    if(key.length!==1)throw new TypeError('Alias keys must be one word');
    const expanded=words(text(v,200,'alias value'));
    if(!expanded.length||dictionary.has(key[0]))throw new TypeError('Invalid or duplicate alias');
    dictionary.set(key[0],expanded);
  }
  const raw=words(q), expanded=raw.flatMap(w=>dictionary.get(w)||[w]);
  const meaningful=expanded.filter(w=>!STOP.has(w));
  const rawPhrase=raw.join(' '), expandedPhrase=expanded.join(' ');
  const ids=new Set(), matches=[];
  for(const entry of entries){
    if(!entry||typeof entry!=='object')throw new TypeError('Invalid concept');
    const id=text(entry.id,200,'id');if(ids.has(id))throw new RangeError('Duplicate concept id');ids.add(id);
    const term=text(entry.term,200,'term'), definition=text(entry.definition,8000,'definition');
    const cc=entry.course===undefined?'':text(entry.course,200,'course',true);
    const ss=entry.subject===undefined?'':text(entry.subject,200,'subject',true);
    const source=entry.source===undefined?'':text(entry.source,500,'source',true);
    const synonyms=entry.synonyms===undefined?[]:entry.synonyms;
    if(!Array.isArray(synonyms)||synonyms.length>20)throw new RangeError('Invalid synonyms');
    const labels=[term,...synonyms.map(s=>text(s,200,'synonym'))].map(phrase).filter(Boolean);
    if(!labels.length)throw new TypeError('Missing searchable term');
    if((subject!==undefined&&subject!==ss)||(course!==undefined&&course!==cc)||!meaningful.length)continue;
    let score=0, match='none';
    for(const label of labels){
      let rank=0, type='none';
      if(rawPhrase===label||expandedPhrase===label){rank=300;type='exact';}
      else if(whole(rawPhrase,label)||whole(expandedPhrase,label)){rank=200;type='phrase';}
      else if(meaningful.every(w=>whole(label,w))){rank=100;type='all-words';}
      if(rank>score){score=rank;match=type;}
    }
    if(score)matches.push({id,term,definition,course:cc,subject:ss,source,score,match});
  }
  matches.sort((a,b)=>b.score-a.score||(a.id<b.id?-1:a.id>b.id?1:0));
  return {status:matches.length?'matches':'no-match',total:matches.length,results:matches.slice(0,limit)};
}
