exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,5,.6),(6,7,.4),(8,9,.8),(10,14,.6),(15,16,1.0),(17,20,1.0),(21,23,.6),(24,29,.4),(30,34,1.0),(35,37,.6),(38,40,.3),(41,42,1.0),(43,44,.6),(45,46,.3),(47,49,1.0),(50,52,.5),(53,55,.4),(56,58,1.2),(59,64,.8),(65,67,.3),(68,69,1.0),(70,72,.8),(73,76,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    if a<=16<=b: print('fart',round(t+(W[16][0]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
