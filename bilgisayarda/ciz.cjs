// ciz.cjs [ad ...] : 3:4 dikey videolari kendi bilgisayarinda cizer. Ad verilmezse hepsi. Bitenleri atlar.
// Ortam: PARALEL=3 (ayni anda kac video), KARE=60 (deneme: sadece ilk 60 kare), YAZILIM=1 (ekran kartsiz)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const { spawn } = require('child_process'); const { pathToFileURL } = require('url');
const B = __dirname, K = path.join(B, '..'), C = path.join(B, 'cikti'), T = path.join(path.dirname(require.resolve('three')), '..'); fs.mkdirSync(C, { recursive: true });
const hepsi = fs.readdirSync(path.join(B, 'ses')).filter(f => f.endsWith('.m4a')).map(f => f.slice(0, -4));
const ist = process.argv.slice(2).map(a => a.replace(/(-3x4)?(\.html)?$/, '')); for (const a of ist) if (!hepsi.includes(a)) { console.log('Boyle bir video yok:', a, '\nOlanlar:\n ' + hepsi.join('\n ')); process.exit(1); }
const is = (ist.length ? ist : hepsi).slice(), LIM = +(process.env.KARE || 0), toplam = is.length, bas = Date.now(); let bitti = 0, hata = 0;
const args = process.env.YAZILIM ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : [...(process.platform === 'win32' ? ['--use-angle=d3d11'] : []), '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--enable-unsafe-swiftshader'];
async function video(b, ad) {
  const son = path.join(C, ad + '-3x4.mp4'), gec = path.join(C, ad + '.yarim.mp4'); if (fs.existsSync(son) && !LIM) { console.log('zaten var:', ad); return; }
  const film = ad === 'abdullah-futbol', FPS = film ? 24 : 30, p = await b.newPage({ viewport: film ? { width: 640, height: 360 } : { width: 1080, height: 1440 } }); p.setDefaultTimeout(0); p.on('pageerror', e => console.log('sayfa hatasi', ad, e.message));
  try {
    await p.route(/cdn\.jsdelivr\.net/, r => r.fulfill({ path: path.join(T, r.request().url().split('three@0.160.0/')[1]), contentType: 'text/javascript' }));
    await p.goto(pathToFileURL(path.join(K, ad + '-3x4.html')).href + '?render=1&w=1620'); await p.waitForFunction(() => window.READY === true);
    const tam = Math.round(await p.evaluate(() => window.DUR) * FPS) - (film ? 5 : 0), N = LIM ? Math.min(LIM, tam) : tam, t0 = Date.now();
    const vf = film ? ['-vf', 'scale=out_color_matrix=bt709:out_range=tv,ass=futbol.ass,format=yuv420p', '-crf', '18', '-maxrate', '14M', '-bufsize', '20M', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'] : ['-pix_fmt', 'yuv420p', '-crf', '21'];
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-i', path.join('ses', ad + '.m4a'), '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', ...vf, '-c:a', 'copy', '-shortest', '-movflags', '+faststart', gec], { cwd: B, stdio: ['pipe', 'inherit', 'inherit'] });
    const kapan = new Promise((ok, no) => { ff.on('error', e => no(new Error('ffmpeg calismadi: ' + e.message))); ff.on('close', c => c ? no(new Error('ffmpeg hata kodu ' + c)) : ok()); }); kapan.catch(() => {}); ff.stdin.on('error', () => {});
    for (let i = 0; i < N; i++) {
      let g; if (film) g = Buffer.from((await p.evaluate(t => { window.setT(t); return window.grab(.96); }, i / FPS + .0005)).split(',')[1], 'base64'); else { await p.evaluate(t => window.renderAt(t), i / FPS); g = await p.screenshot({ type: 'jpeg', quality: 95 }); }
      if (ff.exitCode !== null) break; if (!ff.stdin.write(g)) await Promise.race([new Promise(r => ff.stdin.once('drain', r)), kapan]);
      if (i && i % 150 === 0) console.log(`  ${ad}: %${Math.round(100 * i / N)} (saniyede ${(i / (Date.now() - t0) * 1000).toFixed(1)} kare)`);
    }
    ff.stdin.end(); await kapan; fs.renameSync(gec, son); console.log(`TAMAM ${++bitti}/${toplam}  ${ad}  (${Math.round((Date.now() - bas) / 60000)} dk)`);
  } finally { await p.close(); }
}
(async () => {
  const ac = () => chromium.launch({ args, ...(process.env.YAZILIM ? {} : { channel: 'chromium' }) }); const n = Math.min(+(process.env.PARALEL || 3), is.length);
  const b0 = await ac(), p0 = await b0.newPage(); const kart = await p0.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), e = g && g.getExtension('WEBGL_debug_renderer_info'); return g ? g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER) : 'yok'; }); await b0.close();
  console.log('Ekran karti:', kart); if (/swiftshader|basic render/i.test(kart)) console.log('DIKKAT: ekran karti kullanilmiyor, yavas olur.'); console.log(`${toplam} video, ayni anda ${n}. Cikti: ${C}`);
  await Promise.all(Array.from({ length: n }, async () => { const b = await ac(); while (is.length) { const ad = is.shift(); try { await video(b, ad); } catch (e) { hata++; console.log('HATA', ad, e.message.split('\n')[0]); } } await b.close(); }));
  console.log(hata ? `${hata} video olmadi, tekrar calistir: bitenler atlanir.` : 'HEPSI BITTI'); process.exit(hata ? 1 : 0);
})().catch(e => { console.log('HATA', e.message); process.exit(1); });
