# firin.py : MakeHuman (CC0) verisinden forma giymis, iskeletli, mimikli oyuncular pisirir -> insan.js
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from oku import *; import base64,io
from PIL import Image,ImageFilter
from collections import defaultdict
BM,BA=pack('base.pack'); P0=BA['positions'].reshape(-1,3).astype(float); BF=BA['faceVerts'].reshape(-1,4).astype(int); BU=BA['faceUVs'].reshape(-1,4).astype(int); BUV=BA['uvs'].reshape(-1,2); T=hedefler(); CAT=json.load(open(A+'catalog.json')); NM=[b['name'] for b in BM['bones']]; NV=len(P0)
# ---- kemikler: benim 26 kemigim (L = x<0)
KE=['hip','s1','s2','s3','neck','head']+[k+s for s in 'LR' for k in ('cl','sh','ua','fa','ha','th2','th','sn','ft','to')]; KI={k:i for i,k in enumerate(KE)}
PAR=dict(hip=None,s1='hip',s2='s1',s3='s2',neck='s3',head='neck'); 
for s in 'LR': PAR.update({'cl'+s:'s3','sh'+s:'cl'+s,'ua'+s:'sh'+s,'fa'+s:'ua'+s,'ha'+s:'fa'+s,'th2'+s:'hip','th'+s:'th2'+s,'sn'+s:'th'+s,'ft'+s:'sn'+s,'to'+s:'ft'+s})
PB={b['name']:b['parent'] for b in BM['bones']}
def esle(n):
    s={'.L':'R','.R':'L'}.get(n[-2:],''); q=n[:-2] if s else n
    for a,b in (('clavicle','cl'),('shoulder01','sh'),('upperarm','ua'),('lowerarm','fa'),('wrist','ha'),('metacarpal','ha'),('finger','ha'),('upperleg01','th2'),('upperleg02','th'),('lowerleg','sn'),('foot','ft'),('toe','to')):
        if q.startswith(a): return b+s
    if q.startswith('neck'): return 'neck'
    if q in('spine05','spine04'): return 's1'
    if q in('spine03','spine02') or q=='breast': return 's2'
    if q=='spine01': return 's3'
    if q in('root','pelvis'): return 'hip'
    return 'head'
MAP=[KI[esle(n)] for n in NM]; WB=np.zeros((NV,len(KE)))
wv=np.repeat(np.arange(NV),np.diff(BA['wOff'].astype(int))); np.add.at(WB,(wv,np.array(MAP)[BA['wBone']]),BA['wVal']); WB/=WB.sum(1,keepdims=True).clip(1e-9)
WF=np.zeros((NV,len(NM))); np.add.at(WF,(wv,BA['wBone'].astype(int)),BA['wVal'])
def rot(a,b):
    a=a/np.linalg.norm(a); b=b/np.linalg.norm(b); v=np.cross(a,b); c=a@b; K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
def aci(ax,t): ax=ax/np.linalg.norm(ax); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
def ekle(P,k,w):
    if abs(w)>1e-4: i,d=T[k]; P[i]+=d*w
def govde(o):
    P=P0.copy(); a=o.get('yas',.5); ya={'young':1-max(0,a-.5)*2,'old':max(0,a-.5)*2}; g=o.get('kadin',0); ge={'male':1-g,'female':g}
    def ucl(v,n): return {'min'+n:max(0,1-2*v),'average'+n:1-abs(2*v-1),'max'+n:max(0,2*v-1)}
    mu=ucl(o.get('kas',.6),'muscle'); we=ucl(o.get('kilo',.5),'weight'); et=o.get('irk',{'caucasian':1}); h=o.get('boy',.5); pr=o.get('oran',.7)
    for G,gw in ge.items():
        for Y,yw in ya.items():
            for e,ew in et.items(): ekle(P,f'macrodetails/{e}-{G}-{Y}',ew*gw*yw)
            for M_,mw in mu.items():
                for W_,ww in we.items():
                    q=gw*yw*mw*ww; b=f'{G}-{Y}-{M_}-{W_}'; ekle(P,'macrodetails/universal-'+b,q); ekle(P,f'macrodetails/height/{b}-'+('maxheight' if h>.5 else 'minheight'),q*abs(h-.5)*2); ekle(P,f'macrodetails/proportions/{b}-'+('idealproportions' if pr>.5 else 'uncommonproportions'),q*abs(pr-.5)*2)
    for k,w in o.get('ek',{}).items():
        for s in (('l-','r-') if '@' in k else ('',)): ekle(P,k.replace('@',s),w)
    return P
