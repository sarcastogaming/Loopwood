// Build the Loopwood tester wiki:  node I:\Loopwood\wiki\build.mjs
// Output: wiki/out/index.html (one self-contained page), plus a coverage report on the console.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {spawn} from 'node:child_process';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(here),out=path.join(here,'out');
const TS=createRequire(import.meta.url)('./textscan.js');
const CHROME=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>fs.existsSync(p));
if(!CHROME){console.error('No Chrome or Edge found.');process.exit(1)}
const game=fs.readFileSync(path.join(root,'index.html'),'utf8');
const hookRe=/<script>(\r?\n)\{/;if(!hookRe.test(game)){console.error('Could not find the game script block to hook.');process.exit(1)}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.png':'image/png','.css':'text/css'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(new URL(q.url,'http://x').pathname);const f=path.join(root,u);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return}
 let body=fs.readFileSync(f);if(f===path.join(root,'index.html'))body=Buffer.from(game.replace(hookRe,(m,nl)=>`<script>${nl}{window.__LW=x=>eval(x);`));r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});r.end(body)});
const SERVE=process.argv.includes('--serve');
await new Promise(r=>srv.listen(SERVE?8790:0,'127.0.0.1',r));const port=srv.address().port;
if(SERVE){console.log(`Serving http://127.0.0.1:${port}/wiki/build.html (Ctrl+C to stop)`);await new Promise(()=>{})}
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'lwwiki-'));
const dom=await new Promise((res,rej)=>{const p=spawn(CHROME,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--mute-audio',`--user-data-dir=${prof}`,'--virtual-time-budget=30000','--dump-dom',`http://127.0.0.1:${port}/wiki/build.html`]);let o='',e='';p.stdout.on('data',d=>o+=d);p.stderr.on('data',d=>e+=d);const t=setTimeout(()=>{p.kill();rej(new Error('Chrome timed out'))},120000);p.on('close',()=>{clearTimeout(t);res(o)})});
srv.close();try{fs.rmSync(prof,{recursive:true,force:true})}catch{}
if(!/data-built="1"/.test(dom)){const m=/data-error="([^"]*)"/.exec(dom);console.error('Build page failed:',m?m[1]:dom.slice(0,600));process.exit(1)}
const grab=id=>{const m=new RegExp(`<script type="application/json" id="${id}">([\\s\\S]*?)</script>`).exec(dom);return m?JSON.parse(m[1]):null};
const npcText=grab('npctext'),cov=grab('covdata');
let html='<!DOCTYPE html>\n'+dom.replace(/<script type="application\/json" id="(npctext|covdata)">[\s\S]*?<\/script>/g,'');

// ---------- text inventory ----------
const a=game.indexOf('<script>')+8,src=game.slice(a,game.lastIndexOf('</script>'));
const lineStarts=[0];for(let i=0;i<game.length;i++)if(game[i]==='\n')lineStarts.push(i+1);
const lineOf=off=>{let lo=0,hi=lineStarts.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(lineStarts[m]<=off)lo=m;else hi=m-1}return lo+1};
const toks=TS.scan(src);for(const t of toks)t.line=lineOf(a+t.at);
const tokAt=new Map(toks.map(t=>[t.at,t]));
const close=p=>{let d=1,i=p;while(i<src.length&&d){const t=tokAt.get(i);if(t){i=t.end;continue}const c=src[i];if(c==='('||c==='[' ||c==='{')d++;else if(c===')'||c===']'||c==='}')d--;i++}return i};
const isColor=s=>/^#[0-9a-f]{3,8}$/i.test(s)||/^rgba?\(/.test(s);
const used=new Set();
const callText=name=>TS.calls(src,name).map(p=>{const e=close(p),args=toks.filter(t=>t.at>=p&&t.at<e&&/[a-z]/i.test(t.s)&&!isColor(t.s)&&!/^(square|sine|triangle|sawtooth)$/.test(t.s));args.forEach(t=>used.add(t));return args.length?{s:args[0].s,sub:args.slice(1).map(t=>t.s).join(' / '),line:args[0].line,fn:args[0].fn}:null}).filter(Boolean);
const banners=callText('banner'),floats=callText('float');
const prose=toks.filter(t=>TS.prose(t.s));const byText=new Map();for(const t of prose){if(!byText.has(t.s))byText.set(t.s,[]);byText.get(t.s).push(t)}
const npcs=(npcText||[]).map(n=>({id:n.id,name:n.name,where:n.where,fn:n.fn,text:n.strs.map(s=>{const ts=byText.get(s)||[];ts.forEach(t=>used.add(t));return{s,line:ts.length?ts[0].line:'?'}})}));
const groups=new Map();for(const t of prose){if(used.has(t))continue;if(!groups.has(t.fn))groups.set(t.fn,[]);groups.get(t.fn).push({s:t.s,line:t.line})}
const other=[...groups].map(([fn,text])=>({fn,text})).sort((x,y)=>x.text[0].line-y.text[0].line);
fs.mkdirSync(out,{recursive:true});
// The text inventory lives inside the page: a separate file does not load everywhere the wiki is opened. Escaping < keeps the data from closing its script tag.
const mark='<script type="text/x-wiki">';if(html.split(mark).length!==2){console.error('Could not find the wiki script to attach the text to.');process.exit(1)}
const data=JSON.stringify({banners,floats,npcs,other}).replace(/</g,'\\u003c');
html=html.replace(mark,()=>`<script type="application/json" id="textdata">${data}</script>\n<script>`);
fs.writeFileSync(path.join(out,'index.html'),html);
console.log(`Wiki built: ${path.join(out,'index.html')} (${(html.length/1024).toFixed(0)} KB), text: ${banners.length} notifications, ${floats.length} floating messages, ${npcs.length} characters/objects, ${other.length} other groups.`);
if(cov&&cov.length){console.log(`\nCoverage report: ${cov.length} item(s) for wiki/notes.js`);for(const[k,m]of cov)console.log(`  [${k}] ${m}`)}else console.log('Coverage report: nothing missing.');
