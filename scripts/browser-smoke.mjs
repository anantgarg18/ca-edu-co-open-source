import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,extname} from 'node:path';
const root=new URL('../',import.meta.url);
const allowed=new Set(['dist/learning-core-0.3.1-offline.html','test/browser-smoke.html','examples/browser/index.html','examples/browser/demo.js','examples/browser/demo.css','examples/knowledge-data.js','src/index.js','src/revision.js','src/backlog.js','src/calculators.js','src/knowledge.js','src/notes.js']);
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const server=createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname.slice(1);
  if(req.method!=='GET'||!allowed.has(path)){res.writeHead(404).end();return;}
  try{res.writeHead(200,{'Content-Type':types[extname(path)]});res.end(await readFile(new URL(path,root)));}catch{res.writeHead(500).end();}
});
const profile=await mkdtemp(join(tmpdir(),'learning-core-browser-'));
try{
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});
  for(const suffix of ['', '?offline']){
  const url='http://127.0.0.1:'+server.address().port+'/test/browser-smoke.html'+suffix;
  const result=await new Promise((resolve,reject)=>{
    const child=spawn(process.env.CHROME_BIN||'google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--user-data-dir='+profile,'--virtual-time-budget=8000','--dump-dom',url],{stdio:['ignore','pipe','pipe']});
    let output='',errors='';child.stdout.on('data',s=>output+=s);child.stderr.on('data',s=>errors+=s);
    const timer=setTimeout(()=>{child.kill('SIGKILL');reject(Error('Browser timeout'));},30000);
    child.on('error',e=>{clearTimeout(timer);reject(e)});child.on('close',code=>{clearTimeout(timer);resolve({code,output,errors})});
  });
  if(result.code!==0||!result.output.includes('<pre id="status">BROWSER_SMOKE_PASSED</pre>'))throw Error('Browser smoke failed: '+result.output.slice(0,2000)+' '+result.errors.slice(-1000));
  console.log('Browser smoke passed: '+(suffix?'offline bundle':'source lab')+'; labels, focus, layout, retrieval and safe rendering.');
  }
}finally{server.close();await rm(profile,{recursive:true,force:true})}
