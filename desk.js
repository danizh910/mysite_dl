// 3D-Schreibtischszene – Daniel Luterbach
// Three.js, alles prozedural (keine externen Modelle) → schnell & leicht.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';

const stage = document.getElementById('deskStage');
const canvas = document.getElementById('deskCanvas');
const markerLayer = document.getElementById('deskMarkers');
const tooltip = document.getElementById('deskTooltip');
const panel = document.getElementById('deskPanel');
const panelBody = document.getElementById('deskPanelBody');
const panelTitle = document.getElementById('deskPanelTitle');
const panelClose = document.getElementById('deskPanelClose');

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.matchMedia('(max-width: 820px), (pointer: coarse)').matches;
const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'de');
const theme = () => document.documentElement.getAttribute('data-theme') || 'dark';

// ---------- Texte ----------
const T = {
  de: {
    projects: 'Projekte', data: 'Daten & Trading', skills: 'Skills & Ausbildung', about: 'Über mich',
    contact: 'Kontakt', stations: 'Stationen', workflow: 'Arbeitsweise', maker: 'Ausserhalb vom Büro', hello: 'Hoi! 👋',
    hint: 'Klick auf die leuchtenden Objekte',
    stationsHtml: `
      <ol class="desk-timeline">
        <li><span class="dt-year">2023 – 2027</span><strong>Entwickler digitales Business EFZ</strong><span>Zürcher Kantonalbank · Zürich</span></li>
        <li><span class="dt-year">Aktuell</span><strong>Business Engineer · Asset Management</strong><span>Prozesse und Plattform rund um Fondsmanagement, institutionelle Kunden und Pensionskassen.</span></li>
        <li><span class="dt-year">Parallel</span><strong>Berufsmaturität, technische Richtung</strong><span>Abschluss mit der Lehre im Sommer 2027.</span></li>
        <li><span class="dt-year">Ab 2027</span><strong>Nächster Schritt</strong><span>Offen für Einstiegsmöglichkeiten nach der Lehre.</span></li>
      </ol>`,
    makerHtml: `
      <div class="desk-chips">
        <div class="desk-chip"><strong>3D-Druck</strong><span>Eigene Teile entwerfen und drucken.</span></div>
        <div class="desk-chip"><strong>Smart Home</strong><span>DIY-Elektronik mit ESP32 und Sensoren.</span></div>
        <div class="desk-chip"><strong>Raspberry Pi</strong><span>Eigener AI-Assistent auf einem Raspberry Pi 5.</span></div>
      </div>`
  },
  en: {
    projects: 'Projects', data: 'Data & Trading', skills: 'Skills & Education', about: 'About me',
    contact: 'Contact', stations: 'Experience', workflow: 'How I work', maker: 'Outside the office', hello: 'Hi! 👋',
    hint: 'Click the glowing objects',
    stationsHtml: `
      <ol class="desk-timeline">
        <li><span class="dt-year">2023 – 2027</span><strong>Digital Business Developer EFZ</strong><span>Zürcher Kantonalbank · Zurich</span></li>
        <li><span class="dt-year">Current</span><strong>Business Engineer · Asset Management</strong><span>Processes and platform around fund management, institutional clients and pension funds.</span></li>
        <li><span class="dt-year">In parallel</span><strong>Vocational Baccalaureate, technical track</strong><span>Graduating together with the apprenticeship in summer 2027.</span></li>
        <li><span class="dt-year">From 2027</span><strong>Next step</strong><span>Open to entry-level opportunities after my apprenticeship.</span></li>
      </ol>`,
    makerHtml: `
      <div class="desk-chips">
        <div class="desk-chip"><strong>3D printing</strong><span>Designing and printing my own parts.</span></div>
        <div class="desk-chip"><strong>Smart home</strong><span>DIY electronics with ESP32 and sensors.</span></div>
        <div class="desk-chip"><strong>Raspberry Pi</strong><span>My own AI assistant running on a Raspberry Pi 5.</span></div>
      </div>`
  }
};

// ---------- Renderer ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, powerPreference: 'high-performance' });
} catch (e) {
  stage.classList.add('desk-failed');
  throw e;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = !isMobile;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);

// Cartoon-Shading (3 Stufen)
const gradTex = (() => {
  const d = new Uint8Array([90, 170, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();
const mat = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradTex, ...extra });

const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const cyl = (rt, rb, h, m, seg = 20) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
const sph = (r, m, ws = 24, hs = 16) => new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), m);
const place = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const shadow = (o, cast = true, recv = true) => { o.traverse((c) => { if (c.isMesh) { c.castShadow = cast; c.receiveShadow = recv; } }); return o; };

// ---------- Licht ----------
const hemi = new THREE.HemisphereLight(0xcfe8ff, 0x2a2340, 1.1);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1.5);
sun.position.set(3.5, 6, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2, near: 1, far: 16 });
sun.shadow.bias = -0.0008;
scene.add(sun);
const lamp = new THREE.PointLight(0xffc98a, 6, 5, 2);
lamp.position.set(-1.05, 1.55, 0.1);
scene.add(lamp);
const screenGlow = new THREE.PointLight(0x00e5ff, 3, 4, 2);
screenGlow.position.set(0, 1.9, -1.9);
scene.add(screenGlow);

