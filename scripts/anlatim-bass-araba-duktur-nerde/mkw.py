import json
T="Jonny Bro'nun babası eski bir arabayı modifiye etti ve bagaja kocaman bir bas sistemi taktı. Abdullah ile Jonny Bro arabaya bindi ve müziği sonuna kadar açtı. Bas o kadar güçlüydü ki, camlar titredi ve araba zıplamaya başladı! Arkadan bir tır geldi ve kornaya bastı. Ama Abdullah'ın basları kornayı bile bastırdı! Sonra okulun önünden geçtiler. Tam o sırada zil çaldı ve bütün öğrenciler dans etmeye başladı! Müdür dışarı çıktı ve bağırdı: \"Kapatın şu müziği!\" Abdullah müziği kapattı... ama o sırada osurdu. Osuruk bas sisteminden çıktı ve bütün mahalle duydu! Müdür bayıldı. Jonny Bro dedi ki: \"Bro, sen insan değilsin, hoparlörsün.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
