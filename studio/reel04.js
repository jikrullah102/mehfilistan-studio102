// Three seating mistakes: palace arcade and a full field of chairs
window.FILM={W:1080,H:1920,fov:46,end:{x:80,y:360,s:.43}};document.body.style.cssText='--w:1080px;--h:1920px';
const {T,S,V,B,$,P,cl,lerp,io,ex,so,rd,cam,ball,hop,setBall,spline,bn,pose,mkText,runText,ending,mat,MA,AM,RE,grp}=await import('./lib.js');const {palace,air,scale,confetti,seats}=await import('./grand.js');scale(true);
$('tg').textContent='ইভেন্টের A to Z, এক ঠিকানায়';
const css=document.createElement('style');css.textContent=`.tag{display:inline-flex;align-items:center;gap:16px;border-radius:40px;padding:13px 30px 5px 14px;font:700 46px/1.2 Anek;color:#fff6e2;background:${MA}}.tag.ok{background:#2f7d57}.tag svg{width:50px;height:50px;margin-top:-8px}.t .n{margin-bottom:2px}`;document.head.append(css);
const X=n=>`<span class=tag><svg viewBox="0 0 50 50"><circle cx=25 cy=25 r=25 fill="#fff6e2"/><path d="M16 16L34 34M34 16L16 34" stroke="${MA}" stroke-width=6 stroke-linecap=round /></svg>ভুল ${bn(n)}</span>`,OK=`<span class="tag ok"><svg viewBox="0 0 50 50"><circle cx=25 cy=25 r=25 fill="#fff6e2"/><path d="M13 26l8 8 16-17" fill=none stroke="#2f7d57" stroke-width=6 stroke-linecap=round stroke-linejoin=round /></svg>সমাধান</span>`,G=k=>`<b class=g>${k}</b>`;
const TX=mkText([[-.3,1.4,{h:['চেয়ার বসাতে',G('এই ৩ ভুল?')]}],
[1.4,2.8,{n:X(1),h:['মাঝে পথ নেই'],p:['উঠতে গেলেই সবাইকে সরতে হয়']}],[2.8,4.3,{n:OK,h:['মাঝখানে পথ রাখুন'],p:['সবাই সহজে আসা-যাওয়া করবেন']}],
[4.3,5.7,{n:X(2),h:['সারি গায়ে গায়ে'],p:['পা রাখারও জায়গা থাকে না']}],[5.7,7.2,{n:OK,h:['সারিতে ফাঁক দিন'],p:['বসা, ওঠা, চলা, সবই আরামের']}],
[7.2,8.6,{n:X(3),h:['সব চেয়ার সোজা'],p:['পাশের অতিথিকে ঘাড় ঘুরিয়ে দেখতে হয়']}],[8.6,10,{n:OK,h:['মঞ্চের দিকে ঘোরান'],p:['সবার চোখ সোজা মঞ্চে']}],
[10,11,{h:['অতিথির আরাম,',G('আমাদের যত্ন')]}]],930,116,128);
const s=k=>k*B,PAL=['#ffb23e','#fff0cc','#ff6a4a','#ffd58a'],F=palace(),CC=36,R=24,ch=seats(CC*R),cf=confetti([[-27,2,8],[27,2,8],[-12,3,6],[12,3,6]]),SC=2.6,b0=1.43;
const cp=new T.Mesh(new T.BoxGeometry(5,.06,1),mat(MA,{roughness:.9}));cp.position.y=.04;cp.receiveShadow=true;S.add(cp);
const top=[0,3.1,3.6],Z0=14,W=[[0,0,b0,49,0],[.35,0,b0,49,5],[.7,0,b0,49,4],[1.4,0,b0,49,0],[1.62,0,b0,41,0],[1.85,0,b0,46,2.4],[2.15,0,b0,41,0],[2.4,0,b0,47,2.4],[2.95,0,b0,47,0],[3.6,0,b0,12,0],[4,0,b0,12,0],[4.3,22,b0,25.5,9],[4.55,19.8,b0,25.5,0],[4.75,22.5,b0,25.5,1.6],[5,19.8,b0,25.5,0],[5.2,23,b0,25.5,1.6],[5.95,23,b0,28.6,0],[6.8,-23,b0,28.6,0],[7.2,...top,12],[7.4,...top,1.6],[8.6,...top,0],[8.8,...top,4],[9.05,...top,3],[9.9,...top,0],[10.15,0,b0,40,9],[10.35,0,b0,40,2],[10.62,0,b0,40,0]];
const K=spline([[0,-26,12,150,0,10,0],[.7,-6,26,128,0,8,8],[1.4,3,48,104,0,4,16],[2.8,-3,54,100,0,4,17],[4.3,10,46,92,4,3,18],[5.6,22,40,92,4,3,20],[7.2,2,60,112,0,2,20],[8.6,0,66,112,0,2,21],[9.4,0,48,122,0,6,14],[10.1,-8,16,140,0,14,0],[11,6,12,136,0,14,0],[13.2,6,12,136,0,14,0]].map(k=>k[0]>.5&&k[0]<9.6?[k[0],k[1]*1.35,3+(k[2]-3)*1.3,18+(k[3]-18)*1.42,...k.slice(4)]:k));
// gaze lines
const gz=[];for(let c=0;c<18;c++){const g=grp(S),m=new T.Mesh(new T.BoxGeometry(.2,.05,1).translate(0,0,-.5),new T.MeshBasicMaterial({color:RE,transparent:true,toneMapped:false}));g.add(m);gz.push([g,m,c*2+(c>8?1:0)])}
const cR=new T.Color('#EF3C39'),cG=new T.Color('#2f7d57'),E=s(11),TJ=s(10.62);window.DUR=13.1*B;
window.seek=t=>{const u=t/B,nt=io(P(u,10,.25));air(t,nt);F.up(99,t,nt,{pal:PAL,c:'#ffb45a',fb:t-s(9.7)});cf(t-s(10.05));
 const ai=c=>2.1*so(P(t,s(2.8)+Math.abs(c-17.5)*.012,.9)),tu=so(P(u,8.6,.45));
 const at=(r,c)=>{const x=(c-17.5)*1+(c<18?-1:1)*ai(c),sp=lerp(1,1.75,io(P(t,s(5.7)+r*.014,1))),z0=Z0+r*sp,z=z0-x*x*.012*tu;return[x,z,Math.atan2(x,z0+6)*tu]};
 for(let i=0;i<CC*R;i++){const r=Math.floor(i/CC),c=i%CC,[x,z,ry]=at(r,c),hit=Math.abs(c-17.5)<2.6&&r>R-4?Math.max(0,1-Math.min(...[1.62,2.15].map(a=>u>=a?(u-a)*B/.4:9)))*.13:0;ch.set(i,x,0,z-hit*2,ry,1,-hit*2)}ch.done();
 {const k=io(P(t,s(3),1.2));cp.visible=k>.001;cp.scale.z=Math.max(.01,k*52);cp.position.z=9+k*26}
 gz.forEach(([g,m,c])=>{const[x,z,ry]=at(5,c),k=ex(P(t,s(7.45)+Math.abs(c-17.5)*.015,.8))*(1-P(u,9.7,.12));g.visible=k>.01;const full=Math.hypot(x,z-5);g.position.set(x,1.6,z-.4);g.rotation.y=ry;m.scale.z=Math.max(.01,k*lerp(z-6,full-1,tu));m.material.color.copy(cR).lerp(cG,cl(tu))});
 setBall(hop(W,u),SC);const v=K(u);cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);cam.setViewOffset(1080,1920,0,-lerp(585,190,io(P(u,9.5,.6))),1080,1920);if(t<E)rd.render(S,cam);runText(TX,t);ending(t,TJ,E,W[W.length-1].slice(1,4),SC)};
seek(0);window.ready=true;
