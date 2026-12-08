import json
T="Abdullah ve Jonny Bro lunaparka gitti. Önce dönme dolaba bindiler. Jonny Bro dedi ki: \"Bro, buradan bütün şehir görünüyor!\" Sonra hız trenine bindiler. Tren o kadar hızlıydı ki, Jonny Bro'nun şapkası uçtu! Sonra kocaman bir pamuk şeker aldılar. Abdullah pamuk şekeri tek lokmada yuttu. Ama karnı guruldamaya başladı. En son çarpışan arabalara bindiler. Jonny Bro arkadan çarptı... ve Abdullah osurdu! Araba roket gibi fırladı ve bütün arabaları havaya uçurdu! Osuruk o kadar güçlüydü ki, gökyüzünde havai fişekler patladı! Görevli dedi ki: \"Bu araba neden bu kadar hızlı?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, havai fişeksin.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
