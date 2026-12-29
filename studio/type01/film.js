// Words that act out their own meaning. Cut to the supplied track: 108.2 BPM, first hit 2.10 s, 8 words x 4 beats, logo on the drop.
const FPS=30,B=.5545,T0=2.1,END=28.2,W=1080,H=1920;
const C={cream:'#EDE1C4',ma:'#AB2C37',am:'#F9A41B',red:'#EF3C39',ink:'#21110d',paper:'#fffaf0',dark:'#260c10'};
const o=document.getElementById('o').getContext('2d'),cv=new OffscreenCanvas(W,H);let g=cv.getContext('2d');
const words=await(await fetch('words.json')).json(),logo=await(await fetch('../logo.json')).json();
await Promise.all(['500','600','700','800'].map(w=>document.fonts.load(w+' 50px Anek','কA')));
for(const w of Object.values(words))for(const p of w.p)p.path=new Path2D(p.d);
const LG={};for(const k of['tag','maroon','amber','word','latin']){const p=new Path2D();p.addPath(new Path2D(logo[k].d),new DOMMatrix([1/30,0,0,-1/30,0,2249]));LG[k]=p}
// ---- helpers
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,k)=>a+(b-a)*k,P=(s,a,b)=>cl((s-a)/(b-a));
const io=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2,out=k=>1-(1-k)**3,inn=k=>k*k*k,back=(k,c=1.9)=>k<=0?0:k>=1?1:1+(c+1)*(k-1)**3+c*(k-1)**2;
const ring=(x,f=2.2,d=4)=>x<0?0:Math.exp(-d*x)*Math.sin(x*f*Math.PI*2);          // damped wobble after a hit
const hop=(s,a,b,h)=>{const k=P(s,a,b);return -h*4*k*(1-k)};
const sq=(s,a,m=.3)=>s<a-.3||s>a+1?0:s<a?-m*Math.sin(P(s,a-.3,a)*Math.PI):ring(s-a,1.6,5)*m; // squash before, stretch after
const box=(x,y,w,h,r=0)=>{g.beginPath();g.roundRect(x,y,w,h,r)},fill=c=>{g.fillStyle=c;g.fill()};
const save=f=>{g.save();f();g.restore()};
const text=(s,x,y,z,{w=600,c=C.ink,a=1,al='center',st='normal',sp='0px'}={})=>{if(a<=0)return;save(()=>{g.globalAlpha*=a;g.font=`${w} ${z}px Anek`;g.fontStretch=st;g.letterSpacing=sp;g.textAlign=al;g.fillStyle=c;g.fillText(s,x,y)})};
// one word, each letter cluster moved on its own (pivot: bottom centre unless given)
const word=(k,z,x,y,c,f=()=>({}))=>{const w=words[k],q=z/1000;w.p.forEach((p,i)=>{const m=f(i,x+p.bb[0]*q,x+p.bb[2]*q)||{},px=(m.px??(p.bb[0]+p.bb[2])/2),py=m.py??0;save(()=>{g.translate(x+px*q+(m.dx||0),y+py*q+(m.dy||0));g.rotate(m.rot||0);g.transform(1,0,m.sk||0,1,0,0);g.scale(q*(m.sx??1),q*(m.sy??1));g.translate(-px,-py);g.fillStyle=m.c||c;g.globalAlpha*=m.a??1;g.fill(p.path)})})};
const fit=(k,w)=>{const z=w/words[k].w*1000;return[z,(W-w)/2]};
const ballDraw=b=>{if(!b)return;save(()=>{g.translate(b.x,b.y);g.rotate(b.rot||0);g.scale(b.sx??1,b.sy??1);g.beginPath();g.arc(0,0,b.r,0,7);fill(C.red)})};
const land=(s,a,m=.28)=>{const k=ring(s-a,1.3,5)*m;return{sx:1+k,sy:1-k}};
const arc=(p,q,k,h)=>({x:L(p[0],q[0],k),y:L(p[1],q[1],k)-h*4*k*(1-k)});

