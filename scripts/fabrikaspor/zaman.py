# (dosya, bas, bit, yerlesim, altyazi)
N=[(1,.13,2.75,.6,'ABDULLAH FABRİKASI TAM 11 TANE ABDULLAH ÜRETTİ!'),(1,3.62,4.5,4.0,'KALECİ ABDULLAH,'),(1,4.7,5.6,5.15,'FORVET ABDULLAH,'),(1,5.8,6.75,6.2,'HEPSİ ABDULLAH!'),(1,7.15,8.98,7.75,'TAKIMIN ADI: ABDULLAH FABRİKASPOR.'),(1,9.45,10.5,10.4,'RAKİP: FENERBAHÇE!'),
(2,.1,.95,12.9,'MAÇ BAŞLADI!'),(2,1.25,3.3,14.3,'FENERBAHÇE HEMEN SALDIRDI VE GOLÜ ATTI.'),(2,3.75,4.5,18.3,'BİR SIFIR!'),(2,4.72,7.0,20.6,'AMA 11 ABDULLAH AYNI ANDA KARNINI TUTTU.'),(2,7.48,9.5,23.3,'ÇÜNKÜ ÖĞLEN FABRİKADA KURU FASULYE VARDI.'),
(3,.17,2.3,26.5,'FORVET ABDULLAH TOPA ARKASINI DÖNDÜ...'),(3,2.42,3.3,28.85,'VE OSSSSURDU! 💨'),(3,3.42,5.0,30.0,'TOP FÜZE GİBİ AĞLARA GİTTİ.'),(3,5.16,5.65,31.7,'GOL!'),(3,5.82,6.35,32.5,'BİR BİR!'),
(4,.28,2.7,38.3,'SONRA BÜTÜN TAKIM KORO HALİNDE OSSSSURDU 💨'),(4,3.49,5.5,43.5,'FENERBAHÇE SAVUNMASI KOKUDAN BAYILDI.'),(4,5.99,7.9,46.0,'ABDULLAH YÜRÜYE YÜRÜYE KALEYE GİRDİ.'),(4,8.67,9.2,48.9,'GOL!'),(4,9.33,10,49.7,'İKİ BİR!'),
(5,.08,2.5,53.3,'AMA FENERBAHÇELİLER BURUNLARINA MANDAL TAKTI.'),(5,2.87,4.2,56.2,'ARTIK KOKU İŞLEMİYORDU!'),(5,4.22,5.1,59.0,'BİR GOL ATTILAR.'),(5,5.3,6.1,60.1,'İKİ İKİ!'),(5,6.33,7.4,62.2,'BİR GOL DAHA ATTILAR.'),(5,7.79,8.35,64.0,'ÜÇ İKİ!'),
(6,.08,2.6,66.4,'DEVRE ARASINDA 11 ABDULLAH TUVALETE KOŞTU.'),(6,3.15,5.2,69.8,'AMA SADECE 1 TANE TUVALET VARDI!'),(6,5.57,6.7,75.3,'HAKEM DÜDÜĞÜ ÇALDI.'),(6,6.95,7.9,77.0,'KİMSE YETİŞEMEDİ.'),
(7,.06,2.4,79.9,'İKİNCİ YARI ABDULLAH CEZA SAHASINDA ÇÖMELDİ...'),(7,2.84,3.6,84.2,'VE BIRAKTI! 💩'),(7,3.97,5.3,87.6,'KALECİ KAKAYA BASIP KAYDI.'),(7,5.78,7.0,90.0,'TOP YAVAŞÇA İÇERİ GİRDİ.'),(7,7.7,8.15,92.6,'GOL!'),(7,8.18,8.9,93.4,'ÜÇ ÜÇ!'),(7,9.0,11.3,96.2,'HAKEM KART ÇIKARACAKTI AMA O DA KOKUDAN BAYILDI.'),
(8,.1,2.85,101.3,'FENERBAHÇE SAHAYA DEV BİR VANTİLATÖR GETİRDİ.'),(8,3.51,4.75,105.9,'BÜTÜN KOKU GERİ UÇTU!'),(8,5.03,7.3,108.9,'KALECİ ABDULLAH KENDİ KOKUSUNDAN BAYILDI.'),(8,7.42,7.95,113.1,'GOL!'),(8,8.02,8.7,113.9,'DÖRT ÜÇ!'),
(9,.07,1.3,117.4,'DAKİKA SEKSEN SEKİZ.'),(9,1.78,4.95,119.3,'ABDULLAHLAR ÜST ÜSTE ÇIKTI VE ABDULLAH KULESİ YAPTI!'),(9,5.11,6.6,124.6,'EN TEPEDEKİ KAFAYI VURDU.'),(9,6.75,7.24,127.2,'GOL!'),(9,7.26,7.9,128.0,'DÖRT DÖRT!'),
(10,.12,1.1,131.3,'SON SANİYE!'),(10,1.33,3.1,133.2,'11 ABDULLAH YAN YANA DİZİLDİ.'),(10,3.5,4.9,136.0,'DERİN BİR NEFES ALDILAR...'),(10,5.24,6.75,140.0,'VE HEP BİRDEN OSSSSURDULAR! 💨'),(10,6.99,8.2,143.3,'STADYUM SALLANDI.'),(10,8.6,10.3,145.5,'KALECİ KALEYLE BİRLİKTE UÇTU.'),(10,10.65,11.75,148.3,'TOP AĞLARI DELDİ!'),(10,11.9,12.33,149.8,'GOL!'),(10,12.38,13.1,150.7,'BEŞ DÖRT!'),
(11,.09,2.15,156.4,'KUPAYI ABDULLAH FABRİKASPOR KAZANDI!'),(11,2.37,4.4,160.1,"FENERBAHÇE'NİN HOCASI DEDİ Kİ:"),(11,4.6,7.75,162.2,'"ABDULLAH, SEN İNSAN DEĞİLSİN, 11 KİŞİLİK OSURUK FABRİKASISIN!"')]
DUR=176.4
if __name__=='__main__':
    import json; c=[]
    for i,(f,a,b,t,s) in enumerate(N):
        e=t+b-a+.35
        if i+1<len(N): e=min(e,N[i+1][3]-.02); assert t+b-a<N[i+1][3]+.12,(s,t+b-a,N[i+1][3])
        c.append([t,round(e,2),s])
    B=open('/home/user/video-s-k-t-r-c-/abdullah-balon-oldu.html').read().split('\n')
    H='\n'.join(B[:255]).replace('? 38.9 :','? %s :'%DUR); import re
    a=H.index('/* ---------- monitör'); b=H.index('function faceTex'); H=H[:a]+H[b:]; b=H.index("/* ---------- 1) ALİ"); H=H[:b]
    H=re.sub(r'<title>.*?</title>','<title>Abdullah Fabrikaspor - Fenerbahçe</title>',H).replace("ABDULLAH'IN NORMAL BİR GÜNÜ",'ABDULLAH FABRİKASPOR vs FENERBAHÇE').replace('body.port #stamp{font-size:9cqw!important}','body.port #cap{left:5cqw;right:5cqw} body.port #small{left:5cqw;right:5cqw}').replace('</style>','''  #hud{left:50%;top:2.6cqw;display:flex;align-items:center;white-space:nowrap;font:900 2.6cqw/1 "DejaVu Sans",sans-serif;border-radius:1cqw;overflow:hidden;opacity:0} body.port #hud{font-size:4.2cqw;top:4cqw}
  #hud b,#hud i,#hud u{padding:.45em .6em;font-style:normal;text-decoration:none} #hud .a{background:#1fa855} #hud .f{background:#14286e;color:#ffd800} #hud i{background:#fff;color:#111;font-size:1.15em;padding:.33em .55em} #hud u{background:#111;color:#5cff5c}
  #tkr{right:4cqw;top:15cqw;font:900 4.4cqw/1 "DejaVu Sans",sans-serif;color:#fff;background:#d01020;padding:.3em .5em;opacity:0}
</style>''').replace('<div id="stamp"','<div id="hud" class="ov"></div><div id="tkr" class="ov">● TEKRAR</div>\n  <div id="stamp"')
    H=re.sub(r'<div id="aura".*?</div>','',H); H=re.sub(r"<div id=\"phone\".*?(?=<div id=\"title\")",'',H,flags=re.S); H=re.sub(r"const NAMES.*?\n.*?join\(''\);\n",'',H); H=re.sub(r"const pink = .*\n",'',H)
    M="const $ = id => document.getElementById(id), stageRect = () => $('stage').getBoundingClientRect(); let PORT = false; const el = {}; ['cap','stamp','title','small','flash','bar'].forEach(k => el[k] = $(k)); const _h = new Map(), setHTML = (e, s) => { if (_h.get(e) !== s) { _h.set(e, s); e.innerHTML = s; } };\nfunction shake(t, amt) { const f = Math.floor(t * 30); return new THREE.Vector3((hash(f) - .5) * amt, (hash(f + 50) - .5) * amt, (hash(f + 99) - .5) * amt); }\nfunction timed(list, t) { for (const [a, b, s] of list) if (t >= a && t < b) return s; return ''; }\n"
    X=open('sahne.js').read().replace('SESLENDIR','const CAPS2 = '+json.dumps(c,ensure_ascii=False)+';'); T='\n'.join(B[968:]); i=T.index('function buildAudio'); T=T[i:]; a=T.index("  for (let x = .5; x < 2.6; x += .9)"); b=T.index('\n}\n',a); T=T[:a]+open('ses.js').read()+T[b:]
    # gren tuvali
    open('/home/user/video-s-k-t-r-c-/abdullah-fabrikaspor-fenerbahce.html','w').write(H+M+X+T)
