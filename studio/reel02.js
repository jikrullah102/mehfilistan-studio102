window.FILM={W:1080,H:1920,fov:46,end:{x:80,y:360,s:.43}};document.body.style.cssText='--w:1080px;--h:1920px';
const {T,S,V,B,$,P,cl,lerp,io,ex,so,rd,cam,box,grp,mat,RBG,mInk,mGold,mRed,mark,word,ctex,ball,hop,setBall,spline,bn,pose,mkText,runText,ending,MA,AM,RE,CR,IN}=await import('./lib.js');
$('tg').textContent='ইভেন্টের A to Z, এক ঠিকানায়';
const css=document.createElement('style');css.textContent=`#chips{position:absolute;left:70px;right:70px;top:372px;display:grid;grid-template-columns:1fr 1fr;gap:16px 20px}
.chip{display:flex;align-items:center;gap:20px;height:78px;border-radius:39px;background:#fffaf0;padding:0 24px 0 12px;font:700 42px/1 Anek;color:${IN};box-shadow:0 6px 18px #7a4a2026;white-space:nowrap}
.chip svg{width:54px;height:54px;flex:none}.chip b{font-weight:700;padding-top:9px}`;document.head.append(css);
const names=['স্টেজ','LED স্ক্রিন','সাউন্ড','লাইটিং','ব্র্যান্ডিং','মিডিয়া কাভারেজ','ডকুমেন্টারি','ভলান্টিয়ার'];
$('extra').innerHTML=`<div id=chips>${names.map(n=>`<div class=chip><svg viewBox="0 0 54 54"><circle cx=27 cy=27 r=27 fill="${MA}"/><path d="M15 28l8 8 16-17" fill=none stroke="#fff6e2" stroke-width=6 stroke-linecap=round stroke-linejoin=round pathLength=1 stroke-dasharray=1 /></svg><b>${n}</b></div>`).join('')}</div>`;
const chips=[...document.querySelectorAll('.chip')],C=i=>6.85+i*.4;
const TX=mkText([[-.3,1.2,{h:['ইভেন্টের','<b class=g>আগের রাত…</b>']}],[1.2,2.7,{h:['একটার পর একটা','<b class=g>ফোন!</b>']}],[2.7,4.25,{h:['আটজন মানুষ,','<b class=g>আটটা প্রশ্ন!</b>']}],[4.42,5.3,{h:['আটজনকে নয়…']}],[5.3,6.5,{h:['শুধু <b class=g>একজনকে</b> বলুন']}],[9.95,11,{h:['আপনি অতিথি সামলান','<b class=g>আয়োজন আমরা দেখছি</b>']}]],930,122,128);
const TC=mkText([[6.55,9.95,{h:['একটা কলেই <b class=g>সব!</b>']}]],930,96,96);TC[0][0].style.top='248px';
// phone
const PW=7.2,PH=15,ph=grp(S);{const b=new T.Mesh(new RBG(PW,PH,.7,6,.34),mInk);const f=new T.Mesh(new RBG(PW+.1,PH+.1,.42,6,.2),mGold);for(const m of[b,f]){m.castShadow=m.receiveShadow=true;ph.add(m)}}
const sc=document.createElement('canvas');sc.width=720;sc.height=1536;const g=sc.getContext('2d'),sT=new T.CanvasTexture(sc);sT.colorSpace=T.SRGBColorSpace;sT.anisotropy=8;
{const w=PW-.42,h=PH-.42,r=.55,s=new T.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);const q=new T.ShapeGeometry(s,12),u=q.attributes.uv,p=q.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);
var scr=new T.Mesh(q,new T.MeshBasicMaterial({map:sT,toneMapped:false})),shc=new T.Mesh(q,new T.ShadowMaterial({color:0x5b2f12,opacity:.3}));scr.position.z=.352;shc.position.z=.356;shc.receiveShadow=true;ph.add(scr,shc)}
const Tx=(s,x,y,f,c,al='center')=>{g.font=f;g.fillStyle=c;g.textAlign=al;g.fillText(s,x,y)};
const who=[['ডেকোরেটর','ফুল কোন রঙের হবে?'],['সাউন্ড','জেনারেটর কোথায় রাখব?'],['লাইটিং','তার কতটুকু লাগবে?'],['LED','স্ক্রিনের সাইজ কত?'],['ব্যানার','লেখাটা আবার পাঠান'],['ক্যামেরা','ক্যামেরা কয়টা লাগবে?'],['ভিডিও','কার সাক্ষাৎকার নেব?'],['ভলান্টিয়ার','আমরা কয়টায় আসব?']];
const at=[.35,.85,1.35,1.8,2.2,2.55,2.88,3.18];
const phoneIcon=(x,y,s,c,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.strokeStyle=c;g.lineWidth=13;g.lineCap='butt';g.beginPath();g.arc(0,20,38,Math.PI*1.12,Math.PI*1.88);g.stroke();g.fillStyle=c;for(const a of[-1,1]){g.save();g.translate(a*36,12);g.rotate(a*.35);g.beginPath();g.roundRect(-13,-10,26,26,6);g.fill();g.restore()}g.restore()};
function screen(u,t){const n=at.filter(a=>u>=a).length,call=P(u,5.25,.18),ven=P(u,6.35,.35);
 if(call<1){const q=g.createLinearGradient(0,0,0,1536);q.addColorStop(0,'#4a1722');q.addColorStop(1,'#8f2430');g.fillStyle=q;g.fillRect(0,0,720,1536);g.save();g.globalAlpha=.13;mark(g,400,1000,1250,['#fff0d2',AM,RE]);g.restore();
  g.fillStyle='#ffe2a0';g.beginPath();g.arc(360,190,46,0,7);g.fill();g.fillStyle='#4f1924';g.beginPath();g.arc(380,178,40,0,7);g.fill();Tx('১১:৪৭',360,430,'700 190px Anek','#fff6e2');Tx('রাত, ইভেন্টের আর ১ দিন বাকি',360,510,'500 44px Anek','#f3d9b8');
  if(u<4.25){const w=who[Math.max(0,n-1)];g.fillStyle='#fffaf0';g.beginPath();g.roundRect(50,1130,620,300,60);g.fill();Tx(w[0],360,1215,'700 60px Anek',IN);Tx('কল করছেন…',360,1272,'500 38px Anek','#7a5a48');for(const[x,c,r]of[[230,MA,2.4],[490,'#2f8f5b',0]]){g.fillStyle=c;g.beginPath();g.arc(x,1350,50+(r?0:4*Math.sin(t*14)),0,7);g.fill();phoneIcon(x,1350,.62,'#fff',r?0:-2.3)}}}
 if(call>0){g.save();g.globalAlpha=call;g.beginPath();g.arc(360,768,call*900,0,7);g.clip();g.fillStyle='#fffaf0';g.fillRect(0,0,720,1536);mark(g,360,430,330,[MA,AM,RE]);word(g,360,730,540,IN);Tx('কল চলছে',360,860,'600 52px Anek',MA);Tx('০০:'+bn(Math.max(1,Math.floor((u-5.25)*B)+1),2),360,935,'500 48px Anek','#7a5a48');g.fillStyle=MA;g.beginPath();g.arc(360,1240,78,0,7);g.fill();phoneIcon(360,1240,.95,'#fff');g.restore()}
 if(ven>0){g.save();g.globalAlpha=ven;g.fillStyle='#efe3c7';g.fillRect(0,0,720,1536);g.strokeStyle='#dcc99c';g.lineWidth=3;for(let i=0;i<=720;i+=72){g.beginPath();g.moveTo(i,0);g.lineTo(i,1536);g.stroke()}for(let i=0;i<=1536;i+=72){g.beginPath();g.moveTo(0,i);g.lineTo(720,i);g.stroke()}g.restore()}sT.needsUpdate=true}