// ---- LED cells sampled from the real letter shapes
const [zL]=fit('led',800),cell=20,cells=[];{const c=new OffscreenCanvas(900,320),q=c.getContext('2d',{willReadFrequently:true});q.translate(50,290);q.scale(zL/1000,zL/1000);for(const p of words.led.p)q.fill(p.path);const d=q.getImageData(0,0,900,320).data;
 for(let y=0;y<320;y+=cell)for(let x=0;x<900;x+=cell){let n=0;for(let j=2;j<cell;j+=4)for(let i=2;i<cell;i+=4)n+=d[((y+j)*900+x+i)*4+3]>127;cells.push([x+cell/2+90,y+cell/2+640,n/25])}}

// ---- the eight words. s = beats since the cut (0..4). Each returns the ball.
const S=[
{cap:'প্রথম দেখাতেই মুগ্ধতা',draw(s){const [z,x]=fit('stage',700),up=back(P(s,.95,1.5))*110,y=970-up;
 const d=out(P(s,1.9,2.6)),wave=Math.sin(s*2.2)*6;
 if(d>0)for(const m of[-1,1])save(()=>{g.translate(540,0);g.scale(m,1);g.beginPath();const w=505,h=470*d;g.moveTo(L(0,60,d),470);g.lineTo(w,470);g.lineTo(w,470+h+70);g.quadraticCurveTo(w-60+wave,470+h*.95,w-88,470+h*.72);g.bezierCurveTo(w-110,470+h*.3,200,470+h*.34,L(0,40,d),470);fill(C.ma);
  g.strokeStyle='#7d1b26';g.lineWidth=5;for(const q of[.22,.5,.78]){g.beginPath();g.moveTo(w-q*330,474);g.quadraticCurveTo(w-q*140,470+h*.3,w-q*70+wave*.4,470+h*(.98-q*.27));g.stroke()}
  box(w-104,470+h*.74-12,104,24,12);fill(C.am)});
 if(d>0){box(540-540*d,440,1080*d,36,6);fill(C.am)}
 [[920,0],[1000,1],[1080,2]].forEach(([w,i])=>{const k=back(P(s,.95+i*.13,1.5+i*.13));if(k>0){box(540-w*Math.min(1,k*1.0)/2,980-110+i*44,w*Math.min(k,1.03),46,i==2?0:4);fill(i==1?C.ma:C.ink)}});
 const hit=ring(s-3,1.6,4)*.16;
 word('stage',z,x,y,C.ink,i=>({dy:hop(s,1+i*.18,1.75+i*.18,80),sy:1+sq(s,1+i*.18,.28)-hit,sx:1-sq(s,1+i*.18,.28)*.6+hit*.6}));
 const top=970-110-.64*z-46;
 if(s<2.4)return{x:952,r:46,...land(s,.35),y:924-up+hop(s,1.2,1.9,60)};
 const k=P(s,2.4,3);return{...arc([952,814],[700,top],k,180),r:46,...(k<1?{}:land(s,3))}}},

{cap:'শেষ সারি থেকেও স্পষ্ট',draw(s){const y=930,f=back(P(s,1.55,2.1),1.4);
 if(f>0){save(()=>{g.translate(540,790);g.scale(f,f);box(-505,-245,1010,490,18);fill(C.ink);g.strokeStyle=C.am;g.lineWidth=8;box(-489,-229,978,458,8);g.stroke();for(const m of[-1,1]){box(m*330-16,245,32,130);fill(C.ink);box(m*330-85,360,170,20,6);fill(C.ink)}})}
 if(s<1.02)word('led',zL,140,y,C.ink,i=>({sy:1+sq(s,1,.12)}));
 else for(const[cx,cy,n]of cells){const a=1+(cx-90)/900*.75,k=P(s,a,a+.35),on=n>.5;if(!on&&f<.98)continue;
  const w=(cx-540)/500,gl=.5+.5*Math.sin(cx*.012+cy*.009-s*5);let c;if(!on)c='#43261f';else if(s<1.6)c=k>0&&k<1?C.red:C.ink;else{const m=(s-1.6)*.9-(cx-90)/900*.6;c=m<0?C.paper:m<.55?C.am:m<1.1?C.red:gl>.8?C.am:C.paper}
  const z=on?L(cell+.6,cell*.84,k)*(1-.35*Math.sin(k*Math.PI)):cell*.26;box(cx-z/2,cy-z/2,z,z,on?z*.5*k:z/2);fill(c)}
 const a=[60,900];if(s<.6)return{x:60,y:900,r:42};if(s<1){const k=inn(P(s,.6,1));return{x:L(60,30,Math.sin(k*3))+k*70,y:900,r:42,sx:1+k*.3,sy:1-k*.2}}
 const k=P(s,1,2.1);return{...arc([110,900],[930,503],io(k),330),r:42,...(k<1?{}:land(s,2.1))}}},

{cap:'প্রতিটি কথা পৌঁছাবে সবার কানে',draw(s){const z=640/words.sound.w*1000,x=330,y=940,cx=175,cy=850;
 const bump=b=>s<b?0:Math.exp(-(s-b)*3.2);let pulse=0;for(const b of[1,2,3])pulse+=bump(b);const pre=[1,2,3].reduce((a,b)=>a+(s<b&&s>b-.25?Math.sin(P(s,b-.25,b)*3.14):0),0);
 const bx=back(P(s,.3,.75),1.5);if(bx>0)save(()=>{g.translate(cx,cy+30);g.scale(bx*(1+pulse*.05),bx*(1+pulse*.05));box(-105,-185,210,310,22);fill(C.ink);g.beginPath();g.arc(0,-125,26,0,7);fill(C.am);g.beginPath();g.arc(0,-125,12,0,7);fill(C.ink);g.beginPath();g.arc(0,20,86,0,7);fill('#43261f')});
 [1,1.5,2,2.5,3,3.33,3.66].forEach((b,j)=>{const k=(s-b)/1.5;if(k<=0||k>=1)return;const R=120+out(k)*900;g.beginPath();g.arc(cx,cy+50,R,-.62,.62);g.strokeStyle=j%2?C.am:C.ma;g.globalAlpha=(1-k)*.75;g.lineWidth=L(16,4,k);g.stroke();g.globalAlpha=1});
 word('sound',z,x,y,C.ink,(i,a,b)=>{let v=0;[1,2,3].forEach((q,n)=>{const d=s-q-.12-i*.2;if(d>0)v+=Math.exp(-d*3.4)*Math.sin(Math.min(d*7,Math.PI*3))*(.5+.3*n)});return{sy:1+v*.9,sk:-v*.28,dx:v*8,sx:1-v*.08}});
 return{x:cx,y:cy+50,r:58+pulse*16-pre*8}}},

{cap:'আলোয় বদলে যায় পুরো পরিবেশ',capat:3.1,wmc:s=>s<2.95?C.cream:C.ink,bg:C.dark,draw(s){const [z,x]=fit('light',880),y=1010,dr=back(P(s,.1,.6),1.3),len=L(-60,430,dr),an=s<.45?0:.52*Math.sin((s-.45)*Math.PI/.85)*(1-P(s,2.3,3)*.99),bx=540+Math.sin(an)*len,by=Math.cos(an)*len;
 word('light',z,x,y,'#3c1a1e');
 const on=P(s,.95,1.02)*(s>1.1&&s<1.18?.35:1),full=out(P(s,2.95,3.5));
 if(on>0)save(()=>{g.translate(bx,by);g.rotate(-an);g.beginPath();g.moveTo(-34,30);g.lineTo(-330,1050);g.quadraticCurveTo(0,1120,330,1050);g.lineTo(34,30);g.closePath();const q=g.createLinearGradient(0,0,0,1080);q.addColorStop(0,'#ffd27a');q.addColorStop(.55,'#F9A41B');q.addColorStop(1,'#F9A41B00');g.globalAlpha=on;g.fillStyle=q;g.fill();g.globalAlpha=1;g.clip();g.rotate(an);g.translate(-bx,-by);g.globalAlpha=on;word('light',z,x,y,C.ink)});
 if(full>0)save(()=>{g.beginPath();g.arc(bx,by,full*1750,0,7);g.clip();g.fillStyle=C.am;g.fillRect(0,0,W,H);save(()=>{g.translate(bx,by);for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.beginPath();g.moveTo(0,0);g.lineTo(-70,1900);g.lineTo(70,1900);g.globalAlpha=.4;fill('#ffc254')}});g.globalAlpha=1;word('light',z,x,y,C.ink,i=>({dy:hop(s,3+i*.08,3.55+i*.08,46),sy:1+sq(s,3+i*.08,.14)}))});
 g.strokeStyle=full>0?C.ink:C.cream;g.lineWidth=7;g.beginPath();g.moveTo(540,0);g.lineTo(bx,by);g.stroke();
 if(dr>0)save(()=>{g.translate(bx,by);g.rotate(-an);g.beginPath();g.moveTo(-26,-74);g.lineTo(26,-74);g.quadraticCurveTo(30,-34,78,4);g.lineTo(-78,4);g.quadraticCurveTo(-30,-34,-26,-74);fill(full>0?C.ink:C.cream)});
 return{x:bx,y:by+16,r:46+on*6}},snap:.12},

