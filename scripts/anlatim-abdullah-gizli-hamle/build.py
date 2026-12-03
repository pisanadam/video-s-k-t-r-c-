src=open('/home/user/video-s-k-t-r-c-/abdullah-felaket.html').read()
a=src.index("// --- ABDULLAH ÖYLE BİR OSSSSURDU Kİ: 5 FELAKET ---"); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 83 :" in src
src=src.replace("const DUR = CARD === null ? 83 :","const DUR = CARD === null ? 119 :").replace("<title>Abdullah Felaket</title>","<title>Abdullah Gizli Hamle</title>")
open('/home/user/video-s-k-t-r-c-/abdullah-gizli-hamle.html','w').write(src)
