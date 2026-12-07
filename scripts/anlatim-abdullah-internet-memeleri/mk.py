exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,6,.6),(7,9,.4),(10,13,.3),(14,18,.3),(19,20,.7),(21,24,.4),(25,29,.3),(30,33,.7),(34,36,.4),(37,39,.3),(40,42,.3),(43,44,.7),(45,48,.4),(49,54,.3),(55,56,.4),(57,58,.7),(59,62,.4),(63,64,.5),(65,65,.6),(66,68,.7),(69,72,.4),(73,74,.5),(75,76,.5),(77,77,.8),(78,80,.4),(81,85,.8),(86,92,1.0),(93,97,.3)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (89,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