{cap:'সবখানে আপনার পরিচয়',draw(s){const [z,x]=fit('brand',800),q=z/1000,y=930,rx=x+2606*q,ry=y-467*q,R=out(P(s,1,1.9))*1100,sway=ring(s-1,.7,1.3)*.03;
 const wd=c=>word('brand',z,x,y,c,i=>({sy:1+sq(s,1,.2)}));
 save(()=>{g.translate(540,560);g.rotate(sway);g.translate(-540,-560);wd(C.ink);
  if(R>0)save(()=>{g.beginPath();g.arc(rx,ry,R,0,7);g.clip();g.strokeStyle=C.ink;g.lineWidth=6;for(const a of[110,970]){g.beginPath();g.moveTo(a,-40);g.lineTo(a,590);g.stroke()}
   box(50,580,980,500,10);fill(C.ma);save(()=>{box(50,580,980,500,10);g.clip();g.beginPath();g.moveTo(560,580);g.quadraticCurveTo(900,650,1030,900);g.lineTo(1030,580);fill(C.am);g.beginPath();g.moveTo(520,580);g.quadraticCurveTo(880,655,1030,930);g.strokeStyle=C.cream;g.lineWidth=16;g.stroke();
    g.beginPath();g.arc(rx,ry,z*.19,0,7);fill(C.cream)});wd(C.cream)})});
 // small branded things: flag, pass, gate
 const it=[[230,2],[540,2.33],[850,2.66]];it.forEach(([a,b],i)=>{const k=back(P(s,b,b+.4),2.6);if(k<=0)return;save(()=>{g.translate(a,1300);g.scale(k,k);
  if(i==0){box(-62,-120,10,150,4);fill(C.ink);const v=Math.sin(s*5)*7;g.beginPath();g.moveTo(-52,-116);g.quadraticCurveTo(0,-130+v,72,-112);g.lineTo(46,-72);g.lineTo(72,-32);g.quadraticCurveTo(0,-50+v,-52,-36);fill(C.ma);g.beginPath();g.arc(-8,-76+v*.4,19,0,7);fill(C.cream)}
  if(i==1){g.strokeStyle=C.ma;g.lineWidth=8;g.beginPath();g.moveTo(-34,-150);g.lineTo(0,-94);g.lineTo(34,-150);g.stroke();box(-52,-94,104,126,12);fill(C.am);g.beginPath();g.arc(0,-50,20,0,7);fill(C.ink);box(-30,-16,60,9,4);fill(C.ink);box(-20,2,40,9,4);fill(C.ink)}
  if(i==2){g.beginPath();g.moveTo(-76,30);g.lineTo(-76,-60);g.quadraticCurveTo(-70,-108,0,-134);g.quadraticCurveTo(70,-108,76,-60);g.lineTo(76,30);g.lineTo(46,30);g.lineTo(46,-46);g.quadraticCurveTo(40,-78,0,-94);g.quadraticCurveTo(-40,-78,-46,-46);g.lineTo(-46,30);fill(C.ink);box(-76,-52,30,14);fill(C.am);box(46,-52,30,14);fill(C.am)}})});
 const k=P(s,.25,1),th=sway,dx=rx-540,dy=ry-560,ex=540+dx*Math.cos(th)-dy*Math.sin(th),ey=560+dx*Math.sin(th)+dy*Math.cos(th);
 return k<1?{...arc([540,446],[rx,ry],k,170),r:L(46,z*.135,k)}:{x:ex,y:ey,r:z*.135,...land(s,1,.35)}},capy:1450},

