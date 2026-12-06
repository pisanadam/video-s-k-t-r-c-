src=open('/home/user/video-s-k-t-r-c-/abdullah-fen-ogretmeni.html').read()
a=src.index("// --- ABDULLAH FEN ÖĞRETMENİ ---"); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 50.5 :" in src
src=src.replace("const DUR = CARD === null ? 50.5 :","const DUR = CARD === null ? 56 :").replace("<title>Abdullah Fen Öğretmeni</title>","<title>Abdullah Jenny Mod Dehşeti</title>")
open('/home/user/video-s-k-t-r-c-/abdullah-jenny-dehset.html','w').write(src)
