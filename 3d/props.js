// Alle Objekte im Raum – jedes ist ein eigenes, wiederverwendbares Modell.
import { THREE, mat, glow, rbox, box, cyl, sph, torus, plane, at, rot, group, shadows, canvasTexture, roundRect } from './kit.js';

export const palette = {
  wood: 0x4a3a30, woodLight: 0x6b5443, dark: 0x1c1d26, steel: 0x6a6f82,
  cyan: 0x00e5ff, violet: 0x7c3aed, coral: 0xff7a59, cream: 0xece4d2, green: 0x2ee6a6
};

// ---------- Raum ----------
export function createRoom() {
  const floorMat = mat(0x1b1e2e);
  const wallMat = mat(0x171a29);
  const g = new THREE.Group();
  const floor = rot(plane(16, 16, floorMat), -Math.PI / 2, 0, 0);
  floor.receiveShadow = true;
  const back = at(box(16, 6, 0.2, wallMat), 0, 3, -2.7);
  const side = at(box(0.2, 6, 16, wallMat), -3.6, 3, 0);
  back.receiveShadow = side.receiveShadow = true;
  // Parkett-Andeutung
  const planks = new THREE.Group();
  const plankMat = mat(0x20243a);
  for (let i = -7; i < 8; i++) planks.add(at(box(0.012, 0.004, 16, plankMat), i * 0.55, 0.002, 0));
  const rug = rot(new THREE.Mesh(new THREE.CircleGeometry(2.1, 48), mat(0x272b48)), -Math.PI / 2, 0, 0);
  at(rug, 0.1, 0.006, -0.2); rug.receiveShadow = true;
  const rugRing = rot(torus(2.0, 0.015, glow(palette.cyan, { transparent: true, opacity: 0.35 }), 4, 64), Math.PI / 2, 0, 0);
  at(rugRing, 0.1, 0.01, -0.2);
  const trim = glow(palette.cyan);
  g.add(floor, planks, back, side, rug, rugRing, at(box(16, 0.025, 0.02, trim), 0, 0.12, -2.59), at(box(0.02, 0.025, 16, trim), -3.49, 0.12, 0));
  g.userData = { floorMat, wallMat, rug, trim, plankMat };
  return g;
}

// ---------- Fenster mit Zürcher Nacht ----------
export function createWindow() {
  const tex = canvasTexture(512, 512);
  const { ctx, c } = tex;
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#060814'); sky.addColorStop(0.7, '#1a1f45'); sky.addColorStop(1, '#3a2a55');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.7})`; ctx.fillRect(Math.random() * 512, Math.random() * 280, 2, 2); }
  ctx.fillStyle = '#e8e6ff'; ctx.beginPath(); ctx.arc(390, 90, 26, 0, Math.PI * 2); ctx.fill();
  // Silhouette: Hügel + Häuser + zwei Kirchtürme
  ctx.fillStyle = '#0b0d1c';
  ctx.beginPath(); ctx.moveTo(0, 380); ctx.quadraticCurveTo(160, 300, 330, 350); ctx.quadraticCurveTo(430, 380, 512, 330); ctx.lineTo(512, 512); ctx.lineTo(0, 512); ctx.fill();
  let x = 0;
  while (x < 512) { const w = 24 + Math.random() * 40, h = 40 + Math.random() * 90; ctx.fillRect(x, 512 - h, w, h); for (let wy = 512 - h + 8; wy < 500; wy += 14) for (let wx = x + 5; wx < x + w - 6; wx += 10) if (Math.random() < 0.35) { ctx.fillStyle = Math.random() < 0.8 ? '#ffcf7a' : '#7ff0ff'; ctx.fillRect(wx, wy, 4, 6); ctx.fillStyle = '#0b0d1c'; } x += w + 2; }
  [[170, 300], [215, 300]].forEach(([tx]) => { ctx.fillRect(tx, 330, 26, 182); ctx.beginPath(); ctx.moveTo(tx - 2, 330); ctx.lineTo(tx + 13, 290); ctx.lineTo(tx + 28, 330); ctx.fill(); });
  tex.t.needsUpdate = true;
  const frameMat = mat(0x2a2d3d);
  const g = group(
    rbox(1.5, 1.3, 0.08, frameMat, 0.03),
    at(plane(1.38, 1.18, new THREE.MeshBasicMaterial({ map: tex.t, toneMapped: false })), 0, 0, 0.041),
    at(box(0.04, 1.18, 0.05, frameMat), 0, 0, 0.05),
    at(box(1.38, 0.04, 0.05, frameMat), 0, 0.1, 0.05),
    at(rbox(1.7, 0.06, 0.18, mat(palette.cream), 0.02), 0, -0.68, 0.06)
  );
  at(rot(g, 0, Math.PI / 2, 0), -3.48, 1.8, 0.9);
  return g;
}

