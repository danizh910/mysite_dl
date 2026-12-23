// 3D-Portfolio Daniel Luterbach – Szene, Kameraregie, automatische Tour.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { at, rot, mat, rbox, shadows } from './kit.js';
import { createAvatar } from './avatar.js';
import * as P from './props.js';
import { STATIONS, UI, PROJECTS, CONTACT } from './content.js';
import { music as player } from './music.js';

const $ = (id) => document.getElementById(id);
const stage = $('deskStage');
const canvas = $('deskCanvas');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.matchMedia('(max-width: 820px), (pointer: coarse)').matches;
const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'de');
const L = () => UI[lang()];
const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';

// ---------- Renderer ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, powerPreference: 'high-performance' });
} catch (err) { stage.classList.add('desk-failed'); document.body.classList.add('no3d'); throw err; }
// Auflösung passt sich der Leistung an (siehe adaptQuality)
const DPR_MAX = Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2);
const DPR_MIN = Math.min(1, window.devicePixelRatio);
let dpr = Math.min(DPR_MAX, isMobile ? 1.5 : Math.max(1.5, window.devicePixelRatio));
renderer.setPixelRatio(dpr);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = !isMobile;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false; // Schatten nur neu berechnen, wenn sich etwas bewegt

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);

// Weiches Studio-Umgebungslicht (einmal berechnet, kostet danach nichts)
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
pmrem.dispose();

// ---------- Licht ----------
const hemi = new THREE.HemisphereLight(0xcfe8ff, 0x2a2340, 0.35);
const sun = new THREE.DirectionalLight(0xfff4e6, 1.6);
sun.position.set(3.5, 6.5, 4.5);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 4;
Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4, bottom: -2, near: 1, far: 18 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.02;
const lampLight = new THREE.PointLight(0xffc98a, 0, 3.5, 2);
const screenLight = new THREE.PointLight(0x00e5ff, 0, 4.5, 2);
screenLight.position.set(-0.1, 2.0, -1.9);
const windowLight = new THREE.PointLight(0x8a7dff, 1.2, 4, 2);
windowLight.position.set(-2.9, 1.9, 0.9);
// Kantenlicht von hinten: hebt die Figur vom dunklen Hintergrund ab
const rim = new THREE.DirectionalLight(0x8fe3ff, 1.4);
rim.position.set(-1.2, 2.6, -3.5);
rim.target.position.set(0, 1.3, -0.68);
scene.add(hemi, sun, lampLight, screenLight, windowLight, rim, rim.target);

// ---------- Objekte platzieren ----------
const room = P.createRoom();
scene.add(room);
const windowObj = P.createWindow();
scene.add(windowObj);
const setDayNight = () => { const h = new Date().getHours(); windowObj.userData.setDay(h >= 7 && h < 18); };
setDayNight();
setInterval(setDayNight, 10 * 60 * 1000);
const desk = P.createDesk(); scene.add(desk);
const lamp = at(P.createLamp(), -0.95, 0, -0.25); scene.add(lamp);
lampLight.position.set(-0.75, 1.35, -0.25);
const laptop = at(P.createLaptop(), 0, 0.8, -0.1); scene.add(laptop);
const avatar = createAvatar();
at(avatar.seat, 0, 0, -0.68);
scene.add(avatar.seat);

const projScreen = at(P.createProjectScreen(PROJECTS), -0.82, 2.05, -2.55);
const chartScreen = at(P.createChartScreen(), 0.78, 2.05, -2.55);
const books = at(P.createBooks(), 0.82, 0.8, -0.18);
const mug = at(P.createMug(), 0.45, 0.8, 0.3);
const badge = at(rot(P.createBadge(), 0, -0.35, 0), -0.62, 0.805, 0.3);
const card = at(rot(P.createBusinessCard(), 0, 0.15, 0), -0.22, 0.822, 0.36);
const diploma = at(P.createDiploma(), -2.4, 1.95, -2.56);
const cork = at(rot(P.createCorkboard(lang), 0, Math.PI / 2, 0), -3.46, 1.75, -1.1);
const sideboard = at(rot(shadows(rbox(1.2, 0.5, 0.42, mat(P.palette.woodLight), 0.03)), 0, -0.45, 0), 2.5, 0.25, -1.05);
const music = at(rot(P.createMusicCorner(), 0, -0.45, 0), 2.5, 0.5, -1.05);
const shelf = at(P.createShelf(), 2.1, 0, -2.38);
const plantA = at(P.createPlant(), -2.95, 0, -2.1);
const plantB = at(rot(P.createPlant(), 0, 1, 0), 3.1, 0, 0.1); plantB.scale.setScalar(0.85);
scene.add(projScreen, chartScreen, books, mug, badge, card, diploma, cork, sideboard, music, shelf, plantA, plantB);
const tickers = [projScreen, chartScreen, mug, music, shelf];

