import json
T="Son dakika haberi! Ünlü voleybolcu Abdullah, dün akşamki maçta smaç atmak için zıpladı ve havada osurdu! Osuruk o kadar güçlüydü ki Abdullah'ın basuru patladı ve Abdullah salonun tavanına yapıştı. Doktorlar açıkladı: Abdullah tam on bir ay sahalardan uzak kalacak! Taraftarlar hastanenin önünde \"Abdullah dayan!\" diye bağırdı. Abdullah on bir ay boyunca simit yastığın üstünde oturdu ve maçları televizyondan izledi. Ve bugün, tam on bir ay sonra, Abdullah sahalara geri döndü! İlk servisini attı, top fileyi delip geçti ve rakip takım bayıldı. Spiker dedi ki: \"Abdullah, sen insan değilsin, voleybol canavarısın!\" Hem de çok pis osurdu! Bütün salon leş gibi koktu, seyirciler burunlarını tıkadı!"
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
