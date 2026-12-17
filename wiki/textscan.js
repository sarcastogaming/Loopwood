/* Loopwood text scanner: finds every player-facing string in game source.
   Used by build.mjs (node) and build.html (browser). No dependencies. */
(function(root){
// Tokenize JS source into string literals with their offset and the name of the function/const they sit in.
function scan(src){
  const out=[];let i=0;const n=src.length;let ctx=[];let depth=0;let lastSig='';const kinds=[];
  const ctxName=()=>ctx.length?ctx[ctx.length-1].name:'(top level)';
  const isRegexStart=()=>{let j=i-1;while(j>=0&&/\s/.test(src[j]))j--;if(j<0)return true;const c=src[j];if(/[(,=:\[!&|?{};+\-*%<>~^]/.test(c))return true;const w=src.slice(Math.max(0,j-6),j+1);return /(return|typeof|case|in|of|void)$/.test(w)};
  function readStr(q){const st=i;i++;let s='';while(i<n&&src[i]!==q){if(src[i]==='\\'){const e=src[i+1];s+=e==='n'?'\n':e==='t'?'\t':e;i+=2;continue}s+=src[i++]}i++;return{s,at:st}}
  function readTpl(){const st=i;i++;let s='';while(i<n&&src[i]!=='`'){if(src[i]==='\\'){s+=src[i+1];i+=2;continue}if(src[i]==='$'&&src[i+1]==='{'){let d=1,j=i+2;while(j<n&&d){const c=src[j];if(c==='{')d++;else if(c==='}')d--;else if(c==="'"||c==='"'||c==='`'){const q=c;j++;while(j<n&&src[j]!==q){if(src[j]==='\\')j++;j++}}j++}s+='{'+src.slice(i+2,j-1)+'}';i=j;continue}s+=src[i++]}i++;return{s,at:st}}
  while(i<n){const c=src[i];
    if(c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue}
    if(c==='/'&&src[i+1]==='*'){i=src.indexOf('*/',i+2);i=i<0?n:i+2;continue}
    if(c==="'"||c==='"'){const r=readStr(c);out.push({s:r.s,at:r.at,end:i,fn:ctxName()});continue}
    if(c==='`'){const r=readTpl();out.push({s:r.s,at:r.at,end:i,fn:ctxName(),tpl:1});continue}
    if(c==='/'&&isRegexStart()){i++;let cls=false;while(i<n){const d=src[i];if(d==='\\'){i+=2;continue}if(d==='[')cls=true;else if(d===']')cls=false;else if(d==='/'&&!cls)break;else if(d==='\n')break;i++}i++;continue}
    if(c==='{'){let j=i-1;while(j>=0&&/\s/.test(src[j]))j--;const pc=j<0?'':src[j];const plain=!lastSig&&!ctx.length&&(pc===''||pc===';'||pc==='}'||pc==='{');kinds.push(plain);if(!plain)depth++;if(lastSig){ctx.push({name:lastSig,depth});lastSig=''}i++;continue}
    if(c==='}'){const plain=kinds.pop();if(!plain){if(ctx.length&&ctx[ctx.length-1].depth===depth)ctx.pop();depth--}i++;continue}
    if(/[A-Za-z_$]/.test(c)){let j=i;while(j<n&&/[\w$]/.test(src[j]))j++;const w=src.slice(i,j);
      if(w==='function'){const m=/^\s*([\w$]+)/.exec(src.slice(j,j+60));if(m)lastSig=m[1]}
      else if((w==='const'||w==='let')&&depth===0){const m=/^\s*([\w$]+)\s*=/.exec(src.slice(j,j+60));if(m&&!ctx.length){ctx.push({name:m[1],depth:depth});ctx[ctx.length-1].depth=depth;ctx[ctx.length-1].top=1}}
      i=j;continue}
    if(c===';'&&ctx.length&&ctx[ctx.length-1].top&&depth===ctx[ctx.length-1].depth){ctx.pop()}
    i++}
  return out}
// Is this string something a player reads?
function prose(s){if(s.length<4)return false;if(!/[a-z]/i.test(s))return false;if(/^#[0-9a-f]{3,8}$/i.test(s)||/^rgba?\(/.test(s))return false;if(/^[\w.-]+$/.test(s)&&!/\s/.test(s)&&s.length<16&&!/[.!?]$/.test(s))return false;
  if(/^[.kdsSyYobBrRcwgGpaFfn]{8,}$/.test(s))return false; // pixel art rows
  if(/[{};]\s*$/.test(s)&&/=|:/.test(s)&&!/\s[a-z]+\s[a-z]+\s/i.test(s))return false;
  if(/^(px|em|%|ms|s)$|^\d/.test(s))return false;if(/<\/?[a-z][^>]*>/i.test(s)&&!/\s[a-z]+\s[a-z]+/i.test(s.replace(/<[^>]+>/g,'')))return false;
  if(/^(position|font|display|width|height|background|border|color|margin|padding)[:-]/.test(s))return false;
  return /\s/.test(s)||/[.!?]$/.test(s)}
// Calls whose first text arguments are notifications.
function calls(src,name){const res=[];const re=new RegExp('(^|[^\\w$.])'+name+'\\(','g');let m;while(m=re.exec(src)){res.push(m.index+m[0].length)}return res}
const api={scan,prose,calls};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TextScan=api;
})(typeof globalThis!=='undefined'?globalThis:this);
