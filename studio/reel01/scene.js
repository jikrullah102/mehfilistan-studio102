import * as T from 'three';
import {RoundedBoxGeometry as RBG} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Line2} from 'three/addons/lines/Line2.js';import {LineGeometry} from 'three/addons/lines/LineGeometry.js';import {LineMaterial} from 'three/addons/lines/LineMaterial.js';
const $=i=>document.getElementById(i),L=await (await fetch('../logo.json')).json();
await Promise.all([500,600,700,800].map(w=>document.fonts.load(w+' 100px Anek','মেহM')));
const B=60/88*4,CR='#EDE1C4',MA='#AB2C37',AM='#F9A41B',RE='#EF3C39',IN='#21110d',NIGHT='#34111a';
let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,io=k=>{k=cl(k);return k*k*k*(k*(k*6-15)+10)},ex=k=>{k=cl(k);return k>=1?1:1-Math.pow(2,-10*k)};
const so=k=>{k=cl(k);const c=1.05;return 1+(c+1)*(k-1)**3+c*(k-1)**2};// refined settle
const P=(t,s,d=.6)=>cl((t-s)/d);
const rd=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});rd.setSize(1080,1920);rd.toneMapping=T.NeutralToneMapping;rd.toneMappingExposure=1;rd.shadowMap.enabled=true;rd.shadowMap.type=T.VSMShadowMap;$('c').append(rd.domElement);
const S=new T.Scene();S.background=new T.Color(CR);const cam=new T.PerspectiveCamera(46,1080/1920,.5,300);
{const pg=new T.PMREMGenerator(rd);S.environment=pg.fromScene(new RoomEnvironment(),.04).texture}
const hemi=new T.HemisphereLight(0xfffaf0,0xe2c79a,1);S.add(hemi);
const sun=new T.DirectionalLight(0xfff0d8,2);sun.position.set(-15,30,27);sun.target.position.set(0,2,8);S.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-19,right:19,top:20,bottom:-20,near:2,far:80});sun.shadow.radius=4.5;sun.shadow.blurSamples=10;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
const warm=new T.PointLight(0xffb45a,0,40,1.5);warm.position.set(0,7.6,3.4);S.add(warm);const front=new T.SpotLight(0xffd9a0,0,60,.6,.9,1.2);front.position.set(0,13,46);front.target.position.set(0,5,26);S.add(front,front.target);const warm2=new T.PointLight(0xff9a50,0,40,1.4);warm2.position.set(0,8,16);S.add(warm2);
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.62,metalness:0,...o});
const mCream=mat('#f3e8cf'),mMar=mat(MA,{roughness:.5}),mGold=mat('#ffb537',{metalness:.5,roughness:.3}),mInk=mat('#2a1a16',{roughness:.42}),mAmb=mat(AM,{roughness:.5}),mRed=mat(RE,{roughness:.32});
const lit=o=>{o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}});return o};
const grp=(p=S)=>{const g=new T.Group();p.add(g);return g};
const box=(w,h,d,m,x=0,y=0,z=0,p=S,r=.03)=>{const b=new T.Mesh(r?new RBG(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)):new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
// logo helpers
const [LX,LY,LR]=L.circle,PT={};for(const n of['tag','maroon','amber','word','latin'])PT[n]=new Path2D(L[n].d);
const k3=.1/3;function lay(g,n,c){g.fillStyle=c;if(n=='red'){g.beginPath();g.arc(LX,LY,LR,0,7);g.fill();return}g.save();g.translate(0,L.h);g.scale(k3,-k3);g.fill(PT[n]);g.restore()}
const at=(g,x,y,s,f)=>{g.save();g.translate(x,y);g.scale(s,s);f();g.restore()};// place with logo-unit coords
const mark=(g,cx,cy,size,c)=>at(g,cx-1002*size/1150,cy-938*size/1150,size/1150,()=>{lay(g,'maroon',c[0]);lay(g,'amber',c[1]);lay(g,'red',c[2])});
const word=(g,cx,cy,w,c)=>at(g,cx-1002*w/1635,cy-1842*w/1635,w/1635,()=>lay(g,'word',c));
const ctex=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'),w,h);const x=new T.CanvasTexture(k);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return x};
const svgShapes=n=>{const inner=n=='red'?`<circle cx="${LX}" cy="${LY}" r="${LR}"/>`:`<path transform="${L.t.replace(/\(([^ )]+) ([^ )]+)\)/g,'($1,$2)')}" d="${L[n].d}"/>`;return new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg">${inner}</svg>`).paths.flatMap(p=>SVGLoader.createShapes(p))};
const solid=(n,size,ref,depth,m,cx,cy)=>{const g=new T.ExtrudeGeometry(svgShapes(n),{depth:depth*ref/size,bevelEnabled:false,curveSegments:10});const s=size/ref;g.translate(-cx,-cy,0);g.scale(s,-s,s);const ix=g.index;g.computeVertexNormals();const q=new T.Mesh(g,m);m.side=T.DoubleSide;q.castShadow=true;q.receiveShadow=false;return q};
// backdrop: giant tone-on-tone brand curves
const bgM=[];for(const [n,c,cn] of[['maroon','#e6d7b3','#3b141d'],['amber','#f2e3bd','#3c151e'],['red','#e9d4a8','#431821']]){const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{c:{value:new T.Color(c)}},vertexShader:'varying float h;void main(){vec4 w=modelMatrix*vec4(position,1.);h=w.y;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'uniform vec3 c;varying float h;void main(){gl_FragColor=vec4(c,smoothstep(1.,20.,h));\n#include <colorspace_fragment>\n}'});m.color=m.uniforms.c.value;const g=new T.ShapeGeometry(svgShapes(n),24);g.translate(-1002,-938,0);g.scale(.052,-.052,.052);const q=new T.Mesh(g,m);q.position.set(2,20,-46);S.add(q);bgM.push([m,new T.Color(c),new T.Color(cn)])}
// floor (shadow only => seamless cream)
const fl=new T.ShadowMaterial({color:0x5b2f12,opacity:.34});{const m=new T.Mesh(new T.PlaneGeometry(200,200),fl);m.rotation.x=-Math.PI/2;m.receiveShadow=true;S.add(m)}
const glowT=ctex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#fff');q.addColorStop(.2,'#ffffff90');q.addColorStop(.5,'#ffffff20');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,128,128)});
const glow=(c,s,x,y,z,p=S)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));q.scale.set(s,s,1);q.position.set(x,y,z);p.add(q);return q};
// pointed arch: concentric offsets stay perfectly parallel
const arch=(w,h,off=0,y0=0,n=26)=>{const r=w*.85,rise=Math.sqrt(r*r-(r-w/2)**2),s=h-rise,cx=r-w/2,ro=r+off,a1=Math.acos(cx/ro),p=[[-w/2-off,y0]];for(let i=0;i<=n;i++){const a=Math.PI-a1*i/n;p.push([cx+ro*Math.cos(a),s+ro*Math.sin(a)])}for(let i=n-1;i>=0;i--){const a=Math.PI-a1*i/n;p.push([-(cx+ro*Math.cos(a)),s+ro*Math.sin(a)])}p.push([w/2+off,y0]);return p};
const shp=(p,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));return s};
const ext=(s,d,m,z=0,p=S)=>{const q=new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2}),m);q.position.z=z;q.castShadow=q.receiveShadow=true;p.add(q);return q};
const trim=(pts,z,r,p,x=0)=>{const c=new T.CurvePath();for(let i=1;i<pts.length;i++)c.add(new T.LineCurve3(new T.Vector3(pts[i-1][0]+x,pts[i-1][1],z),new T.Vector3(pts[i][0]+x,pts[i][1],z)));const q=new T.Mesh(new T.TubeGeometry(c,220,r,8),mGold);q.castShadow=true;p.add(q)};
const pat=(bg,fg,lw=5)=>{const x=ctex(512,512,g=>{g.fillStyle=bg;g.fillRect(0,0,512,512);g.strokeStyle=fg;g.lineWidth=lw;for(let y=0;y<=512;y+=128)for(let q=0;q<=512;q+=128)for(const[r,a]of[[62,0],[62,Math.PI/4],[27,0],[27,Math.PI/4]]){g.save();g.translate(q,y);g.rotate(a);g.strokeRect(-r*.707,-r*.707,r*1.414,r*1.414);g.restore()}});x.wrapS=x.wrapT=T.RepeatWrapping;return x};
// blueprint
const bpM=new LineMaterial({color:MA,linewidth:4,transparent:true,toneMapped:false});bpM.resolution.set(1080,1920);const bpL=new LineMaterial({color:'#c98a3a',linewidth:2.5,transparent:true,toneMapped:false});bpL.resolution.set(1080,1920);const bp=[];
const seg=(a,b,n=24)=>Array.from({length:n},(_,i)=>a.map((v,j)=>lerp(v,b[j],i/n)));
const line=(q,m,d)=>{const p=q.flatMap((v,i)=>i<q.length-1?seg(v,q[i+1],Math.max(2,Math.round(60/q.length))):[v]);const g=new LineGeometry();g.setPositions(p.flat());const l=new Line2(g,m);S.add(l);bp.push([l,p.length-1,d])};const lp=(q,m,d)=>line([...q,q[0]],m,d);
for(const y of[.03,1.2])lp([[-6.3,y,3],[6.3,y,3],[6.3,y,-3],[-6.3,y,-3]],bpM,y/6);for(const x of[-6.3,6.3])line([[x,.03,3],[x,1.2,3]],bpM,.4);
line(arch(6,7.4).map(([x,y])=>[x,y+1.2,-2]),bpM,.35);line(arch(6,7.4,.7).map(([x,y])=>[x,y+1.2,-2]),bpL,.5);lp([[-6,1.2,-2],[-6,10.2,-2],[6,10.2,-2],[6,1.2,-2]],bpM,.45);for(const s of[-1,1])line(arch(1.7,5.6).map(([x,y])=>[x+s*4.7,y+2,-2]),bpL,.6);
line([[-1.3,.03,5],[-1.3,.03,26]],bpM,.3);line([[1.3,.03,5],[1.3,.03,26]],bpM,.3);
for(let r=0;r<7;r++)for(const s of[-1,1])lp([[s*2,.03,8+r*2.2],[s*6,.03,8+r*2.2],[s*6,.03,9+r*2.2],[s*2,.03,9+r*2.2]],bpL,.45+r*.05);
line([[-6.3,.03,6],[6.3,.03,6]],bpL,.55);for(const s of[-1,1])line([[s*6.3,.03,5.7],[s*6.3,.03,6.3]],bpL,.7);
// stage
const st=grp();box(12.6,1.16,6,mCream,0,.58,0,st,.04);box(12.64,.05,6.04,mGold,0,1.17,0,st,.02);box(12.5,.05,5.9,mMar,0,1.2,0,st,.02);box(12.64,.05,.06,mGold,0,.06,3,st,.02);
{const x=pat('#AB2C37','#c9504f',5);x.repeat.set(9,.62);const m=box(12.2,.78,.05,mat('#fff',{map:x}),0,.62,3.01,st,0)}
for(let i=0;i<4;i++){box(3.2,.3*(4-i),.5,mCream,0,.15*(4-i),3.28+i*.5,st,.03);box(3.2,.035,.07,mGold,0,.3*(4-i),3.52+i*.5,st,.015)}
const wall=grp();wall.position.set(0,1.2,-2.7);
{const px=pat('#f3e8cf','#e4d3ad',5);px.repeat.set(.42,.42);const side=x=>arch(1.7,5.6).map(([a,b])=>[a+x,b+.8]);
ext(shp([[-6,0],[-6,9],[6,9],[6,0]],[arch(6,7.4,.7,.001),side(-4.75),side(4.75)]),.5,mat('#fff',{map:px,roughness:.7}),0,wall);
ext(shp(arch(6,7.4,.7),[arch(6,7.4,0,.001)]),.85,mMar,0,wall);trim(arch(6,7.4),.9,.05,wall);trim(arch(6,7.4,.7),.9,.05,wall);trim(arch(6,7.4,.35),.9,.022,wall);
const mp=pat('#AB2C37','#c9504f',5);mp.repeat.set(.55,.55);for(const s of[-1,1]){const q=new T.Mesh(new T.ShapeGeometry(shp(side(s*4.75))),mat('#fff',{map:mp}));q.position.z=.12;q.receiveShadow=true;wall.add(q);trim(side(s*4.75),.54,.04,wall)}
box(12.2,.2,.75,mCream,0,9.08,.25,wall,.04);box(12.24,.05,.8,mGold,0,8.96,.25,wall,.02)}
const deco=grp();{const g=new T.IcosahedronGeometry(.17,2),cs=['#fff8ea',RE,AM,'#fff8ea',MA,'#f6d9a8'];for(const s of[-1,1])for(let i=0;i<34;i++){const m=new T.Mesh(g,mat(cs[i%6],{roughness:.8}));const a=R()*6.28,r=Math.sqrt(R());m.scale.setScalar(.7+R()*.9);m.position.set(s*(5+Math.cos(a)*r*1),1.35+(1-r)*.65,2+Math.sin(a)*r*.7);deco.add(m)}
box(1,1.15,.6,mCream,-2.7,1.8,1.7,deco,.05);box(1.2,.07,.75,mGold,-2.7,2.41,1.72,deco,.03);{const t=ctex(256,256,g=>mark(g,128,128,200,[MA,AM,RE])),q=new T.Mesh(new T.PlaneGeometry(.6,.6),new T.MeshStandardMaterial({map:t,transparent:true}));q.position.set(-2.7,1.85,2.01);deco.add(q)}
for(let i=0;i<3;i++){const x=.1+i*1.25;box(1.02,.36,.85,mCream,x,1.62,.5,deco,.12);box(1.02,1.05,.24,mCream,x,2.05,.1,deco,.11);for(const s of[-1,1])box(.14,.5,.85,mCream,x+s*.46,1.8,.5,deco,.06);for(const a of[-.4,.4])box(.05,.24,.05,mGold,x+a,1.34,.8,deco,.01)}}
// LED
const lc=document.createElement('canvas');lc.width=1024;lc.height=1229;const lg=lc.getContext('2d'),lT=new T.CanvasTexture(lc);lT.colorSpace=T.SRGBColorSpace;lT.anisotropy=8;
function LED(t){lg.fillStyle='#fffaf0';lg.fillRect(0,0,1024,1229);lg.save();lg.globalAlpha=.07;lg.translate(512,600);lg.rotate(Math.sin(t*.5)*.12);mark(lg,0,0,1750+60*Math.sin(t*1.1),[MA,AM,RE]);lg.restore();const a=ex(P(t,3*B+.75,.8)),b=ex(P(t,3*B+1,.9)),pu=1+.05*Math.max(0,1-((t/(B/4))%1)*2.4);
 lg.save();lg.globalAlpha=a;mark(lg,512,560+40*(1-a),430,[MA,AM,'#0000']);at(lg,512-1002*430/1150,560+40*(1-a)-938*430/1150,430/1150,()=>{lg.fillStyle=RE;lg.beginPath();lg.arc(LX,LY,LR*pu,0,7);lg.fill()});lg.restore();
 lg.save();lg.beginPath();lg.rect(512-400*b,800,800*b,400);lg.clip();word(lg,512,890,700,IN);at(lg,512-1002*700/1635,975-2058*700/1635,700/1635,()=>lay(lg,'latin',IN));lg.restore();lT.needsUpdate=true}