// ---------- Klickbare Objekte ----------
const clickables = {};
const addClickable = (key, obj, anchorY = 0.3) => {
  const mats = [];
  obj.traverse((c) => { if (c.isMesh && c.material && 'emissive' in c.material) { c.material = c.material.clone(); mats.push(c.material); } });
  clickables[key] = { key, obj, mats, anchor: new THREE.Vector3(0, anchorY, 0) };
};
addClickable('avatar', avatar.seat, 1.95);
addClickable('data', chartScreen, 0.5);
addClickable('projects', projScreen, 0.6);
addClickable('diploma', diploma, 0.45);
addClickable('badge', badge, 0.22);
addClickable('skills', books, 0.45);
addClickable('card', card, 0.18);
addClickable('workflow', cork, 0.52);
addClickable('speaker', music, 0.65);
addClickable('record', music.userData.deck, 0.15);
addClickable('lamp', lamp, 1.5);
const worldOf = (key, v = new THREE.Vector3()) => {
  const c = clickables[key];
  if (key === 'avatar') return avatar.headWorld(v);
  return c.obj.getWorldPosition(v).add(key === 'skills' ? new THREE.Vector3(0, 0.15, 0) : key === 'speaker' ? new THREE.Vector3(0, 0.25, 0) : new THREE.Vector3());
};

// ---------- Kameraregie ----------
const SHOTS = {
  home: { dir: [0.45, 0.26, 1], dist: 6.4 },
  avatar: { dir: [0.32, 0.14, 1], dist: 2.9 },
  data: { dir: [0.32, 0.2, 1], dist: 3.0 },
  projects: { dir: [-0.3, 0.2, 1], dist: 3.3 },
  diploma: { dir: [0.35, -0.04, 1], dist: 2.6 },
  badge: { dir: [0.2, 0.9, 0.75], dist: 1.7 },
  skills: { dir: [0.5, 0.42, 1], dist: 2.2 },
  mug: { dir: [0.3, 0.55, 1], dist: 1.7 },
  card: { dir: [0.12, 1.1, 0.7], dist: 1.25 },
  workflow: { dir: [0.8, 0.06, 0.75], dist: 2.6 },
  speaker: { dir: [-0.4, 0.3, 1], dist: 3.0 }
};
const cam = { pos: new THREE.Vector3(), tgt: new THREE.Vector3(), fromPos: new THREE.Vector3(), fromTgt: new THREE.Vector3(), toPos: new THREE.Vector3(), toTgt: new THREE.Vector3(), t: 1, dur: 1.8, drift: 0 };
const UP = new THREE.Vector3(0, 1, 0);
const aspect = () => stage.clientWidth / Math.max(1, stage.clientHeight);

// Shot berechnen; sx/sy verschieben das Objekt im Bild (Platz für Caption/Panel)
const computeShot = (key, sx = 0, sy = 0) => {
  const s = SHOTS[key] || SHOTS.home;
  const a = aspect();
  const target = key === 'home' ? new THREE.Vector3(a > 1.3 ? -0.55 : a < 0.8 ? 0.1 : -0.25, 1.15, -0.95) : worldOf(key);
  const dir = new THREE.Vector3(...s.dir);
  if (a < 0.8 && key !== 'home') dir.y += ['data', 'projects', 'diploma'].includes(key) ? 0.35 : 0.2;
  dir.normalize();
  const dist = s.dist * (a < 0.8 ? (key === 'home' ? 1.6 : 1.9) : a < 1.2 ? 1.25 : 1);
  const pos = target.clone().addScaledVector(dir, dist);
  const fwd = target.clone().sub(pos).normalize();
  const right = new THREE.Vector3().crossVectors(fwd, UP).normalize();
  const up = new THREE.Vector3().crossVectors(right, fwd).normalize();
  const shift = right.multiplyScalar(-sx * dist).add(up.multiplyScalar(-sy * dist));
  return { pos: pos.add(shift), tgt: target.add(shift) };
};

