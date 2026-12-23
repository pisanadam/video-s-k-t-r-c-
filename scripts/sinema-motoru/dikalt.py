# dikalt.py : 3:4 altyazilar (1620x2160)
import re,sys
H='''[Script Info]
ScriptType: v4.00+
PlayResX: 1620
PlayResY: 2160
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Alt,Inter Display,112,&H00FFFFFF,&H00FFFFFF,&H00100A08,&H80000000,-1,0,0,0,100,100,1,0,1,7,3,5,130,130,0,1
Style: Baslik,Inter Display,190,&H00FFFFFF,&H00FFFFFF,&H00140C08,&H00000000,-1,0,0,0,100,100,14,0,1,8,0,5,40,40,0,1
Style: Kucuk,Inter Display,68,&H00E8F0F6,&H00FFFFFF,&H00140C08,&H00000000,-1,0,0,0,100,100,12,0,1,5,0,5,100,100,0,1
Style: Os,Inter Display,165,&H004AE89C,&H00FFFFFF,&H00101808,&H00000000,-1,0,0,0,100,100,4,0,1,10,0,5,40,40,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
'''
z=lambda t: '%d:%02d:%05.2f'%(t//3600,t//60%60,t%60)
def yaz(f,alt,F,ad,tz,te,son,ph,dur):
    L=[]; d=lambda l,a,b,s,x: L.append('Dialogue: %d,%s,%s,%s,,0,0,0,,%s'%(l,z(a),z(b),s,x))
    for a,b,x in alt: d(0,a,b,'Alt',r'{\pos(810,1660)\fad(80,80)}'+x)
    d(1,tz,te,'Baslik',r'{\pos(817,430)\fad(300,200)\blur2\fs%d\t(0,1800,\fsp22)}'%min(235,int(2450/max(len(w) for w in ad.split('\\N'))))+ad); d(1,tz+.15,te,'Kucuk',r'{\pos(816,%d)\fad(300,200)}BİR ABDULLAH FİLMİ'%(715 if '\\N' in ad else 600))
    oe=min([F+2]+[a-.03 for a,_,_ in alt if a>F]); d(1,F,oe,'Os',r'{\pos(810,1660)\fad(40,250)\fscx60\fscy60\t(0,160,\fscx112\fscy112)\t(160,300,\fscx100\fscy100)}...ve OSSSSURDU!'); d(1,ph+1.0,dur-.5,'Kucuk',r'{\pos(816,1810)\fad(400,400)}'+son); open(f+'/alt.ass','w').write(H+'\n'.join(L)+'\n')
if __name__=='__main__':
    s=open('dikses.py').read(); i=s.index("FT={'fk'")+3; j=s.index('}[F_]'); FT=eval(s[i:j+1]); import json
    for f,c in FT.items():
        g=c['seg']; al=[]
        for k,(a,b,t,x) in enumerate(g): n=g[k+1][2] if k+1<len(g) else 99; m=c['F']-.2 if t<c['F'] else 99; al.append((t,min(t+b-a+.35,n-.02,m),x))
        yaz(f,al,c['F'],c['ad'],c['tz'],{'fk':2.45,'jn':2.05,'gh':2.55,'bk':2.85}[f],c['son'],c['PH'],json.load(open(f+'/film.json'))['dur']-.2)
    q=lambda x: (lambda h,m,s: int(h)*3600+int(m)*60+float(s))(*x.split(':'))
    for f,F,ad,tz,te,son,ph,dur in (('dz',23.6,'DERİN SULAR',3.15,4.9,'KAPTAN ARKADAŞINA GÖNDER',42.4,47),('kv',27.6,'SON FASULYE',3.2,4.95,'KOVBOY ARKADAŞINA GÖNDER',44.4,49)):
        al=[(q(m[0]),q(m[1]),m[2]) for m in re.findall(r'Dialogue: 0,([^,]+),([^,]+),Alt.*?\}(.*)',open(f+'/alt.ass').read())]; yaz(f+'3',al,F,ad,tz,te,son,ph,dur)
