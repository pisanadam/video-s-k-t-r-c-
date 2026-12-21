import json
T="Abdullah çamaşır sepetinde kocaman kırmızı bir kilot buldu. Kilodu pantolonunun üstüne giydi, havluyu da pelerin yaptı ve aynaya bakıp bağırdı: Ben Kilot Adam'ım! Sokağa koştu, bir kedi ağaçta mahsur kalmıştı. Kilot Adam uçmak için zıpladı ama yüzüstü yere kapaklandı. Herkes güldü. Tam o anda Abdullah osurdu! Osuruk roket gibi itti ve Abdullah gerçekten uçtu! Kediyi kurtardı, havlu pelerin rüzgarda dalgalandı, bütün mahalle alkışladı. Annesi gelip dedi ki: \"Abdullah, sen insan değilsin, osuruk roketli süper kahramansın!\""
W=json.load(open('tr.json')); w=T.split(); print(len(w),len(W)); assert len(w)==len(W)
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
for i,x in enumerate(w): print(i,x,end=' | ')
