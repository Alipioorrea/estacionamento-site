const http=require('http'),fs=require('fs'),path=require('path');
const PORT=process.env.PORT||8080;
const DATA_FILE=process.env.DATA_FILE||path.join(__dirname,'data.json');
const PUB=path.join(__dirname,'public');
let spots={};
try{spots=JSON.parse(fs.readFileSync(DATA_FILE,'utf8')).spots||{}}catch(e){}
function save(){try{fs.mkdirSync(path.dirname(DATA_FILE),{recursive:true});fs.writeFileSync(DATA_FILE,JSON.stringify({spots}))}catch(e){console.error(e)}}
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json','.json':'application/json'};
http.createServer((req,res)=>{
  const url=new URL(req.url,'http://x');
  if(url.pathname==='/api/spots'&&req.method==='GET'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({spots}))}
  if(url.pathname==='/api/spots'&&req.method==='POST'){let b='';req.on('data',c=>b+=c);req.on('end',()=>{try{const d=JSON.parse(b);if(d.spots&&typeof d.spots==='object'){spots={};for(const k in d.spots){const n=+k;if(n>=1&&n<=91)spots[n]=!!d.spots[k]}save()}}catch(e){}res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:true,spots}))});return}
  let f=url.pathname==='/'?'index.html':url.pathname.slice(1);
  f=path.normalize(f); if(f.startsWith('..')){res.writeHead(403);return res.end()}
  fs.readFile(path.join(PUB,f),(e,data)=>{if(e){res.writeHead(404);return res.end('404')}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':f==='index.html'?'no-cache':'public, max-age=86400'});res.end(data)});
}).listen(PORT,()=>console.log('Estacionamento no ar na porta',PORT));