def eklem(P): return {k:P[v].mean(0) for k,v in BM['joints'].items()}
def elkivir(P,cur=.42):
    J=eklem(P); R={}; hd={b['name']:J[b['head']] for b in BM['bones']}; tl={b['name']:J[b['tail']] for b in BM['bones']}; M=np.tile(np.eye(4),(len(NM),1,1)); 
    def mat(n):
        if n is None or not n.startswith('finger'): return np.eye(4)
        if n in R: return R[n]
        f=n[6]; s=n[-2:]; d1=tl[f'finger{f}-1{s}']-hd[f'finger{f}-1{s}']; d3=tl[f'finger{f}-3{s}']-hd[f'finger{f}-3{s}']; ax=np.cross(d1,d3); ang=cur*(.35 if f=='1' else .75+.12*int(f)); Q=np.eye(4); r=aci(ax,ang); Q[:3,:3]=r; Q[:3,3]=hd[n]-r@hd[n]; R[n]=mat(PB[n])@Q; return R[n]
    for i,n in enumerate(NM): M[i]=mat(n)
    h=np.c_[P,np.ones(len(P))]; w=WF.sum(1); return np.where(w[:,None]>0,np.einsum('vb,bij,vj->vi',WF,M,h)[:,:3]/w.clip(1e-9)[:,None],P)
class Vekil:
    def __init__(s,f): s.m,s.a=pack(f); s.r=s.a['refs'].reshape(-1,3).astype(int); s.w=s.a['weights'].reshape(-1,3); s.o=s.a['offsets'].reshape(-1,3); s.F=s.a['faceVerts'].reshape(-1,4).astype(int); s.U=s.a['faceUVs'].reshape(-1,4).astype(int); s.uv=s.a['uvs'].reshape(-1,2); s.W=np.einsum('vk,vkb->vb',s.w,WB[s.r]).clip(0); s.W/=s.W.sum(1,keepdims=True).clip(1e-9); s.del_=set(s.a['deleteVerts'].tolist())
    def fit(s,P): sc=np.array([abs(P[a][i]-P[b][i])/d for i,(a,b,d) in enumerate(s.m['scale'])]); return np.einsum('vk,vkj->vj',s.w,P[s.r])+s.o*sc
VK={}
def vekil(f):
    if f not in VK: VK[f]=Vekil('proxies/'+f+'.pack')
    return VK[f]
# ---- mimikler (MakeHuman ifade birimleri)
def U(**k): return k
LR=lambda n,w,w2=None: {n.replace('@','left'):w,n.replace('@','right'):w if w2 is None else w2}
IF={'happy':{'mouth-corner-puller':1.0,'mouth-open':.30,'mouth-upward-retraction':.25,**LR('eye-@-slit',.45),**LR('eyebrows-@-up',.25)},
'shock':{'mouth-open':.95,**LR('eye-@-opened-up',1.0),**LR('eyebrows-@-up',1.0),**LR('eyebrows-@-inner-up',.5)},
'angry':{**LR('eyebrows-@-down',1.0),'mouth-compression':.7,**LR('nose-@-elevation',.7),**LR('eye-@-slit',.35),'mouth-depression':.4,**LR('nose-@-dilatation',.8)},
'relaxed':{**LR('eye-@-closure',.92),'mouth-corner-puller':.75,**LR('eyebrows-@-inner-up',.6),**LR('eyebrows-@-up',.35)},
'sneaky':{**LR('eye-@-slit',.75),**LR('eyebrows-@-down',.15,.0),**LR('eyebrows-@-extern-up',.0,1.0),'mouth-corner-puller':.7,'mouth-compression':.25},
'talk':{'mouth-open':.42,'mouth-protusion':.25,**LR('eyebrows-@-up',.35)},
'ikin':{**LR('eye-@-closure',.95),**LR('eye-@-slit',.6),**LR('eyebrows-@-down',.9),'mouth-retraction':.8,'mouth-parling':.7,**LR('nose-@-elevation',1.0),'neck-platysma':.8,'nose-compression':.6},
'blink':{**LR('eye-@-closure',.95)},
'agla':{**LR('eyebrows-@-inner-up',1.0),'mouth-depression':1.0,'mouth-open':.25,**LR('eye-@-slit',.6),'mouth-elevation':.4}}
def yuz(P,ad,et):
    Q=P.copy()
    for u,w in IF[ad].items():
        for e,ew in et.items(): ekle(Q,f'expression/units/{e}/{u}',w*ew)
    return Q