// ---------- Pult, Lampe, Laptop ----------
export function createDesk() {
  const wood = mat(palette.wood);
  const dark = mat(palette.dark);
  const g = group(
    at(rbox(2.4, 0.08, 1.05, wood, 0.03), 0, 0.76, 0.05),
    at(rbox(2.3, 0.32, 0.04, dark, 0.015), 0, 0.53, 0.52),
    at(rbox(0.5, 0.36, 0.9, wood, 0.02), 0.85, 0.52, 0.05) // Schubladenblock
  );
  [[-1.12, -0.4], [-1.12, 0.5], [0.55, -0.4], [0.55, 0.5]].forEach(([x, z]) => g.add(at(rbox(0.06, 0.72, 0.06, dark, 0.02), x, 0.36, z)));
  [0.43, 0.63].forEach((y) => g.add(at(rbox(0.18, 0.025, 0.02, mat(palette.steel), 0.01), 0.85, y, 0.51)));
  return shadows(g);
}

export function createLamp() {
  const dark = mat(palette.dark);
  const shadeMat = mat(0x0b7f8f);
  const g = group(
    at(cyl(0.11, 0.13, 0.035, dark, 24), 0, 0.82, 0),
    at(rot(cyl(0.016, 0.016, 0.5, dark, 10), 0, 0, 0.25), -0.06, 1.05, 0),
    at(sph(0.03, dark, 10, 8), -0.12, 1.29, 0),
    at(rot(cyl(0.016, 0.016, 0.32, dark, 10), 0, 0, -1.0), 0.02, 1.38, 0),
  );
  const head = at(rot(cyl(0.05, 0.13, 0.15, shadeMat, 24), 0, 0, -0.7), 0.17, 1.42, 0);
  const bulbMat = glow(0xffe2b0);
  const bulb = at(sph(0.045, bulbMat, 12, 10), 0.2, 1.37, 0);
  g.add(head, bulb);
  g.userData = { bulbMat };
  return shadows(g);
}

export function createLaptop() {
  const body = mat(0x2c2f3d);
  const tex = canvasTexture(256, 160);
  const { ctx } = tex;
  ctx.fillStyle = '#2c2f3d'; ctx.fillRect(0, 0, 256, 160);
  const gr = ctx.createLinearGradient(90, 40, 170, 120); gr.addColorStop(0, '#00e5ff'); gr.addColorStop(1, '#7c3aed');
  ctx.fillStyle = gr; ctx.font = 'bold 56px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('DL', 128, 100);
  tex.t.needsUpdate = true;
  const lid = group(
    at(rbox(0.52, 0.34, 0.016, body, 0.012), 0, 0.17, 0),
    at(plane(0.2, 0.125, new THREE.MeshBasicMaterial({ map: tex.t })), 0, 0.18, 0.0095),
    at(rot(plane(0.48, 0.3, glow(0x0e3a4a)), 0, Math.PI, 0), 0, 0.17, -0.009)
  );
  at(lid, 0, 0.012, 0.17); lid.rotation.x = -0.28;
  const g = group(at(rbox(0.52, 0.022, 0.36, body, 0.01), 0, 0.011, 0), lid);
  return shadows(g);
}

