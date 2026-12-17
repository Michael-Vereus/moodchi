import { spawn } from 'node:child_process';
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

export const root = fileURLToPath(new URL('..', import.meta.url));
export const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function freePort() {
  const server = createServer();
  await new Promise((resolve, reject) => server.listen(0, '127.0.0.1', resolve).once('error', reject));
  const port = server.address().port;
  await new Promise(resolve => server.close(resolve));
  return port;
}

export async function startServer() {
  const dir = await mkdtemp(join(tmpdir(), 'moodchi-test-'));
  const dbPath = join(dir, 'moodchi.db');
  execFileSync(process.execPath, [join(root, 'seed-quiz.js')], { cwd: root, env: { ...process.env, DB_PATH: dbPath }, stdio: 'pipe' });
  const port = await freePort();
  const child = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: { ...process.env, PORT: String(port), DB_PATH: dbPath },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  child.stdout.on('data', data => { output += data; });
  child.stderr.on('data', data => { output += data; });
  const url = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + 10000;
  let ready = false;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) break;
    try {
      const response = await fetch(url + '/api/state', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
      if (response.status) { ready = true; break; }
    } catch {}
    await sleep(50);
  }
  if (!ready) {
    child.kill('SIGTERM');
    await rm(dir, { recursive: true, force: true });
    throw new Error(`Server gagal start.\n${output}`);
  }
  return {
    url,
    port,
    dir,
    dbPath,
    child,
    output: () => output,
    db: () => new DatabaseSync(dbPath),
    stop: async () => {
      if (child.exitCode === null) {
        child.kill('SIGTERM');
        await new Promise(resolve => {
          const timer = setTimeout(resolve, 3000);
          child.once('exit', () => { clearTimeout(timer); resolve(); });
        });
      }
      await rm(dir, { recursive: true, force: true });
    },
  };
}

export async function cleanupDir(path) {
  if (path) await rm(dirname(path), { recursive: true, force: true });
}