def normal(V,F):
    t=np.r_[F[:,[0,1,2]],F[:,[0,2,3]]]; n=np.cross(V[t[:,1]]-V[t[:,0]],V[t[:,2]]-V[t[:,0]]); N=np.zeros_like(V); [np.add.at(N,t[:,k],n) for k in range(3)]; return N/np.linalg.norm(N,axis=1,keepdims=True).clip(1e-9)
OUT={}
def uzakI(V,F,vi,uvv,tri,hedef):
    # uzak cekim icin az ucgenli dizin (ayni kose tamponunu kullanir)
    import fast_simplification as fs
    from scipy.spatial import cKDTree
    t4=np.r_[F[:,[0,1,2]],F[:,[0,2,3]]]; t4=t4[(t4[:,0]!=t4[:,1])&(t4[:,1]!=t4[:,2])&(t4[:,0]!=t4[:,2])]; us=np.unique(t4); mp=-np.ones(len(V),int); mp[us]=np.arange(len(us)); q=V[us].astype('f4'); t=mp[t4]
    if len(t)<=hedef: return tri
    bas=np.zeros(len(tri),bool)
    if hedef==900: ys=V[vi][:,1]; bas=ys[tri].min(1)>ys.max()-.30; t=t[V[us][t][:,:,1].min(1)<=ys.max()-.30]
    p,c=fs.simplify(q,t.astype('u4'),target_count=hedef,agg=2); _,ix=cKDTree(q).query(p); g=ix[c]; g=g[(g[:,0]!=g[:,1])&(g[:,1]!=g[:,2])&(g[:,0]!=g[:,2])]
    es={}
    for k,v in enumerate(vi): es.setdefault(int(mp[v]),[]).append(k)
    C=[]
    for a,b,d in g:
        best=None
        for x in es[int(a)]:
            for y in es[int(b)]:
                for z in es[int(d)]:
                    e=((uvv[x]-uvv[y])**2).sum()+((uvv[x]-uvv[z])**2).sum()
                    if best is None or e<best[0]: best=(e,x,y,z)
        C.append(best[1:])
    return np.r_[np.array(C),tri[bas]]
