Bu videodaki oyun sesleri (adım, tık, savuruş, yüksekten düşme, hasar, totem) Minecraft 26.2
vanilla ses dosyalarından alınıp video sesine karıştırılmıştır (Mojang'ın sunucularından indirilen
asset index üzerinden). Ses dosyaları depoya eklenmemiştir. Diğer sesler (modem, baz istasyonu vb.)
sayfadaki WebAudio sentezidir.
Zamanlar: taş adımı 0.6/1.5/2.6/3.05 · tık 4.86 · savuruş 17.42 · düşme+hasar 17.88 · totem 18.30 · kesme 19.25

Kaplamalar: blok/eşya/arayüz/oyuncu kaplamaları Minecraft 26.2 istemci jar'ından çıkarılıp
`kaplama-enjekte.py` ile sayfanın geçici bir kopyasına (window.MCTEX) gömülerek render alınmıştır.
Kaplama dosyaları depoya eklenmemiştir; sayfa kaplama bulamazsa kendi çizimlerine döner.
Kullanım: python3 kaplama-enjekte.py <jar>/assets/minecraft/textures pvp-veri-aktarimi.html /tmp/pvp-mc.html
          HTML=/tmp/pvp-mc.html node scripts/render-fps-nerede.cjs çıktı.mp4
