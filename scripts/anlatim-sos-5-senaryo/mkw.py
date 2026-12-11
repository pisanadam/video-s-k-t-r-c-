import json
T="Abdullah ile Jonny Bro'nun SOS tuşuna basmak zorunda kaldığı beş senaryo! Bir: Abdullah sakızla kocaman bir balon yaptı ve tavana uçtu. Jonny Bro SOS tuşuna bastı, doktor gelip balonu patlattı. İki: Abdullah kalemi burnuna soktu ve kalem çıkmadı. Jonny Bro yine bastı, doktor çekti ama kalem bitmek bilmedi! Üç: Abdullah acı biber yedi ve ağzından ateş çıktı. Jonny Bro yine bastı, doktor yangın tüpüyle söndürdü. Dört: Abdullah'ın kıçı sandalyeye yapıştı. Jonny Bro yine bastı, doktor çekip sandalyeyi kopardı. Beş: Abdullah osurdu ve bütün sınıf bayıldı! Jonny Bro tuşa o kadar sert bastı ki doktor ekipleri duvarı yıkıp geldi! Doktor dedi ki: \"Yine mi siz?\" Jonny Bro dedi ki: \"Bro, sen insan değilsin, SOS makinesisin.\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
