import fs from 'node:fs';

// Opt-in local QA page. Never included in either distributable game entry.
const html = fs.readFileSync('dist/index.html', 'utf8').replace('</body>', `
  <style>aside button { background:#192635; color:#fff; border:1px solid #678; cursor:pointer; } aside button:hover {background:#374859}</style>
  <aside style="position:fixed;left:16px;top:16px;z-index:9999;padding:12px;background:#101820ee;color:#eee;font:12px monospace;max-width:min(38vw,420px);max-height:85vh;overflow:auto">
    <button id="verify-run">Run checks</button>
    <button id="verify-pier">Port</button>
    <button id="verify-shoulder">Shoulder</button>
    <button id="verify-bird">Bird</button>
    <button id="verify-water">Tide</button>
    <button id="verify-runner">Courier</button>
    <button id="verify-reload3">Third reload</button>
    <button id="verify-drop">Reload 1</button>
    <button id="verify-insert">Reload 2</button>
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
