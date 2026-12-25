import sys,glob,numpy as np; from PIL import Image
f=sys.argv[1]; L=sorted(glob.glob(f+'/k/*.jpg')); p=None; C=[0.0]
for i,x in enumerate(L):
    im=Image.open(x); im.draft('RGB',(162,216)); a=np.asarray(im.convert('RGB').resize((36,48)),float)
    if p is not None and np.abs(a-p).mean()>26: C.append(round(int(x[-9:-4])/24,2))
    p=a
print(f,len(L),C)
