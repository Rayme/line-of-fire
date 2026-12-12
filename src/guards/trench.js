// 风衣礼帽 — a noir silhouette. Fedora with a red band, long double-breasted
// coat with an upturned collar and belt, dark gloves, shades. The outline
// alone should say "trench coat and hat" at corridor range: broad sloped
// shoulders, belted waist, skirt flaring to the knee, brim over the eyes.
// The front skirt panels follow the thighs, so the coat opens with the stride.
import * as THREE from 'three';

// Loft a surface through rings of [x,y,z] points (same count in every ring).
// `closed` joins the last point of a ring to the first; caps close the ends,
// as fans for convex rings or as bridges for thin C-shaped (strip) rings.
// The signed volume decides the winding, so ring order does not matter.
function solid(rings, { closed = true, capStart = true, capEnd = true, stripCaps = false } = {}) {
  const n = rings[0].length;
  const pos = [];
  const idx = [];
  for (const ring of rings) for (const p of ring) pos.push(p[0], p[1], p[2]);
  for (let r = 0; r < rings.length - 1; r++) {
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = r * n + i, b = r * n + (i + 1) % n, c = a + n, d = b + n;
      idx.push(a, b, c, b, d, c);
    }
  }
  const cap = (ring) => {
    const start = pos.length / 3;
    for (const p of ring) pos.push(p[0], p[1], p[2]);
    if (stripCaps) {
      for (let i = 0; i < n / 2 - 1; i++) {
        const a = start + i, b = a + 1, c = start + n - 1 - i, d = c - 1;
        idx.push(a, b, c, b, d, c);
      }
    } else {
      for (let i = 1; i < n - 1; i++) idx.push(start, start + i, start + i + 1);
    }
  };
  if (capStart) cap(rings[0]);
  if (capEnd) cap(rings[rings.length - 1]);
  let volume = 0;
  const X = i => pos[i * 3], Y = i => pos[i * 3 + 1], Z = i => pos[i * 3 + 2];
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i], b = idx[i + 1], c = idx[i + 2];
    volume += X(a) * (Y(b) * Z(c) - Z(b) * Y(c)) - Y(a) * (X(b) * Z(c) - Z(b) * X(c)) + Z(a) * (X(b) * Y(c) - Y(b) * X(c));
  }
  if (volume < 0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geometry.setIndex(idx);
  geometry.computeVertexNormals();
  return geometry;
}

// Chamfered rectangle in the xz-plane at height y; the first point is the
// front-right end of the front facet and the last the front-left end.
const oct = (hw, hd, y, c = 0.3) => {
  const cx = hw * c, cz = hd * c;
  return [[hw - cx, y, -hd], [hw, y, -hd + cz], [hw, y, hd - cz], [hw - cx, y, hd],
    [-(hw - cx), y, hd], [-hw, y, hd - cz], [-hw, y, -hd + cz], [-(hw - cx), y, -hd]];
};
// Thin plate behind a flat polygon on the front of the coat.
const slab = (pts, t) => solid([pts, pts.map(([x, y, z]) => [x, y, z + t])]);
const ellipse = (y, rx, rz, n = 12, dip = 0) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2, s = Math.sin(a);
  return [Math.cos(a) * rx, y - dip * Math.max(0, -s), s * rz];
});

