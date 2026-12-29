// node render.cjs still t1,t2.. outdir | node render.cjs seq from to out.mp4   (words film; no three.js needed)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const [,,mode,a,b,out]=process.argv,R=path.join(__dirname,'..');(async()=>{const ty={'.html':'text/html','.js':'text/javascript','.ttf':'font/ttf','.json':'application/json'};
const s=http.createServer((q,r)=>fs.readFile(path.join(R,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':ty[path.extname(q.url)]||'application/octet-stream'});r.end(d)})).listen(0,'127.0.0.1');
const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log('ERR',e.stack);process.exit(1)});
await p.goto(`http://127.0.0.1:${s.address().port}/type01/index.html`);await p.waitForFunction('window.ready',null,{timeout:30000});
if(mode=='still'){fs.mkdirSync(b,{recursive:true});for(const[i,t]of a.split(',').entries())fs.writeFileSync(path.join(b,`s${String(i).padStart(3,'0')}.jpg`),Buffer.from(await p.evaluate(t=>shot(t,1),+t),'base64'))}
else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-threads','1','-crf','12','-preset','veryfast','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
for(let i=+a;i<+b;i++)if(!f.stdin.write(Buffer.from(await p.evaluate(t=>shot(t,14),i/30),'base64')))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r))}
await br.close();s.close()})();
