import json
T="Abdullah ile Jonny Bro sınıfta sınava giriyordu. Sınıf çok sessizdi. Birden Abdullah'ın basur alarmı ötmeye başladı! Bütün sınıf dönüp onlara baktı. Jonny Bro dedi ki: \"Bro, kapat şunu!\" Ama alarm durmadı, üstüne bir alarm daha öttü! Abdullah çok utandı... ve osurdu! Osuruk bütün alarmları susturdu ama öğretmen bayıldı. Sonra okul müdürü geldi ve dedi ki: \"Bu ses nereden geliyor?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, alarm saatisin.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
