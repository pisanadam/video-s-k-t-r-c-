import json
T="Abdullah ile Jonny Bro basketbol sahasına gitti. Karşılarında okulun en uzun takımı vardı. Jonny Bro dedi ki: \"Bro, bunları yeneriz!\" Maç başladı ama rakipler çok iyiydi. Skor sıfıra on oldu. Son saniyede top Abdullah'a geldi. Abdullah zıpladı... ama zıplarken osurdu! Osuruk onu roket gibi havaya fırlattı ve Abdullah topu potaya smaçladı! Smaç o kadar güçlüydü ki, pota parçalandı ve skor tabelası yüz yazdı! Bütün seyirciler çıldırdı! Hakem dedi ki: \"Bu sayı geçerli mi?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, efsanesin.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
