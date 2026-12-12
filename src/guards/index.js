// Guard style registry. `?guard=<name>` or `window.__LOF_GUARD_STYLE` picks a
// style for previews; the default is what ships.
import { build as masquerade } from './masquerade.js';
import { build as current } from './current.js';
import { build as suit } from './suit.js';
import { build as trench } from './trench.js';
import { build as shadow } from './shadow.js';

export const GUARD_STYLES = { current, suit, trench, shadow, masquerade };

export function pickGuardStyle() {
  let name = globalThis.__LOF_GUARD_STYLE;
  if (!name && typeof location !== 'undefined') name = new URLSearchParams(location.search).get('guard');
  return Object.hasOwn(GUARD_STYLES,name) ? GUARD_STYLES[name] : masquerade;
}
