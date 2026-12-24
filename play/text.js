/* 수와 식을 글로 바꾸는 것. 놀이 화면과 선생님 화면이 함께 쓴다 */
import {TBV} from './core.js';
export const mn=s=>String(s).replace(/-/g,'−'), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export function asFrac(x){ for(const d of [1,2,3,4,6,8]){ const n=Math.round(x*d); if(Math.abs(n/d-x)<1e-7) return [n,d]; } return null; }
export function num(x){ const f=asFrac(x); if(!f) return mn(+x.toFixed(2)); return f[1]===1?mn(f[0]):(f[0]<0?'−':'')+Math.abs(f[0])+'/'+f[1]; }
export function hnum(x){ const f=asFrac(x); if(!f||f[1]===1) return num(x); return (f[0]<0?'−':'')+`<span class="fr"><span>${Math.abs(f[0])}</span><u>${f[1]}</u></span>`; }
const coef=a=>a===1?'':a===-1?'−':hnum(a), add=(b,w='')=>b===0?'':(b<0?' − ':' + ')+hnum(Math.abs(b))+w;
export function hpi(p){ const f=asFrac(p), a=Math.abs(f[0]), s=(a===1?'':a)+'π'; return a===0?'0':(f[0]<0?'−':'')+(f[1]===1?s:`<span class="fr"><span>${s}</span><u>${f[1]}</u></span>`); }
export function tpi(p){ const f=asFrac(p), a=Math.abs(f[0]); return a===0?'0':(f[0]<0?'−':'')+(a===1?'':a)+'π'+(f[1]===1?'':'/'+f[1]); }
export const EQ=[v=>'<i>y</i> = '+(v.a===0?hnum(v.b):coef(v.a)+'<i>x</i>'+add(v.b)),
 v=>'<i>y</i> = '+coef(v.a)+(v.p===0?'<i>x</i>²':'(<i>x</i>'+add(-v.p)+')²')+add(v.q),
 v=>'<i>y</i> = '+coef(v.a)+' sin '+(v.p?'(<i>x</i>'+(v.p<0?' + ':' − ')+hpi(Math.abs(v.p))+')':coef(TBV[v.i])+'<i>x</i>')+add(v.c||0)];
export const carText=(L,v)=>L.p.map(p=>`${p.n.replace(/ \(.*\)/,'')} ${num(v[p.k])}`).join(', ');
const jong=n=>'013678'.includes(String(Math.abs(n)).slice(-1)); export const eun=n=>n+(jong(n)?'은':'는'), eul=n=>n+(jong(n)?'을':'를'), eulOnly=n=>jong(n)?'을':'를';
