import * as THREE from 'three';
import { Etching, reflections } from './engraving.js';
import { downlights } from './lighting.js';
import { clearPosition } from './tactics.js';

const TAU = Math.PI * 2;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------------------------------------------------------------------------
// 05 · THE PIT / 深井 — an underground foundry arena. A circular well mouth
// glows at the centre of a raised dais, four sealed portcullises (I–IV) ring
// the pit, and rusted furnace stacks hold the corners. Everything is built
// from boxes, canvas signs and one Etching pass, like the other chapters.
// ---------------------------------------------------------------------------
export function buildEndless(w) {
  w.objective = 'endless';
  w.spawn.set(0, 0, 13.0);
  w.spawnYaw = 0;
  // Menu flyby: from the south-west gallery looking across the well to the
  // north wall (THE PIT) and the east wall (ENDLESS). Drift is added by main.
  w.menuCamera = { x: -9.8, y: 5.4, z: 12.2, tx: 1.2, ty: 1.9, tz: -2.2 };
  w.arenaZone = [-14, 14, -14, 14];
  w.maxGuards = 24;
  // The Pit is a survival mode: double the player's torso-hit limit there.
  // Headshots stay instant via Player.takeDamage().
  w.playerBodyHits = 6;
  w.encounter = {
    acquire: 18, track: 21, falloffStart: 9, maxSpreadFactor: 3,
    hearing: { gunshot: 18, combat: 12 },
  };

  const M = w.materials;
  const basic = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...extra });
  const soft = (color, opacity) => basic(color, {
    transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const edge = (color, opacity) => new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });

  // Charcoal iron, rusted plate, soot, brass and embers. Unknown material names
  // fall back to the stone finish in finishScene; brass is mapped to alloy.
  Object.assign(M, {
    iron: M.crate.clone(),
    rust: M.crate.clone(),
    rustDark: M.crate.clone(),
    coal: M.dark.clone(),
    brass: M.crate.clone(),
    amber: basic(0xffb45a),
    ember: basic(0xff5a22),
    amberSoft: soft(0xffb45a, 0.5),
    emberSoft: soft(0xff6a2a, 0.42),
    edgeWarm: edge(0xc99a6c, 0.34),
    edgeHot: edge(0xff9a5c, 0.6),
  });
  M.iron.color.setHex(0x1f1917); M.iron.roughness = 0.6; M.iron.metalness = 0.5;
  M.rust.color.setHex(0x67301f); M.rust.roughness = 0.72; M.rust.metalness = 0.32;
  M.rustDark.color.setHex(0x38211a); M.rustDark.roughness = 0.8; M.rustDark.metalness = 0.3;
  M.coal.color.setHex(0x0c0a09); M.coal.roughness = 0.9; M.coal.metalness = 0.08;
  M.brass.color.setHex(0x9d6c30); M.brass.roughness = 0.42; M.brass.metalness = 0.64;
  M.floor.color.setHex(0x191411); M.floor.roughness = 0.74; M.floor.metalness = 0.12;
  M.rail.color.setHex(0x2b211c); M.rail.roughness = 0.5; M.rail.metalness = 0.58;

  const spots = [];
  const a = new Etching(); // static ironwork: ribs, gates, chains, chimneys

  // ---- shell -------------------------------------------------------------
  w.addBox({ name: 'pit-floor', x: 0, z: 0, y: -0.5, w: 33, d: 33, h: 0.5, material: 'floor', edge: null });
  const WALL_H = 7.2;
  const wall = (name, x, z, width, depth) => w.addBox({
    name, x, z, y: 0, w: width, d: depth, h: WALL_H, material: 'rustDark', edge: 'edgeWarm', contact: 0.7, reach: 0.34,
  });
  wall('wall-north', 0, -15.5, 32.4, 1.0);
  wall('wall-south', 0, 15.5, 32.4, 1.0);
  wall('wall-east', 15.5, 0, 1.0, 32.4);
  wall('wall-west', -15.5, 0, 1.0, 32.4);
  // Rusted belt courses and brass cornice strips along each inner face.
  for (const s of [-1, 1]) {
    w.addAccent(0, 0.62, s * 14.955, 30, 0.14, 0.07, 'rust');
    w.addAccent(0, 6.97, s * 14.955, 30, 0.1, 0.07, 'brass');
    w.addAccent(s * 14.955, 0.62, 0, 0.07, 0.14, 30, 'rust');
    w.addAccent(s * 14.955, 6.97, 0, 0.07, 0.1, 30, 'brass');
  }
  w.addGrid(-14, 14, -14, 14, 0.004, 2, 0xb97844, 0.06);
  w.addCircleLine(0, 0, 0.03, 3.7, 0xff8a4d, 0.2, 96);
  w.addCircleLine(0, 0, 0.03, 5.9, 0xc0743e, 0.12, 96);
  // Radial floor inlays lead the eye from each gate to the well.
  for (const [x, z, width, depth] of [[0, -4.25, 0.08, 2.5], [0, 4.25, 0.08, 2.5], [4.25, 0, 2.5, 0.08], [-4.25, 0, 2.5, 0.08]]) {
    w.addAccent(x, 0.014, z, width, 0.016, depth, 'amberSoft');
  }
  // Painted floor stencil just ahead of the spawn.
  const floorSign = w.addSign('05', 'THE PIT   /   ENDLESS', V(0, 0.022, 10.0), [2.6, 0.65]);
  floorSign.rotation.x = -Math.PI / 2;
  floorSign.rotation.y = 0;
  floorSign.rotation.z = 0;

  // Wall ribs and corner posts.
  for (const t of [-12.4, -9.2, -6.1, -3.4, 3.4, 6.1, 9.2, 12.4]) {
    a.box(t, 3.55, -14.92, 0.32, 6.0, 0.16, 0x241c18, 0x9a6a44);
    a.box(t, 3.55, 14.92, 0.32, 6.0, 0.16, 0x241c18, 0x9a6a44);
    a.box(-14.92, 3.55, t, 0.16, 6.0, 0.32, 0x241c18, 0x9a6a44);
    a.box(14.92, 3.55, t, 0.16, 6.0, 0.32, 0x241c18, 0x9a6a44);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    a.box(sx * 14.88, 3.55, sz * 14.88, 0.4, 6.0, 0.4, 0x2a1f1a, 0xb07a4a);
  }

  // ---- four sealed gates (I north, II east, III south, IV west) -----------
  const GATES = {
    n: { num: 'I', sub: 'NORTH  /  SEALED', wall: [0, -15], t: [1, 0], n: [0, 1], rot: 0, big: ['THE PIT', '05  /  NO EXIT'] },
    e: { num: 'II', sub: 'EAST  /  SEALED', wall: [15, 0], t: [0, 1], n: [-1, 0], rot: -Math.PI / 2, big: ['ENDLESS', 'NO EXIT  /  KEEP MOVING'] },
    s: { num: 'III', sub: 'SOUTH  /  SEALED', wall: [0, 15], t: [1, 0], n: [0, -1], rot: Math.PI, big: ['NO WAY OUT', 'THE PIT  /  ENDLESS'] },
    w: { num: 'IV', sub: 'WEST  /  SEALED', wall: [-15, 0], t: [0, 1], n: [1, 0], rot: Math.PI / 2, big: ['LAST STAND', '05  /  NO EXIT'] },
  };
  for (const side of ['n', 'e', 's', 'w']) {
    const g = GATES[side];
    const alongX = side === 'n' || side === 's';
    const at = (tangent, inward, y) => V(
      g.wall[0] + g.t[0] * tangent + g.n[0] * inward, y,
      g.wall[1] + g.t[1] * tangent + g.n[1] * inward,
    );
    const boxAt = (tangent, inward, y, along, height, deep, material, name, extra = {}) => {
      const p = at(tangent, inward, y);
      return w.addBox({
        name, x: p.x, z: p.z, y, w: alongX ? along : deep, d: alongX ? deep : along, h: height,
        material, edge: 'edgeHot', ...extra,
      });
    };
    const accentAt = (tangent, inward, y, along, height, deep, material) => {
      const p = at(tangent, inward, y);
      w.addAccent(p.x, y, p.z, alongX ? along : deep, height, alongX ? deep : along, material);
    };
    // Stone-and-iron jambs with a lintel, recessed door and warm threshold bar.
    for (const s of [-1, 1]) {
      boxAt(s * 1.85, 0.3, 0, 0.8, 4.2, 0.6, 'rust', 'gate-jamb', { contact: 1, reach: 0.26 });
    }
    boxAt(0, 0.3, 3.5, 4.5, 0.72, 0.6, 'rust', 'gate-lintel');
    accentAt(0, 0.05, 1.8, 3.0, 3.4, 0.07, 'coal');
    accentAt(0, 0.63, 3.86, 3.2, 0.08, 0.05, 'amber');
    for (const s of [-1, 1]) {
      accentAt(s * 2.26, 0.68, 2.0, 0.1, 3.9, 0.06, 'amberSoft');
    }
    // Portcullis bars and a brass lock plate in front of the dark doorway.
    for (let t = -1.2; t <= 1.201; t += 0.3) {
      const p = at(t, 0.12, 1.78);
      a.bar([p.x, 0.14, p.z], [p.x, 3.4, p.z], 0.055, 0.065, 0x6f2e1e, 0xd98a55);
    }
    for (const y of [0.72, 1.85, 2.95]) {
      const p0 = at(-1.32, 0.12, y), p1 = at(1.32, 0.12, y);
      a.bar([p0.x, y, p0.z], [p1.x, y, p1.z], 0.07, 0.07, 0x6f2e1e, 0xd98a55);
    }
    const lock = at(0, 0.2, 1.5);
    a.box(lock.x, 1.5, lock.z, alongX ? 0.3 : 0.1, 0.42, alongX ? 0.1 : 0.3, 0x9d6c30, 0xffc27a);
    // Rivets climbing the jambs.
    for (const s of [-1, 1]) for (const y of [0.6, 1.5, 2.4, 3.3, 3.9]) {
      const p = at(s * 2.12, 0.62, y);
      a.box(p.x, y, p.z, 0.09, 0.09, 0.09, 0x3a2a22, 0xc98a4e);
    }
    const gs = at(0, 0.09, 4.9);
    w.addSign('GATE  ' + g.num, g.sub, gs, [2.75, 0.6875], g.rot);
    const bs = at(0, 0.09, 6.25);
    w.addSign(g.big[0], g.big[1], bs, [5.5, 1.375], g.rot);
    // A warm pool of light on the floor in front of each gate.
    const pool = at(0, 1.7, 0);
    spots.push([pool.x, 0, pool.z, 3.0, 2.2, 0xffa050, side === 's' ? 0.18 : 0.2]);
  }

  // ---- low cover ring and slag carts -------------------------------------
  const barricade = (name, x, z, width, depth, height, material = 'rust') => {
    w.addBox({ name, x, z, y: 0, w: width, d: depth, h: height, material, edge: 'edgeHot', contact: 1, reach: 0.3 });
    const alongX = width >= depth;
    w.addAccent(x, height + 0.014, z, alongX ? width - 0.3 : 0.075, 0.022, alongX ? 0.075 : depth - 0.3, 'amberSoft');
    for (const s of [-1, 1]) {
      if (alongX) w.addAccent(x + s * (width / 2 - 0.1), height / 2, z, 0.13, height - 0.1, depth + 0.035, 'brass');
      else w.addAccent(x, height / 2, z + s * (depth / 2 - 0.1), width + 0.035, height - 0.1, 0.13, 'brass');
    }
    // Ember slit on the face turned toward the well.
    if (alongX) w.addAccent(x, height * 0.56, z - Math.sign(z || 1) * (depth / 2 + 0.012), width * 0.42, 0.1, 0.03, 'ember');
    else w.addAccent(x - Math.sign(x || 1) * (width / 2 + 0.012), height * 0.56, z, 0.03, 0.1, depth * 0.42, 'ember');
  };
  // South lane is left open so the spawn looks straight at the well.
  barricade('cover-sw', -4.0, 6.6, 3.2, 0.95, 1.12, 'rust');
  barricade('cover-se', 4.4, 6.8, 3.0, 0.95, 1.1, 'iron');
  barricade('cover-n', 0.8, -6.2, 4.2, 0.95, 1.2, 'rustDark');
  barricade('cover-e', 6.6, 0.2, 0.95, 4.0, 1.16, 'rust');
  barricade('cover-w', -6.5, -0.4, 0.95, 4.2, 1.2, 'iron');
  barricade('slag-cart-w', -11.0, -7.6, 2.6, 1.2, 1.15, 'rustDark');
  barricade('slag-cart-e', 11.0, -7.8, 2.6, 1.2, 1.18, 'rust');
  barricade('anvil-sw', -12.2, 11.0, 1.4, 1.4, 1.0, 'iron');
  barricade('anvil-se', 12.3, 11.2, 1.5, 1.4, 1.08, 'rustDark');

  // ---- furnace stacks at the diagonals -----------------------------------
  const furnace = (fx, fz, tint) => {
    w.addBox({ name: 'furnace', x: fx, z: fz, y: 0, w: 1.7, d: 1.7, h: 2.8, material: tint, edge: 'edgeHot', contact: 1, reach: 0.34 });
    w.addAccent(fx, 0.26, fz, 1.78, 0.3, 1.78, 'rust');
    w.addAccent(fx, 2.66, fz, 1.78, 0.12, 1.78, 'brass');
    // Glowing vent slits on the faces that look toward the centre.
    w.addAccent(fx - Math.sign(fx) * 0.87, 1.42, fz, 0.05, 0.95, 0.46, 'ember');
    w.addAccent(fx, 1.42, fz - Math.sign(fz) * 0.87, 0.46, 0.95, 0.05, 'ember');
    // Chimney above the collider top; purely decorative.
    const ring = (y, r) => Array.from({ length: 8 }, (_, i) => {
      const ang = (i + 0.5) / 8 * TAU;
      return [fx + Math.cos(ang) * r, y, fz + Math.sin(ang) * r];
    });
    a.loft([ring(2.8, 0.48), ring(3.9, 0.4), ring(6.7, 0.34)], 0x201814, 0xb07a4a);
    a.loft([ring(6.7, 0.38), ring(6.85, 0.52)], 0x4a2a1c, 0xd89a5e);
    for (let i = 0; i < 8; i++) {
      const p0 = i / 8 * TAU, p1 = (i + 1) / 8 * TAU;
      const q = (r, y, ang) => [fx + Math.cos(ang) * r, y, fz + Math.sin(ang) * r];
      a.face([q(0.44, 3.86, p0), q(0.44, 3.86, p1), q(0.49, 4.02, p1), q(0.49, 4.02, p0)], i % 2 ? 0xff7a2a : 0xffa24a, null, true);
    }
    // Brass bands around the chimney.
    for (const [y, r] of [[2.94, 0.5], [3.76, 0.44], [6.64, 0.41]]) {
      a.loft([ring(y, r), ring(y + 0.07, r + 0.03)], 0x8a5a2c, 0xf0b06a);
    }
  };
  furnace(-7.4, -7.4, 'iron');
  furnace(7.4, -7.4, 'rust');
  furnace(-7.4, 7.4, 'rust');
  furnace(7.4, 7.4, 'iron');

  // ---- smelter screen, bellows screens -----------------------------------
  w.addBox({ name: 'smelter-screen', x: 0, z: -11.6, y: 0, w: 5.2, d: 0.7, h: 2.7, material: 'rustDark', edge: 'edgeHot', contact: 1, reach: 0.36 });
  w.addAccent(0, 2.62, -11.6, 5.3, 0.16, 0.78, 'brass');
  w.addAccent(0, 2.34, -11.23, 4.4, 0.06, 0.05, 'amber');
  for (const x of [-1.8, -0.6, 0.6, 1.8]) w.addAccent(x, 1.32, -11.23, 0.16, 0.7, 0.05, 'ember');
  w.addAccent(0, 0.52, -11.23, 4.7, 0.1, 0.05, 'rust');
  for (const x of [-2.45, 2.45]) for (const y of [0.45, 2.2]) {
    a.box(x, y, -11.22, 0.12, 0.12, 0.07, 0x3a2a22, 0xc98a4e);
  }
  const bellows = (name, x, z) => {
    w.addBox({ name, x, z, y: 0, w: 0.7, d: 3.2, h: 2.5, material: 'rustDark', edge: 'edgeHot', contact: 1, reach: 0.32 });
    w.addAccent(x, 2.44, z, 0.78, 0.12, 3.24, 'brass');
    w.addAccent(x - Math.sign(x) * 0.375, 1.3, z, 0.05, 1.4, 0.12, 'ember');
    w.addAccent(x, 2.16, z, 0.74, 0.06, 2.8, 'amber');
  };
  bellows('bellows-e', 10.8, 2.6);
  bellows('bellows-w', -10.8, 2.6);

  // ---- central dais and the well mouth ------------------------------------
  w.addBox({ name: 'well-dais', x: 0, z: 0, y: 0, w: 5.6, d: 5.6, h: 0.22, material: 'iron', edge: 'edgeWarm', contact: 1, reach: 0.42 });
  const well = new Etching();
  const disc = (r, y, n = 40) => Array.from({ length: n }, (_, i) => {
    const ang = i / n * TAU;
    return [Math.cos(ang) * r, y, Math.sin(ang) * r];
  });
  well.face(disc(1.86, 0.228), 0x070505, null);
  // Glowing ember ring beneath an iron grate.
  for (let i = 0; i < 48; i++) {
    const a0 = i / 48 * TAU, a1 = (i + 1) / 48 * TAU;
    const p = (r, ang, y = 0.232) => [Math.cos(ang) * r, y, Math.sin(ang) * r];
    well.face([p(1.14, a0), p(1.52, a0), p(1.52, a1), p(1.14, a1)], i % 3 ? 0xff7a2c : 0xffb050, null, true);
  }
  well.face(disc(1.14, 0.236, 32), 0x070404, null);
  for (const z of [-1.05, -0.55, 0, 0.55, 1.05]) {
    const half = Math.sqrt(1.86 * 1.86 - z * z);
    well.box(0, 0.246, z, half * 2, 0.034, 0.085, 0x1d1614, 0xb07a4a);
  }
  for (const x of [-0.72, 0.72]) {
    const half = Math.sqrt(1.86 * 1.86 - x * x);
    well.box(x, 0.25, 0, 0.085, 0.03, half * 2, 0x1d1614, 0xb07a4a);
  }
  // Brass locks on the cardinal rim, and a graduated outer ring of ticks.
  for (const [x, z, width, depth] of [[1.95, 0, 0.34, 0.34], [-1.95, 0, 0.34, 0.34], [0, 1.95, 0.34, 0.34], [0, -1.95, 0.34, 0.34]]) {
    well.box(x, 0.252, z, width, 0.07, depth, 0x9d6c30, 0xffc27a);
  }
  for (let i = 0; i < 48; i++) {
    const ang = i / 48 * TAU;
    const r1 = i % 6 === 0 ? 2.48 : i % 2 === 0 ? 2.38 : 2.3;
    well.line([
      [Math.cos(ang) * 2.12, 0.252, Math.sin(ang) * 2.12],
      [Math.cos(ang) * r1, 0.252, Math.sin(ang) * r1],
    ], i % 6 === 0 ? 0xffb45a : 0xc98a4e);
  }
  well.mount(w.root, 'pit-well', { opacity: 0.55, rough: 0.42, metal: 0.55, shadow: false });
  for (const r of [2.1, 2.42, 2.62]) w.addCircleLine(0, 0, 0.252, r, r === 2.42 ? 0xf0a45e : 0xb8753e, r === 2.42 ? 0.55 : 0.32, 96);
  for (const [x, z, width, depth] of [[2.24, 0, 0.18, 0.06], [-2.24, 0, 0.18, 0.06], [0, 2.24, 0.06, 0.18], [0, -2.24, 0.06, 0.18]]) {
    w.addAccent(x, 0.252, z, width, 0.016, depth, 'ember');
  }
  spots.push([0, 0.22, 0, 4.8, 4.8, 0xff7a30, 0.32]);
  spots.push([0, 0, 0, 7.6, 7.6, 0xff5a22, 0.1]);

  // ---- overhead beams, hanging lanterns and chains -----------------------
  for (const z of [-10.6, -6.4, 0, 6.4, 10.6]) {
    w.addBox({ name: 'beam-x', x: 0, z, y: 6.58, w: 30, d: 0.34, h: 0.3, material: 'rail', edge: 'edgeDim', collide: false, bullet: false, shadow: false });
  }
  for (const x of [-6.4, 0, 6.4]) {
    w.addBox({ name: 'beam-z', x, z: 0, y: 6.58, w: 0.34, d: 30, h: 0.3, material: 'rail', edge: 'edgeDim', collide: false, bullet: false, shadow: false });
  }
  const lampXZ = [[-6.4, 6.4], [6.4, -6.4], [-6.4, -6.4], [6.4, 6.4], [0, 10.6], [0, -10.6]];
  const lamps = [];
  for (const [x, z] of lampXZ) {
    lamps.push([x, 5.0, z]);
    for (let y = 6.58; y > 5.36; y -= 0.2) a.box(x, y - 0.1, z, 0.07, 0.16, 0.07, 0x231a16, 0x9a6a44);
    a.box(x, 5.12, z, 0.9, 0.14, 0.9, 0x231a16, 0xd89a5e);
    a.box(x, 5.27, z, 0.22, 0.17, 0.22, 0x231a16, 0xd89a5e);
    a.face([[x - 0.32, 5.03, z - 0.32], [x + 0.32, 5.03, z - 0.32], [x + 0.32, 5.03, z + 0.32], [x - 0.32, 5.03, z + 0.32]], 0xffb45a, null, true);
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      a.box(x + sx * 0.42, 5.13, z + sz * 0.42, 0.07, 0.2, 0.07, 0x231a16, 0xd89a5e);
    }
  }
  // Long idle chains under the cross beams.
  for (const x of [-12.3, 12.3]) for (const z of [-6.4, 6.4]) {
    for (let y = 6.58; y > 3.9; y -= 0.22) a.box(x, y - 0.11, z, 0.07, 0.17, 0.07, 0x231a16, 0x8a5a3c);
    a.line([[x - 0.16, 3.85, z], [x - 0.16, 3.68, z], [x + 0.16, 3.68, z], [x + 0.16, 3.85, z]], 0xb07a4a);
  }

  // ---- swinging brazier over the well ------------------------------------
  const brazierPivot = new THREE.Group();
  brazierPivot.name = 'brazier-swing';
  brazierPivot.position.set(0, 6.58, 0);
  w.root.add(brazierPivot);
  const brazier = new Etching();
  for (let y = 0; y > -1.96; y -= 0.24) brazier.box(0, y - 0.12, 0, 0.09, 0.2, 0.09, 0x231a16, 0xb07a4a);
  const bring = (y, r) => Array.from({ length: 12 }, (_, i) => {
    const ang = (i + 0.5) / 12 * TAU;
    return [Math.cos(ang) * r, y, Math.sin(ang) * r];
  });
  brazier.loft([bring(-2.86, 0.24), bring(-2.68, 0.52), bring(-2.3, 1.0), bring(-2.06, 1.04)], 0x241a17, 0xb07a4a);
  brazier.face(Array.from({ length: 12 }, (_, i) => {
    const ang = i / 12 * TAU;
    return [Math.cos(ang) * 0.86, -2.03, Math.sin(ang) * 0.86];
  }), 0xff8a3a, null, true);
  brazier.face(Array.from({ length: 8 }, (_, i) => {
    const ang = i / 8 * TAU + 0.2;
    return [Math.cos(ang) * 0.5, -2.01, Math.sin(ang) * 0.5];
  }), 0xffc06a, null, true);
  for (let i = 0; i < 8; i++) {
    const ang = i / 8 * TAU + 0.2;
    brazier.bar([Math.cos(ang) * 1.04, -2.06, Math.sin(ang) * 1.04], [Math.cos(ang) * 0.24, -2.86, Math.sin(ang) * 0.24], 0.055, 0.055, 0x241a17, 0xb07a4a);
  }
  brazier.loft([bring(-2.02, 1.09), bring(-1.94, 1.12)], 0x4a2a1c, 0xe0a05e);
  brazier.mount(brazierPivot, 'pit-brazier', { opacity: 0.62, rough: 0.5, metal: 0.5, shadow: false });
  const brazierLight = new THREE.PointLight(0xff7a2e, 70, 16, 2);
  brazierLight.position.set(0, -2.2, 0);
  brazierPivot.add(brazierLight);

  // ---- lighting ----------------------------------------------------------
  w.scene.background = new THREE.Color(0x0a0706);
  w.scene.fog = new THREE.FogExp2(0x1b0f0b, 0.018);
  w.scene.add(new THREE.HemisphereLight(0xffc08a, 0x1c120e, 1.35));
  w.scene.add(new THREE.AmbientLight(0x4a2f26, 0.5));
  const key = new THREE.DirectionalLight(0xffb37a, 2.5);
  key.position.set(10, 17, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.045;
  key.shadow.bias = -0.0003;
  Object.assign(key.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 2, far: 60 });
  key.shadow.camera.updateProjectionMatrix();
  w.scene.add(key);
  const rim = new THREE.DirectionalLight(0xff5a32, 0.8);
  rim.position.set(-9, 6, -8);
  w.scene.add(rim);
  const southGlow = new THREE.PointLight(0xffa050, 20, 10, 2);
  southGlow.position.set(0, 3.3, 10.4);
  w.root.add(southGlow);
  const northGlow = new THREE.PointLight(0xff8a3c, 16, 9, 2);
  northGlow.position.set(0, 3.2, -10.2);
  w.root.add(northGlow);

  // Warm lantern cones, floating embers and the reflected pools on the floor.
  downlights(w, lamps, true);
  reflections(w.root, spots);

  // ---- very light animation (no per-frame allocation) ---------------------
  const emberBase = new THREE.Color(0xff5a22);
  const amberBase = new THREE.Color(0xffb45a);
  w.animateScene = time => {
    brazierLight.intensity = 62 + 12 * Math.sin(time * 7.3) + 6 * Math.sin(time * 13.1 + 1.7);
    southGlow.intensity = 18 + 4 * Math.sin(time * 5.1 + 0.6) + 2 * Math.sin(time * 11.3);
    northGlow.intensity = 14 + 3.5 * Math.sin(time * 4.3 + 2.1);
    brazierPivot.rotation.z = Math.sin(time * 0.57) * 0.022;
    brazierPivot.rotation.x = Math.cos(time * 0.43) * 0.016;
    const flick = 0.5 + 0.5 * Math.sin(time * 6.1);
    M.ember.color.copy(emberBase).multiplyScalar(0.78 + 0.22 * flick);
    M.amber.color.copy(amberBase).multiplyScalar(0.86 + 0.14 * (0.5 + 0.5 * Math.sin(time * 4.4 + 0.8)));
  };

  // Mount the static ironwork after all of its parts have been etched.
  a.mount(w.root, 'pit-ironwork', { opacity: 0.6, rough: 0.56, metal: 0.5, shadow: false });

  // ---- reinforcement points, opening cast, navigation ---------------------
  // Hidden from the opening spawn: the two north-gate points sit behind the
  // smelter screen; the east/west gates sit behind the bellows screens; the
  // furnace points sit behind the stacks. The four corners are the fallback.
  const rawPoints = [
    [0, -13.2], [2.2, -13.1],
    [13.0, 0], [-13.0, 0],
    [3.1, 13.2], [-3.1, 13.2],
    [9.2, -9.8], [-9.2, -9.6],
    [12.8, -12.8], [-12.8, -12.8], [12.8, 12.8], [-12.8, 12.8],
  ];
  w.spawnPoints = rawPoints
    .filter(([x, z]) => clearPosition(w, V(x, 0, z), 0.4))
    .map(([x, z]) => ({ x, z, heading: Math.atan2(x, z) }));

  // Three opening guards, all screened from the spawn by the layout itself.
  w.enemySpecs = [
    { id: 'E-01', name: 'PIT 01', floor: 0, x: -2.0, z: -12.9, heading: Math.atan2(-2.0, -12.9), accuracy: 0.54, reaction: 1.15, aggression: 1, zone: w.arenaZone },
    { id: 'E-02', name: 'PIT 02', floor: 0, x: -8.8, z: 5.8, heading: Math.atan2(-8.8, 5.8), accuracy: 0.56, reaction: 1.15, aggression: 1, zone: w.arenaZone },
    { id: 'E-03', name: 'PIT 03', floor: 0, x: 9.0, z: 5.8, heading: Math.atan2(9.0, 5.8), accuracy: 0.52, reaction: 1.15, aggression: 1, zone: w.arenaZone },
  ];

  // A 2.4 m lattice over the whole floor, plus every gate/furnace spawn point.
  // World's constructor drops blocked nodes and builds the edges.
  w.navigationNodes = [];
  for (let x = -13.2; x <= 13.21; x += 2.4) {
    for (let z = -13.2; z <= 13.21; z += 2.4) w.navigationNodes.push(V(x, 0, z));
  }
  for (const point of w.spawnPoints) w.navigationNodes.push(V(point.x, 0, point.z));
  w.navigationNodes = w.navigationNodes.filter(p => clearPosition(w, p, 0.3));
}

