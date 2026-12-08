exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,6,.4),(7,12,.4),(13,19,1.0),(20,25,.8),(26,29,1.3),(30,34,.5),(35,36,.4),(37,39,1.4),(40,45,.2),(46,50,2.6),(51,55,.2),(56,62,1.2),(63,65,1.8),(66,72,.6),(73,81,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (39,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
