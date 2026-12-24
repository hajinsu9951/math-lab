/* 문제와 채점 규칙. 화면(브라우저)과 서버(Node)가 똑같은 이 파일을 쓴다. 화면 그리는 것은 여기에 넣지 않는다. */
import {level2,clean2,look2,stars2,free} from './core2.js';
import {NEW3,level3,clean3,look3,stars3} from './core3.js';
export const TBV=[.5,1,2,3];                                  /* 삼각함수 b 가 고를 수 있는 값 */
const near=(a,b,e=1e-6)=>Math.abs(a-b)<e;
const LA={k:'a',n:'앞에 곱한 수 a',min:-4,max:4,step:.5}, LB={k:'b',n:'더하는 수 b',min:-8,max:8,step:1};
const QA={k:'a',n:'앞에 곱한 수 a',min:-4,max:4,step:.5,skip:0}, QP={k:'p',n:'괄호 안의 수 p',min:-6,max:6,step:1}, QQ={k:'q',n:'더하는 수 q',min:-6,max:8,step:1};
const TA={k:'a',n:'앞에 곱한 수 a',min:1,max:3,step:1}, TB={k:'i',n:'x 에 곱한 수 b',min:0,max:3,step:1}, TC={k:'c',n:'더하는 수 c',min:-2,max:2,step:1}, TP={k:'p',n:'빼는 각 p',min:-1,max:11/6,step:1/6};
/* mis: 자주 나오는 잘못. 학생에게는 보이지 않고 선생님 화면에만 이름이 붙는다 */
export const WORLD=[
 {n:'일차함수',grade:'중2',f:(v,x)=>v.a*x+v.b,lv:[
  {g:'b 만 바꾸어 별 두 개를 지나게 하세요.',s:[[0,3],[2,5]],v:{a:1,b:-1},p:[LB],w:'b 를 바꾸면 직선이 통째로 오르내립니다. b 는 y축과 만나는 높이, <b>y절편</b>입니다.',h:'x = 0 인 별의 높이를 보세요. 그때 y 는 무엇과 같나요?',mis:[[v=>v.b===5,'x = 2 인 별의 높이 5 를 b 로 봄']]},
  {g:'이번에는 a 만 바꿉니다.',s:[[1,3],[3,7]],v:{a:-1,b:1},p:[LA],w:'x 가 1 커질 때 y 가 변하는 양이 <b>기울기</b> a 입니다. 두 별 사이에서는 x 가 2 커질 때 y 가 4 커졌습니다.',h:'왼쪽 별에서 오른쪽 별까지 옆으로 몇 칸, 위로 몇 칸인가요?',mis:[[v=>v.a===4,'y 가 변한 양 4 를 그대로 기울기로 씀'],[v=>v.a===.5,'가로 ÷ 세로로 셈함'],[v=>v.a===3,'별 (1, 3) 의 y 를 기울기로 씀']]},
  {g:'a 와 b 를 함께 정하세요.',s:[[0,-2],[2,4]],v:{a:1,b:1},p:[LA,LB],w:'y축 위의 별이 b 를, 두 별 사이의 오름이 a 를 정합니다.',h:'먼저 정하기 쉬운 수는 a 인가요, b 인가요?',q:'a 와 b 는 저마다 직선의 무엇을 바꾸었나요?',mis:[[v=>v.a===2&&v.b===-2,'오른 만큼을 6 이 아니라 4 로 셈함'],[v=>v.b===2,'b 의 부호를 반대로 씀']]},
  {g:'내려가는 길입니다.',s:[[0,5],[4,1]],v:{a:1,b:2},p:[LA,LB],w:'x 가 커질 때 y 가 작아지면 기울기는 음수입니다.',h:'오른쪽으로 4칸 갈 때 높이는 어떻게 변하나요?',mis:[[v=>v.a===1&&v.b===5,'내려가는데 기울기를 양수로 씀'],[v=>v.a===-4,'y 가 변한 양을 그대로 기울기로 씀']]},
  {g:'완만한 길입니다. 별 세 개를 한 번에 지나 보세요.',s:[[0,1],[4,3],[8,5]],v:{a:2,b:0},p:[LA,LB],w:'4칸 갈 때 2칸 오르면 1칸 갈 때는 반 칸 오릅니다. 기울기는 1/2 입니다.',h:'옆으로 4칸에 위로 2칸입니다. 옆으로 1칸이면요?',mis:[[v=>v.a===2&&v.b===1,'가로 ÷ 세로로 셈함']]},
  {g:'y축 위에 별이 없습니다. b 를 어떻게 알아낼까요?',s:[[2,1],[5,7]],v:{a:1,b:0},p:[LA,LB],w:'기울기를 먼저 구한 뒤, 별에서 x = 0 까지 거꾸로 걸어가면 b 가 나옵니다.',h:'기울기를 구한 뒤 별 (2, 1) 에서 왼쪽으로 2칸 가 보세요.',q:'y축 위에 별이 없을 때 b 를 찾는 방법을 적어 보세요.',mis:[[v=>v.a===2&&v.b===1,'별 (2, 1) 의 y 를 y절편으로 봄']]},
  {g:'별을 지나고, 두 기둥 사이의 문도 통과하세요.',s:[[0,1]],gate:[4,2,4],v:{a:1,b:1},p:[{...LA,min:-1,max:2,step:1/8}],w:'답이 하나가 아닙니다. 1/4 보다 크고 3/4 보다 작은 a 는 모두 통과합니다.',h:'x = 4 일 때 y 가 2 보다 크고 4 보다 작아야 합니다.',mis:[[v=>v.a===.25||v.a===.75,'기둥 끝에 닿는 값을 답에 넣음']]},
  {g:'직선 두 개로 별 다섯 개를 모두 지나세요.',two:1,s:[[0,0],[1,2],[2,4],[3,3],[5,1]],v:{a:1,b:0},p:[LA,LB],w:'(2, 4) 는 두 직선이 함께 지나는 별입니다. y = 2x 와 y = −x + 6 을 모두 만족하는 자리, 곧 <b>연립방정식의 해</b>입니다.',h:'한 줄로 늘어선 별을 셋씩 묶어 보세요. 두 묶음에 다 들어가는 별이 있습니다.',q:'두 직선이 함께 지나는 별의 좌표는 두 식과 어떤 관계인가요?'}]},
 {n:'이차함수',grade:'중3',f:(v,x)=>v.a*(x-v.p)**2+v.q,lv:[
  {g:'q 만 바꾸어 별 세 개를 지나게 하세요.',s:[[0,2],[1,3],[-2,6]],v:{a:1,p:0,q:-2},p:[QQ],yr:[-3,9],w:'q 를 바꾸면 포물선이 통째로 오르내립니다.',h:'x = 0 인 별의 높이를 보세요.'},
  {g:'오른쪽에 있는 별입니다. p 를 정하세요.',s:[[3,0],[2,1],[5,4]],v:{a:1,p:0,q:0},p:[QP],yr:[-3,9],w:'오른쪽으로 3칸 옮겼는데 식은 (x − 3)² 입니다. x = 3 을 넣어야 괄호 안이 0 이 되기 때문입니다.',h:'가장 낮은 별에서 괄호 안은 0 이어야 합니다.',mis:[[v=>v.p===-3,'옮긴 방향과 부호를 반대로 봄']]},
  {g:'이번에는 왼쪽입니다. 식의 부호가 어떻게 될까요?',s:[[-2,0],[0,4],[-3,1]],v:{a:1,p:2,q:0},p:[QP],yr:[-3,9],w:'왼쪽으로 2칸이면 p = −2 이고, 식은 (x + 2)² 이 됩니다.',h:'x = −2 를 넣을 때 괄호 안이 0 이 되려면요?',q:'오른쪽으로 옮겼는데 식에는 왜 빼기가 나올까요?',mis:[[v=>v.p===2,'옮긴 방향과 부호를 반대로 봄']]},
  {g:'폭이 다릅니다. a 를 정하세요.',s:[[0,0],[2,2],[4,8]],v:{a:2,p:0,q:0},p:[QA],yr:[-3,9],w:'a 의 크기가 1 보다 작으면 x² 보다 넓게 벌어집니다.',h:'x = 2 일 때 x² 은 4 입니다. y 는 얼마여야 하나요?',mis:[[v=>v.a===1,'x² 이 아니라 x 에 곱한다고 봄']]},
  {g:'뒤집힌 포물선입니다. 세 수를 모두 정하세요.',s:[[2,5],[0,1],[4,1]],v:{a:1,p:0,q:0},p:[QA,QP,QQ],yr:[-4,8],w:'높이가 같은 두 별의 한가운데에 꼭짓점이 있습니다.',h:'(0, 1) 과 (4, 1) 은 높이가 같습니다. 꼭짓점의 x 는 어디일까요?',mis:[[v=>v.a===1&&v.p===2&&v.q===5,'뒤집힌 모양인데 a 를 양수로 씀'],[v=>v.p===-2,'옮긴 방향과 부호를 반대로 봄']]},
  {g:'꼭짓점이 보이지 않습니다. 대칭으로 찾아보세요.',s:[[1,0],[5,0],[0,5]],v:{a:1,p:0,q:0},p:[{...QA,min:-2,max:2},QP,QQ],yr:[-6,7],w:'(1, 0) 과 (5, 0) 의 한가운데가 x = 3 입니다. 별 하나를 넣으면 q = −4 가 나옵니다.',h:'먼저 p 를 정한 뒤, 별 두 개를 식에 넣어 견주어 보세요.',q:'꼭짓점이 보이지 않을 때 무엇부터 찾았나요?',mis:[[v=>v.q===5,'별 (0, 5) 의 y 를 꼭짓점 높이로 봄'],[v=>v.p===-3,'옮긴 방향과 부호를 반대로 봄']]},
  {g:'별 두 개를 지나고, 꼭대기가 두 기둥 사이에 오게 하세요.',s:[[0,0],[4,0]],gate:[2,3,5],v:{a:-.5,p:2,q:4},p:[{...QA,min:-2,max:-1/8,step:1/8},{...QQ,min:0,max:8,step:.5}],yr:[-3,9],w:'(0, 0) 을 지나려면 q = −4a 여야 합니다. 그래서 a 는 −5/4 보다 크고 −3/4 보다 작으면 됩니다.',h:'x = 0 을 넣으면 4a + q 입니다. 이 값이 0 이어야 합니다.'},
  {g:'꼭짓점은 (−1, 3) 입니다. 종이에 셈해 한 번에 맞혀 보세요.',one:1,vert:[-1,3],s:[[1,-5],[-1,3]],v:{a:1,p:0,q:0},p:[QA,QP,QQ],yr:[-7,6],w:'꼭짓점을 넣으면 y = a(x + 1)² + 3 이고, (1, −5) 를 넣으면 4a + 3 = −5, 곧 a = −2 입니다.',h:'꼭짓점으로 p 와 q 를 먼저 쓰고, 남은 별을 식에 넣으세요.',q:'별 하나와 꼭짓점만으로 식이 정해지는 까닭은 무엇인가요?',mis:[[v=>v.p===1,'옮긴 방향과 부호를 반대로 봄'],[v=>v.a===2&&v.p===-1,'a 의 부호를 놓침'],[v=>v.a===-4&&v.p===-1,'가로 2칸을 제곱하지 않고 나눔']]}]},
 {n:'삼각함수',grade:'대수',trig:1,f:(v,x)=>v.a*Math.sin(TBV[v.i]*(x-(v.p||0)*Math.PI))+(v.c||0),lv:[
  {g:'물결의 높이를 맞추세요.',s:[[.5,3],[1.5,-3]],v:{a:1,i:1},p:[TA],w:'a 는 가운데에서 꼭대기까지의 높이, <b>진폭</b>입니다.',h:'sin x 의 가장 큰 값은 1 입니다.'},
  {g:'물결의 빠르기를 맞추세요.',s:[[.25,2],[.75,-2]],v:{a:2,i:1},p:[TB],w:'x 에 2 를 곱하면 물결이 두 배 촘촘해져 <b>주기</b>가 2π 에서 π 로 줄어듭니다.',h:'sin 은 각이 π/2 일 때 가장 큽니다. π/4 에 얼마를 곱하면 π/2 인가요?',mis:[[v=>v.i===0,'주기가 줄면 b 도 줄어든다고 봄']]},
  {g:'물결이 떠 있는 높이를 맞추세요.',s:[[0,2],[.5,3],[1.5,1]],v:{a:1,i:1,c:-1},p:[TC],w:'c 는 물결의 한가운데 높이입니다.',h:'가장 높은 별과 가장 낮은 별의 한가운데는 얼마인가요?',q:'a, b, c 는 물결의 무엇을 바꾸었나요?',mis:[[v=>v.c===1,'가장 낮은 별의 높이를 c 로 봄']]},
  {g:'높이와 빠르기를 함께 맞추세요.',s:[[1/6,3],[.5,-3]],v:{a:1,i:1},p:[TA,TB],w:'꼭대기에서 골짜기까지가 반 주기입니다. π/2 − π/6 = π/3 이므로 주기는 2π/3, b 는 3 입니다.',h:'꼭대기에서 골짜기까지는 주기의 얼마인가요?'},
  {g:'천천히 흔들리는 물결입니다.',s:[[1,2],[3,-2]],v:{a:1,i:2},p:[TA,TB],w:'b 가 1/2 이면 주기는 두 배인 4π 가 됩니다.',h:'꼭대기에서 골짜기까지 2π 입니다. 주기는 얼마인가요?',mis:[[v=>v.i===2,'주기가 2배면 b 도 2배라고 봄']]},
  {g:'물결을 옆으로 옮기세요.',s:[[1/3,0],[5/6,2]],v:{a:2,i:1,p:0},p:[TP],w:'오른쪽으로 π/3 옮기면 x 자리에 x − π/3 이 들어갑니다.',h:'올라가며 0 을 지나는 자리가 어디로 옮겨 갔나요?',q:'주기를 식에서 바로 읽는 방법을 적어 보세요.',mis:[[v=>near(v.p,-1/3),'옮긴 방향과 부호를 반대로 봄']]},
  {g:'세 수를 모두 정하세요.',s:[[0,1],[.25,3],[.75,-1]],v:{a:1,i:1,c:0},p:[TA,TB,TC],w:'가운데 높이 c, 진폭 a, 주기에서 b 를 차례로 읽었습니다.',h:'가장 높은 3 과 가장 낮은 −1 의 한가운데부터 찾으세요.',mis:[[v=>v.a===3,'가장 큰 값 3 을 진폭으로 봄']]},
  {g:'옆으로만 옮겨 별 세 개를 지나세요.',one:1,s:[[0,1],[.5,0],[1,-1]],v:{a:1,i:1,p:0},p:[TP],w:'답이 둘입니다. −π/2 와 3π/2 는 한 바퀴 차이라 같은 곡선이 되고, 이 곡선이 <b>cos x</b> 입니다.',h:'x = 0 에서 가장 높으려면 sin 의 꼭대기를 어디로 옮겨야 하나요?',q:'식은 다른데 곡선이 같은 까닭은 무엇인가요?',mis:[[v=>near(v.p,.5),'옮긴 방향과 부호를 반대로 봄']]}]}];

