import json
T="Bu Abdullah. Bu da Amerikalı tamircinin oğlu Jonny Bro. Abdullah bugün Jonny Bro'ya efsane bir Türk yemeği ısmarladı: acılı çiğ köfte! Jonny Bro dedi ki: \"Bro, ben Amerikalıyım. Acı bana vız gelir.\" Abdullah dedi ki: \"Ekstra acı olsun. Ekstra ekstra acı!\" Jonny Bro koca bir lokma aldı. ÜÇ... İKİ... BİR... Yüzü kıpkırmızı oldu! Kulaklarından duman çıktı! Ayran içti, olmadı. Hortumla su içti, yine olmadı! Ertesi sabah tuvaletten bir çığlık geldi. Jonny Bro basur olmuştu! Oturamıyordu bile. Abdullah hiç panik yapmadı. Cebinden SOS tuşunu çıkardı ve bastı. Siren sesleri! Doktor ekibi geldi. Doktorlar hemen Abdullah'a koştu. Abdullah dedi ki: \"Bu defa ben değil, başka bir hastamız var!\" Doktorlar Jonny Bro'yu sedyeye yüzüstü yatırdı. Abdullah ise kalan çiğ köfteleri yedi... ve osurdu. Alev alev! Çünkü Abdullah'a acı işlemez."
ST=[100,200,1100,1200,1300,1800,2400,2800,3200,4000,4400,4800,5000,5400,5800,5900,6200,6600,7200,7500,7700,8900,9100,9300,9500,9700,10400,10600,11600,11800,12000,12200,13000,13500,13700,14000,14400,14600,15300,15700,16100,16800,17100,17300,17600,17700,18100,18600,19100,19800,20400,20700,21200,21800,22400,22800,23500,23800,24400,25100,25600,25800,26400,26700,27500,27900,28200,28800,28900,29300,30200,30500,30700,31100,31800,32400,33000,33500,33900,34200,35100,35600,36000,36300,36700,36800,37800,38300,39500,39800,40100,41000,41500,41800,42300,43300,43800,44000,44500,44600,45000,45200,45700,46000,46100,46600,47200,47700,48000,48400,48900,49300,50300,50700,50900,51200,51500,52100,52800,53000,54100,54400,55000,55200,55700,55900]
EN=ST[1:]+[56500]
w=T.split(); print(len(w),len(ST))
assert len(w)==len(ST)
for i,x in enumerate(w): pass
W=[[a,b] for a,b in zip(ST,EN)]
# sentence-final words: end trimmed to transcriber ends where gaps exist
ends={1:1100,8:3500,20:8100,31:12600,40:16500,46:18400,49:20200,52:21700,55:23300,63:27200,69:29700,73:31600,75:32700,79:34700,85:37300,87:39100,90:40500,94:42700,105:46900,111:49800,117:52500,119:53500,121:54800,125:56500,27:11400,37:15100,58:24900,24:9700,34:14000,97:44300}
for k,v in ends.items(): W[k][1]=v
json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
print(w[119],w[47:50])
