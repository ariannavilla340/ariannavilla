# Prepara el visor 3D de los envases a partir de los DISEÑOS PLANOS originales (frente y dorso).
# · silueta: se mide en el alfa del diseño plano (de ahí sale el perfil del envase)
# · atlas: frente | dorso, con el color extendido hacia afuera de la silueta (sin halo oscuro)
# · relieve: el contorno de la onda de la tapa, leído de la diferencia de tono del propio diseño
import json, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
SRC='public/img/p/koreia/360/'; OUT='public/img/p/koreia/env3d/'
prof={}
for n in ['gotas','tinta','mascara']:
    fr=Image.open(f'{SRC}envase-{n}-frente.webp').convert('RGBA'); bk=Image.open(f'{SRC}envase-{n}-dorso.webp').convert('RGBA')
    W,H=fr.size
    bk=bk.resize((W,H),Image.LANCZOS) if bk.size!=fr.size else bk
    a=np.array(fr)[:,:,3]
    hw=[]
    for y in range(H):
        xs=np.where(a[y]>127)[0]; hw.append(((xs[-1]-xs[0]+1)/2) if len(xs) else 0)
    hw=list(ndi.gaussian_filter1d(np.array(hw),2.5,mode='nearest')); hw[0]=min(hw[0],hw[1])
    # perfil: todas las filas de los bordes redondeados, cada 6 en el tramo recto
    ys=sorted(set(list(range(0,min(H,140)))+list(range(max(0,H-140),H))+list(range(0,H,6))+[H-1]))
    prof[n]={'w':W,'h':H,'pts':[[round(hw[y],1),y] for y in ys]}
    atl=Image.new('RGB',(W*2,H)); bump=np.full((H,W*2),128,np.uint8)
    for i,im in enumerate([fr,bk]):
        arr=np.array(im); m=ndi.binary_erosion(arr[:,:,3]>127,iterations=5)  # sin el trazo del contorno
        idx=ndi.distance_transform_edt(~m,return_distances=False,return_indices=True)
        rgb=arr[:,:,:3][idx[0],idx[1]]
        atl.paste(Image.fromarray(rgb),(i*W,0))
        # onda de la tapa: el diseño plano la dibuja con un tono apenas distinto del de la tapa
        lum=np.array(Image.fromarray(rgb).convert('L')).astype(float)
        cap=int(H*0.36); reg=lum[:cap]; mm=ndi.binary_erosion(m[:cap],iterations=6)
        vals=reg[mm]; vals=vals[vals<np.percentile(vals,100)] 
        h,e=np.histogram(vals,bins=256,range=(0,256)); order=np.argsort(-h)
        t1=order[0]; t2=next(k for k in order[1:] if abs(k-t1)>=3 and abs(k-t1)<60)
        big,small=(t1,t2) if h[t1]>=h[t2] else (t2,t1)
        thr=(t1+t2)/2.0
        wave=((reg<thr) if small<big else (reg>=thr))&mm&(np.abs(reg-small)<=np.abs(reg-big))
        wave=ndi.binary_opening(wave,iterations=1)
        w=ndi.gaussian_filter(wave.astype(float),2.0)
        b=(128+w*110).astype(np.uint8)
        bump[:cap,i*W:(i+1)*W]=b
        print(n,['front','back'][i],'wave px',int(wave.sum()),'of',int(mm.sum()))
    atl.save(f'{OUT}{n}.webp',quality=90,method=6)
    Image.fromarray(bump).save(f'{OUT}{n}-relieve.webp',quality=90)
json.dump(prof,open('src/data/proyectos/envases-perfil.json','w'),separators=(',',':'))
