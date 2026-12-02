import {step} from './acc-state.mjs';
let s={mode:'running',deadline:null};
for (const [event,time] of [['acc_off',0],['tick',15000],['acc_on',20000],['tick',40000]]) {
  s=step(s,event,time,30000); console.log({event,syntheticTime:time,...s});
}