// ---------- Bildschirme ----------
const screenFrame = (w, h, tex) => {
  const frame = mat(0x101117);
  const g = group(rbox(w + 0.1, h + 0.1, 0.06, frame, 0.025), at(plane(w, h, new THREE.MeshBasicMaterial({ map: tex, color: 0xc9c9c9 })), 0, 0, 0.031));
  g.add(at(box(0.06, 0.25, 0.04, frame), 0, 0, -0.06)); // Wandhalter
  return g;
};

// Projekt-Screen: zeigt Screenshots in einem Browserfenster
export function createProjectScreen(projects) {
  const W = 1024, H = 600;
  const tex = canvasTexture(W, H);
  const { ctx } = tex;
  const imgs = {};
  projects.forEach((p) => { const im = new Image(); im.src = p.img; im.onload = () => { imgs[p.id] = im; if (current === p.id) draw(p.id); }; });
  let current = projects[0].id;
  let fade = 1;
  const draw = (id, a = 1) => {
    const p = projects.find((x) => x.id === id) || projects[0];
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0a0d16'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1a1d2b'; ctx.fillRect(0, 0, W, 54);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((cl, i) => { ctx.fillStyle = cl; ctx.beginPath(); ctx.arc(28 + i * 24, 27, 7, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = '#0a0d16'; roundRect(ctx, 120, 12, W - 240, 30, 15); ctx.fill();
    ctx.fillStyle = '#9aa3c0'; ctx.font = '18px "Space Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText(p.live.replace('https://', ''), W / 2, 33); ctx.textAlign = 'left';
    ctx.globalAlpha = a;
    const im = imgs[p.id];
    if (im) { const s = Math.max(W / im.width, (H - 54) / im.height); ctx.drawImage(im, 0, 54, im.width * s, im.height * s); }
    ctx.globalAlpha = 1;
    // Titel-Badge
    ctx.fillStyle = 'rgba(8,10,18,0.82)'; roundRect(ctx, 22, H - 76, ctx.measureText(p.title).width + 260, 54, 12); ctx.fill();
    ctx.fillStyle = '#00e5ff'; ctx.font = 'bold 26px "Space Mono", monospace'; ctx.fillText(p.title, 40, H - 40);
    tex.t.needsUpdate = true;
  };
  draw(current);
  const g = screenFrame(1.6, 0.94, tex.t);
  g.userData.show = (id) => { if (id !== current) { current = id; fade = 0; } };
  g.userData.tick = (dt) => { if (fade < 1) { fade = Math.min(1, fade + dt * 2.5); draw(current, fade); } };
  g.userData.ids = projects.map((p) => p.id);
  return g;
}

// Chart-Screen mit Live-Kerzen
export function createChartScreen() {
  const tex = canvasTexture(640, 400);
  const { ctx, c } = tex;
  const candles = []; let price = 100;
  for (let i = 0; i < 30; i++) { const o = price; price += (Math.random() - 0.44) * 4; candles.push({ o, c: price, h: Math.max(o, price) + Math.random() * 2, l: Math.min(o, price) - Math.random() * 2 }); }
  const draw = () => {
    ctx.fillStyle = '#070a11'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = 'rgba(0,229,255,0.07)'; ctx.lineWidth = 1;
    for (let y = 80; y < c.height; y += 50) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }
    const vals = candles.flatMap((k) => [k.h, k.l]); const mx = Math.max(...vals), mn = Math.min(...vals);
    const y = (v) => 90 + (1 - (v - mn) / (mx - mn || 1)) * 280;
    const w = (c.width - 50) / candles.length;
    candles.forEach((k, i) => {
      const up = k.c >= k.o, x = 25 + i * w + w / 2;
      ctx.strokeStyle = ctx.fillStyle = up ? '#2ee6a6' : '#ff5c7a';
      ctx.beginPath(); ctx.moveTo(x, y(k.h)); ctx.lineTo(x, y(k.l)); ctx.stroke();
      ctx.fillRect(x - w * 0.32, Math.min(y(k.o), y(k.c)), w * 0.64, Math.max(2, Math.abs(y(k.o) - y(k.c))));
    });
    const chg = ((candles.at(-1).c - candles[0].o) / candles[0].o) * 100;
    ctx.fillStyle = '#edf0ff'; ctx.font = 'bold 30px "Space Mono", monospace'; ctx.fillText('BTC/CHF', 26, 50);
    ctx.fillStyle = chg >= 0 ? '#2ee6a6' : '#ff5c7a'; ctx.textAlign = 'right'; ctx.fillText((chg >= 0 ? '+' : '') + chg.toFixed(2) + '%', c.width - 26, 50); ctx.textAlign = 'left';
    tex.t.needsUpdate = true;
  };
  draw();
  let acc = 0;
  const g = screenFrame(1.1, 0.69, tex.t);
  g.userData.tick = (dt) => {
    acc += dt; if (acc < 0.22) return; acc = 0;
    const last = candles.at(-1); last.c += (Math.random() - 0.47) * 1.4; last.h = Math.max(last.h, last.c); last.l = Math.min(last.l, last.c);
    if (Math.random() < 0.1) { candles.shift(); candles.push({ o: last.c, c: last.c, h: last.c, l: last.c }); }
    draw();
  };
  return g;
}

// ---------- Kleinere Objekte ----------
export function createBooks() {
  const g = new THREE.Group();
  const spec = [[palette.cyan, 0.38, 0.065, 0.27, 0.05, 'PYTHON'], [palette.violet, 0.34, 0.055, 0.25, -0.07, 'SQL'], [palette.cream, 0.36, 0.06, 0.26, 0.11, 'TYPESCRIPT'], [palette.coral, 0.31, 0.05, 0.23, -0.03, 'AI']];
  let y = 0;
  spec.forEach(([c, w, h, d, r]) => {
    const book = group(rbox(w, h, d, mat(c), 0.012), at(box(w - 0.02, h - 0.016, d - 0.008, mat(0xf6f1e4)), 0.012, 0, 0));
    at(rot(book, 0, r, 0), 0, y + h / 2, 0); g.add(book); y += h;
  });
  // aufgestelltes Buch daneben
  g.add(at(rot(rbox(0.05, 0.3, 0.22, mat(palette.green), 0.012), 0, 0.1, -0.12), 0.25, 0.15, 0));
  return shadows(g);
}

export function createMug() {
  const c = mat(palette.cyan);
  const g = group(at(cyl(0.068, 0.06, 0.15, c, 24), 0, 0.075, 0), at(cyl(0.058, 0.058, 0.01, mat(0x3b2416), 20), 0, 0.14, 0));
  g.add(at(rot(torus(0.042, 0.013, c, 8, 16), 0, 0, 0), 0.078, 0.08, 0));
  const steam = [];
  for (let i = 0; i < 4; i++) { const s = sph(0.024, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false }), 8, 6); g.add(s); steam.push(s); }
  g.userData.tick = (dt, t) => steam.forEach((s, i) => { const p = (t * 0.35 + i / 4) % 1; at(s, Math.sin(t * 2 + i) * 0.02, 0.18 + p * 0.25, 0); s.material.opacity = 0.18 * (1 - p); s.scale.setScalar(0.5 + p); });
  return shadows(g);
}

