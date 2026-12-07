const kCan = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; if (draw) o.draw('init', draw); return o; };
const jen = (g, W, H, f, sz = 38) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
// tablet
const TC = V3(-16.3, 0, 0);
const tabT = kCan(256, 160); const tablet = new THREE.Group(); tablet.position.set(PX + TC.x, .04, TC.z); scene.add(tablet); hid(tablet);
block(tablet, C('#111'), .95, .05, .62, 0, 0, 0); { const s = new THREE.Mesh(new THREE.PlaneGeometry(.86, .54), new THREE.MeshBasicMaterial({ map: tabT.t })); s.rotation.x = -Math.PI / 2; s.position.y = .03; tablet.add(s); }
const tabL = new THREE.PointLight('#ff4fa8', 0, 9, 1.3); tabL.position.set(PX + TC.x, 1.2, TC.z); scene.add(tabL);
const tabGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ff6fc0', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); tabGlow.position.set(PX + TC.x, .6, TC.z); scene.add(tabGlow); hid(tabGlow);
// yedek kulübesi
const BEN = V3(2.5, 0, 12.6);
block(pitch, C('#2a5aa0'), 4.2, .1, .6, BEN.x, .45, BEN.z); block(pitch, C('#2a5aa0'), 4.2, .6, .1, BEN.x, .8, BEN.z + .32); [-2, 2].forEach(dx => block(pitch, C('#666'), .1, .45, .5, BEN.x + dx, .22, BEN.z));
block(pitch, new THREE.MeshLambertMaterial({ color: '#bfe4ff', transparent: true, opacity: .45 }), 4.6, .08, 1.2, BEN.x, 2.1, BEN.z + .1); block(pitch, C('#999'), .08, 2.1, .08, BEN.x - 2.2, 1.05, BEN.z + .6); block(pitch, C('#999'), .08, 2.1, .08, BEN.x + 2.2, 1.05, BEN.z + .6);
// seyirci figüranlar
const fans = []; const fSh = ['#ffd84a', '#d32f2f', '#3f7fd8', '#ffffff', '#2e7d32', '#ff7cc0', '#9b59b6'];
for (let i = 0; i < 24; i++) { const g = new THREE.Group(); scene.add(g); const sc = fSh[i % 7]; block(g, C(['#2c3e50', '#555', '#2747a0'][i % 3]), .45, .75, .25, 0, .375, 0); block(g, C(sc), .5, .75, .25, 0, 1.125, 0);
  block(g, C(sc), .2, .7, .22, -.35, 1.15, 0); block(g, C(sc), .2, .7, .22, .35, 1.15, 0); block(g, C(['#c98e6a', '#e8bf9c', '#b97f58', '#8d5a3b'][i % 4]), .48, .48, .48, 0, 1.75, 0); block(g, C(['#2a1a0e', '#d8b04a', '#222', '#6b3b1f'][i % 4]), .5, .14, .5, 0, 2.0, 0); fans.push(hid(g)); }