def parca(ad,mat,V,F,UVi,uv,W,mor,yer,ek=None):
    # V metre; kose+uv ciftlerini ayir
    N=normal(V,F); key=F.reshape(-1).astype(np.int64)*1000003+UVi.reshape(-1); u,ix,inv=np.unique(key,return_index=True,return_inverse=True); vi=F.reshape(-1)[ix]; ui=UVi.reshape(-1)[ix]; q=inv.reshape(-1,4); tri=np.r_[q[:,[0,1,2]],q[:,[0,2,3]]]; tri=tri[(tri[:,0]!=tri[:,1])&(tri[:,1]!=tri[:,2])&(tri[:,0]!=tri[:,2])]
    w=W[vi]; o=np.argsort(-w,1)[:,:4]; ww=np.take_along_axis(w,o,1); ww=ww/ww.sum(1,keepdims=True); wq=np.round(ww*255).astype(int); wq[:,0]+=255-wq.sum(1); m={}
    for k,(V2) in (mor or {}).items():
        N2=normal(V2,F); d=(V2-V)[vi]; dn=(N2-N)[vi]; s=np.where((np.abs(d).max(1)>4e-5)|(np.abs(dn).max(1)>.02))[0]
        if len(s): m[k]=[b64(s.astype('<u2')),b64(np.round(d[s]*2e5).clip(-32000,32000).astype('<i2')),b64(np.round(dn[s]*60).clip(-127,127).astype('i1'))]
    ek=dict(ek or {}); h_={'ten':900,'corap':700,'bot':1300,'takim':4500}.get(ad)
    if h_: ek['i2']=b64(uzakI(V,F,vi,uv[ui],tri,h_).astype('<u2'))
    yer.append(dict(ad=ad,mat=mat,n=len(vi),p=b64(np.round(V[vi]*1e4).astype('<i2')),nr=b64(np.round(N[vi]*32000).astype('<i2')),uv=b64(np.round(uv[ui]*65535).clip(0,65535).astype('<u2')),i=b64(tri.astype('<u2')),si=b64(o.astype('u1')),sw=b64(wq.astype('u1')),m=m,**(ek or {}))); return len(tri)
b64=lambda a: base64.b64encode(a.tobytes()).decode()
def bilesen(F,n):
    p=np.arange(n)
    def f(x):
        while p[x]!=x: p[x]=p[p[x]]; x=p[x]
        return x
    for q in F:
        r=f(q[0])
        for k in q[1:]: p[f(k)]=r
    return np.array([f(i) for i in range(n)])