{cap:'আপনার খবর যাবে পত্রিকায় ও টিভিতে',draw(s){const [z,x]=fit('media',780),y=930;
 const pk=back(P(s,.95,1.45),1.3),go=inn(P(s,2.35,2.75)),tv=back(P(s,2.6,3.05),1.5);
 const lift=io(P(s,.7,1.05))*-215;
 if(go<1)save(()=>{g.translate(540,860-go*1500);g.rotate(-.045*pk+go*.5);g.translate(-540,-860);
  if(pk>0)save(()=>{g.translate(0,900);g.scale(1,pk);g.translate(0,-900);g.shadowColor='#0003';g.shadowBlur=40;g.shadowOffsetY=18;box(80,500,920,720,4);fill(C.paper);g.shadowColor='#0000';box(120,535,800+40,5);fill(C.ink);box(120,745,840,5);fill(C.ink);
   const a=P(s,1.3,2);box(120,775,400,240);fill(C.ma);save(()=>{box(120,775,400,240);g.clip();g.beginPath();g.moveTo(330,775);g.quadraticCurveTo(480,830,520,930);g.lineTo(520,775);fill(C.am);box(170,960,300,20);fill(C.cream);box(150,980,340,40);fill(C.ink);for(let i=0;i<9;i++){g.beginPath();g.arc(140+i*45,1022,17,0,7);fill(C.cream)}});
   for(let c=0;c<2;c++)for(let i=0;i<(c?12:5);i++){const w=(i%5==4?.6:1)*(c?400:400),k=cl(a*14-i);box(c?560:120,(c?780:1045)+i*34,w*k,13,3);fill(i==0?C.ink:'#8d7f70')}});
  word('media',z*L(1,.94,pk),L(x,x+23,pk),y+lift*1.0+(pk>0?5:0),C.ink,i=>({sy:1+sq(s,.95+i*.06,.14)}))});
 if(tv>0)save(()=>{g.translate(540,830);g.scale(tv,tv);g.translate(-540,-830);g.strokeStyle=C.ink;g.lineWidth=14;g.lineCap='round';box(500,1130,80,60);fill(C.ink);box(360,1180,360,24,12);fill(C.ink);
  box(50,500,980,650,40);fill(C.ink);save(()=>{box(80,530,920,590,18);g.clip();g.fillStyle=C.ma;g.fillRect(80,530,920,590);g.beginPath();g.moveTo(600,530);g.quadraticCurveTo(920,610,1000,820);g.lineTo(1000,530);fill(C.am);
   word('media',z*.94,x+23,905,C.cream,i=>({sy:1+sq(s,3.05+i*.1,.16),dy:hop(s,3.05+i*.1,3.5+i*.1,26)}));g.fillStyle=C.cream;g.fillRect(80,1010,920,110);g.fillStyle=C.ink;g.fillRect(80,1010,200,110);text('খবর',180,1083,58,{w:800,c:C.cream});
   save(()=>{g.beginPath();g.rect(280,1010,720,110);g.clip();text('আপনার ইভেন্টের খবর',L(1300,640,out(P(s,2.9,3.4))),1084,56,{w:700})})})});
 if(s<2.6){const h=P(s,.35,.95);return{...arc([rx0(),700],[890,470],h,120),r:40,...(h<1?{}:land(s,.95)),y:arc([0,700],[0,470],h,120).y-go*300}}
 const k=P(s,2.6,3.05);return{...arc([890,170],[145,595],io(k),0),r:L(40,28,k)*(s>3.05?1+.16*Math.sin((s-3.05)*Math.PI*2):1)}}},