// ---------------------------------------------------------------------------
// EndlessDirector — keeps the pit populated. Lead creates one per run and
// calls update(dt) while playing; it never runs enemy AI itself.
// ---------------------------------------------------------------------------
export class EndlessDirector {
  constructor(game) {
    this.game = game;
    this.started = false;
    this.spawned = 0;       // dynamic guards created this run (E-04, E-05, …)
    this.spawnTimer = 1.2;  // opening: 3 alive, cap 4 → first reinforcement ~1.2 s
    this.lastWave = 1;
    this.lastIndex = -1;
    this.cooldowns = new Map();
    this.corpses = new Map();
  }

  // Idempotent; update() calls it on the first frame. Construction never spawns.
  start() {
    if (this.started) return false;
    this.started = true;
    return true;
  }

  get debugState() {
    const kills = this.game?.stats?.kills || 0;
    return {
      alive: this.game?.enemies?.remaining ?? 0,
      cap: Math.min(8, 4 + Math.floor(kills / 10)),
      wave: 1 + Math.floor(kills / 10),
      spawned: this.spawned,
      spawnTimer: Math.max(0, this.spawnTimer),
    };
  }

  update(dt) {
    const game = this.game;
    if (!game) return;
    const opening = this.start();
    const enemies = game.enemies;
    const world = game.world;
    const player = game.player;
    if (!enemies || !Array.isArray(enemies.enemies) || !world || !player) return;
    const step = Math.max(0, Number(dt) || 0);
    const kills = game.stats?.kills || 0;
    const cap = Math.min(8, 4 + Math.floor(kills / 10));

    // The pit announces each newcomer's entry once: the opening cast and every
    // reinforcement are told where the player stood when they entered. After
    // that they fall back to the normal sight/noise/memory rules, so a player
    // who relocates stops being tracked at the stale point. Without this the
    // hidden spawn gates would leave guards standing behind screens forever.
    if (opening) {
      for (const enemy of enemies.enemies) {
        if (!enemy.neutralized && !enemy.alerted) enemy.alert(player.position.clone(), 'signal');
      }
    }

    // Wave tier: every ten kills the cap steps up and guards hit harder.
    const wave = 1 + Math.floor(kills / 10);
    if (wave > this.lastWave) {
      this.lastWave = wave;
      game.ui?.toast?.('第 ' + wave + ' 波 · 守卫增援', 1400);
    }

    // Spawn-point cooldowns run down while their guard is on the field.
    for (const [index, time] of this.cooldowns) {
      if (time - step <= 0) this.cooldowns.delete(index);
      else this.cooldowns.set(index, time - step);
    }

    // Retire corpses after ~3.5 s so the cast never grows without bound. The
    // kill counter and neutralizedCount are untouched; only the dead actor goes.
    this.cleanupCorpses(step, enemies);

    // Countdown runs every frame: at cap the timer simply waits at zero so the
    // next kill is answered as soon as it happens, then the timer resets.
    this.spawnTimer = Math.max(0, this.spawnTimer - step);
    if (this.spawnTimer > 0 || enemies.remaining >= cap) return;
    if (typeof enemies.spawn !== 'function') return;

    const point = this.pickSpawnPoint();
    if (!point) {
      this.spawnTimer = 0.4;
      return;
    }
    const enemy = enemies.spawn(this.makeSpec(point.point));
    if (!enemy) {
      // Cast capacity is held by live guards and not-yet-cleaned corpses.
      // Wait for the next corpse pass instead of hammering spawn().
      this.spawnTimer = Math.max(0.5, 0.8 - kills * 0.002);
      return;
    }
    // One entry read: they know where the player was on arrival, then use the
    // ordinary memory rules. A short delay keeps a guard from firing the same
    // frame it appears.
    enemy.alert(player.position.clone(), 'signal', 0.35);
    this.spawned++;
    this.lastIndex = point.index;
    this.cooldowns.set(point.index, 4 + Math.random() * 2.5);
    this.spawnTimer = Math.max(0.8, 1.6 - kills * 0.012);
  }

