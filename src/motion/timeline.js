export const MOTION_TIMELINE = Object.freeze({
  start: 180,
  highSpeedEnd: 900,
  decelerationEnd: 1450,
  settleEnd: 1500,
  revealEnd: 2160,
  rebound: 120,
  reduced: 150,
});

export const MOTION_PHASES = Object.freeze([
  { name: 'starting', from: 0, to: MOTION_TIMELINE.start },
  { name: 'cycling', from: MOTION_TIMELINE.start, to: MOTION_TIMELINE.highSpeedEnd },
  { name: 'decelerating', from: MOTION_TIMELINE.highSpeedEnd, to: MOTION_TIMELINE.decelerationEnd },
  { name: 'settling', from: MOTION_TIMELINE.decelerationEnd, to: MOTION_TIMELINE.settleEnd },
  { name: 'revealing', from: MOTION_TIMELINE.settleEnd, to: MOTION_TIMELINE.revealEnd },
]);

export const MOTION_STATES = Object.freeze({
  idle: 'idle',
  starting: 'starting',
  cycling: 'cycling',
  decelerating: 'decelerating',
  settling: 'settling',
  revealing: 'revealing',
});

export function phaseAt(elapsed) {
  if (elapsed < MOTION_TIMELINE.start) return MOTION_STATES.starting;
  if (elapsed < MOTION_TIMELINE.highSpeedEnd) return MOTION_STATES.cycling;
  if (elapsed < MOTION_TIMELINE.decelerationEnd) return MOTION_STATES.decelerating;
  if (elapsed < MOTION_TIMELINE.settleEnd) return MOTION_STATES.settling;
  return MOTION_STATES.revealing;
}