// ---------- Raum ----------
const room = new THREE.Group();
const floorMat = mat(0x1b1e2e);
const wallMat = mat(0x171a29);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
room.add(floor);
const backWall = place(box(14, 6, 0.2, wallMat), 0, 3, -2.7);
const sideWall = place(box(0.2, 6, 14, wallMat), -3.6, 3, 0);
backWall.receiveShadow = sideWall.receiveShadow = true;
room.add(backWall, sideWall);
const rug = new THREE.Mesh(new THREE.CircleGeometry(1.9, 40), mat(0x262a44));
rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.005, -0.3); rug.receiveShadow = true;
room.add(rug);
// Fussleiste in Akzentfarbe
const trimMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
room.add(place(box(14, 0.025, 0.02, trimMat), 0, 0.12, -2.59));
room.add(place(box(0.02, 0.025, 14, trimMat), -3.49, 0.12, 0));
scene.add(room);

// ---------- Pult ----------
const deskMat = mat(0x3a2f2a);
const legMat = mat(0x22222c);
const desk = new THREE.Group();
desk.add(place(box(2.3, 0.07, 1.0, deskMat), 0, 0.76, 0.05));
[[-1.08, -0.38], [1.08, -0.38], [-1.08, 0.48], [1.08, 0.48]].forEach(([x, z]) => desk.add(place(box(0.06, 0.74, 0.06, legMat), x, 0.37, z)));
desk.add(place(box(2.1, 0.32, 0.03, legMat), 0, 0.55, 0.5)); // Sichtblende
scene.add(shadow(desk));

// Schreibtischlampe
const lampG = new THREE.Group();
lampG.add(place(cyl(0.1, 0.12, 0.03, legMat), 0, 0.81, 0));
const arm = place(cyl(0.015, 0.015, 0.6, legMat, 8), 0, 1.1, 0); lampG.add(arm);
const shade = place(cyl(0.05, 0.13, 0.13, mat(0x00b8cc), 16), 0.05, 1.4, 0.05);
shade.rotation.z = -0.5; lampG.add(shade);
const bulb = place(sph(0.04, new THREE.MeshBasicMaterial({ color: 0xffe2b0 }), 10, 8), 0.08, 1.34, 0.07);
lampG.add(bulb);
lampG.position.set(-1.0, 0, -0.25);
scene.add(shadow(lampG));

// Stuhl
const chair = new THREE.Group();
const chairMat = mat(0x2b2f45);
chair.add(place(box(0.6, 0.08, 0.55, chairMat), 0, 0.5, 0));
chair.add(place(box(0.6, 0.7, 0.08, chairMat), 0, 0.92, -0.27));
chair.add(place(cyl(0.035, 0.035, 0.45, legMat, 8), 0, 0.25, 0));
chair.add(place(cyl(0.3, 0.3, 0.03, legMat, 5), 0, 0.03, 0));
chair.position.set(0, 0, -0.85);
scene.add(shadow(chair));

// ---------- Avatar ----------
const skin = mat(0xc99673);
const hairMat = mat(0x17110f);
const sweater = mat(0xddd0bb);
const white = mat(0xf7f7f5);
const dark = mat(0x1b1410);

const avatar = new THREE.Group();
const body = new THREE.Group();
avatar.add(body);
const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.32, 6, 16), sweater);
torso.scale.set(1.2, 1, 0.78);
torso.position.y = 0.98;
body.add(torso);
const hips = place(box(0.5, 0.18, 0.42, mat(0x2b2b38)), 0, 0.6, 0.05);
body.add(hips);
// Beine (Oberschenkel nach vorn)
[-0.13, 0.13].forEach((x) => {
  const thigh = place(box(0.17, 0.15, 0.5, mat(0x2b2b38)), x, 0.6, 0.28);
  const shin = place(box(0.15, 0.5, 0.15, mat(0x2b2b38)), x, 0.32, 0.5);
  const shoe = place(box(0.16, 0.08, 0.26, white), x, 0.05, 0.56);
  body.add(thigh, shin, shoe);
});
// Kragen
const collarL = place(box(0.14, 0.05, 0.1, white), -0.08, 1.31, 0.12); collarL.rotation.set(0.4, 0.3, 0.45);
const collarR = place(box(0.14, 0.05, 0.1, white), 0.08, 1.31, 0.12); collarR.rotation.set(0.4, -0.3, -0.45);
const collarRing = place(cyl(0.12, 0.13, 0.07, white, 18), 0, 1.3, 0);
body.add(collarRing, collarL, collarR);
const neck = place(cyl(0.075, 0.085, 0.12, skin, 12), 0, 1.36, 0);
body.add(neck);

