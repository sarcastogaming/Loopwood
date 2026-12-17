// Render the itch.io cover (630x500):  node I:\Loopwood\release\cover.mjs [subtitle]
// Writes release/cover.png. The subtitle defaults to Every Morning Again. --serve opens it for tweaking.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {spawn} from 'node:child_process';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(here);
const CHROME=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>fs.existsSync(p));
const game=fs.readFileSync(path.join(root,'index.html'),'utf8'),hookRe=/<script>(\r?\n)\{/;
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return}
 let b=fs.readFileSync(f);if(f===path.join(root,'index.html'))b=Buffer.from(game.replace(hookRe,(m,nl)=>`<script>${nl}{window.__LW=x=>eval(x);`));r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});r.end(b)});
const args=process.argv.slice(2),SERVE=args.includes('--serve'),sub=args.filter(a=>!a.startsWith('--')).join(' ');
await new Promise(r=>srv.listen(SERVE?8791:0,'127.0.0.1',r));const port=srv.address().port;
const url=`http://127.0.0.1:${port}/release/cover.html${sub?'?sub='+encodeURIComponent(sub):''}`;
if(SERVE){console.log('Open',url);await new Promise(()=>{})}
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'lwcover-')),out=path.join(here,'cover.png');
await new Promise(res=>{const p=spawn(CHROME,['--headless=new','--disable-gpu','--hide-scrollbars','--mute-audio','--force-device-scale-factor=1',`--user-data-dir=${prof}`,'--window-size=630,500','--virtual-time-budget=15000',`--screenshot=${out}`,url]);p.on('close',res)});
srv.close();try{fs.rmSync(prof,{recursive:true,force:true})}catch{}
console.log(fs.existsSync(out)?'Wrote '+out:'No image written');
