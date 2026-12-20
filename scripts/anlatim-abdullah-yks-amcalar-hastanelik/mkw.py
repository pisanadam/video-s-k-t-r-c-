import json
T="Abdullah YKS sınavına girdi. Salona girince bir baktı, yanındaki herkes elli altmış yaşında amcaydı. Amcalar otuz yıldır bu sınava hazırlanıyordu. Biri hesap makinesiyle gelmişti, biri gözlüğünü arıyordu ama gözlük kafasının üstündeydi. Sınav başladı, salon sessizdi. Sonra Abdullah tutamadı ve osurdu! Amcaların bıyıkları dimdik oldu, takma dişleri uçtu. Hepsi birer birer bayıldı. Ambulanslar geldi, bütün amcaları hastaneye götürdü. Hastanede doktor dedi ki: \"Abdullah, sen insan değilsin, YKS felaketisin!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