const tiles=[],lM=new T.MeshBasicMaterial({map:lT,toneMapped:false}),NX=5,NY=6,LW=6.25,LH=7.5;for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const g=new T.BoxGeometry(LW/NX,LH/NY,.08),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i))/NX,(y+u.getY(i))/NY);const h=grp(),m=new T.Mesh(g,lM);h.add(m);h.position.set((x+.5)/NX*LW-LW/2,1.22+(y+.5)/NY*LH,-2.62);tiles.push([h,Math.hypot(x-2,(y-2.6)*.9)*.11])}
// truss
const tr=grp(),mT=mat('#3a2620',{metalness:.55,roughness:.38});const truss=(len,hz)=>{const g=grp(tr),w=.4;for(const a of[-1,1])for(const b of[-1,1])box(.065,len,.065,mT,a*w/2,len/2,b*w/2,g,0);const n=Math.round(len/.55);for(let i=0;i<n;i++)for(const f of[-1,1]){const d=box(.035,.66,.035,mT,0,(i+.5)*len/n,f*w/2,g,0);d.rotation.z=(i%2?1:-1)*.62;const e=box(.035,.66,.035,mT,f*w/2,(i+.5)*len/n,0,g,0);e.rotation.x=(i%2?1:-1)*.62}if(hz)g.rotation.z=-Math.PI/2;else box(.9,.08,.9,mGold,0,.04,0,g,.02);return g};
const tl=truss(11.4),t2=truss(11.4),tt=truss(14.4,true);tl.position.set(-7,0,.6);t2.position.set(7,0,.6);
// speakers
const spk=[],rings=[];for(const s of[-1,1]){const g=grp();for(let i=0;i<7;i++){const b=grp(g);box(1.2,.46,.8,mInk,0,0,0,b,.05);box(1.04,.32,.04,mat('#5a4038',{roughness:.9}),0,0,.4,b,.01);box(.05,.32,.05,mGold,0,0,.42,b,.01);b.position.set(0,-i*.5,-i*i*.014);b.rotation.x=i*.05}box(1.3,.09,.6,mGold,0,.34,0,g,.02);g.position.set(s*6.35,9.6,1.4);spk.push(g);
 const w=grp();for(let i=0;i<2;i++){box(1.35,1.12,1,mInk,0,.57+i*1.15,0,w,.05);const c=new T.Mesh(new T.CylinderGeometry(.42,.42,.05,40),mat('#5a4038',{roughness:.8}));c.rotation.x=Math.PI/2;c.position.set(0,.57+i*1.15,.5);w.add(c);const k=new T.Mesh(new T.TorusGeometry(.42,.035,10,48),mGold);k.position.set(0,.57+i*1.15,.52);w.add(k)}w.position.set(s*7,0,3.8);spk.push(w);
 for(let i=0;i<4;i++){const r=new T.Mesh(new T.TorusGeometry(1,.022,8,80),new T.MeshBasicMaterial({color:i%2?AM:MA,transparent:true,depthWrite:false,toneMapped:false}));S.add(r);rings.push([r,s,i])}}
