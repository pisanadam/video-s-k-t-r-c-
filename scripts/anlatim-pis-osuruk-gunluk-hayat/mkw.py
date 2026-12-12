import json
T="Abdullah'ın pis osuruğu! Günlük hayattan beş senaryo! Senaryo bir: sınıf. Öğretmen sınav kağıtlarını dağıttı. Abdullah çok heyecanlandı ve osurdu! Sınıf leş gibi koktu, öğretmen camdan kafasını çıkarıp nefes aldı. Senaryo iki: asansör. Abdullah asansörde sıkıştı ve sessizce osurdu. Kapı açılınca herkes yemyeşil çıktı. Senaryo üç: market. Abdullah kasada sıradaydı. Bir osurdu, kasiyer bayıldı ve bütün muzlar karardı. Senaryo dört: akşam yemeği. Annesi fasulye pişirdi. Abdullah iki tabak yedi ve masada osurdu. Çiçekler soldu, kedi evden kaçtı. Senaryo beş: sinema. Filmin en sessiz yerinde Abdullah osurdu! Bütün salon kaçtı, perde yere düştü. Sinema görevlisi dedi ki: \"Abdullah, sen insan değilsin, yürüyen osuruk bombasısın!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
