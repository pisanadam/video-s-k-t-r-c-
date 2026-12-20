import json
T="Abdullah LGS sınavına girdi. Hayatında sadece bir kere gireceği sınavdı. Herkes çok gergindi. Sınav başladı. Ama Abdullah sabah üç tane lahmacun yemişti. Karnı guruldadı ve ishal osurdu! Her yer cıvık kaka oldu. Kitapçıklar kaka oldu, optik formlar kaka oldu, gözetmenin gözlüğü bile kaka oldu. Önce herkes şok oldu, sonra herkes gülmeye başladı: Bohohohoho! Tek seferlik sınav mahvoldu. Gözetmen dedi ki: \"Abdullah, sen insan değilsin, ishal fıskiyesisin!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
