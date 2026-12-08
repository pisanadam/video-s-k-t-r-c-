CAPS_PLACEHOLDER
const DAD = 3.52, CNT = 6.64, LAUNCH = 9.2, CLIMB = 10.28, SPC = 12.55, CABIN = 13.6, JEN = 15.12, HUNG = 17.74, KOFT = 20.58, NO = 23.4, BITE = 26.5, BOOM = 28.72, ALRM = 29.58, SOSG = 31.4, PRESS = 32.86, SCR = 33.82, CRY = 38.56, CALM = 40.68, OUT = 45.04, FART = 47.75, WARP = 49.88, LANDT = 52.5, IMP = 53.0, DOCS = 54.52, ENDC = 57.5;
const STAMPS2 = [[DAD + .9, '🔧👍', '#ffd84a'], [LAUNCH + .05, 'VZUUUUM 🚀', '#ff8a3a'], [11.15, 'DELDİ! ☁️', '#ffffff'], [KOFT + .9, '🌶️🌶️🌶️', '#ff3b3b'], [BITE + .1, 'HAM! 😋', '#ffd84a'], [BOOM + .02, '💥🍑💥', '#ff3b3b'], [PRESS + .02, 'BİP! 🆘', '#ff3b3b'], [CRY + .5, 'BUAAAA 😭', '#7fd0ff'], [43.4, '👍😎', '#ffd84a'], [FART + .3, 'OSSSSSS 💨', '#9ccf5a'], [WARP + .1, 'IŞIK HIZI ⚡', '#9fe8ff'], [IMP + .02, 'BUM! 💥', '#ff8a3a'], [56.3, '🤦', '#ffffff']];
const rktG = (Y) => V3(GX, .3 + Y, 13);
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = ''; el.small.style.fontSize = '';
  all.concat([usta]).forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : c === yusuf ? 1.08 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false; shades.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  const A = sen, J = jonny, U = usta; const f8 = Math.floor(t * 8);
  cabL.intensity = 0; alL.intensity = 0; let glowJ = false;
  const sc = t < SPC ? 'g' : t < CABIN ? 's' : t < OUT ? 'c' : t < LANDT ? 's2' : 'h';
  // ================= YER =================
  if (sc === 'g') { gar.visible = true; lpad.visible = true; rkt.visible = true; rkt.quaternion.identity(); rkt.rotation.set(0, 0, 0);
    const e = Math.max(0, t - LAUNCH), Y = 6 * e * e * e; const rp = rktG(Y); if (t > 7.4 && t < LAUNCH + .6) { rp.x += Math.sin(t * 60) * .03 * seg(t, 7.4, LAUNCH); shk = Math.max(shk, .02 * seg(t, 7.4, LAUNCH)); } rkt.position.copy(rp);
    const k = clamp((Y - 30) / 140); const sky = new THREE.Color('#8fd0ff').lerp(new THREE.Color('#05050f'), k); lights('#8fd0ff', null, .85, .75, V3(GX + 6, 14, 18), V3(GX, 0, 10)); scene.background = sky;
    if (Y > 40) { stf.visible = true; stf.material.opacity = clamp((Y - 90) / 80); } clds.forEach(m => m.visible = true);
    // dumanlar + alev
    if (t > 7.4) { const base = V3(GX, .3 + Y, 13); smk.forEach((m, i) => { const ph = ((t - 7.4) * .5 + hash(i)) % 1; const a = hash(i * 3) * Math.PI * 2; m.visible = true; m.position.set(GX + Math.cos(a) * (1 + ph * 5), .4 + ph * 1.6, 13 + Math.sin(a) * (1 + ph * 5)); m.scale.setScalar(.4 + ph * 1.4); m.material.opacity = .55 * (1 - ph) * (t > LAUNCH + 2 ? 1 - seg(t, LAUNCH + 2, LAUNCH + 3) : 1); }); }
    if (t > LAUNCH - .3) fire.forEach((m, i) => { const ph = (t * 3 + hash(i)) % 1; m.visible = true; m.position.set(rp.x + (hash(i * 3) - .5) * ph * .9, rp.y - ph * 3.2, rp.z + (hash(i * 7) - .5) * ph * .9); m.scale.setScalar(.2 + ph * .5); m.material.opacity = .95 * (1 - ph); });
    // karakterler
    A.root.visible = J.root.visible = t < 6.1;
    if (t < 3.1) { const kk = seg(t, 0, 3.0); A.root.position.set(GX - .8, 0, lerp(23, 15.8, kk)); J.root.position.set(GX + .8, 0, lerp(23.4, 15.8, kk)); A.root.rotation.y = J.root.rotation.y = Math.PI; if (kk < 1) { A.walk(t, 9, .6); J.walk(t + .2, 9, .6); } A.face('happy'); J.face('happy'); }
    else if (t < 6.1) { const kk = seg(t, 5.4, 6.0); A.root.position.set(GX - .8 + .6 * kk, 0, lerp(15.8, 14.1, kk)); J.root.position.set(GX + .8 - .6 * kk, 0, lerp(15.8, 14.1, kk)); A.root.rotation.y = J.root.rotation.y = kk > 0 ? Math.PI : 0; A.face('happy'); J.face('happy'); if (kk > 0) { A.walk(t, 9, .6); J.walk(t, 9, .6); } else { A.armR.rotation.x = -2.8; J.armL.rotation.x = -2.8; A.armR.rotation.z = Math.sin(t * 10) * .3; J.armL.rotation.z = Math.sin(t * 10) * .3; } }
    U.root.visible = t > 3.0; if (t < CNT) { U.root.position.set(GX + 2.8, 0, 15.4); U.root.rotation.y = -.3; U.face(Math.floor(t * 6) % 2 && t < 5.5 ? 'talk' : 'happy'); U.armR.rotation.x = -2.6; U.armR.rotation.z = Math.sin(t * 8) * .3; wrn.visible = true; wrn.position.copy(handPos(U, true)); wrn.quaternion.copy(U.root.quaternion); }
    else { const kk = seg(t, CNT, CNT + 1.2); U.root.position.set(GX + lerp(2.8, 7.5, kk), 0, lerp(15.4, 20, kk)); U.root.rotation.y = kk < 1 ? .9 : -.4; if (kk < 1) U.walk(t, 12, .8); U.face(t > LAUNCH ? 'shock' : 'scared'); if (kk >= 1) { U.armL.rotation.x = U.armR.rotation.x = -2.5; U.armL.rotation.z = -.5; U.armR.rotation.z = .5; } if (t > LAUNCH) U.head.rotation.x = -.6 * seg(t, LAUNCH, LAUNCH + 1); }
    // kamera
    if (t < DAD) { cam.set(GX + 3, 2.4, 27.5); look.set(GX, 3.2, 13); fov = 55; }
    else if (t < CNT) { cam.set(GX + 4.8, 2.0, 20.5); look.set(GX + .8, 2.6, 13.8); fov = 54; }
    else if (t < CLIMB) { cam.set(GX + 8, 1.6, 27); look.set(GX, Math.max(3.5, rp.y + 3), 13); fov = 56; }
    else { cam.set(GX + 6, rp.y - 7, 22); look.set(GX, rp.y + 3, 13); fov = 60; } }
  // ================= UZAY DIŞI =================
  if (sc === 's' || sc === 's2') { scene.background = new THREE.Color('#03030a'); lights('#03030a', null, .5, 1.1, V3(SPX + 30, 40, 60), V3(SPX, 0, 0)); stf.visible = true; stf.material.opacity = 1; rkt.visible = true; rkt.quaternion.identity(); rkt.rotation.set(0, 0, Math.PI / 2);
    if (sc === 's') { E1.visible = true; rkt.position.set(SPX - (t - SPC) * 1.5, Math.sin(t) * .1, 0); cam.set(SPX - 2.5, 1.6, 11); look.set(SPX - 4, -.8, 0); fov = 56; }
    else { E2.visible = true; const e = Math.max(0, t - FART - .35); const rp = V3(SPX - 25 * e * e, 0, 0); rkt.position.copy(rp); if (e > 0) shk = Math.max(shk, .03);
      A.root.visible = true; helm.visible = true; shades.visible = true; const k = eo(seg(t, OUT + .1, 46.7)); const c0 = V3(SPX - 3.2, 1.7, 1.5), c1 = V3(SPX + 1.35, 0, 0); const cc = V3().lerpVectors(c0, c1, k).add(V3(rp.x - SPX, Math.sin(t * 2) * .05 * (1 - k), 0)); cc.y += Math.sin(k * Math.PI) * .6;
      poseQ(A, cc, Math.sin(t * 1.5) * .1 * (1 - k), -Math.PI / 2 + (1 - k) * .6, Math.sin(t * 1.2) * .1); A.face(t < FART ? 'sneaky' : t < FART + 1 ? 'shock' : 'happy'); if (k < 1) { A.armL.rotation.x = A.armR.rotation.x = -1.4; A.legL.rotation.x = .4; } else { A.armL.rotation.x = A.armR.rotation.x = -1.5; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; } if (t > WARP) { A.armL.rotation.x = A.armR.rotation.x = -2.8; }
      if (t > FART) { const src = held(A, 0, .82, -.3); const bk = held(A, 0, .82, -1.3).sub(src).normalize(); const ee = t - FART; fC.forEach((m, j) => { if (j > 44) return; const ph = (ee * (ee < 1.2 ? .9 : 2.2) + hash(j)) % 1; m.visible = true; m.position.copy(src).addScaledVector(bk, ph * (ee < 1.2 ? 3 : 9)).add(V3(0, (hash(j * 3) - .5) * ph * 1.6, (hash(j * 7) - .5) * ph * 1.6)); m.scale.setScalar(.15 + ph * .6); m.material.opacity = .7 * (1 - ph); });
        if (ee < 1.3) rings.forEach((r, i) => { const q2 = ee * .9 + i * .12; if (q2 > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, 0, Math.PI / 2); r.position.copy(src).addScaledVector(bk, q2 * 1.5); r.scale.setScalar(.3 + q2 * 1.6); r.material.opacity = .8 * (1 - q2); }); if (ee < .5) shk = Math.max(shk, .06); }
      if (t > WARP) streak.forEach((m, i) => { m.visible = true; const ph = ((t * 1.3 + hash(i)) % 1); const a = hash(i * 3) * Math.PI * 2, r = 3 + hash(i * 7) * 10; m.position.set(rp.x - 40 + ph * 80, Math.cos(a) * r, Math.sin(a) * r); });
      if (t < FART) { cam.set(SPX - 1.0, 1.4, 10.5); look.set(SPX - 1.6, .2, 0); fov = 55; }
      else if (t < WARP) { cam.set(SPX + 3.6, 1.3, 6.5); look.set(SPX + .3, 0, 0); fov = 55; }
      else { cam.set(rp.x + 7.5, 2.3, 5); look.set(rp.x - 4, 0, 0); fov = 62; } } }
  // ================= KABİN =================
  if (sc === 'c') { cab.visible = true; scene.background = new THREE.Color('#000'); lights('#000000', null, .7, .5, V3(CBX + 1, 5, 3), V3(CBX, 0, 0)); cabL.intensity = 1.6; cabL.position.set(CBX, 2.6, .6);
    const alarm = t > BOOM; if (alarm) { const on = Math.floor(t * 4) % 2; alarmLamp.material.color.set(on ? '#ff2020' : '#550000'); alL.intensity = on ? 3 : .6; alL.position.set(CBX, 2.6, -.2); cabL.intensity = .7; } else alarmLamp.material.color.set('#550000');
    sosB.position.y = t > PRESS && t < PRESS + .25 ? .96 : 1.0;
    // konsol ekranı
    const cst = t < PRESS ? 'n' : t < 34.6 ? 's' : 'x';
    conS.draw(cst + (f8 % 2), (g, W, H) => { if (cst === 'n') txtS(g, W, H, '#0a2a14', [['🚀 UZAY', 40], ['YAKIT: %100', 26]], '#30ff60'); else if (cst === 's') txtS(g, W, H, f8 % 2 ? '#5a0000' : '#2a0000', [['🆘 SOS', 54], ['ARANIYOR...', 28]], '#ff5a5a'); else txtS(g, W, H, f8 % 2 ? '#200000' : '#100000', [['📵 SİNYAL YOK', 44], ['AMBULANS', 30], ['UZAYA GELEMEZ', 30]], '#ff3b3b'); });
    tabC.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 26));
    // yüzen eşyalar
    flo.forEach((m, i) => { m.visible = true; m.position.set(CBX + Math.sin(t * .3 + i * 2) * 1.3, 1.5 + Math.sin(t * .4 + i) * .9, -.6 + Math.cos(t * .25 + i * 1.3) * .9); m.rotation.set(t * .5 + i, t * .7 + i, t * .3); });
    A.root.visible = J.root.visible = true; const FA = V3(CBX - .75, 1.35, -.3), FJ = V3(CBX + .75, 1.3, -.2); const bob = (i) => V3(Math.sin(t * .9 + i) * .05, Math.sin(t * 1.2 + i) * .08, 0);
    // A
    let aP = FA.clone().add(bob(0)), aY = Math.sin(t * .5) * .3, aX = Math.sin(t * .7) * .12, aZ = Math.sin(t * .6) * .12; A.face('happy');
    if (t < JEN) { aZ = Math.sin(t * .8) * .4; A.armL.rotation.z = -.8; A.armR.rotation.z = .8; }
    else if (t < HUNG) { aY = 0; aX = .05; A.armL.rotation.x = A.armR.rotation.x = -1.25; A.armL.rotation.z = .25; A.armR.rotation.z = -.25; A.face('happy'); }
    else if (t < NO) { aY = .5; A.face(t > KOFT + 1.4 ? 'shock' : 'relaxed'); }
    else if (t < BOOM) { aY = Math.PI / 2; A.face(t < 26.1 ? (Math.floor(t * 7) % 2 ? 'talk' : 'shock') : 'shock'); A.armR.rotation.x = -1.6; A.armL.rotation.x = -1.6; A.armL.rotation.z = .2; }
    else if (t < SOSG) { aY = .3; A.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -2.6; aP.add(V3(-.2, 0, .1)); }
    else if (t < SCR) { const k = eo(seg(t, SOSG, SOSG + .9)); aP = V3().lerpVectors(FA, V3(CBX + .3, 1.35, -.95), k); aY = lerp(.3, Math.PI, k); aX = .25 * k; A.face('angry'); if (t > PRESS - .35) { A.armR.rotation.x = -1.1; A.armR.rotation.z = -.1; } }
    else if (t < CRY) { aP = V3(CBX - 1.1, 1.35, .1); aY = .5; aX = .1; A.face('shock'); }
    else if (t < CALM) { aP = V3(CBX - .9, 1.35, -.4); aY = .4; A.face('relaxed'); }
    else { aP = FA.clone().add(bob(0)); aY = .15; shades.visible = true; A.face(t < 44.6 && Math.floor(t * 7) % 2 ? 'talk' : 'relaxed'); if (t > 43.2) { A.armR.rotation.x = -1.5; A.armR.rotation.z = .3; } }
    poseQ(A, aP, aX, aY, aZ);
    if (t > JEN && t < HUNG) { tab.visible = true; tab.position.copy(held(A, 0, 1.4, .55)); tab.scale.setScalar(1.7); tab.quaternion.copy(A.root.quaternion); tab.rotateX(.25); }
    // J
    let jP = FJ.clone().add(bob(2)), jY = Math.sin(t * .45 + 1) * .3, jX = Math.sin(t * .6 + 1) * .12, jZ = Math.sin(t * .5 + 2) * .12; J.face('happy');
    if (t < JEN) { jZ = -Math.sin(t * .8) * .4; J.armL.rotation.z = -.8; J.armR.rotation.z = .8; }
    else if (t < HUNG) { jY = -.4; J.face('relaxed'); }
    else if (t < KOFT) { jY = -.25; J.face(t > 18.7 && t < 20.2 && Math.floor(t * 7) % 2 ? 'talk' : 'sneaky'); J.armL.rotation.x = -.6 + Math.sin(t * 8) * .15; J.armL.rotation.z = .5; }
    else if (t < BOOM) { jY = -.5; J.face(t < 23.3 ? 'happy' : t < BITE ? 'sneaky' : 'happy'); const k = seg(t, KOFT + .2, KOFT + 1.0); J.armR.rotation.x = lerp(0, -1.5, k); J.armR.rotation.z = .2;
      if (t > BITE - .3 && t < BITE + .3) { J.armR.rotation.x = -2.4; } if (t < BITE + .25 && t > KOFT + .3) { koF.visible = true; koF.position.copy(handPos(J, true)); koF.rotation.set(t, t * 1.3, 0); }
      if (t > BITE + .3) { J.face(Math.floor(t * 6) % 2 ? 'happy' : 'talk'); } if (t > 28.2) J.face('shock'); }
    else if (t < CRY) { const w = (t - BOOM) * 3.2; jP = t < SOSG ? V3(CBX + Math.sin(w) * 1.1, 1.5 + Math.sin(w * 1.7) * .6, -.4 + Math.cos(w * 1.3) * .7) : V3(CBX - 1.0 + Math.sin(t * 2) * .35, 1.55 + Math.sin(t * 3) * .2, .3); jX = t * 3; jY = t * 2; jZ = Math.sin(t * 5); J.face('shock'); J.armL.rotation.x = J.armR.rotation.x = .9; glowJ = true; if (t < SOSG) shk = Math.max(shk, .03);
      if (t > SCR) { jP = V3(CBX + 1.0 + Math.sin(t * 1.5) * .3, 1.5, .4); jX = Math.sin(t * 2) * .5; jY = t; } }
    else { jP = FJ.clone().add(bob(2)); jY = -.3; jX = .1; J.face('scared'); J.armL.rotation.x = J.armR.rotation.x = .9; glowJ = true; if (t > CALM) { jY = -.7; } }
    poseQ(J, jP, jX, jY, jZ);
    if (glowJ) { const src = held(J, 0, .86, -.25); const bk = held(J, 0, .86, -1.2).sub(src).normalize(); fire.forEach((m, i) => { if (i > 24) return; const ph = (t * 3 + hash(i)) % 1; m.visible = true; m.position.copy(src).addScaledVector(bk, ph * .9).add(V3((hash(i * 3) - .5) * ph * .4, (hash(i * 5) - .5) * ph * .4, (hash(i * 7) - .5) * ph * .4)); m.scale.setScalar(.05 + ph * .14); m.material.opacity = .9 * (1 - ph); }); }
    if (t > CRY && t < CALM + .5) { const hp = J.headPos(); tears.forEach((m, i) => { const ph = (t * .9 + hash(i)) % 1; const s = i % 2 ? 1 : -1; m.visible = true; m.position.set(hp.x + s * (.15 + ph * .9), hp.y - .33 + Math.sin(ph * 5 + i) * .1, hp.z + .3 + (hash(i * 3) - .3) * ph * .6); m.scale.setScalar(.04 + ph * .03); }); }
    // kamera
    if (t < JEN) { cam.set(CBX, 1.6, 1.7); look.set(CBX, 1.45, -.4); fov = 62; }
    else if (t < HUNG) { const tp = tab.position; cam.set(tp.x + .1, tp.y + .1, tp.z + 1.45); look.set(tp.x, tp.y + .22, tp.z); fov = 50; }
    else if (t < KOFT) { const h = J.headPos(); cam.set(h.x - .3, h.y - .1, h.z + 1.45); look.set(h.x, h.y - .35, h.z); fov = 48; }
    else if (t < NO) { cam.set(CBX + .1, 1.55, 1.45); look.set(CBX + .6, 1.35, -.2); fov = 50; }
    else if (t < BITE) { cam.set(CBX, 1.65, 1.7); look.set(CBX, 1.4, -.3); fov = 58; }
    else if (t < BOOM) { const h = J.headPos(); cam.set(h.x - .2, h.y - .1, h.z + 1.5); look.set(h.x, h.y - .35, h.z); fov = 50; }
    else if (t < SOSG) { cam.set(CBX, 1.7, 1.75); look.set(CBX, 1.45, -.4); fov = 64; }
    else if (t < SCR) { cam.set(CBX + 1.6, 1.65, -.5); look.set(CBX + .75, 1.05, -1.38); fov = 56; }
    else if (t < CRY) { cam.set(CBX - .05, 1.85, -.45); look.set(CBX, 1.85, -1.75); fov = 58; }
    else if (t < CALM) { const h = J.headPos(); cam.set(h.x - .1, h.y - .05, h.z + 1.4); look.set(h.x, h.y - .35, h.z); fov = 50; }
    else { const h = A.headPos(); cam.set(h.x + .15, h.y - .05, h.z + 1.4); look.set(h.x, h.y - .35, h.z); fov = 48; } }
  // ================= HASTANE =================
  if (sc === 'h') { hos.visible = true; lights('#8fd0ff', null, .85, .75, V3(HSX + 8, 14, 16), V3(HSX, 0, 6)); amb.visible = true; amb.position.set(HSX + 7.5, 0, 6.6); amb.rotation.set(0, -Math.PI / 2, 0);
    const d = V3(-.7, -1, -.35).normalize(); const I = V3(HSX + 1.0, 0, 11.5); rkt.visible = true; rkt.quaternion.setFromUnitVectors(V3(0, 1, 0), d); const fin = I.clone().addScaledVector(d, -6.6); const rp = t < IMP ? fin.clone().addScaledVector(d, -70 * (IMP - t)) : fin; rkt.position.copy(rp);
    if (t < IMP) { const bk = d.clone().negate(); fC.forEach((m, j) => { if (j > 30) return; const ph = (t * 3 + hash(j)) % 1; m.visible = true; m.position.copy(rp).addScaledVector(bk, ph * 5).add(V3((hash(j * 3) - .5) * ph, (hash(j * 5) - .5) * ph, (hash(j * 7) - .5) * ph)); m.scale.setScalar(.3 + ph * .8); m.material.opacity = .7 * (1 - ph); }); }
    else { const e = t - IMP; if (e < .6) shk = Math.max(shk, .1 * (1 - e / .6)); smk.forEach((m, i) => { const ph = clamp(e / 2.2 + hash(i) * .2); const a = hash(i * 3) * Math.PI * 2; m.visible = ph < 1; m.position.set(I.x + Math.cos(a) * (.5 + ph * 4), .3 + ph * 1.5 * hash(i * 5), I.z + Math.sin(a) * (.5 + ph * 4)); m.scale.setScalar(.4 + ph * 1.3); m.material.color.set('#c8b090'); m.material.opacity = .6 * (1 - ph); }); }
    const docs = [m1, doc, m2]; docs.forEach((c, i) => { c.root.visible = true; c.root.position.set(HSX - 1.4 + i * 1.4, 0, 6.6); c.root.rotation.y = (i - 1) * -.15; c.face(t < IMP ? 'relaxed' : t < IMP + 1 ? 'shock' : 'angry'); if (t > IMP + .1 && t < IMP + 1) { c.armL.rotation.x = c.armR.rotation.x = -2.6; } });
    if (t > IMP + 1) { m1.armL.rotation.x = m1.armR.rotation.x = -1.2; m1.armL.rotation.z = .9; m1.armR.rotation.z = -.9; m2.armL.rotation.x = m2.armR.rotation.x = -1.2; m2.armL.rotation.z = .9; m2.armR.rotation.z = -.9; }
    if (t > 55.9) { doc.face(t < 56.8 && Math.floor(t * 7) % 2 ? 'talk' : 'angry'); doc.armR.rotation.x = -2.5; doc.armR.rotation.z = .35; doc.head.rotation.x = .15; }
    if (t > IMP + .5) { A.root.visible = J.root.visible = true; const k = seg(t, IMP + .5, IMP + 1.2); const jmp = Math.sin(k * Math.PI) * 1.2; A.root.position.set(HSX - 2.4, jmp, lerp(13.5, 11.2, k)); J.root.position.set(HSX - .5, jmp, lerp(13.8, 11.6, k)); A.root.rotation.y = J.root.rotation.y = Math.PI; shades.visible = true; A.face('happy'); J.face('scared'); J.armL.rotation.x = J.armR.rotation.x = .9; J.root.position.y += Math.abs(Math.sin(t * 8)) * .2 * (k >= 1 ? 1 : 0); glowJ = true; if (t > 56.4) { A.armR.rotation.x = -2.8; A.armR.rotation.z = Math.sin(t * 10) * .3; } }
    if (t < DOCS) { cam.set(HSX + 3, 3.0, 25); look.set(HSX + 1, 3, 9); fov = 58; } else if (t < 56.9) { cam.set(HSX + .15, 1.85, 9.6); look.set(HSX, 1.55, 6.6); fov = 50; } else { cam.set(HSX - 3.5, 3.0, 20); look.set(HSX - .8, 1.5, 9); fov = 56; } }
  if (glowJ && J.root.visible) { bGlow.visible = true; const p = .6 + .4 * Math.abs(Math.sin(t * 7)); bGlow.material.color.setRGB(1, .12 * p, .1 * p); bGlow.scale.set(.4 * (.9 + .2 * p), .2 * (.9 + .2 * p), .04); }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : /JENNY/.test(cap) ? '#ff8ac8' : /BASUR|POPO/.test(cap) ? '#ff5a3a' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>UZAYDA 🚀🌍'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#9fe8ff'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'UZAYDA BİLE OSURAN<br>ARKADAŞINA GÖNDER 🚀💨'); setHTML(el.small, 'jonny bro: popo alarmı · sinyal: yok · yakıt: abdullah'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#9fe8ff'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > LAUNCH && t < LAUNCH + .2) { fl = Math.max(fl, .5); fcol = '#ffb070'; }
  if (t > BOOM && t < BOOM + .25) { fl = Math.max(fl, .55); fcol = '#ff2a2a'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > LANDT - .15 && t < LANDT + .2) { fl = Math.max(fl, 1 - Math.abs(t - LANDT) / .2); fcol = '#ffffff'; }
  if (t > IMP && t < IMP + .2) { fl = Math.max(fl, .5); fcol = '#ffd080'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
