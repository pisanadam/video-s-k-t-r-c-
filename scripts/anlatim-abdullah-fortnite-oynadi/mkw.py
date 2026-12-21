import json
T="Abdullah Fortnite oynamaya başladı. Oyuna uçan bir küvetle indi. Yere düşer düşmez sandık açtı, içinden altın bir terlik çıktı. Rakipler etrafını sardı, Abdullah panikle duvar kurdu ama yanlışlıkla tuvalet kurdu. Tam o sırada Abdullah gerçek hayatta osurdu! Osuruk o kadar kokuluydu ki oyundaki fırtına bile kaçtı. Rakipler dans ederek bayıldı, ağaçlar uçtu, güneş bile burnunu tuttu. Ekranda kocaman yazı çıktı: Birinci oldun! Ödül kupasının içinden bir inek çıktı ve inek de osurdu! Babası odaya girdi ve dedi ki: \"Abdullah, sen insan değilsin, osuruklu fırtınasın!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
