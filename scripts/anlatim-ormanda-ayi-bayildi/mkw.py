import json
T="Abdullah ve Jonny Bro ormanda kamp yaptı. Çadırı kurdular ve kamp ateşi yaktılar. Jonny Bro dedi ki: \"Bro, marshmallow pişirelim.\" Tam o sırada çalıların arasından kocaman bir ayı çıktı! Ayı bütün marshmallowları yedi. Sonra Abdullah'a doğru yürüdü! Jonny Bro hemen ağaca tırmandı. Abdullah dedi ki: \"Bro, beni de bekle!\" Ama dal kırıldı ve Abdullah ayının önüne düştü. Ayı Abdullah'ı kokladı... ve Abdullah osurdu. Ayı bayıldı! Ağaçların bütün yaprakları döküldü, kuşlar kaçtı. Ayı uyanınca ağlayarak koşa koşa kaçtı. Jonny Bro dedi ki: \"Bro, sen insan değilsin, böcek ilacısın.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