export const CAR=[
 {g:'같은 빠르기로 달려 24 m 정지선에 멈추세요.',t:'이 판에서는 시간이 다 되면 바로 멈춘다고 봅니다.',box:1,tm:10,vr:[0,10],road:50,goal:24,v:{v:6,T:6},p:[{k:'v',n:'속도 (m/s)',min:1,max:10,step:1},{k:'T',n:'달리는 시간 (초)',min:1,max:10,step:1}],pts:s=>[[0,s.v],[s.T,s.v]],hd:[{at:s=>[s.T,s.v],kt:'T',kv:'v'}],w:'달린 거리는 속도 × 시간, 곧 그래프 아래 <b>네모의 넓이</b>입니다.',h:'그래프 아래 네모의 넓이가 24 가 되려면요?'},
 {g:'멈춘 데서 출발해 8초 뒤 40 m 에 멈추세요. 꼭대기 자리를 달리해 두 번 맞혀야 합니다.',need:2,tm:8,vr:[0,14],road:60,goal:40,v:{tp:4,v:6},p:[{k:'v',n:'가장 빠를 때 속도 (m/s)',min:1,max:14,step:1},{k:'tp',n:'가장 빠른 때 (초)',min:1,max:7,step:1}],pts:s=>[[0,0],[s.tp,s.v],[8,0]],hd:[{at:s=>[s.tp,s.v],kt:'tp',kv:'v'}],w:'꼭대기를 옆으로 옮겨도 밑변과 높이가 같아 <b>세모의 넓이</b>는 그대로입니다. 그래서 거리도 같습니다.',h:'세모의 넓이는 밑변 × 높이 ÷ 2 입니다. 밑변은 8 입니다.',mis:[[s=>s.v===5,'세모인데 2 로 나누지 않음']]},
 {g:'10 m/s 를 넘지 않고 10초 만에 70 m 를 가서 멈추세요.',tm:10,vr:[0,12],road:100,goal:70,v:{a:2,b:4},p:[{k:'a',n:'속도를 다 올린 때 (초)',min:1,max:9,step:1},{k:'b',n:'줄이기 시작한 때 (초)',min:1,max:9,step:1}],fix:(s,k)=>{ if(s.a>s.b){ if(k==='a') s.b=s.a; else s.a=s.b; } },pts:s=>[[0,0],[s.a,10],[s.b,10],[10,0]],hd:[{at:s=>[s.a,10],kt:'a'},{at:s=>[s.b,10],kt:'b'}],w:'사다리꼴의 넓이는 (10 + 윗변) × 10 ÷ 2 입니다. 윗변, 곧 10 m/s 로 달린 시간이 4초이면 70 m 입니다.',h:'사다리꼴의 아랫변은 10, 높이는 10 입니다. 윗변이 얼마여야 넓이가 70 인가요?',q:'속도 그래프를 보고 달린 거리를 아는 방법을 적어 보세요.',mis:[[s=>s.b-s.a===7,'빠르게 달린 7초만 거리로 셈함']]},
 {g:'20 m/s 로 달리다가 40 m 앞 정지선에 멈추세요.',t:'브레이크를 밟으면 속도가 고르게 줄어듭니다.',tm:10,vr:[0,24],road:110,goal:40,v:{T:7},p:[{k:'T',n:'멈출 때까지 걸리는 시간 (초)',min:1,max:10,step:.5}],pts:s=>[[0,20],[s.T,0]],hd:[{at:s=>[s.T,0],kt:'T'}],w:'20 × 4 ÷ 2 = 40 입니다. 1초마다 5 m/s 씩 줄인 셈입니다.',h:'높이가 20 인 세모의 넓이가 40 이 되려면 밑변은요?',mis:[[s=>s.T===2,'세모인데 2 로 나누지 않음']]},
 {g:'같은 브레이크로 10 m/s 에서 멈춥니다. 몇 m 를 갈까요? 정지선을 놓으세요.',t:'20 m/s 에서는 40 m 를 가서 멈추었습니다. 속도가 절반입니다.',place:1,tm:10,vr:[0,24],road:50,ans:10,v:{d:30},p:[{k:'d',n:'정지선 자리 (m)',min:0,max:50,step:5}],pts:()=>[[0,10],[2,0]],hd:[],w:'속도가 절반이면 걸리는 시간도 절반이라, 넓이는 절반의 절반입니다. 속도가 2배면 멈추는 거리는 <b>4배</b>가 됩니다.',h:'1초마다 5 m/s 씩 줄어드니 2초 만에 멈춥니다. 세모의 넓이를 셈해 보세요.',mis:[[s=>s.d===20,'속도가 절반이면 거리도 절반이라고 봄']]},
 {g:'30 m 깃발까지 갔다가 18 m 자리로 돌아와 멈추세요.',tm:10,vr:[-12,14],road:50,goal:18,flag:30,v:{v:6,u:-3},p:[{k:'v',n:'앞으로 갈 때 가장 빠른 속도',min:1,max:14,step:1},{k:'u',n:'뒤로 갈 때 가장 빠른 속도',min:-12,max:0,step:1}],pts:s=>[[0,0],[2,s.v],[6,0],[8,s.u],[10,0]],hd:[{at:s=>[2,s.v],kv:'v'},{at:s=>[8,s.u],kv:'u'}],w:'속도가 음수이면 뒤로 갑니다. 자리는 30 − 12 = 18 m 만큼 바뀌었지만, 움직인 거리는 30 + 12 = <b>42 m</b> 입니다.',h:'축 위의 세모는 밑변이 6, 축 아래의 세모는 밑변이 4 입니다.',q:'자리가 바뀐 만큼과 움직인 거리는 어떻게 다른가요?',mis:[[s=>s.u===-9,'돌아올 자리 18 을 돌아가는 거리로 봄'],[s=>s.v===5,'세모인데 2 로 나누지 않음']]},
 {g:'속도가 곡선으로 변합니다. 6초 동안 18 m 를 가서 멈추세요.',t:'속도는 v = kt(6 − t) 입니다. 칸을 세어 넓이를 어림해 보세요.',tm:6,vr:[0,14],road:60,goal:18,v:{k:1},p:[{k:'k',n:'곡선의 높이를 정하는 k',min:.25,max:1.5,step:.25}],curve:(s,t)=>s.k*t*(6-t),T:6,hd:[{at:s=>[3,9*s.k],kv:'k',m:1/9}],w:'곡선 아래 넓이는 네모나 세모로 못 재지만, 아주 잘게 나누어 더하면 구할 수 있습니다. 그것이 <b>정적분</b>이고 여기서는 36k 입니다.',h:'k = 1 일 때 넓이를 칸으로 어림하고, k 를 반으로 줄이면 넓이가 어떻게 될지 생각해 보세요.'},
 {g:'20 m/s 로 달리다 앞차를 봅니다. 1초 뒤에야 브레이크를 밟으면 몇 m 를 갈까요?',t:'정지선을 놓아 보세요. 셈해서 한 번에 맞히면 별 세 개입니다.',one:1,place:1,tm:10,vr:[0,24],road:100,ans:60,v:{d:30},p:[{k:'d',n:'정지선 자리 (m)',min:0,max:100,step:5}],pts:()=>[[0,20],[1,20],[5,0]],hd:[],w:'놀라서 밟기까지 1초 동안 이미 20 m 를 갑니다. 그래서 앞차와 떨어져 있어야 합니다.',h:'네모 하나와 세모 하나로 나누어 보세요.',q:'앞차와 거리를 두어야 하는 까닭을 그래프로 설명해 보세요.',mis:[[s=>s.d===40,'늦게 밟은 1초 동안의 20 m 를 빼먹음'],[s=>s.d===100,'세모인데 2 로 나누지 않음']]}];

