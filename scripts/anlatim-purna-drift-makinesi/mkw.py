import json
T="Abdullah ile Jonny Bro boş bir otoparka gitti. Jonny Bro'nun babasının arabasıyla purna atacaklardı. Jonny Bro dedi ki: \"Bro, gazı köklüyorum!\" Araba dönmeye başladı, lastiklerden dumanlar çıktı. Ama araba çok hızlı dönünce Abdullah'ın başı döndü... ve osurdu! Osuruk lastik dumanlarıyla karıştı ve kocaman yeşil bir kasırga oluştu! Kasırga arabayı havaya kaldırdı, araba havada da purna atmaya devam etti! Sonra bir polis geldi ve dedi ki: \"Burada ne oluyor?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, drift makinesisin.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
