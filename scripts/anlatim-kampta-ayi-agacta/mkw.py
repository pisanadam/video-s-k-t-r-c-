import json
T="Abdullah ile Jonny Bro ormanda kampa gitti. Çadırı kurdular ve kamp ateşi yaktılar. Jonny Bro dedi ki: \"Bro, şimdi marshmallow pişirelim!\" Gece olunca çalıların arasından kocaman bir ayı çıktı! Ayı çok acıkmıştı ve marshmallowlara doğru yürüdü. Abdullah çok korktu... ve osurdu! Osuruk kamp ateşine değince kocaman yeşil bir alev patladı! Ayı o kadar korktu ki ağaca tırmandı ve bir daha inmedi. Sabah olunca bir orman bekçisi geldi ve dedi ki: \"Bu ağaçta neden ayı var?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, kamp ateşisin.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
