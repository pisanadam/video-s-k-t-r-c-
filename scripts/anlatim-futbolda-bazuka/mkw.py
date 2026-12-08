import json
T="Abdullah ile Jonny Bro futbol maçına çıktı. Rakip takımın kalecisi çok büyüktü, kaleyi tamamen kapatıyordu. Jonny Bro dedi ki: \"Bro, penaltıyı sen at!\" Abdullah topun başına geçti ve koşmaya başladı. Ama tam vuracakken kaydı ve yere düştü... ve düşerken osurdu! Osuruk topu füze gibi fırlattı! Top kaleciyi de alıp kalenin içine girdi! Ağlar yırtıldı ve top stadyumun dışına çıktı! Bütün seyirciler GOOOL diye bağırdı! Hakem dedi ki: \"Bu gol sayılır mı?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, bazukasın.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
