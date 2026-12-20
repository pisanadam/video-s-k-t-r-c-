import json
T="Matematik sınavı vardı. Sınıf çok sessizdi. Abdullah'ın karnı guruldadı. Tutamadı ve osurdu! Önce ön sıradaki çocuk bayıldı. Sonra arka sıra bayıldı. Sonra bütün sınıf domino gibi bayıldı. Hoca pencereyi açmaya koştu, ama o da bayıldı. Kapıdan bakan müdür bile bayıldı. Sınıfta ayakta kalan tek kişi Abdullah'tı. Hoca uyanınca dedi ki: \"Abdullah, sen insan değilsin, bayıltma makinesisin!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