{cap:'স্মৃতি থেকে যায় বছরের পর বছর',draw(s){const [z,x]=fit('docu',850),y=930,b=back(P(s,.2,.6),1.2),op=s<.95?back(P(s,.45,.8),1.6)*.36:0,hit=ring(s-1,2,5),j=hit*16;
 const wd=c=>word('docu',z,x,y+30,c,i=>({dy:hop(s,1+i*.05,1.45+i*.05,34)}));
 save(()=>{g.translate(0,j);wd(C.ink);if(b>0){save(()=>{box(60,735,960,360*b,16);fill(C.ink);g.clip();wd(C.cream)});
  const bar=()=>{box(60,0,960,72,8);fill(C.cream);save(()=>{box(60,0,960,72,8);g.clip();for(let i=0;i<9;i++){g.beginPath();const a=40+i*130;g.moveTo(a,72);g.lineTo(a+60,72);g.lineTo(a+110,0);g.lineTo(a+50,0);fill(i%2?C.ma:C.ink)}});box(60,0,960,72,8);g.strokeStyle=C.ink;g.lineWidth=6;g.stroke()};
  save(()=>{g.translate(0,664);g.globalAlpha=P(b,0,.3);bar()});save(()=>{g.globalAlpha=P(b,0,.3);g.translate(70,662);g.rotate(-op);g.translate(-70,-74);bar()})}});
 const v=back(P(s,1.4,1.85),1.6);if(v>0){g.strokeStyle=C.ink;g.lineWidth=12;g.lineCap='butt';const m=(1-v)*120;for(const[a,c,u,w]of[[40-m,400-m,1,1],[1040+m,400-m,-1,1],[40-m,1370+m,1,-1],[1040+m,1370+m,-1,-1]]){g.beginPath();g.moveTo(a+u*90,c);g.lineTo(a,c);g.lineTo(a,c+w*90);g.stroke()}text('REC',150,486,54,{w:800,al:'left',a:v})}
 const f=out(P(s,1.8,2.4));if(f>0)save(()=>{g.beginPath();g.rect(60,1130,960,190);g.clip();g.translate((1-f)*1000-(s-1.8)*110,0);g.fillStyle=C.ink;g.fillRect(-200,1140,2400,170);for(let i=-3;i<40;i++){box(i*46+8,1149,24,15,4);fill(C.cream);box(i*46+8,1286,24,15,4);fill(C.cream)}
  for(let i=0;i<9;i++){const a=70+i*210;save(()=>{box(a,1174,190,102,6);fill([C.ma,C.am,C.cream][i%3]);g.clip();const c=[C.cream,C.ink,C.ma][i%3];if(i%3==0){box(a+30,1236,130,12);fill(c);box(a+15,1248,160,40);fill(c);g.beginPath();g.arc(a+95,1212,16,0,7);fill(C.am)}else if(i%3==1){for(let n=0;n<6;n++){g.beginPath();g.arc(a+15+n*33,1262-(n%2)*10,15,0,7);fill(c)}}else{g.beginPath();g.moveTo(a+45,1276);g.lineTo(a+45,1225);g.quadraticCurveTo(a+60,1200,a+95,1188);g.quadraticCurveTo(a+130,1200,a+145,1225);g.lineTo(a+145,1276);fill(c)}})}});
 const fl=s>1?Math.exp(-(s-1)*7):0;if(fl>.02){g.globalAlpha=fl*.85;g.fillStyle='#fff';g.fillRect(0,0,W,H);g.globalAlpha=1}
 const k=P(s,1,1.7);return k<=0?{x:920,y:618-Math.tan(op)*850+j,r:42,...land(s,.6,.1)}:{...arc([920,618],[105,468],io(k),160),r:L(42,26,k)*(s>1.9?1+.2*Math.sin((s-1.9)*Math.PI*2):1)}},capy:1480},

