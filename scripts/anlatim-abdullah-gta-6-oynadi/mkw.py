import json
T="Abdullah yıllarca bekledi. Sonunda GTA 6 çıktı! Abdullah gece yarısı oyunu açtı. Arabaya bindi, şehirde son hızla gaza bastı. Polisler peşine düştü, kaçmaya başladı. Tam en heyecanlı yerde Abdullah osurdu! Osuruk o kadar güçlüydü ki televizyonun içine girdi. Oyundaki polisler bayıldı, arabalar uçtu, şehir yemyeşil oldu. Ekranda yazı çıktı: Tebrikler, oyunu bitirdiniz! Annesi odaya girdi ve dedi ki: \"Abdullah, sen insan değilsin, osuruklu hile kodusun!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
