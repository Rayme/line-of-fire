// Shared building blocks for guard styles. A style module exports
// `build(kit)` and fills in the visible parts of one guard; the Enemy class
// keeps ownership of joints, gun, lights and invisible hitboxes so that every
// style plays identically.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Rim light. Dark suits vanish into the fog at range, so every guard material
// adds a pale fresnel term as emissive light: faces seen edge-on lift off the
// background while faces turned to the camera stay dark. It is one extra
// shader variant for the whole game, shared by all guards.
export const RIM_COLOR = { value: new THREE.Color(0xa9bfd6) };
export const RIM_POWER = { value: 2.4 };
export function addRimLight(material, strength) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uRimColor = RIM_COLOR;
    shader.uniforms.uRimPower = RIM_POWER;
    shader.uniforms.uRimStrength = { value: strength };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRimColor;\nuniform float uRimPower;\nuniform float uRimStrength;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float rimFacing = saturate(dot(normalize(vViewPosition), normal));
        totalEmissiveRadiance += uRimColor * (pow(1.0 - rimFacing, uRimPower) * uRimStrength);`);
  };
  material.customProgramCacheKey = () => 'guard-rim';
  return material;
}

// Merge box-like parts into one non-indexed geometry: fewer draw calls for
// small accessories that never move relative to each other.
export function mergeParts(parts) {
  const merged = mergeGeometries(parts.map(([geometry, x, y, z]) => {
    const part = geometry.index ? geometry.toNonIndexed() : geometry;
    part.translate(x, y, z);
    return part;
  }));
  for (const [geometry] of parts) geometry.dispose();
  return merged;
}

// Hitboxes are never drawn and never write depth; bullets raycast them.
export const invisibleHitMaterial = new THREE.MeshBasicMaterial({
  transparent: true,
  visible: false,
  opacity: 0,
  depthWrite: false,
  colorWrite: false,
});

// The THREE namespace is deliberately not passed on: handing the namespace
// object to another module makes esbuild keep every three.js export (the
// bundle grew by 160 KB when it did). Style modules import three themselves.
export function createKit(enemy) {
  return {
    RoundedBoxGeometry,
    mergeGeometries,
    addRimLight,
    mergeParts,
    invisibleHitMaterial,
    enemy,
    // 0..2, picks the suit tint; derived from the numeric part of the guard id.
    variant: (parseInt(enemy.id.replace(/\D/g, ''), 10) || 0) % 3,
    elite: !!enemy.elite,
  };
}
