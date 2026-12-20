import json
T="Sınıfta herkes huss yapıyordu. Hoca bile huss yaptı. Sıra Abdullah'a geldi. Abdullah da huss yapacaktı ama osurdu! Herkes sustu. Sonra osuruğun ritmi o kadar iyiydi ki bütün sınıf onunla dans etti. Hoca dedi ki: \"Abdullah, sen insan değilsin, osuruk fenomenisin!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
