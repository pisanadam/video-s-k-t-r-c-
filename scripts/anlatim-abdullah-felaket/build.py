src=open('/home/user/video-s-k-t-r-c-/abdullahin-normal-gunu.html').read()
a=src.index("// --- ABDULLAH'IN NORMAL BİR GÜNÜ (2 dakika) ---"); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 118 :" in src
src=src.replace("const DUR = CARD === null ? 118 :","const DUR = CARD === null ? 83 :")
src=src.replace("<title>Abdullahın Normal Günü</title>","<title>Abdullah Felaket</title>")
open('/home/user/video-s-k-t-r-c-/abdullah-felaket.html','w').write(src)