  cleanupCorpses(dt, enemies) {
    const list = enemies.enemies;
    const live = new Set(list);
    // If the manager already removed an actor (debug clear, reset, …) forget it.
    for (const enemy of [...this.corpses.keys()]) {
      if (!live.has(enemy)) this.corpses.delete(enemy);
    }
    const retired = [];
    for (const enemy of list) {
      if (!enemy.neutralized) continue;
      const stay = (this.corpses.get(enemy) || 0) + dt;
      if (stay >= 3.5 && typeof enemies.remove === 'function') {
        retired.push(enemy);
        this.corpses.delete(enemy);
      } else {
        this.corpses.set(enemy, Math.min(stay, 3.5));
      }
    }
    for (const enemy of retired) enemies.remove(enemy);
  }

  makeSpec(point) {
    const game = this.game;
    const kills = game.stats?.kills || 0;
    const n = 4 + this.spawned; // E-04, E-05, …
    const nn = String(n).padStart(2, '0');
    const heading = Number.isFinite(point.heading) ? point.heading : Math.atan2(point.x, point.z);
    return {
      id: 'E-' + nn,
      name: 'PIT ' + nn,
      floor: 0,
      x: point.x,
      z: point.z,
      heading,
      zone: game.world.arenaZone,
      accuracy: Math.min(0.78, 0.52 + Math.min(0.2, kills * 0.004) + (n % 3) * 0.02),
      reaction: Math.max(0.82, 1.18 - kills * 0.006),
      elite: kills >= 8 && n % 5 === 0,
      aggression: 1,
    };
  }

