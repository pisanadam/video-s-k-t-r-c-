# python3 oz/yap.py <ad> ses|alt|dene|video     (gm klasorunden)
import sys,os,builtins,subprocess,numpy as np
sys.path[:0]=['.','oz']; ad,is_=sys.argv[1:3]
from liste import M; m=M[ad]; FPS=24
F=lambda t:int(round(t*FPS))
KES=[];BL=[];GOL=[];t=0
for b in m['B']:
    na,nb,w,cu,go,al=b; t0=t; gt=[]
    for f,a,z in cu:
        n=F(z)-F(a); KES.append((t,f,F(a),n))
        for g,s in go:
            if F(a)<=F(g)<F(z): gt.append(((t+F(g)-F(a))/FPS,s))
        t+=n
    D=(t-t0)/FPS; T0=t0/FPS; L=nb-na; assert len(gt)==len(go),(ad,b); GOL+=gt
    of=.04
    if w and gt: of=gt[-1][0]-T0+.05-(w-na)
    elif gt: of=gt[0][0]-T0
    of=max(.0,min(of,D-L-.02))
    if L>D+.05: print('DAR',ad,al,round(L-D,2))
    BL.append((T0,D,na,nb,T0+of,al))
TOP=t; DUR=TOP/FPS; SONB=BL[-1][0]
if is_=='alt':
    sys.path[:0]=['../sin']; from dikalt import H,z
    H=H.replace('Style: Alt,Inter Display,112','Style: Alt,Inter Display,108').replace('\n[Events]','Style: Gol,Inter Display,330,&H00FFFFFF,&H00FFFFFF,&H00301018,&H00000000,-1,0,0,0,100,100,6,0,1,16,0,5,20,20,0,1\nStyle: Bar,Inter Display,62,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,1,0,1,0,0,5,0,0,0,1\n\n[Events]')
    L=[]; d=lambda l,a,b,s,x: b>a and L.append('Dialogue: %d,%s,%s,%s,,0,0,0,,%s'%(l,z(a),z(b),s,x))
    bgr=lambda h:'&H%s%s%s&'%(h[4:6],h[2:4],h[0:2])
    kut=lambda l,a,b,x,y,w,h,c,al='00',fx='': d(l,a,b,'Bar',r'{\an7\pos(%d,%d)\bord0\shad0\1c%s\1a&H%s&%s\p1}m 0 0 l %d 0 %d %d 0 %d'%(x,y,bgr(c),al,fx,w,w,h,h))
    if m['rakip']:
        X=110; W=1400; Y=92; HH=124; SK=250; yan=(W-SK)//2
        kut(3,0,SONB,X,Y,yan,HH,'0E7A35'); kut(3,0,SONB,X+yan,Y,SK,HH,'0B0F1A'); kut(3,0,SONB,X+yan+SK,Y,yan,HH,m['renk'])
        d(4,0,SONB,'Bar',r'{\pos(%d,%d)}A. FABRİKASPOR'%(X+yan//2,Y+HH//2)); d(4,0,SONB,'Bar',r'{\pos(%d,%d)\1c%s}%s'%(X+yan+SK+yan//2,Y+HH//2,bgr(m['yazi']),m['rakip']))
        P=[(0,'0-0')]+GOL+[(SONB,'')]
        for (a,s),(b,_) in zip(P,P[1:]):
            d(5,a,b,'Bar',r'{\pos(%d,%d)\fs100%s}%s'%(X+W//2,Y+HH//2,r'\1c&H00E6FF&\fscx150\fscy150\t(0,260,\fscx100\fscy100)\t(500,900,\1c&HFFFFFF&)' if a else '',s.replace('-',' - ')))
        for i,(a,s) in enumerate(GOL):
            e=min(a+1.0,GOL[i+1][0]-.02 if i+1<len(GOL) else 999); d(6,a,e,'Gol',r'{\pos(810,560)\fad(0,120)\fscx50\fscy50\t(0,120,\fscx114\fscy114)\t(120,230,\fscx100\fscy100)}'+s.replace('-',' - '))
    for T0,D,na,nb,s0,al in BL:
        if not al: continue
        e=min(T0+D-.02,s0+nb-na+.25)
        if al[0]=='#':
            no,ta,ne=al.split('|'); d(6,T0,T0+D-.04,'Gol',r'{\pos(810,330)\fs400\1c&H00D7FF&\fad(0,100)\fscx40\fscy40\t(0,140,\fscx112\fscy112)\t(140,260,\fscx100\fscy100)}'+no[1]); d(6,T0+.35,T0+D-.04,'Alt',r'{\pos(810,1560)\fs84\1c&H00D7FF&\fad(80,100)}'+ta); d(6,T0+.75,T0+D-.04,'Alt',r'{\pos(810,1680)\fad(60,100)\fscx80\fscy80\t(0,140,\fscx100\fscy100)}'+ne); continue
        p=al.split('|'); tx=p[::2]; tz=[0]+[float(x) for x in p[1::2]]+[99]
        for i,x in enumerate(tx): d(4,s0+tz[i],min(e,s0+tz[i+1]-.02),'Alt',r'{\pos(810,%d)\fad(40,60)\fscx82\fscy82\t(0,110,\fscx100\fscy100)%s}%s'%(1680,r'\1c&H00D7FF&' if i==len(tx)-1 and 'DEĞİLSİN' in x else '',x))
    d(6,SONB+.5,DUR,'Alt',r'{\pos(810,1690)\fs96\fad(150,0)}EN GÜZEL GOL HANGİSİ?'); d(6,SONB+.9,DUR,'Alt',r'{\pos(810,1810)\fs84\1c&H00D7FF&\fad(150,0)}YORUMLARA YAZ!')
    open('oz/c/%s.ass'%ad,'w').write(H+'\n'.join(L)+'\n'); print(ad,'%.1f sn'%DUR,len(L),'satir')
elif is_=='ses':
    builtins.DUR=DUR+.1; builtins.TTS=''
    from muzik import *; N=len(mus); D_=DUR
    st={f:np.load('oz/ses_%s.npz'%f) for f in {k[1] for k in KES}}; st={f:(v['fx'],v['amb']) for f,v in st.items()}
    FX=np.zeros((N,2)); AM=np.zeros((N,2)); q=int(.012*SR)
    for (t,f,a,n) in KES:
        i=int(t/FPS*SR); j=int(a/FPS*SR); k=int(n/FPS*SR)
        for B,x,pad in ((FX,st[f][0],q),(AM,st[f][1],int(.05*SR))):
            y=x[j:j+k+pad].astype(float); e=np.ones(len(y)); e[:q]=np.linspace(0,1,q); e[-pad:]*=np.linspace(1,0,pad); y*=e[:,None]; r=B[i:i+len(y)]; r+=y[:len(r)]
    # tempo: 150 bpm vurmali fon
    bt=60/150; ro=(33,33,29,31); mel=(69,None,72,69,None,76,74,72, 69,None,72,69,None,67,69,None)
    def zil(mm,d=.22): e=T(d); f=nt(mm); return bp(np.sign(np.sin(2*np.pi*f*e))+np.sign(np.sin(2*np.pi*f*1.5*e)),500,6000)*np.exp(-e*14)
    def alk(): e=T(.18); return bp(rng.standard_normal((len(e),2)),900,6500)*np.exp(-e*24)[:,None]
    k=0; t=0
    while t<SONB-.05:
        s=k%16; r=ro[(k//16)%4]
        if s in(0,3,6,10): put(mus,kick(),t,1.0); put(mus,np.tanh(2.2*np.sin(2*np.pi*nt(r)*T(.42)))*np.exp(-T(.42)*4),t,.42)
        if s in(4,12): put(mus,alk(),t,.85)
        put(mus,bp(rng.standard_normal(int(.04*SR)),7000,14000)*np.exp(-T(.04)*80),t,.20 if s%2 else .32,.3)
        if k>=16 and mel[s]: put(mus,zil(mel[s]+{33:0,29:-4,31:-2}[r]),t,.16,(-.25,.25)[s%2])
        if s==0: [put(mus,strs(nt(r+12+c),bt*4.1,.05,1800),t,.13,p) for c,p in((0,0),(7,-.5),(12,.5),(15 if r==33 else 16,.2))]
        t+=bt/2; k+=1
    for a,_ in GOL: put(FX,boom(1.6,55),a,.75); put(FX,bp(rng.standard_normal((int(1.8*SR),2)),350,2600)*(np.exp(-T(1.8)*1.8)*np.minimum(1,T(1.8)/.08))[:,None],a,.32)
    tt=(np.arange(N)/SR)[:,None]; mus*=np.where(tt<SONB-.25,1,np.clip((SONB-.03-tt)/.2,0,1))
    w=load('oz/s/%s.wav'%ad); w=w/np.sqrt((w[np.abs(w)>.02]**2).mean())*.16; nar=np.zeros((N,2)); en=np.convolve(np.abs(w).max(1),np.ones(960)/960,'same')
    def dip(x):
        if x<=0: return 0
        i=int(max(0,x-.12)*SR); j=min(len(en),int((x+.12)*SR)); return (i+int(np.argmin(en[i:j])))/SR if j>i else len(en)/SR
    YER=[]
    for T0,D,na,nb,s0,al in BL:
        if nb<=na: continue
        a,b=dip(na),dip(nb); x=w[int(a*SR):int(b*SR)].copy(); o=int(.008*SR); x[:o]*=np.linspace(0,1,o)[:,None]; x[-o:]*=np.linspace(1,0,o)[:,None]; s0=max(0,s0+a-na); put(nar,x,s0); YER.append((s0,b-a))
    for (a,d),(b,_) in zip(YER,YER[1:]):
        if a+d>b+.03: print('CAKISMA',ad,round(a,2),round(a+d-b,2))
    nar=bp(nar,80,None); nar/=np.abs(nar).max(); nar=np.tanh(nar*2.2)/np.tanh(2.2); env_=sosfilt(butter(1,5,'lp',fs=SR,output='sos'),np.abs(nar).max(1)); du=1/(1+5*np.clip(env_,0,1))[:,None]
    son=tt>SONB
    P=dict(mus=mus*.36*du,fx=FX*np.where(son,.73,.42*du),amb=AM*.5*du,nar=nar*.82)
    r=lambda x,a,b: float(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)); z=P['mus']+P['fx']+P['amb']; kis=np.zeros(N)
    for a,d in YER:
        k=6-(r(P['nar'],a,a+d)-r(z,a,a+d))
        if k>0: kis=np.maximum(kis,k*np.interp(np.arange(N)/SR,[a-.15,a,a+d,a+d+.2],[0,1,1,0]))
    for k in('mus','fx','amb'): P[k]*=(10**(-kis/20))[:,None]
    mix=sum(P.values())[:int(DUR*SR)]; mix*=np.interp(np.arange(len(mix))/SR,[0,.04,DUR-.35,DUR],[0,1,1,0])[:,None]; mix=np.tanh(mix*1.0)*.9
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','alimiter=limit=0.8:level=0','-c:a','pcm_s16le','oz/c/%s.wav'%ad],input=mix.astype(np.float32).tobytes(),check=True)
    z=P['mus']+P['fx']+P['amb']; print(ad,'%.1f'%DUR,'anlatim-zemin en az %.1f dB'%min(r(P['nar'],a,a+d)-r(z,a,a+d) for a,d in YER),{k:round(r(v,0,SONB),1) for k,v in P.items()})
else:
    from PIL import Image
    ga=[a for a,_ in GOL]; ks=[k[0]/FPS for k in KES]
    def kare(i):
        k=max(j for j in range(len(KES)) if KES[j][0]<=i); t,f,a,n=KES[k]; im=Image.open('%s/k/%05d.jpg'%(f,a+i-t)).convert('RGB'); s=i/FPS
        zz=1+.035*np.exp(-(i-t)/FPS*9)*(k>0)+sum(.07*np.exp(-(s-g)*6) for g in ga if s>=g-.001); w,h=im.size; dx,dy=w*(1-1/zz)/2,h*(1-1/zz)/2
        im=im.resize((1620,2160),Image.LANCZOS,box=(dx,dy,w-dx,h-dy)); fl=.30*(k>0)*max(0,1-(i-t)/3)
        return Image.blend(im,Image.new('RGB',im.size,(255,255,255)),fl) if fl>0 else im
    if is_=='dene':
        zs=[float(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else list(np.arange(.5,DUR,1)); os.makedirs('oz/d/'+ad,exist_ok=True)
        c=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1620x2160','-r','24','-i','-','-vf','ass=oz/c/%s.ass,scale=270:-1'%ad,'-f','rawvideo','-pix_fmt','rgb24','-']
        # altyazi zamani icin tum kareler yerine yalniz istenen kareler, setpts ile
        idx=[min(TOP-1,F(x)) for x in zs]; e='+'.join('eq(N\\,%d)*%d'%(j,i) for j,i in enumerate(idx)); c[c.index('-vf')+1]='setpts=(%s)/24/TB,ass=oz/c/%s.ass,scale=270:-1'%(e,ad); c[-1:]=['-fps_mode','passthrough','-']
        o=subprocess.run(c,input=b''.join(kare(i).tobytes() for i in idx),capture_output=True); print(o.stderr.decode()[-300:]); a=np.frombuffer(o.stdout,np.uint8).reshape(-1,360,270,3); C=10; R=-(-len(a)//C); g=np.zeros((R*364,C*274,3),np.uint8)
        for j,x in enumerate(a): g[j//C*364:j//C*364+360,j%C*274:j%C*274+270]=x
        Image.fromarray(g).save('oz/d_%s.jpg'%ad,quality=88); print(ad,len(a),'%.1f'%DUR)
    else:
        c=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1620x2160','-r','24','-i','-','-i','oz/c/%s.wav'%ad,'-vf','hqdn3d=1:1:1.5:1.5,ass=oz/c/%s.ass,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p'%ad,'-map','0:v','-map','1:a','-c:v','libx264','-threads','2','-preset','medium','-b:v','9M','-maxrate','15M','-bufsize','24M','-profile:v','high','-level','5.1','-g','72','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','aresample=192000,alimiter=limit=0.75:attack=2:release=60:level=disabled,aresample=48000','-c:a','aac','-b:a','224k','-shortest','-movflags','+faststart','oz/c/%s.mp4'%ad]
        p=subprocess.Popen(c,stdin=subprocess.PIPE)
        for i in range(TOP): p.stdin.write(kare(i).tobytes())
        p.stdin.close(); print(ad,'bitti',p.wait(),TOP)
