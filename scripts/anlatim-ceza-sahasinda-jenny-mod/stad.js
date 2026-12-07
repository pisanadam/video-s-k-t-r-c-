const PX = 3000;
const pitch = new THREE.Group(); pitch.position.x = PX; scene.add(pitch); hid(pitch);
const fieldTex = pixTex(1024, 614, g => { const s = 25.6; for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#3f9b3a' : '#4aab42'; g.fillRect(i * 102.4, 0, 102.4, 614); }
  g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.strokeRect(6, 6, 1012, 602); g.beginPath(); g.moveTo(512, 6); g.lineTo(512, 608); g.stroke(); g.beginPath(); g.arc(512, 307, 4.5 * s, 0, 6.3); g.stroke();
  for (const sd of [0, 1]) { const x0 = sd ? 1018 - 6 * s : 6; g.strokeRect(x0, 307 - 7 * s, 6 * s, 14 * s); const x1 = sd ? 1018 - 2.2 * s : 6; g.strokeRect(x1, 307 - 3 * s, 2.2 * s, 6 * s); g.fillStyle = '#fff'; g.beginPath(); g.arc(sd ? 1018 - 4.5 * s : 6 + 4.5 * s, 307, 4, 0, 6.3); g.fill(); }
  g.fillStyle = '#fff'; g.beginPath(); g.arc(512, 307, 5, 0, 6.3); g.fill(); }, true);
block(pitch, L(fieldTex), 40, .02, 24, 0, 0, 0); block(pitch, C('#357f31'), 90, .01, 70, 0, -.01, 0);
const netTex = pixTex(64, 64, g => { g.clearRect(0, 0, 64, 64); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; for (let i = 0; i <= 64; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 64); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(64, i); g.stroke(); } }, true);
const netM = () => new THREE.MeshBasicMaterial({ map: rep(netTex.clone(), 6, 3), transparent: true, side: THREE.DoubleSide, depthWrite: false });
const goals = [-1, 1].map(sd => { const g = new THREE.Group(); g.position.set(sd * 20, 0, 0); pitch.add(g); const W = C('#ffffff');
  block(g, W, .12, 2.2, .12, 0, 1.1, -1.85); block(g, W, .12, 2.2, .12, 0, 1.1, 1.85); block(g, W, .12, .12, 3.82, 0, 2.2, 0);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.2), netM()); back.rotation.y = Math.PI / 2; back.position.set(sd * 1.0, 1.1, 0); g.add(back);
  for (const z of [-1.85, 1.85]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.2), netM()); s.position.set(sd * .5, 1.1, z); g.add(s); }
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 3.7), netM()); top.rotation.x = Math.PI / 2; top.position.set(sd * .5, 2.2, 0); g.add(top); g.userData.back = back; return g; });
const crowdTex = pixTex(256, 96, g => { g.fillStyle = '#2a2f3a'; g.fillRect(0, 0, 256, 96); const cols = ['#ffd84a', '#ffd84a', '#d32f2f', '#ffffff', '#3f7fd8', '#ffd84a', '#2e7d32']; for (let r = 0; r < 8; r++) for (let i = 0; i < 32; i++) { const x = i * 8 + (r % 2) * 4, y = r * 12; g.fillStyle = cols[Math.floor(hash(r * 40 + i) * cols.length)]; g.fillRect(x + 1, y + 6, 6, 6); g.fillStyle = ['#e0b08c', '#c98e6a', '#8d5a3b'][Math.floor(hash(r * 7 + i * 3) * 3)]; g.fillRect(x + 2, y + 2, 4, 4); } });
const stands = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.PlaneGeometry(56, 10), L(rep(crowdTex, 7, 1))); m.rotation.order = 'YXZ'; m.rotation.y = sd < 0 ? 0 : Math.PI; m.rotation.x = -.6; m.position.set(0, 4.1, sd * 17.5); pitch.add(m); return m; });
[-1, 1].forEach(sd => block(pitch, C('#5a5f6a'), 56, .6, .4, 0, .3, sd * 13.8));
// skorbord
const sbC = document.createElement('canvas'); sbC.width = 512; sbC.height = 192; const sbG = sbC.getContext('2d'); const sbT = new THREE.CanvasTexture(sbC); sbT.colorSpace = THREE.SRGBColorSpace; let sbKey = '';
const sbM = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), new THREE.MeshBasicMaterial({ map: sbT })); sbM.position.set(0, 10.4, -21.6); pitch.add(sbM); block(pitch, C('#222'), 8.4, 3.4, .3, 0, 10.4, -21.8); block(pitch, C('#444'), .4, 9, .4, -3, 4.5, -21.8); block(pitch, C('#444'), .4, 9, .4, 3, 4.5, -21.8);
function drawSB(label, h, a, time, red) { const k = [label, h, a, time, red].join('|'); if (k === sbKey) return; sbKey = k; const g = sbG; g.fillStyle = '#0b0f18'; g.fillRect(0, 0, 512, 192); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#ffd84a'; g.font = '900 30px Impact,"DejaVu Sans",sans-serif'; g.fillText(label, 256, 30); g.fillStyle = '#fff'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.fillText('ABD FC', 110, 100); g.fillText('RAKİP SK', 402, 100);
  g.font = '900 72px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#ffd84a'; g.fillText(h + '-' + a, 256, 102); g.fillStyle = red ? '#ff3b3b' : '#9fb3d9'; g.font = '900 30px "DejaVu Sans",sans-serif'; g.fillText(time, 256, 165); sbT.needsUpdate = true; }