const goTo = (key, sx = 0, sy = 0, dur = 1.8) => {
  const s = computeShot(key, sx, sy);
  cam.fromPos.copy(cam.pos); cam.fromTgt.copy(cam.tgt);
  cam.toPos.copy(s.pos); cam.toTgt.copy(s.tgt);
  cam.t = reduced ? 1 : 0; cam.dur = dur; cam.key = key; cam.sx = sx; cam.sy = sy;
};
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

// ---------- UI-Elemente ----------
const ui = {
  dock: $('deskDock'), panel: $('deskPanel'), panelTitle: $('deskPanelTitle'), panelKicker: $('deskPanelKicker'), panelBody: $('deskPanelBody'),
  panelClose: $('deskPanelClose'), panelPrev: $('deskPanelPrev'), panelNext: $('deskPanelNext'),
  markers: $('deskMarkers'), tooltip: $('deskTooltip'), hint: $('deskHint'), card: $('bizCard'), cardInner: $('bizCardInner'), cardClose: $('bizCardClose')
};
const stationByTarget = (t) => STATIONS.find((s) => s.target === t);
const targetToStation = { avatar: 'about', data: 'story', diploma: 'career', badge: 'career', projects: 'projects', skills: 'projects', speaker: 'life', workflow: 'next', card: 'card' };
const TOY_LABEL = { record: { de: 'Platte abspielen', en: 'Play record' }, lamp: { de: 'Licht an/aus', en: 'Light on/off' } };
const labelFor = (key) => { if (TOY_LABEL[key]) return TOY_LABEL[key][lang()]; const st = STATIONS.find((s) => s.key === targetToStation[key]); return st ? st[lang()].label : ''; };

// Dezente Punkte an den Objekten (ohne Text – Beschriftung kommt beim Hover)
const markerKeys = ['avatar', 'data', 'diploma', 'projects', 'speaker', 'workflow', 'card'];
markerKeys.forEach((k) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'desk-marker';
  b.innerHTML = '<span class="desk-marker-dot"></span>';
  b.addEventListener('click', () => openStation(targetToStation[k]));
  b.addEventListener('mouseenter', () => setHover(clickables[k], b));
  b.addEventListener('mouseleave', () => setHover(null));
  ui.markers.appendChild(b);
  clickables[k].marker = b;
});

// Navigation unten
const dockButtons = STATIONS.map((st) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'dock-btn'; b.dataset.key = st.key;
  b.addEventListener('click', () => (current === st.key && st.key !== 'card' ? closeAll() : openStation(st.key)));
  ui.dock.appendChild(b);
  return b;
});

// ---------- Stationen ----------
let current = null;
let avatarCmd = { point: null, look: null, wave: false };
const PANEL_SHIFT = () => (aspect() < 0.8 ? [0, 0.2] : [-0.26, 0.02]);

const setActive = () => {
  dockButtons.forEach((b) => b.classList.toggle('active', b.dataset.key === current));
  stage.classList.toggle('is-focused', !!current && current !== 'card');
};

const fillPanel = () => {
  const i = STATIONS.findIndex((s) => s.key === current);
  const st = STATIONS[i];
  const c = st[lang()];
  const n = STATIONS.filter((s) => !s.overlay).length;
  ui.panelKicker.textContent = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')} · ${c.label}`;
  ui.panelTitle.textContent = c.title;
  ui.panelBody.innerHTML = c.html;
  ui.panelBody.scrollTop = 0;
  updateMusicButtons();
  const prev = STATIONS[(i - 1 + n) % n], next = STATIONS[(i + 1) % n];
  ui.panelPrev.innerHTML = `‹ ${prev[lang()].label}`;
  ui.panelNext.innerHTML = `${next[lang()].label} ›`;
  ui.panelPrev.onclick = () => openStation(prev.key);
  ui.panelNext.onclick = () => openStation(next.key);
};