/* ── 판 이름: s세계-판 (별 잇기), c판 (정지선), l단계 (땅따먹기), b문제 (징검다리) ── */
export function levelOf(id){ let m; if((m=/^s([0-2])-([0-7])$/.exec(id))) return {t:'s',W:WORLD[+m[1]],L:WORLD[+m[1]].lv[+m[2]]}; if((m=/^c([0-7])$/.exec(id))) return {t:'c',L:CAR[+m[1]]}; return level2(id)||level3(id); }
/* 고를 수 있는 값인지 살피고, 손대지 않는 값은 처음 값으로 채운다 */
export function clean(id,v){ const o=levelOf(id); if(!o||!v||typeof v!=='object') return null; if(NEW3.includes(o.t)) return clean3(o,v); if(free(o)) return clean2(o,v); const r={...o.L.v};
  for(const p of o.L.p){ const x=Number(v[p.k]); if(!Number.isFinite(x)||x<p.min-1e-6||x>p.max+1e-6||x===p.skip) return null; const n=Math.round((x-p.min)/p.step); if(!near(p.min+n*p.step,x,1e-5)) return null; r[p.k]=Math.round((p.min+n*p.step)*1e9)/1e9; }
  return o.t==='c'&&o.L.fix&&r.a>r.b?null:r; }
