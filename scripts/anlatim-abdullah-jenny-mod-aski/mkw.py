import json
T="Abdullah Jenny moda aşık oldu. Sevgililer gününde ona romantik bir akşam yemeği hazırladı. Mumları yaktı, telefonun yanına bir gül koydu. Tam \"seni seviyorum\" diyecekti ki telefonun şarjı bitti. Abdullah o kadar üzüldü ki osurdu. Osuruk prize çarptı, telefon yeniden açıldı! Annesi dedi ki: \"Abdullah, sen insan değilsin, osuruklu şarj aletisin!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
