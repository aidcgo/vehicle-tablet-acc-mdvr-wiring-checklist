import {test} from 'node:test';
import assert from 'node:assert/strict';
import {step} from '../examples/acc-state.mjs';
test('ACC return cancels pending shutdown',()=>{
  let s=step({mode:'running'},'acc_off',0,30000);
  s=step(s,'acc_on',29000,30000);
  assert.equal(step(s,'tick',40000,30000).mode,'running');
});
test('repeated off events do not extend grace',()=>{
  let s=step({mode:'running'},'acc_off',0,30000);
  s=step(s,'acc_off',25000,30000);
  assert.equal(s.deadline,30000);
  assert.equal(step(s,'tick',30000,30000).mode,'shutdown_requested');
});
test('invalid timing is rejected',()=>assert.throws(()=>step({mode:'running'},'acc_off',0,-1)));
