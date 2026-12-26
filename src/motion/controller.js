import { MOTION_STATES, MOTION_TIMELINE } from './timeline.js';
import { motionAdapters } from './adapters.js';

const animationClass = 'is-animating';
const reducedClass = 'is-reduced';

export function createMotionController({ root, button, liveRegion, getReducedMotion, onComplete }) {
  let busy = false;
  let timers = [];
  let currentWork;

  const setState = (state) => {
    root.dataset.motionState = state;
  };

  const setButton = (adapter, isBusy) => {
    button.textContent = isBusy ? adapter.labels.busy : `↻ ${adapter.labels.idle}`;
    button.setAttribute('aria-label', isBusy ? adapter.labels.busy : adapter.labels.idle);
    button.disabled = isBusy;
  };

  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  const finish = (adapter, work, reduced) => {
    clearTimers();
    busy = false;
    setState(MOTION_STATES.idle);
    root.classList.remove(animationClass, reducedClass);
    setButton(adapter, false);
    liveRegion.textContent = `已换到《${work.title}》`;
    onComplete?.(work, { reduced });
  };

  const runReduced = (adapter, work) => {
    root.classList.add(reducedClass);
    setState(MOTION_STATES.revealing);
    timers.push(setTimeout(() => finish(adapter, work, true), MOTION_TIMELINE.reduced));
  };

  const runFull = (adapter, work) => {
    root.classList.add(animationClass);
    const phases = [
      [MOTION_TIMELINE.start, MOTION_STATES.cycling],
      [MOTION_TIMELINE.highSpeedEnd, MOTION_STATES.decelerating],
      [MOTION_TIMELINE.decelerationEnd, MOTION_STATES.settling],
      [MOTION_TIMELINE.settleEnd, MOTION_STATES.revealing],
      [MOTION_TIMELINE.revealEnd, null],
    ];
    phases.forEach(([delay, state]) => {
      timers.push(setTimeout(() => {
        if (state) setState(state);
        else finish(adapter, work, false);
      }, delay));
    });
  };

  const request = (work, index) => {
    if (busy || !work) return false;
    const adapter = motionAdapters[work.kind];
    if (!adapter) return false;

    busy = true;
    currentWork = work;
    clearTimers();
    setButton(adapter, true);
    setState(MOTION_STATES.starting);
    // The target is rendered before the animation class is added: no random state is shown mid-flight.
    adapter.prepare(root, work, index);
    root.classList.remove(animationClass, reducedClass);
    void root.offsetWidth;

    if (getReducedMotion()) runReduced(adapter, work);
    else runFull(adapter, work);
    return true;
  };

  const cancel = () => {
    if (!busy) return;
    clearTimers();
    busy = false;
    root.classList.remove(animationClass, reducedClass);
    setState(MOTION_STATES.idle);
    if (currentWork) setButton(motionAdapters[currentWork.kind], false);
  };

  return Object.freeze({ request, cancel, isBusy: () => busy });
}
