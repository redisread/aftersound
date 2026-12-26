export const MOTION_TIMELINE = Object.freeze({
  start: 180,
  highSpeedEnd: 900,
  decelerationEnd: 1450,
  settleEnd: 1500,
  revealEnd: 2160,
  rebound: 120,
  reduced: 150,
});

export const MOTION_STATES = Object.freeze({
  idle: 'idle',
  starting: 'starting',
  cycling: 'cycling',
  decelerating: 'decelerating',
  settling: 'settling',
  revealing: 'revealing',
} as const);

export type MotionState = (typeof MOTION_STATES)[keyof typeof MOTION_STATES];

export function phaseAt(elapsed: number): MotionState {
  if (elapsed < MOTION_TIMELINE.start) return MOTION_STATES.starting;
  if (elapsed < MOTION_TIMELINE.highSpeedEnd) return MOTION_STATES.cycling;
  if (elapsed < MOTION_TIMELINE.decelerationEnd) return MOTION_STATES.decelerating;
  if (elapsed < MOTION_TIMELINE.settleEnd) return MOTION_STATES.settling;
  return MOTION_STATES.revealing;
}
