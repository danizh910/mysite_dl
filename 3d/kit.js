// Gemeinsame Bausteine für alle Modelle: Materialien und Grundformen.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { RoundedBoxGeometry };

// Sauberes, mattes Material (wie lackiertes Holz/Kunststoff) – wirkt mit dem Umgebungslicht weich und hochwertig
export const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0, envMapIntensity: 0.55, ...extra });
export const glow = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...extra });
export const screenMat = (map, color = 0xdedede) => new THREE.MeshBasicMaterial({ map, color, toneMapped: false });

const geoCache = new Map();
const cached = (key, make) => { if (!geoCache.has(key)) geoCache.set(key, make()); return geoCache.get(key); };

// Abgerundete Box (Radius automatisch begrenzt)
export const rbox = (w, h, d, m, r = 0.02, seg = 4) => {
  const rr = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4);
  return new THREE.Mesh(cached(`rb${w}|${h}|${d}|${rr}|${seg}`, () => new RoundedBoxGeometry(w, h, d, seg, rr)), m);
};
export const box = (w, h, d, m) => new THREE.Mesh(cached(`b${w}|${h}|${d}`, () => new THREE.BoxGeometry(w, h, d)), m);
export const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(cached(`c${rt}|${rb}|${h}|${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg)), m);
export const sph = (r, m, ws = 24, hs = 16) => new THREE.Mesh(cached(`s${r}|${ws}|${hs}`, () => new THREE.SphereGeometry(r, ws, hs)), m);
export const capsule = (r, l, m, seg = 12) => new THREE.Mesh(cached(`k${r}|${l}|${seg}`, () => new THREE.CapsuleGeometry(r, l, 6, seg)), m);
export const torus = (r, t, m, rs = 8, ts = 24, arc = Math.PI * 2) => new THREE.Mesh(cached(`t${r}|${t}|${rs}|${ts}|${arc}`, () => new THREE.TorusGeometry(r, t, rs, ts, arc)), m);
export const plane = (w, h, m) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);

export const at = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); return o; };
export const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };
export const group = (...children) => { const g = new THREE.Group(); children.forEach((c) => g.add(c)); return g; };
export const shadows = (o, cast = true, recv = true) => { o.traverse((c) => { if (c.isMesh) { c.castShadow = cast; c.receiveShadow = recv; } }); return o; };

export const canvasTexture = (w, h) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return { c, ctx: c.getContext('2d'), t };
};

export const roundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
};

export { THREE };
