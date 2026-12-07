import subprocess as sp
R='/home/user/video-s-k-t-r-c-/'; FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
CL=[('abdullah-fizik-hocasi',9.2,14.4,'GERÇEK FİZİK BUDUR'),
('abdullah-fizik-hocasi',33.0,38.1,'ETKİ TEPKİ - TAVANA FIRLADI'),
('abdullah-sinifi-kokuttu',23.9,27.7,'BALIK BAYILDI'),
('abdullah-sinifi-kokuttu',33.8,39.6,'BEN DEĞİLİM'),
('abdullah-futbolda',20.4,27.4,'KALECİ BAYILDI'),
('abdullah-futbolda',30.8,41.4,'SAHADA SIÇTI'),
('abdullah-fen-ogretmeni',3.9,9.4,'YUSUF POMPACI'),
('abdullah-fen-ogretmeni',37.8,46.0,'YANARDAĞ DENEYİ'),
('abdullah-jenny-dehset',6.9,13.5,'TERLİK HAVADA'),
('abdullah-jenny-dehset',33.0,38.4,'TISSS... CREEPER'),
('abdullah-jenny-dehset',48.5,52.4,'SİLDİ... TEKRAR İNDİRDİ'),
('jenny-mod-kapanmiyor',6.1,9.8,'JENNY MOD KAPANMIYOR'),
('jenny-mod-kapanmiyor',41.8,51.0,'AKLINDA HÂLÂ AÇIK'),
('gercek-aura-7-senaryo',34.0,40.2,'OTOBÜSÜ GEÇTİ'),
('gercek-aura-7-senaryo',50.6,57.0,'UZAYLILAR KAÇTI'),
('gercek-aura-7-senaryo',60.3,69.3,'AURA SONSUZ')]
N=len(CL)
V='-c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 44100 -ac 2'.split()
def dt(text,x,y,size,col='white',box=None,extra=''):
    s=f"drawtext=fontfile={FB}:text='{text}':x={x}:y={y}:fontsize={size}:fontcolor={col}:borderw={0 if col=='black' else 4}:bordercolor=black"
    if box: s+=f":box=1:boxcolor={box}:boxborderw=14"
    return s+extra
def card(out,bg_t,wav,lines,dur):
    vf=f"[0:v]trim={bg_t}:{bg_t+dur},setpts=PTS-STARTPTS,boxblur=12:2,eq=brightness=-0.25,"+','.join(lines)+",fade=in:st=0:d=0.3[v]"
    af=f"[1:a]adelay=300|300,apad,atrim=0:{dur},volume=2.2[n];[0:a]atrim={bg_t}:{bg_t+dur},asetpts=PTS-STARTPTS,volume=0.35[m];[n][m]amix=inputs=2:normalize=0,aresample=44100[a]"
    sp.run(['ffmpeg','-v','error','-y','-i',R+'gercek-aura-7-senaryo.mp4','-i',wav,'-filter_complex',vf+';'+af,'-map','[v]','-map','[a]','-t',str(dur)]+V+[out],check=True)
card('s00.mp4',63.6,'intro.wav',[dt('ABDULLAH','(w-tw)/2','h*0.22',110,'#ffd84a'),dt('MEME ARŞİVİ','(w-tw)/2','h*0.40',110,'white'),dt(f'bu sohbetteki tüm memeler · {N} meme · 7 video','(w-tw)/2','h*0.66',34,'#cbb6ff')],4.6)
for i,(f,a,b,ti) in enumerate(CL,1):
    d=b-a
    vf=','.join([f"fade=in:st=0:d=0.18:color=white",dt(f'MEME #{i}','36','30',40,'black','#ffd84a@1'),dt(ti,'36','98',34,'white','black@0.6'),dt(f'{i}/{N}','w-tw-36','h-62',28,'#ffffff')])
    af=f"afade=t=in:d=0.08,afade=t=out:st={d-0.12:.2f}:d=0.12"
    sp.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',f'{d:.2f}','-i',R+f+'.mp4','-vf',vf,'-af',af]+V+[f's{i:02d}.mp4'],check=True)
card(f's{N+1:02d}.mp4',64.6,'outro.wav',[dt('HEPSİNİ','(w-tw)/2','h*0.24',100,'#ffd84a'),dt('ARKADAŞINA GÖNDER','(w-tw)/2','h*0.42',90,'white'),dt(f'{N} meme · 7 video · 1 Abdullah','(w-tw)/2','h*0.66',36,'#cbb6ff')],3.6)
open('list.txt','w').write(''.join(f"file 's{i:02d}.mp4'\n" for i in range(N+2)))
sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','list.txt','-c','copy','-movflags','+faststart',R+'abdullah-meme-arsivi.mp4'],check=True)
print('ok')