// message slabs
const slabs=who.map(([a,m],i)=>{const G=grp(S),b=new T.Mesh(new RBG(8.6,2.15,.3,5,.14),mat('#fffaf0',{roughness:.6}));b.castShadow=b.receiveShadow=true;G.add(b);const t=ctex(1290,322,g=>{const c=[MA,AM,RE][i%3];g.fillStyle=c;g.beginPath();g.arc(165,161,96,0,7);g.fill();g.fillStyle=c==AM?IN:'#fff6e2';g.textAlign='center';g.font='800 104px Anek';g.fillText(a=='LED'?'L':[...new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(a)][0].segment,165,200);g.textAlign='left';g.fillStyle=c==AM?'#a86400':MA;g.font='700 72px Anek';g.fillText(a,305,130);g.fillStyle=IN;let f=80;do{g.font=`600 ${f}px Anek`;f-=2}while(g.measureText(m).width>930);g.fillText(m,305,240)});const q=new T.Mesh(new T.PlaneGeometry(8.6,2.15),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));q.position.z=.155;G.add(q);
 return[G,(i%2?1:-1)*2.15,[11.7,9.6,7.5,5.4,3.3,10.6,6.4,4.3][i],i<5?1.6+i*.12:3.1+i*.1,(i%2?-1:1)*(.035+(i%3)*.02),(i%2?1:-1)]});
