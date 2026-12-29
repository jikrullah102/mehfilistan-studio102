window.FILM={W:1920,H:1080,fov:30,bgx:-4,end:{x:190,y:95,s:.395}};document.body.className='land';document.body.style.cssText='--w:1920px;--h:1080px';
const {T,S,V,B,$,P,cl,lerp,io,ex,so,rd,cam,ball,hop,setBall,spline,bn,pose,mkText,runText,ending,bgM,MA,AM,RE,CR,IN,bc}=await import('./lib.js');const {press,put}=await import('./press.js');
$('tg').innerHTML='ইভেন্টের A to Z,<br>এক ঠিকানায়';
const css=document.createElement('style');css.textContent=`#vf2{position:absolute;inset:0;opacity:0}#vf2 i{position:absolute;width:80px;height:80px;border:5px solid ${IN}}
#rec2{position:absolute;left:880px;top:840px;font:600 32px/1 Anek;display:flex;gap:14px;align-items:center;background:${IN};color:${CR};border-radius:34px;padding:15px 26px 10px}#rec2 b{width:20px;height:20px;border-radius:50%;background:${RE};margin-top:-5px}
.ph{position:absolute;width:560px;background:#fffaf0;padding:18px 18px 64px;box-shadow:0 22px 50px #5b2f1250;opacity:0}.ph img{display:block;width:524px;height:349px}`;document.head.append(css);
const N0=1.5,G=k=>`<b class=g>${k}</b>`;
const TX=mkText([
[-.3,1.5,{h:['অতিথিরা দেখেন',G('এই মুহূর্তটা')]}],[1.5,3,{h:['কিন্তু এর পেছনের',G('গল্পটা?')]}],[3.1,4.6,{h:['একটি সফল',G('ইভেন্টের'),'ভেতরের গল্প']}],
[4.6,5.8,{h:['শুরুটা তিনটি',G('প্রশ্ন দিয়ে')]}],[5.8,6.65,{h:[G('কতজন'),'আসবেন?']}],[6.65,7.5,{h:[G('কোথায়'),'বসবেন?']}],[7.5,8.5,{h:['কী মনে নিয়ে',G('ফিরবেন?')]}],
[8.5,11,{n:'০১',h:['স্টেজ','ডেকোরেশন'],p:['সুন্দর হলেই হয় না,',['শেষ সারি থেকেও দেখা যেতে হয়',9.5]]}],
[11,13.5,{n:'০২',h:['LED স্ক্রিন'],p:['যিনি সবচেয়ে দূরে বসেছেন,',['তাঁর কাছেও মঞ্চ থাকে স্পষ্ট',12]]}],
[13.5,17,{n:'০৩',h:['সাউন্ড','সিস্টেম'],p:['ভালো সাউন্ড মানে জোরে বাজানো নয়,',['সামনে আর পেছনে সমান স্পষ্ট শোনা',15]]}],
[17,21,{n:'০৪',h:['লাইটিং'],p:['একই মঞ্চ, শুধু আলো বদলান',['পুরো অনুভূতিটাই বদলে যায়!',19]]}],
[21,25,{n:'০৫',h:['ব্র্যান্ডিং'],p:['গেট থেকে মঞ্চ, এক রং, এক নকশা',['ঢুকেই বোঝা যায়, আয়োজনটা আপনার',23]]}],
[25,27.4,{n:'০৬',h:['মিডিয়া','কাভারেজ'],p:['আপনার ইভেন্টের খবর আমরা',['পত্রিকায় ও টিভিতে করিয়ে দিই',26.1]]}],
[27.4,29.2,{n:'০৭',h:['ডকুমেন্টারি'],p:['ইভেন্ট একদিনের,',['স্মৃতি থেকে যায় বছরের পর বছর',28]]}],
[29.2,33,{n:'০৮',h:['ভলান্টিয়ার','সার্ভিস'],p:['পথ দেখানো, আসনে বসানো,',['প্রয়োজনে সবার পাশে থাকা',31]]}],
[33,35.4,{h:['স্টেজ থেকে','ভলান্টিয়ার,',G('এক ঠিকানায়')]}],[35.4,38,{h:['আয়োজন আমাদের,',G('আনন্দ আপনার')]}]],760,104,108);
// schedules (seconds). Intro uses its own fast build, played backwards.
const I={stage:.4,truss:1,led:1.6,spk:2.1,beams:2,carpet:2.6,flags:2.9,jib:3,chairs:3.4,confetti:4.6,confLoop:4.2},IEND=5.6;
const s=k=>k*B,D={bp:s(4.7),bpSlow:2.6,bpEnd:s(8.7),stage:s(8.5),truss:s(9.05),lastRow:s(9.45),led:s(11.05),spk:s(13.5),ringDur:2.4,ringFar:24,ringEnd:s(17),beams:s(17),carpet:s(21.05),flags:s(21.5),gate:s(22.3),gateEnd:s(25.7),jib:s(25.1),chairs:s(29.3),chairSlow:2.6,confetti:s(35.4),confLoop:0};
const K=spline([[0,3.5,5.5,37,0,5.4,2],[1.5,-2,6,37,0,5.4,3],[3,0,5,34,0,5,2],[4.4,0,7,33,0,4.6,2],[5.7,0,27,45,0,3.4,4.5],[7.4,3,30,44,0,3,5],[8.6,-5,8,33,0,5.6,0],[9.7,3,4.6,41,0,5.4,1],[10.8,1.5,3.6,40,0,5.3,0],[12,0,4,30,0,6.3,-1],[13.4,-6,5.5,31,0,6.6,0],[15.2,-20,9.5,31,-.5,5.4,6],[16.8,-6,7,31,0,6.4,1],[19,4,4.6,29,0,6.2,0],[21,0,7.5,34,0,5.6,2],[22.3,-3,8,39,0,5.4,6],[23.4,0,4.6,56,0,5.2,15],[24.4,0,4,46,0,5,10],[25.4,0,4.3,28,0,5.6,0],[26.6,3,5.6,30,.6,5.8,1],[29,-2,8,34,0,5,3],[31,-5,13,36,0,3.6,6],[33,0,9,40,0,5,4],[35.4,4,6,38,0,5.8,3],[38,0,5.4,39,0,5.8,3],[42,0,5.4,39,0,5.8,3]]);
const c=(r,k)=>[(k<4?-1:1)*(2.05+(k%4)*.95),1.15,7+r*1.25];
const W=[[0,0,.6,14,0],[1.5,0,.6,14,0],[2.9,0,.6,14,0],[3.02,0,.55,10,2.5],[3.3,0,.55,10,1],[4.6,0,.55,10,0],[5,-6.3,.55,3.4,2],[5.5,6.3,.55,3.4,0],[5.8,0,.55,5.6,0],[6.1,-4,.55,10,2.6],[6.4,4,.55,14,2.6],[6.65,0,.55,16,1.6],[7,-3.4,.55,12,2],[7.5,3.4,.55,8,2],[8.2,0,.55,5,1.6],[8.5,0,.55,3.6,1.5],[8.75,0,1.77,2.2,5],[9,0,1.77,2.2,.8],[9.4,0,1.77,2.2,0],[9.75,-1,1.15,23.25,6],[9.95,-1,1.15,23.25,.7],[10.75,-1,1.15,23.25,0],[11.03,0,5.2,-1.2,3],[11.3,-.9,1.77,2.3,.5],[11.5,-.9,1.77,2.3,.7],[13.2,-.9,1.77,2.3,0],[13.5,-7,2.87,3.8,4],[13.8,7,2.87,3.8,5.5],[14,7,2.87,3.8,.8],[14.7,7,2.87,3.8,0],[15.2,1,1.15,23.25,6],[15.4,1,1.15,23.25,.7],[16.6,1,1.15,23.25,0],[17,0,11.95,.6,5],[17.2,0,11.95,.6,.7],[20.6,0,11.95,.6,0],[20.9,0,1.77,2.4,.6],[21.05,0,.6,5.6,1],[21.55,0,.6,21,0],[24.9,0,.6,21,0],[25.15,2.9,.55,8.6,5],[25.4,2.9,.55,8.6,1],[29,2.9,.55,8.6,0],[29.3,...c(0,3),3],...[[2,4],[4,3],[6,4],[8,3],[10,4],[12,3]].map(([r,k],i)=>[29.75+i*.42,...c(r,k),1.9]),[32.3,0,.6,19,2.2],[32.55,0,.6,19,.8],[37.62,0,.6,19,0]];
// photos of the finished venue, taken by this same scene at load
const snaps=[];{const r2=[[0,5,30,0,5.4,0,0],[3.2,3.4,22,-.4,4.4,0,1],[-3.4,3,11.5,1.2,3.5,0,0]];cam.aspect=1.5;const F={...I,confetti:3.2};for(const[i,q]of r2.entries()){pose({t:20,b:IEND,D:F,nt:i==1?1:0});ball.visible=false;cam.fov=34;cam.position.set(q[0],q[1],q[2]);cam.lookAt(q[3],q[4],q[5]);cam.updateProjectionMatrix();rd.setSize(1048,698);rd.render(S,cam);snaps.push(rd.domElement.toDataURL('image/jpeg',.93))}cam.aspect=1920/1080;cam.fov=30;rd.setSize(1920,1080);cam.updateProjectionMatrix();ball.visible=true}
$('vig').insertAdjacentHTML('afterend','<div id=scrim style="position:absolute;inset:0"></div>');$('extra').innerHTML=`<div id=vf2><i style="left:850px;top:150px;border-right:0;border-bottom:0"></i><i style="right:90px;top:150px;border-left:0;border-bottom:0"></i><i style="left:850px;bottom:130px;border-right:0;border-top:0"></i><i style="right:90px;bottom:130px;border-left:0;border-top:0"></i><div id=rec2><b></b><span id=tc2></span></div></div>`+snaps.map(x=>`<div class=ph><img src="${x}"></div>`).join('');
const PHS=[...document.querySelectorAll('.ph')],PP=[[930,150,-6],[1290,250,5],[1080,480,-2]];await Promise.all([...document.images].map(i=>i.decode()));
const PR=press($('extra'),document.images[1],[0,54,1048,590]);PR.veil.style.background=`linear-gradient(90deg,${CR}00 30%,${CR} 48%)`;
const mixc=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString();
const LOOK=[[bc,'#ffb45a'],[['#ff5a3c','#ff7a5a','#ff3f3c','#ffa07a'],'#ff5a3a'],[['#fff4dc','#ffe9c4','#fffaf0','#ffe2b0'],'#fff0d8']];
const E=38*B,TJ=37.62*B;window.DUR=111.9;
window.seek=t=>{const u=t/B;let nt=0,b=t,DD=D,pal=bc,wc='#ffb45a';
 if(u<3.02){DD=I;const k=cl((u-1.55)/1.35);b=u<1.55?IEND+t:lerp(IEND+1.55*B,0,k<.5?1.55*2*k*.5+0:lerp(.775,1,(k-.5)*2));if(u>=1.55){const kk=io(k);b=lerp(IEND+1.55*B,0,Math.pow(kk,.7))}nt=1-io(P(u,1.5,.45))}
 else{nt=io(P(u,17,.18))*(1-io(P(u,20.75,.35)))+io(P(u,33,.4));if(u>=17&&u<21){const p=(u-17.15)/1.25,i=cl(Math.floor(p),0,2),k=io(cl((p-i)*1.25/.22)),a=LOOK[Math.max(0,i-1)],c=LOOK[i];pal=c[0].map((x,j)=>mixc(a[0][j],x,k));wc=mixc(a[1],c[1],k)}}
 pose({t,b,D:DD,nt,pal,warmC:wc});if(u>=3.02&&u<4.6)V.visible=false;else V.visible=true;
 const w=hop(W,u);setBall(w);
 const v=K(u);cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);cam.setViewOffset(1920,1080,-415,u>4.6&&u<8.5?0:-20,1920,1080);
 const gb=u>22&&u<25.6;if(t<E)rd.render(S,cam);
 {const c=S.background;const q=c.getStyle().replace('rgb(','').replace(')','');$('scrim').style.background=`linear-gradient(90deg,rgba(${q},.97) 0,rgba(${q},.94) 34%,rgba(${q},.55) 43%,rgba(${q},0) 51%)`}
 runText(TX,t);
 const vf=P(u,27.45,.1)*(1-P(u,28.05,.08));$('vf2').style.opacity=vf;$('vf2').style.transform=`scale(${1.06-.06*ex(P(t,27.45*B,.8))})`;$('rec2').firstElementChild.style.opacity=(t%1)<.6?1:.2;$('tc2').textContent='REC '+bn(0,2)+':'+bn(Math.floor(Math.max(0,t-27.45*B)),2)+':'+bn(Math.floor(t*30%30),2);
 PHS.forEach((e,i)=>{const k=P(t,(28.02+i*.17)*B,.8),o=P(t,28.98*B+i*.06,.5),q=ex(k);e.style.opacity=k>0?Math.min(1,k*5)*(1-o):0;e.style.transform=`translate(${PP[i][0]+(1-q)*160}px,${PP[i][1]+(1-q)*420-o*o*260+Math.sin(t*.9+i)*5}px) rotate(${PP[i][2]+(1-q)*14}deg) scale(${1.12-.12*q})`});
 {const a=ex(P(t,25.12*B,.8)),m=io(P(u,25.95,.28)),v=ex(P(t,26.08*B,.8)),o=1-io(P(u,27.22,.16)),up=(1-o)*-90;PR.veil.style.opacity=.72*io(P(u,25.05,.2))*o;put(PR.paper,430,lerp(1140,832,m)+(1-a)*120,lerp(265,300,m)+(1-a)*900+up+Math.sin(t*.9)*4,lerp(-2,-5,m)+(1-a)*16,lerp(1.38,.97,m),a>0?o:0);PR.tv.style.zIndex=0;PR.paper.style.zIndex=1;put(PR.tv,596,1276+(1-v)*300,330+up+Math.sin(t*.9+2)*4,0,.85+.15*v,Math.min(1,v*2)*o);if(u>26&&u<27.5)PR.draw(t-26.08*B)}
 ending(t,TJ,E,W[W.length-1].slice(1,4))};
seek(0);window.ready=true;