export const carPoly=(L,s)=>L.curve?Array.from({length:241},(_,i)=>[L.T*i/240,L.curve(s,L.T*i/240)]):L.pts(s);
export const carVel=(P,t)=>{ for(let i=1;i<P.length;i++) if(t<=P[i][0]){ const [a,b]=P[i-1],[c,d]=P[i]; return c===a?d:b+(d-b)*(t-a)/(c-a); } return 0; };
export const carPos=(P,t)=>{ let x=0,mx=0,len=0; for(let i=1;i<P.length;i++){ const a=P[i-1][0], c=Math.min(P[i][0],t); if(c<=a) break; const d=(P[i-1][1]+carVel([P[i-1],P[i]],c))/2*(c-a); x+=d; len+=Math.abs(d); mx=Math.max(mx,x); } return {x,mx,len}; };   /* x 자리, len 움직인 거리 */
/* 한 번 쏜(달린) 결과 */
export function look(id,shots,run=''){ const o=levelOf(id); if(NEW3.includes(o.t)) return look3(o,id,shots,run); if('mrf'.includes(o.t)) return look2(o,id,shots,run); const L=o.L, cur=shots[shots.length-1];
  if(o.t==='s'){ const k=o.W.trig?Math.PI:1, sh=shots.slice(-(L.two?2:1)), miss=L.s.filter(s=>!sh.some(q=>near(o.W.f(q,s[0]*k),s[1]))); let gy=null,gate=true; if(L.gate){ gy=o.W.f(cur,L.gate[0]); gate=gy>L.gate[1]+1e-9&&gy<L.gate[2]-1e-9; } const vert=!L.vert||(near(cur.p,L.vert[0])&&near(cur.q,L.vert[1])); return {ok:!miss.length&&gate&&vert,miss,gate,gy,vert,dev:L.s.map(s=>+(o.W.f(cur,s[0]*k)-s[1]).toFixed(6))}; }
  const r=carPos(carPoly(L,cur),99), d=+(r.x-(L.place?cur.d:L.goal)).toFixed(2), flag=!L.flag||Math.abs(r.mx-L.flag)<.05, hit=Math.abs(d)<.05&&flag;
  let done=1; if(L.need) done=new Set(shots.filter(q=>look1(L,q)).map(q=>q.tp)).size; return {ok:hit&&(!L.need||done>=L.need),hit,done,d,x:r.x,mx:r.mx,flag}; }
