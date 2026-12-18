import json
T="Bu Efe. Kendini PvP efsanesi sanıyor. Maçtan önce gözlüğünü taktı, kılıcını salladı, saniyede yirmi tık yaptı. Herkese dedi ki: \"Ben tier testinde HT5 aldım, artık ben dünyanın en iyi oyuncusuyum, beni kimse yenemez!\" Maç başladı. Efe havaya zıpladı, üç takla attı, efsane kombosunu yapacaktı ki tek vuruşta öldü. Rakibi oyunu daha yeni indirmişti. Efe'nin aurası sıfırlandı. Larp yapmayın arkadaşlar."
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