const SLOT = i => { const r = 1.15 + .5 * Math.sqrt(i) * 1.15, a = i * 2.39996 + .5; return V3(TC.x + Math.cos(a) * r, 0, TC.z + Math.sin(a) * r * 1.15); };
CAPS_PLACEHOLDER
const FART = 27.94, GOALT = 29.3;
const STAMPS2 = [[7.95, 'BEYLER YETİŞİN!!', '#ff3b3b'], [9.6, 'JENNY MOD 💗', '#ff7cc8'], [12.0, 'HERKES KOŞTU 🏃🏃🏃', '#ffffff'], [14.9, 'KALECİ BİLE 🧤', '#b26bff'], [17.0, 'HAKEM DE 🟨', '#ffd84a'], [18.45, 'SEYİRCİ DE 🏟️', '#7fd0ff'], [20.3, 'TIKLIM TIKLIM 💗', '#ff7cc8'],
  [26.0, 'BOMBOŞ 🥅', '#ffffff'], [FART + .05, 'OSSSSSSS 💨⚽', '#9ccf5a'], [32.12, 'GOOOL! ⚽', '#ffd84a'], [33.3, 'ŞAMPİYON 🏆', '#ffd84a'], [35.3, 'KUTLAYAN: 0 🦗', '#ffffff'], [39.5, 'O DA KOŞTU 💗🏃', '#ff7cc8']];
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
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; shades.visible = false; pitch.visible = true; ball.visible = true; const f8 = Math.floor(t * 8);
  lights('#0b1230', null, .7, 1.1, V3(PX + 8, 30, 14), V3(PX, 0, 0));
  // tablet
  const found = t > 6.6; tablet.visible = true; tabT.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 44)); tabL.intensity = found ? 2.2 + Math.sin(t * 6) * .4 : .8; tabGlow.visible = found; tabGlow.scale.setScalar(2.6 + Math.sin(t * 5) * .2);
  // skorbord
  const scored = t > GOALT; drawSB('FİNAL', scored ? 1 : 0, 0, scored ? (t > 33.2 ? 'ŞAMPİYON' : 'GOL!') : '89:59', !scored && Math.sin(t * 10) > 0);
  goals.forEach(g => g.userData.back.position.x = (g.position.x > 0 ? 1 : -1) * (1.0 + (g.position.x > 0 && t > GOALT && t < GOALT + .5 ? .35 * Math.sin(seg(t, GOALT, GOALT + .5) * Math.PI) : 0)));
  const RUN0 = 11.8; const toBox = (c, i, x0, z0, t0, t1) => { const s = SLOT(i); const k = clamp((t - t0) / (t1 - t0)); show(c); c.root.position.set(PX + lerp(x0, s.x, k), 0, lerp(z0, s.z, k)); if (k < 1) { c.root.rotation.y = Math.atan2(s.x - x0, s.z - z0); if (k > 0) c.walk(t, 15, 1.0); } else { faceTo(c, PX + TC.x, TC.z); c.head.rotation.x = .45; c.face('shock'); c.root.position.y = Math.abs(Math.sin(t * 3 + i)) * .03; } };
  // oyuncular
  const plays = [[extras[0], 2, -3], [extras[1], -3, 2], [extras[2], 5, 3], [extras[3], -6, -4], [osman, -1, 4], [yusuf, -12, -1.5]];
  plays.forEach(([c, x0, z0], i) => { const px = x0 + Math.sin(t * .9 + i) * 2.5, pz = z0 + Math.cos(t * .7 + i * 2) * 1.5;
    if (c === yusuf && t > 6.0) { const k = seg(t, 6.0, 6.6); show(c); c.root.position.set(PX + lerp(-12, -15.2, k), 0, lerp(-1.5, .9, k)); if (k < 1) { c.root.rotation.y = -1.2; c.walk(t, 14); } else { faceTo(c, PX + 2, 6); c.face('shock'); c.armL.rotation.x = c.armR.rotation.x = -2.8 + Math.sin(t * 14) * .3; c.armL.rotation.z = -.4; c.armR.rotation.z = .4; c.root.position.y = Math.abs(Math.sin(t * 8)) * .2; } if (t > 11.8) toBox(c, 0, -15.2, .9, 11.8, 12.4); return; }
    if (t < RUN0) { show(c); c.root.position.set(PX + px, 0, pz); c.root.rotation.y = Math.atan2(Math.cos(t * .9 + i), -Math.sin(t * .7 + i * 2)) ; c.walk(t, 11, .8); c.face(t > 8 ? 'shock' : 'angry'); if (t > 8) { faceTo(c, PX + TC.x, TC.z); c.walk(0); } }
    else toBox(c, i + 1, x0 + Math.sin(RUN0 * .9 + i) * 2.5, z0 + Math.cos(RUN0 * .7 + i * 2) * 1.5, RUN0 + i * .12, RUN0 + 1.8 + i * .12); });
  // kaleci
  if (t < 14.8) { at(usta, 19.2, 0, -Math.PI / 2); usta.face(t > 8 ? 'shock' : 'relaxed'); usta.armL.rotation.z = -.5; usta.armR.rotation.z = .5; } else toBox(usta, 7, 19.2, 0, 14.8, 16.6);
  // hakem
  if (t < 16.9) { at(hoca, 1 + Math.sin(t * .5) * 2, -5, .3); hoca.face(t > 8 ? 'shock' : 'relaxed'); if (t < 11.8) hoca.walk(t, 6, .4); } else toBox(hoca, 8, 1 + Math.sin(16.9 * .5) * 2, -5, 16.9, 18.2);
  // seyirciler
  fans.forEach((m, i) => { const side = i % 2 ? 1 : -1, x0 = -18 + (i / 24) * 26, z0 = side * 14.2, t0 = 18.4 + (i % 8) * .06, t1 = t0 + 1.6; if (t < t0) { m.visible = false; return; } m.visible = true; const s = SLOT(9 + i), k = clamp((t - t0) / (t1 - t0)); m.position.set(PX + lerp(x0, s.x, k), Math.sin(seg(t, t0, t0 + .35) * Math.PI) * 1.0, lerp(z0, s.z, k)); m.rotation.y = k < 1 ? Math.atan2(s.x - x0, s.z - z0) : Math.atan2(PX + TC.x - m.position.x, TC.z - m.position.z); });
  // top
  let bp = V3(PX + Math.sin(t * .9) * 2.5 + 1, .22, Math.cos(t * .7) * 1.5); if (t > RUN0) bp.set(PX + Math.sin(RUN0 * .9) * 2.5 + 1, .22, Math.cos(RUN0 * .7) * 1.5);
  const bRest = bp.clone();
  // Abdullah
  if (t < 22.8) { show(A); A.root.position.set(PX + BEN.x, .03, BEN.z); A.root.rotation.y = Math.PI; A.sit(); A.face(t < 6.6 ? 'relaxed' : t < 11.8 ? 'shock' : 'sneaky'); if (t < 6.6) { A.armR.rotation.x = -2.2; A.armR.rotation.z = .5; A.head.rotation.z = .2; } }
  else if (t < 25.7) { const k = seg(t, 23.0, 25.0); show(A); A.root.position.set(PX + lerp(BEN.x, bRest.x - PX - .5, k), 0, lerp(BEN.z - .6, bRest.z, k)); A.root.rotation.y = Math.atan2(bRest.x - PX - .5 - BEN.x, bRest.z - BEN.z + .6); if (k > 0 && k < 1) A.walk(t, 5, .4); A.face('sneaky'); if (k >= 1) A.root.rotation.y = Math.PI / 2; }
  else if (t < 31.6) { show(A); A.root.position.set(bRest.x - .5, 0, bRest.z); A.root.rotation.y = t < 27.3 ? Math.PI / 2 : -Math.PI / 2; A.face(t < 27.3 ? 'happy' : t < FART ? 'sneaky' : 'relaxed');
    A.root.updateMatrixWorld(true); puffs(t, A.root.localToWorld(V3(0, .8, -.3)), V3(1, .2, 0), FART, 2.4, 24, 0, 2.2); const e = t - FART; if (e > 0 && e < 1.6) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.set(bRest.x + ee * 6, 1.0, bRest.z); r.scale.setScalar(.4 + ee * 5); r.material.opacity = .8 * (1 - ee); }); if (e < .5) shk = .04; } }
  else if (t < 39.4) { show(A); A.root.position.set(bRest.x - .5, 0, bRest.z); A.root.rotation.y = .4; cheer(A, t); if (t > 33.2) { cup.visible = true; A.root.updateMatrixWorld(true); cup.position.copy(A.root.localToWorld(V3(0, 2.45 + A.root.position.y, .1))).setY(2.45 + A.root.position.y); } if (t > 35.2) { A.root.position.y = 0; A.face('relaxed'); A.armL.rotation.x = A.armR.rotation.x = -2.9; A.root.rotation.y = -Math.PI / 2 + .3; } }
  else { const s = SLOT(33); const k = seg(t, 39.5, 41.2); show(A); A.root.position.set(lerp(bRest.x - .5, PX + s.x, k), 0, lerp(bRest.z, s.z, k)); A.root.rotation.y = k < 1 ? -Math.PI / 2 : Math.atan2(PX + TC.x - A.root.position.x, TC.z - A.root.position.z); if (k < 1) A.walk(t, 15, 1.0); else { A.head.rotation.x = .45; A.face('shock'); } }
  if (t > FART) { const k = clamp((t - FART - .05) / (GOALT - FART - .05)); if (k > 0) bp.set(lerp(bRest.x, PX + 20.5, k), lerp(.4, 1.3, k) + Math.sin(k * Math.PI) * 3.5, lerp(bRest.z, 0, k)); else bp.copy(bRest); if (t > GOALT) bp.set(PX + 20.6, .22 + Math.max(0, 1.1 - (t - GOALT) * 2.5), 0); }
  ball.position.copy(bp); ball.rotation.set(t * 6, t * 4, 0);
  // kameralar
  if (t < 2.4) { cam.set(PX - 2, 9, 18); look.set(PX, 0, 0); fov = 55; }
  else if (t < 4.0) { cam.set(PX + 2, 12.5, -16); look.set(PX, 9.5, -21.6); fov = 40; }
  else if (t < 6.6) { const h = A.headPos(); cam.set(h.x + .8, h.y, h.z - 2.6); look.set(h.x, h.y - .3, h.z); fov = 52; }
  else if (t < 9.15) { cam.set(PX - 12.6, 2.4, 3.8); look.set(PX - 15.6, 1.3, .5); fov = 55; }
  else if (t < 11.8) { cam.set(PX + TC.x + .4, 1.1, TC.z + .9); look.set(PX + TC.x, .05, TC.z); fov = 50; }
  else if (t < 14.8) { cam.set(PX + 4, 16, 15); look.set(PX - 9, 0, 0); fov = 55; }
  else if (t < 16.9) { cam.set(PX + 15, 3.5, 6); look.set(PX + 8, 1, 0); fov = 60; }
  else if (t < 18.3) { cam.set(PX - 4, 2.2, -9); look.set(hoca.root.position.x, 1.2, hoca.root.position.z); fov = 55; }
  else if (t < 20.1) { cam.set(PX - 6, 6, -2); look.set(PX - 8, 2, -12); fov = 62; }
  else if (t < 22.8) { cam.set(PX + TC.x + .2, 11, TC.z + 6); look.set(PX + TC.x, 0, TC.z); fov = 52; }
  else if (t < 25.7) { cam.set(PX + 9, 4, 3); look.set(A.root.position.x, 1, A.root.position.z); fov = 50; }
  else if (t < 27.3) { cam.set(bRest.x - 3, 2.6, bRest.z + 2.6); look.set(PX + 20, 1.2, 0); fov = 40; }
  else if (t < GOALT) { cam.set(bRest.x + 2, 2.5, bRest.z + 8); look.set(t > FART ? bp.x : bRest.x + 1, 1.2, 0); fov = 58; }
  else if (t < 32.0) { cam.set(PX + 16, 2.2, 5); look.set(PX + 20.5, 1, 0); fov = 50; }
  else if (t < 35.2) { const h = A.headPos(); cam.set(h.x + 2.4, h.y - .3, h.z + 3); look.set(h.x, h.y, h.z); fov = 55; }
  else if (t < 36.8) { cam.set(bRest.x + 1.5, 2.2, 4); look.set(PX + TC.x, .8, TC.z); fov = 45; }
  else if (t < 39.4) { cam.set(PX + TC.x + .2, 11, TC.z + 6); look.set(PX + TC.x, 0, TC.z); fov = 52; }
  else if (t < 41.4) { cam.set(A.root.position.x + 3, 2.5, A.root.position.z + 6); look.set(A.root.position.x - 2, 1, A.root.position.z); fov = 58; }
  else { const a = (t - 41.4) * .2; cam.set(PX + TC.x + Math.sin(a) * 9, 6, TC.z + Math.cos(a) * 9); look.set(PX + TC.x, .5, TC.z); fov = 55; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > 41.3) filt += ` brightness(${1 - .6 * seg(t, 41.3, 41.7)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > 41.3 ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /JENNY|YETİŞİN/.test(cap) ? '#ff8ac8' : /GOL/.test(cap) ? '#ffd84a' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 2.2) { setHTML(el.title, 'BEYLER YETİŞİN 🚨<br>CEZA SAHASINDA JENNY MOD VAR'); setHTML(el.small, ''); el.title.style.fontSize = '4.3cqw'; el.title.style.top = '24%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 1.9, 2.2)); el.small.style.opacity = 0; }
  else if (t < 41.3) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'CEZA SAHASINA KOŞAN<br>ARKADAŞINA GÖNDER 🏃💗'); setHTML(el.small, 'skor: 1-0 · kutlayan: 0 · ceza sahasında: herkes'); el.title.style.fontSize = '6.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.6cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, 41.4, 41.8); el.small.style.opacity = seg(t, 41.9, 42.3); }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > 7.95 && t < 8.1) { fl = Math.max(fl, .5); fcol = '#ff4fa8'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