function openStation(key) {
  const st = STATIONS.find((s) => s.key === key);
  if (!st) return;
  if (st.overlay) { closePanel(); current = 'card'; setActive(); avatarCmd = { point: worldOf('card', new THREE.Vector3()), look: null, wave: false }; goTo('card', 0, 0, 1.4); openCard(); return; }
  closeCard(true);
  current = key;
  setActive();
  fillPanel();
  ui.panel.hidden = false;
  requestAnimationFrame(() => ui.panel.classList.add('open'));
  const [sx, sy] = PANEL_SHIFT();
  goTo(st.target, sx, sy, 1.5);
  avatarCmd = st.target === 'avatar' ? { point: null, look: null, wave: true } : { point: worldOf(st.target, new THREE.Vector3()), look: null, wave: false };
  if (st.target === 'avatar') waveUntil = clock.elapsedTime + 2.4;
  if (key === 'projects') projScreen.userData.show('lagebild');
}
function closePanel() {
  if (ui.panel.hidden) return;
  ui.panel.classList.remove('open');
  setTimeout(() => { if (!ui.panel.classList.contains('open')) ui.panel.hidden = true; }, 380);
}
function closeAll() {
  closePanel(); closeCard(true);
  current = null; setActive();
  avatarCmd = { point: null, look: null, wave: false };
  goTo('home', 0, 0, 1.5);
}
ui.panelClose.addEventListener('click', closeAll);

// ---------- Musik ----------
const updateMusicButtons = () => ui.panelBody.querySelectorAll('[data-music]').forEach((b) => { b.textContent = player.playing ? L().musicStop : L().music; b.classList.toggle('on', player.playing); });
function toggleMusic() { player.toggle(); updateMusicButtons(); }
ui.panelBody.addEventListener('click', (e) => { if (e.target.closest('[data-music]')) toggleMusic(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && player.playing) { player.stop(); updateMusicButtons(); } });

// ---------- Echter Bitcoin-Kurs ----------
const loadBTC = async () => {
  try {
    const r = await fetch('https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=chf&days=1');
    if (!r.ok) return;
    const j = await r.json();
    chartScreen.userData.setLive(j.prices.map((p) => p[1]));
  } catch (_) { /* offline: simulierte Kerzen bleiben */ }
};
loadBTC();
setInterval(() => { if (!document.hidden) loadBTC(); }, 120000);

// ---------- Visitenkarte ----------
const buildCard = () => {
  const l = L();
  $('bizRole').textContent = l.cardRole;
  $('bizSub').textContent = l.cardSub;
  $('bizOrg').textContent = l.cardOrg;
  $('bizSave').textContent = l.saveContact;
  $('bizCopy').textContent = l.copyMail;
  $('bizFlip').textContent = l.flip + ' ↻';
};
function openCard() {
  buildCard();
  closePanel();
  ui.card.hidden = false;
  requestAnimationFrame(() => ui.card.classList.add('open'));
  stage.classList.add('is-card');
}
function closeCard(silent) {
  if (ui.card.hidden) return;
  ui.card.classList.remove('open');
  stage.classList.remove('is-card');
  setTimeout(() => { if (!ui.card.classList.contains('open')) ui.card.hidden = true; }, 400);
  ui.cardInner.classList.remove('flipped');
  if (!silent) closeAll();
}
ui.cardClose.addEventListener('click', () => closeCard());
ui.card.addEventListener('click', (e) => { if (e.target === ui.card) closeCard(); });
$('bizFlip').addEventListener('click', () => ui.cardInner.classList.toggle('flipped'));
ui.cardInner.addEventListener('click', (e) => { if (!e.target.closest('a,button')) ui.cardInner.classList.toggle('flipped'); });
$('bizCopy').addEventListener('click', (e) => {
  navigator.clipboard?.writeText(CONTACT.email).then(() => { e.target.textContent = L().copied; setTimeout(buildCard, 1600); });
});
$('bizSave').addEventListener('click', () => {
  const vcf = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Luterbach;Daniel;;;', 'FN:Daniel Luterbach', `TITLE:${UI.de.cardRole}`, 'ORG:Zürcher Kantonalbank (Lernender)',
    `EMAIL;TYPE=INTERNET:${CONTACT.email}`, `URL:${CONTACT.web}`, `X-SOCIALPROFILE;TYPE=linkedin:${CONTACT.linkedin}`, `X-SOCIALPROFILE;TYPE=github:${CONTACT.github}`, 'ADR;TYPE=HOME:;;;Zürich;;;Schweiz', 'END:VCARD'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([vcf], { type: 'text/vcard' }));
  a.download = 'Daniel-Luterbach.vcf'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});