// moving heads
const beams=[],cg=new T.CylinderGeometry(.08,1.35,20,24,1,true);cg.translate(0,-10,0);const bsh=c=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{c:{value:new T.Color(c)},a:{value:0}},vertexShader:'varying float y,f;void main(){y=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}',fragmentShader:'uniform vec3 c;uniform float a;varying float y,f;void main(){gl_FragColor=vec4(c,a*pow(y,1.7)*pow(f,1.8));}'});
const bc=['#ffb23e','#fff0cc','#ff6a4a','#ffd58a'];for(let i=0;i<8;i++){const g=grp();box(.34,.42,.34,mInk,0,-.05,0,g,.06);box(.3,.05,.3,mGold,0,-.27,0,g,.01);const b=new T.Mesh(cg,bsh(bc[i%4]));g.add(b);const q=glow(bc[i%4],1.7,0,-.3,.2,g);g.position.set(-5.4+i*1.543,10.72,.9);g.traverse(o=>{o.castShadow=o.receiveShadow=false});beams.push([g,b,q,i,0])}
for(let i=0;i<6;i++){const g=grp(),b=new T.Mesh(cg,bsh(bc[i%4]));g.add(b);const q=glow(bc[i%4],1.6,0,0,0,g);g.position.set((i<3?-1:1)*(6.8+(i%3)*.9),.4,-3-(i%3));beams.push([g,b,q,i,1])}
// carpet + flags
const carpet=box(2.6,.04,1,mat(MA,{roughness:.9}),0,.03,0,S,0),cd=[-1.24,1.24].map(x=>box(.07,.05,1,mGold,x,.035,0,S,0));
const flags=[],ft=[[MA,['#fff3d8',AM,'#fff3d8'],'#fff3d8'],['#fff6e2',[MA,AM,RE],IN],[AM,[MA,'#fff3d8',MA],IN]].map(([b,m,w])=>ctex(320,1000,g=>{g.fillStyle=b;g.fillRect(0,0,320,1000);mark(g,160,190,190,m);g.save();g.translate(170,640);g.rotate(-Math.PI/2);word(g,0,0,540,w);g.restore();g.fillStyle=b==AM?MA:AM;g.fillRect(0,972,320,28)}));
for(let i=0;i<4;i++)for(const s of[-1,1]){const g=grp();const po=new T.Mesh(new T.CylinderGeometry(.04,.05,5.6,14),mGold);po.position.y=2.8;g.add(po);box(1.35,.05,.05,mGold,-s*.66,5.25,0,g,.02);const cb=new T.Mesh(new T.CylinderGeometry(.42,.46,.09,28),mInk);cb.position.y=.05;g.add(cb);const gm=new T.PlaneGeometry(1.2,3.75,8,16),x=ft[(i+(s>0?1:0))%3],m=new T.Mesh(gm,mat('#fff',{map:x,side:T.DoubleSide,roughness:.75}));m.position.set(-s*.72,3.34,0);g.add(m);lit(g);g.position.set(s*7.3,0,7.4+i*4.6);flags.push([g,m,i*.12,gm.attributes.position.array.slice()])}
// gate
const gate=grp();gate.position.z=26.5;{const px=pat('#f3e8cf','#e4d3ad',5);px.repeat.set(.42,.42);ext(shp([[-4.8,0],[-4.8,9.4],[4.8,9.4],[4.8,0]],[arch(6.2,7,.45,.001)]),.6,mat('#fff',{map:px}),0,gate);ext(shp(arch(6.2,7,.45),[arch(6.2,7,0,.001)]),.8,mMar,0,gate);trim(arch(6.2,7),.86,.05,gate);trim(arch(6.2,7,.45),.86,.045,gate);box(9.9,.16,.9,mMar,0,9.48,.3,gate,.04);box(9.94,.05,.95,mGold,0,9.38,.3,gate,.02);
 const q=solid('word',5.6,1635,.16,new T.MeshBasicMaterial({color:'#1c0e0b'}),1002,1842);q.position.set(0,8.35,.64);gate.add(q)}
