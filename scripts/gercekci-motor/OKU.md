# Gerçekçi sinema motoru

Three.js 0.160.0 ile gerçekçi insanlar, gölgelendirme (SSAO), gerçek ölçülü kale ve stadyum.

- `kur.py <film>`: `cekirdek.html` + `degis.json` + `boru.py` + `ins/oyuncu.js` + `ortak2.js` + `stad.js` + `set.js` + `<film>/dunya.js` + `<film>/sahne.js` → `<film>/b.html`
- `bak.sh <film> <genişlik> <sütun> <çıktı.jpg> <saniyeler>`: deneme kareleri. `ciz.sh <film> <genişlik> <işlem>`: bütün kareler (`<film>/k`), kaldığı yerden devam eder.
- `<film>/ses.py`: müzik, efekt, tribün ve anlatım miksi (`<film>/s/NN.wav` anlatım parçaları ve `../snd` ister). `<film>/alt.py`: altyazı.
- Oyuncu: `oyuncu(t, {...})`, hareketler `at yuru kos vur dal dus otur comel egil karin burun bel cap dans sevin`, yüz `face('happy', 0..1)`.
- Filmler: `fm` (Fenerbahçe 5-4), `ts` (Trabzonspor deplasmanı 8-1), `gs` (Galatasaray deplasmanı 10-0), `ey` (Eyüpspor 5-1), `bj` (Beşiktaş 4-2). `film.json` içindeki `degis` listesi stadyum renklerini, skorbord yazısını ve reklamları film için değiştirir. `ts/dunya.js`: dev hamsi, Karadeniz, çay takımı, kargo kutusu, Dünya, yuvarlak göbek (`GB.value`). `gs/dunya.js`: tüylü ve iskeletli aslan (`aslan()`), eriyen kupa (`kupa(..., e)`), çorba kazanı, VAR ekranı, yürüyen top (`topK()`), osuruk hortumu (`hortum()`). `ey/dunya.js`: yağmur (`yag()`), ıslak zemin. `ey/sahne.js`: gerçek futbol hareketleri (`rovasata voley akrep kafa ucus kayT ruleta topuk vurY dizK`), ağır çekim (`yav`), powershot (`fuze`). `bj/dunya.js`: karlı saha, kar yağışı, turuncu top, barette kar. `bj/sahne.js`: `ucanK` (uçan kafa), `ayakK` (ayakla kurtarış), `rabona`, `havada` (havada yakalama), `gokK` (gökkuşağı), `penguen` (karda kayma).
- `insan.js` ve `img.js` hazır pişmiş veridir. Yeniden pişirmek için `ins/firin.py` ve `resim.py` (MakeHuman veri paketleri gerekir).
- `node_modules/three` bu klasörde beklenir.

Kısa maç özetleri (`oz/`): bitmiş filmlerin hazır karelerinden (`<film>/k`) 30-40 saniyelik özet keser, yeniden çizim yok.
- `oz/liste.py`: her özetin kesim listesi (anlatım aralığı, sahneler, gol anları, altyazı). `oz/kes.py <film>`: filmdeki sahne geçişlerini bulur.
- Sıra: `python3 oz/parca.py <film>` (efekt ve tribün sesi), `python3 oz/yap.py <ad> alt`, `ses`, `dene` (deneme kareleri), sonra `oz/hepsi.sh <ad>...` (mp4, `oz/c/`).
- Adlar: `fm ts gs ey bj` ve `en` (en iyi 5 gol).

İnsan modelleri ve dokular MakeHuman topluluğunun CC0 verisinden üretildi. Formalar, reklamlar ve armalar baştan çizildi.
