import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// Git may check these files out with CRLF on Windows while generated output is
// written with LF. Compare content, not the hosting OS's line-ending choice.
const normalize = (text) => text.replace(/\r\n/g, '\n');
const html = normalize(fs.readFileSync('LINE_OF_FIRE.html', 'utf8'));
const js = normalize(fs.readFileSync('dist/game.js', 'utf8'));
const css = normalize(fs.readFileSync('src/style.css', 'utf8'));
assert.equal(html, normalize(fs.readFileSync('dist/LineOfFire.html', 'utf8')));
const script = html.match(/<script>\n([\s\S]*?)\n<\/script>/)?.[1];
assert.equal(script, js.replace(/<\/script/gi, '<\\/script'), 'inline JS must preserve every literal dollar sequence');
assert.ok(html.includes(`<style>\n${css}\n</style>`));
assert.ok(!html.includes('<script src="./game.js"></script>'));
new vm.Script(script); // Parse without requiring a WebGL context.
console.log('PASS identical offline copies, exact inline JS/CSS, valid script syntax');
