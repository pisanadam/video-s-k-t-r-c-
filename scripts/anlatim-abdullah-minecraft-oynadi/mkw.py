import json
T="Abdullah Minecraft oynamaya başladı. Saatlerce uğraşıp dev bir şato yaptı. Tam son bloğu koyacaktı ki karnı guruldadı ve osurdu! Osuruk ekranın içine girdi. Şato blok blok dağıldı, inekler uçtu, gökyüzü yemyeşil oldu. Sonra bütün bloklar yeniden dizildi ve şato dev bir tuvalete dönüştü! Babası odaya girdi ve dedi ki: \"Abdullah, sen insan değilsin, osuruklu inşaat ustasısın!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