// chairs
const N=14*8,ch=[],inst=[];{const G=(a,b,c,x,y,z,r)=>{const g=r?new RBG(a,b,c,2,r):new T.BoxGeometry(a,b,c).toNonIndexed();g.translate(x,y,z);return g.index?g.toNonIndexed():g};const legs=[];for(const x of[-.25,.25])for(const z of[-.23,.25])legs.push(G(.045,z>0?1.22:.5,.045,x,z>0?.61:.25,z));legs.push(G(.5,.045,.045,0,1.2,.25),G(.5,.035,.035,0,.2,-.23),G(.5,.035,.035,0,.2,.25));
 for(const[g,m]of[[mergeGeometries(legs),mGold],[mergeGeometries([G(.6,.13,.58,0,.53,0,.05),G(.47,.42,.07,0,.93,.25,.03)]),mCream],[G(.53,.17,.1,0,.93,.25,.04),mMar]]){const i=new T.InstancedMesh(g,m,N);i.frustumCulled=false;i.castShadow=i.receiveShadow=true;S.add(i);inst.push(i)}
 for(let r=0;r<14;r++)for(let k=0;k<8;k++){const s=k<4?-1:1;ch.push([s*(2.05+(k%4)*.95),7+r*1.25,r*.085+(k%4)*.03])}}
