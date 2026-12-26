import { readFile } from 'node:fs/promises';

const files = {
  html: await readFile(new URL('../index.html', import.meta.url), 'utf8'),
  css: await readFile(new URL('../src/styles.css', import.meta.url), 'utf8'),
  timeline: await readFile(new URL('../src/motion/timeline.js', import.meta.url), 'utf8'),
  controller: await readFile(new URL('../src/motion/controller.js', import.meta.url), 'utf8'),
  adapters: await readFile(new URL('../src/motion/adapters.js', import.meta.url), 'utf8'),
  works: await readFile(new URL('../src/works.js', import.meta.url), 'utf8'),
};

const prepareIndex = files.controller.indexOf('adapter.prepare(root, work, index)');
const requestIndex = files.controller.indexOf('busy = true;');
const animationStartIndex = files.controller.indexOf('root.classList.remove(animationClass, reducedClass);', requestIndex);
const required = [
  ['accessible live region', files.html.includes('aria-live="polite"')],
  ['reduced motion media query', files.css.includes('@media (prefers-reduced-motion: reduce)')],
  ['reduced crossfade duration', files.css.includes('reduced-crossfade 150ms')],
  ['shared 2160ms track', files.css.includes('2160ms') && files.timeline.includes('revealEnd: 2160')],
  ['film busy label', files.adapters.includes('放映中…')],
  ['book busy label', files.adapters.includes('翻页中…')],
  ['music adapter slot', files.adapters.includes('music: undefined')],
  ['target prepared before animation', prepareIndex > requestIndex && prepareIndex < animationStartIndex],
  ['mixed pool', files.works.includes('length: 141') || files.works.includes('WORKS.length !== 141')],
];

const missing = required.filter(([, passed]) => !passed).map(([name]) => name);
const forbidden = ['scanline', 'chromatic', 'vhs', 'glitch', 'typewriter', 'countdown'];
const source = `${files.html}\n${files.css}\n${files.timeline}\n${files.controller}\n${files.adapters}`.toLowerCase();
const banned = forbidden.filter((term) => source.includes(term));

if (missing.length || banned.length) {
  if (missing.length) console.error(`Missing requirements: ${missing.join(', ')}`);
  if (banned.length) console.error(`Forbidden effects found: ${banned.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log(`Verified ${required.length} motion and accessibility requirements.`);
}
