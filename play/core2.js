/* 보물섬 컴퍼스(m), 구슬 비 예보(r), 안개 산 내려가기(f)의 문제와 채점. core.js 처럼 화면과 서버가 함께 쓴다 */
const far=(a,b)=>Math.sqrt((a[0]-b[0])**2+(a[1]-b[1])**2), E=1e-6;

/* ── 보물섬 컴퍼스: 지도는 가로 20, 세로 16. 점은 처음 점과, 그린 것끼리 만난 점뿐이다 ── */
export const MW=20, MH=16;
export const MAP=[
 {g:'야자수와 바위 사이의 거리를 재세요. 보물 상자 둘은 야자수에서도, 바위에서도 꼭 그 거리만큼 떨어져 있습니다.',P:[[7,8],[13,8]],A:['palm','rock'],R:[],tool:'cl',goal:P=>[[10,8+3*Math.sqrt(3)],[10,8-3*Math.sqrt(3)]],par:2,w:'두 원이 만난 점과 야자수, 바위를 이으면 세 변이 모두 반지름입니다. 그래서 <b>정삼각형</b>이 됩니다.',h:'야자수에서 그 거리만큼 떨어진 곳은 하나가 아닙니다. 모두 모으면 어떤 모양인가요?'},
 {g:'보물은 길 위에 있습니다. 야자수까지와 바위까지의 거리가 같은 곳을 파세요.',P:[[6,10.5],[12,7.5]],A:['palm','rock'],R:[[[0,1.944],[20,3.056]]],tool:'cl',par:3,goal:(P,O)=>[cross(mid(P[0],P[1]),O[0])],w:'두 원이 만난 두 점을 이은 선은 <b>수직이등분선</b>입니다. 이 선 위의 점은 어디든 두 곳에서 같은 거리에 있습니다.',h:'길은 잠시 잊고, 두 곳에서 거리가 같은 점을 먼저 두 개 찾아보세요.'},
 {g:'등대 앞에서 길이 둘로 갈라집니다. 보물은 두 길에서 같은 거리에 있고, 바닷가 길 위에 있습니다.',P:[[3,2],[8.6,2.525]],A:['tower','sign'],R:[[[3,2],[19,3.5]],[[3,2],[7,15]],[[9,15],[19,7]]],tool:'cl',par:4,goal:(P,O)=>{ const u=O[0],v=O[1], a=[u.d[0]+v.d[0],u.d[1]+v.d[1]], n=Math.sqrt(a[0]**2+a[1]**2); return [cross({p:P[0],d:[a[0]/n,a[1]/n]},O[2])]; },w:'등대에서 같은 거리에 두 점을 잡고, 그 두 점에서 같은 거리인 곳을 등대와 이었습니다. 각을 똑같이 둘로 나누는 <b>각의 이등분선</b>입니다.',h:'두 길에 등대에서 같은 거리인 점을 하나씩 잡아 보세요. 이정표가 한 점을 도와줍니다.'},
 {g:'둥근 성벽이 무너지고 돌 셋만 남았습니다. 보물은 성의 한가운데에 있습니다.',P:[[6.5,9],[11.5,5],[14.5,9.5]],A:['stone','stone','stone'],R:[],tool:'cl',par:6,goal:P=>[cross(mid(P[0],P[1]),mid(P[1],P[2]))],w:'한가운데는 세 돌에서 거리가 같습니다. 수직이등분선 두 개만 그으면 만나고, 그 점이 <b>외심</b>입니다.',h:'돌 셋을 한꺼번에 보지 말고 둘만 먼저 보세요.',q:'깨진 접시 조각 하나로 접시의 반지름을 알아내는 방법을 적어 보세요.'},
 {g:'자가 부러져 컴퍼스만 남았습니다. 야자수에서 바위까지 곧장 간 다음, 같은 거리만큼 더 간 곳을 파세요.',P:[[6,8],[10,8]],A:['palm','rock'],R:[],tool:'c',par:4,goal:P=>[[14,8]],w:'바위 둘레에 정삼각형 세 개를 이어 붙인 셈입니다. 60°가 세 번이면 180°라서 자가 없어도 <b>곧은 선</b> 위에 놓입니다.',h:'첫 판의 정삼각형을 떠올려 보세요. 바위 둘레에 하나씩 더 붙이면 어디까지 가나요?',q:'자를 쓰지 않았는데도 세 점이 한 직선에 있다고 말할 수 있는 까닭은 무엇인가요?'}];