// Kopf
const head = new THREE.Group();
head.position.set(0, 1.56, 0.01);
body.add(head);
const skull = sph(0.2, skin, 28, 20); skull.scale.set(1, 1.12, 1);
head.add(skull);
// Haare: Kalotte + gerader Pony
const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.212, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), hairMat);
hairCap.scale.set(1.03, 1.12, 1.05); hairCap.position.set(0, 0.04, -0.015); hairCap.rotation.x = -0.32;
head.add(hairCap);
const fringe = place(box(0.3, 0.06, 0.06, hairMat), 0, 0.15, 0.16); fringe.rotation.x = -0.35;
head.add(fringe);
[-0.2, 0.2].forEach((x) => head.add(place(box(0.03, 0.14, 0.14, hairMat), x, 0.06, -0.01)));
// Ohren
[-0.205, 0.205].forEach((x) => { const e = sph(0.045, skin, 10, 8); e.scale.set(0.6, 1, 1); head.add(place(e, x, 0, 0)); });
// Augen, Brauen
const eyes = [];
[-0.072, 0.072].forEach((x) => {
  const w = sph(0.03, white, 12, 10); w.scale.set(1.2, 0.85, 0.5);
  const p = sph(0.019, mat(0x3a2418), 10, 8); p.position.z = 0.012;
  const eye = new THREE.Group(); eye.add(w, p); eye.position.set(x, 0.035, 0.182);
  head.add(eye); eyes.push(eye);
  const brow = place(box(0.085, 0.022, 0.025, hairMat), x, 0.088, 0.188);
  brow.rotation.z = x < 0 ? 0.08 : -0.08;
  head.add(brow);
});
// Nase, Schnurrbart, Kinnbart, Mund
const nose = place(sph(0.028, skin, 10, 8), 0, -0.02, 0.21); nose.scale.set(0.9, 1.1, 1);
head.add(nose);
const stache = place(box(0.1, 0.014, 0.02, dark), 0, -0.083, 0.2);
head.add(stache);
const smile = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.007, 6, 16, Math.PI), mat(0x8a4a3c));
smile.position.set(0, -0.1, 0.197); smile.rotation.z = Math.PI;
head.add(smile);
const goatee = place(box(0.06, 0.06, 0.03, dark), 0, -0.18, 0.165); goatee.rotation.x = 0.35;
head.add(goatee);

// Arme (Schulter → Hände auf dem Laptop)
const makeArm = (side) => {
  const g = new THREE.Group();
  g.position.set(side * 0.31, 1.16, 0.02);
  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.26, 4, 10), sweater);
  upper.position.set(0, -0.16, 0.05); upper.rotation.x = 0.35;
  const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.28, 4, 10), sweater);
  fore.position.set(-side * 0.08, -0.3, 0.3); fore.rotation.set(1.45, 0, side * 0.35);
  const hand = sph(0.055, skin, 12, 10); hand.position.set(-side * 0.15, -0.33, 0.47); hand.scale.set(1, 0.6, 1.2);
  g.add(upper, fore, hand);
  g.userData.hand = hand;
  body.add(g);
  return g;
};
const armL = makeArm(-1);
const armR = makeArm(1);
avatar.position.set(0, 0, -0.85);
scene.add(shadow(avatar, true, false));

// ---------- Canvas-Texturen ----------
const makeCanvasTex = (w, h) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return { c, ctx: c.getContext('2d'), t };
};

// Wandbildschirm: Projekte
const projTex = makeCanvasTex(768, 440);
const drawProjects = () => {
  const { ctx, c, t } = projTex;
  ctx.fillStyle = '#0a0d16'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = '#00e5ff'; ctx.font = 'bold 30px "Space Mono", monospace';
  ctx.fillText('~/' + T[lang()].projects.toLowerCase(), 34, 58);
  ctx.fillStyle = '#7c3aed'; ctx.fillRect(34, 76, 120, 4);
  const titles = [...document.querySelectorAll('#projects .project-card h3')].map((h) => h.textContent.trim()).slice(0, 5);
  ctx.font = '24px "Space Mono", monospace';
  titles.forEach((tt, i) => {
    ctx.fillStyle = '#7d859f'; ctx.fillText(String(i + 1).padStart(2, '0'), 34, 132 + i * 56);
    ctx.fillStyle = '#edf0ff'; ctx.fillText(tt, 92, 132 + i * 56);
  });
  ctx.fillStyle = '#00e5ff'; ctx.font = '20px "Space Mono", monospace';
  ctx.fillText('github.com/danizh910', 34, 412);
  t.needsUpdate = true;
};

