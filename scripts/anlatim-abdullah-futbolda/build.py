src=open('/home/user/video-s-k-t-r-c-/abdullah-sinifi-kokuttu.html').read()
a=src.index("// --- ABDULLAH SINIFI KOKUTTU ---"); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 44 :" in src
src=src.replace("const DUR = CARD === null ? 44 :","const DUR = CARD === null ? 49 :").replace("<title>Abdullah Sınıfı Kokuttu</title>","<title>Abdullah Futbolda</title>")
open('/home/user/video-s-k-t-r-c-/abdullah-futbolda.html','w').write(src)