export function build(kit) {
  // The hat crown reaches about y 1.90; the shared head hitbox stops at 1.79,
  // so ask for it to be extended upward and shots at the hat count as headshots.
  kit.enemy.headTop = 0.12;
  const { RoundedBoxGeometry, addRimLight, mergeGeometries, mergeParts, enemy: e, variant, elite } = kit;
  const mat = (color, rim, extra) => addRimLight(new THREE.MeshStandardMaterial({
    color, roughness: 0.9, metalness: 0.02, flatShading: true, ...extra }), rim);
  const observatory = e.world.id === 'meridian';
  const cloth = observatory ? [0x183547, 0x173047, 0x462536] : [0x222a35, 0x2a2a2e, 0x232d2e];
  const coat = mat(observatory && elite ? 0xc2b395 : cloth[variant], 0.3);
  const coatLight = mat([0x3a4759, 0x46464c, 0x3c4c4e][variant], 0.3);
  const trouser = mat(0x0e1116, 0.24);
  const glove = mat(0x0b0d10, 0.22);
  const hatMat = mat(0x0a0c10, 0.32);
  const skin = mat([0x6e6257, 0x756a5f, 0x62574d][variant], 0.14); // face kept in shade
  const lens = mat(0x04060a, 0.1, { roughness: 0.3, metalness: 0.6, emissive: 0x0a0f15 });
  const trim = new THREE.MeshStandardMaterial({ color: observatory ? 0xe7ab67 : 0x7a8490, roughness: 0.45, metalness: 0.65, flatShading: true });
  const red = new THREE.MeshBasicMaterial({ color: 0xff3048, toneMapped: false });
  const glint = new THREE.MeshBasicMaterial({ color: 0x9aa6b2, toneMapped: false });
  const edge = new THREE.LineBasicMaterial({ color: 0xb2bec7, transparent: true, opacity: 0.36, depthWrite: false });
  const edgeDim = new THREE.LineBasicMaterial({ color: 0x64727e, transparent: true, opacity: 0.22, depthWrite: false });
  e.materials = { coat, coatLight, trouser, glove, hat: hatMat, skin, lens, trim, red, glint, edge, edgeDim };

  const bevel = (w, h, d, r = 0.015) => new RoundedBoxGeometry(w, h, d, 1, r);
  // `crease` is the angle above which an edge gets a pale line; the coat's
  // facets are shallower than that, so only its real outlines are drawn.
  const addMesh = (geo, material, x, y, z, edgeMat = edge, parent = e.upperBody, crease = 1, shadow = true) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = shadow;
    m.receiveShadow = true;
    parent.add(m);
    if (edgeMat) {
      const lines = new THREE.LineSegments(new THREE.EdgesGeometry(geo, crease), edgeMat);
      lines.renderOrder = 2;
      m.add(lines);
    }
    return m;
  };
  const join = (geos) => {
    const flat = geos.map(g => { const n = g.index ? g.toNonIndexed() : g; n.deleteAttribute('uv'); return n; });
    const merged = mergeGeometries(flat);
    for (const g of geos) g.dispose();
    return merged;
  };
  const detail = (w, h, d, x, y, z, material = glove, parent = e.upperBody) =>
    addMesh(new THREE.BoxGeometry(w, h, d), material, x, y, z, null, parent, 1, false);

  // ---- legs: dark trousers, the thigh is mostly under the coat ----
  e.legs = [-1, 1].map(side => {
    const hip = new THREE.Group(); hip.position.set(side * 0.13, 0.86, 0); e.visual.add(hip);
    addMesh(bevel(0.17, 0.42, 0.22), trouser, 0, -0.21, 0, edgeDim, hip, 1, false);
    const knee = new THREE.Group(); knee.position.y = -0.42; hip.add(knee);
    addMesh(bevel(0.165, 0.40, 0.215), trouser, 0, -0.2, 0, edgeDim, knee);
    const shoe = addMesh(bevel(0.18, 0.1, 0.32, 0.023), glove, 0, -0.4, 0, edgeDim, knee);
    detail(0.175, 0.018, 0.30, 0, -0.032, 0, trim, shoe);
    return { hip, knee, shoe, side };
  });

  // ---- coat body: chest tapering to the belted waist, sloped shoulder yoke ----
  const profile = [[1.02, 0.135], [1.28, 0.150], [1.40, 0.152], [1.50, 0.095]]; // y, half depth
  const frontZ = y => {
    for (let i = 1; i < profile.length; i++) {
      if (y <= profile[i][0]) {
        const [y0, d0] = profile[i - 1], [y1, d1] = profile[i];
        return -(d0 + (d1 - d0) * (y - y0) / (y1 - y0));
      }
    }
    return -profile[profile.length - 1][1];
  };
  const onFront = (pts, lift) => pts.map(([x, y]) => [x, y, frontZ(y) - lift]);
  const chest = solid([oct(0.172, 0.135, 1.02), oct(0.200, 0.150, 1.28), oct(0.214, 0.152, 1.40), oct(0.130, 0.095, 1.50)]);
  // The yoke carries the shoulder line out to the sleeves; its top slopes
  // down from the neck to the shoulder point.
  const yoke = solid([oct(0.350, 0.105, 1.385, 0.25), oct(0.338, 0.100, 1.425, 0.25), oct(0.130, 0.095, 1.50, 0.25)]);
  e.torso = addMesh(join([chest, yoke]).translate(0, -1.24, 0), coat, 0, 1.24, 0, edge, e.upperBody, 50);
  e.abdomen = addMesh(solid([oct(0.176, 0.140, 1.00), oct(0.170, 0.138, 0.88)]).translate(0, -0.96, 0), coat, 0, 0.96, 0, edgeDim, e.upperBody, 50);

  // Wide lapels, crossing high, over a dark turtleneck V.
  const lapels = [];
  for (const s of [-1, 1]) {
    const mirror = pts => pts.map(([x, y]) => [x * s, y]);
    lapels.push(slab(onFront(mirror([[0.042, 1.492], [0.118, 1.455], [0.130, 1.40], [0.042, 1.40]]), 0.007), 0.012));
    lapels.push(slab(onFront(mirror([[0.042, 1.40], [0.130, 1.40], [0.134, 1.30], [0.042, 1.19]]), 0.007), 0.012));
  }
  addMesh(join(lapels), coatLight, 0, 0, 0, edgeDim, e.upperBody, 50, false);

  // Dark details in one mesh: belt, turtleneck, V opening, two rows of buttons.
  const dark = [
    solid([oct(0.186, 0.148, 0.985), oct(0.186, 0.148, 1.035)]),
    new THREE.CylinderGeometry(0.068, 0.076, 0.11, 8).translate(0, 1.515, 0),
    slab(onFront([[-0.042, 1.492], [0.042, 1.492], [0.042, 1.40], [-0.042, 1.40]], 0.002), 0.008),
    slab(onFront([[-0.042, 1.40], [0.042, 1.40], [0, 1.20]], 0.002), 0.008),
  ];
  for (const s of [-1, 1]) for (const y of [1.135, 1.07]) dark.push(new THREE.BoxGeometry(0.026, 0.026, 0.012).translate(s * 0.066, y, frontZ(y) - 0.004));
  addMesh(join(dark), glove, 0, 0, 0, edgeDim, e.upperBody, 50);
  detail(0.052, 0.06, 0.012, 0, 1.01, -0.153, trim);

  // Upturned collar: a thin C-shaped wall around the neck, open at the throat.
  const collarPts = pts => [...pts, ...pts.map(([x, y, z]) => [x * 0.88, y, z * 0.88 + 0.004]).reverse()];
  const collarBase = [[0.058, 1.46, -0.118], [0.128, 1.46, -0.088], [0.142, 1.46, 0.02], [0.102, 1.46, 0.118],
    [-0.102, 1.46, 0.118], [-0.142, 1.46, 0.02], [-0.128, 1.46, -0.088], [-0.058, 1.46, -0.118]];
  const collarTop = [[0.088, 1.552, -0.152], [0.158, 1.578, -0.102], [0.160, 1.60, 0.02], [0.116, 1.60, 0.152],
    [-0.116, 1.60, 0.152], [-0.160, 1.60, 0.02], [-0.158, 1.578, -0.102], [-0.088, 1.552, -0.152]];
  addMesh(solid([collarPts(collarBase), collarPts(collarTop)], { stripCaps: true }), coatLight, 0, 0, 0, edgeDim, e.upperBody, 50);

  // ---- skirt: back and sides hang from a hip band, the two front panels
  // hinge at the waist so the coat opens with each step ----
  e.pelvis = new THREE.Group(); e.visual.add(e.pelvis);
  e.coatTail = new THREE.Group(); e.coatTail.position.set(0, 0.85, 0); e.pelvis.add(e.coatTail);
  const SK_TOP = [0.222, 0.160, 0.03], SK_HEM = [0.285, 0.235, -0.37];
  const skirt = [
    solid([oct(SK_TOP[0], SK_TOP[1], SK_TOP[2]), oct(SK_TOP[0], SK_TOP[1], -0.015)]),
    solid([oct(...SK_TOP), oct(...SK_HEM)], { closed: false, capStart: false, capEnd: false }),
  ];
  addMesh(join(skirt), coat, 0, 0, 0, edgeDim, e.coatTail, 50);
  const panels = [-1, 1].map(s => {
    const hinge = new THREE.Group(); hinge.position.set(0, 0, -SK_TOP[1] - 0.003); e.coatTail.add(hinge);
    const wt = SK_TOP[0] * 0.7, wh = SK_HEM[0] * 0.7, drop = SK_TOP[1] - SK_HEM[1];
    const ring = (w, y, z) => [[0, y, z], [s * w, y, z], [s * w, y, z + 0.012], [0, y, z + 0.012]];
    addMesh(solid([ring(wt, 0.012, 0), ring(wh, SK_HEM[2], -drop)]), coat, 0, 0, 0, edgeDim, hinge, 50);
    if (elite) {
      // Red lining: a piping along the opening and the inside of the panel.
      const lining = (x0, x1, z0, z1) => solid([
        [[s * x0, -0.01, z0], [s * x1, -0.01, z0], [s * x1, -0.01, z1], [s * x0, -0.01, z1]],
        [[s * x0, SK_HEM[2] + 0.012, z0 - drop], [s * x1, SK_HEM[2] + 0.012, z0 - drop], [s * x1, SK_HEM[2] + 0.012, z1 - drop], [s * x0, SK_HEM[2] + 0.012, z1 - drop]],
      ]);
      addMesh(join([lining(-0.003, 0.014, -0.002, 0.014), lining(0.014, wh - 0.03, 0.0125, 0.0145)]), red, 0, 0, 0, null, hinge, 1, false);
    }
    return hinge;
  });

  // ---- arms: coat sleeves with a cuff, dark gloves ----
  e.arms = [-1, 1].map(side => {
    const shoulder = new THREE.Group(); shoulder.position.set(side * .29, 1.4, 0); e.upperBody.add(shoulder);
    const elbow = new THREE.Group(); elbow.position.y = -.32; shoulder.add(elbow);
    const wrist = new THREE.Group(); wrist.position.y = -.30; elbow.add(wrist);
    const upper = addMesh(bevel(.132, .32, .146, .022), coat, 0, -.16, 0, null, shoulder);
    // The elbow block rides with the forearm so the sleeve has no gap when it bends.
    const fore = addMesh(mergeParts([[bevel(.116, .30, .130, .018), 0, 0, 0], [bevel(.132, .055, .146, .012), 0, -.118, 0],
      [bevel(.124, .10, .138, .02), 0, .145, 0]]), coat, 0, -.15, 0, null, elbow);
    const hand = addMesh(bevel(.084, .098, .102, .016), glove, 0, 0, 0, edgeDim, wrist);
    return { side, shoulder, elbow, wrist, upper, fore, hand, upperLength: .32, foreLength: .30 };
  });

  // ---- head: shadowed face, shades, fedora tilted down over the eyes ----
  e.headVisual = addMesh(bevel(0.25, 0.25, 0.26, 0.042), skin, 0, 1.66, -0.005, edgeDim);
  const HAT = 0.105; // hat base above the head centre
  const crown = solid([ellipse(HAT, 0.122, 0.136), ellipse(HAT + 0.135, 0.100, 0.120, 12, 0.018), ellipse(HAT + 0.114, 0.046, 0.078)],
    { capStart: false });
  const brim = solid([ellipse(HAT + 0.008, 0.122, 0.136), ellipse(HAT + 0.004, 0.170, 0.185), ellipse(HAT - 0.012, 0.170, 0.185),
    ellipse(HAT - 0.002, 0.122, 0.136), ellipse(HAT + 0.008, 0.122, 0.136)], { capStart: false, capEnd: false });
  const hatParts = [crown, brim, bevel(0.262, 0.11, 0.15, 0.03).translate(0, 0.04, 0.06)]; // hair at the back
  for (const g of hatParts.slice(0, 2)) g.translate(0, -HAT, 0).rotateX(-0.17).translate(0, HAT, 0);
  addMesh(join(hatParts), hatMat, 0, 0, 0, edgeDim, e.headVisual, 50);
  const band = solid([ellipse(HAT + 0.011, 0.1235, 0.1375), ellipse(HAT + 0.041, 0.1185, 0.1325)], { capStart: false, capEnd: false });
  band.translate(0, -HAT, 0).rotateX(-0.17).translate(0, HAT, 0);
  addMesh(band, red, 0, 0, 0, null, e.headVisual, 1, false);
  const shades = [];
  for (const side of [-1, 1]) {
    shades.push([bevel(0.096, 0.051, 0.016, 0.004), side * 0.055, 0.025, -0.132]);
    shades.push([new THREE.BoxGeometry(0.009, 0.013, 0.15), side * 0.128, 0.035, -0.055]);
  }
  shades.push([new THREE.BoxGeometry(0.019, 0.012, 0.016), 0, 0.034, -0.132]);
  addMesh(mergeParts(shades), lens, 0, 0, 0, null, e.headVisual, 1, false);
  detail(0.196, 0.005, 0.005, 0, 0.049, -0.1415, glint, e.headVisual);

  if (observatory) {
    // Segmented porcelain half-mask and ribbed brass gorget. Attachment to
    // the face keeps its side facets tucked inside the existing cheek line.
    const mask = solid([
      oct(.061,.035,-.115,.46), oct(.105,.047,-.056,.35), oct(.116,.042,-.009,.34)
    ]).translate(0,0,-.094);
    const porcelain = mat(elite ? 0x151c27 : 0xcac4ac,.34);
    addMesh(mask, porcelain, 0,0,0, edge, e.headVisual, 28);
    const seams = [];
    for(const side of [-1,1]) {
      for(const x of [.023,.043,.063]) seams.push(new THREE.BoxGeometry(.005,.047,.009)
        .rotateZ(-side*.22).translate(side*x,-.047,-.142));
    }
    addMesh(join(seams),trim,0,0,0,null,e.headVisual);
    const insignia=[];
    for(const side of [-1,1]) {
      insignia.push(bevel(.166,.036,.176,.012).rotateZ(-side*.24).translate(side*.237,1.468,0));
      for (let i=0;i<3;i++) insignia.push(new THREE.BoxGeometry(.068,.012,.014)
        .rotateZ(side*.34).translate(side*.11,1.29+i*.028,-.165));
    }
    addMesh(join(insignia),trim,0,0,0,null);
    const badge = new THREE.TorusGeometry(.035,.006,4,16);
    addMesh(badge,glint,0,1.423,-.165,null);
  }

  // The front panels ride on the thighs: each one tilts with its own leg, so
  // the coat opens when a knee comes forward and closes behind it.
  e.stylePose = (en) => {
    for (let i = 0; i < 2; i++) {
      const q = en.legs[i].hip.quaternion;
      const forward = Math.atan2(2 * (q.y * q.z + q.w * q.x), 1 - 2 * (q.x * q.x + q.z * q.z));
      panels[i].rotation.x = THREE.MathUtils.clamp(forward, 0, 1.3) * 0.95 + 0.04;
    }
  };
}
