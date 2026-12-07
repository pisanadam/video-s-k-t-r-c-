exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,5,.6),(6,7,.5),(8,9,.3),(10,15,.8),(16,17,.5),(18,20,.1),(21,24,.4),(25,27,.1),(28,29,.8),(30,31,.5),(32,37,.4),(38,40,.1),(41,42,.8),(43,45,.5),(46,49,.4),(50,52,.1),(53,56,.8),(57,58,.5),(59,61,.4),(62,65,.3),(66,70,.5),(71,76,.6),(77,80,.4),(81,83,.8),(84,85,.5),(86,87,.4),(88,93,.6),(94,100,.6),(101,105,.4)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (76,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
