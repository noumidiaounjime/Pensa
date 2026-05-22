import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import process from 'node:process';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, '..');
const frontendDir = path.join(repoRoot, 'frontend');
const backendEntry = path.join(repoRoot, 'server.js');
const viteEntry = path.join(frontendDir, 'node_modules', 'vite', 'bin', 'vite.js');

const backend = spawn(process.execPath, [backendEntry], {
  cwd: repoRoot,
  stdio: 'inherit',
});

const vite = spawn(process.execPath, [viteEntry], {
  cwd: frontendDir,
  stdio: 'inherit',
});

const shutdown = (code = 0) => {
  if (!backend.killed) backend.kill();
  if (!vite.killed) vite.kill();
  process.exit(code);
};

backend.on('exit', (code) => {
  if (code && code !== 0) {
    shutdown(code);
  }
});

vite.on('exit', (code) => {
  if (code && code !== 0) {
    shutdown(code);
  }
});

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