export function createBadge() {
  const tex = canvasTexture(256, 360);
  const { ctx } = tex;
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 256, 360);
  ctx.fillStyle = '#0a5cc2'; ctx.fillRect(0, 0, 256, 90);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 30px Arial'; ctx.fillText('LERNENDER', 22, 58);
  ctx.fillStyle = '#d9dce6'; roundRect(ctx, 68, 110, 120, 130, 14); ctx.fill();
  ctx.fillStyle = '#16100d'; ctx.beginPath(); ctx.arc(128, 158, 32, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#c99673'; ctx.beginPath(); ctx.arc(128, 168, 28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e3d6c1'; ctx.beginPath(); ctx.arc(128, 250, 52, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#111'; ctx.font = 'bold 26px Arial'; ctx.textAlign = 'center'; ctx.fillText('Daniel L.', 128, 290);
  ctx.font = '18px Arial'; ctx.fillStyle = '#555'; ctx.fillText('Digital Business', 128, 320);
  tex.t.needsUpdate = true;
  const card = group(rbox(0.13, 0.008, 0.18, mat(0xd8d8d8), 0.004), at(rot(plane(0.125, 0.175, new THREE.MeshBasicMaterial({ map: tex.t, color: 0xbdbdbd })), -Math.PI / 2, 0, 0), 0, 0.0045, 0));
  const lanyard = at(rot(torus(0.17, 0.009, mat(0x0a5cc2), 4, 32), Math.PI / 2, 0, 0), 0, 0.003, -0.26); lanyard.scale.set(0.75, 1.25, 1);
  const clip = at(rbox(0.03, 0.01, 0.04, mat(palette.steel), 0.004), 0, 0.005, -0.1);
  return shadows(group(card, lanyard, clip));
}

