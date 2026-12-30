import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const read=path=>readFile(new URL(path,root),'utf8');
const out=new URL('dist/',root);
const sha=(data,encoding='hex')=>createHash('sha256').update(data).digest(encoding);
const pkg=JSON.parse(await read('package.json'));
const version=pkg.version;
assert.match(version,/^\d+\.\d+\.\d+$/);
await mkdir(out,{recursive:true});
assert.equal((await readdir(out)).length,0,'dist must be empty: move old build outputs away first');
function moduleBody(code, names){
  for(const name of names){
    const token=new RegExp('^export (function|const) '+name+'\\b','m');
    assert.match(code,token);
    code=code.replace(token,(_,kind)=>kind+' '+name);
  }
  assert.doesNotMatch(code,/^\s*(?:import|export)\b/m);
  return code;
}
const modules=[
  ['src/backlog.js',['reservedStudyMinutes','remainingViewingMinutes','recoverBacklog']],
  ['src/knowledge.js',['searchConcepts']],
  ['src/notes.js',['annotateNotes']],
  ['examples/knowledge-data.js',['concepts','aliases']]
];
const chunks=[];
for(const [path,names] of modules){
  const body=moduleBody(await read(path),names);
  chunks.push('const {'+names.join(',')+'}=(()=>{\n'+body+'\nreturn {'+names.join(',')+'};\n})();');
}
let demo=await read('examples/browser/demo.js');
for(const statement of ["import {recoverBacklog,searchConcepts,annotateNotes} from '../../src/index.js';","import {concepts,aliases} from '../knowledge-data.js';"]){
  assert.ok(demo.includes(statement),'Unexpected demo imports');
  demo=demo.replace(statement,'');
}
assert.doesNotMatch(demo,/^\s*(?:import|export)\b/m);
const script='"use strict";\n'+chunks.join('\n')+'\n'+demo;
const css=await read('examples/browser/demo.css');
assert.doesNotMatch(script,/<\/script/i);
assert.doesNotMatch(css,/<\/style/i);
const policy="default-src 'none'; script-src 'sha256-"+sha(script,'base64')+"'; style-src 'sha256-"+sha(css,'base64')+"'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
let html=await read('examples/browser/index.html');
html=html.replace(/(<meta http-equiv="Content-Security-Policy" content=")[^"]+(")/,(_,a,b)=>a+policy+b);
assert.ok(html.includes('<link rel="stylesheet" href="./demo.css">'));
html=html.replace('<link rel="stylesheet" href="./demo.css">',()=>'<style>'+css+'</style>');
assert.ok(html.includes('<script type="module" src="./demo.js"></script>'));
html=html.replace('<script type="module" src="./demo.js"></script>',()=>'<script>'+script+'</script>');
html=html.replace('href="../../docs/INTEGRATION.md"','href="https://github.com/anantgarg18/ca-edu-co-open-source/blob/main/docs/INTEGRATION.md"');
html=html.replace('href="../../index.html"','href="https://github.com/anantgarg18/ca-edu-co-open-source"');
const demoName='learning-core-'+version+'-offline.html';
await writeFile(new URL(demoName,out),html);
execFileSync('npm',['run','check:package'],{cwd:root,stdio:'inherit'});
const [pack]=JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--json','--pack-destination','dist'],{cwd:root,encoding:'utf8'}));
assert.equal(pack.version,version);
assert.equal(pack.filename,pkg.name+'-'+version+'.tgz');
const licence=await readFile(new URL('LICENSE',root));
await writeFile(new URL('LICENSE',out),licence);
await writeFile(new URL('QUICKSTART.txt',out),'Learning Core '+version+'\nOpen '+demoName+' directly in a modern browser. No server, account or network is needed for calculations. The optional documentation links use the network when clicked.\nDevelopers: npm install /path/to/'+pack.filename+' (local dependency, no registry publishing). Import functions from '+pkg.name+'. Node 20+.\nMIT licence: see LICENSE. Verify SHA256SUMS before use. Synthetic data only.\nSource: https://github.com/anantgarg18/ca-edu-co-open-source\n');
const names=(await readdir(out)).sort();
assert.deepEqual(names,[demoName,pack.filename,'LICENSE','QUICKSTART.txt'].sort());
const sums=[];
for(const name of names)sums.push(sha(await readFile(new URL(name,out)))+'  '+name);
await writeFile(new URL('SHA256SUMS',out),sums.join('\n')+'\n');
console.log('Distribution ready: '+names.join(', ')+'; SHA256SUMS');
