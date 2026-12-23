# doku paketleri -> img.js
import base64,io,sys
from PIL import Image,ImageOps,ImageFilter
T='../ger/pk_ara3d-data/package/assets/textures/'; O={}
def j(k,f,s,q=88,gri=False,png=False,ac=0):
    im=Image.open(T+f); im=im.convert('RGBA' if png else 'RGB').resize((s,s),Image.LANCZOS)
    if gri:
        g=ImageOps.autocontrast(im.convert('L')) if not png else im.convert('L')
        if ac: g=g.point(lambda v:min(255,int(ac+v*(255-ac)/255)))
        if png: r=Image.merge('RGBA',(g,g,g,im.getchannel('A')))
        else: r=g.convert('RGB')
        im=r.filter(ImageFilter.GaussianBlur(26)) if k=='bot' else r
    b=io.BytesIO(); im.save(b,'WEBP' if png else 'JPEG',quality=q); O[k]='data:image/%s;base64,'%('webp' if png else 'jpeg')+base64.b64encode(b.getvalue()).decode()
j('kumasN','outfit_male_casualsuit06_normal.jpg',1024,92); j('goz','eyes_brown.png',512); j('dis','teeth_teeth_base.png',512); j('bot','outfit_shoes05.jpg',1024,85,True,ac=60)
for i in ('009','006','012'): j('kas'+i,'eyebrows_eyebrow%s.png'%i,512,90,True,True,ac=150)
j('kirpik','eyelashes_eyelashes01.png',512,90,False,True)
for i in ('01','02','04'): j('sac'+i,'hair_short%s.png'%i,1024,88,True,True,ac=70)
T='../ger/'
for k,z in (('a',2048),('f1',1024),('f2',1024),('f3',1024),('hk',1024),('hc',1024)): j('ten_'+k,'ten_%s.jpg'%k,z,89)
T='../ger/pk_ara3d-data/package/assets/textures/'
j('takim1','outfit_male_elegantsuit01.jpg',1024,88)
open('img.js','w').write('const IMG={'+','.join('%s:"%s"'%x for x in O.items())+'};\n'); print({k:len(v)//1024 for k,v in O.items()})