  // Choose a gate/furnace corner that is far from the player, out of the
  // player's sightline if possible, unoccupied, and not just used. When every
  // point is exposed, fall back to the farthest one so nobody materialises in
  // front of the player's muzzle.
  pickSpawnPoint() {
    const game = this.game;
    const world = game.world;
    const points = world.spawnPoints || [];
    if (!points.length) return null;
    const enemies = game.enemies.enemies;
    const px = game.player.position.x;
    const pz = game.player.position.z;
    const eye = game.player.getEyePosition();
    const live = enemies.filter(e => !e.neutralized && e.position);
    const info = points.map((point, index) => {
      const dist = Math.hypot(point.x - px, point.z - pz);
      const crowded = live.some(e => Math.hypot(e.position.x - point.x, e.position.z - point.z) < 1.8);
      const cooling = (this.cooldowns.get(index) || 0) > 0;
      return {
        point, index, dist, crowded, cooling,
        hiddenLow: !world.lineOfSight(eye, V(point.x, 1.2, point.z)),
        hiddenHead: !world.lineOfSight(eye, V(point.x, 1.65, point.z)),
      };
    });
    const fresh = c => !c.cooling && c.index !== this.lastIndex;
    const notLast = c => c.index !== this.lastIndex;
    const far = info.filter(c => c.dist >= 6 && !c.crowded);
    // Sightline-safe points: both the chest and head heights are hidden. A
    // point that only hides the 1.2 m chest line is the second-best tier.
    const screened = far.filter(c => c.hiddenLow && c.hiddenHead);
    const chestOnly = far.filter(c => c.hiddenLow && !c.hiddenHead);
    // Farthest-biased random pick, so guards arrive from different doors.
    const pick = pool => {
      if (!pool.length) return null;
      const order = [...pool].sort((x, y) => y.dist - x.dist);
      const top = Math.max(1, Math.ceil(order.length * 0.6));
      return order[Math.floor(Math.random() * top)];
    };
    const pickScreened = pool => pick(pool.filter(fresh)) || pick(pool.filter(notLast)) || pick(pool);
    const screenedChoice = pickScreened(screened) || pickScreened(chestOnly);
    if (screenedChoice) return screenedChoice;

    // No sightline-safe point is available: fall back to the farthest point
    // that is at least 6 m away and not on top of another guard, so nobody
    // materialises right in front of the player.
    let rest = far.filter(fresh);
    if (!rest.length) rest = far.filter(notLast);
    if (!rest.length) rest = far.length ? far : info.filter(c => !c.crowded);
    if (!rest.length) rest = info;
    rest.sort((x, y) => y.dist - x.dist);
    return rest[0] || null;
  }
}
