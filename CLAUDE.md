# Video tarzları

## "Sinematik yap" denince
Kullanıcı "sinematik / sinamatik yap" derse video `abdullah-futbol-4k.mp4` tarzında yapılır. Demezse normal bloklu Shorts tarzı kullanılır.

Kaynak: `scripts/film-abdullah-futbol-4k/`
- `a.html`: motor (ışık, gölge, çim, seyirci, karakterler, alev, gaz, alan derinliği, hareket bulanıklığı, film renkleri). `//SAHNELER` satırına `sahne.js` eklenir.
- `sahne.js`: çekim listesi (`CUT`), her çekimin kamerası ve hareketi.
- `ses.py`: film müziği, efektler, tribün ve anlatım miksi. `alt.ass`: başlık ve altyazılar.
- `izle.sh <genişlik> <sütun> <saniyeler>`: deneme kareleri. `film.cjs`: kareleri çizer, kaldığı yerden devam eder. `hepsi.sh`: 4K render.
- Betikler `../node_modules/three` (0.160.0) ve ses için `../snd` klasörünü bekler.

Özellikler:
- 3840x2160, 24 kare/sn; görüntü 3840x1608, üstte ve altta sinema şeridi, altyazı alt şeritte.
- Yakın plan, ağır çekim, alçak kamera, arka plan bulanıklığı, açılışta film adı.
- Kalp atışlı sessizlik, sonra büyük patlama; baştan yapılmış film müziği.
- Önce 640 genişlikte bütün film kontrol edilir, sonra 4K render alınır (yaklaşık 30 dakika).
- Dosya 100 MB altında kalmalı (GitHub sınırı).
- Hikâye kuralları aynı: Abdullah osurur ("OSSSSURDU"), biri "Abdullah, sen insan değilsin, ...!" der, sonunda gözlük ve phonk.

Yeni sinematik filmler için ortak motor: `scripts/sinema-motoru/`
- `cekirdek.html` + `<film>/dunya.js` + `<film>/sahne.js` + `<film>/film.json`; `python3 kur.py <film>` hepsini `<film>/b.html` yapar.
- `muzik.py`: ortak ses kütüphanesi, `<film>/ses.py <anlatım.wav>` ile kullanılır. `hepsi.sh <film>`: 4K kareler. `kodla.sh <film> <çıktı> <bit hızı>`: mp4.
- Örnekler: `dz` (köpekbalığı), `kv` (kovboy).

Dikey 3:4 sinematik Shorts (aynı motor):
- `film.json` içinde `"oran": 0.75`; `"ortak": 1` ortak yardımcıları (`ortak.js`), `"saha": 1` futbol stadyumunu ekler. `"kaynak": "dz"` + `dik.js` yatay bir filmi dikey kadraja çevirir.
- Görüntü 1620x2160, siyah şerit yok; altyazı görüntünün üstünde (`dikalt.py`), ses `dikses.py <film>`, çizim + mp4 `hepsi3.sh <film>...` (30 saniyelik film yaklaşık 11 dakika).
- Örnekler: `fk` (penaltı), `jn` (Jenny Mod), `gh` (müze), `bk` (67 basketbol), `dz3`, `kv3`.

En gerçekçi sinematik (gerçek insan görünümlü oyuncular): `scripts/gercekci-motor/` (`OKU.md` anlatır).
- Kullanıcı "daha gerçekçi" isterse bu motor kullanılır. Örnek film: `fm` (Abdullah Fabrikaspor - Fenerbahçe, 176 saniye, 3:4), `ts` (Trabzonspor deplasmanı 8-1, 146 saniye), `gs` (Galatasaray deplasmanı 10-0, 129 saniye), `ey` (Eyüpspor 5-1, osuruksuz gerçek futbol, yağmurlu, 113 saniye), `bj` (Beşiktaş deplasmanı 4-2, osuruksuz, karlı geri dönüş, 112 saniye).
- "Maç özeti" istenirse `scripts/gercekci-motor/oz/` kullanılır: bitmiş maç filmlerinden 30-40 saniyelik özet Shorts (`ozet-<rakip>-3x4.mp4`, `en-iyi-5-gol-3x4.mp4`).
- 1296x1728 çizilir, 1620x2160'a büyütülür; 4 işlemle saniyede yaklaşık 1 kare.
- Yüzler gerçek futbolculara benzetilmez, kulüp arması ve ayakkabı markası konmaz.

## Kullanıcının kendi bilgisayarında çizim
`bilgisayarda/`: Windows için. `BASLAT.bat` ya da `node ciz.cjs [ad ...]` 3:4 videoları ekran kartıyla çizer (`ses/` hazır sesler, `<ad>-3x4.html` kaynak, çıktı `cikti/`). Bitenleri atlar. `scripts/dik3x4.py <ad>` yatay bir html'den `<ad>-3x4.html` yapar; yeni video eklerken sesini `bilgisayarda/ses/<ad>.m4a` olarak koy.
