import json
T="Abdullah ile Jonny Bro havuza gitti. Havuzda kocaman bir atlama kulesi vardı. Jonny Bro dedi ki: \"Bro, en tepeden atla!\" Abdullah merdivenlerden yukarı çıktı, ama aşağı bakınca çok korktu. Titremeye başladı ve tam o sırada osurdu! Osuruk onu kuleden fırlattı, Abdullah havada üç takla attı! Sonra havuza bomba gibi daldı! Havuzdaki bütün su dışarı fışkırdı ve cankurtaran uçup gitti! Havuz bomboş kaldı! Cankurtaran dedi ki: \"Suyu kim boşalttı?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, tsunamisin.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
