import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const [pack]=JSON.parse(execFileSync('npm',['pack','--dry-run','--json','--ignore-scripts'],{encoding:'utf8'}));
const paths=pack.files.map(x=>x.path);
for(const path of paths)assert.ok(/^(src\/[^/]+\.js|README\.md|LICENSE|package\.json|CHANGELOG\.md|docs\/API\.md|docs\/INTEGRATION\.md)$/.test(path),'Unexpected packaged path '+path);
for(const path of ['src/index.js','src/knowledge.js','src/notes.js','LICENSE','package.json'])assert.ok(paths.includes(path),'Missing '+path);
console.log(pack.name+'@'+pack.version+' package allowlist verified ('+paths.length+' files).');
