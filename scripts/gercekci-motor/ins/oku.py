# MakeHuman (CC0) veri paketlerini okur
import gzip,json,struct,numpy as np
A=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../pk_ara3d-data/package/assets/'
TY=dict(Uint32Array='<u4',Float32Array='<f4',Uint8Array='u1',Uint16Array='<u2',Int16Array='<i2',Int8Array='i1',Int32Array='<i4')
def pack(f):
    b=gzip.decompress(open(A+f,'rb').read()); assert b[:4]==b'MHP1'; n=struct.unpack('<I',b[4:8])[0]; h=json.loads(b[8:8+n]); o=8+n
    return h['meta'],{a['name']:np.frombuffer(b,TY[a['type']],a['length'],o+a['offset']) for a in h['arrays']}
def hedefler():
    m,a=pack('targets.pack'); N=len(a['xlo']); D=np.zeros((N,3),np.float32)
    r=[(a[k+'lo'].astype(np.uint16)|(a[k+'hi'].astype(np.uint16)<<8)) for k in 'xyz']
    T={}
    for k,(s,n,sc) in m['targets'].items(): T[k]=(np.cumsum(a['idx'][s:s+n].astype(int)),np.stack([np.cumsum(q[s:s+n],dtype=np.uint16).astype(np.int16) for q in r],1)*sc)
    return T
