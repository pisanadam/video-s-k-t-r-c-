exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,6,.4),(7,9,.9),(10,15,.8),(16,20,.4),(21,27,.5),(28,35,.5),(36,42,.5),(43,49,.6),(50,52,.3),(53,54,1.2),(55,59,.2),(60,64,.6),(65,68,.8),(69,78,.9),(79,86,.8),(87,92,.2),(93,97,.7),(98,107,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (54,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