const look1=(L,q)=>Math.abs(carPos(carPoly(L,q),99).x-L.goal)<.05;
export function starsOf(id,n,shots,run=''){ const o=levelOf(id); if(NEW3.includes(o.t)) return stars3(o,id,shots,run); if('mrf'.includes(o.t)) return stars2(o,id,shots,run); const L=o.L, m=L.one?[1,3]:(L.two||L.need)?[3,6]:[2,4]; return n<=m[0]?3:n<=m[1]?2:1; }
export function misOf(id,v){ const L=levelOf(id).L; for(const [f,t] of L.mis||[]) if(f(v)) return t; return ''; }

/* ── 약수 땅따먹기 ── */
export const LAND=[{n:'익히기',N:10,op:'f',g:'친구와 번갈아 골라 보세요.'},{n:'수수께끼',N:10,op:'h',g:'컴퓨터가 나중에 합니다. 이길 수 있을까요?'},{n:'뒤집기',N:20,op:'h',g:'판이 커졌습니다. 이기는 첫 수를 찾아보세요.'},{n:'도전',N:40,op:'h',g:'이기는 첫 수가 둘뿐입니다.'},{n:'징검다리',bridge:1,g:''}];
export const legal=(N,hist)=>{ const a=[], c=hist[hist.length-1]; for(let x=1;x<=N;x++) if(!hist.includes(x)&&(c===undefined?x%2===0:x%c===0||c%x===0)) a.push(x); return a; };
export function validGame(N,hist){ for(let i=0;i<hist.length;i++) if(!legal(N,hist.slice(0,i)).includes(hist[i])) return false; return true; }
/* 남은 수에서 둘씩 짝지을 수 있는 가장 많은 쌍의 수(에드먼즈). 지금 수가 «빠지면 쌍이 줄어드는 수» 이면 둘 차례인 쪽이 이긴다. */
export function pairMax(V){
  const adj={}, mate={}; V.forEach(v=>{ mate[v]=0; adj[v]=V.filter(w=>w!==v&&(w%v===0||v%w===0)); });
  function aug(root){
    const base={},par={},used=new Set([root]),q=[root]; V.forEach(v=>{ base[v]=v; par[v]=0; });
    const lca=(a,b)=>{ const s=new Set(); for(;;){ a=base[a]; s.add(a); if(!mate[a]) break; a=par[mate[a]]; } for(;;){ b=base[b]; if(s.has(b)) return b; b=par[mate[b]]; } };
    const mark=(v,b,ch,bl)=>{ while(base[v]!==b){ bl.add(base[v]); bl.add(base[mate[v]]); par[v]=ch; ch=mate[v]; v=par[mate[v]]; } };
    while(q.length){ const v=q.shift(); for(let w of adj[v]){ if(base[v]===base[w]||mate[v]===w) continue;
      if(w===root||(mate[w]&&par[mate[w]])){ const b=lca(v,w), bl=new Set(); mark(v,b,w,bl); mark(w,b,v,bl); V.forEach(i=>{ if(bl.has(base[i])){ base[i]=b; if(!used.has(i)){ used.add(i); q.push(i); } } }); }
      else if(!par[w]){ par[w]=v; if(!mate[w]){ while(w){ const pv=par[w], nx=mate[pv]; mate[w]=pv; mate[pv]=w; w=nx; } return true; } used.add(mate[w]); q.push(mate[w]); } } }
    return false; }
  let m=0; V.forEach(v=>{ if(!mate[v]&&aug(v)) m++; }); return m; }
export const moverWins=(alive,v)=>pairMax(alive)>pairMax(alive.filter(x=>x!==v));   /* 지금 수가 v 일 때 둘 차례인 쪽이 이기나 */
export const bestMoves=(N,hist)=>{ const al=[]; for(let x=1;x<=N;x++) if(!hist.includes(x)) al.push(x); return legal(N,hist).filter(w=>!moverWins(al,w)); };
export const BRIDGE=[[40,12,18],[60,8,12],[100,18,24],[100,14,21],[100,35,49]];
export function bridgeAns(i){ const [N,a,b]=BRIDGE[i], D=[],M=[]; for(let x=2;x<=N;x++){ if(x===a||x===b) continue; if(a%x===0&&b%x===0) D.push(x); else if(x%a===0&&x%b===0) M.push(x); } return {N,a,b,D,M}; }
