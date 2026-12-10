import json
T="Abdullah ile Jonny Bro sınıfta sınava giriyordu. Sınıf çok sessizdi. Birden Abdullah'ın basur alarmı ötmeye başladı! Bütün sınıf dönüp onlara baktı. Jonny Bro dedi ki: \"Bro, kapat şunu!\" Ama alarm durmadı, üstüne bir alarm daha öttü! Çünkü Abdullah'ın basuru bir balon gibi şişiyordu! Jonny Bro dedi ki: \"Bro, bu patlayacak!\" Abdullah çok korktu... ve osurdu! Osuruk o kadar güçlüydü ki basur kocaman bir sesle patladı ve Abdullah tavana yapıştı! Jonny Bro hemen SOS cihazını çıkardı ve kırmızı tuşa bastı. Birkaç saniye sonra doktor ekipleri duvarı yıkıp geldi! Doktor bütün sıraları devirerek Abdullah'a koştu ve dedi ki: \"Hasta nerede?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, havai fişeksin.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
