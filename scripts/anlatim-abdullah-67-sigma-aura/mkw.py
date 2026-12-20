import json
T="Abdullah sabah uyandı ve ilk sözü şu oldu: Six seven! Okulda hoca sordu: \"İki artı iki kaç?\" Abdullah dedi ki: \"Altmış yedi.\" Ve tahtadaki bütün cevaplar altmış yedi oldu. Kantinde tost altmış yedi lira oldu, Abdullah yine six seven dedi. Aurası o kadar yükseldi ki tavanı deldi. Sonra o kadar sigma oldu ki osurdu! Hoca dedi ki: \"Abdullah, sen insan değilsin, altmış yedi aura canavarısın!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
