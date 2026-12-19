  const sm = x => x * x * (3 - 2 * x);
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  const pk = (i, p, col, s, op) => { const m = prt[i]; m.visible = true; m.position.copy(p); m.scale.setScalar(s); m.material.color.set(col); m.material.opacity = op; };
  const place = (c, i, x, y, z, yw) => { c.root.visible = true; c.root.rotation.order = 'YXZ'; c.root.position.copy(LQ(i, x, y, z)); c.root.rotation.y = yw; };
  const fw = c => V3(Math.sin(c.root.rotation.y), 0, Math.cos(c.root.rotation.y));
  const putS = (g, p, yw) => { g.visible = true; g.position.copy(p); g.rotation.set(0, yw, 0); const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.hd.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); return u; };
  const seatS = u => { u.lL.rotation.set(-Math.PI / 2, 0, 0); u.lR.rotation.set(-Math.PI / 2, 0, 0); };
  const noseS = (u, k = 0) => { u.aL.rotation.set(-2.3, 0, .55); u.mo.scale.set(u.ms.x * .6, u.ms.y * .6, u.ms.z); u.hd.rotation.z = Math.sin(t * 9 + k) * .12; };
  const runS = (u, k = 0) => { u.lL.rotation.x = Math.sin(t * 14 + k) * .8; u.lR.rotation.x = -Math.sin(t * 14 + k) * .8; u.aL.rotation.set(-2.8, 0, -.3); u.aR.rotation.set(-2.8, 0, .3); u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); };
  const nose = c => { c.armL.rotation.x = -2.4; c.armL.rotation.z = -.45; };
  const butt = c => { c.root.updateMatrixWorld(true); return held(c, 0, .55, -.25); };
  const fartFX = (F0, src, spread, op = 1) => { const ee = t - F0; if (ee < 0) return;
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set(i % 2 ? '#9ccf5a' : '#8a7a2a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.3 + qq * 2.2); r.material.opacity = .85 * (1 - qq); });
    const gf = seg(t, F0, F0 + 2.4); fC.forEach((m, j) => { if (j > 44) return; m.visible = true; m.position.copy(src).add(V3((hash(j) - .5) * spread * 2 * gf + Math.sin(t * .7 + j) * .12, -.4 + hash(j * 3) * 2.6 * gf, (hash(j * 5) - .5) * spread * 2 * gf + Math.cos(t * .6 + j) * .12)); m.scale.setScalar(.22 + .3 * hash(j * 7) + .3 * gf); m.material.opacity = .2 * Math.min(1, gf * 3) * op * (1 - .8 * seg(t, F0 + 3.5, F0 + 5)); }); };
  const walkTo = (c, p0, p1, a, b, yEnd) => { const k = sm(seg(t, a, b)); c.root.position.copy(p0.clone().lerp(p1, k)); if (k > 0 && k < 1) { c.root.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z); c.walk(t, 12, .9); } else if (k >= 1) c.root.rotation.y = yEnd; return k; };
  isl.visible = true; lights('#7fc8ff', null, 1.0, .8, LQ(16, 6, 10, 6), LQ(16, 0, 0, 0)); scene.fog = fogS;
  const E = efe, N = noob, E0 = LQ(16, 0, 0, 2.5);
  E.root.visible = true; E.root.rotation.order = 'YXZ'; E.root.position.copy(E0); E.root.rotation.y = Math.PI; E.face('happy'); swd.visible = true;
  let eC = null;
  if (t < GLS - .4) { E.face('sneaky'); E.armL.rotation.set(0, 0, -.3); E.armR.rotation.set(-.4, 0, .2); E.body.rotation.y = Math.sin(t * 2) * .15; }
  else if (t < SWG) { E.face('sneaky'); E.armL.rotation.set(-2.7 * sm(seg(t, GLS - .4, GLS)) * (1 - sm(seg(t, GLS + .4, GLS + .8))), 0, 0); }
  else if (t < CPS) { const k = (t - SWG) * 6; E.armR.rotation.set(-1.6 + Math.sin(k) * 1.4, Math.cos(k) * .6, .2); E.body.rotation.y = Math.sin(k) * .4; E.face('sneaky'); }
  else if (t < CPSE) { E.armR.rotation.set(-1.5 + Math.sin(t * 60) * .15, 0, 0); E.armL.rotation.set(-1.5 + Math.cos(t * 55) * .15, 0, 0); E.face('angry'); }
  else if (t < START) { talk(E, SAY, SAYE, 'sneaky'); let gi = 0; TK.forEach((x, i) => { if (t >= x) gi = i; }); const w = Math.sin(t * 6) * .12;
    if (t < SAY) { E.armR.rotation.set(-1.4, 0, 0); E.armL.rotation.set(0, 0, -.4); }
    else if (gi === 0) { E.armL.rotation.set(-1.6, 0, -.3); E.armR.rotation.set(-.5, 0, .2); }
    else if (gi === 1) { E.armL.rotation.set(-2.9, 0, -.2); E.armR.rotation.set(-1.2 + w, 0, .3); }
    else if (gi === 2) { E.armL.rotation.set(-2.7, 0, -.6 + w); E.armR.rotation.set(-2.7, 0, .6 - w); E.body.rotation.y = Math.sin(t * 3) * .2; }
    else if (gi === 3) { E.armL.rotation.set(-1.3, .8, -.9); E.armR.rotation.set(-1.3, -.8, .9); E.head.rotation.x = -.15; }
    else if (gi === 4) { E.armL.rotation.set(-2.0 + w, 0, -.3); E.armR.rotation.set(-1.2, 0, .2); E.head.rotation.z = .15; }
    else if (gi === 5) { E.armL.rotation.set(-.2, 0, -.4); E.armR.rotation.set(-3.0, 0, .1); E.body.rotation.y = Math.sin(t * 4) * .3; }
    else if (gi === 6) { E.armL.rotation.set(-1.6, 0, -.2); E.armR.rotation.set(-.4, 0, .3); E.head.rotation.y = Math.sin(t * 3) * .3; }
    else { E.armL.rotation.set(-1.7, 0, -.1); E.armR.rotation.set(-2.6, 0, .3); E.face(Math.floor(t * 7) % 2 ? 'angry' : 'talk'); } }
  else if (t < JUMP - .4) { E.face('angry'); E.armR.rotation.set(-1.3, 0, 0); E.walk(t, 3, .15); }
  if (t >= JUMP - .4 && t < KILL) { let c, ex = 0;
    if (t < FLIP) { const k = seg(t, JUMP - .4, FLIP); c = E0.clone().lerp(LQ(16, 0, 0, .3), sm(k)); c.y += .9 + 3.0 * Math.sin(k * Math.PI / 2); }
    else if (t < COMBO) { const k = sm(seg(t, FLIP, COMBO)); c = LQ(16, 0, 3.9, lerp(.3, -.5, k)); ex = -3 * Math.PI * 2 * k; }
    else { const k = seg(t, COMBO, KILL); c = LQ(16, 0, 3.9 - .9 * k, -.5 - .3 * k); ex = -.25 - .1 * k; }
    poseQ(E, c, ex, Math.PI, Math.sin(t * 2) * .05 * (t > COMBO ? 1 : 0)); eC = c; E.face(t < COMBO ? 'angry' : 'sneaky'); E.armR.rotation.set(-3.0, 0, .2); E.armL.rotation.set(-1.4, 0, -.6); E.legL.rotation.x = -.8; E.legR.rotation.x = .6; }
  if (t >= KILL && t < KILL + 2.3) { const e = t - KILL; const c = LQ(16, 0, 3.0, -.8).add(V3(4.2 * e, 3.2 * e - 6 * e * e, 0)); poseQ(E, c, e * 9, Math.PI, e * 5); eC = c; E.face('shock'); E.armL.rotation.set(0, 0, -2.4); E.armR.rotation.set(0, 0, 2.4); swd.visible = false; }
  if (t >= KILL + 2.3 && t < AURA) E.root.visible = false;
  if (t >= AURA) { E.root.position.copy(E0); E.root.rotation.y = Math.PI; E.sit(); E.root.position.y -= .15; swd.visible = false; E.face(t < AURA + .6 ? 'shock' : 'scared'); E.head.rotation.x = .35 * seg(t, AURA + 1, AURA + 1.6); E.armL.rotation.set(-.3, 0, 0); E.armR.rotation.set(-.3, 0, 0); }
  if (t > GLS && t < AURA + .6) eSh.visible = true;
  if (t >= AURA + .6) { eShF.visible = true; const k = seg(t, AURA + .6, AURA + 1.0); eShF.position.copy(E0).add(V3(.1, lerp(1.4, .04, k * k), -.35 - .25 * k)); eShF.rotation.set(-Math.PI / 2 * k, 0, .4 * k); }
  E.root.updateMatrixWorld(true); const hE = H2(E); const eCen = eC || E0.clone().add(V3(0, .9, 0));
  // aura parçacıkları
  if (t < KILL) for (let j = 0; j < 14; j++) { const ph = (t * .8 + hash(j)) % 1, a = t * 3 + j * .9; pk(j, eCen.clone().add(V3(Math.cos(a) * .55, -.8 + ph * 2.0, Math.sin(a) * .55)), j % 2 ? '#c070ff' : '#7a2aff', .05 + .03 * Math.sin(ph * Math.PI), .8 * Math.sin(ph * Math.PI) * (t > GLS ? 1 : .35)); }
  // kılıç izi
  if (t > SWG && t < CPS) { swd.updateMatrixWorld(true); for (let j = 0; j < 10; j++) { const p = swd.localToWorld(V3(0, -.6 - j * .05, 0)); pk(14 + j, p.add(V3(0, 0, 0)), '#bfe8ff', .05, .6); } }
  // tık efektleri
  if (t > CPS && t < CPSE) for (let j = 24; j < 32; j++) { const ph = (t * 4 + hash(j)) % 1; pk(j, hE.clone().add(V3((hash(j) - .5) * 1.4 + (j % 2 ? .6 : -.6), -.5 + ph * .6, -.4)), '#ffffff', .03 + .02 * (1 - ph), 1 - ph); }
  // çaylak
  N.root.visible = true; N.root.rotation.order = 'YXZ'; stk.visible = true; N.face('happy'); const N1 = LQ(16, 0, 0, -1.0);
  if (t < START) N.root.visible = false;
  else if (t < JUMP) { walkTo(N, LQ(16, -.3, 0, -6.2), N1, START, JUMP - .3, 0); }
  else if (t < KILL - .3) { N.root.position.copy(N1); N.root.rotation.y = 0; N.head.rotation.x = -.6 * seg(t, JUMP, JUMP + .5); N.face(t < COMBO ? 'shock' : 'happy'); N.armL.rotation.set(0, 0, -.2); }
  else if (t < NOOB - .4) { const e = t - (KILL - .3); N.root.position.copy(N1); N.root.position.y += Math.max(0, 4.5 * e - 9 * e * e); N.armR.rotation.set(-2.9 * Math.min(1, e * 4), 0, 0); N.head.rotation.x = -.4 * (1 - seg(t, KILL + .6, KILL + 1.2)); N.root.rotation.y = .6 * seg(t, KILL + .6, KILL + 1.2); }
  else { N.root.position.copy(N1); N.root.rotation.y = .6; N.walk(t, 8, .5); N.root.position.y = N1.y + Math.abs(Math.sin(t * 8)) * .1; N.armR.rotation.set(-2.6 + Math.sin(t * 8) * .4, 0, 0); N.face(Math.floor(t * 2) % 2 ? 'happy' : 'relaxed'); }
  if (t > AURA) { N.root.position.copy(LQ(16, 2.5, 0, -3.5)); N.root.rotation.y = -.6; }
  N.root.updateMatrixWorld(true); const hN = H2(N);
  if (t > KILL && t < KILL + .3) { shk = Math.max(shk, .25); for (let j = 32; j < 44; j++) { const a = hash(j) * 6.28, e = t - KILL; pk(j, LQ(16, 0, 3.0, -.8).add(V3(Math.cos(a) * e * 4, Math.sin(a) * e * 4, 0)), '#ff3b3b', .06, 1 - e * 3); } }
  // solmuş gül
  if (t > ROSE) { wros.visible = true; const k = seg(t, ROSE, ROSE + 1.4); wros.position.copy(E0).add(V3(.15, lerp(2.4, .05, k), -.7)); wros.rotation.set(Math.PI / 2 * k, t, Math.sin(t * 3) * .4 * (1 - k)); for (let j = 0; j < 4; j++) { const ph = (t * .4 + hash(j)) % 1; pk(40 + j, E0.clone().add(V3((hash(j * 3) - .5) * 1.2, 2.2 - ph * 2.2, -.6 + (hash(j * 5) - .5) * .6)), '#5a1020', .04, 1); } }
  // kamera
  if (t < 3.6) { const a = Math.PI - .7 + t * .35; cam.copy(E0).add(V3(Math.sin(a) * 3.2, 1.6, Math.cos(a) * 3.2)); look.copy(E0).add(V3(0, 1.2, 0)); fov = 55; }
  else if (t < SWG) { cam.copy(hE).add(V3(.25, -.3, -1.4)); look.copy(hE).add(V3(0, -.35, 0)); fov = 50; }
  else if (t < CPSE) { cam.copy(E0).add(V3(1.7, 1.4, -2.8)); look.copy(E0).add(V3(0, 1.1, 0)); fov = 55; }
  else if (t < 13.1) { cam.copy(hE).add(V3(.3, -.4, -1.3)); look.copy(hE).add(V3(0, -.4, 0)); fov = 50; }
  else if (t < 15.1) { const a = Math.PI + .9 - (t - 13.1) * .45; cam.copy(E0).add(V3(Math.sin(a) * 2.6, .35, Math.cos(a) * 2.6)); look.copy(E0).add(V3(0, 1.4, 0)); fov = 55; }
  else if (t < 17.2) { cam.copy(hE).add(V3(-.6, -.35, -1.2)); look.copy(hE).add(V3(0, -.4, 0)); fov = 50; }
  else if (t < 19.2) { cam.copy(E0).add(V3(-1.8, 1.3, -2.6)); look.copy(E0).add(V3(0, 1.2, 0)); fov = 55; }
  else if (t < 21.7) { const k = seg(t, 19.2, 21.7); cam.copy(hE).add(V3(.2, -.35, -1.8 + .6 * k)); look.copy(hE).add(V3(0, -.4, 0)); fov = 50; }
  else if (t < 23.3) { const a = Math.PI - .9 + (t - 21.7) * .5; cam.copy(E0).add(V3(Math.sin(a) * 2.4, .3, Math.cos(a) * 2.4)); look.copy(E0).add(V3(0, 1.4, 0)); fov = 55; }
  else if (t < 25.1) { cam.copy(hE).add(V3(.65, -.3, -1.15)); look.copy(hE).add(V3(0, -.4, 0)); fov = 50; }
  else if (t < START) { const k = sm(seg(t, 25.1, 27.6)); cam.copy(E0).add(V3(0, lerp(2.2, 1.2, k), lerp(-6.5, -1.6, k))); look.copy(E0).add(V3(0, 1.3, 0)); fov = 52; }
  else if (t < JUMP - .4) { cam.copy(LQ(16, 6.5, 2.8, -.5)); look.copy(LQ(16, 0, 1.0, -1.5)); fov = 58; }
  else if (t < COMBO) { cam.copy(LQ(16, 5.5, 2.6, 2.5)); look.copy(eCen); fov = 60; }
  else if (t < KILL) { cam.copy(LQ(16, 2.0, .6, -3.8)); look.copy(eCen); fov = 58; }
  else if (t < KILL + 2.3) { cam.copy(LQ(16, -3.0, 4.0, 4.5)); look.copy(eCen || LQ(16, 0, 1, 0)); fov = 60; }
  else if (t < AURA) { cam.copy(hN).add(V3(.3, -.3, 1.4)); look.copy(hN).add(V3(0, -.35, 0)); fov = 52; }
  else { cam.copy(E0).add(V3(.5, 1.0, -1.9)); look.copy(E0).add(V3(0, .55, 0)); fov = 55; }
  if (t > COMBO && t < KILL) filt += ` contrast(1.15) hue-rotate(${-20 * seg(t, COMBO, COMBO + .4)}deg) saturate(1.3)`;
  if (t > KILL && t < KILL + .5) filt += ` sepia(.5) hue-rotate(-40deg) saturate(3)`;
  if (t > AURA) filt += ` grayscale(${.85 * seg(t, AURA, AURA + 1.2)})`;