// ball counter
const nc=document.createElement('canvas');nc.width=nc.height=256;const ng=nc.getContext('2d'),nT=new T.CanvasTexture(nc);nT.colorSpace=T.SRGBColorSpace;const num=new T.Sprite(new T.SpriteMaterial({map:nT,transparent:true,toneMapped:false,depthTest:false}));num.renderOrder=9;S.add(num);let last=-1;
const F=.42,VZ=-12*F,vp=(x,y,z)=>[x*F,.72+y*F,z*F+VZ+.6],W=[[0,3.3,14.3,.9,0],[4.3,3.3,14.3,.9,0],[4.62,3.6,.55,3.4,0,'f'],[4.82,3.4,.55,3.4,1.5],[4.98,3.4,.55,3.4,.5],[5.25,0,4.2,1.1,3],[5.95,0,4.2,1.1,0],[6.25,4.4,.4,6,1.5],[6.5,4.4,.4,6,.8],...[[0,1.2,2.2],[0,1.2,2.6],[-6.9,2.3,3.8],[0,11.35,.6],[0,.1,12],[2.9,0,9],[-2.9,0,9],[0,.1,15]].map(([x,y,z],i)=>{const p=vp(x,y,z);return[C(i),p[0],p[1]+.26,p[2],i?2.2:3]}),[9.85,...(p=>[p[0],p[1]+.26,p[2]])(vp(0,.1,17)),1.2],[10.62,...(p=>[p[0],p[1]+.26,p[2]])(vp(0,.1,17)),0]];
const K=spline([[0,0,8,33,0,10.4,0],[1.2,1.5,8,32,0,10.3,0],[2.7,-1.5,8.4,31.5,0,10.3,0],[4.25,0,8,31,0,10.2,0],[5.2,0,8,31.5,0,10.2,0],[6.2,0,8.5,30,0,9.8,0],[7.1,3,11.5,20,0,4.4,-1.5],[8.4,-2.6,11,19.5,0,4.3,-1.5],[9.7,1.4,11.5,20.5,0,4.6,-1.5],[11,0,10.5,20,0,4.7,-1.5],[13.2,0,10.5,20,0,4.7,-1.5]]);
const D={stage:C(0)*B,truss:C(0)*B+.75,led:C(1)*B,spk:C(2)*B,beams:C(3)*B,carpet:C(4)*B,flags:C(4)*B+.3,jib:C(5)*B,chairs:C(7)*B,confetti:9.95*B,ringDur:.7,ringEnd:C(3)*B+.2};
V.scale.setScalar(F);V.position.set(0,.72,VZ+.6);
const E=11*B,TJ=10.62*B;window.DUR=13.1*B;
window.seek=t=>{const u=t/B,nt=io(P(u,C(3)-.02,.16))*(1-io(P(u,C(4)+.02,.22)))+io(P(u,9.95,.3));
 pose({t,b:t,D,nt});V.visible=u>6.6;
 const n=at.filter(a=>u>=a).length;screen(u,t);
 const la=at.filter(a=>u>=a).pop()??0,dt=(u-la)*B,shake=u<4.25?Math.exp(-dt*1.6)*1.0+.25:0,fl=io(P(u,6.0,.75));
 ph.rotation.set(-Math.PI/2*fl,0,(1-fl)*Math.sin(t*62)*.013*shake);ph.position.set((1-fl)*Math.sin(t*71)*.07*shake,lerp(7.58,.36,fl)+Math.sin(fl*Math.PI)*1.2,0);{const k=Math.max(0,1-(u-5.25)*B/.35)*(u>=5.25);ph.position.z=-.5*k*Math.sin(k*3)}
 slabs.forEach(([G,x,y,z,r,s],i)=>{const k=P(t,at[i]*B,.7),e=so(k),f=Math.max(0,t-4.3*B-i*.035);G.visible=k>0&&f<1.3;const q=k<1?1-ex(k):0;G.position.set(x+s*9*q+s*f*1.6,y-17*f*f+Math.sin(t*1.7+i)*.07,z+q*5+f*3);G.rotation.set(f*1.6,-s*.5*q,r+s*q*.3+s*f*1.1);G.scale.setScalar(Math.max(.01,.6+.4*e))});
 const b=hop(W,u),bs=u<4.3?(n?1.15+.12*n/2*1+.25*Math.max(0,1-dt/.3):.001):lerp(1.6,.48,io(P(u,5.9,.5)))*1;const sz=u<4.3?bs:u<5.9?lerp(1.6,1.25,P(u,4.3,.3)):lerp(1.25,.48,io(P(u,5.9,.45)));setBall([b[0],b[1]+(u>4.55&&u<5.25?.55*(sz-1):0),b[2],b[3]],Math.max(.001,sz));
 if(n!=last){last=n;ng.clearRect(0,0,256,256);ng.fillStyle='#fff';ng.font='800 190px Anek';ng.textAlign='center';ng.fillText(bn(n),128,198);nT.needsUpdate=true}num.visible=u<4.4&&n>0;num.position.set(ball.position.x,ball.position.y,ball.position.z+.6*sz);num.scale.setScalar(1.05*sz);
 const v=K(u);cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);if(t<E)rd.render(S,cam);
 runText(TX,t);runText(TC,t);const o=1-io(P(t,9.95*B-.26,.24));chips.forEach((c,i)=>{const k=P(t,C(i)*B,.55);c.style.opacity=Math.min(1,k*3)*o;c.style.transform=`translateY(${(1-ex(k))*30}px) scale(${.9+.1*so(k)})`;c.querySelector('path').style.strokeDashoffset=1-io(P(t,C(i)*B+.18,.35))});
 ending(t,TJ,E,W[W.length-1].slice(1,4),.48)};
seek(0);window.ready=true;
