import json
T="Abdullah ve Jonny Bro çöle gitti. Jonny Bro'nun babası tamirhanede bir çöl arabası yaptı. Araba kum tepelerinin üstünden uçtu. Ama sonra kuma gömüldü! Güneş çok sıcaktı. Jonny Bro dedi ki: \"Bro, su bitti.\" Uzakta bir vaha gördüler. Koştular, koştular... ama serapmış! Sonra bir deve geldi. Deve Abdullah'ın tabletini yedi! Abdullah dedi ki: \"O tablette Jenny mod vardı!\" Abdullah çok sinirlendi... ve osurdu. Kocaman bir kum fırtınası çıktı! Fırtına arabayı kumdan çıkardı. Deve de korkup tableti geri tükürdü. Jonny Bro dedi ki: \"Bro, sen insan değilsin, kasırgasın.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