def pisir(ad,o):
    et=o.get('irk',{'caucasian':1}); P=elkivir(govde(o)); Y=[]; M={k:yuz(P,k,et) for k in IF}; J=eklem(P); j=lambda n: J[n]
    shoe=vekil('shoes_'+o.get('bot','shoes05')); SV=shoe.fit(P); zemin=SV[:,1].min() if o.get('bot') else vekil('outfit_'+o['takim']).fit(P)[:,1].min(); m=lambda V: (V-np.array([0,zemin,0]))*.1
    hipy=J['upperleg01.L____head'][1]; kn=J['lowerleg01.L____head']; an=J['foot.L____head']; hem=kn[1]+.27*(hipy-kn[1]); takim=o.get('takim','forma'); gizli=set(shoe.del_) if o.get('bot') else set(); dd=1
    if takim=='forma':
        kv=vekil('outfit_male_casualsuit06'); KV=kv.fit(P); c=bilesen(kv.F,len(KV)); cy=defaultdict(list); [cy[c[i]].append(KV[i][1]) for i in range(len(KV)) if (kv.F==i).any() or True]; jean={k for k,v in cy.items() if min(v)<kn[1]}; fj=np.array([c[f[0]] in jean for f in kv.F])
        N=normal(KV,kv.F[~fj]); SH=KV+N*(.05+.05*np.clip((J['spine02____head'][1]-KV[:,1:2])/2,0,1)); gizli|={i for i in kv.del_ if P[i][1]>hem+.25 or abs(P[i][0])<.02}
        ms=m(SH); NS=normal(KV,kv.F[~fj]); bask={}
        for yon,sg in (('on',1),('arka',-1)):
            X=[];Q=[]
            for f,u_ in zip(kv.F[~fj],kv.U[~fj]):
                for a_,b_ in zip(f,u_):
                    if NS[a_][2]*sg>.75 and abs(ms[a_][0])<.13: X.append([ms[a_][0],ms[a_][1],1]); Q.append(kv.uv[b_])
            X=np.array(X); L_=np.linalg.lstsq(X,np.array(Q),rcond=None)[0]; bask[yon]=L_.round(5).tolist(); print(yon,L_.round(3).tolist(),'hata',np.abs(X@L_-Q).max().round(3))
        gy=m(J['spine01____head'][None])[0][1]; parca('forma','forma',ms,kv.F[~fj],kv.U[~fj],kv.uv,kv.W,None,Y,dict(baski=bask,gogus=round(gy,3)))
        # sort: kotu dizden kes, bollastir
        Fj=kv.F[fj]; Uj=kv.U[fj]; k=KV[Fj][:,:,1].max(1)>hem; Fj,Uj=Fj[k],Uj[k]; S=KV.copy(); s=np.sign(S[:,0]); f=np.clip((hipy+.3-S[:,1])/(hipy+.3-hem),0,1); tt=np.clip((hipy-S[:,1])/(hipy-kn[1]),0,1); hx=J['upperleg01.L____head']; cx=s*(hx[0]+(kn[0]-hx[0])*tt); cz=hx[2]+(kn[2]-hx[2])*tt
        bol=f**1.2*.24; yan=np.clip(np.abs(S[:,0])/.35,0,1); S[:,0]=np.where(yan<1,S[:,0]*(1+0*bol),cx+(S[:,0]-cx)*(1+bol)); S[:,2]=cz+(S[:,2]-cz)*(1+bol*1.05); S[:,0]+=s*yan*.05*f; S[:,1]=np.maximum(S[:,1],hem+.05*np.sin(np.arctan2(S[:,2]-cz,S[:,0]-cx)*3)); parca('sort','sort',m(S),Fj,Uj,kv.uv,kv.W,None,Y)
        # corap
        ust=kn[1]-.42; ff=BF[(P[BF][:,:,1].max(1)<ust)&(P[BF][:,:,1].min(1)>an[1]-.12)]; fu=BU[(P[BF][:,:,1].max(1)<ust)&(P[BF][:,:,1].min(1)>an[1]-.12)]; NB=normal(P,BF); ay=np.clip((P[:,1:2]-an[1]-.05)/.5,0,1); C=P+NB*(-.05+.105*ay+.06*np.clip(NB[:,2:3],0,1)*((P[:,1:2]>an[1]+.5)&(P[:,1:2]<ust-.4))); cc={}
        for t_ in ff:
            for q_ in range(4):
                e_=tuple(sorted((int(t_[q_]),int(t_[(q_+1)%4])))); cc[e_]=cc.get(e_,0)+1
        kn_=np.array(sorted({v_ for e_,n_ in cc.items() if n_==1 and e_[0]!=e_[1] for v_ in e_ if P[v_,1]>an[1]+1.2})); C[kn_,1]=ust-.10; parca('corap','corap',m(C),ff,fu,BUV,WB,None,Y); corapF={tuple(x) for x in ff if P[x][:,1].max()<ust-.45}
    else:
        kv=vekil('outfit_'+takim); KV=kv.fit(P); gizli|=kv.del_; corapF=set(); mm=[x for x in CAT['outfits'] if x['id']==takim][0]; parca('takim','takim',m(KV),kv.F,kv.U,kv.uv,kv.W,None,Y)
    k=np.array([not(all(v in gizli for v in f) or tuple(f) in corapF) for f in BF]); n=parca('ten','ten',m(P),BF[k],BU[k],BUV,WB,{a:m(v) for a,v in M.items()},Y)
    if o.get('bot'): parca('bot','bot',m(SV),shoe.F,shoe.U,shoe.uv,shoe.W,None,Y)
    for nm,f,mt in (('goz','eyes_high-poly','goz'),('dis','teeth_teeth_base','dis'),('dil','tongue_tongue01','dil'),('kas','eyebrows_'+o.get('kasT','eyebrow006'),'kas'),('kirpik','eyelashes_eyelashes01','kirpik')):
        v=vekil(f)
        if nm=='goz': uo=v.uv[v.U].mean(1); q=~((uo[:,0]>.86)&((uo[:,1]<.14)|(uo[:,1]>.86))); print('goz',len(q),q.sum()); v.F=v.F[q]; v.U=v.U[q]
        parca(nm,mt,m(v.fit(P)),v.F,v.U,v.uv,v.W,{a:m(v.fit(q)) for a,q in M.items()},Y)
    bas=m(J['head____head'][None])[0]; hw=P[BF[BA['regions'][BF[:,0]]>=0].reshape(-1)]; kaf=P[(WB[:,KI['head']]>.9)&(np.arange(NV)<13380)]; tepe=m(np.array([[0,kaf[:,1].max(),0]]))[0][1]; arka=kaf[:,2].min(); on=kaf[kaf[:,1]>J['eye.L____head'][1]+.4][:,2].max(); en=np.abs(kaf[kaf[:,1]>J['eye.L____head'][1]+.5][:,0]).max()
    if o.get('sac'):
        v=vekil('hair_'+o['sac']); H=v.fit(P)
        if o.get('baret'): # baretin altina sigdir
            c0=np.array([0,J['eye.L____head'][1]+.30,(arka+on)/2]); r=np.array([en*1.06,kaf[:,1].max()-c0[1]+.06,(on-arka)/2*1.04]); q=(H-c0)/r; ln=np.linalg.norm(q*np.array([1,1,1]),axis=1); u_=H[:,1]>c0[1]; H=np.where((u_&(ln>1))[:,None],c0+(H-c0)/ln[:,None].clip(1e-6),H)
        parca('sac','sac',m(H),v.F,v.U,v.uv,v.W,None,Y)
    # iskelet hizalama: kollar ve bacaklar duz asagi
    Jm={}; jn=lambda n: m(J[n][None])[0]; Jm['hip']=(jn('upperleg01.L____head')+jn('upperleg01.R____head'))/2+np.array([0,.02,0]); Jm['s1']=jn('spine05____head'); Jm['s2']=jn('spine03____head'); Jm['s3']=jn('spine01____head'); Jm['neck']=jn('neck01____head'); Jm['head']=jn('head____head'); uc={}
    for s,q in (('R','.L'),('L','.R')):
        for a,b in (('cl','clavicle'),('sh','upperarm01'),('ua','upperarm01'),('fa','lowerarm01'),('ha','wrist'),('th2','upperleg01'),('th','upperleg01'),('sn','lowerleg01'),('ft','foot')): Jm[a+s]=jn(b+q+'____head')
        Jm['to'+s]=jn('toe1-1'+q+'____head'); uc[s]=(jn('metacarpal2'+q+'____tail'),)
    AL={k:np.eye(3) for k in KE}; D=np.array([0,-1.,0])
    for s,sg in (('L',-1),('R',1)):
        AL['ua'+s]=rot(Jm['fa'+s]-Jm['ua'+s],D); d=AL['ua'+s]@(Jm['ha'+s]-Jm['fa'+s]); AL['fa'+s]=rot(d,D)@AL['ua'+s]; d=AL['fa'+s]@(uc[s][0]-Jm['ha'+s]); AL['ha'+s]=rot(d,np.array([-sg*.05,-1,.12]))@AL['fa'+s]
        AL['th'+s]=rot(Jm['sn'+s]-Jm['th'+s],D); d=AL['th'+s]@(Jm['ft'+s]-Jm['sn'+s]); AL['sn'+s]=rot(d,D)@AL['th'+s]
    B=[dict(ad=k,u=KI[PAR[k]] if PAR[k] else -1,y=((AL[PAR[k]] if PAR[k] else np.eye(3))@(Jm[k]-(Jm[PAR[k]] if PAR[k] else 0))).round(5).tolist(),j=Jm[k].round(5).tolist(),r=AL[k].round(6).reshape(-1).tolist()) for k in KE]
    OUT[ad]=dict(parca=Y,kemik=B,bas=dict(tepe=round(tepe-bas[1],4),en=round(en*.1,4),on=round(on*.1-bas[2],4),arka=round(arka*.1-bas[2],4),goz=(jn('eye.L____head')-bas).round(4).tolist()),boy=round(tepe,3)); print(ad,'boy',round(tepe,3),'ucgen',sum(len(base64.b64decode(p['i']))//6 for p in Y),{p['ad']:p['n'] for p in Y})

def sakal(tex,cik,g=.5,renk=(38,30,28),biyik=1.0,sac=0,boyut=2048):
    from PIL import ImageDraw
    im=Image.open(A+'textures/'+tex).convert('RGB').resize((boyut,boyut),Image.LANCZOS); s=lambda x,a,b: np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1)); x,y,z=np.abs(P0[:,0]),P0[:,1],P0[:,2]
    ust=6.80+.05*s(x,.2,.45)+.45*s(x,.52,.72); m=s(y,5.98,6.25)*(1-s(y,ust,ust+.16))*s(z,.30,.62); m*=np.where((x<.34)&(y>6.62),biyik,1); m*=1-np.exp(-((x/.33)**4+((y-6.575)/.115)**4)); m*=(WB[:,KI['head']]+WB[:,KI['neck']]>.5)
    if sac: h_=(WB[:,KI['head']]>.5); m2=np.maximum(s(y,7.85,8.0),s(y,7.0,7.2)*(1-s(z,.1,.4))*(x<.66))*h_; m=np.maximum(m,m2*1.9)
    L=Image.new('L',(boyut,boyut),0); d=ImageDraw.Draw(L)
    for q,u in zip(BF,BU):
        v=m[q].mean()
        if v>.01: d.polygon([(BUV[k][0]*boyut,(1-BUV[k][1])*boyut) for k in u],fill=min(255,int(255*v)))
    L=L.filter(ImageFilter.GaussianBlur(boyut/300)); a=np.asarray(L)/255.; rn=np.random.default_rng(3); n=np.asarray(Image.fromarray((rn.random((boyut,boyut))*255).astype('u1')).filter(ImageFilter.GaussianBlur(.8)))/255.; n=np.clip((n-.35)*3.2,0,1); k=(a*g*(.45+.75*n))[...,None]; q=np.asarray(im)*(1-k)+np.array(renk)*k; Image.fromarray(q.clip(0,255).astype('u1')).save(cik,quality=90)
