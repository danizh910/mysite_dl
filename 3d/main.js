// 3D-Portfolio Daniel Luterbach – Szene, Kameraregie, automatische Tour.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { at, rot, mat, rbox, shadows } from './kit.js';
import { createAvatar } from './avatar.js';
import * as P from './props.js';
import { STEPS, UI, PROJECTS, CONTACT } from './content.js';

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
} catch (err) { stage.classList.add('desk-failed'); throw err; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = !isMobile;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);

const composer = isMobile ? null : new EffectComposer(renderer);
let bloom;
if (composer) {
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.5, 0.4, 0.95);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}

// ---------- Licht ----------
const hemi = new THREE.HemisphereLight(0xcfe8ff, 0x2a2340, 1.05);
const sun = new THREE.DirectionalLight(0xffffff, 1.25);
sun.position.set(3.5, 6.5, 4.5);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4, bottom: -2, near: 1, far: 18 });
sun.shadow.bias = -0.0008;
const lampLight = new THREE.PointLight(0xffc98a, 0, 3.5, 2);
const screenLight = new THREE.PointLight(0x00e5ff, 0, 4.5, 2);
screenLight.position.set(-0.1, 2.0, -1.9);
const windowLight = new THREE.PointLight(0x8a7dff, 1.2, 4, 2);
windowLight.position.set(-2.9, 1.9, 0.9);
scene.add(hemi, sun, lampLight, screenLight, windowLight);

// ---------- Objekte platzieren ----------
const room = P.createRoom();
scene.add(room);
scene.add(P.createWindow());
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
const dust = P.createDust(isMobile ? 70 : 160);
scene.add(projScreen, chartScreen, books, mug, badge, card, diploma, cork, sideboard, music, shelf, plantA, plantB, dust);
const tickers = [projScreen, chartScreen, mug, music, shelf, dust];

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
addClickable('mug', mug, 0.42);
addClickable('card', card, 0.18);
addClickable('workflow', cork, 0.52);
addClickable('speaker', music, 0.65);
const worldOf = (key, v = new THREE.Vector3()) => {
  const c = clickables[key];
  if (key === 'avatar') return avatar.headWorld(v);
  return c.obj.getWorldPosition(v).add(key === 'skills' ? new THREE.Vector3(0, 0.15, 0) : key === 'speaker' ? new THREE.Vector3(0, 0.25, 0) : new THREE.Vector3());
};

// ---------- Kameraregie ----------
const SHOTS = {
  home: { dir: [0.45, 0.26, 1], dist: 6.4 },
  avatar: { dir: [0.32, 0.14, 1], dist: 2.9 },
  data: { dir: [-0.2, -0.04, 1], dist: 3.1 },
  projects: { dir: [0.12, -0.05, 1], dist: 3.4 },
  diploma: { dir: [0.35, -0.04, 1], dist: 2.6 },
  badge: { dir: [0.2, 0.9, 0.75], dist: 1.7 },
  skills: { dir: [0.5, 0.42, 1], dist: 2.2 },
  mug: { dir: [0.3, 0.55, 1], dist: 1.7 },
  card: { dir: [0.12, 1.1, 0.7], dist: 1.25 },
  workflow: { dir: [1, 0.02, 0.25], dist: 2.7 },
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
  caption: $('tourCaption'), kicker: $('tourKicker'), title: $('tourTitle'), text: $('tourText'), count: $('tourCount'),
  bar: $('tourBar'), play: $('tourPlay'), prev: $('tourPrev'), next: $('tourNext'), more: $('tourMore'), explore: $('tourExplore'),
  start: $('tourStart'), panel: $('deskPanel'), panelTitle: $('deskPanelTitle'), panelBody: $('deskPanelBody'), panelClose: $('deskPanelClose'),
  markers: $('deskMarkers'), tooltip: $('deskTooltip'), hint: $('deskHint'), card: $('bizCard'), cardInner: $('bizCardInner'), cardClose: $('bizCardClose')
};

// Marker (Buttons, auch per Tastatur bedienbar)
const markerKeys = ['data', 'diploma', 'badge', 'projects', 'skills', 'speaker', 'workflow', 'card', 'mug'];
markerKeys.forEach((k) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'desk-marker';
  b.innerHTML = '<span class="desk-marker-dot"></span><span class="desk-marker-label"></span>';
  b.addEventListener('click', () => openFor(k));
  b.addEventListener('mouseenter', () => setHover(clickables[k]));
  b.addEventListener('mouseleave', () => setHover(null));
  ui.markers.appendChild(b);
  clickables[k].marker = b;
});

// ---------- Tour ----------
const tour = { active: false, playing: false, idx: 0, time: 0, dur: 8, started: false };
const stepDuration = (s) => Math.min(12, 5.5 + s[lang()].text.split(' ').length * 0.17);
const pointTarget = new THREE.Vector3();
let avatarCmd = { point: null, look: null, wave: false };

