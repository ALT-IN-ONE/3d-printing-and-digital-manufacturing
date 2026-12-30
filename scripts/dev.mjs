import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
if (!existsSync(join(root, '.env'))) {
  console.error('Create .env from .env.example before running pnpm dev.');
  process.exit(1);
}

const compose = spawnSync('docker', ['compose', 'up', '-d', '--wait'], {
  cwd: root,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});
if (compose.status !== 0) process.exit(compose.status ?? 1);

const apps = spawnSync('corepack', ['pnpm', 'dev:apps'], {
  cwd: root,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});
process.exit(apps.status ?? 1);