// top
const ballTex = pixTex(64, 32, g => { g.fillStyle = '#fafafa'; g.fillRect(0, 0, 64, 32); g.fillStyle = '#111'; for (let i = 0; i < 6; i++) g.fillRect(i * 11 + (i % 2) * 3, (i % 2) * 14 + 4, 7, 7); });
const ball = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 12), L(ballTex)); scene.add(ball); hid(ball);
// kupa
const cup = new THREE.Group(); scene.add(cup); hid(cup); const GOLD = new THREE.MeshLambertMaterial({ color: '#ffcf33', emissive: '#5a4000' });
block(cup, C('#3a2a1a'), .3, .12, .3, 0, 0, 0); block(cup, GOLD, .08, .25, .08, 0, .18, 0); const cupBowl = new THREE.Mesh(new THREE.CylinderGeometry(.24, .1, .35, 12), GOLD); cupBowl.position.y = .47; cup.add(cupBowl);
for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.09, .025, 6, 12), GOLD); h.position.set(s * .27, .5, 0); cup.add(h); }
// kaka
const poo = new THREE.Group(); scene.add(poo); hid(poo); const BR = C('#6b3f1f'); [[.5, .14, 0], [.38, .13, .13], [.26, .12, .25], [.12, .1, .35]].forEach(([w, h, y]) => block(poo, BR, w, h, w, 0, y + h / 2, 0));
const censor = new THREE.Sprite(new THREE.SpriteMaterial({ map: pixTex(128, 48, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 128, 48); g.fillStyle = '#fff'; g.font = '900 26px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SANSÜR', 64, 25); }, true), depthTest: false })); censor.renderOrder = 5; scene.add(censor); hid(censor);
const sweat = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: '#7fd0ff' })); scene.add(m); sweat.push(hid(m)); }
// formalar
const numTex = (n, bg, fg) => pixTex(64, 64, g => { g.fillStyle = bg; g.fillRect(0, 0, 64, 64); g.fillStyle = fg; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 32, 36); }, true);
function jersey(c, col, num, fg, shorts) { const P = [], pl = C(col), bk = new THREE.MeshLambertMaterial({ map: numTex(num, col, fg) }); const tg = new THREE.Group(); c.body.add(tg); P.push(hid(tg));
  const m = new THREE.Mesh(BOX, [pl, pl, pl, pl, pl, bk]); m.scale.set(.54, .66, .29); m.position.set(0, 1.16, 0); tg.add(m);
  [c.armL, c.armR].forEach(a => { const g = new THREE.Group(); a.add(g); P.push(hid(g)); block(g, pl, .28, .3, .28, 0, -.06, 0); });
  [c.legL, c.legR].forEach(l => { const g = new THREE.Group(); l.add(g); P.push(hid(g)); block(g, C(shorts), .28, .28, .28, 0, -.14, 0); }); return P; }
const KIT = new Map();
KIT.set(sen, jersey(sen, '#ffd84a', '10', '#1b5e20', '#1b5e20')); KIT.set(osman, jersey(osman, '#ffd84a', '7', '#1b5e20', '#1b5e20')); KIT.set(yusuf, jersey(yusuf, '#ffd84a', '9', '#1b5e20', '#1b5e20'));
extras.forEach((c, i) => KIT.set(c, jersey(c, '#d32f2f', String(3 + i * 2), '#ffffff', '#ffffff'))); KIT.set(usta, jersey(usta, '#7b3fe4', '1', '#ffffff', '#222222')); KIT.set(hoca, jersey(hoca, '#111111', 'H', '#ffd84a', '#111111'));
const show = c => { c.root.visible = true; (KIT.get(c) || []).forEach(p => p.visible = true); };
const at = (c, x, z, ry) => { show(c); c.root.position.set(PX + x, 0, z); if (ry !== undefined) c.root.rotation.y = ry; };
function run(c, t, x0, z0, x1, z1, t0, t1, sp = 13) { const k = clamp((t - t0) / (t1 - t0)); show(c); c.root.position.set(PX + lerp(x0, x1, k), 0, lerp(z0, z1, k)); c.root.rotation.y = Math.atan2(x1 - x0, z1 - z0); if (k > 0 && k < 1) c.walk(t, sp, .9); }
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y = Math.abs(Math.sin(t * 9 + i)) * .35; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
const fall = (c, x, z, ry, k, h = .25) => { show(c); poseQ(c, V3(PX + x, lerp(.9, h, k), z), -k * 1.5, ry, 0, .9); };