const renderCaption = () => {
  const s = STEPS[tour.idx];
  const c = s[lang()];
  ui.kicker.textContent = c.kicker;
  ui.title.textContent = c.title;
  ui.text.textContent = c.text;
  ui.count.textContent = `${String(tour.idx + 1).padStart(2, '0')} / ${String(STEPS.length).padStart(2, '0')}`;
  ui.more.hidden = !c.more && s.key !== 'card';
  ui.more.textContent = s.key === 'card' ? (lang() === 'en' ? 'Open card' : 'Karte öffnen') : L().more;
  ui.play.setAttribute('aria-label', tour.playing ? L().pause : L().play);
  ui.play.textContent = tour.playing ? '❚❚' : '▶';
  ui.prev.setAttribute('aria-label', L().prev); ui.next.setAttribute('aria-label', L().next);
  ui.explore.textContent = L().explore;
};

const enterStep = (i) => {
  tour.idx = (i + STEPS.length) % STEPS.length;
  tour.time = 0;
  const s = STEPS[tour.idx];
  tour.dur = stepDuration(s);
  const a = aspect();
  goTo(s.target, a < 0.8 ? 0 : 0.17, a < 0.8 ? 0.13 : 0.03, s.target === 'avatar' && tour.idx === 0 ? 2.6 : 1.9);
  avatarCmd = { point: null, look: null, wave: false };
  if (s.target === 'avatar') { avatarCmd.wave = true; avatarCmd.look = camera.position; }
  else { worldOf(s.target, pointTarget); avatarCmd.point = pointTarget.clone(); }
  if (s.key === 'lagebild') projScreen.userData.show('lagebild');
  screenCycle = s.screen === 'cycle';
  ui.caption.classList.remove('in'); void ui.caption.offsetWidth;
  renderCaption();
  ui.caption.classList.add('in');
  if (s.key === 'card') setTimeout(() => { if (tour.active && STEPS[tour.idx].key === 'card') openCard(); }, 1900);
};

const startTour = (from = 0) => {
  closePanel(true); closeCard(true);
  tour.active = true; tour.playing = true; tour.started = true;
  stage.classList.add('is-touring'); stage.classList.remove('is-exploring');
  enterStep(from);
};
const pauseTour = (p = true) => { tour.playing = !p; renderCaption(); };
const stopTour = () => {
  tour.active = false; tour.playing = false;
  stage.classList.remove('is-touring'); stage.classList.add('is-exploring');
  avatarCmd = { point: null, look: null, wave: false };
  screenCycle = true;
  goTo('home');
};

ui.play.addEventListener('click', () => { if (!tour.active) startTour(tour.idx); else pauseTour(tour.playing); });
ui.prev.addEventListener('click', () => { enterStep(tour.idx - 1); });
ui.next.addEventListener('click', () => { enterStep(tour.idx + 1); });
ui.explore.addEventListener('click', () => { closePanel(true); closeCard(true); stopTour(); });
ui.start.addEventListener('click', () => startTour(0));
ui.more.addEventListener('click', () => {
  const s = STEPS[tour.idx];
  pauseTour(true);
  if (s.key === 'card') openCard(); else openPanel(s);
});

// ---------- Panel ----------
const stepFor = (key) => STEPS.find((s) => s.target === key && s.key !== 'lagebild') || null;
let panelStep = null;
const fillPanel = (s) => {
  const c = s[lang()];
  ui.panelTitle.textContent = c.kicker + ' · ' + c.title;
  ui.panelBody.innerHTML = '';
  const more = c.more || '';
  if (more.startsWith('section:')) {
    const src = document.querySelector(more.slice(8));
    const clone = src.cloneNode(true);
    clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    clone.querySelectorAll('.section-header').forEach((n) => n.remove());
    clone.querySelectorAll('.reveal').forEach((n) => n.classList.add('visible'));
    clone.querySelectorAll('.skill-bar-fill').forEach((n) => n.classList.add('animated'));
    [...clone.childNodes].forEach((n) => ui.panelBody.appendChild(n));
  } else {
    ui.panelBody.innerHTML = more.includes('p3-lead') ? more : `<p class="p3-lead">${c.text}</p>${more}`;
  }
  ui.panelBody.scrollTop = 0;
};
const openPanel = (s) => {
  panelStep = s;
  fillPanel(s);
  ui.panel.hidden = false;
  requestAnimationFrame(() => ui.panel.classList.add('open'));
  stage.classList.add('is-focused');
  const a = aspect();
  goTo(s.target, a < 0.8 ? 0 : -0.28, a < 0.8 ? 0.2 : 0, 1.4);
  ui.panelClose.focus({ preventScroll: true });
};
function closePanel(silent) {
  if (ui.panel.hidden) return;
  ui.panel.classList.remove('open');
  stage.classList.remove('is-focused');
  setTimeout(() => { if (!ui.panel.classList.contains('open')) ui.panel.hidden = true; }, 380);
  panelStep = null;
  if (!silent) { if (tour.active) { const a = aspect(); goTo(STEPS[tour.idx].target, a < 0.8 ? 0 : 0.17, a < 0.8 ? 0.13 : 0.03, 1.2); } else goTo('home'); }
}
ui.panelClose.addEventListener('click', () => closePanel());

