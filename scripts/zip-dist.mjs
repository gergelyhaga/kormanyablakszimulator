import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const indexHtml = path.join(distDir, 'index.html');
const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
const outZip = path.join(rootDir, 'kormanyablakszimulator-indie2go.zip');

execFileSync(process.execPath, [viteBin, 'build'], {
  cwd: rootDir,
  env: { ...process.env, VITE_DEPLOY_TARGET: 'indie2go' },
  stdio: 'inherit'
});

if (!fs.existsSync(indexHtml)) {
  console.error('Hiba: hiányzik a dist/index.html a build után.');
  process.exit(1);
}

if (fs.existsSync(outZip)) {
  fs.unlinkSync(outZip);
}

if (process.platform === 'win32') {
  const escapedSrc = path.join(distDir, '*').replace(/'/g, "''");
  const escapedDst = outZip.replace(/'/g, "''");
  execFileSync(
    'powershell',
    [
      '-NoProfile',
      '-Command',
      `Compress-Archive -Path '${escapedSrc}' -DestinationPath '${escapedDst}' -Force`
    ],
    { stdio: 'inherit' }
  );
} else {
  execFileSync('zip', ['-r', outZip, '.'], { cwd: distDir, stdio: 'inherit' });
}

const stats = fs.statSync(outZip);
console.log(`Kész ZIP: ${path.basename(outZip)} (${stats.size} bájt, dist/ tartalom a gyökérben)`);