// Chart-Bildschirm (animiert)
const chartTex = makeCanvasTex(512, 320);
const candles = [];
let price = 100;
for (let i = 0; i < 28; i++) { const o = price; price += (Math.random() - 0.45) * 4; candles.push({ o, c: price, h: Math.max(o, price) + Math.random() * 2, l: Math.min(o, price) - Math.random() * 2 }); }
const drawChart = () => {
  const { ctx, c, t } = chartTex;
  ctx.fillStyle = '#080b12'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = 'rgba(0,229,255,0.08)'; ctx.lineWidth = 1;
  for (let y = 60; y < c.height; y += 50) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }
  const vals = candles.flatMap((k) => [k.h, k.l]);
  const mx = Math.max(...vals), mn = Math.min(...vals);
  const y = (v) => 70 + (1 - (v - mn) / (mx - mn || 1)) * 220;
  const w = (c.width - 40) / candles.length;
  candles.forEach((k, i) => {
    const up = k.c >= k.o; const x = 20 + i * w + w / 2;
    ctx.strokeStyle = ctx.fillStyle = up ? '#2ee6a6' : '#ff5c7a';
    ctx.beginPath(); ctx.moveTo(x, y(k.h)); ctx.lineTo(x, y(k.l)); ctx.stroke();
    ctx.fillRect(x - w * 0.32, Math.min(y(k.o), y(k.c)), w * 0.64, Math.max(2, Math.abs(y(k.o) - y(k.c))));
  });
  const last = candles[candles.length - 1];
  const chg = ((last.c - candles[0].o) / candles[0].o) * 100;
  ctx.fillStyle = '#edf0ff'; ctx.font = 'bold 24px "Space Mono", monospace';
  ctx.fillText('BTC/CHF', 20, 40);
  ctx.fillStyle = chg >= 0 ? '#2ee6a6' : '#ff5c7a';
  ctx.fillText((chg >= 0 ? '+' : '') + chg.toFixed(2) + '%', 380, 40);
  t.needsUpdate = true;
};
const tickChart = () => {
  const last = candles[candles.length - 1];
  last.c += (Math.random() - 0.48) * 1.4;
  last.h = Math.max(last.h, last.c); last.l = Math.min(last.l, last.c);
  if (Math.random() < 0.12) { candles.shift(); const o = last.c; candles.push({ o, c: o, h: o, l: o }); }
  drawChart();
};

// Laptop-Rückseite
const laptopTex = makeCanvasTex(256, 160);
{
  const { ctx, t } = laptopTex;
  ctx.fillStyle = '#20232f'; ctx.fillRect(0, 0, 256, 160);
  const g = ctx.createLinearGradient(90, 40, 170, 120); g.addColorStop(0, '#00e5ff'); g.addColorStop(1, '#7c3aed');
  ctx.fillStyle = g; ctx.font = 'bold 54px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('DL', 128, 100);
  t.needsUpdate = true;
}

// Pinnwand
const boardTex = makeCanvasTex(512, 384);
const drawBoard = () => {
  const { ctx, c, t } = boardTex;
  ctx.fillStyle = '#b48a5c'; ctx.fillRect(0, 0, c.width, c.height);
  const notes = lang() === 'en'
    ? [['1', 'Understand\nthe problem'], ['2', 'Build\npragmatically'], ['3', 'Use AI\nwisely'], ['4', 'Test &\ndocument']]
    : [['1', 'Problem\nverstehen'], ['2', 'Pragmatisch\nbauen'], ['3', 'AI sinnvoll\neinsetzen'], ['4', 'Testen &\ndokumentieren']];
  const cols = ['#fff27a', '#7ff0ff', '#ffb2d9', '#b9ff9a'];
  notes.forEach(([n, txt], i) => {
    const x = 34 + (i % 2) * 240, y = 30 + Math.floor(i / 2) * 175;
    ctx.save(); ctx.translate(x + 105, y + 75); ctx.rotate((i % 2 ? 1 : -1) * 0.04); ctx.translate(-105, -75);
    ctx.fillStyle = cols[i]; ctx.fillRect(0, 0, 210, 150);
    ctx.fillStyle = '#222'; ctx.font = 'bold 30px "Space Mono", monospace'; ctx.fillText(n, 14, 38);
    ctx.font = '22px "Space Mono", monospace';
    txt.split('\n').forEach((l, j) => ctx.fillText(l, 14, 80 + j * 28));
    ctx.restore();
  });
  t.needsUpdate = true;
};

// ---------- Klickbare Objekte ----------
const clickables = [];
const addClickable = (key, group, opts) => {
  group.userData.key = key;
  const mats = [];
  group.traverse((c) => { if (c.isMesh && c.material && 'emissive' in c.material) { c.material = c.material.clone(); mats.push(c.material); } });
  clickables.push({ key, group, mats, ...opts });
  scene.add(group);
};
const screenFrame = (w, h, tex) => {
  const g = new THREE.Group();
  g.add(box(w + 0.08, h + 0.08, 0.05, mat(0x111216)));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
  scr.position.z = 0.027; g.add(scr);
  return g;
};

// Wandbildschirm Projekte
const projScreen = screenFrame(1.5, 0.86, projTex.t);
projScreen.position.set(-0.85, 2.05, -2.57);
addClickable('projects', projScreen, { section: '#projects', label: 'projects', anchor: [0, 0.55, 0] });

