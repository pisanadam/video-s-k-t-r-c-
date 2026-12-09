import json
T="Taş devrinde Abdullah ile Jonny Bro bir mağarada yaşıyordu. Hava çok soğuktu ve ateşleri yoktu. Jonny Bro iki taşı birbirine vurdu ama hiç kıvılcım çıkmadı. Jonny Bro dedi ki: \"Bro, donacağız!\" Sonra Abdullah odunların yanına eğildi... ve osurdu! Osuruk taşlara çarptı, bir kıvılcım çıktı ve kocaman bir ateş yandı! Herkes ateşin etrafında ısındı, hatta bir mamut bile geldi. Kabilenin şefi dedi ki: \"Bu ateşi kim buldu?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, çakmaksın.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
