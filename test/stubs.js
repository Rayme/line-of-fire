// Only drawing is stubbed: run the actual movement, rays, weapons and AI.
const noop = () => {};
globalThis.window = new EventTarget();
globalThis.document = Object.assign(new EventTarget(), {
  createElement: () => ({ getContext: () => ({
    clearRect: noop, fillRect: noop, fillText: noop,
    ellipse: noop, beginPath: noop, moveTo: noop, lineTo: noop, closePath: noop, stroke: noop, fill: noop,
    createRadialGradient: () => ({ addColorStop: noop }),
  }) }),
});
export const silent = new Proxy({}, { get: () => noop });
