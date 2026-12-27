import { describe, expect, it } from 'vitest';
import { motionAdapters } from './adapters';
import { MOTION_STATES, MOTION_TIMELINE, phaseAt } from './timeline';

describe('random motion timeline', () => {
  it('keeps the shared 2160ms phases', () => {
    expect(MOTION_TIMELINE).toEqual({
      start: 180,
      highSpeedEnd: 900,
      decelerationEnd: 1450,
      settleEnd: 1500,
      revealEnd: 2160,
      rebound: 120,
      reduced: 150,
    });
    expect(phaseAt(0)).toBe(MOTION_STATES.starting);
    expect(phaseAt(180)).toBe(MOTION_STATES.cycling);
    expect(phaseAt(900)).toBe(MOTION_STATES.decelerating);
    expect(phaseAt(1450)).toBe(MOTION_STATES.settling);
    expect(phaseAt(1500)).toBe(MOTION_STATES.revealing);
  });

  it('exposes labels and adapters for all three media kinds', () => {
    expect(motionAdapters.film?.labels).toEqual({ idle: '换一部', busy: '放映中…' });
    expect(motionAdapters.book?.labels).toEqual({ idle: '换一本', busy: '翻页中…' });
    expect(motionAdapters.music?.labels).toEqual({ idle: '换一首', busy: '落针中…' });
  });
});
