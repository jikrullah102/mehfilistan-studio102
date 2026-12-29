import numpy as np,json,subprocess,re,tempfile,os
PBM=os.path.join(tempfile.mkdtemp(),"m.pbm")
from PIL import Image
im=Image.open('logo_stacked.png').convert('RGBA');bg=Image.new('RGBA',im.size,'white');bg.alpha_composite(im)
W,H=bg.size;S=3;a=np.asarray(bg.convert('RGB').resize((W*S,H*S),Image.LANCZOS)).astype(np.float32)
C=[(171,44,55),(249,164,27),(239,60,57),(0,0,0),(255,255,255)]
k=np.stack([((a-np.array(c,dtype=np.float32))**2).sum(2) for c in C]).argmin(0).astype(np.uint8);Y=np.arange(H*S)[:,None]/S;lum=a.mean(2)
mk=(Y>335)&(Y<1600)
def tr(m,box=False):
    ys,xs=np.where(m);bb=[float(v)/S for v in(xs.min(),ys.min(),xs.max()+1,ys.max()+1)]
    Image.fromarray(~m).convert('1').save(PBM)
    o=subprocess.run(['potrace','-b','svg','--flat','-t','200','-a','1.0','-O','0.6','-o','-',PBM],capture_output=True,text=True,check=True).stdout
    return {'d':' '.join(re.search(r'<path[^>]* d="([^"]+)"',o,re.S).group(1).split()),'bb':bb}
solid=(k!=4)&mk
L={'tag':tr((lum<175)&(Y<335)),'maroon':tr((k==0)&mk&(a[...,0]<205)),'amber':tr((k==1)&mk),'word':tr((lum<128)&(Y>1600)&(Y<1990)),'latin':tr((lum<128)&(Y>=1990))}
r=(k==2)&mk; ys,xs=np.where(r); 
cx,cy,rad=np.median(xs)/S,np.median(ys)/S,float(np.sqrt(r.sum()/np.pi)/S)
T=f'translate(0 {H}) scale({.1/S:.8f} {-.1/S:.8f})'
json.dump({'w':W,'h':H,'t':T,'circle':[float(cx),float(cy),rad],**L},open('logo.json','w'))
col={'tag':'#AB2C37','maroon':'#AB2C37','amber':'#F9A41B','word':'#000','latin':'#000'}
open('logo.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">'+''.join(f'<path id="{n}" fill="{col[n]}" transform="{T}" d="{p["d"]}"/>' for n,p in L.items())+f'<circle cx="{cx}" cy="{cy}" r="{rad}" fill="#EF3C39"/></svg>')
print({n:(len(p['d']),p['bb']) for n,p in L.items()},cx,cy,rad)
