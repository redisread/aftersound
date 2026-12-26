import { spawn, spawnSync } from 'node:child_process';

const host = '127.0.0.1';
const port = process.env.PORT ?? '4327';
const url = `http://${host}:${port}/`;
let stopping = false;

const server = spawn('npm', ['run', 'dev', '--', '--host', host, '--port', port], {
  stdio: 'inherit',
  env: process.env,
});

function stop() {
  if (stopping) return;
  stopping = true;
  spawnSync('npx', ['astro', 'dev', 'stop'], { stdio: 'inherit' });
  if (!server.killed) server.kill('SIGTERM');
  process.exit(0);
}

process.once('SIGINT', stop);
process.once('SIGTERM', stop);

const deadline = Date.now() + 120_000;
while (Date.now() < deadline) {
  if (server.exitCode !== null && server.exitCode !== 0) {
    throw new Error(`Astro dev exited with code ${server.exitCode}`);
  }
  try {
    const response = await fetch(url);
    if (response.ok) break;
  } catch {
    // The daemonized Astro process is still starting.
  }
  await new Promise((resolve) => setTimeout(resolve, 250));
}

if (Date.now() >= deadline) {
  stop();
  throw new Error(`Timed out waiting for ${url}`);
}

await new Promise(() => undefined);
