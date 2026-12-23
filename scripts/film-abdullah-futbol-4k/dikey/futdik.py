# futdik.py : abdullah-futbol-4k -> 3:4 (fs3/b.html + alt.ass)
import re,dikalt
a=open('../f4/a.html').read(); b=a.replace('//SAHNELER',open('fs3/dik.js').read()+'\n'+open('fs3/sar.txt').read()); b=re.sub(r'W \* 1608 / 3840','W / .75',b).replace('smoothstep(.05,.36,r2)','smoothstep(.05,.36,r2*.42)').replace('vec2 ca=c*r2*.006','vec2 ca=c*r2*.003'); open('fs3/b.html','w').write(b)
q=lambda x: (lambda h,m,s: int(h)*3600+int(m)*60+float(s))(*x.split(':'))
al=[(q(m[0]),q(m[1]),m[2]) for m in re.findall(r'Dialogue: 0,([^,]+),([^,]+),Alt.*?\}(.*)',open('../f4/alt.ass').read())]
dikalt.yaz('fs3',al,23.35,'SON DAKİKA',2.7,4.95,'GOLCÜ ARKADAŞINA GÖNDER',41.9,45.8)
