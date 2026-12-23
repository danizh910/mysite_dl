// Avatar «Daniel» – Cartoon-Figur mit Bürostuhl.
// Kann tippen, winken, sich zu Objekten drehen und darauf zeigen.
import { THREE, mat, rbox, cyl, sph, capsule, torus, box, at, rot, group, shadows } from './kit.js';

export function createAvatar() {
  const skin = mat(0xd4a17d, { roughness: 0.6 });
  const skinDark = mat(0xc08d6a, { roughness: 0.6 });
  const hair = mat(0x16100d);
  const sweater = mat(0xcfc2aa);
  const sweaterDark = mat(0xb8aa92);
  const white = mat(0xe8e8e4);
  const pants = mat(0x2a2b36);
  const shoe = mat(0xf4f4f2);
  const sole = mat(0x2d2d33);

  // Drehbarer Sitz (Stuhl + Körper drehen sich gemeinsam)
  const seat = new THREE.Group();

  // --- Stuhl ---
  const chairMat = mat(0x262a3f);
  const metal = mat(0x5a5f73);
  const chair = group(
    at(rbox(0.62, 0.1, 0.56, chairMat, 0.04), 0, 0.5, -0.02),
    at(rot(rbox(0.58, 0.72, 0.09, chairMat, 0.05), -0.08, 0, 0), 0, 0.96, -0.3),
    at(cyl(0.035, 0.035, 0.42, metal, 10), 0, 0.26, -0.02),
    at(cyl(0.06, 0.06, 0.08, metal, 12), 0, 0.42, -0.02)
  );
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leg = at(rot(box(0.035, 0.03, 0.3, metal), 0, a, 0), Math.sin(a) * 0.15, 0.05, Math.cos(a) * 0.15 - 0.02);
    const wheel = at(sph(0.035, sole, 10, 8), Math.sin(a) * 0.29, 0.035, Math.cos(a) * 0.29 - 0.02);
    chair.add(leg, wheel);
  }
  seat.add(chair);

  // --- Körper ---
  const body = new THREE.Group();
  seat.add(body);

  const torso = capsule(0.25, 0.3, sweater, 18);
  torso.scale.set(1.22, 1, 0.8);
  at(torso, 0, 0.97, 0);
  const hem = at(rot(torus(0.25, 0.035, sweaterDark, 8, 28), Math.PI / 2, 0, 0), 0, 0.72, 0); hem.scale.set(1.22, 0.8, 1);
  body.add(torso, hem);

  // Hüfte + Beine (sitzend)
  body.add(at(rbox(0.5, 0.18, 0.44, pants, 0.07), 0, 0.62, 0.02));
  [-0.13, 0.13].forEach((x) => {
    body.add(at(rbox(0.18, 0.16, 0.5, pants, 0.07), x, 0.6, 0.28));
    body.add(at(rbox(0.16, 0.48, 0.16, pants, 0.07), x, 0.33, 0.5));
    body.add(at(rbox(0.17, 0.09, 0.28, shoe, 0.04), x, 0.06, 0.56));
    body.add(at(box(0.17, 0.02, 0.28, sole), x, 0.015, 0.56));
  });

  // Hemdkragen unter dem Sweater
  const collarRing = at(cyl(0.12, 0.135, 0.08, white, 20), 0, 1.29, 0);
  const tipL = at(rot(rbox(0.13, 0.03, 0.1, white, 0.012), 0.5, 0.35, 0.5), -0.075, 1.3, 0.12);
  const tipR = at(rot(rbox(0.13, 0.03, 0.1, white, 0.012), 0.5, -0.35, -0.5), 0.075, 1.3, 0.12);
  body.add(collarRing, tipL, tipR);
  body.add(at(cyl(0.072, 0.082, 0.12, skin, 14), 0, 1.36, 0));

  // --- Kopf ---
  const head = new THREE.Group();
  at(head, 0, 1.585, 0.01);
  head.scale.setScalar(1.08);
  body.add(head);
  const skull = sph(0.2, skin, 40, 30); skull.scale.set(1, 1.12, 1.03);
  head.add(skull);

  // Haare: glatte Kalotte + gebogener, gerade geschnittener Pony + kurze Seiten
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.216, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.47), hair);
  cap.scale.set(1.07, 1.24, 1.08); at(cap, 0, 0.05, -0.012); cap.rotation.x = -0.3;
  head.add(cap);
  const fringe = new THREE.Mesh(new THREE.CylinderGeometry(0.214, 0.207, 0.1, 40, 1, true, -Math.PI * 0.34, Math.PI * 0.68), hair);
  fringe.material = hair; fringe.material.side = THREE.DoubleSide;
  at(fringe, 0, 0.152, 0.002); fringe.scale.set(1.03, 1, 1.03); fringe.rotation.x = -0.06;
  head.add(fringe);
  [-1, 1].forEach((sd) => { const side = at(sph(0.1, hair, 20, 14), sd * 0.17, 0.07, -0.06); side.scale.set(0.42, 0.95, 1.25); head.add(side); });
  const back = at(sph(0.2, hair, 28, 18), 0, 0.02, -0.07); back.scale.set(1.02, 0.95, 0.95);
  head.add(back);

  // Ohren
  [-1, 1].forEach((s) => { const e = at(sph(0.045, skinDark, 12, 10), s * 0.205, 0, -0.005); e.scale.set(0.55, 1, 0.85); head.add(e); });

  // Augen + Brauen
  const eyes = [];
  [-1, 1].forEach((s) => {
    const w = sph(0.031, white, 14, 12); w.scale.set(1.25, 0.85, 0.5);
    const iris = at(sph(0.02, mat(0x3b2416), 12, 10), 0, 0, 0.013);
    const shine = at(sph(0.006, mat(0xffffff), 6, 6), 0.006, 0.007, 0.03);
    const eye = at(group(w, iris, shine), s * 0.072, 0.033, 0.183);
    head.add(eye); eyes.push(eye);
    head.add(at(rot(rbox(0.09, 0.024, 0.026, hair, 0.01), 0, 0, s * -0.08), s * 0.072, 0.09, 0.19));
  });
  const nose = at(sph(0.026, skinDark, 16, 12), 0, -0.025, 0.205); nose.scale.set(0.8, 1.05, 0.95);
  head.add(nose);
  const stache = at(rot(capsule(0.0075, 0.08, hair, 8), 0, 0, Math.PI / 2), 0, -0.08, 0.201); // Schnurrbart
  head.add(stache);
  // Mund: eine feine, ruhige Linie mit leichtem Lächeln
  const mouthCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.032, -0.106, 0.198), new THREE.Vector3(0, -0.1145, 0.206), new THREE.Vector3(0.032, -0.106, 0.198));
  const mouth = new THREE.Mesh(new THREE.TubeGeometry(mouthCurve, 16, 0.0038, 8, false), mat(0x3a2218, { roughness: 0.95, envMapIntensity: 0.2 }));
  [-1, 1].forEach((sd) => mouth.add(at(sph(0.0038, mouth.material, 8, 6), sd * 0.032, -0.106, 0.198)));
  head.add(mouth);
  const goatee = at(sph(0.036, hair, 18, 12), 0, -0.178, 0.168); goatee.scale.set(1.15, 0.95, 0.45); goatee.rotation.x = 0.45; // Kinnbart
  head.add(goatee);

  // --- Arme: Schulter-Pivot, Arm entlang +z modelliert (zeigt per lookAt) ---
  const makeArm = (side) => {
    const pivot = at(new THREE.Group(), side * 0.31, 1.15, 0.02);
    const upper = at(rot(capsule(0.07, 0.24, sweater), Math.PI / 2, 0, 0), 0, 0, 0.15);
    const fore = at(rot(capsule(0.062, 0.2, sweater), Math.PI / 2, 0, 0), 0, 0, 0.38);
    const cuff = at(rot(cyl(0.06, 0.06, 0.04, white, 14), Math.PI / 2, 0, 0), 0, 0, 0.5);
    const hand = at(sph(0.058, skin, 14, 10), 0, 0, 0.56); hand.scale.set(1, 0.7, 1.15);
    const thumb = at(sph(0.025, skin, 8, 6), side * -0.045, 0.01, 0.55);
    pivot.add(upper, fore, cuff, hand, thumb);
    body.add(pivot);
    return pivot;
  };
  const arms = { L: makeArm(1), R: makeArm(-1) };

  shadows(seat, true, false);

  // --- Animation ---
  const qRest = new THREE.Quaternion();
  const qAim = new THREE.Quaternion();
  const qGoal = new THREE.Quaternion();
  const qTmp = new THREE.Quaternion();
  const qKeep = new THREE.Quaternion();
  const e = new THREE.Euler();
  const tmp = new THREE.Vector3();
  const local = new THREE.Vector3();
  const state = { yaw: 0, point: 0, wave: 0, pointSide: 'R' };

  // Ziel-Quaternion eines Arms, der auf worldTarget zeigt
  const aimQuat = (pivot, worldTarget) => {
    qKeep.copy(pivot.quaternion);
    pivot.lookAt(worldTarget);
    qAim.copy(pivot.quaternion);
    pivot.quaternion.copy(qKeep);
    return qAim;
  };

  /**
   * @param {number} t Zeit
   * @param {number} dt Delta
   * @param {{look?:THREE.Vector3, point?:THREE.Vector3, wave?:boolean, pointer:{x:number,y:number}, calm?:boolean}} o
   */
  const update = (t, dt, o) => {
    const k = (s) => 1 - Math.exp(-dt * s);

    // Sitz zum Zeigeziel drehen
    let yawGoal = 0;
    if (o.point) {
      seat.parent.worldToLocal(local.copy(o.point));
      yawGoal = THREE.MathUtils.clamp(Math.atan2(local.x - seat.position.x, local.z - seat.position.z), -1.4, 1.4) * 0.55;
      state.pointSide = local.x - seat.position.x > 0 ? 'L' : 'R';
    }
    state.yaw += (yawGoal - state.yaw) * k(3);
    seat.rotation.y = state.yaw;
    state.point += ((o.point ? 1 : 0) - state.point) * k(4);
    state.wave += ((o.wave ? 1 : 0) - state.wave) * k(6);

    // Atmen
    torso.scale.y = 1 + Math.sin(t * 1.7) * 0.013;
    head.position.y = 1.585 + Math.sin(t * 1.7) * 0.004;

    // Kopf: zum Ziel oder zur Maus
    let hy = o.pointer.x * 0.5, hp = o.pointer.y * 0.22;
    const lookTarget = o.look || o.point;
    if (lookTarget) {
      body.worldToLocal(local.copy(lookTarget));
      local.sub(head.position);
      hy = THREE.MathUtils.clamp(Math.atan2(local.x, local.z), -1.0, 1.0);
      hp = THREE.MathUtils.clamp(-Math.atan2(local.y, Math.hypot(local.x, local.z)), -0.45, 0.35);
    }
    head.rotation.y += (hy - head.rotation.y) * k(6);
    head.rotation.x += (hp - head.rotation.x) * k(6);
    head.rotation.z = Math.sin(t * 0.6) * 0.03;

    // Blinzeln
    const blink = (t % 4.3) < 0.11 || ((t + 0.3) % 9.1) < 0.1 ? 0.12 : 1;
    eyes.forEach((eye) => { eye.scale.y = blink; });

    // Arme (ohne Allokationen pro Frame)
    ['L', 'R'].forEach((side, i) => {
      const pivot = arms[side];
      const typing = o.calm ? 0 : Math.max(0, Math.sin(t * 13 + i * 1.9)) * 0.07;
      e.set(0.5 + typing, side === 'L' ? -0.22 : 0.22, 0);
      qRest.setFromEuler(e);
      qGoal.copy(qRest);
      if (state.wave > 0.01 && side === 'R') {
        // Winken nach aussen (weg vom Kopf), kleine Amplitude
        e.set(-1.2, -0.55 + Math.sin(t * 11) * 0.16, -0.2);
        qTmp.setFromEuler(e); qGoal.slerp(qTmp, state.wave);
      } else if (state.point > 0.01 && side === state.pointSide && o.point) {
        qGoal.slerp(aimQuat(pivot, o.point), state.point);
      } else if (state.point > 0.5) {
        e.set(1.15, side === 'L' ? -0.35 : 0.35, 0);
        qTmp.setFromEuler(e); qGoal.slerp(qTmp, state.point);
      }
      pivot.quaternion.slerp(qGoal, k(8));
    });
  };

  const headWorld = (v = tmp) => head.getWorldPosition(v);
  return { seat, body, head, update, headWorld };
}