const line=(a,b)=>{ const n=far(a,b); return {p:a,d:[(b[0]-a[0])/n,(b[1]-a[1])/n]}; };
const mid=(a,b)=>{ const l=line(a,b); return {p:[(a[0]+b[0])/2,(a[1]+b[1])/2],d:[-l.d[1],l.d[0]]}; };
function cross(a,b){ const k=a.d[0]*b.d[1]-a.d[1]*b.d[0]; if(Math.abs(k)<E) return null; const x=b.p[0]-a.p[0], y=b.p[1]-a.p[1], t=(x*b.d[1]-y*b.d[0])/k; return [a.p[0]+a.d[0]*t,a.p[1]+a.d[1]*t]; }
function meet(a,b){ if(!a.r&&!b.r){ const p=cross(a,b); return p?[p]:[]; }
  if(a.r&&b.r){ const d=far(a.p,b.p); if(d<E) return []; const u=(d*d+a.r*a.r-b.r*b.r)/(2*d); return cut({p:[a.p[0]+(b.p[0]-a.p[0])*u/d,a.p[1]+(b.p[1]-a.p[1])*u/d],d:[-(b.p[1]-a.p[1])/d,(b.p[0]-a.p[0])/d]},a); }
  return a.r?cut(b,a):cut(a,b); }
function cut(l,c){ const x=c.p[0]-l.p[0], y=c.p[1]-l.p[1], t=x*l.d[0]+y*l.d[1], q=c.r*c.r-(x*x+y*y-t*t); if(q<-E) return []; const s=q<E?0:Math.sqrt(q), at=k=>[l.p[0]+l.d[0]*k,l.p[1]+l.d[1]*k]; return s?[at(t-s),at(t+s)]:[at(t)]; }
/* 그린 차례(ops)대로 다시 그려 점과 선을 얻는다. op = ['c' 원 | 'l' 직선, 첫 점 번호, 둘째 점 번호]. 그릴 수 없으면 null */
export function draw(L,ops){ const P=L.P.map(p=>[...p]), O=[];
  const put=o=>{ for(const b of O) if(!!b.r===!!o.r&&(o.r?far(b.p,o.p)<E&&Math.abs(b.r-o.r)<E:Math.abs(b.d[0]*o.d[1]-b.d[1]*o.d[0])<E&&Math.abs((o.p[0]-b.p[0])*b.d[1]-(o.p[1]-b.p[1])*b.d[0])<E)) return false; for(const b of O) for(const p of meet(b,o)) if(p[0]>.2&&p[0]<MW-.2&&p[1]>.2&&p[1]<MH-.2&&!P.some(q=>far(p,q)<1e-4)) P.push(p); O.push(o); return true; };
  L.R.forEach(r=>put(line(...r))); for(const [t,i,j] of ops){ if(!P[i]||!P[j]||i===j||!L.tool.includes(t)) return null; if(!put(t==='c'?{p:P[i],r:far(P[i],P[j])}:line(P[i],P[j]))) return null; } return {P,O}; }
const treasure=(L,G)=>L.goal(G.P,G.O);

