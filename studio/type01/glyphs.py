# python3 glyphs.py : shapes each word with Anek Bangla and writes its letter clusters as outlines (words.json)
import uharfbuzz as hb, json, os
H=os.path.dirname(os.path.abspath(__file__))
face=hb.Face(hb.Blob.from_file_path(H+'/../fonts/AnekBangla.ttf'))
W={'stage':('স্টেজ',800,125),'led':('LED',800,125),'sound':('সাউন্ড',800,100),'light':('লাইটিং',700,110),
'brand':('ব্র্যান্ডিং',800,100),'media':('মিডিয়া',800,115),'docu':('ডকুমেন্টারি',800,90),'vol':('ভলান্টিয়ার',800,100)}
out={}
for k,(s,wg,wd) in W.items():
    f=hb.Font(face); f.set_variations({'wght':wg,'wdth':wd})
    b=hb.Buffer(); b.add_str(s); b.guess_segment_properties(); hb.shape(f,b)
    x=0; parts=[]; last=None; u=1000/face.upem
    for i,p in zip(b.glyph_infos,b.glyph_positions):
        nm=f.glyph_to_string(i.codepoint); ox,oy=x+p.x_offset,p.y_offset; d=[];bb=[9e9,9e9,-9e9,-9e9]; cons=[]
        P=lambda a,c:(round((a+ox)*u,1),round(-(c+oy)*u,1))
        def add(op,*q):
            pts=[P(*q[j:j+2]) for j in range(0,len(q),2)]
            if op=='M': cons.append([9e9,9e9,-9e9,-9e9])
            for a,c in pts:
                for B in (bb,cons[-1]): B[0]=min(B[0],a);B[1]=min(B[1],c);B[2]=max(B[2],a);B[3]=max(B[3],c)
            d.append(op+' '.join(f'{a} {c}' for a,c in pts))
        fn=hb.DrawFuncs()
        fn.set_move_to_func(lambda a,c,_:add('M',a,c)); fn.set_line_to_func(lambda a,c,_:add('L',a,c))
        fn.set_quadratic_to_func(lambda a,c,e,g,_:add('Q',a,c,e,g)); fn.set_cubic_to_func(lambda a,c,e,g,h,m,_:add('C',a,c,e,g,h,m)); fn.set_close_path_func(lambda _:d.append('Z'))
        f.draw_glyph(i.codepoint,fn)
        new = i.cluster!=last or ('nusvar' in nm.lower())
        g=dict(d=''.join(d),bb=bb,n=[nm],c=cons)
        if new: parts.append(g)
        elif d:
            q=parts[-1]; q['d']+=g['d']; q['n'].append(nm); q['c']+=cons
            q['bb']=[min(q['bb'][0],bb[0]),min(q['bb'][1],bb[1]),max(q['bb'][2],bb[2]),max(q['bb'][3],bb[3])]
        last=i.cluster; x+=p.x_advance
    out[k]={'w':round(x*u,1),'p':parts}
    print(k,out[k]['w'],[(p['n'],[round(v) for v in p['bb']]) for p in parts])
print([[round(v) for v in c] for c in out['brand']['p'][-1]['c']])
for w in out.values():
    for p in w['p']: p.pop('c');p.pop('n')
json.dump(out,open(H+'/words.json','w'))