export function createBusinessCard() {
  const tex = canvasTexture(512, 300);
  const { ctx } = tex;
  ctx.fillStyle = '#0b0d16'; ctx.fillRect(0, 0, 512, 300);
  const gr = ctx.createLinearGradient(0, 0, 512, 300); gr.addColorStop(0, '#00e5ff'); gr.addColorStop(1, '#7c3aed');
  ctx.fillStyle = gr; ctx.fillRect(0, 290, 512, 10);
  ctx.font = 'bold 44px Arial'; ctx.fillText('DL', 32, 70);
  ctx.fillStyle = '#edf0ff'; ctx.font = 'bold 40px Arial'; ctx.fillText('Daniel Luterbach', 32, 190);
  ctx.fillStyle = '#8f96b3'; ctx.font = '22px monospace'; ctx.fillText('Digital Business · Data · AI', 32, 230);
  tex.t.needsUpdate = true;
  const card = group(rbox(0.2, 0.006, 0.117, mat(0x0b0d16), 0.003), at(rot(plane(0.196, 0.113, new THREE.MeshBasicMaterial({ map: tex.t })), -Math.PI / 2, 0, 0), 0, 0.0035, 0));
  const holder = at(rbox(0.24, 0.02, 0.15, mat(palette.steel), 0.008), 0, -0.012, 0);
  // ein paar Karten als Stapel
  const stack = group(holder, at(card.clone(), 0.004, 0.003, 0.002), at(card, 0, 0.01, 0));
  return shadows(stack);
}

