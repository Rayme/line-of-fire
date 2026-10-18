import fs from 'node:fs';

// Opt-in local QA page. Never included in either distributable game entry.
const html = fs.readFileSync('dist/index.html', 'utf8').replace('</body>', `
  <aside style="position:fixed;right:16px;top:16px;z-index:9999;padding:12px;background:#101820ee;color:#eee;font:12px monospace;max-width:420px">
    <button id="verify-run">Run checks</button>
    <button id="verify-hotel">Hotel lobby</button>
    <button id="verify-gallery">Hotel gallery</button>
    <button id="verify-exit">Safe exit</button>
    <button id="verify-lobby">Lobby</button>
    <button id="verify-archive">Archive</button>
    <button id="verify-catwalk">Catwalk</button>
    <button id="verify-guard">Guard pose</button>
    <button id="verify-aim">Aiming pose</button>
    <button id="verify-cover">Cover demo</button>
    <button id="verify-crouch">Hold crouch</button>
    <button id="verify-peek-left">Left peek</button>
    <button id="verify-peek-right">Right peek</button>
    <button id="verify-enemy-peek">Enemy peek</button>
    <button id="verify-wall">Wall contact</button>
    <button id="verify-peek-ads">Peek ADS</button>
    <button id="verify-holes">Bullet holes</button>
    <button id="verify-low-audio">Low audio check</button>
    <button id="verify-rig-idle">Rig idle</button>
    <button id="verify-rig-aim">Rig aiming</button>
    <button id="verify-counter">Counter firing</button>
    <button id="verify-hide">Hide QA</button>
    <pre id="verify-results" style="white-space:pre-wrap;margin-bottom:0">Ready</pre>
  </aside>
  <script src="./verification.js"></script>
</body>`);
fs.writeFileSync('dist/verification.html', html);
fs.copyFileSync('test/browser-checks.js', 'dist/verification.js');
console.log('Open http://127.0.0.1:4173/verification.html then click Run checks.');
