import json
T="Abdullah kantinde tost yiyordu. Sonra osurdu. Ama bu sefer normal osurdu! Basuru patlamadı, kimse bayılmadı, hiçbir şey uçmadı. Herkes şok oldu. Kantinci alkışladı, arkadaşları ona madalya taktı. Kantinci dedi ki: \"Abdullah, sen insan değilsin, normal osuruk efsanesisin!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
