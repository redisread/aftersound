import { createMotionController } from './motion/controller.js';
import { motionAdapters } from './motion/adapters.js';
import { WORKS } from './works.js';

const root = document.querySelector('.motion-shell');
const randomButton = document.querySelector('#random-action');
const liveRegion = document.querySelector('#motion-status');
const previousButton = document.querySelector('#previous-work');
const nextButton = document.querySelector('#next-work');

let currentIndex = 0;
const query = new URLSearchParams(window.location.search);
const reducedMotion = () => query.get('motion') === 'reduced' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const indexOf = (work) => WORKS.findIndex(({ id }) => id === work.id);

function renderInitial(work, index) {
  motionAdapters[work.kind].prepare(root, work, index);
  randomButton.textContent = `↻ ${motionAdapters[work.kind].labels.idle}`;
  randomButton.setAttribute('aria-label', motionAdapters[work.kind].labels.idle);
}

const demoKind = new URLSearchParams(window.location.search).get('demo');
const initialIndex = demoKind === 'film'
  ? 0
  : demoKind === 'book'
    ? 12
    : Math.floor(Math.random() * WORKS.length);
currentIndex = initialIndex;
renderInitial(WORKS[currentIndex], currentIndex);

const controller = createMotionController({
  root,
  button: randomButton,
  liveRegion,
  getReducedMotion: reducedMotion,
  onComplete(work) {
    currentIndex = indexOf(work);
  },
});

function play(work) {
  const index = indexOf(work);
  if (index >= 0) controller.request(work, index);
}

randomButton.addEventListener('click', () => {
  if (controller.isBusy()) return;
  let nextIndex = currentIndex;
  while (nextIndex === currentIndex) nextIndex = Math.floor(Math.random() * WORKS.length);
  play(WORKS[nextIndex]);
});

previousButton.addEventListener('click', () => {
  play(WORKS[(currentIndex - 1 + WORKS.length) % WORKS.length]);
});

nextButton.addEventListener('click', () => {
  play(WORKS[(currentIndex + 1) % WORKS.length]);
});