// Objekt angeklickt (Tour pausiert)
const openFor = (key) => {
  if (key === 'avatar') { waveUntil = clock.elapsedTime + 2.4; return; }
  if (key === 'card') { if (tour.active) pauseTour(true); openCard(); return; }
  const s = key === 'mug'
    ? { key: 'about', target: 'mug', de: { kicker: 'Über mich', title: 'Daniel Luterbach', text: '', more: 'section:#about' }, en: { kicker: 'About me', title: 'Daniel Luterbach', text: '', more: 'section:#about' } }
    : stepFor(key);
  if (!s) return;
  if (tour.active) { pauseTour(true); const idx = STEPS.indexOf(s); if (idx >= 0 && idx !== tour.idx) { tour.idx = idx; tour.time = 0; renderCaption(); } }
  avatarCmd = { point: worldOf(key, new THREE.Vector3()), look: null, wave: false };
  openPanel(s);
};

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
  if (!silent && tour.active && STEPS[tour.idx].key === 'card') stopTour();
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
  if (e.key === 'Escape') { if (!ui.card.hidden) closeCard(); else if (!ui.panel.hidden) closePanel(); }
  if (!stage.matches(':hover')) return;
  if (e.key === 'ArrowRight' && tour.active) enterStep(tour.idx + 1);
  if (e.key === 'ArrowLeft' && tour.active) enterStep(tour.idx - 1);
});

// ---------- Hover / Klick ----------
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const pointer = { x: 0, y: 0 };
let hovered = null;
function setHover(c) {
  if (hovered === c) return;
  hovered?.mats.forEach((m) => m.emissive.set(0x000000));
  hovered?.marker?.classList.remove('hover');
  hovered = c;
  if (c) {
    c.mats.forEach((m) => m.emissive.set(0x0d4f5c));
    c.marker?.classList.add('hover');
    canvas.style.cursor = 'pointer';
    ui.tooltip.textContent = L().labels[c.key] || '';
    ui.tooltip.classList.toggle('show', !!ui.tooltip.textContent);
  } else { canvas.style.cursor = ''; ui.tooltip.classList.remove('show'); }
}
const pickObjects = Object.values(clickables).map((c) => c.obj);
const pick = (cx, cy) => {
  const r = canvas.getBoundingClientRect();
  ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(pickObjects, true)[0];
  if (!hit) return null;
  let o = hit.object;
  while (o) { const c = Object.values(clickables).find((x) => x.obj === o); if (c) return c; o = o.parent; }
  return null;
};
canvas.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  if (e.pointerType === 'mouse') {
    setHover(pick(e.clientX, e.clientY));
    ui.tooltip.style.transform = `translate(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 14}px)`;
  }
});
canvas.addEventListener('pointerleave', () => setHover(null));
canvas.addEventListener('click', (e) => {
  const c = pick(e.clientX, e.clientY);
  if (c) openFor(c.key);
  else if (!ui.panel.hidden) closePanel();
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
  hemi.intensity = light ? 1.5 : 1.05;
  sun.intensity = light ? 1.6 : 1.05;
  if (bloom) bloom.strength = light ? 0.15 : 0.45;
  dust.material.opacity = light ? 0.2 : 0.55;
};
const applyLang = () => {
  markerKeys.forEach((k) => { const m = clickables[k].marker; m.querySelector('.desk-marker-label').textContent = L().labels[k]; m.setAttribute('aria-label', L().labels[k]); });
  ui.hint.textContent = L().hint;
  ui.start.textContent = '▶ ' + L().restart;
  ui.panelClose.setAttribute('aria-label', L().close);
  cork.userData.redraw?.();
  if (tour.started) renderCaption();
  if (panelStep) fillPanel(panelStep);
  if (!ui.card.hidden) buildCard();
};
new MutationObserver((m) => m.forEach((r) => {
  if (r.attributeName === 'lang') applyLang();
  if (r.attributeName === 'data-theme') applyTheme();
})).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });

// ---------- Loop ----------
const clock = new THREE.Clock();
const DT_MAX = new URLSearchParams(location.search).has('shot') ? 0.6 : 0.05;
let running = false, waveUntil = 0, screenCycle = true, cycleAcc = 0, cycleIdx = 0, introT = 0;
const tmp = new THREE.Vector3();
const driftPos = new THREE.Vector3();