{cap:'অতিথির যত্নে প্রস্তুত একটি দল',draw(s){const w=800,z=w/words.vol.w*1000,q=z/1000,x=110,y=930,rb=words.vol.p[4].bb;
 // the last letter topples; its neighbours lean over, the ball rolls in and lifts it
 const fall=s<.95?inn(P(s,.45,.95))*1.32+(s<.45?Math.sin(s*20)*.03*P(s,.1,.4):0):1.32,up=back(P(s,1.75,2.25),1.7),rot=(s<.95?fall:1.32-Math.abs(ring(s-.95,1.5,5))*.2)*(1-up);
 const lean=io(P(s,1.1,1.5))*(1-io(P(s,1.8,2.2)));
 box(60,y+30,960,8,4);fill(C.ink);
 word('vol',z,x,y,C.ink,i=>{const wv=hop(s,2.2+i*.13,2.7+i*.13,95),ss=sq(s,2.2+i*.13,.18);return i==4?{px:rb[2]-60,rot,dy:wv,sy:1+ss,c:C.ma}:{dy:wv+(s<2.2?hop(s,1+i*.04,1.25+i*.04,14):0),sk:-lean*(.08+.1*i),sy:1+ss}});
 const px=x+(rb[2]-60)*q;
 // helping ball: from left, over the word, under the fallen letter
 if(s<.9)return{x:68,y:y-9,r:36};
 const k=P(s,.9,1.6);if(k<1)return{...arc([68,y-9],[px+62,y-6],io(k),330),r:36};
 const e=P(s,1.75,2.25),end=x+w+48;return{x:px+62-Math.sin(e*3.14)*6,y:y-6-Math.sin(e*Math.PI)*66+(s>2.3?hop(s,2.85,3.35,95):0),r:36,...land(s,2.25,.2)}}},
];
function rx0(){const[z,x]=fit('brand',800);return x+2606*z/1000}