export function createDiploma() {
  const tex = canvasTexture(512, 380);
  const { ctx } = tex;
  ctx.fillStyle = '#f7f3e8'; ctx.fillRect(0, 0, 512, 380);
  ctx.strokeStyle = '#b89b5e'; ctx.lineWidth = 6; ctx.strokeRect(18, 18, 476, 344);
  ctx.fillStyle = '#2b2b33'; ctx.textAlign = 'center';
  ctx.font = 'bold 26px Georgia, serif'; ctx.fillText('EIDG. FÄHIGKEITSZEUGNIS', 256, 86);
  ctx.font = 'italic 22px Georgia, serif'; ctx.fillText('Entwickler digitales Business', 256, 140);
  ctx.font = 'bold 40px Georgia, serif'; ctx.fillText('Daniel Luterbach', 256, 210);
  ctx.font = '20px Georgia, serif'; ctx.fillStyle = '#6b6b78'; ctx.fillText('2023 – 2027', 256, 256);
  ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(420, 310, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = 'bold 30px Arial'; ctx.fillText('+', 420, 321);
  tex.t.needsUpdate = true;
  const frame = mat(0x1d1a17);
  return group(rbox(0.86, 0.66, 0.05, frame, 0.015), at(plane(0.78, 0.58, new THREE.MeshBasicMaterial({ map: tex.t, color: 0xbdbdbd })), 0, 0, 0.026));
}

export function createCorkboard(getLang) {
  const tex = canvasTexture(640, 460);
  const draw = () => {
    const { ctx, c } = tex;
    ctx.fillStyle = '#b48a5c'; ctx.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < 900; i++) { ctx.fillStyle = `rgba(80,50,20,${Math.random() * 0.25})`; ctx.fillRect(Math.random() * 640, Math.random() * 460, 2, 2); }
    const notes = getLang() === 'en'
      ? [['1', 'Understand', 'the problem'], ['2', 'Build', 'step by step'], ['3', 'Use AI', 'wisely'], ['4', 'Test &', 'document']]
      : [['1', 'Problem', 'verstehen'], ['2', 'Schritt für', 'Schritt bauen'], ['3', 'AI sinnvoll', 'einsetzen'], ['4', 'Testen &', 'dokumentieren']];
    const cols = ['#fff27a', '#7ff0ff', '#ffb2d9', '#b9ff9a'];
    notes.forEach(([n, a, b], i) => {
      const x = 40 + (i % 2) * 300, y = 30 + Math.floor(i / 2) * 210;
      ctx.save(); ctx.translate(x + 130, y + 90); ctx.rotate((i % 2 ? 1 : -1) * 0.045); ctx.translate(-130, -90);
      ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(6, 8, 260, 180);
      ctx.fillStyle = cols[i]; ctx.fillRect(0, 0, 260, 180);
      ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(130, 12, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#222'; ctx.font = 'bold 40px "Space Mono", monospace'; ctx.fillText(n, 18, 62);
      ctx.font = '28px "Space Mono", monospace'; ctx.fillText(a, 18, 112); ctx.fillText(b, 18, 148);
      ctx.restore();
    });
    tex.t.needsUpdate = true;
  };
  draw();
  const g = group(rbox(1.1, 0.8, 0.045, mat(0x6b4b2e), 0.02), at(plane(1.02, 0.73, new THREE.MeshBasicMaterial({ map: tex.t, color: 0xcccccc })), 0, 0, 0.024));
  g.userData.redraw = draw;
  return g;
}

// Lautsprecher + Plattenspieler = Musik/«Mehr als Code»
export function createMusicCorner() {
  const black = mat(0x15161d);
  const g = new THREE.Group();
  const speaker = (x) => {
    const s = group(rbox(0.26, 0.42, 0.24, black, 0.03));
    const woofer = at(rot(cyl(0.085, 0.085, 0.02, mat(0x2a2c38), 24), Math.PI / 2, 0, 0), 0, -0.07, 0.12);
    const cone = at(rot(cyl(0.05, 0.02, 0.02, mat(0x0c0c10), 20), Math.PI / 2, 0, 0), 0, -0.07, 0.13);
    const tweeter = at(rot(cyl(0.035, 0.035, 0.02, mat(0x2a2c38), 16), Math.PI / 2, 0, 0), 0, 0.11, 0.12);
    const led = at(sph(0.012, glow(palette.cyan), 6, 6), 0.09, 0.17, 0.12);
    s.add(woofer, cone, tweeter, led);
    s.userData.cone = cone;
    return at(s, x, 0.21, 0);
  };
  const left = speaker(-0.36), right = speaker(0.36);
  const deck = at(rbox(0.42, 0.06, 0.32, mat(0x2b2b33), 0.015), 0, 0.03, 0.02);
  const record = at(cyl(0.13, 0.13, 0.008, mat(0x0a0a0c), 32), -0.04, 0.066, 0.02);
  const label = at(cyl(0.04, 0.04, 0.01, mat(palette.coral), 16), -0.04, 0.068, 0.02);
  const arm = at(rot(box(0.012, 0.01, 0.17, mat(palette.steel)), 0, 0.5, 0), 0.13, 0.075, 0.0);
  g.add(left, right, deck, record, label, arm);
  g.userData.tick = (dt, t) => {
    record.rotation.y += dt * 3.5; label.rotation.y = record.rotation.y;
    const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2 * 2.3)), 8);
    [left, right].forEach((s) => s.userData.cone.scale.setScalar(1 + beat * 0.25));
  };
  return shadows(g);
}