def seyir():
    # dusuk cokgenli insan: iki duruş (kollar asagi / yukari)
    import fast_simplification as fs
    P=elkivir(govde(dict(irk={'caucasian':1},kas=.5,kilo=.6,boy=.5)),.3); v=vekil('body_proxy741'); V=v.fit(P); D=OUT['abd']['kemik']; J=eklem(P)
    zem=V[:,1].min(); V=(V-[0,zem,0])*.1; K={k['ad']:k for k in D}; own={}
    m=lambda n:(J[n]-[0,zem,0])*.1
    def poz(kol,dirsek,oneg):
        W=v.W; Q=np.zeros_like(V)
        for i,n in enumerate(KE):
            w=W[:,i:i+1]
            if w.max()<=0: continue
            R=np.eye(3); t=np.zeros(3); s=n[-1]; q={'L':'.R','R':'.L'}.get(s)
            if n[:2] in('sh','ua','fa','ha') and q:
                sg=1 if s=='R' else -1; ju,jf,jh=m('upperarm01'+q+'____head'),m('lowerarm01'+q+'____head'),m('wrist'+q+'____head'); a1=rot(jf-ju,np.array([sg*.04,-1,0])); a2=rot(a1@(jh-jf),np.array([0,-1.,0]))@a1
                Ru=aci(np.array([0,0,1.]),sg*kol)@aci(np.array([1.,0,0]),-oneg); Rh=aci(np.array([0,0,1.]),sg*kol*.5)
                U_=Ru@a1; F_=Ru@aci(np.array([1.,0,0]),-dirsek)@a2; pf=ju+U_@(jf-ju)
                if n[:2]=='sh': R=Rh@a1; t=ju-R@ju
                elif n[:2]=='ua': R=U_; t=ju-R@ju
                else: R=F_; t=pf-R@jf
            Q+=w*(V@R.T+t)
        return Q
    a,b=poz(.16,.25,.05),poz(2.72,.35,.15); tr=np.r_[v.F[:,[0,1,2]],v.F[:,[0,2,3]]]; tr=tr[(tr[:,0]!=tr[:,1])&(tr[:,1]!=tr[:,2])&(tr[:,0]!=tr[:,2])]; SS={}
    from scipy.spatial import cKDTree
    for ad,hedef in (('yakin',620),('uzak',140)):
        p,fc=fs.simplify(a.astype('f4'),tr.astype('u4'),target_count=hedef); _,ix=cKDTree(a).query(p); W=v.W[ix]; pb=b[ix]+(p-a[ix]); hd=m('head____head'); ey=m('eye.L____head'); reg=np.zeros(len(p)); h=W[:,KI['head']]+W[:,KI['neck']]; reg[h>.5]=2; reg[(h>.5)&((p[:,1]>ey[1]+.055)|((p[:,2]<hd[2]-.01)&(p[:,1]>hd[1]+.02)))]=1; kol=W[:,[KI[x+s] for x in('fa','ha') for s in 'LR']].sum(1); reg[kol>.6]=2; hy=m('upperleg01.L____head')[1]; reg[(kol<.5)&(h<.5)&(p[:,1]<hy+.03)]=3; reg[p[:,1]<.09]=1
        SS[ad]=dict(n=len(p),p=b64(p.astype('<f4')),b=b64(pb.astype('<f4')),r=b64(reg.astype('u1')),i=b64(fc.astype('<u2'))); print('seyirci',ad,len(p),len(fc))
    OUT['_seyirci']=SS
