import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { delimiter, join } from 'node:path';

const root = join(import.meta.dirname, '..');
if (!existsSync(join(root, '.env'))) {
  console.error('Create .env from .env.example before running pnpm dev.');
  process.exit(1);
}

// Turbo launches workspace scripts through pnpm, which must be on PATH even
// when this command was started through `corepack pnpm`.
const shimDirectory = join(root, '.corepack-bin');
mkdirSync(shimDirectory, { recursive: true });
const shims = spawnSync(
  'corepack',
  ['enable', '--install-directory', '.corepack-bin', 'pnpm'],
  {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  },
);
if (shims.status !== 0) process.exit(shims.status ?? 1);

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
  env: {
    ...process.env,
    PATH: `${shimDirectory}${delimiter}${process.env.PATH ?? ''}`,
  },
});
process.exit(apps.status ?? 1);
