import json
T="Bu HakanPvP. Kendini PvP efsanesi sanıyor. Maçtan önce gözlüğünü taktı, kılıcını salladı, saniyede yirmi tık yaptı. Herkese dedi ki: \"Arkadaşlar, ben tier testinde HT5 aldım. Artık ben dünyanın en iyi oyuncusuyum. Beni kimse yenemez. Benim kombolarım bilimsel olarak kanıtlanmış. Ben bu oyunu klavyesiz bile oynarım. Annem bile benden korkuyor. Bugün karşıma kim çıkarsa lobiye geri dönecek!\" Maç başladı. HakanPvP havaya zıpladı, üç takla attı, efsane kombosunu yapacaktı ki tek vuruşta öldü. Rakibi oyunu daha yeni indirmişti. HakanPvP'nin aurası sıfırlandı. Larp yapmayın arkadaşlar."
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