// Chart-Bildschirm
const chartScreen = screenFrame(1.05, 0.66, chartTex.t);
chartScreen.position.set(0.68, 2.05, -2.57);
addClickable('data', chartScreen, { custom: 'data', label: 'data', anchor: [0, 0.45, 0] });

// Bücherstapel
const books = new THREE.Group();
[[0x00a7c2, 0.36, 0.06, 0.25, 0.04], [0x7c3aed, 0.33, 0.05, 0.23, -0.06], [0xe8e2d0, 0.35, 0.055, 0.24, 0.1], [0xff7a59, 0.3, 0.05, 0.22, -0.02]]
  .reduce((y, [c, w, h, d, r]) => { const b = place(box(w, h, d, mat(c)), 0, y + h / 2, 0); b.rotation.y = r; books.add(b); return y + h; }, 0);
books.position.set(0.86, 0.795, -0.12);
addClickable('skills', shadow(books), { section: '#skills', label: 'skills', anchor: [0, 0.4, 0] });

// Kaffeetasse mit Dampf
const mug = new THREE.Group();
mug.add(place(cyl(0.065, 0.058, 0.14, mat(0x00e5ff), 18), 0, 0.07, 0));
const handle = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.012, 6, 12), mat(0x00e5ff));
handle.position.set(0.075, 0.075, 0); mug.add(handle);
mug.add(place(cyl(0.056, 0.056, 0.01, mat(0x3b2416), 18), 0, 0.13, 0));
const steam = [];
for (let i = 0; i < 3; i++) { const s = sph(0.022, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }), 8, 6); s.position.set(0, 0.2 + i * 0.07, 0); mug.add(s); steam.push(s); }
mug.position.set(0.55, 0.795, 0.3);
addClickable('about', shadow(mug), { section: '#about', label: 'about', anchor: [0, 0.45, 0] });

// Handy
const phone = new THREE.Group();
phone.add(box(0.09, 0.012, 0.18, mat(0x15151b)));
const phoneScr = new THREE.Mesh(new THREE.PlaneGeometry(0.078, 0.165), new THREE.MeshBasicMaterial({ color: 0x00e5ff }));
phoneScr.rotation.x = -Math.PI / 2; phoneScr.position.y = 0.007; phone.add(phoneScr);
phone.position.set(-0.55, 0.8, 0.32); phone.rotation.y = 0.35;
addClickable('contact', shadow(phone), { section: '#contact', label: 'contact', anchor: [0, 0.32, 0] });

// Badge / Lanyard
const badge = new THREE.Group();
badge.add(box(0.11, 0.008, 0.16, mat(0xffffff)));
badge.add(place(box(0.11, 0.009, 0.045, mat(0x0a5cc2)), 0, 0.001, -0.055));
const lanyard = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.008, 4, 28), mat(0x0a5cc2));
lanyard.rotation.x = Math.PI / 2; lanyard.position.set(0, 0.002, -0.24); lanyard.scale.set(0.8, 1.2, 1);
badge.add(lanyard);
badge.position.set(-0.85, 0.8, 0.28); badge.rotation.y = -0.4;
addClickable('stations', shadow(badge), { custom: 'stations', label: 'stations', anchor: [0, 0.32, 0] });

// Pinnwand
const board = new THREE.Group();
board.add(box(1.0, 0.75, 0.04, mat(0x6b4b2e)));
const boardFace = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.7), new THREE.MeshBasicMaterial({ map: boardTex.t }));
boardFace.position.z = 0.022; board.add(boardFace);
board.position.set(-2.35, 1.85, -2.57);
addClickable('workflow', board, { section: '#workflow', label: 'workflow', anchor: [0, 0.5, 0] });

// Regal mit 3D-Drucker & Pflanze
const shelf = new THREE.Group();
shelf.add(place(box(1.1, 0.05, 0.35, deskMat), 0, 1.0, 0));
shelf.add(place(box(1.1, 0.05, 0.35, deskMat), 0, 0.5, 0));
[-0.53, 0.53].forEach((x) => shelf.add(place(box(0.04, 1.02, 0.35, deskMat), x, 0.5, 0)));
// kleine Bücher im Regal
[0x00a7c2, 0xe8e2d0, 0x7c3aed, 0x2b2f45, 0xff7a59].forEach((c, i) => shelf.add(place(box(0.06, 0.3 - (i % 2) * 0.05, 0.22, mat(c)), -0.4 + i * 0.07, 0.68 - (i % 2) * 0.025, 0)));
shelf.position.set(2.2, 0, -2.4);
scene.add(shadow(shelf));
const printer = new THREE.Group();
printer.add(place(box(0.34, 0.04, 0.3, mat(0xf0f0f0)), 0, 0.02, 0));
printer.add(place(box(0.03, 0.36, 0.03, mat(0xf0f0f0)), -0.15, 0.2, -0.1));
printer.add(place(box(0.32, 0.03, 0.04, mat(0x2b2b30)), 0, 0.3, -0.06));
const nozzle = place(box(0.06, 0.06, 0.06, mat(0x2ee6a6)), 0, 0.26, -0.03);
printer.add(nozzle);
printer.add(place(box(0.24, 0.015, 0.24, mat(0x222)), 0, 0.045, 0.02));
const printPart = place(cyl(0.04, 0.05, 0.06, mat(0xff7a59), 6), 0, 0.085, 0.02);
printer.add(printPart);
printer.position.set(2.1, 1.025, -2.4);
addClickable('maker', shadow(printer), { custom: 'maker', label: 'maker', anchor: [0, 0.6, 0] });

