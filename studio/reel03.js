// Same stage, three lights
window.FILM={W:1080,H:1920,fov:46,end:{x:80,y:360,s:.43}};document.body.style.cssText='--w:1080px;--h:1920px';
const {T,S,V,B,$,P,cl,lerp,io,ex,so,rd,cam,ball,hop,setBall,spline,bn,pose,mkText,runText,ending,bc,NIGHT}=await import('./lib.js');
$('tg').textContent='ইভেন্টের A to Z, এক ঠিকানায়';
const LOOK=[[bc,'#ffb45a'],[['#ff5a3c','#ff7a5a','#ff3f3c','#ffa07a'],'#ff5a3a'],[['#fff4dc','#ffe9c4','#fffaf0','#ffe2b0'],'#fff0d8']],NM=['সোনালি','লাল','সাদা'];
const css=document.createElement('style');css.textContent=`.bd{position:absolute;left:96px;height:84px;display:flex;align-items:center;gap:20px;background:#EDE1C4;color:#21110d;border-radius:42px;padding:0 34px 0 10px;font:700 46px/1 Anek;opacity:0}.bd i{font-style:normal;width:64px;height:64px;border-radius:50%;background:#AB2C37;color:#fff6e2;display:grid;place-items:center;font:800 44px/1 Anek;padding-top:8px}.bd b{padding-top:8px;font-weight:700}`;document.head.append(css);
const BY=[625,1010,1395],BH=370;$('extra').innerHTML=NM.map((n,i)=>`<div class=bd style="top:${BY[i]+BH-108}px"><i>${bn(i+1)}</i><b>${n}</b></div>`).join('');const bd=[...document.querySelectorAll('.bd')];
const G=k=>`<b class=g>${k}</b>`,C=[2.3,4.7,7.1,9.5];
const TX=mkText([[-.3,1.25,{h:['একই মঞ্চ,',G('তিন রকম আলো!')]}],[1.25,2.3,{h:['দেখুন কতটা',G('বদলে যায়…')]}],[C[0],C[1],{n:'১',h:['সোনালি আলো'],p:['উষ্ণ আর আপন']}],[C[1],C[2],{n:'২',h:['লাল আলো'],p:['উচ্ছ্বাস আর উদ্দীপনা']}],[C[2],C[3],{n:'৩',h:['সাদা আলো'],p:['পরিচ্ছন্ন আর মনোযোগী']}],[C[3],11,{h:['আপনার পছন্দ',G('কোনটা?')]}]],930,122,128);
const D=Object.fromEntries(['stage','truss','led','spk','beams','carpet','flags','chairs'].map(k=>[k,-99]));
const top=x=>[x,11.95,.6],W=[[0,0,1.77,2.6,0],[.3,0,1.77,2.6,1.6],[.6,0,1.77,2.6,1.2],[.9,0,1.77,2.6,.8],[1.8,0,1.77,2.6,0],[2.3,...top(-4.5),3.4],[2.5,...top(-4.5),.7],[4.3,...top(-4.5),0],[4.7,...top(0),2.4],[4.9,...top(0),.7],[6.7,...top(0),0],[7.1,...top(4.5),2.4],[7.3,...top(4.5),.7],[9.1,...top(4.5),0],[9.5,...top(0),2.4],[9.7,...top(0),.7],[11,...top(0),0]];
const K=spline([[0,-3,5,31,0,7.2,0],[1.3,2,4.6,29,0,7.4,0],[2.3,0,5,31,0,8.3,0],[3.5,-5,4.2,29,0,8.5,0],[4.7,-1,5,31,0,8.4,0],[5.9,5.5,3.6,29,0,8.5,0],[7.1,0,6,32,0,8.3,0],[8.3,0,9,34,0,7.8,1],[9.5,0,6,32,0,8.3,0],[13.2,0,6,31,0,7.2,0]]);
const mixc=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString(),E=11*B,TJ=10.62*B;window.DUR=13.1*B;
window.seek=t=>{const u=t/B,sp=u>=C[3];setBall(hop(W,u));V.visible=true;
 if(!sp){const i=u<C[1]?0:u<C[2]?1:2,k=i?io(P(u,C[i],.2)):1,a=LOOK[Math.max(0,i-1)],c=LOOK[i];pose({t,b:t,D,nt:io(P(u,C[0]-.03,.16)),pal:c[0].map((x,j)=>mixc(a[0][j],x,k)),warmC:mixc(a[1],c[1],k)});const v=K(u);cam.fov=46;cam.aspect=1080/1920;cam.updateProjectionMatrix();cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);rd.setScissorTest(false);rd.setViewport(0,0,1080,1920);rd.render(S,cam)}
 else if(t<E){rd.setScissorTest(false);rd.setViewport(0,0,1080,1920);rd.setClearColor(NIGHT,1);const bg=S.background;S.background=null;const vv=V.visible;const hid=S.children.filter(o=>o.visible);hid.forEach(o=>o.visible=false);rd.render(S,cam);hid.forEach(o=>o.visible=true);S.background=bg;rd.setScissorTest(true);
  for(let i=0;i<3;i++){const q=ex(P(t,(C[3]+i*.1)*B,.7));if(q<=0)continue;pose({t,b:t,D:{...D,flags:1e9},nt:1,pal:LOOK[i][0],warmC:LOOK[i][1]});const w=960,x=60+(1-q)*(i%2?1100:-1100),y=1920-BY[i]-BH,x0=Math.max(0,x),x1=Math.min(1080,x+w);if(x1<=x0)continue;rd.setViewport(x,y,w,BH);rd.setScissor(x0,y,x1-x0,BH);cam.fov=21;cam.aspect=w/BH;cam.updateProjectionMatrix();const s=Math.sin(t*.5+i*2)*2.5;cam.position.set(s,5.6,31);cam.lookAt(0,5.5,0);rd.render(S,cam)}
  rd.setScissorTest(false);rd.setViewport(0,0,1080,1920)}
 bd.forEach((e,i)=>{const k=P(t,(C[3]+.25+i*.1)*B,.55);e.style.opacity=t<E?Math.min(1,k*3):0;e.style.transform=`scale(${.8+.2*so(k)})`});
 runText(TX,t);if(sp){cam.fov=46;cam.aspect=1080/1920;cam.updateProjectionMatrix();cam.position.set(0,12,40);cam.lookAt(...top(0));cam.updateMatrixWorld()}ending(t,TJ,E,top(0))};
seek(0);window.ready=true;
