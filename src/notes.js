// Adapted from the V3 notebook's line classifications and recall highlights.
// All source text is retained; no rewriting, HTML, storage or legal interpretation.
const references=/\b(?:section|sec\.|ind\s+as|as|sa)\s*\d+[a-z]?(?:\([a-z0-9]+\))*/gi;
const critical=/\b(?:except|unless|only|shall|must|never|not)\b|\b\d+(?:\.\d+)?%/gi;
function classify(line){
  const s=line.trim();
  if(!s)return 'blank';
  if(/^#\s/.test(s)|| (s.length<90&&/^[A-Z][A-Z &.,-]+$/.test(s)))return 'major';
  if(/^##\s/.test(s)||(s.length<90&&s.endsWith(':')))return 'minor';
  if(/^(###\s|[-•*] |\d+[.)] )/.test(s))return 'point';
  if(s.startsWith('Flow: ')&&s.includes(' -> '))return 'flow';
  if(s.startsWith('|')&&s.endsWith('|')&&s.slice(1,-1).includes('|'))return 'table-row';
  if(s.includes('='))return 'formula';
  return 'paragraph';
}
export function annotateNotes(text,{literal=false}={}){
  if(typeof text!=='string'||text.length>60000)throw new RangeError('Notes must be text up to 60000 characters');
  if(typeof literal!=='boolean')throw new TypeError('literal must be boolean');
  let offset=0, count=0;
  const lines=text.split('\n').map(raw=>{
    const spans=[];
    if(!literal){
      for(const [regex,kind] of [[references,'reference'],[critical,'critical']]){
        for(const m of raw.matchAll(regex))spans.push({start:m.index,end:m.index+m[0].length,kind,text:m[0]});
      }
      spans.sort((a,b)=>a.start-b.start||b.end-a.end);
    }
    let maxEnd=-1;
    const filtered=spans.filter(s=>{const clear=s.start>=maxEnd;maxEnd=Math.max(maxEnd,s.end);return clear;});
    count+=filtered.length;
    const row={raw,start:offset,kind:literal?'literal':classify(raw),highlights:filtered};
    offset+=raw.length+1;
    return row;
  });
  return {lines,wordCount:(text.match(/\S+/g)||[]).length,highlightCount:count};
}
