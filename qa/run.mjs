// Loopwood QA sweep:  node I:\Loopwood\qa\run.mjs   (--serve to watch it in a browser)
// Drives the real game headlessly through every character, zone, Spire floor, upgrade and save path,
// and prints every error and warning. Writes qa/last-sweep.json.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {spawn} from 'node:child_process';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(here);
const CHROME=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>fs.existsSync(p));
const game=fs.readFileSync(path.join(root,'index.html'),'utf8'),hookRe=/<script>(\r?\n)\{/;
const HOOK="window.__LWERR=[];{const ce=console.error.bind(console);console.error=(...a)=>{window.__LWERR.push(a.map(x=>x&&x.stack?x.stack.split('\\n').slice(0,2).join(' '):String(x)).join(' '));ce(...a)}}window.addEventListener('error',e=>window.__LWERR.push('uncaught '+e.message));window.__LW=x=>eval(x);";
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return}
 let b=fs.readFileSync(f);if(f===path.join(root,'index.html'))b=Buffer.from(game.replace(hookRe,(m,nl)=>`<script>${nl}{${HOOK}`));r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});r.end(b)});
const SERVE=process.argv.includes('--serve');
await new Promise(r=>srv.listen(SERVE?8792:0,'127.0.0.1',r));const url=`http://127.0.0.1:${srv.address().port}/qa/sweep.html`;
if(SERVE){console.log('Open',url);await new Promise(()=>{})}
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'lwqa-'));
const dom=await new Promise(res=>{const p=spawn(CHROME,['--headless=new','--disable-gpu','--mute-audio',`--user-data-dir=${prof}`,'--window-size=1000,800','--virtual-time-budget=600000','--dump-dom',url]);let o='';p.stdout.on('data',d=>o+=d);const t=setTimeout(()=>p.kill(),540000);p.on('close',()=>{clearTimeout(t);res(o)})});
srv.close();try{fs.rmSync(prof,{recursive:true,force:true})}catch{}
const m=/<pre id="out">([\s\S]*?)<\/pre>/.exec(dom);if(!m||m[1].startsWith('running')){console.error('Sweep did not finish.');process.exit(1)}
const R=JSON.parse(m[1].replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&'));
fs.writeFileSync(path.join(here,'last-sweep.json'),JSON.stringify(R,null,1));
if(R.fatal){console.log('FATAL',R.fatal);process.exit(1)}
console.log(`Errors: ${R.errors.length}`);for(const e of R.errors)console.log('  E',e);
console.log(`Warnings: ${R.warnings.length}`);for(const w of R.warnings)console.log('  W',w);
console.log('Stats written to qa/last-sweep.json');
