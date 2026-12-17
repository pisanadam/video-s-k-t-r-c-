import json
T="Abdullah berbere gitti. Berber tam saçını kesiyordu ki Abdullah osurdu! Koltuk dönmeye başladı, berber yanlışlıkla saçının ortasını kazıdı. Ayna çatladı, bütün köpükler havaya uçtu. Berber dedi ki: \"Abdullah, sen insan değilsin, osuruklu helikoptersin!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
