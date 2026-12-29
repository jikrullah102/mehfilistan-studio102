// node render.cjs <film> still t1,t2,.. outdir | node render.cjs <film> seq from to outdir
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const [,,film,mode,a,b,out]=process.argv,land=film.startsWith('main');(async()=>{
const ty={'.html':'text/html','.js':'text/javascript','.ttf':'font/ttf','.json':'application/json','.css':'text/css'};
const s=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':ty[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await br.newPage({viewport:land?{width:1920,height:1080}:{width:1080,height:1920}});p.on('pageerror',e=>{console.log('ERR',e.stack);process.exit(1)});p.on('console',m=>m.type()=='error'&&console.log(m.text()));
await p.goto(`http://localhost:${s.address().port}/${film=='reel01'?'reel01/index.html':'page.html?film='+film}`);await p.waitForFunction('window.ready',null,{timeout:50000});
const B=60/88*4,T=mode=='still'?a.split(',').map(x=>x*B):Array.from({length:b-a},(_,i)=>(+a+i)/30);const t0=Date.now();
for(let i=0;i<T.length;i++){const n=path.join(mode=='still'?b:out,mode=='still'?`s${String(i).padStart(2,'0')}.jpg`:`f${String(+a+i).padStart(5,'0')}.jpg`);if(mode!='still'&&fs.existsSync(n))continue;await p.evaluate(t=>seek(t),T[i]);await p.screenshot({path:n,type:'jpeg',quality:93})}
console.log('ms/frame',(Date.now()-t0)/T.length);await br.close();s.close()})();
