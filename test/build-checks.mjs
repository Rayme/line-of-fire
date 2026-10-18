import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('LINE_OF_FIRE.html', 'utf8');
const js = fs.readFileSync('dist/game.js', 'utf8');
const css = fs.readFileSync('src/style.css', 'utf8');
assert.equal(html, fs.readFileSync('dist/LineOfFire.html', 'utf8'));
const script = html.match(/<script>\n([\s\S]*?)\n<\/script>/)?.[1];
assert.equal(script, js.replace(/<\/script/gi, '<\\/script'), 'inline JS must preserve every literal dollar sequence');
assert.ok(html.includes(`<style>\n${css}\n</style>`));
assert.ok(!html.includes('<script src="./game.js"></script>'));
new vm.Script(script); // Parse without requiring a WebGL context.
console.log('PASS identical offline copies, exact inline JS/CSS, valid script syntax');
