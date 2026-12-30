import test from 'node:test';
import assert from 'node:assert/strict';
import {annotateNotes} from '../src/index.js';
test('dense notes retain all non-overlapping highlights',()=>{
  const text='must '.repeat(12000);
  const r=annotateNotes(text);
  assert.equal(r.highlightCount,12000);
  assert.equal(r.lines[0].raw,text);
  assert.equal(r.lines[0].highlights.at(-1).start,59995);
});
test('reference overlapping percentage is preserved once',()=>{
  const r=annotateNotes('Section 12% must apply');
  assert.deepEqual(r.lines[0].highlights.map(x=>x.text),['Section 12','must']);
});
