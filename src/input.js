const BLOCKED_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight',
  'ControlLeft', 'ControlRight', 'KeyC', 'KeyQ', 'KeyE', 'KeyR', 'KeyF', 'KeyM', 'KeyV', 'KeyX', 'Escape', 'Tab',
]);

export class Input {
  constructor() {
    this.keys = new Set();
    this.pressed = new Set();
    this.mouse = [false, false, false];
    this.mousePressed = [false, false, false];
    this.dx = 0;
    this.dy = 0;
    this.locked = false;
    this.enabled = false;

    window.addEventListener('keydown', (e) => {
      if (this.enabled && BLOCKED_KEYS.has(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code);
      this.pressed.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => this.clear());

    document.addEventListener('mousedown', (e) => {
      if (e.button < 0 || e.button > 2) return;
      if (!this.locked || !this.enabled) return;
      e.preventDefault();
      this.mouse[e.button] = true;
      this.mousePressed[e.button] = true;
    });

    document.addEventListener('mouseup', (e) => {
      if (e.button < 0 || e.button > 2) return;
      this.mouse[e.button] = false;
    });

    document.addEventListener('contextmenu', (e) => {
      if (this.locked || this.enabled) e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!this.locked) return;
      this.dx += e.movementX || 0;
      this.dy += e.movementY || 0;
    });
  }

  isDown(code) {
    return this.keys.has(code);
  }

  consume(code) {
    if (!this.pressed.has(code)) return false;
    this.pressed.delete(code);
    return true;
  }

  consumeMouse(button) {
    if (!this.mousePressed[button]) return false;
    this.mousePressed[button] = false;
    return true;
  }

  consumeMouseDelta() {
    const d = { x: this.dx, y: this.dy };
    this.dx = 0;
    this.dy = 0;
    return d;
  }

  clear() {
    this.keys.clear();
    this.pressed.clear();
    this.mouse[0] = this.mouse[1] = this.mouse[2] = false;
    this.mousePressed[0] = this.mousePressed[1] = this.mousePressed[2] = false;
    this.dx = 0;
    this.dy = 0;
  }

  endFrame() {
    this.pressed.clear();
    this.mousePressed[0] = this.mousePressed[1] = this.mousePressed[2] = false;
    this.dx = 0;
    this.dy = 0;
  }
}
