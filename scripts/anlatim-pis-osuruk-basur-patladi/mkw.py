import json
T="Abdullah iki tabak fasulye yedi ve çok pis osurdu! Osuruk o kadar güçlüydü ki Abdullah'ın basuru şişti, şişti ve patladı! Duvardaki takvim düştü, kedi bayıldı. Annesi koşarak geldi ve dedi ki: \"Abdullah, sen insan değilsin, basurlu bombasın!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
