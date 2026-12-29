// Three things news needs: a wall of TV screens
window.FILM={W:1080,H:1920,fov:46,bgx:0,end:{x:108,y:360,s:.43}};document.body.style.cssText='--w:1080px;--h:1920px';
const {T,S,B,$,P,cl,lerp,io,ex,so,rd,cam,ball,hop,setBall,mkText,runText,ending,ctex,box,grp,mCream,mMar,mGold,MA,AM,RE,IN,RBG,lit}=await import('./lib.js');
const N=await import('./news.js'),{scale,air,confetti,photo,folds,tvwall,clock,camera,glide,basic}=N;scale(true);$('tg').textContent='ইভেন্টের A to Z, এক ঠিকানায়';
const css=document.createElement('style');css.textContent='.t,.t.hook{top:1385px!important;bottom:auto!important}#low{position:absolute;left:0;right:0;bottom:0;height:780px}#fl{position:absolute;inset:0;background:#fffaf0;opacity:0}';document.head.append(css);$('vig').insertAdjacentHTML('afterend','<div id=low></div>');$('extra').innerHTML='<div id=fl></div>';
const F=folds();const ph=photo(1280,720,()=>{air(3,1);F.up(99,3,1);cam.position.set(-14,8,98);cam.lookAt(0,12,0)});F.show(false);
const W0=tvwall(ph),cf=confetti([[-26,3,12],[26,3,12],[-10,4,14],[10,4,14]]),G=k=>`<b class=g>${k}</b>`;
const C=[2.4,4.7,7,9.3],TX=mkText([[-.3,1.3,{h:['ইভেন্ট হলো,',G('খবর হলো না?')]}],[1.3,2.4,{h:['খবরে আসতে লাগে',G('৩টি জিনিস')]}],[C[0],C[1],{n:'১',h:['একটা স্পষ্ট গল্প'],p:['কেন এই আয়োজন, এক লাইনে বলুন']}],[C[1],C[2],{n:'২',h:['ভালো ছবি'],p:['মঞ্চ, মানুষ আর মুহূর্ত']}],[C[2],C[3],{n:'৩',h:['ঠিক সময়'],p:['দেরি হলে খবর পুরনো হয়ে যায়']}],[C[3],11,{h:['বাকিটা',G('আমাদের দায়িত্ব')]}]],930,122,128);
// giant props on a round plinth
const pl=grp(S);{const a=lit(new T.Mesh(new T.CylinderGeometry(8.5,9,1.2,72),mCream));a.position.y=.6;pl.add(a);const b=lit(new T.Mesh(new T.CylinderGeometry(7.6,7.6,.4,72),mMar));b.position.y=1.4;pl.add(b);for(const[r,y]of[[8.55,1.2],[7.62,1.6]]){const q=new T.Mesh(new T.TorusGeometry(r,.12,8,90),mGold);q.rotation.x=Math.PI/2;q.position.y=y;pl.add(q)}pl.position.set(0,2.4,12)}
const doc=grp(S),dt=ctex(1000,1250,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,1000,1250);g.fillStyle=MA;g.fillRect(0,0,1000,150);g.fillStyle='#fff6e2';g.textAlign='center';g.font='800 96px Anek';g.fillText('খবরের গল্প',500,112);g.fillStyle=IN;g.font='800 128px Anek';g.fillText('কেন এই',500,390);g.fillText('আয়োজন?',500,540);g.fillStyle=AM;g.fillRect(180,590,640,16);g.fillStyle='#cdbb95';for(let i=0;i<7;i++)g.fillRect(110,720+i*62,i==6?420:780,20)});{const b=lit(new T.Mesh(new RBG(12,15,.5,3,.2),mCream));doc.add(b);const p=new T.Mesh(new T.PlaneGeometry(11.7,14.6),basic({map:dt}));p.position.z=.27;doc.add(p)}
const cm=camera(),ck=clock(),PR=[[doc,C[0],C[1],1,12.3],[cm,C[1],C[2],1.45,9.6],[ck.g,C[2],C[3],1.5,11.5]];
const SC=1.9,fl=[0,1.05,31],W=[[0,...fl,5],[.45,...fl,4],[.9,...fl,3],[1.3,...fl,0],[1.7,...fl,3],[2.4,0,5.1,12,8],[2.75,0,21,12,0],[4.4,0,21,12,0],[4.7,-4.8,16.6,12,3],[4.95,-4.8,16.6,12,1],[6.7,-4.8,16.6,12,0],[7,0,20,12,4],[7.25,0,20,12,1],[9,0,20,12,0],[9.3,...fl,8],[9.6,...fl,4],[10,...fl,3],[10.62,...fl,0]];W[5]=[2.4,0,20.9,12,0];W[4]=[1.7,...fl,14];W.splice(6,1);
const K=glide([[0,-10,9,88,0,8,0],[1.3,4,11,96,0,8,0],[2.4,0,13,60,0,8.5,8],[3.6,-6,12,55,0,8.5,8],[4.7,0,13,58,0,8,8],[5.9,7,11,55,0,8,8],[7,0,13,58,0,8,8],[8.2,-6,14,55,0,8,8],[9.3,0,13,70,0,8,4],[11,0,14,98,0,8,0],[13.2,0,14,98,0,8,0]]);
const E=11*B,TJ=10.62*B;window.DUR=13.1*B;
window.seek=t=>{const u=t/B,nt=io(P(u,9.32,.2));air(t,nt);const on=u<1.3?-1:u<9.3?(t-1.3*B):99,dead=u<1.3;W0.up(t,nt,dead?-1:u<C[0]?-1:u>9.3?t-9.35*B:t-C[0]*B,u>9.3?1:.92);
 const pk=io(P(u,2.1,.3))*(1-io(P(u,9.15,.2)));pl.visible=pk>0;pl.scale.setScalar(Math.max(.001,pk));
 PR.forEach(([g,a,e,s,y],i)=>{const k=P(t,a*B+.02,.8),o=io(P(u,e-.14,.14));g.visible=k>0&&o<1;g.scale.setScalar(Math.max(.001,s*so(k)*(1-o)));g.position.set(0,y,12);g.rotation.y=(1-ex(k))*-1.6+Math.sin(t*.9+i)*.16});
 ck.set(8+io(P(u,7.2,1.9))*4);const f=[5.45,6.2].map(x=>u>=x?Math.max(0,1-(u-x)*B/.35):0);$('fl').style.opacity=t<E?Math.max(...f)*.85:0;cf(t-9.6*B);
 setBall(hop(W,u),SC);const v=K(u);cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);if(t<E)rd.render(S,cam);
 {const c=S.background.getStyle().replace('rgb(','').replace(')','');$('low').style.background=`linear-gradient(0deg,rgba(${c},1) 0,rgba(${c},.97) 66%,rgba(${c},0) 100%)`}$('pill').style.opacity=1;runText(TX,t);ending(t,TJ,E,fl,SC)};
seek(0);window.ready=true;