// jib
const jib=grp();for(const a of[.5,2.6,4.7]){const q=new T.Mesh(new T.CylinderGeometry(.035,.045,1.75,10),mInk);const h=new T.Group();q.position.y=-.87;h.add(q);h.position.y=1.75;h.rotation.set(Math.cos(a)*.42,0,Math.sin(a)*.42);jib.add(h)}box(.24,.5,.24,mGold,0,1.95,0,jib,.05);const arm=grp(jib);arm.position.y=2.25;box(5,.12,.12,mInk,-1.7,0,0,arm,.02);box(4.6,.03,.03,mGold,-1.7,.18,0,arm,0);box(.55,.45,.4,mMar,.95,0,0,arm,.06);const head=grp(arm);head.position.set(-4.2,0,0);box(.62,.55,1,mInk,0,-.42,0,head,.08);box(.3,.24,.5,mInk,0,0,.1,head,.05);for(const[r,z,m]of[[.23,-.7,mInk],[.25,-.92,mGold]]){const l=new T.Mesh(new T.CylinderGeometry(r,r,z==-.7?.45:.06,28),m);l.rotation.x=Math.PI/2;l.position.set(0,-.42,z);head.add(l)}lit(jib);jib.position.set(5.2,0,6.3);
// confetti
const CF=520,cfm=new T.InstancedMesh(new T.PlaneGeometry(.15,.24),new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false}),CF);cfm.frustumCulled=false;S.add(cfm);const cf=[];for(let i=0;i<CF;i++){const s=i%2?1:-1,front=i%6==0;cf.push([s*(front?4.4:6.5),front?1:1.5,front?28.5:4,-s*(.6+R()*5),(front?4:8)+R()*(front?4:7),(R()-.3)*(front?3:9),R()*6,R()*.6]);cfm.setColorAt(i,new T.Color([AM,RE,'#fff3d8',MA,'#ffd27a'][i%5]))}
// hero ball
const ball=new T.Mesh(new T.SphereGeometry(.55,48,32),mRed);ball.castShadow=true;S.add(ball);
const W=[[0,0,12,9],[.3,0,.55,9,0,'f'],[.52,0,.55,9,1.8],[.68,0,.55,9,.7],[1,-6.3,.55,3.4,2.2],[1.4,6.3,.55,3.4,0],[1.72,0,.55,5.6,0],[2,0,.55,3.8,2.4],[2.4,0,1.77,2.2,5],[2.62,0,1.77,2.2,.8],[2.78,0,1.77,2.2,0],[3,0,5.2,-1.2,.8],[3.3,-.9,1.77,2.3,.5],[3.5,-.9,1.77,2.3,.7],[3.74,-.9,1.77,2.3,0],[4,-7,2.87,3.8,4],[4.34,7,2.87,3.8,5.5],[4.55,7,2.87,3.8,.9],[4.74,7,2.87,3.8,.5],[5.03,0,11.95,.6,1.6],[5.25,0,11.95,.6,.7],[5.68,0,11.95,.6,0],[6,0,1.77,2.4,.6],[6.15,0,.6,5.6,1],[6.62,0,.6,21.5,0],[6.74,0,.6,21.5,0],[7,2.9,.55,8.6,4.5],[7.22,2.9,.55,8.6,1],[7.7,2.9,.55,8.6,0],[8,-2.05,1.15,7,3.5],[8.16,2.05,1.15,10.75,1.8],[8.32,-2.05,1.15,14.5,1.8],[8.48,2.05,1.15,18.25,1.8],[8.64,-2.05,1.15,22,1.8],[8.9,0,.6,20,2.4],[9.1,0,.6,20,.8],[10.62,0,.6,20,0]];
const bpos=t=>{const u=t/B;let i=0;while(i<W.length-2&&u>=W[i+1][0])i++;const a=W[i],b=W[i+1],k=cl((u-a[0])/(b[0]-a[0]));const roll=!b[4],e=b[5]=='f'?k*k:0,q=roll&&b[5]!='f'?io(k):k;return[lerp(a[1],b[1],q),b[5]=='f'?lerp(a[2],b[2],e):lerp(a[2],b[2],q)+4*(b[4]||0)*k*(1-k),lerp(a[3],b[3],q),b[4]?Math.max(0,1-(u-a[0])*B/.12):Math.max(0,1-(u-a[0])*B/.14)*(i>0&&a[4]?1:0)]};
// camera
const K=[[0,0,3,31,0,6.6,0],[1,0,5.4,32,0,6.2,0],[2,-4,5.4,30,0,7.5,0],[3,-1.5,5,26,0,8,-1],[4,4.2,5.2,28,.3,7.6,0],[5,2,4.6,31,0,8.1,0],[6,-3,8,33,0,6.9,2],[7,-1.5,7.4,33,.4,8.3,3],[8,0,12,35.5,0,7,4],[9,0,9,38,0,7.4,3],[9.8,0,5.4,44,0,8.8,3],[11.2,0,5,47.5,0,9.3,3],[13.2,0,5,48,0,9.3,3]].map(k=>[k[0]*B,...k.slice(1)]);
const cv=j=>t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],h=c[0]-b[0],k=cl((t-b[0])/h),m1=(c[j]-a[j])/(c[0]-a[0]||1)*h*.85,m2=(d[j]-b[j])/(d[0]-b[0]||1)*h*.85,k2=k*k,q=k2*k;return(2*q-3*k2+1)*b[j]+(q-2*k2+k)*m1+(-2*q+3*k2)*c[j]+(q-k2)*m2},px=[1,2,3,4,5,6].map(cv);
// text
const BN='০১২৩৪৫৬৭৮৯',bn=(n,l=2)=>String(n).padStart(l,'0').replace(/\d/g,d=>BN[d]);
const TX=[[-.3,1,['এই জায়গাটা এখন','<b class=g>একদম খালি!</b>']],[1,2,['এবার <b class=g>দেখুন</b>','কী হয়…']],[2,3,['স্টেজ ডেকোরেশন'],'প্রথম দেখাতেই মুগ্ধতা'],[3,4,['LED স্ক্রিন'],'শেষ সারি থেকেও স্পষ্ট'],[4,5,['সাউন্ড সিস্টেম'],'প্রতিটি কথা পৌঁছাবে সবার কানে'],[5,6,['লাইটিং'],'আলোয় বদলে যায় পুরো পরিবেশ'],[6,7,['ব্র্যান্ডিং'],'গেট থেকে মঞ্চ, সবখানে আপনার পরিচয়'],[7,8,['মিডিয়া কাভারেজ'],'আপনার খবর যাবে পত্রিকায় ও টিভিতে'],[8,9,['ভলান্টিয়ার সার্ভিস'],'অতিথির যত্নে প্রস্তুত একটি দল'],[9,11,['খালি জায়গা থেকে','<b class=g>জমজমাট আয়োজন!</b>']]].map(([a,b,h,p],i)=>{const d=document.createElement('div');d.className='t'+(p?'':' hook');d.innerHTML=(p?`<div class=m><span class=n>${bn(i-1)}</span></div>`:'')+`<h1>${h.map(x=>`<div class=m><span>${x}</span></div>`).join('')}</h1>`+(p?`<p class=m><span>${p}</span></p>`:'');$('txt').append(d);const h1=d.querySelector('h1');let fs=p?122:128;while([...h1.querySelectorAll('span')].some(s=>s.offsetWidth>930)){fs-=2;h1.style.fontSize=fs+'px'}return[d,a*B,b*B,[...d.querySelectorAll('.m>span')]]});
const sv=(n,c,id='')=>n=='red'?`<circle cx=${LX} cy=${LY} r=${LR} fill="${c}"/>`:`<g ${id}><path transform="${L.t}" d="${L[n].d}" fill="${c}"/></g>`;
$('lock').innerHTML=`<svg width=1080 height=84 style="overflow:visible"><rect id=pill x=310 y=-24 width=466 height=132 rx=30 fill="${CR}" /><g transform="translate(350 0) scale(${84/1150}) translate(-427 -363)">${sv('maroon',MA)+sv('amber',AM)+sv('red',RE)}</g><g id=lw transform="translate(458 18) scale(${280/1635}) translate(-185 -1710)">${sv('word','currentColor')}</g></svg>`;
const ES=.43;$('lg').innerHTML=`<svg width=${L.w*ES} height=${L.h*ES} viewBox="0 0 ${L.w} ${L.h}"><defs><clipPath id=k1><rect x=400 y=340 width=1200 height=1200 /></clipPath><clipPath id=k2><rect id=k2r x=150 y=1650 width=1700 height=460 /></clipPath></defs><g clip-path="url(#k1)">${sv('maroon',MA,'id=e1')+sv('amber',AM,'id=e2')}</g><g clip-path="url(#k2)">${sv('word',IN)+sv('latin',IN,'id=e4')}</g>${sv('tag',MA,'id=e5')}</svg>`;
const DX=80+LX*ES,DY=360+LY*ES,DR=LR*ES;
const M=new T.Object3D(),cA=new T.Color(CR),cB=new T.Color(NIGHT),tA=new T.Color(IN),tB=new T.Color('#fff0d2'),gA=new T.Color(MA),gB=new T.Color('#ffb63e'),v3=new T.Vector3(),mix=(a,b,k)=>'#'+a.clone().convertLinearToSRGB().lerp(b.clone().convertLinearToSRGB(),k).convertSRGBToLinear().getHexString();
const grow=(g,k,ax='all')=>{g.visible=k>0;const s=Math.max(.001,so(k));ax=='y'?g.scale.set(1,s,1):g.scale.setScalar(s)};
window.DUR=13.1*B;const {press,put}=await import('../press.js');let PR=null;
window.seek=t=>{const u=t/B,beat=1-((t/(B/4))%1);
 const E=11*B,ending=t>=E;$('end').style.display=ending?'block':'none';
 // night amount: lighting chapter + finale
 const nt=io(P(t,5.03*B,.45))*(1-io(P(t,5.92*B,.8)))+io(P(t,9.3*B,.9));
 const sky=mix(cA,cB,nt);S.background.set(sky);bgM.forEach(([m,a,b])=>m.color.copy(a).lerp(b,nt));fl.opacity=lerp(.34,.5,nt);S.environmentIntensity=lerp(.42,.13,nt);hemi.intensity=lerp(1.05,.28,nt);sun.intensity=lerp(2.1,.35,nt);warm.intensity=nt*85;front.intensity=nt*P(t,9*B,.3)*95;warm2.intensity=nt*90;
 const tc1=mix(tA,tB,nt),gc=mix(gA,gB,nt);$('txt').style.color=tc1;$('pill').style.opacity=nt;document.querySelectorAll('.g').forEach(e=>e.style.color=gc);$('vig').style.opacity=1-nt*.3;
 bpM.opacity=bpL.opacity=1-P(t,2.25*B,B*.7);bp.forEach(([l,n,d])=>{const k=io(P(t,1*B+d,1.25)),c=Math.floor(n*k);l.visible=c>0&&u<3;l.geometry.instanceCount=c});
 st.visible=u>=2;st.scale.y=Math.max(.001,so(P(t,2*B,.7)));{const k=P(t,2*B+.3,1);wall.visible=k>0;wall.scale.y=Math.max(.001,so(k))}grow(deco,P(t,2*B+1.25,.7));
 if(u>2.95&&!ending)LED(t);tiles.forEach(([h,d])=>{const k=ex(P(t,3*B+d,.8));h.visible=u>=3&&k>0;h.children[0].rotation.y=(1-k)*Math.PI*.5;h.children[0].scale.setScalar(Math.max(.001,k))});
 [tl,t2].forEach((g,i)=>grow(g,P(t,2*B+.9+i*.12,.8),'y'));tt.visible=u>2&&t>2*B+1.5;tr.traverse(o=>{o.castShadow=o.receiveShadow=false});tt.position.set(-7.2,lerp(24,11.2,ex(P(t,2*B+1.5,1.1))),.6);
 spk.forEach((g,i)=>{const s=i>1?.34*B:0,k=P(t,4*B+s,.7);g.visible=k>0;if(i%2==0)g.position.y=lerp(22,9.6,ex(P(t,4*B+s-.05,.95)));else grow(g,P(t,3.72*B+s*.5,.6))});
 rings.forEach(([r,s,i])=>{const q=(t-4*B-(s>0?.34*B:0)-.35)/1.36-i/4,k=((q%1)+1)%1;r.visible=q>0&&u<5;r.position.set(s*(6.35-k*2.4),8.2-k*1.5,2+k*9);r.scale.setScalar(.5+k*3.4);r.material.opacity=.8*(1-k)*Math.min(1,k*8)});
 beams.forEach(([g,b,q,i,up])=>{const on=P(t,5.03*B+.05+Math.abs(i-(up?2.5:3.5))*.07+up*.35,.18),k=on*nt;g.visible=up?k>.01:t>2*B+2.1;const w=t*.95+i*.8;if(up)g.rotation.set(Math.PI-.15,0,(i<3?-1:1)*(.12+.3*Math.sin(w*.8)));else g.rotation.set(-.45+.2*Math.sin(w*.9),0,.46*Math.sin(t*.95+(i-3.5)*.45));b.material.uniforms.a.value=k*(.5+.14*beat)*(up?.5:.62);b.visible=k>.01;q.material.opacity=k});
 {const k=t<6.15*B?0:cl((bpos(t)[2]-4.95)/16.55);const kk=u>=6.62?1:k;[carpet,...cd].forEach(o=>{o.visible=kk>.001;const z1=5.03+kk*21;o.scale.z=Math.max(.001,z1-5.03);o.position.z=(5.03+z1)/2})}
 flags.forEach(([g,m,d,o])=>{grow(g,P(t,6.2*B+d*1.4,.8),'y');const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=o[i*3],y=o[i*3+1];p.array[i*3+2]=.1*Math.sin(t*2.6+y*1.4+x*2+d*9)*(1.9-y)/3}p.needsUpdate=true;m.geometry.computeVertexNormals()});
 gate.visible=u>9.12;gate.position.y=lerp(-10.5,0,ex(P(t,9.12*B,1.5)));
 grow(jib,P(t,6.95*B,.8));arm.rotation.z=-.22+.15*Math.sin(t*1.1);arm.rotation.y=.3*Math.sin(t*.8)+.25;head.rotation.z=-arm.rotation.z;
 ch.forEach(([x,z,d],i)=>{const k=P(t,8*B+d,.6),s=k>0?Math.max(.001,so(k)):.0001;M.position.set(x,(1-ex(k))*1.2*(k>0),z);M.rotation.set(0,(1-ex(k))*.8,0);M.scale.setScalar(s);M.updateMatrix();inst.forEach(q=>q.setMatrixAt(i,M.matrix))});inst.forEach(q=>{q.visible=u>=8;q.instanceMatrix.needsUpdate=true});
 const c0=t-9.45*B;cfm.visible=c0>0;if(c0>0){cf.forEach((p,i)=>{const q=Math.max(0,c0-p[7]),e=(1-Math.exp(-1.4*q))/1.4;M.position.set(p[0]+p[3]*e*1.2+.3*Math.sin(q*3+i),Math.max(-1,p[1]+p[4]*e*1.3-.62*q*q),p[2]+p[5]*e);M.rotation.set(q*4+i,q*3+p[6],i);M.scale.setScalar(q>0?1:.0001);M.updateMatrix();cfm.setMatrixAt(i,M.matrix)});cfm.instanceMatrix.needsUpdate=true}
 const b=bpos(t),TJ=10.62*B;ball.visible=t<TJ;ball.position.set(b[0],b[1]-.12*b[3],b[2]);ball.scale.set(1+.16*b[3],1-.24*b[3],1+.16*b[3]);
 const v=px.map(f=>f(t));cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);if(!ending)rd.render(S,cam);
 TX.forEach(([d,a,e,sp])=>{const o=io(P(t,e-.26,.24));d.style.opacity=t>=a&&t<e?1-o:0;sp.forEach((s,i)=>{s.style.transform=`translateY(${(1-ex(P(t,a+.04+i*.09,.75)))*115}%)`});d.style.transform=`translateY(${-o*24}px)`});
 $('lock').style.opacity=1-P(t,10.8*B,.1);
 $('vf').style.opacity=0;$('vf').style.transform=`scale(${1.08-.08*ex(P(t,7*B+.1,.8))})`;$('rec').firstElementChild.style.opacity=(t%1)<.6?1:.2;$('tc').textContent='REC '+bn(0)+':'+bn(Math.floor(Math.max(0,t-7*B)))+':'+bn(Math.floor(t*30%30));
 if(PR){const a=ex(P(t,7*B+.08,.7)),v=ex(P(t,7*B+.75,.7)),o=1-io(P(t,8*B-.3,.28)),up=(1-o)*-120;PR.veil.style.opacity=.72*io(P(t,7*B,.35))*o;PR.paper.style.zIndex=0;PR.tv.style.zIndex=1;put(PR.paper,640,70,610+(1-a)*1300+up+Math.sin(t*1.1)*5,-4+(1-a)*14,1,a>0?o:0);put(PR.tv,700,330+(1-v)*500,1230+up+Math.sin(t*1.1+2)*5,2*(1-v),.85+.15*v,Math.min(1,v*2)*o);if(u>7&&u<8.1)PR.draw(t-7*B-.75)}
 // ball -> screen wipe -> logo circle
 const D=$('dot');D.style.display=t>=TJ?'block':'none';if(t>=TJ){v3.set(0,.6,20).project(cam);const x0=(v3.x+1)*540,y0=(1-v3.y)*960,r0=.55*960/Math.tan(23*Math.PI/180)/cam.position.distanceTo(ball.position);const k=P(t,TJ,E-TJ),kk=k*k*k,q=ex(P(t,E,1.15));let x,y,r;if(!ending){x=lerp(x0,540,io(k));y=lerp(y0,960,io(k))-260*4*k*(1-k)*.6;r=lerp(r0,1180,kk)}else{x=lerp(540,DX,q);y=lerp(960,DY,q);r=lerp(1180,DR,q);if(q>=.999)r=DR*(1+.035*Math.max(0,Math.sin((t-E-1.15)*4.6))*0)}D.style.transform=`translate(${x}px,${y}px) scale(${r/100})`}
 if(ending){const e=t-E,k=(d,l=.9)=>ex(P(e,d,l)),a=1-k(.3,1.1);$('e1').setAttribute('transform',`translate(${-1250*a} ${1250*a*0})`);$('e2').setAttribute('transform',`translate(${900*(1-k(.45,1.1))} ${-900*(1-k(.45,1.1))})`);$('k2r').setAttribute('width',1700*k(.8,1.2));$('e5').style.opacity=k(1.15,.9);
  $('url').style.clipPath=`inset(0 0 ${100*(1-k(1.2,1.3))}% 0)`;const f=(el,d)=>{const q=k(d,.9);el.style.opacity=q;el.style.transform=`translateY(${(1-q)*44}px)`};f($('tg'),1.5);f($('cta'),1.75)}
};
seek(10.2*B);{const c=document.createElement('canvas');c.width=1080;c.height=1920;c.getContext('2d').drawImage(rd.domElement,0,0,1080,1920);PR=press(document.body.querySelector('#vf').parentNode,c,[0,872,1080,608]);PR.veil.style.background=`linear-gradient(180deg,${CR}00 26%,${CR} 38%)`}
seek(0);window.ready=true;
