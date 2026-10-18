import { build } from 'esbuild';
import { mkdtempSync, unlinkSync, rmdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const folder = mkdtempSync(path.join(tmpdir(), 'lof-tests-'));
const outfile = path.join(folder, 'regression.mjs');
try {
  await build({ entryPoints: ['test/regression.js'], bundle: true, platform: 'node',
    format: 'esm', outfile, logLevel: 'silent' });
  await import(pathToFileURL(outfile).href);
} finally {
  try { unlinkSync(outfile); } catch { /* Build may have failed before writing. */ }
  rmdirSync(folder);
}