if __name__=='__main__':
    TT={'caucasian':1}
    pisir('abd',dict(irk={'caucasian':.75,'asian':.25},yas=.60,kas=.55,kilo=.66,boy=.55,oran=.55,bot='shoes05',sac='short04',baret=1,kasT='eyebrow009',ek={'nose/nose-scale-horiz-incr':.35,'nose/nose-hump-incr':.4,'nose/nose-volume-incr':.35,'cheek/@cheek-volume-incr':.5,'head/head-round':.4,'ears/@ear-wing-incr':.4,'neck/neck-scale-horiz-incr':.2}))
    pisir('f1',dict(irk={'caucasian':1},yas=.52,kas=.68,kilo=.42,boy=.48,oran=.8,bot='shoes05',sac='short02',kasT='eyebrow006',ek={'head/head-square':.5,'chin/chin-width-incr':.4,'chin/chin-prominent-incr':.3}))
    pisir('f2',dict(irk={'african':.75,'caucasian':.25},yas=.53,kas=.72,kilo=.45,boy=.5,oran=.8,bot='shoes05',sac='short04',kasT='eyebrow012',ek={'head/head-oval':.4}))
    pisir('f3',dict(irk={'caucasian':.6,'asian':.4},yas=.55,kas=.6,kilo=.5,boy=.5,oran=.7,bot='shoes05',sac='short01',kasT='eyebrow006',ek={'head/head-rectangular':.5,'nose/nose-scale-depth-incr':.4,'chin/chin-height-incr':.3}))
    pisir('hk',dict(irk={'caucasian':1},yas=.68,kas=.5,kilo=.58,boy=.5,oran=.6,bot='shoes05',sac='short04',kasT='eyebrow012',ek={'nose/nose-scale-vert-incr':.4,'head/head-rectangular':.5}))
    pisir('hc',dict(irk={'caucasian':1},yas=.78,kas=.45,kilo=.72,boy=.5,oran=.5,takim='male_elegantsuit01',bot='shoes05',sac='short04',kasT='eyebrow012',ek={'head/head-fat-incr':.4,'nose/nose-hump-incr':.5,'nose/nose-scale-horiz-incr':.3}))
    seyir()
    import concurrent.futures as cf
    with cf.ProcessPoolExecutor(4) as ex: [x.result() for x in [ex.submit(sakal,'skin_middleage_caucasian_male.jpg','ten_a.jpg',.62,sac=1),ex.submit(sakal,'skin_young_caucasian_male.jpg','ten_f1.jpg',.38,(60,44,36)),ex.submit(sakal,'skin_young_african_male.jpg','ten_f2.jpg',.45),ex.submit(sakal,'skin_young_caucasian_male2.jpg','ten_f3.jpg',.75),ex.submit(sakal,'skin_middleage_caucasian_male.jpg','ten_hk.jpg',.42,(90,86,84)),ex.submit(sakal,'skin_old_caucasian_male.jpg','ten_hc.jpg',.5,(150,146,142),1.6)]]
    json.dump(OUT,open('insan_test.json','w'))