function hook(t){const j=ring(t-.52,2.5,6)*-14,k=back(P(t,.95,1.25),2.2);
 save(()=>{g.translate(540,860-j);g.scale(1,1+ring(t-.52,2.5,6)*-.05);text('একটা ইভেন্ট',0,0,178,{w:800,st:'normal'})});
 if(k>0)save(()=>{g.translate(540,1085);g.scale(k,k);g.rotate((1-k)*-.1);text('আটটা কাজ',0,0,186,{w:800,c:C.ma})});
 const top=860-133-44,P1=.52,P2=1.04,P3=1.5;let y;if(t<P1)y=L(-60,top,(t/P1)**2);else if(t<P2)y=top+hop(t,P1,P2,210);else if(t<P3)y=top+hop(t,P2,P3,110);else y=top;
 const l=t<P1?{}:t<P2?land(t*1.6,P1*1.6):land(t*1.6,P2*1.6);return{x:760,y:y,r:44,...l}}

const LK=.46,LX=540-1002*LK,LY=165,BX=LX+logo.circle[0]*LK,BY=LY+logo.circle[1]*LK,BR=logo.circle[2]*LK;
const cols=[100,480,645,981,1305,1617,1900];
function finale(s){const beat=s>7?Math.exp(-((s+.5)%1)*5)*.035:0;
 const lg=(k,c)=>{g.fillStyle=c;g.fill(LG[k])},R=out(P(s,.5,1.15))*1500;
 [0,1,2].forEach(i=>{const k=P(s,.5+i*.16,1.8+i*.16);if(k>0&&k<1){g.beginPath();g.arc(BX,BY,BR+out(k)*900,0,7);g.strokeStyle=[C.ma,C.am,C.red][i];g.globalAlpha=(1-k)*.8;g.lineWidth=L(26,2,k);g.stroke();g.globalAlpha=1}});
 // confetti in the logo's colours
 for(let i=0;i<70;i++){const h=n=>{const v=Math.sin(i*12.9898+n*78.233+1.7)*43758.5453;return v-Math.floor(v)},u=(s-1)*B;if(u<=0||u>4)continue;const a=-Math.PI*(.08+.84*h(1)),v=900+h(2)*1300,d=(1-Math.exp(-2.2*u))/2.2,x=BX+Math.cos(a)*v*d,y=BY+Math.sin(a)*v*d+ 330*u*u;save(()=>{g.translate(x,y);g.rotate(h(3)*6+u*(h(4)-.5)*14);g.scale(1,Math.cos(u*(4+h(5)*7)));g.globalAlpha=1-P(u,2.6,4);if(i%3==0){g.beginPath();g.arc(0,0,11,0,7)}else box(-13,-8,26,16,2);fill([C.ma,C.am,C.red][i%3])})}
 save(()=>{g.translate(LX,LY);g.scale(LK,LK);
  if(R>0)save(()=>{g.beginPath();g.arc(logo.circle[0],logo.circle[1],R,0,7);g.clip();lg('maroon',C.ma)});
  const a=back(P(s,1,1.5),1.5);if(a>0)save(()=>{g.translate((1-a)*900,(1-a)*-900);lg('amber',C.am)});
  for(let i=0;i<6;i++){const k=P(s,2+i*.33,2.45+i*.33);if(k<=0)continue;save(()=>{const cx=(cols[i]+cols[i+1])/2,e=ring(s-2.45-i*.33,1.6,5)*.16;g.translate(cx,1973+(1-out(k))*-420);g.globalAlpha=P(k,0,.4);g.scale(1+e*.4,1-e);g.translate(-cx,-1973);g.beginPath();g.rect(cols[i],1650,cols[i+1]-cols[i],340);g.clip();lg('word',C.ink)})}
  const l=io(P(s,4,4.8));if(l>0)save(()=>{g.beginPath();g.rect(1002-850*l,2000,1700*l,120);g.clip();lg('latin',C.ink)});
  const q=io(P(s,4.8,5.8));if(q>0)save(()=>{g.beginPath();g.rect(400,140,1200*q,180);g.clip();lg('tag',C.ma)})});
 const sv=[['স্টেজ','LED','সাউন্ড','লাইটিং'],['ব্র্যান্ডিং','মিডিয়া','ডকুমেন্টারি','ভলান্টিয়ার']];let n=0;
 sv.forEach((r,j)=>{g.font='700 50px Anek';const ws=r.map(v=>g.measureText(v).width),gap=52,tot=ws.reduce((a,b)=>a+b)+gap*3;let x=540-tot/2;r.forEach((v,i)=>{const b=6+n++*.25,k=back(P(s,b,b+.35),2.4),mx=x+ws[i]/2,yy=1250+j*82;if(k>0)save(()=>{g.translate(mx,yy);g.scale(k,k);text(v,0,0,50,{w:700});});if(i<3&&k>=1){g.beginPath();g.arc(x+ws[i]+gap/2,yy-15,6,0,7);fill(C.am)}x+=ws[i]+gap})});
 const c=back(P(s,8,8.45),1.8);if(c>0)save(()=>{g.translate(540,1462);g.scale(c+beat,c+beat);box(-440,-62,880,124,62);fill(C.ma);text('তারিখটা জানিয়ে আজই ইনবক্স করুন',0,17,50,{w:700,c:C.paper})});
 text('mehfilistan.com',540,1625+(1-out(P(s,9,9.5)))*30,62,{w:700,c:C.ma,a:P(s,9,9.4),sp:'2px'});
 const k=P(s,.0,.5);return k<1?{...arc([958,924],[BX,BY],inn(k)*.5+k*.5,260),r:L(36,BR,k*k)}:{x:BX,y:BY,r:BR*(1+beat*1.6),...land(s,.5,.2)}}

