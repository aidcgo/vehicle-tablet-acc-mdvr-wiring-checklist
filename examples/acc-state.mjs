// Application-level simulation only; no GPIO, CAN, power or OS operations.
export function step(state, event, now, delayMs) {
  if (!Number.isFinite(now) || !Number.isFinite(delayMs) || delayMs < 0)
    throw new Error('Invalid synthetic clock or delay');
  if (event === 'acc_on') return {mode:'running',deadline:null};
  if (event === 'acc_off' && state.mode === 'running')
    return {mode:'grace',deadline:now+delayMs};
  if (event === 'tick' && state.mode === 'grace' && now >= state.deadline)
    return {mode:'shutdown_requested',deadline:null};
  return {...state};
}
