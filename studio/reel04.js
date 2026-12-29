// Three seating mistakes
window.FILM={W:1080,H:1920,fov:46,end:{x:80,y:360,s:.43}};document.body.style.cssText='--w:1080px;--h:1920px';
const {T,S,V,B,$,P,cl,lerp,io,ex,so,rd,cam,ball,hop,setBall,spline,bn,pose,mkText,runText,ending,inst,MA,AM,RE,grp}=await import('./lib.js');
$('tg').textContent='ইভেন্টের A to Z, এক ঠিকানায়';
const css=document.createElement('style');css.textContent=`.tag{display:inline-flex;align-items:center;gap:16px;border-radius:40px;padding:13px 30px 5px 14px;font:700 46px/1.2 Anek;color:#fff6e2;background:${MA}}.tag.ok{background:#2f7d57}.tag svg{width:50px;height:50px;margin-top:-8px}.t .n{margin-bottom:2px}`;document.head.append(css);
const X=n=>`<span class=tag><svg viewBox="0 0 50 50"><circle cx=25 cy=25 r=25 fill="#fff6e2"/><path d="M16 16L34 34M34 16L16 34" stroke="${MA}" stroke-width=6 stroke-linecap=round /></svg>ভুল ${bn(n)}</span>`,OK=`<span class="tag ok"><svg viewBox="0 0 50 50"><circle cx=25 cy=25 r=25 fill="#fff6e2"/><path d="M13 26l8 8 16-17" fill=none stroke="#2f7d57" stroke-width=6 stroke-linecap=round stroke-linejoin=round /></svg>সমাধান</span>`,G=k=>`<b class=g>${k}</b>`;
const TX=mkText([[-.3,1.4,{h:['চেয়ার বসাতে',G('এই ৩ ভুল?')]}],
[1.4,2.8,{n:X(1),h:['মাঝে পথ নেই'],p:['উঠতে গেলেই সবাইকে সরতে হয়']}],[2.8,4.3,{n:OK,h:['মাঝখানে পথ রাখুন'],p:['সবাই সহজে আসা-যাওয়া করবেন']}],
[4.3,5.7,{n:X(2),h:['সারি গায়ে গায়ে'],p:['পা রাখারও জায়গা থাকে না']}],[5.7,7.2,{n:OK,h:['সারিতে ফাঁক দিন'],p:['বসা, ওঠা, চলা, সবই আরামের']}],
[7.2,8.6,{n:X(3),h:['সব চেয়ার সোজা'],p:['পাশের অতিথিকে ঘাড় ঘুরিয়ে দেখতে হয়']}],[8.6,10,{n:OK,h:['মঞ্চের দিকে ঘোরান'],p:['সবার চোখ সোজা মঞ্চে']}],
[10,11,{h:['অতিথির আরাম,',G('আমাদের যত্ন')]}]],930,116,128);
const s=k=>k*B,D={stage:-99,truss:s(9.6),led:-99,spk:s(9.6),beams:s(10),carpet:s(3),flags:s(9.95),confetti:s(10.02)};
const top=[0,1.77,2.6],W=[[0,0,.55,19.5,0],[.35,0,.55,19.5,2],[.7,0,.55,19.5,1.6],[1.4,0,.55,19.5,0],[1.62,0,.55,16.4,0],[1.85,0,.55,18.6,.9],[2.15,0,.55,16.4,0],[2.4,0,.55,18.8,.9],[2.95,0,.55,18.8,0],[3.55,0,.6,5.8,0],[4,0,.6,5.8,0],[4.3,8.3,.55,12.3,4],[4.55,7.3,.55,12.3,0],[4.75,8.5,.55,12.3,.6],[5,7.3,.55,12.3,0],[5.2,8.6,.55,12.3,.6],[5.95,8.6,.55,12.75,0],[6.75,-8.6,.55,12.75,0],[7.2,...top,5],[7.4,...top,.8],[8.6,...top,0],[8.8,...top,1.8],[9.05,...top,1.2],[9.9,...top,0],[10.15,0,.6,16,4],[10.35,0,.6,16,1],[10.62,0,.6,16,0]];
const K=spline([[0,0,16,38,0,4.2,7],[1.4,2,18,37.5,0,4,8],[2.8,-1,20,36,0,4,8.5],[4.3,3,18,36,0,4,8.5],[5.6,8,16,37,0,3.6,9.5],[7.2,0,21,40,0,3.4,9.5],[8.6,0,24,38.5,0,3.4,9.5],[9.4,0,22,40,0,3.8,9],[10.2,0,14,44,0,7,5],[11,0,13,45,0,7.2,5],[13.2,0,13,45,0,7.2,5]]);
// gaze lines
const gz=[];for(let c=0;c<12;c++){const g=grp(S),m=new T.Mesh(new T.BoxGeometry(.07,.02,1).translate(0,0,-.5),new T.MeshBasicMaterial({color:RE,transparent:true,toneMapped:false}));g.add(m);gz.push([g,m,c])}
const M=new T.Object3D(),R=8,CC=12,cR=new T.Color('#EF3C39'),cG=new T.Color('#2f7d57');
const E=s(11),TJ=s(10.62);window.DUR=13.1*B;
window.seek=t=>{const u=t/B,nt=io(P(u,10,.25));pose({t,b:t,D,nt});
 const ai=c=>1.4*so(P(t,s(2.8)+Math.abs(c-5.5)*.03,.9)),tu=so(P(u,8.6,.4));
 const at=(r,c)=>{const sd=c<6?-1:1,x=(c-5.5)*.9+sd*ai(c),sp=lerp(.92,1.86,io(P(t,s(5.7)+r*.04,1))),z0=7.6+r*sp,z=z0-x*x*.03*tu,ry=Math.atan2(x,z0+1)*tu;return[x,z,ry]};
 inst.forEach(q=>q.visible=true);for(let i=0;i<112;i++){const r=Math.floor(i/CC),c=i%CC;if(r>=R){M.position.set(0,-50,0);M.scale.setScalar(.0001);M.rotation.set(0,0,0)}else{const[x,z,ry]=at(r,c),hit=c>4&&c<7&&r>5?Math.max(0,1-Math.min(...[1.62,2.15].map(a=>u>=a?(u-a)*B/.4:9)))*.07:0,k=so(P(t,-.3+r*.05,.5));M.position.set(x,0,z-hit*2);M.rotation.set(-hit*2,ry,0);M.scale.setScalar(Math.max(.001,k))}M.updateMatrix();inst.forEach(q=>q.setMatrixAt(i,M.matrix))}inst.forEach(q=>q.instanceMatrix.needsUpdate=true);
 gz.forEach(([g,m,c])=>{const[x,z,ry]=at(3,c),k=ex(P(t,s(7.45)+c*.03,.8))*(1-P(u,9.8,.12));g.visible=k>.01;const full=Math.hypot(x,z-3.3);g.position.set(x,1.35,z-.3);g.rotation.y=ry;m.scale.z=Math.max(.01,k*lerp(z-3.4,full-.4,tu));m.material.color.copy(cR).lerp(cG,cl(tu));m.material.opacity=.9});
 setBall(hop(W,u));const v=K(u);cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);cam.setViewOffset(1080,1920,0,-lerp(330,150,io(P(u,9.5,.5))),1080,1920);if(t<E)rd.render(S,cam);runText(TX,t);ending(t,TJ,E,W[W.length-1].slice(1,4))};
seek(0);window.ready=true;