ui.cardInner.addEventListener('pointermove', (e) => {
  if (reduced) return;
  const r = ui.cardInner.getBoundingClientRect();
  ui.cardInner.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -12}deg`);
  ui.cardInner.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
});
ui.cardInner.addEventListener('pointerleave', () => { ui.cardInner.style.setProperty('--rx', '0deg'); ui.cardInner.style.setProperty('--ry', '0deg'); });

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && current) closeAll();
  if (!current || current === 'card' || !stage.matches(':hover')) return;
  if (e.key === 'ArrowRight') ui.panelNext.click();
  if (e.key === 'ArrowLeft') ui.panelPrev.click();
});

// ---------- Hover / Klick ----------
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const pointer = { x: 0, y: 0 };
let hovered = null;
function setHover(c, el) {
  if (hovered === c) return;
  hovered?.mats.forEach((m) => m.emissive.set(0x000000));
  hovered?.marker?.classList.remove('hover');
  hovered = c;
  if (c) {
    c.mats.forEach((m) => m.emissive.set(0x0d4f5c));
    c.marker?.classList.add('hover');
    canvas.style.cursor = 'pointer';
    ui.tooltip.textContent = labelFor(c.key);
    if (el) { const r = el.getBoundingClientRect(), sr = stage.getBoundingClientRect(); ui.tooltip.style.transform = `translate(${r.right - sr.left + 6}px, ${r.top - sr.top - 2}px)`; }
    ui.tooltip.classList.toggle('show', !!ui.tooltip.textContent);
  } else { canvas.style.cursor = ''; ui.tooltip.classList.remove('show'); }
}
// Unsichtbare Hitboxen statt aller Einzelteile → schnelles Raycasting
const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
const proxies = [];
const buildProxies = () => {
  Object.values(clickables).forEach((c) => {
    const box3 = new THREE.Box3().setFromObject(c.obj);
    const size = box3.getSize(new THREE.Vector3()), center = box3.getCenter(new THREE.Vector3());
    const m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(size.x, 0.12), Math.max(size.y, 0.12), Math.max(size.z, 0.12)), proxyMat);
    m.position.copy(center); m.userData.c = c; m.userData.vol = size.x * size.y * size.z;
    scene.add(m); proxies.push(m);
  });
};
const pick = (cx, cy) => {
  const r = canvas.getBoundingClientRect();
  ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(proxies, false);
  if (!hits.length) return null;
  // Kleinere Objekte (z.B. Plattenspieler im Musik-Bereich) haben Vorrang
  hits.sort((x, y) => x.object.userData.vol - y.object.userData.vol);
  return hits[0].object.userData.c;
};
let pendingHover = null;
canvas.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  if (e.pointerType === 'mouse') pendingHover = { x: e.clientX, y: e.clientY, rx: e.clientX - r.left, ry: e.clientY - r.top };
});
canvas.addEventListener('pointerleave', () => setHover(null));
canvas.addEventListener('click', (e) => {
  const c = pick(e.clientX, e.clientY);
  if (c && c.key === 'record') { toggleMusic(); return; }
  if (c && c.key === 'lamp') { lamp.userData.on = !lamp.userData.on; return; }
  if (c && targetToStation[c.key]) openStation(targetToStation[c.key]);
  else if (current) closeAll();
});

// ---------- Theme & Sprache ----------
const applyTheme = () => {
  const light = isLight();
  const bg = light ? 0xe6e8f3 : 0x0a0b13;
  scene.background = new THREE.Color(bg);
  scene.fog = new THREE.Fog(bg, 10, 20);
  room.userData.wallMat.color.set(light ? 0xdde0ee : 0x171a29);
  room.userData.floorMat.color.set(light ? 0xcdd0e0 : 0x1b1e2e);
  room.userData.plankMat.color.set(light ? 0xc0c4d8 : 0x20243a);
  room.userData.rug.material.color.set(light ? 0xbcc1da : 0x272b48);
  room.userData.trim.color.set(light ? 0x0094c8 : 0x00e5ff);
  hemi.intensity = light ? 0.7 : 0.35;
  sun.intensity = light ? 2.0 : 1.6;
  renderer.toneMappingExposure = light ? 1.0 : 1.05;
  shadowDirty = 2;
};
const applyLang = () => {
  ui.hint.textContent = L().hint;
  ui.panelClose.setAttribute('aria-label', L().close);
  dockButtons.forEach((b) => { b.textContent = STATIONS.find((s) => s.key === b.dataset.key)[lang()].label; });
  markerKeys.forEach((k) => clickables[k].marker.setAttribute('aria-label', labelFor(k)));
  cork.userData.redraw?.();
  if (current && current !== 'card') fillPanel();
  if (!ui.card.hidden) buildCard();
};
new MutationObserver((m) => m.forEach((r) => {
  if (r.attributeName === 'lang') applyLang();
  if (r.attributeName === 'data-theme') applyTheme();
})).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });

// ---------- Loop ----------
const clock = new THREE.Clock();
const DT_MAX = new URLSearchParams(location.search).has('shot') ? 0.6 : 0.05;
let running = false, waveUntil = 0, cycleAcc = 0, cycleIdx = 0, introT = 0;
const tmp = new THREE.Vector3();
const driftPos = new THREE.Vector3();

const resize = () => {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  shadowDirty = 2;
  camera.aspect = w / h; camera.updateProjectionMatrix();
  if (cam.key) { const s = computeShot(cam.key, cam.sx, cam.sy); cam.toPos.copy(s.pos); cam.toTgt.copy(s.tgt); if (cam.t >= 1) { cam.pos.copy(s.pos); cam.tgt.copy(s.tgt); } }
};

const projectMarkers = () => {
  const w = stage.clientWidth, h = stage.clientHeight;
  const hide = !!current;
  markerKeys.forEach((k) => {
    const c = clickables[k];
    c.obj.localToWorld(tmp.copy(c.anchor)).project(camera);
    const vis = !hide && tmp.z < 1 && Math.abs(tmp.x) < 1.02 && Math.abs(tmp.y) < 1.02;
    c.marker.style.transform = `translate(${(tmp.x * 0.5 + 0.5) * w}px, ${(-tmp.y * 0.5 + 0.5) * h}px)`;
    c.marker.classList.toggle('hidden', !vis);
    c.marker.tabIndex = vis ? 0 : -1;
  });
};

let shadowDirty = 2, frame = 0;
const render = () => {
  if (renderer.shadowMap.enabled && (shadowDirty > 0 || frame % 4 === 0)) { renderer.shadowMap.needsUpdate = true; shadowDirty = Math.max(0, shadowDirty - 1); }
  renderer.render(scene, camera);
  projectMarkers();
};

// Adaptive Qualität: misst die Framezeit und passt die Auflösung an
let ftAcc = 0, ftN = 0;
const adaptQuality = (dt) => {
  ftAcc += dt; ftN++;
  if (ftN < 45) return;
  const avg = ftAcc / ftN; ftAcc = 0; ftN = 0;
  // Bei Bedarf zuerst Schatten opfern, die Auflösung fällt nie unter 1 (sonst wird alles unscharf)
  if (avg > 0.03 && renderer.shadowMap.enabled) { renderer.shadowMap.enabled = false; scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); return; }
  const next = avg > 0.024 ? Math.max(DPR_MIN, dpr - 0.25) : avg < 0.0125 ? Math.min(DPR_MAX, dpr + 0.25) : dpr;
  if (next !== dpr) { dpr = next; renderer.setPixelRatio(dpr); resize(); }
  if (false) { renderer.shadowMap.enabled = false; scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); }
};

const animate = () => {
  if (!running) return;
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), DT_MAX);
  const t = clock.elapsedTime;

  // Intro: Licht geht an
  introT = Math.min(1, introT + dt / 2.2);
  const li = reduced ? 1 : ease(introT);
  lampLight.intensity = (lamp.userData.on ? 1 : 0) * (isLight() ? 1 : 2.2) * li * (1 + Math.sin(t * 9) * 0.01);
  screenLight.intensity = (isLight() ? 0.8 : 3.2) * li;
  const lb = lamp.userData.on ? li : 0;
  lamp.userData.bulbMat.color.setRGB(1 * lb + 0.12, 0.89 * lb + 0.1, 0.69 * lb + 0.08);

  // Kamera
  if (cam.t < 1) { cam.t = Math.min(1, cam.t + dt / cam.dur); const e = ease(cam.t); cam.pos.lerpVectors(cam.fromPos, cam.toPos, e); cam.tgt.lerpVectors(cam.fromTgt, cam.toTgt, e); }
  else { cam.pos.copy(cam.toPos); cam.tgt.copy(cam.toTgt); }
  // langsame Kamerafahrt + Maus-Parallaxe
  const drift = reduced ? 0 : Math.sin(t * 0.18) * 0.05 + (current ? 0 : pointer.x * 0.05);
  driftPos.copy(cam.pos).sub(cam.tgt).applyAxisAngle(UP, drift).add(cam.tgt);
  if (!reduced) driftPos.y += Math.sin(t * 0.23) * 0.03 - (current ? 0 : pointer.y * 0.08);
  camera.position.copy(driftPos);
  camera.lookAt(cam.tgt);

  // Projekt-Screen wechselt
  cycleAcc += dt;
  if (current !== 'projects' && cycleAcc > 4.5) { cycleAcc = 0; cycleIdx = (cycleIdx + 1) % PROJECTS.length; projScreen.userData.show(PROJECTS[cycleIdx].id); }

  // Hover einmal pro Frame auswerten
  if (pendingHover) { setHover(pick(pendingHover.x, pendingHover.y)); ui.tooltip.style.transform = `translate(${pendingHover.rx + 14}px, ${pendingHover.ry + 14}px)`; pendingHover = null; }

  // Avatar
  avatar.update(t, dt, {
    pointer, calm: !!avatarCmd.point,
    point: avatarCmd.point, look: avatarCmd.wave ? camera.position : avatarCmd.look,
    wave: t < waveUntil
  });
  tickers.forEach((o) => o.userData.tick?.(dt, t));
  frame++;
  render();
  adaptQuality(dt);
};

const start = () => { if (running) return; running = true; clock.getDelta(); animate(); };
const stop = () => { running = false; };
new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), { threshold: 0.02 }).observe(stage);
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (stage.getBoundingClientRect().bottom > 0) start(); });
window.addEventListener('resize', resize);

// ---------- Start ----------
applyTheme();
applyLang();
resize();
buildProxies();
const maxAniso = renderer.capabilities.getMaxAnisotropy();
scene.traverse((o) => { const m = o.material; if (m && m.map) { m.map.anisotropy = maxAniso; m.map.needsUpdate = true; } });
goTo('home', 0, 0, 0.01);
const startShot = computeShot('home');
cam.pos.copy(startShot.pos).add(new THREE.Vector3(2.5, 2.2, 4));
cam.tgt.copy(startShot.tgt);
goTo('home', 0, 0, reduced ? 0.01 : 2.4);
document.fonts?.ready.then(() => cork.userData.redraw?.());
stage.classList.add('desk-ready');
start();
setTimeout(() => { if (!current) waveUntil = clock.elapsedTime + 2.2; }, reduced ? 0 : 2200);

window.__desk = { scene, camera, openStation, closeAll, player, wave: (s = 2.4) => { waveUntil = clock.elapsedTime + s; } };
