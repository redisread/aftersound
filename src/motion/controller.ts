import { motionAdapters, type MotionKind } from './adapters';
import { MOTION_STATES, MOTION_TIMELINE, type MotionState } from './timeline';

type MotionWork = { kind: MotionKind; title: string };

type MotionControllerOptions<T extends MotionWork> = {
  root: HTMLElement;
  button: HTMLButtonElement;
  liveRegion: HTMLElement;
  busyControls?: HTMLButtonElement[];
  getReducedMotion: () => boolean;
  prepare: (work: T) => void;
  onComplete?: (work: T, reduced: boolean) => void;
};

export function createMotionController<T extends MotionWork>({
  root,
  button,
  liveRegion,
  busyControls,
  getReducedMotion,
  prepare,
  onComplete,
}: MotionControllerOptions<T>) {
  let busy = false;
  let timers: number[] = [];
  let currentWork: T | undefined;
  let busyControlStates: boolean[] = [];

  const setState = (state: MotionState) => {
    root.dataset.randomStage = state;
    root.dataset.motionState = state;
  };

  const setButton = (adapter: NonNullable<(typeof motionAdapters)[MotionKind]>, isBusy: boolean) => {
    button.setAttribute('aria-label', isBusy ? adapter.labels.busy : adapter.labels.idle);
    const label = button.querySelector<HTMLElement>('[data-random-action-label]');
    if (label) label.textContent = isBusy ? adapter.labels.busy : adapter.labels.idle;
    button.toggleAttribute('disabled', isBusy);
    if (isBusy) {
      busyControlStates = busyControls?.map((control) => control.disabled) ?? [];
      busyControls?.forEach((control) => control.toggleAttribute('disabled', true));
    } else {
      busyControls?.forEach((control, index) => control.toggleAttribute('disabled', busyControlStates[index] ?? false));
      busyControlStates = [];
    }
  };

  const clearTimers = () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers = [];
  };

  const finish = (adapter: NonNullable<(typeof motionAdapters)[MotionKind]>, work: T, reduced: boolean) => {
    clearTimers();
    busy = false;
    root.classList.remove('is-animating', 'is-reduced');
    setState(MOTION_STATES.idle);
    root.dataset.randomStage = 'resolved';
    setButton(adapter, false);
    liveRegion.textContent = `已换到《${work.title}》`;
    onComplete?.(work, reduced);
  };

  const request = (work: T) => {
    if (busy) return false;
    const adapter = motionAdapters[work.kind];
    if (!adapter) return false;

    busy = true;
    currentWork = work;
    clearTimers();
    setState(MOTION_STATES.starting);
    // Resolve the target before adding the animation class. No intermediate random content is shown.
    adapter.prepare(root);
    prepare(work);
    setButton(adapter, true);
    root.classList.remove('is-animating', 'is-reduced');
    void root.offsetWidth;

    if (getReducedMotion()) {
      root.classList.add('is-reduced');
      setState(MOTION_STATES.revealing);
      timers.push(window.setTimeout(() => finish(adapter, work, true), MOTION_TIMELINE.reduced));
    } else {
      root.classList.add('is-animating');
      const phases: Array<[number, MotionState | null]> = [
        [MOTION_TIMELINE.start, MOTION_STATES.cycling],
        [MOTION_TIMELINE.highSpeedEnd, MOTION_STATES.decelerating],
        [MOTION_TIMELINE.decelerationEnd, MOTION_STATES.settling],
        [MOTION_TIMELINE.settleEnd, MOTION_STATES.revealing],
        [MOTION_TIMELINE.revealEnd, null],
      ];
      phases.forEach(([delay, state]) => {
        timers.push(window.setTimeout(() => {
          if (state) setState(state);
          else finish(adapter, work, false);
        }, delay));
      });
    }
    return true;
  };

  const cancel = () => {
    if (!busy || !currentWork) return;
    const adapter = motionAdapters[currentWork.kind];
    if (!adapter) return;
    clearTimers();
    busy = false;
    root.classList.remove('is-animating', 'is-reduced');
    setState(MOTION_STATES.idle);
    setButton(adapter, false);
  };

  return Object.freeze({ request, cancel, isBusy: () => busy });
}
