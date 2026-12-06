src=open('/home/user/video-s-k-t-r-c-/abdullah-futbolda.html').read()
a=src.index("// --- ABDULLAH FUTBOLDA ---"); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 49 :" in src
src=src.replace("const DUR = CARD === null ? 49 :","const DUR = CARD === null ? 50.5 :").replace("<title>Abdullah Futbolda</title>","<title>Abdullah Fen Öğretmeni</title>")
open('/home/user/video-s-k-t-r-c-/abdullah-fen-ogretmeni.html','w').write(src)
