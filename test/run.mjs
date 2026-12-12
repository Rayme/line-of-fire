import { build } from 'esbuild';
import { mkdtempSync, unlinkSync, rmdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const folder = mkdtempSync(path.join(tmpdir(), 'lof-tests-'));
const outfile = path.join(folder, 'regression.mjs');
try {
  const flow = process.argv.includes('--flow');
  await build({ entryPoints: [flow ? 'test/flow.js' : process.argv.includes('--profile') ? 'test/profile.js' : 'test/regression.js'],
    plugins: flow ? [{name:'headless',setup(b) {
      b.onLoad({filter:/[\\/]src[\\/]main\.js$/}, async ({path})=>({
        contents:(await import('node:fs')).readFileSync(path,'utf8').replace('new THREE.WebGLRenderer(', 'new globalThis.TestRenderer(')
      }));
    }}] : [], bundle: true, platform: 'node',
    format: 'esm', outfile, logLevel: 'silent' });
  await import(pathToFileURL(outfile).href);
} finally {
  try { unlinkSync(outfile); } catch { /* Build may have failed before writing. */ }
  rmdirSync(folder);
}