export function createShelf() {
  const wood = mat(palette.woodLight);
  const g = group(at(rbox(1.3, 0.05, 0.36, wood, 0.015), 0, 1.0, 0), at(rbox(1.3, 0.05, 0.36, wood, 0.015), 0, 0.5, 0), at(rbox(1.3, 0.05, 0.36, wood, 0.015), 0, 0.03, 0));
  [-0.63, 0.63].forEach((x) => g.add(at(rbox(0.04, 1.03, 0.36, wood, 0.012), x, 0.515, 0)));
  [palette.cyan, palette.cream, palette.violet, 0x2b2f45, palette.coral, palette.green].forEach((c, i) => g.add(at(rot(rbox(0.06, 0.32 - (i % 3) * 0.04, 0.24, mat(c), 0.01), 0, 0, i === 5 ? 0.25 : 0), -0.5 + i * 0.075 + (i === 5 ? 0.03 : 0), 0.69 - (i % 3) * 0.02, 0)));
  // Globus (Reisen)
  const globe = group(at(cyl(0.06, 0.08, 0.03, mat(0x2b2b33), 16), 0, 0.53, 0), at(rot(torus(0.13, 0.006, mat(0xb89b5e), 6, 32, Math.PI * 1.3), 0, Math.PI / 2, 0.4), 0, 0.68, 0));
  const ball = at(sph(0.12, mat(0x2f7fb5), 24, 18), 0, 0.68, 0);
  for (let i = 0; i < 6; i++) { const land = at(sph(0.05 + Math.random() * 0.03, mat(0x3fae6f), 10, 8), 0, 0, 0); const a = Math.random() * Math.PI * 2, b = (Math.random() - 0.5) * 2; land.position.set(Math.cos(a) * 0.085, b * 0.06, Math.sin(a) * 0.085); land.scale.setScalar(0.7); ball.add(land); }
  globe.add(ball);
  at(globe, 0.35, 0, 0);
  // Raspberry Pi (kleine grüne Platine) + 3D-Druck-Figur
  const pi = group(rbox(0.14, 0.015, 0.09, mat(0x1f8a4c), 0.004), at(box(0.03, 0.02, 0.03, mat(palette.steel)), 0.03, 0.017, 0), at(sph(0.008, glow(0xff3b3b), 6, 6), -0.05, 0.015, 0.03));
  at(pi, 0.0, 1.035, 0.05);
  const print = at(cyl(0.05, 0.07, 0.12, mat(palette.coral), 6), -0.35, 1.085, 0);
  g.add(globe, pi, print);
  g.userData.tick = (dt) => { ball.rotation.y += dt * 0.3; };
  return shadows(g);
}

export function createPlant() {
  const g = group(at(cyl(0.17, 0.13, 0.32, mat(palette.cream), 20), 0, 0.16, 0));
  const leafMat = mat(0x2f9e6a), leaf2 = mat(0x24805a);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.6 + (i % 3) * 0.12, 5), i % 2 ? leafMat : leaf2);
    at(rot(leaf, Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45), Math.cos(a) * 0.08, 0.6, Math.sin(a) * 0.08);
    g.add(leaf);
  }
  return shadows(g);
}

// Staubpartikel im Licht
export function createDust(count = 160) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) { pos[i * 3] = (Math.random() - 0.5) * 5; pos[i * 3 + 1] = Math.random() * 3; pos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 0.5; }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: 0xbfefff, size: 0.018, transparent: true, opacity: 0.55, depthWrite: false });
  const pts = new THREE.Points(geo, m);
  pts.userData.tick = (dt, t) => {
    const a = geo.attributes.position.array;
    for (let i = 0; i < count; i++) { a[i * 3 + 1] += dt * 0.04; a[i * 3] += Math.sin(t * 0.3 + i) * dt * 0.02; if (a[i * 3 + 1] > 3) a[i * 3 + 1] = 0; }
    geo.attributes.position.needsUpdate = true;
  };
  return pts;
}