// Pflanze (Deko)
const plant = new THREE.Group();
plant.add(place(cyl(0.16, 0.12, 0.3, mat(0xe8e2d0), 14), 0, 0.15, 0));
for (let i = 0; i < 7; i++) {
  const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.55, 5), mat(0x2f9e6a));
  const a = (i / 7) * Math.PI * 2;
  leaf.position.set(Math.cos(a) * 0.07, 0.52, Math.sin(a) * 0.07);
  leaf.rotation.set(Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4);
  plant.add(leaf);
}
plant.position.set(-2.8, 0, -2.0);
scene.add(shadow(plant));

// Laptop (Deko; Rückseite zum Besucher)
const laptop = new THREE.Group();
laptop.add(place(box(0.5, 0.02, 0.34, mat(0x2a2d3a)), 0, 0.01, 0));
const lid = new THREE.Group();
lid.add(place(box(0.5, 0.32, 0.015, mat(0x2a2d3a)), 0, 0.16, 0));
const lidLogo = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.125), new THREE.MeshBasicMaterial({ map: laptopTex.t }));
lidLogo.position.set(0, 0.17, 0.009); lid.add(lidLogo);
lid.position.set(0, 0.02, 0.16); lid.rotation.x = -0.25;
laptop.add(lid);
laptop.position.set(0, 0.795, -0.05);
scene.add(shadow(laptop));
// Avatar selbst ist auch klickbar (winkt)
const avatarClick = { key: 'avatar', group: avatar, mats: [], custom: 'hello' };
clickables.push(avatarClick);

// ---------- Theme ----------
const applySceneTheme = () => {
  const light = theme() === 'light';
  const bg = light ? 0xe9ebf5 : 0x0b0c14;
  scene.background = new THREE.Color(bg);
  scene.fog = new THREE.Fog(bg, 9, 18);
  wallMat.color.set(light ? 0xdfe2f0 : 0x171a29);
  floorMat.color.set(light ? 0xcfd2e2 : 0x1b1e2e);
  rug.material.color.set(light ? 0xbfc4dc : 0x262a44);
  trimMat.color.set(light ? 0x006da8 : 0x00e5ff);
  hemi.intensity = light ? 1.5 : 1.1;
  lamp.intensity = light ? 3 : 6;
  screenGlow.intensity = light ? 0.6 : 3;
  sun.intensity = light ? 1.7 : 1.3;
  stage.dataset.ready && render();
};

// ---------- Marker (HTML-Buttons, tastaturbedienbar) ----------
const markers = clickables.filter((c) => c.label).map((c) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'desk-marker';
  b.innerHTML = '<span class="desk-marker-dot"></span><span class="desk-marker-label"></span>';
  b.addEventListener('click', () => focusOn(c));
  b.addEventListener('mouseenter', () => setHover(c));
  b.addEventListener('mouseleave', () => setHover(null));
  markerLayer.appendChild(b);
  c.marker = b;
  return c;
});
const updateLabels = () => {
  const L = T[lang()];
  markers.forEach((c) => { c.marker.querySelector('.desk-marker-label').textContent = L[c.label]; c.marker.setAttribute('aria-label', L[c.label]); });
  document.getElementById('deskHint').textContent = L.hint;
  drawProjects(); drawBoard();
};

// ---------- Kamera ----------
const home = { pos: new THREE.Vector3(), target: new THREE.Vector3(0, 1.25, -1.0) };
const camPos = new THREE.Vector3();
const camTarget = new THREE.Vector3();
const goalPos = new THREE.Vector3();
const goalTarget = new THREE.Vector3();
let focused = null;

const setHome = () => {
  const aspect = stage.clientWidth / stage.clientHeight;
  const dist = aspect < 0.8 ? 10 : aspect < 1.2 ? 7.4 : 6.2;
  home.target.set(aspect < 0.8 ? 0.15 : aspect > 1.3 ? -0.8 : -0.4, 1.2, -0.95);
  home.pos.copy(home.target).add(new THREE.Vector3(0.42, 0.22, 1).normalize().multiplyScalar(dist));
};

const resize = () => {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  setHome();
  if (!focused) { goalPos.copy(home.pos); goalTarget.copy(home.target); }
  render();
};

const worldPos = (c) => { const v = new THREE.Vector3(); c.group.getWorldPosition(v); return v; };

