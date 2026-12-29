// The event ends, the news begins: umbrellas, printing press, stacks, TV
window.FILM={W:1080,H:1920,fov:46,bgx:0,end:{x:108,y:360,s:.43}};document.body.style.cssText='--w:1080px;--h:1920px';
const {T,S,B,$,P,cl,lerp,io,ex,so,rd,cam,hop,setBall,mkText,runText,ending,grow}=await import('./lib.js');
const {scale,air,confetti,photo,umbrellas,pressMachine,stacks,tvTex,tvSet,paperTex,glide}=await import('./news.js');scale(true);$('tg').textContent='ইভেন্টের A to Z, এক ঠিকানায়';
const U=umbrellas(),ph=photo(1280,720,()=>{air(3,1);U.up(3,1);cam.position.set(-12,8,98);cam.lookAt(0,13,0)}),pt=paperTex(ph),PM=pressMachine(pt),ST=stacks(pt,7,9,7.6,9.2,34),tv=tvTex(ph),TV=tvSet(tv.x,34),cf=confetti([[-22,3,14],[22,3,14],[-8,3,22],[8,3,22]]),G=k=>`<b class=g>${k}</b>`;
const C=[2.6,5,7.3,9.5],TX=mkText([[-.3,1.3,{h:['ইভেন্ট',G('তো শেষ!')]}],[1.3,2.6,{h:['কিন্তু গল্পটা',G('এখন শুরু')]}],[C[0],C[1],{n:'রাতে',h:['ছাপাখানায়'],p:['ছবি আর তথ্য পৌঁছে গেছে']}],[C[1],C[2],{n:'ভোরে',h:['পত্রিকায়'],p:['আপনার খবর হাতে হাতে']}],[C[2],C[3],{n:'সকালে',h:['টিভির পর্দায়'],p:['দর্শক দেখছেন আপনার আয়োজন']}],[C[3],11,{h:['আপনার ইভেন্ট,',G('আজকের খবর!')]}]],930,122,128);
const SC=2,f0=[0,1.1,30],r1=[0,34.6,-9],tp=[0,28.4,-14],W=[[0,...f0,6],[.45,...f0,4],[.9,...f0,2],[1.3,...f0,0],[2.1,...f0,16],[2.6,...r1,2],[2.85,...r1,0],[4.7,...r1,12],[5,0,5.4,34,5],[5.3,0,5.4,24.8,5],[5.65,0,5.4,15.6,5],[6,0,5.4,6.4,5],[6.35,0,5.4,-2.8,0],[6.95,0,5.4,-2.8,14],[7.4,...tp,2],[7.65,...tp,1],[9.2,...tp,1.5],[9.5,...tp,3],[9.8,...tp,2],[10.62,...tp,0]];
const K=glide([[0,-8,7,98,0,13,0],[1.3,4,9,108,0,13,0],[2.45,0,16,110,0,14,0],[2.75,-18,24,82,0,20,0],[4.8,15,19,79,0,20,0],[5.1,0,40,78,0,4,12],[7.1,0,30,74,0,8,6],[7.6,-5,22,82,0,14,0],[9.4,4,20,84,0,14,0],[11,0,20,96,0,15,0],[13.2,0,20,96,0,15,0]]);
const E=11*B,TJ=10.62*B;window.DUR=13.1*B;
window.seek=t=>{const u=t/B,nt=u<5.3?1-io(P(u,4.8,.4)):io(P(u,9.5,.2));const pw=u<1.3?1:u<2.6?(1-io(P(u,1.3,.25))*.9):1;air(t,nt,'#ffb45a',u<2.6?pw:1);
 const a=u<2.62;U.show(a);if(a){const o=1-io(P(u,2.42,.2));U.up(t,nt,1-io(P(u,1.45,.85))*.75,pw);U.g.scale.setScalar(Math.max(.001,o));U.ch.m.scale.setScalar(Math.max(.001,o))}
 const pk=P(t,C[0]*B,.8),po=io(P(u,C[1]-.15,.15));grow(PM.g,pk*(po<1));if(po>0&&po<1)PM.g.scale.multiplyScalar(1-po);if(PM.g.visible)PM.up((t-C[0]*B)*13);
 ST.m.visible=u>=C[1];if(u>=C[1])ST.up(t-C[1]*B-.05);TV.position.set(0,lerp(-26,0,ex(P(t,C[2]*B,1.1))),-14);TV.visible=u>C[2];if(TV.visible)tv.draw(t-C[2]*B-.2);cf(u<1.6?t+2.2:t-9.55*B,u<1.6?5:0);
 setBall(hop(W,u),SC);const v=K(u);cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);cam.setViewOffset(1080,1920,0,-230,1080,1920);if(t<E)rd.render(S,cam);runText(TX,t);ending(t,TJ,E,tp,SC)};
seek(0);window.ready=true;
