import json
T="Spor salonunda büyük huss yarışması vardı. Herkes haftalarca huss çalışmıştı. Birinci yarışmacı hussledi, ikinci yarışmacı daha güçlü hussledi. Jüri bile etkilendi. Sonra sahneye Abdullah çıktı. Hiç huss yapmadı, sadece osurdu! Bütün salon titredi, jüri on puan verdi. Herkesin hussu boşa gitti. Jüri dedi ki: \"Abdullah, sen insan değilsin, huss katilisin!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