// ---------- Panel ----------
const fillPanel = (c) => {
  const L = T[lang()];
  panelBody.innerHTML = '';
  if (c.section) {
    const src = document.querySelector(c.section);
    const clone = src.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    clone.querySelectorAll('.section-header').forEach((n) => n.remove());
    clone.querySelectorAll('.reveal').forEach((n) => n.classList.add('visible'));
    clone.querySelectorAll('.skill-bar-fill').forEach((n) => n.classList.add('animated'));
    [...clone.childNodes].forEach((n) => panelBody.appendChild(n));
    panelBody.querySelectorAll('[data-email]').forEach((b) => b.addEventListener('click', () => navigator.clipboard?.writeText(b.dataset.email)));
  } else if (c.custom === 'data') {
    const cards = [...document.querySelectorAll('#projects .project-card')].slice(0, 2).map((n) => n.cloneNode(true));
    const grid = document.createElement('div'); grid.className = 'project-grid desk-grid-1';
    cards.forEach((n) => { n.classList.add('visible'); grid.appendChild(n); });
    panelBody.appendChild(grid);
  } else if (c.custom === 'stations') {
    panelBody.innerHTML = L.stationsHtml;
  } else if (c.custom === 'maker') {
    panelBody.innerHTML = L.makerHtml;
  }
  panelTitle.textContent = L[c.label];
};

const openPanel = (c) => {
  fillPanel(c);
  panel.hidden = false;
  requestAnimationFrame(() => panel.classList.add('open'));
  stage.classList.add('is-focused');
  panelClose.focus({ preventScroll: true });
};

const closePanel = () => {
  panel.classList.remove('open');
  stage.classList.remove('is-focused');
  setTimeout(() => { if (!panel.classList.contains('open')) panel.hidden = true; }, 350);
  const back = focused;
  focused = null; lookAtTarget = null;
  goalPos.copy(home.pos); goalTarget.copy(home.target);
  back?.marker?.focus({ preventScroll: true });
};

let lookAtTarget = null;
let waveUntil = 0;
const bubble = document.getElementById('deskBubble');
const focusOn = (c) => {
  if (c.custom === 'hello') {
    waveUntil = clock.elapsedTime + 2.2;
    bubble.textContent = T[lang()].hello + ' ' + T[lang()].hint;
    bubble.classList.add('show');
    setTimeout(() => bubble.classList.remove('show'), 2600);
    return;
  }
  focused = c;
  const p = worldPos(c);
  lookAtTarget = p.clone();
  const dir = new THREE.Vector3().subVectors(home.pos, p).normalize();
  const isWall = c.key === 'projects' || c.key === 'data' || c.key === 'workflow';
    if (isWall) dir.set(0.15, 0.05, 1).normalize();
  const dist = isWall ? 2.3 : 1.9;
  const aspect = stage.clientWidth / stage.clientHeight;
  // Objekt links vom Panel platzieren (Desktop) bzw. oben (Mobile)
  goalTarget.copy(p);
  goalPos.copy(p).addScaledVector(dir, aspect < 0.8 ? dist * 1.5 : dist);
  if (aspect >= 0.8) { const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize(); goalTarget.addScaledVector(right, -dist * 0.33); }
  else goalTarget.y -= dist * 0.35;
  if (reduced) { camPos.copy(goalPos); camTarget.copy(goalTarget); }
  openPanel(c);
};

panelClose.addEventListener('click', closePanel);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && focused) closePanel(); });

// ---------- Hover / Raycast ----------
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const pointer = { x: 0, y: 0 };
let hovered = null;
const setHover = (c) => {
  if (hovered === c) return;
  hovered?.mats.forEach((m) => m.emissive.set(0x000000));
  hovered?.marker?.classList.remove('hover');
  hovered = c;
  if (c) {
    c.mats.forEach((m) => m.emissive.set(0x0b4a55));
    c.marker?.classList.add('hover');
    canvas.style.cursor = 'pointer';
    if (c.label) { tooltip.textContent = T[lang()][c.label]; tooltip.classList.add('show'); }
  } else { canvas.style.cursor = ''; tooltip.classList.remove('show'); }
};
const pick = (cx, cy) => {
  const r = canvas.getBoundingClientRect();
  ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(clickables.map((c) => c.group), true);
  if (!hits.length) return null;
  let o = hits[0].object;
  while (o && !clickables.find((c) => c.group === o)) o = o.parent;
  return clickables.find((c) => c.group === o) || null;
};
canvas.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  if (e.pointerType === 'mouse') {
    setHover(pick(e.clientX, e.clientY));
    tooltip.style.transform = `translate(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 14}px)`;
  }
});
canvas.addEventListener('pointerleave', () => setHover(null));
canvas.addEventListener('click', (e) => { const c = pick(e.clientX, e.clientY); if (c) focusOn(c); else if (focused) closePanel(); });

// ---------- Loop ----------
const clock = new THREE.Clock();
let running = false;
let chartAcc = 0;
const tmp = new THREE.Vector3();

