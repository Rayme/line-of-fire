import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');
const dev = process.argv.includes('--dev');
const assembleOnly = process.argv.includes('--assemble');

if (!assembleOnly) {
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });

  const result = await build({
    entryPoints: [path.join(src, 'main.js')],
    bundle: true,
    format: 'iife',
    target: ['chrome110', 'edge110', 'firefox110'],
    outfile: path.join(dist, 'game.js'),
    minify: !dev,
    sourcemap: dev,
    legalComments: 'none',
    logLevel: 'info',
  });

  if (result.warnings.length) {
    console.warn(`\n${result.warnings.length} warning(s)`);
  }
} else {
  fs.mkdirSync(dist, { recursive: true });
  if (!fs.existsSync(path.join(dist, 'game.js'))) {
    throw new Error('--assemble requires dist/game.js; run the esbuild CLI first.');
  }
}

const html = fs.readFileSync(path.join(src, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(src, 'style.css'), 'utf8');
const js = fs.readFileSync(path.join(dist, 'game.js'), 'utf8');

fs.writeFileSync(path.join(dist, 'index.html'), html.replace('./game.js', './game.js'));
fs.writeFileSync(path.join(dist, 'style.css'), css);

// A single self-contained file is the easiest way to play: double-click it.
const inlineHtml = html
  // Function replacements preserve literal $&, $` and $' in bundled code.
  .replace('<link rel="stylesheet" href="./style.css" />', () => `<style>\n${css}\n</style>`)
  .replace('<script src="./game.js"></script>', () => `<script>\n${js.replace(/<\/script/gi, '<\\/script')}\n</script>`);

fs.writeFileSync(path.join(dist, 'LineOfFire.html'), inlineHtml);
fs.writeFileSync(path.join(root, 'LINE_OF_FIRE.html'), inlineHtml);
fs.writeFileSync(
  path.join(dist, 'BUILD.txt'),
  `LINE OF FIRE\nbuilt: ${new Date().toISOString()}\nmode: ${dev ? 'development' : 'release'}\nthree.js: bundled\n`,
);

const size = (p) => `${(fs.statSync(p).size / 1024).toFixed(0)} KB`;
console.log(`\nBuild complete.`);
console.log(`  LINE_OF_FIRE.html     ${size(path.join(root, 'LINE_OF_FIRE.html'))}  (double-click)`);
console.log(`  dist/LineOfFire.html  ${size(path.join(dist, 'LineOfFire.html'))}  (single-file)`);
console.log(`  dist/index.html       ${size(path.join(dist, 'index.html'))}`);
console.log(`  dist/game.js          ${size(path.join(dist, 'game.js'))}`);
