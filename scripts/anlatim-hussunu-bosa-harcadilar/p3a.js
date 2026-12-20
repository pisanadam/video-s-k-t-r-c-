CAPS_PLACEHOLDER
const C1 = 5.6, C2 = 8.22, JURY = 11.54, AB = 13.36, NOH = 16.08, FART = 17.92, SHAKE = 20.9, TEN = 22.82, WASTE = 24.44, SAY = 27.78, ASH = 29.88, ENDC = 31.2;
const FARTS = [FART]; const SB = [];
const STAMPS2 = [[1.4, 'HUSS YARIŞMASI 😤🏆', '#ffd84a'], [C1 + .8, 'HUSS 😤', '#ffffff'], [C2 + 1.4, 'SÜPER HUSS 😤😤', '#3bd1ff'], [JURY + .3, '7  ·  8  ·  6', '#ffffff'], [NOH + .1, 'HUSS: 0 ❌', '#ff5a5a'], [FART + .3, 'OSSSSS 💨', '#9ccf5a'], [SHAKE + .1, 'DEPREM 🌋', '#ff8a2a'], [TEN + .3, '10 · 10 · 10 🔥', '#ffd84a'], [WASTE + .3, 'HUSS: BOŞA GİTTİ 🗑️', '#9ab'], [ASH + 1.0, 'HUSS KATİLİ 😎', '#ffd84a']];
const stg = hid(new THREE.Group()); scene.add(stg); const cardM = {};
{ block(stg, C('#3a2a4a'), 3.2, .5, 3.4, 2.5, .25, 6); block(stg, C('#d0001a'), 3.3, .04, 3.5, 2.5, .52, 6); block(stg, C('#2a1a3a'), .2, 3.6, 4.4, 4.2, 1.8, 6);
  plane(stg, lbl('HUSS YARIŞMASI', 1024, 192, '#d0001a', '#ffffff', '900 96px "DejaVu Sans",sans-serif'), 4.0, .75, 4.08, 3.1, 6, -Math.PI / 2);
  for (let k = 0; k < 5; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffe14a' })); s.position.set(4.05, .8 + k * .5, 4.1); stg.add(s); const s2 = s.clone(); s2.position.z = 7.9; stg.add(s2); }
  block(stg, C('#f4f4f4'), .8, .8, 3.2, -2.5, .4, 6); block(stg, C('#2a5ad0'), .82, .2, 3.22, -2.5, .7, 6);
  ['6', '7', '8', '10'].forEach(n => cardM[n] = new THREE.MeshBasicMaterial({ map: pixTex(128, 128, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); g.fillStyle = n === '10' ? '#d0001a' : '#111'; g.font = '900 84px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 68); }, true), side: THREE.DoubleSide })); }
const cards = []; for (let i = 0; i < 3; i++) { const m = hid(new THREE.Mesh(new THREE.PlaneGeometry(.55, .55), cardM['6'])); scene.add(m); cards.push(m); }
