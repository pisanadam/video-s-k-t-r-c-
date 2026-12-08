import json
T="Abdullah ile Jonny Bro uzaya gitmek için bir roket yaptı. Jonny Bro dedi ki: \"Bro, geri sayım başlasın! Üç, iki, bir!\" Ama roketin yakıtı bitmişti ve roket kalkmadı. Abdullah çok heyecanlandı... ve osurdu! Osuruk o kadar güçlüydü ki roket uzaya fırladı! Uzayda yıldızların arasından uçtular ve Ay'ın üstüne indiler. Ay'a bir bayrak diktiler. Sonra yeşil bir uzaylı geldi ve dedi ki: \"Bu koku nereden geliyor?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, roket yakıtısın.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