const resize = () => {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  composer?.setSize(w, h);
  bloom?.resolution.set(w / 2, h / 2);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  if (cam.key) { const s = computeShot(cam.key, cam.sx, cam.sy); cam.toPos.copy(s.pos); cam.toTgt.copy(s.tgt); if (cam.t >= 1) { cam.pos.copy(s.pos); cam.tgt.copy(s.tgt); } }
};

const projectMarkers = () => {
  const w = stage.clientWidth, h = stage.clientHeight;
  const hide = tour.active || !ui.panel.hidden || !ui.card.hidden;
  markerKeys.forEach((k) => {
    const c = clickables[k];
    c.obj.localToWorld(tmp.copy(c.anchor)).project(camera);
    const vis = !hide && tmp.z < 1 && Math.abs(tmp.x) < 1.02 && Math.abs(tmp.y) < 1.02;
    c.marker.style.transform = `translate(${(tmp.x * 0.5 + 0.5) * w}px, ${(-tmp.y * 0.5 + 0.5) * h}px)`;
    c.marker.classList.toggle('hidden', !vis);
    c.marker.tabIndex = vis ? 0 : -1;
  });
};

const render = () => { composer ? composer.render() : renderer.render(scene, camera); projectMarkers(); };

const animate = () => {
  if (!running) return;
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), DT_MAX);
  const t = clock.elapsedTime;

  // Intro: Licht geht an
  introT = Math.min(1, introT + dt / 2.2);
  const li = reduced ? 1 : ease(introT);
  lampLight.intensity = (isLight() ? 1 : 2.2) * li * (1 + Math.sin(t * 9) * 0.01);
  screenLight.intensity = (isLight() ? 0.8 : 3.2) * li;
  lamp.userData.bulbMat.color.setRGB(1 * li + 0.1, 0.89 * li + 0.08, 0.69 * li + 0.06);

  // Kamera
  if (cam.t < 1) { cam.t = Math.min(1, cam.t + dt / cam.dur); const e = ease(cam.t); cam.pos.lerpVectors(cam.fromPos, cam.toPos, e); cam.tgt.lerpVectors(cam.fromTgt, cam.toTgt, e); }
  else { cam.pos.copy(cam.toPos); cam.tgt.copy(cam.toTgt); }
  // langsame Kamerafahrt + Maus-Parallaxe
  const drift = reduced ? 0 : Math.sin(t * 0.18) * 0.06 + (tour.active ? 0 : pointer.x * 0.05);
  driftPos.copy(cam.pos).sub(cam.tgt).applyAxisAngle(UP, drift).add(cam.tgt);
  if (!reduced) driftPos.y += Math.sin(t * 0.23) * 0.04 - (tour.active ? 0 : pointer.y * 0.08);
  camera.position.copy(driftPos);
  camera.lookAt(cam.tgt);

  // Tour-Zeit
  if (tour.active && tour.playing && cam.t >= 1 && ui.panel.hidden && ui.card.hidden) {
    tour.time += dt;
    if (tour.time >= tour.dur) { if (tour.idx < STEPS.length - 1) enterStep(tour.idx + 1); else tour.playing = false; }
  }
  ui.bar.style.transform = `scaleX(${tour.active ? Math.min(1, tour.time / tour.dur) : 0})`;

  // Projekt-Screen wechselt
  cycleAcc += dt;
  if (screenCycle && cycleAcc > (tour.active ? 2.4 : 4.5)) { cycleAcc = 0; cycleIdx = (cycleIdx + 1) % PROJECTS.length; projScreen.userData.show(PROJECTS[cycleIdx].id); }

  // Avatar
  avatar.update(t, dt, {
    pointer, calm: !!avatarCmd.point,
    point: avatarCmd.point, look: avatarCmd.wave ? camera.position : avatarCmd.look,
    wave: avatarCmd.wave && tour.time < 2.6 && tour.active || t < waveUntil
  });
  tickers.forEach((o) => o.userData.tick?.(dt, t));
  render();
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
goTo('home', 0, 0, 0.01);
const startShot = computeShot('home');
cam.pos.copy(startShot.pos).add(new THREE.Vector3(2.5, 2.2, 4));
cam.tgt.copy(startShot.tgt);
goTo('home', 0, 0, reduced ? 0.01 : 2.4);
document.fonts?.ready.then(() => cork.userData.redraw?.());
stage.classList.add('desk-ready', 'is-exploring');
start();
// Tour startet automatisch nach dem Intro
setTimeout(() => { if (!tour.started && ui.panel.hidden && ui.card.hidden) startTour(0); }, reduced ? 600 : 2600);

window.__desk = { scene, camera, startTour, stopTour, enterStep, openFor, openCard, tour };