const projectMarkers = () => {
  const w = stage.clientWidth, h = stage.clientHeight;
  markers.forEach((c) => {
    c.group.localToWorld(tmp.set(...c.anchor));
    tmp.project(camera);
    const vis = tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05;
    c.marker.style.transform = `translate(${(tmp.x * 0.5 + 0.5) * w}px, ${(-tmp.y * 0.5 + 0.5) * h}px)`;
    c.marker.classList.toggle('hidden', !vis || !!focused);
  });
  if (bubble.classList.contains('show')) {
    head.localToWorld(tmp.set(0, 0.42, 0)); tmp.project(camera);
    bubble.style.transform = `translate(${(tmp.x * 0.5 + 0.5) * w}px, ${(-tmp.y * 0.5 + 0.5) * h}px)`;
  }
};

const render = () => { renderer.render(scene, camera); projectMarkers(); };

const animate = () => {
  if (!running) return;
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  const k = reduced ? 1 : 1 - Math.pow(0.0015, dt);

  // Kamera (mit leichter Parallaxe in der Übersicht)
  if (!focused) {
    goalPos.copy(home.pos).add(tmp.set(pointer.x * 0.35, -pointer.y * 0.18, 0));
    goalTarget.copy(home.target);
  }
  camPos.lerp(goalPos, k); camTarget.lerp(goalTarget, k);
  camera.position.copy(camPos); camera.lookAt(camTarget);

  if (!reduced) {
    // Atmen
    torso.scale.y = 1 + Math.sin(t * 1.6) * 0.012;
    head.position.y = 1.56 + Math.sin(t * 1.6) * 0.004;
    // Kopf schaut zur Maus oder zum gewählten Objekt
    let yaw = pointer.x * 0.45, pitch = pointer.y * 0.2;
    if (lookAtTarget) {
      head.getWorldPosition(tmp);
      const d = new THREE.Vector3().subVectors(lookAtTarget, tmp);
      yaw = THREE.MathUtils.clamp(Math.atan2(d.x, d.z), -1.1, 1.1);
      pitch = THREE.MathUtils.clamp(-Math.atan2(d.y, Math.hypot(d.x, d.z)), -0.5, 0.4);
    }
    head.rotation.y += (yaw - head.rotation.y) * Math.min(1, dt * 5);
    head.rotation.x += (pitch - head.rotation.x) * Math.min(1, dt * 5);
    // Blinzeln
    const blink = (t % 4.2) < 0.12 ? 0.1 : 1;
    eyes.forEach((e) => { e.scale.y = blink; });
    // Tippen bzw. Winken
    if (t < waveUntil) {
      armR.rotation.x = -1.9; armR.rotation.z = 0.25 + Math.sin(t * 14) * 0.35;
      armL.userData.hand.position.y = -0.33;
    } else {
      armR.rotation.x += (0 - armR.rotation.x) * Math.min(1, dt * 6);
      armR.rotation.z += (0 - armR.rotation.z) * Math.min(1, dt * 6);
      armL.userData.hand.position.y = -0.33 + Math.max(0, Math.sin(t * 13)) * 0.015;
      armR.userData.hand.position.y = -0.33 + Math.max(0, Math.sin(t * 13 + 1.7)) * 0.015;
    }
    // Dampf, Drucker, Lampe
    steam.forEach((s, i) => {
      const p = (t * 0.35 + i / 3) % 1;
      s.position.set(Math.sin(t * 2 + i) * 0.015, 0.18 + p * 0.22, 0);
      s.material.opacity = 0.35 * (1 - p);
      s.scale.setScalar(0.8 + p);
    });
    nozzle.position.x = Math.sin(t * 2.4) * 0.09;
    printPart.rotation.y = t * 0.3;
    phoneScr.material.color.setHSL(0.52, 1, 0.45 + Math.sin(t * 2) * 0.08);
    chartAcc += dt;
    if (chartAcc > 0.25) { chartAcc = 0; tickChart(); }
  }
  render();
};

const start = () => { if (running) return; running = true; clock.getDelta(); animate(); };
const stop = () => { running = false; };

// Nur rendern, wenn sichtbar
new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), { threshold: 0.02 }).observe(stage);
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (stage.getBoundingClientRect().bottom > 0) start(); });

// Sprache & Theme beobachten
new MutationObserver((m) => {
  m.forEach((r) => {
    if (r.attributeName === 'lang') { updateLabels(); if (focused) fillPanel(focused); }
    if (r.attributeName === 'data-theme') applySceneTheme();
  });
}).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });

// ---------- Init ----------
window.addEventListener('resize', resize);
drawChart();
updateLabels();
applySceneTheme();
resize();
camPos.copy(home.pos).add(new THREE.Vector3(1.5, 1.2, 2.5));
camTarget.copy(home.target);
if (reduced) camPos.copy(home.pos);
document.fonts?.ready.then(() => { drawProjects(); drawBoard(); });
stage.dataset.ready = '1';
stage.classList.add('desk-ready');
render();
start();
window.__desk = { scene, camera, renderer, render, clickables, focusOn, closePanel };
