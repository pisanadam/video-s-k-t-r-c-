import json
T="Abdullah ve Jonny Bro matematik dersindeydi. Hoca tahtaya kocaman bir soru yazdı. Sınıf o kadar sessizdi ki, bir sinek uçsa duyulurdu. Jonny Bro fısıldadı: \"Bro, cevabı biliyor musun?\" Abdullah dedi ki: \"Bilmiyorum, ama karnım guruldıyor.\" Abdullah sessizce, çok sessizce... osurdu. Bütün sınıf dondu kaldı. Hoca yavaşça döndü ve dedi ki: \"Kim osurdu?\" Abdullah hemen Jonny Bro'yu gösterdi! Jonny Bro dedi ki: \"Bro, ben değilim!\" Sonra koku hocaya ulaştı. Hoca bayıldı, tebeşir havaya uçtu! Tam o sırada zil çaldı ve bütün sınıf koşarak kaçtı. Jonny Bro dedi ki: \"Bro, sen insan değilsin, yangın alarmısın.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
