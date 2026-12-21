import json
T="Abdullah Minecraft'ta PvP oynamaya girdi. Karşısına sunucunun en güçlü oyuncusu çıktı, elmas kılıçlı ve tam zırhlı. Abdullah'ın elinde sadece tahta kılıç vardı. Rakip vurdukça vurdu, Abdullah'ın canı bitmek üzereydi. Tam o anda Abdullah heyecandan gerçek hayatta osurdu! Rakip yeşil bulutun içinde bayıldı. Ama osuruk o kadar güçlüydü ki Abdullah bilgisayarın içine çekildi ve Bloons TD 6 oyununa ışınlandı! Yüzlerce balon yoldan geliyordu, kuleler yetişemiyordu. Abdullah bir kez daha osurdu ve bütün balonlar patladı! Ekranda kocaman yazı çıktı: Abdullah kazandı! Annesi odaya girdi ve dedi ki: \"Abdullah, sen insan değilsin, osuruk savaşçısısın!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