// ---- timeline, cuts snapped to frames
const q=t=>Math.round(t*FPS)/FPS,cut=S.map((_,i)=>q(T0+i*4*B)),drop=q(T0+31.5*B);
function frame(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;let b,cap,s;
 let i=t<cut[0]?-1:t>=drop?8:cut.findLastIndex(c=>t>=c);const sc=S[i];
 g.fillStyle=sc?.bg||C.cream;g.fillRect(0,0,W,H);
 if(i==-1)b=hook(t);else if(i==8)b=finale((t-drop)/B);
 else{s=(t-cut[i])/B;b=sc.draw(s);const k=io(P(s,0,sc.snap||.32));if(k<1){const sv=g;g=new OffscreenCanvas(1,1).getContext('2d');const p=i?S[i-1].draw(3.99):hook(2.09);g=sv;b={...b,...arc([p.x,p.y],[b.x,b.y],k,90),r:L(p.r,b.r,k)}}
  const a=P(s,sc.capat||1.7,(sc.capat||1.7)+.35);text(sc.cap,540,(sc.capy||1330)+(1-out(a))*26,56,{w:600,a,c:sc.capc?sc.capc(s):C.ink});
  text('mehfilistan.com',540,1640,34,{w:600,a:.42,c:sc.wmc?sc.wmc(s):C.ink,sp:'1px'})}
 ballDraw(b)}
window.seek=(t,sub=1)=>{o.globalAlpha=1;for(let n=0;n<sub;n++){frame(t+n/sub*.6/FPS);o.globalAlpha=1/(n+1);o.drawImage(cv,0,0)}};
window.shot=async(t,sub,type='image/jpeg')=>{seek(t,sub);const b=await new Promise(r=>o.canvas.toBlob(r,type,.96));return await new Promise(r=>{const f=new FileReader;f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(b)})};
window.INFO={frames:Math.round(END*FPS),cut,drop,B};window.ready=1;
