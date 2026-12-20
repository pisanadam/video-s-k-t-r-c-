import json
T="Abdullah Roblox'ta Osurma Tycoon oyununu açtı. Oyunda her osuruk para kazandırıyordu. Abdullah fabrikasını büyüttü, osuruk makineleri dizildi, paralar yağmaya başladı. Sonunda en pahalı düğme açıldı: Big Fart! Abdullah düğmeye bastı ve gerçek hayatta da osurdu! Ekrandaki sayaç patladı, bütün sunucu uçtu, Abdullah bir trilyon para kazandı. Kardeşi odaya girdi ve dedi ki: \"Abdullah, sen insan değilsin, osuruk milyarderisin!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
