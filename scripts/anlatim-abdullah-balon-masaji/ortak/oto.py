# Otomatik zamanlama: python3 oto.py <klasör>  (conf.json: name,title,T,wav,key,open,end,small)
import json,sys,os,re,subprocess,shutil,glob
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); d=os.path.join(S,sys.argv[1]); os.chdir(d); c=json.load(open('conf.json'))
P='/root/.claude/projects/-home-user-video-s-k-t-r-c-/abc8bb06-98b3-5c7a-9c98-6a992a550409'
for f in ['stretch.py','caps.py','mix.py','stills.cjs','grid.py','head.js','p1.js','p2.js','reset.js','tail.js','build.py','mk.py']: shutil.copy(f'{S}/kl/{f}',f)
shutil.copy(glob.glob(P+'/tool-results/*'+c['wav']+'.wav')[0],'raw.wav')
words=None
def walk(o):
    global words
    if isinstance(o,str):
        if o.startswith('{"cost_usd"') and c['key'] in o and '"words"' in o: words=json.loads(o)['words']
    elif isinstance(o,dict): [walk(v) for v in o.values()]
    elif isinstance(o,list): [walk(v) for v in o]
for l in open(P+'.jsonl'):
    if c['key'] in l and 'start_ms' in l: walk(json.loads(l))
for _i,_w in enumerate(list(words)):
    if _w['text']==c.get('ayir'): m_=(_w['start_ms']+_w['end_ms']*2)//3; words[_i:_i+1]=[{'text':'','start_ms':_w['start_ms'],'end_ms':m_},{'text':'','start_ms':m_,'end_ms':_w['end_ms']}]
W=[[w['start_ms'],max(w['end_ms'],w['start_ms']+80)] for w in words]
for i in c.get('merge',[]): W[i][1]=W[i+1][1]; del W[i+1]
w=c['T'].split(); assert len(w)==len(W),(len(w),len(W),[x['text'] for x in words])
json.dump(W,open('tr.json','w')); json.dump(W,open('words_raw.json','w')); json.dump(w,open('wtext.json','w'),ensure_ascii=False)
F=[i for i,x in enumerate(w) if x.lower().startswith('osurdu')][0]
G=[];a=0
for i,x in enumerate(w):
    e=x[-1]
    if i==len(w)-1: G.append((a,i,1.0)); continue
    nq=w[i+1].startswith('"')
    if i==F: G.append((a,i,1.2)); a=i+1
    elif nq: G.append((a,i,.15)); a=i+1
    elif e in '.!': G.append((a,i,.4)); a=i+1
    elif e==':' : G.append((a,i,.1)); a=i+1
    elif e==',' and not w[a].startswith('"') and i-a>=2: G.append((a,i,.15)); a=i+1
m=open('mk.py').read(); m=re.sub(r'^G=.*$','G='+repr(G),m,flags=re.M); m=re.sub(r'for f in \(.*?\):',f'for f in ({F},):',m,1); open('mk.py','w').write(m)
s=open('stretch.py').read(); s=re.sub(r'^OS=.*$','OS={%d:0.8}'%F,s,flags=re.M); open('stretch.py','w').write(s)
k=open('caps.py').read(); k=k.replace(".replace('ABDULLAH OSURDU!','ABDULLAH OSSSSURDU 💨')",".replace('OSURDU!','OSSSSURDU 💨')"); open('caps.py','w').write(k)
o=subprocess.run(['python3','stretch.py'],capture_output=True,text=True,check=True).stdout; L=float(o.strip().split('\n')[-1].split()[0])
mm=open('mix.py').read(); mm=re.sub(r'min\(\d+,',f'min({int(L*1000)},',mm); open('mix.py','w').write(mm)
subprocess.run(['python3','mk.py'],check=True,capture_output=True); subprocess.run(['python3','caps.py'],check=True,capture_output=True)
ns={}; exec(open('words.py').read(),ns); W=ns['W']; GG=json.load(open('groups.json')); tm={}
for a,b,s,e in GG:
    for i in range(a,b+1): tm[i]=(round(s+(W[i][0]-W[a][0]+60)/1000,2))
FART=tm[F]; q=[g for g in GG if w[g[0]].startswith('"')][0]; ASH=round(q[3]+.12,2); 
K=dict(FART=FART,SAY=round(q[2],2),ASH=ASH,ENDC=round(ASH+1.45,2)); D=round(ASH+5.5,1)
cj=open('caps.js').read(); open('caps.js','w').write(cj+'\nconst '+', '.join(f'{x}={y}' for x,y in K.items())+'; const FARTS = [FART];')
b=open('build.py').read(); b=b.replace('? 43.8 :',f'? {D} :').replace('Kilot Adam Abdullah',c['title']).replace('abdullah-kilot-adam.html',c['name']+'.html'); open('build.py','w').write(b)
t=open('tail.js').read()
for x,y in [('ABDULLAH KİLOT<br>GİYDİ 🩲🦸💨',c['open']),('SÜPER KAHRAMAN ARKADAŞINA<br>GÖNDER 🦸🐈',c['end']),('kilot: pantolonun üstünde · pelerin: havlu · kedi: kurtuldu · yakıt: osuruk',c['small'])]: assert x in t; t=t.replace(x,y.replace("'","\\'"))
open('tail.js','w').write(t)
ex=c.get('sfx',[])
open('sfx.py','w').write(f"D='{S}/snd/'\nSFX="+repr([tuple(x) for x in ex]+[('dry-fart',FART,0,.37,1.0,.6,''),('dry-fart',round(FART+.55,2),0,.37,.8,.5,''),('vine-boom',FART+.08,0,1.3,.45,1,''),('huss-huss-huss-phonk',ASH,3.4,5.3,.85,1,'')]))
print(K,'DUR',D); print(' '.join(f'{w[i]}@{tm[i]}' for i in range(len(w))))