/* ── 구슬 비 예보: 씨앗이 같으면 화면과 서버의 결과가 같다 ── */
export function dice(seed){ let h=2166136261; for(const c of String(seed)){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return ()=>{ h=h+0x6D2B79F5|0; let t=Math.imul(h^h>>>15,1|h); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const die=r=>1+Math.floor(r()*6), C=(max,step=5)=>[{k:'c',n:'몇 번 나올까',min:0,max,step}];
export const RAIN=[
 {g:'동전 두 개를 200번 던집니다. 하나는 앞면, 하나는 뒷면인 때는 몇 번일까요?',n:200,p1:.5,band:15,v:{c:20},p:C(200),k:'coin',go:r=>{ const f=[r()<.5?1:0,r()<.5?1:0]; return {f,ok:f[0]!==f[1]}; },w:'(앞, 뒤)와 (뒤, 앞)은 서로 다른 경우입니다. 네 가지 가운데 둘이라 확률은 <b>1/2</b>입니다.',h:'두 동전에 1번, 2번 이름을 붙이고 나올 수 있는 경우를 모두 적어 보세요.',mis:[[v=>v.c>=60&&v.c<=75,'경우를 «둘 다 앞, 하나씩, 둘 다 뒤» 세 가지로 셈']]},
 {g:'주사위 두 개를 360번 던집니다. 눈의 합이 7인 때는 몇 번일까요?',n:360,p1:1/6,band:15,v:{c:180},p:C(360),k:'die',go:r=>{ const f=[die(r),die(r)]; return {f,ok:f[0]+f[1]===7}; },w:'36가지 가운데 합이 7인 것은 6가지입니다. 합은 2부터 12까지 11가지이지만 <b>나올 가능성이 저마다 다릅니다</b>.',h:'첫 주사위가 무엇이든 합을 7로 만드는 둘째 눈은 몇 개인가요?',mis:[[v=>v.c>=30&&v.c<=35,'합 11가지가 똑같이 나온다고 봄']]},
 {g:'주사위 하나를 네 번 던져 6이 한 번이라도 나오면 성공입니다. 200판 가운데 몇 판을 성공할까요?',n:200,p1:1-(5/6)**4,band:15,v:{c:20},p:C(200),k:'die',go:r=>{ const f=[die(r),die(r),die(r),die(r)]; return {f,ok:f.includes(6)}; },w:'한 번도 안 나올 확률은 (5/6)을 네 번 곱한 0.48쯤입니다. 전체 1에서 빼면 <b>0.52쯤</b>입니다.',h:'성공을 바로 세지 말고, 실패할 확률을 먼저 구해 보세요.',mis:[[v=>v.c>=130&&v.c<=135,'1/6 을 네 번 더해 4/6 로 셈']]},
 {g:'문 셋 가운데 하나에만 차가 있습니다. 문을 고르면 사회자가 남은 문에서 차가 없는 문을 엽니다. 그때마다 문을 바꾸면 300번 가운데 몇 번 차를 얻을까요?',n:300,p1:2/3,band:18,v:{c:30},p:C(300),k:'door',go:r=>{ const car=Math.floor(r()*3), me=Math.floor(r()*3); return {f:[car,me],ok:car!==me}; },w:'처음 고른 문이 맞을 확률은 1/3입니다. 바꾸면 처음에 틀렸을 때마다 차를 얻으니 <b>2/3</b>입니다.',h:'처음 고른 문이 틀렸다면, 바꾼 문에는 무엇이 있나요?',q:'문이 100개이고 사회자가 98개를 열어 준다면 바꾸겠습니까? 까닭도 적어 보세요.',mis:[[v=>v.c>=140&&v.c<=160,'문이 둘 남았으니 반반이라고 봄']]},
 {g:'학생이 30명인 반 100개가 있습니다. 생일이 같은 학생이 한 쌍이라도 있는 반은 몇 개일까요?',n:100,p1:(()=>{ let q=1; for(let i=0;i<30;i++) q*=(365-i)/365; return 1-q; })(),band:10,v:{c:0},p:C(100),k:'cake',go:r=>{ const s=new Set(); let same=0; for(let i=0;i<30;i++){ const d=Math.floor(r()*365); if(s.has(d)) same++; s.add(d); } return {f:[same],ok:same>0}; },w:'30명을 둘씩 짝지으면 435쌍입니다. 쌍마다 확률은 작아도 쌍이 많아 <b>70% 남짓</b>입니다.',h:'나와 생일이 같은 사람이 아니라, 아무나 둘이 같으면 됩니다. 30명은 몇 쌍인가요?',mis:[[v=>v.c<=15,'나와 같은 사람이 있을 확률로 생각함']]},
 {g:'동전을 던져 앞면이 60% 이상이면 이기는 판입니다. 한 판에 몇 번 던질지 고르고, 100판 가운데 25판 넘게 이기세요.',one:1,n:100,aim:25,NN:[10,30,50,100],v:{N:1},p:[{k:'N',n:'한 판에 던지는 횟수',min:0,max:3,step:1}],k:'bar',go:(r,v)=>{ const n=RAIN[5].NN[v.N]; let a=0; for(let i=0;i<n;i++) if(r()<.5) a++; return {f:[a,n],ok:a*10>=n*6}; },w:'많이 던질수록 앞면의 비율은 절반 가까이에 모입니다. 60%처럼 치우친 결과는 <b>적게 던질 때</b> 잘 나옵니다.',h:'열 번 가운데 여섯 번과, 백 번 가운데 예순 번 가운데 어느 쪽이 더 놀라운가요?',q:'손님이 적은 가게의 별점이 유난히 높거나 낮은 까닭을 이 판으로 설명해 보세요.',mis:[[v=>v.N>=2,'많이 던질수록 유리하다고 봄']]}];
export const rainRun=(id,v,run,i)=>{ const L=RAIN[+id[1]], r=dice(run+'#'+id+'#'+i); return Array.from({length:L.n},()=>L.go(r,v)); };
function rainOne(id,v,run,i){ const L=RAIN[+id[1]], got=rainRun(id,v,run,i).filter(x=>x.ok).length; if(L.aim) return {got,ok:got>L.aim,luck:false}; const ok=Math.abs(got-v.c)<=L.band; return {got,ok,d:got-v.c,luck:!ok&&Math.abs(v.c-L.n*L.p1)<=L.band/2}; }

/* ── 안개 산 내려가기 ── */
const soft=a=>{ const at=x=>{ let i=1; while(i<a.length-1&&x>a[i][0]) i++; return [a[i-1],a[i]]; }; return {f:x=>{ const [p,q]=at(x), t=(x-p[0])/(q[0]-p[0]); return p[1]+(q[1]-p[1])*t*t*(3-2*t); },df:x=>{ const [p,q]=at(x), t=(x-p[0])/(q[0]-p[0]); return (q[1]-p[1])*6*t*(1-t)/(q[0]-p[0]); }}; };
const TWO=soft([[-2,9],[5,3.5],[10,7],[15.5,1],[22,9]]);
const PE={k:'e',n:'보폭',min:.5,max:12,step:.5}, PS={k:'s',n:'내려놓을 자리',min:0,max:20,step:1};
export const FOG=[
 {g:'안개가 짙어 발밑만 보입니다. 발밑의 기울기만 보고 가장 낮은 곳을 찾아 깃발을 꽂으세요.',f:x=>(x-13)**2/16+1,df:x=>(x-13)/8,at:2,best:13,max:8,m:[4,6],top:12,w:'기울기의 부호는 <b>어느 쪽으로</b> 갈지, 크기는 <b>바닥에서 얼마나 먼지</b>를 알려 주었습니다. 바닥에서는 기울기가 0입니다.',h:'기울기가 음수이면 오른쪽으로 갈 때 내려갑니다. 두 곳의 기울기를 견주면 0이 될 자리도 짐작할 수 있습니다.'},
 {g:'이번 골짜기는 양쪽 비탈이 다르게 생겼습니다. 가장 낮은 곳에 깃발을 꽂으세요.',f:x=>x<7?(x-7)**2/8+1:(x-7)**2/30+1,df:x=>x<7?(x-7)/4:(x-7)/15,at:18,best:7,max:8,m:[4,6],top:8,w:'기울기의 부호가 바뀌면 바닥은 두 자리 <b>사이</b>에 있습니다. 비탈의 모양을 몰라도 사이를 좁혀 가면 찾습니다.',h:'기울기가 양수인 자리와 음수인 자리를 하나씩 찾으면 바닥은 어디에 있나요?'},
 {g:'이 산에서 가장 낮은 곳에 깃발을 꽂으세요. 기울기가 0이라고 다 끝난 것은 아닙니다.',...TWO,at:2,best:15.5,max:12,m:[7,10],top:9.5,w:'왼쪽 골짜기의 바닥도 기울기는 0이지만 가장 낮지는 않았습니다. 이런 곳을 <b>극소</b>라 하고, 산 전체에서 가장 낮은 곳과 구별합니다.',h:'한 곳에서 바닥을 찾았다면 멀리 뛰어 다른 비탈도 짚어 보세요.',q:'기울기가 0인 곳을 찾고도 더 찾아봐야 하는 까닭은 무엇인가요?',mis:[[v=>v.h[v.h.length-1]===5,'기울기가 0이면 가장 낮은 곳이라고 봄']]},
 {g:'이제 로봇이 걷습니다. 로봇은 «보폭 × 기울기»만큼 내리막으로 갑니다. 보폭 하나를 정해 세 걸음 안에 바닥까지 보내세요.',robot:1,f:x=>(x-12)**2/10+1,df:x=>(x-12)/5,at:3,best:12,K:3,v:{e:1},p:[PE],top:15,w:'보폭이 작으면 못 미치고, 너무 크면 바닥을 건너뛰어 더 높이 올라갑니다. 이렇게 내려가는 방법이 <b>경사하강법</b>이고 인공지능이 배우는 방식입니다.',h:'출발점의 기울기는 −1.8이고 바닥까지는 9칸입니다. 보폭이 얼마면 한 번에 닿나요?',mis:[[v=>v.e>10,'보폭이 클수록 빨리 닿는다고 봄']]},
 {g:'골짜기 둘인 그 산에 로봇을 보냅니다. 내려놓을 자리와 보폭을 정해 열두 걸음 안에 가장 낮은 곳까지 보내세요.',robot:1,...TWO,best:15.5,K:12,v:{e:1,s:2},p:[PS,PE],top:9.5,w:'같은 규칙이라도 <b>어디서 출발하느냐</b>에 따라 다른 골짜기에 갇힙니다. 그래서 인공지능을 가르칠 때는 출발점을 바꾸어 여러 번 해 봅니다.',h:'앞에서 두 골짜기의 자리를 찾았습니다. 두 골짜기를 가르는 고개는 어디쯤이었나요?',q:'인공지능이 엉뚱한 답에 머물렀을 때 무엇을 바꾸어 볼 수 있을까요?',mis:[[v=>v.s<10&&v.e<3,'가까운 골짜기에 갇히는 것을 생각하지 않음']]}];
export function robot(L,v){ const a=[L.p.length>1?v.s:L.at]; for(let i=0;i<L.K;i++){ const x=a[a.length-1]; if(Math.abs(x-L.best)<=.25) break; const y=x-v.e*L.df(x); a.push(y); if(y<0||y>20) break; } return a; }

/* ── core.js 가 부르는 것 ── */
const T={m:MAP,r:RAIN,f:FOG};
export function level2(id){ const m=/^([mrf])(\d)$/.exec(id), L=m&&T[m[1]][+m[2]]; return L?{t:m[1],L}:null; }
export function clean2(o,v){ const L=o.L, ok=n=>Number.isInteger(n)&&n>=0&&n<999;
  if(o.t==='m'){ if(!Array.isArray(v.o)||v.o.length>24||!ok(v.d)) return null; const ops=[]; for(const q of v.o){ if(!Array.isArray(q)||!['c','l'].includes(q[0])||!ok(q[1])||!ok(q[2])) return null; ops.push([q[0],q[1],q[2]]); } const G=draw(L,ops); return G&&G.P[v.d]?{o:ops,d:v.d}:null; }
  if(!Array.isArray(v.h)||!v.h.length||v.h.length>L.max) return null; const h=v.h.map(Number); return h.every(x=>x>=0&&x<=20&&x*2===Math.round(x*2))?{h}:null; }
export const free=o=>o.t==='m'||(o.t==='f'&&!o.L.robot);          /* 손잡이로 고르는 값이 아니라 직접 한 일을 보내는 판 */
export function look2(o,id,shots,run){ const L=o.L, v=shots[shots.length-1];
  if(o.t==='m'){ const got=new Set(); let bad=0, hit=-1; shots.forEach((s,i)=>{ const G=draw(L,s.o), t=treasure(L,G), k=t.findIndex(p=>far(p,G.P[s.d])<1e-3); if(k<0) bad++; else got.add(k); if(i===shots.length-1) hit=k; }); const all=treasure(L,draw(L,[])).length; return {ok:got.size>=all,hit:hit>=0,got:got.size,all,bad,n:v.o.length}; }
  if(o.t==='r'){ const r=rainOne(id,v,run,shots.length-1); return {...r,n:shots.filter((s,i)=>!rainOne(id,s,run,i).luck).length}; }
  const a=L.robot?robot(L,v):v.h, x=a[a.length-1], ok=Math.abs(x-L.best)<=.25; return {ok,x,a,n:shots.length,flat:!ok&&Math.abs(L.df(x))<.02,out:x<0||x>20}; }
export function stars2(o,id,shots,run){ const L=o.L, r=look2(o,id,shots,run); if(o.t==='m') return r.n<=L.par&&!r.bad?3:r.n<=L.par+3&&r.bad<2?2:1; if(o.t==='r'||L.robot) return L.one?(r.n<2?3:r.n<4?2:1):r.n<3?3:r.n<5?2:1; const h=shots[shots.length-1].h.length; return r.n<2&&h<=L.m[0]?3:r.n<3&&h<=L.m[1]?2:1; }
/* 선생님 화면에 보일 한 줄 */
export const shot2=(o,v)=>o.t==='m'?`${v.o.length}번 그리고 ${v.d<o.L.P.length?'처음 점':'만난 점 '+(v.d-o.L.P.length+1)}을 팜`:o.t==='r'?(o.L.aim?`한 판에 ${o.L.NN[v.N]}번 던지기`:`${v.c}번으로 예보`):o.L.robot?`보폭 ${v.e}${o.L.p.length>1?`, ${v.s} 자리에서 출발`:''}`:v.h.join(' → ')+'에 깃발';
