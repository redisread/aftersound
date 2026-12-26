import test from 'node:test';
import assert from 'node:assert/strict';
import { MOTION_TIMELINE, MOTION_STATES, phaseAt } from '../src/motion/timeline.js';
import { WORKS } from '../src/works.js';
import { filmAdapter, bookAdapter, motionAdapters } from '../src/motion/adapters.js';

test('shared timeline matches the specification', () => {
  assert.deepEqual(MOTION_TIMELINE, {
    start: 180,
    highSpeedEnd: 900,
    decelerationEnd: 1450,
    settleEnd: 1500,
    revealEnd: 2160,
    rebound: 120,
    reduced: 150,
  });
  assert.equal(phaseAt(0), MOTION_STATES.starting);
  assert.equal(phaseAt(179), MOTION_STATES.starting);
  assert.equal(phaseAt(180), MOTION_STATES.cycling);
  assert.equal(phaseAt(899), MOTION_STATES.cycling);
  assert.equal(phaseAt(900), MOTION_STATES.decelerating);
  assert.equal(phaseAt(1450), MOTION_STATES.settling);
  assert.equal(phaseAt(1500), MOTION_STATES.revealing);
});

test('random pool includes all 141 works and both supported kinds', () => {
  assert.equal(WORKS.length, 141);
  assert.equal(WORKS.filter(({ kind }) => kind === 'film').length, 12);
  assert.equal(WORKS.filter(({ kind }) => kind === 'book').length, 129);
  assert.ok(WORKS.every(({ quotes, kind }) => !quotes || kind === 'film' || kind === 'book'));
});

test('adapters expose the two tracks and leave music unimplemented', () => {
  assert.equal(filmAdapter.labels.busy, '放映中…');
  assert.equal(bookAdapter.labels.busy, '翻页中…');
  assert.equal(motionAdapters.music, undefined);
});
