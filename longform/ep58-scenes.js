/* ════════════════════════════════════════════════════════════════════
   장면 (LF.58 동네 헬스장 vs 구민체육센터 계산서 — 회원 300명 · 몫 300만 · 공공 월 4만 9,500 · 60명 옮기면 −60만 · 따라 내리면 −15만 · 옆 가게 바닥 5만 · 공공은 바닥이 없다)
   원문: 동작구시설관리공단 요금표 (49,500 · 월~금 06:00~21:50 · 토 09:00~16:50 · PT 1:1 월10회 50만) · 매일신문 2026.1.8 (대구 구립 센터 운영비 · 수익)
         세계일보 2026.8.1 (공공시설 344곳 적자 6,743억 · 흑자 9.3%) · 세계일보 2026.9.24 (2025 헬스장 폐업 577곳) · 헤럴드경제 2026.2.7 (서울 신규 개업 127 → 658 · 강남 30만 원대) · 강원일보 2023.1.31 (삼척)
   예시: 회원 300명 · 회비 6만 · 월세 600 · 인건비 600 · 관리 · 할부 300 · 밤 · 주말 회원 90명
   중심 그림: 회원 300명 판(사람 = 회원, 옮겨 가는 사람 = 빨강) · 민간 헬스장 ↔ 구민체육센터 건물 · 가격표 · 바닥선.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','8','0','0','0','0','0','0','−','1','5','0','0','0','0','0','0','='];   // 18000000 − 15000000 = 3,000,000 (0 여섯 개 · 여섯 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPU='#b98cff';
const fmt=v=>Math.round(v).toLocaleString('ko-KR');

/* 사람 하나 (회원) */
function man58(x,y,s,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y-14*s,9*s,0,7);ctx.fill();rr(x-11*s,y-3*s,22*s,20*s,7*s);ctx.fill();}
/* 회원 판 · n명 · cols 칸 · colFn(i) = 색(null 이면 그리지 않음) · dx(i) = 옆으로 밀기 */
function crowd58(x,y,n,cols,gx,gy,s,colFn,k=1,dx){for(let i=0;i<n;i++){const c=i%cols,r=Math.floor(i/cols);const kk=k>=1?1:P(k*n,i*.9,n*.1+1);if(kk<=0)continue;const col=colFn?colFn(i):'#c9ced9';if(!col)continue;
  const ox=dx?dx(i):0;ctx.globalAlpha*=kk;man58(x+c*gx+ox,y+r*gy,s,col);ctx.globalAlpha/=kk;}}
/* 상표 없는 민간 헬스장 앞 */
function gym58(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#2a3142';ctx.fillRect(-300,-190,600,370);
  ctx.fillStyle='#1d2433';ctx.fillRect(-320,-265,640,80);ctx.strokeStyle=o.sc||CORG;ctx.lineWidth=5;ctx.strokeRect(-316,-261,632,72);
  text(o.label||'헬스',0,-224,{f:'D',s:50,c:o.sc||CORG,max:600});
  ctx.fillStyle=o.shut?'#3a4152':'#fff4e8';rr(-270,-160,540,290,10);ctx.fill();
  if(!o.shut){for(let i=0;i<3;i++){const bx=-170+i*170;ctx.fillStyle='#59617a';rr(bx-60,40,120,26,6);ctx.fill();ctx.fillRect(bx+40,-30,10,74);ctx.fillStyle='#1d2433';rr(bx+20,-40,50,14,4);ctx.fill();
      if(i<(o.n??2)){ctx.fillStyle=o.pc||CORG;ctx.beginPath();ctx.arc(bx-10,-36,15,0,7);ctx.fill();rr(bx-24,-20,28,52,8);ctx.fill();}}
    ctx.strokeStyle='#59617a';ctx.lineWidth=10;line(-220,-110,-120,-110);ctx.fillStyle='#59617a';ctx.fillRect(-236,-130,16,40);ctx.fillRect(-120,-130,16,40);}
  else{ctx.fillStyle='#8a93a6';ctx.fillRect(-300,-180,600,360);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;for(let i=1;i<10;i++)line(-300,-180+i*36,300,-180+i*36);
    ctx.fillStyle='#fff';rr(-140,-100,280,170,8);ctx.fill();text(o.paper||'임대',0,-30,{f:'D',s:56,c:'#c22'});}
  ctx.fillStyle='#3b4252';ctx.fillRect(-340,170,680,10);
  if(o.price)group(250,-150,1,.12,1,()=>priceTag58(0,0,o.price,o.pcol||CY));
});}
/* 구민체육센터 (넓은 건물 · 깃대) */
function civic58(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#24427a';ctx.fillRect(-360,-170,720,350);
  ctx.fillStyle='#1b2f57';ctx.beginPath();ctx.moveTo(-390,-170);ctx.lineTo(0,-250);ctx.lineTo(390,-170);ctx.closePath();ctx.fill();
  ctx.fillStyle='#f4f0e6';rr(-300,-150,600,64,10);ctx.fill();text(o.label||'구민체육센터',0,-117,{f:'D',s:44,c:'#24427a',max:570});
  for(let i=0;i<4;i++){ctx.fillStyle=o.dark?'#3a4152':'#cfe2ff';rr(-300+i*155,-60,130,110,8);ctx.fill();}
  ctx.fillStyle=o.dark?'#3a4152':'#cfe2ff';rr(-60,70,120,110,6);ctx.fill();
  ctx.strokeStyle='#c9ced9';ctx.lineWidth=6;line(330,-170,330,-300);ctx.fillStyle=CBL;ctx.fillRect(333,-300,70,44);
  ctx.fillStyle='#3b4252';ctx.fillRect(-400,180,800,10);
  if(o.price)group(-300,-210,1,-.12,1,()=>priceTag58(0,0,o.price,o.pcol||CBL));
});}
/* 가격표 딱지 */
function priceTag58(x,y,str,col,o={}){group(x,y,o.s||1,0,o.alpha??1,()=>{const w=Math.max(200,str.length*30+60);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-w/2,-42);ctx.lineTo(w/2-20,-42);ctx.lineTo(w/2+20,0);ctx.lineTo(w/2-20,42);ctx.lineTo(-w/2,42);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1d2433';ctx.beginPath();ctx.arc(w/2-14,0,7,0,7);ctx.fill();text(str,-10,3,{f:'D',s:40,c:'#1d2433',max:w-60});
  if(o.strike){ctx.strokeStyle=CRED;ctx.lineWidth=8;line(-w/2+10,0,w/2-30,0);}});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function hbar58(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
/* 세로 막대 (아래에서 위) */
function col58(x,YB,bw,v,HM,col,k,label,o={}){text(label,x,YB+40,{f:'D',s:o.ls||32,c:'#fff',max:o.lm||300});if(o.sub)text(o.sub,x,YB+80,{f:'D',s:26,c:C.dim,max:o.lm||300});
  if(k<=0){text('?',x,YB-90,{f:'D',s:80,c:C.gold});return;}const h=Math.max(6,v*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;rr(x-bw/2,YB-h,bw,h,10);ctx.fill();
  text(o.vt||fmt(v),x,YB-h-34,{f:'D',s:o.vs||42,c:col,alpha:P(k,.4,.3),max:o.lm||300});}
/* 위아래 막대 (기준선 YB · 양수 위, 음수 아래) · 이름은 반대쪽 */
function pm58(x,YB,bw,v,HM,col,k,label,vt,o={}){text(label,x,v>=0?YB+40:YB-26,{f:'D',s:o.ls||30,c:'#fff',max:o.lm||340});if(k<=0){text('?',x,v>=0?YB-90:YB+110,{f:'D',s:80,c:C.gold});return;}
  const h=Math.max(6,Math.abs(v)*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;if(v>=0)rr(x-bw/2,YB-h,bw,h,10);else rr(x-bw/2,YB,bw,h,10);ctx.fill();
  text(vt,x,v>=0?YB-h-34:YB+h+38,{f:'D',s:o.vs||44,c:col,alpha:P(k,.4,.3),max:o.lm||340});}
/* 오른쪽 화살표 */
function arr58(x1,y,x2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;line(x1,y,x2-22,y);ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x2-30,y-18);ctx.lineTo(x2-30,y+18);ctx.closePath();ctx.fill();}
/* 아래로 내려가는 값 화살표 + 바닥선 (floor = 바닥 y, 없으면 화면 밖으로) */
function drop58(x,yTop,yEnd,col,k,lab){if(k<=0)return;const y=lerp(yTop,yEnd,E.out(Math.min(1,k)));ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=12;line(x,yTop,x,y-24);ctx.beginPath();ctx.moveTo(x,y+6);ctx.lineTo(x-26,y-30);ctx.lineTo(x+26,y-30);ctx.closePath();ctx.fill();
  if(lab)text(lab,x,yTop-36,{f:'D',s:36,c:col,max:420});}
/* 회원 300명 판 (20 × 15) · 왼쪽 */
const CX0=150,CY0=290,CGX=34,CGY=34;

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),o2=L('o2'),q2=K('o2',0);
      text('동네 헬스장 · 회원 300명',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      gym58(500,500,.95,{alpha:P(a,0,.3),n:3,price:'6만'});
      text(q0>=0?'한 달 몫 300만':'한 달 몫 ?',500,770,{f:'D',s:56,c:q0>=0?CGRN:C.gold,alpha:P(a,.2,.3)});
      if(o2>=0){civic58(1430,500,.85,{alpha:P(o2,0,.3),price:q2>=0?'4만 9,500':'?',pcol:q2>=0?CBL:'#c9ced9'});
        ctx.globalAlpha*=P(o2,.4,.3);arr58(830,330,1060,'#fff',6);text('걸어서 5분',945,290,{f:'D',s:32});ctx.globalAlpha/=P(o2,.4,.3)||1;}
      srcLine(o2>=0?'요금 = 동작구시설관리공단 동작구민체육센터 헬스 성인 월정기 (누리집 요금표) · 헬스장 장부 = 예시':'예시 헬스장 — 상표 없는 그림 · 회원 300명 × 6만 − 고정비 1,500만 = 300만');
    }else if(T<CT('o5')){
      const o3=L('o3'),q3=K('o3',0),o4=L('o4'),q4=K('o4',0);
      if(o4<0){
        text('다섯 명 중 한 명만 옮겨 가도',960,160,{f:'D',s:56,c:C.gold,alpha:P(o3,0,.3)});
        const mv=P(o3,.6,1.2);
        crowd58(CX0,CY0,300,20,CGX,CGY,1.1,i=>i%5===4?CRED:'#c9ced9',1,i=>i%5===4?mv*(900+((i%20)/19)*200-(CX0+(i%20)*CGX)):0);
        civic58(1560,520,.5,{});
        rowBox(1500,790,640,'남는 돈',q3>=0?'− 60만':'?',q3>=0?CRED:C.gold,{vs:56,h:110});
        srcLine('예시 계산 — 300명 중 60명(20%)이 옮기면 240명 × 6만 = 1,440만 − 1,500만 = −60만');
      }else{
        text('같은 값으로 따라 내리면',960,160,{f:'D',s:56,c:C.gold,alpha:P(o4,0,.3)});
        priceTag58(520,330,'6만',CY,{strike:true});arr58(700,330,880,'#fff');priceTag58(1080,330,'4만 9,500',CY);
        crowd58(330,470,300,25,26,26,.85,()=>CGRN,1);
        text('회원 300명 그대로',650,890-60,{f:'D',s:34,c:CGRN});
        if(q4>=0)stampBox('그래도 적자',1450,620,q4-.05,{s:70,c:CRED,bg:'rgba(40,10,10,.95)'});
        srcLine('예시 계산 — 300명 × 4만 9,500 = 1,485만 − 1,500만 = −15만');
      }
    }else if(T<CT('o6')){
      const o5=L('o5');
      text('옆에 생긴 게 무엇이냐에 따라',960,160,{f:'D',s:56,c:C.gold,alpha:P(o5,0,.3)});
      gym58(520,470,.8,{alpha:P(o5,0,.3),label:'옆 민간 헬스장',n:2});civic58(1400,470,.75,{alpha:P(o5,.3,.3)});
      text('VS',960,430,{f:'D',s:96,c:CRED,st:8,alpha:P(o5,.5,.3)});
      if(T>FR('o5',.5))pill('4장 · 5장에서',960,780,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.5),.3)});
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('경쟁을 재는 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['옮겨 가는 회원','따라 내리는 값','옆 가게의 바닥','공공의 바닥','남는 길'].forEach((s,i)=>pill(s,260+i*350,320,{s:32,bg:i===3?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['요금표 · 통계 = 공공기관 · 보도','헬스장 장부 = 예시','세금 따로 계산 안 함'].forEach((s,i)=>{const k=P(k10,.4+i*1.4,.3);if(k>0)pill(s,360+i*600,790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('동네 헬스장 계산서',960,200,{f:'D',s:104,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('회원 300명 · 몫 300만 · 구민체육센터 4만 9,500원 · 따라 내리면 · 바닥',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    gym58(560,640,.55,{alpha:P(a,.2,.3),n:2});civic58(1080,640,.5,{alpha:P(a,.3,.3)});drawMascot(1560,640,.65,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 예시 헬스장 ── */
  shop:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h5=L('h5');
    text('예시 헬스장 · 한 달',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
    const q1=K('h1',0),q2=K('h1',1);
    crowd58(CX0,CY0,300,20,CGX,CGY,1.1,()=>CORG,q1>=0?P(q1,0,1.2):0);
    if(q1<0)text('?',CX0+10*CGX,CY0+7*CGY,{f:'D',s:120,c:C.gold});
    text(q1>=0?'회원 300명':'회원 ?',CX0+9.5*CGX,CY0+15*CGY+30,{f:'D',s:40,c:CORG,alpha:P(a,.3,.3)});
    const X=1340,WW=900;
    rowBox(X,270,WW,'회원 × 회비',q1>=0?(q2>=0?'300명 × 6만':'300명 × ?'):'?',q1>=0?'#fff':C.gold,{vs:44,alpha:P(a,.2,.3)});
    if(h2>=0){const q=K('h2',0);rowBox(X,390,WW,'한 달 매출',q>=0?'1,800만':'?',q>=0?CGRN:C.gold,{vs:50,alpha:P(h2,0,.3)});}
    if(h3>=0){[['월세',0,CRED],['인건비',1,CRED],['관리 · 할부',2,CORG]].forEach(([l,j,col],i)=>{const q=K('h3',j),v=['600만','600만','300만'][j];
      group(X-300+i*300,530,1,0,P(h3,i*.3,.3),()=>{panel(-140,-60,280,120,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,0,-24,{f:'D',s:28,c:C.dim,max:250});text(q>=0?v:'?',0,24,{f:'D',s:40,c:q>=0?col:C.gold});});});}
    if(h4>=0){const q=K('h4',0);rowBox(X,670,WW,'고정비 (거의 전부)',q>=0?'1,500만':'?',q>=0?CRED:C.gold,{vs:50,alpha:P(h4,0,.3)});}
    if(h5>=0){rowBox(X,790,WW,'사장님 몫','?',C.gold,{vs:56,alpha:P(h5,.6,.3)});}
    srcLine(h5>=0?'예시 가정 — 회원 · 회비 · 고정비는 이 편의 예시 (회원 한 명 더에 드는 돈 ≈ 0 · 세금 · 사장님 손 값 따로 계산 안 함)':'예시 헬스장 — 상표 없는 그림 · 사람 하나 = 회원 한 명');
  }},
  /* ── 계산기 ── */
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='18000000 − 15000000 =';bigS='3,000,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('−',' − ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?76:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('매출 1,800만 − 고정비 1,500만',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3');
    if(c2>=0){const q=K('c2',0);rowBox(1320,320,1000,'사장님 몫',q>=0?'300만':'?',q>=0?CGRN:C.gold,{vs:60,ls:36});}
    if(c3>=0){const X0=840,WW=960,y=470,k=P(c3,0,.8);ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,110,12);ctx.fill();
      hbar58(X0,y,WW*5/6,110,'#59617a',k);hbar58(X0+WW*5/6,y,WW/6,110,CGRN,P(c3,.6,.5));
      text('고정비 1,500만',X0+WW*5/12,y+57,{f:'D',s:38,alpha:P(c3,.3,.3)});text('몫',X0+WW*11/12,y+57,{f:'D',s:36,c:C.ink,alpha:P(c3,.9,.3)});
      if(T>FR('c3',.3))stampBox('매출의 6분의 1',1320,700,P(T,FR('c3',.3),.1)*2,{s:60,c:C.gold,bg:'rgba(40,30,0,.92)'});}
    if(c2<0)text('예시 계산 (python3): 18,000,000 − 15,000,000 = 3,000,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 회원이 옮기면 ── */
  move:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6'),m7=L('m7');
    if(m3<0){
      text('5분 거리에 구민체육센터',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      gym58(500,490,.9,{alpha:P(a,0,.3),n:3});civic58(1420,490,.85,{alpha:P(a,.3,.3)});
      if(m2>=0){const q=K('m2',0),q1=K('m2',1);priceTag58(500,790,'우리 6만',CY,{alpha:P(m2,0,.3)});priceTag58(1420,790,q>=0?'공공 4만 9,500':'공공 ?',CBL,{alpha:P(m2,.2,.3)});
        if(q1>=0)stampBox('한 달 1만 500원 차이',960,300,q1-.05,{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});}
      srcLine('동작구시설관리공단 누리집 — 동작구민체육센터 헬스 성인 월정기 49,500원 · 청소년 44,000원 (2026.12.22 확인)');
      return;}
    if(m5<0){
      text('다섯 명 중 한 명이 옮기면',960,160,{f:'D',s:56,c:C.gold});
      const q3=K('m3',0),mv=q3>=0?P(q3,.2,1.4):0;
      crowd58(CX0,CY0,300,20,CGX,CGY,1.1,i=>i%5===4?(q3>=0?CRED:'#c9ced9'):'#c9ced9',1,i=>i%5===4?mv*(900+((i%20)/19)*200-(CX0+(i%20)*CGX)):0);
      if(q3>=0)text('60명',1020,CY0+15*CGY+30,{f:'D',s:40,c:CRED,alpha:P(q3,0,.3)});
      text('남은 240명',CX0+9.5*CGX,CY0+15*CGY+30,{f:'D',s:40,c:'#c9ced9',alpha:P(m3,.8,.3)});
      if(m4>=0){const q=K('m4',0);rowBox(1520,330,620,'매출 240 × 6만','1,440만',CGRN,{vs:44,ls:30,alpha:P(m4,0,.3)});rowBox(1520,450,620,'고정비','− 1,500만',CRED,{vs:44,alpha:P(m4,.3,.3)});
        rowBox(1520,590,620,'남는 돈',q>=0?'− 60만':'?',q>=0?CRED:C.gold,{vs:60,h:130});}
      const m4b=L('m4b');if(m4b>=0)pill('빠진 매출 360만 · 줄어든 비용 0원',1520,750,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(m4b,0,.3)});
      srcLine('예시 계산 — (300 − 60)명 × 6만 = 1,440만 − 1,500만 = −60만 · 회원 한 명 줄어도 월세 · 인건비는 그대로');
      return;}
    if(m7<0){
      text('회원 −20% → 몫 −120%',960,160,{f:'D',s:56,c:C.gold});
      const X0=1000,S=6.0,y1=300,y2=470;ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=4;line(X0,260,X0,640);
      text('0',X0,680,{f:'D',s:30,c:C.dim});
      text('회원',200,y1+50,{a:'right',f:'D',s:40});
      hbar58(X0-20*S,y1,20*S,100,CORG,P(m5,0,.5));text('− 20%',X0-20*S-20,y1+52,{a:'right',f:'D',s:44,c:CORG,alpha:P(m5,.3,.3)});
      text('몫',200,y2+50,{a:'right',f:'D',s:40});const q=K('m5',0);
      if(q>=0){const w=120*S*E.out(P(q,0,.8));ctx.fillStyle=CRED;rr(X0-Math.min(w,100*S),y2,Math.min(w,100*S),100,10);ctx.fill();
        if(w>100*S){ctx.fillStyle='#8b1a1a';rr(X0-w,y2,w-100*S,100,10);ctx.fill();}
        text('− 120%',X0+40,y2+52,{a:'left',f:'D',s:50,c:CRED,alpha:P(q,.6,.3)});text('0원 아래로',X0+40,y2+110,{a:'left',f:'D',s:28,c:C.dim,alpha:P(q,.8,.3)});}
      else text('?',X0+80,y2+50,{f:'D',s:80,c:C.gold});
      if(q>=0)stampBox('× 6',1500,380,q-.4,{s:90,c:C.gold,bg:'rgba(40,30,0,.92)'});
      if(m6>=0)pill('매출 1,800 나누기 몫 300 = 6배',1180,700,{s:40,bg:'rgba(255,255,255,.95)',alpha:P(m6,.5,.3)});
      srcLine('예시 계산 — 몫이 줄어드는 비율 = 회원이 줄어든 비율 × (매출 ÷ 몫) = 20% × 6 = 120%');
      return;}
    text('본전 회원 수',960,160,{f:'D',s:56,c:C.gold});
    const q=K('m7',0);
    crowd58(CX0,CY0,300,20,CGX,CGY,1.1,i=>i<250?CGRN:CRED,1);
    if(q>=0){const yb=CY0+12.5*CGY-20;ctx.strokeStyle=C.gold;ctx.lineWidth=6;ctx.setLineDash([16,10]);line(CX0-30,yb,CX0+20*CGX,yb);ctx.setLineDash([]);text('본전 250명',CX0+20*CGX+30,yb+4,{a:'left',f:'D',s:40,c:C.gold});}
    rowBox(1480,360,700,'본전 = 1,500만 나누기 6만',q>=0?'250명':'?',q>=0?C.gold:C.gold,{vs:56,ls:30});
    if(q>=0)stampBox('50명이면 0원',1480,600,q-.3,{s:60,c:CRED,bg:'rgba(40,10,10,.95)'});
    srcLine('예시 계산 — 1,500만 ÷ 6만 = 250명 · 빨강 50명 = 본전까지 남은 여유');
  }},
  /* ── 따라 내리면 ── */
  match:{draw(){
    const a=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5'),p6=L('p6'),p7=L('p7');
    if(p5<0){
      text('값을 4만 9,500원으로 따라 내리면',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      const n=p4>=0&&K('p4',0)>=0?364:300;
      priceTag58(560,290,'6만',CY,{strike:p2>=0,alpha:P(a,0,.3)});if(p2>=0){arr58(740,290,900,'#fff');priceTag58(1120,290,'4만 9,500',CY,{alpha:P(p2,0,.3)});}
      if(p2>=0)crowd58(150,395,n,32,30,32,.8,i=>i<300?CGRN:C.gold,1);
      if(p2>=0)text(n===364?'364명 (+64명)':'300명 다 지킴',630,395+12*32+34,{f:'D',s:38,c:n===364?C.gold:CGRN,alpha:P(p2,.3,.3)});
      if(p3>=0){const q=K('p3',0);rowBox(1480,450,700,'300 × 4만 9,500','1,485만',CGRN,{vs:44,ls:30,alpha:P(p3,0,.3)});rowBox(1480,590,700,'− 고정비 1,500만',q>=0?'− 15만':'?',q>=0?CRED:C.gold,{vs:56,ls:30,h:120});}
      if(p4>=0){const q=K('p4',0);rowBox(1480,740,700,'300만 남기려면',q>=0?'364명':'?',q>=0?C.gold:C.gold,{vs:56,ls:30,h:120,alpha:P(p4,0,.3)});}
      srcLine('예시 계산 — 300명 × 4만 9,500 = 1,485만 − 1,500만 = −15만 · (1,500만 + 300만) ÷ 4만 9,500 = 363.6 → 364명');
      return;}
    if(p7<0){
      text(p6<0?'공공 요금은 동네마다':'어디까지 따라 내릴까',960,160,{f:'D',s:56,c:C.gold});
      if(p6<0){civic58(620,500,.8,{label:'한 시민체육관',price:K('p5',0)>=0?'석 달 8만':'?'});
        text('강원 삼척 · 2023년 보도 당시',1350,420,{f:'D',s:44,alpha:P(p5,.3,.3)});text('공공 요금은 시설마다 다르다',1350,500,{f:'D',s:36,c:C.dim,alpha:P(p5,.6,.3)});
        srcLine('강원일보 2023.1.31 — 삼척시민체육관 헬스장 3개월 8만 원 (보도 당시)');return;}
      const YB=470,HM=.45,q=K('p6',0),q1=K('p6',1);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(300,YB,1640,YB);
      pm58(520,YB,240,300,HM,CGRN,P(p6,0,.4),'회비 6만','+300만');
      pm58(960,YB,240,-15,HM,CRED,P(p6,.3,.4),'4만 9,500','−15만');
      pm58(1400,YB,240,-600,HM,CRED,q>=0?P(q,0,.5):0,'3만','−600만');
      if(q1>=0)rowBox(1500,260,560,'300만 남기려면','600명',C.gold,{vs:48,ls:30,alpha:P(q1,0,.3)});
      srcLine('예시 계산 — 회원 300명 그대로일 때 · 300 × 3만 − 1,500만 = −600만 · 1,800만 ÷ 3만 = 600명');
      return;}
    text('따라 내리기',960,160,{f:'D',s:56,c:C.gold});
    crowd58(300,320,300,20,30,30,1,()=>CGRN,1);text('회원은 지킨다',600,800,{f:'D',s:40,c:CGRN});
    group(1400,470,1,0,1,()=>{panel(-320,-170,640,340,{bg:'rgba(40,10,10,1)',bd:CRED});text('몫',0,-90,{f:'D',s:48,c:CRED});text('300만 → −15만',0,10,{f:'D',s:58});text('(4만 9,500원일 때)',0,90,{f:'D',s:30,c:C.dim});});
    stampBox('몫을 다 내준다',960,780,P(p7,0,.2)*2,{s:56,c:C.gold,bg:'rgba(40,30,0,.92)'});
  }},
  /* ── 옆 가게의 바닥 ── */
  floor:{draw(){
    const a=L('f1'),f2=L('f2'),f3=L('f3'),f4=L('f4'),f5=L('f5'),f5b=L('f5b'),f6=L('f6'),f7=L('f7');
    if(f4<0){
      text('옆에 생긴 게 민간 헬스장이라면',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      gym58(480,470,.8,{alpha:P(a,0,.3),label:'옆 헬스장',n:2,sc:CPU,pc:CPU});
      if(f2>=0){const q=K('f2',0);rowBox(1360,300,880,'월세 · 인건비 · 관리','1,500만',CRED,{vs:44,ls:32,alpha:P(f2,0,.3)});rowBox(1360,420,880,'회원','300명','#fff',{vs:44,alpha:P(f2,.3,.3)});
        rowBox(1360,560,880,'회원 한 명에 드는 고정비',q>=0?'5만':'?',q>=0?C.gold:C.gold,{vs:58,ls:32,h:120});}
      if(f3>=0)rowBox(1360,720,880,'4만 9,500원을 받으면','한 달 − 15만',CRED,{vs:46,ls:30,alpha:P(f3,0,.3)});
      if(f3>=0)text('바닥 = 5만',480,790,{f:'D',s:44,c:C.gold,alpha:P(f3,.5,.3)});
      srcLine('예시 계산 — 같은 비용 · 같은 회원 수라고 둠 · 1,500만 ÷ 300명 = 5만 · (4만 9,500 − 5만) × 300 = −15만');
      return;}
    if(f6<0){
      text('민간끼리의 싸움',960,160,{f:'D',s:56,c:C.gold});
      const YB=700,HM=.6,q=K('f4',0);
      col58(330,YB,200,127,HM,'#c9ced9',P(f4,0,.4),'2023 3분기',{vt:'127곳',ls:30});
      col58(620,YB,200,658,HM,CORG,q>=0?P(q,0,.5):0,'2025 3분기',{vt:'658곳',ls:30});
      text('서울 스포츠클럽 신규 개업',475,YB+90,{f:'D',s:28,c:C.dim});
      if(f5>=0){pill('강남 연 회원권 50~60만 → 30만 원대도',1340,330,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(f5,0,.3)});pill('고정비 때문에 1년권 +14만 8,000',1340,440,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('f5',.5),.3)});}
      if(f5b>=0)group(1340,620,1,0,P(f5b,0,.3),()=>{panel(-430,-90,860,180,{bg:'rgba(6,13,32,1)',bd:CBL});text('민간이 한 달 2만 원대인 동네라면',0,-26,{f:'D',s:36,max:800});text('이 계산은 거꾸로',0,38,{f:'D',s:40,c:CBL});});
      srcLine('헤럴드경제 2026.2.7 — 서울시 상권분석 서비스 스포츠클럽 신규 개업 · 강남 헬스장 회원권 (업계 말)');
      return;}
    if(f7<0){
      text('지난해 문을 닫은 헬스장',960,160,{f:'D',s:56,c:C.gold});
      const YB=720,HM=.62,q=K('f6',0);
      col58(420,YB,190,432,HM,'#8a93a6',P(f6,0,.4),'2020',{vt:'432곳'});col58(720,YB,190,404,HM,'#8a93a6',P(f6,.2,.4),'2021',{vt:'404곳'});
      col58(1020,YB,190,577,HM,CRED,q>=0?P(q,0,.5):0,'2025',{vt:'577곳'});
      if(q>=0)stampBox('1990 집계 이후 최다',1500,420,q-.2,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});
      text('2026년 9월 중순까지 531곳',1500,600,{f:'D',s:36,c:C.dim,alpha:P(f6,1,.3)});
      srcLine('세계일보 2026.9.24 — 행정안전부 생활 체력단련장업 인허가 현황 (국회 정준호 의원실 입수)');
      return;}
    text('민간끼리의 싸움엔 바닥이 있다',960,160,{f:'D',s:56,c:C.gold});
    const yF=600;ctx.strokeStyle=C.gold;ctx.lineWidth=8;line(560,yF,1360,yF);text('바닥 = 고정비 나누기 회원 (5만)',960,yF+50,{f:'D',s:38,c:C.gold});
    priceTag58(960,300,'옆 헬스장 값',CPU);drop58(960,360,yF-10,CPU,P(f7,.2,.8),'');
    if(P(f7,1,.2)>0)stampBox('더 못 내려간다',1500,420,P(f7,1,.2)*2,{s:46,c:C.gold,bg:'rgba(40,30,0,.92)'});
    srcLine('예시 — 고정비 밑으로 받으면 다달이 손해 → 버티다 문을 닫거나 값을 다시 올린다');
  }},
  /* ── 구민체육센터의 바닥 ── */
  public:{draw(){
    const a=L('g1'),g2=L('g2'),g3=L('g3'),g4=L('g4'),g4b=L('g4b'),g5=L('g5'),g6=L('g6'),g7=L('g7');
    if(g2<0){text('구민체육센터의 바닥은?',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});civic58(960,520,1.0,{alpha:P(a,0,.3),price:'4만 9,500'});srcLine('상표 없는 그림');return;}
    if(g4<0){
      text('대구 한 구립 체육센터 · 한 해',960,160,{f:'D',s:56,c:C.gold});
      const YB=760,HM=.042,q=K('g2',0);
      col58(560,YB,240,11.5*1000/23,HM*23,CRED,q>=0?P(q,0,.5):0,'운영비 (지출)',{vt:'약 11억 5,000만',lm:420,vs:38});
      col58(960,YB,240,10.5*1000/23,HM*23,CGRN,P(g2,1.5,.5),'수익',{vt:g3>=0?' ':'10억 5,000만 남짓',lm:420,vs:38});
      if(g3>=0)text('10억 5,000만 남짓',960,YB-10.5*1000/23*HM*23+70,{f:'D',s:34,c:'#0b2a1a',max:230});
      if(g3>=0){const q3=K('g3',0);const top=YB-11.5*1000/23*HM*23,mid=YB-10.5*1000/23*HM*23;ctx.fillStyle='rgba(255,197,49,.85)';rr(840,top,240,mid-top,6);ctx.fill();
        arr58(1100,(top+mid)/2,1290,C.gold,6);group(1500,(top+mid)/2,1,0,P(g3,0,.3),()=>{panel(-200,-70,400,140,{bg:'rgba(6,13,32,1)',bd:C.gold});text('약 1억',0,-18,{f:'D',s:44,c:C.gold});text(q3>=0?'구청이 메움':'누가?',0,36,{f:'D',s:32,c:q3>=0?'#fff':C.gold});});}
      srcLine('매일신문 2026.1.8 — 대구 월배국민체육센터 지난해 운영비 약 11억 5,000만 · 수익 10억 5,000여만 원 (각 구 · 군청 자료)');
      return;}
    if(g5<0){
      text('대구 구립 센터들',960,160,{f:'D',s:56,c:C.gold});
      const q=K('g4',0);
      rowBox(960,320,1300,'수익이 지출의 20%를 겨우 넘는 곳',q>=0?'2곳 (군위 · 진밭골)':'?',q>=0?CRED:C.gold,{vs:40,ls:32});
      rowBox(960,450,1300,'흑자 (지출 5억 4,000 · 수익 5억 6,000)','남구 한 곳뿐',CGRN,{vs:40,ls:30,alpha:P(g4,1.2,.3)});
      if(g4b>=0)pill('"가격 경쟁력에서 밀린 민간업체들은 운영난을 걱정"',960,620,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(g4b,0,.3),max:1700});
      srcLine('매일신문 2026.1.8 — 대구 공공 생활체육관 26곳(2023 말) · 운영비 연 1억 ~ 10억 원 이상 · 대부분 수익보다 지출이 큰 구조');
      return;}
    if(g6<0){
      text('전국 공공시설 344곳 · 지난해',960,160,{f:'D',s:56,c:C.gold});
      const q=K('g5',0);
      for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10);const kk=P(g5*100,i*.6,4);if(kk<=0)continue;ctx.globalAlpha*=kk;ctx.fillStyle=i>=91?CGRN:'rgba(255,77,77,.85)';rr(260+c*56,250+r*56,50,50,6);ctx.fill();ctx.globalAlpha/=kk;}
      text('칸 하나 = 1% · 초록 = 흑자 9.3%',540,840-10,{f:'D',s:28,c:C.dim});
      text('적자',1320,330,{f:'D',s:48,alpha:P(g5,.4,.3)});text(q>=0?'6,743억':'?',1320,460,{f:'D',s:120,c:q>=0?CRED:C.gold});
      text('102개 지자체 · 문화 · 복지 · 체육',1320,580,{f:'D',s:34,c:C.dim,alpha:P(g5,.6,.3)});
      srcLine('세계일보 2026.8.1 — 102개 지자체 344개 공공시설 적자 6,743억 원 · 흑자 32곳(9.3%) · 서울 · 전북 자료 미제출');
      return;}
    if(g7<0){
      text('요금 = 주민을 위해 정한 값',960,160,{f:'D',s:56,c:C.gold});
      group(560,480,1,0,P(g6,0,.3),()=>{panel(-380,-200,760,400,{bg:'rgba(6,13,32,1)',bd:CORG});text('민간 헬스장 값',0,-130,{f:'D',s:40,c:CORG});text('비용에서 나온다',0,-30,{f:'D',s:50});text('고정비 나누기 회원',0,60,{f:'D',s:32,c:C.dim});});
      group(1360,480,1,0,P(g6,.6,.3),()=>{panel(-380,-200,760,400,{bg:'rgba(6,13,32,1)',bd:CBL});text('공공 헬스장 값',0,-130,{f:'D',s:40,c:CBL});text('정해서 둔다',0,-30,{f:'D',s:50});text('모자라면 예산',0,60,{f:'D',s:32,c:C.dim});});
      if(T>FR('g6',.6))pill('대구 남구 센터 · 2018 개관 뒤 요금 그대로 (최대 6만)',960,780,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('g6',.6),.3)});
      srcLine('매일신문 2026.1.8 — 남구국민체육센터 프로그램 수강료 개인강습 빼고 최대 6만 원 · 2018 개관부터 변함없이 유지');
      return;}
    text('공공과의 가격 싸움',960,160,{f:'D',s:56,c:C.gold});
    const q=K('g7',0);ctx.strokeStyle='rgba(255,197,49,.35)';ctx.lineWidth=6;ctx.setLineDash([16,12]);line(500,560,1420,560);ctx.setLineDash([]);text('민간의 바닥 5만',500,520,{a:'left',f:'D',s:30,c:'rgba(255,197,49,.7)'});
    priceTag58(960,300,'공공 요금',CBL);{const yE=q>=0?lerp(560,860,E.out(P(q,0,.8))):lerp(380,560,E.out(P(g7,.1,.6)));drop58(960,360,yE,CBL,1,'');}
    if(q>=0)stampBox('바닥이 없다',1500,420,q-.05,{s:64,c:CRED,bg:'rgba(40,10,10,.95)'});
    srcLine('적자가 나도 예산이 메우는 상대 — 값을 따라갈 바닥이 없다');
  }},
  /* ── 값을 정하는 것 (어두운 장) ── */
  policy:{draw(){
    const a=L('y1'),y2=L('y2'),y3=L('y3'),y4=L('y4'),y5=L('y5');
    if(y3<0){
      text('강원 삼척 · 2023년 보도',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      civic58(1460,470,.7,{label:'시민체육관',price:'석 달 8만'});
      for(let g=0;g<9;g++){const c=g%3,r=Math.floor(g/3);group(220+c*300,330+r*190,.36,0,P(a,g*.08,.3),()=>{gym58(0,0,1,{label:'헬스',n:1});});}
      if(y2>=0){const q=K('y2',0);for(let g=0;g<9;g++){const c=g%3,r=Math.floor(g/3);for(let j=0;j<4;j++){const kk=q>=0?P(q,g*.05+j*.08,.6):0;if(kk<=0)continue;ctx.globalAlpha*=(1-kk*.2);man58(220+c*300-60+j*40+kk*((1460-220-c*300)*.55),330+r*190+90,1.1,CRED);ctx.globalAlpha/=(1-kk*.2);}}
        if(q>=0)rowBox(1460,780,700,'민간마다 빠진 고정 회원','30~50명',CRED,{vs:44,ls:30,alpha:P(q,.4,.3)});}
      srcLine('강원일보 2023.1.31 — 삼척 일반 헬스장 9곳 · "많게는 50여명, 적게는 30여명의 고정 회원이 빠져 나갔다" (업계 관계자 주장)');
      return;}
    if(y5<0){
      text('시가 검토한 대책',960,160,{f:'D',s:56,c:C.gold});
      group(560,430,1,0,P(y3,0,.3),()=>{panel(-360,-150,720,300,{bg:'rgba(6,13,32,1)',bd:CBL});text('종합운동장 무료 헬스장',0,-70,{f:'D',s:40});text('→ 폐쇄',0,20,{f:'D',s:56,c:CRED});});
      group(1360,430,1,0,P(y3,.5,.3),()=>{const q=K('y3',0);panel(-360,-150,720,300,{bg:'rgba(6,13,32,1)',bd:CBL});text('시민체육관 헬스장',0,-70,{f:'D',s:40});text(q>=0?'→ 한 달 3만 5,000':'→ ?',0,20,{f:'D',s:56,c:q>=0?C.gold:C.gold});});
      const q4=K('y4',0);if(q4>=0)stampBox('값 = 정책',960,720,q4-.05,{s:80,c:C.gold,bg:'rgba(40,30,0,.92)'});
      srcLine('강원일보 2023.1.31 — 시는 무료 헬스장 3월 폐쇄 · 시민체육관 헬스장 이용료 월 3만 5,000원 인상 등 대책 검토 (보도 당시)');
      return;}
    text('창업 전에 같이 볼 것',960,160,{f:'D',s:56,c:C.gold});
    [['근처 헬스장 수','늘 보는 숫자','#c9ced9'],['구청 체육시설 계획','반경 안에 지을 곳',CBL],['공공 요금표','한 달 얼마 · 몇 시까지',CBL]].forEach(([l,v,col],i)=>{if(T<FR('y5',i*.25))return;rowBox(960,320+i*150,1300,l,v,col,{vs:38,ls:40,alpha:P(T,FR('y5',i*.25),.3)});});
  }},
  /* ── 값 말고 무엇으로 ── */
  gap:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s3b=L('s3b'),s4=L('s4'),s5=L('s5'),s6=L('s6'),s7=L('s7');
    if(s4<0){
      text('공공이 닫혀 있는 시간',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const X0=250,CW=140,Y0=240,HH=560/24;const days=['월','화','수','목','금','토','일'];
      ctx.fillStyle='rgba(255,255,255,.06)';rr(X0-10,Y0,7*CW+10,560,10);ctx.fill();
      [0,6,12,18,24].forEach(h=>{text(h+'시',X0-24,Y0+h*HH+6,{a:'right',s:22,w:700,c:C.dim});ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=2;line(X0,Y0+h*HH,X0+7*CW,Y0+h*HH);});
      days.forEach((d,i)=>{text(d,X0+i*CW+CW/2,Y0+590,{f:'D',s:32,c:i===6?CRED:'#fff'});
        const k=s2>=0?P(s2,i*.12,.4):0;if(k<=0)return;let o=null;if(i<5)o=[6,21+50/60];else if(i===5)o=[9,16+50/60];
        if(o){ctx.fillStyle=CBL;rr(X0+i*CW+14,Y0+o[0]*HH,CW-28,(o[1]-o[0])*HH*E.out(k),8);ctx.fill();}});
      if(s2>=0){const q=K('s2',0);if(q>=0)stampBox('일요일 = 표에 없음',X0+6*CW+CW/2,Y0+300,q-.05,{s:30,c:CRED,bg:'rgba(40,10,10,.95)'});}
      const X=1550;
      if(s3>=0){pill('수건 직접 가져오기',X,330,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(s3,0,.3)});pill('하루 한 번 입장',X,430,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(s3,.6,.3)});}
      if(s3b>=0)group(X,600,1,0,P(s3b,0,.3),()=>{panel(-230,-80,460,160,{bg:'rgba(6,13,32,1)',bd:CBL});text('PT 1대1 월 10회',0,-22,{f:'D',s:32});text('50만',0,36,{f:'D',s:44,c:CBL});});
      srcLine('동작구민체육센터 헬스 요금표 — 월~금 06:00~21:50 · 토 09:00~16:50 · 수건 지참 · 월정기 1일 1회 입장 · PT 1:1 월10회 50만(사용료 별도)');
      return;}
    if(s5<0){
      text('밤 · 주말에 오는 회원',960,160,{f:'D',s:56,c:C.gold});
      const q=K('s4',0);crowd58(CX0,CY0,300,20,CGX,CGY,1.1,i=>q>=0&&i>=210?CPU:'#c9ced9',1);
      if(q>=0){text('90명 · 옮겨 갈 곳 없음',1300,420,{f:'D',s:46,c:CPU,alpha:P(q,0,.3)});text('210명 · 공공이 여는 시간',1300,520,{f:'D',s:40,c:'#c9ced9',alpha:P(q,.4,.3)});}
      srcLine('예시 가정 — 회원 300명 중 90명(30%)이 평일 밤 10시 넘어 · 토요일 오후 5시 넘어 · 일요일에 온다고 둠');
      return;}
    if(s7<0){
      text('가장 덜 잃는 길',960,160,{f:'D',s:56,c:C.gold});
      const YB=480,HM=.75,q=K('s5',0);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(260,YB,1660,YB);
      ctx.strokeStyle='rgba(53,224,138,.5)';ctx.lineWidth=4;ctx.setLineDash([14,10]);line(260,YB-300*HM,1660,YB-300*HM);ctx.setLineDash([]);text('예전 300만',270,YB-300*HM-24,{a:'left',f:'D',s:30,c:CGRN});
      pm58(480,YB,230,-60,HM,CRED,P(s5,0,.4),'그대로 (60명 떠남)','−60만',{lm:380,ls:28});
      pm58(960,YB,230,-15,HM,CRED,P(s5,.3,.4),'모두 4만 9,500','−15만',{lm:380,ls:28});
      pm58(1440,YB,230,79.5,HM,CGRN,q>=0?P(q,0,.5):0,'낮 회원만 내림','+79만 5,000',{lm:380,ls:28});
      if(q>=0)text('210 × 4만 9,500 + 90 × 6만 − 1,500만',1440,YB+140,{f:'D',s:26,c:C.dim,max:440,alpha:P(q,.4,.3)});
      if(s6>=0)pill('그래도 300만엔 한참 못 미친다',960,760,{s:38,bg:'rgba(255,255,255,.95)',alpha:P(s6,1.2,.3)});
      srcLine('예시 계산 — 내린 뒤에도 회원이 떠나지 않는다고 둠 · 1,039만 5,000 + 540만 − 1,500만 = 79만 5,000');
      return;}
    text('300만 원은 돌아오지 않는다',960,160,{f:'D',s:56,c:C.gold});
    [['그대로','−60만',CRED],['모두 내림','−15만',CRED],['닫힌 시간을 판다','+79만 5,000',CGRN]].forEach(([l,v,col],i)=>rowBox(960,320+i*130,1100,l,v,col,{vs:46,ls:38}));
    const q=K('s7',0);if(q>=0)stampBox('덜 잃는 길을 고른다',960,760,q-.05,{s:56,c:C.gold,bg:'rgba(40,30,0,.92)'});
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1'),k3b=L('k3b'),k4=L('k4'),k5=L('k5');
    text('가정을 하나씩 바꾸면 · 남는 돈',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
    if(k3b>=0&&k5<0){
      if(k4<0){group(960,470,1,0,P(k3b,0,.3),()=>{priceTag58(-300,-60,'우리 6만',CY);priceTag58(300,-60,'공공 6만',CBL);text('차이 0원',0,100,{f:'D',s:80,c:CGRN});});
        srcLine('매일신문 2026.1.8 — 대구 남구국민체육센터 프로그램 수강료 개인강습 빼고 최대 6만 원');return;}
      group(960,470,1,0,P(k4,0,.3),()=>{panel(-700,-200,1400,400,{bg:'rgba(6,13,32,1)',bd:C.gold});text('몫 줄어드는 비율 = 회원 줄어든 비율 × 매출 나누기 몫',0,-110,{f:'D',s:40,max:1340});
        text('몫 = 매출의 6분의 1 → 6배',0,10,{f:'D',s:52,c:CRED});text('몫 = 매출의 3분의 1 → 3배',0,110,{f:'D',s:52,c:CGRN,alpha:P(k4,1.5,.3)});});
      srcLine('예시 계산 — 고정비 1,200만이면 몫 600만 = 매출 1,800만의 3분의 1 · 20% × 3 = 60% 줄어듦');return;}
    const YB=500,HM=.95;ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(160,YB,1760,YB);
    pm58(330,YB,200,-60,HM,'#c9ced9',P(a,.3,.5),'기준 60명','−60만',{ls:28});
    const q2=K('k2',0),q21=K('k2',1),q3=K('k3',0);
    if(L('k2')>=0){pm58(730,YB,200,120,HM,CGRN,q2>=0?P(q2,0,.5):0,'30명 옮김','120만',{ls:28});pm58(1130,YB,200,-240,HM,CRED,q21>=0?P(q21,0,.5):0,'90명 옮김','−240만',{ls:28});}
    if(L('k3')>=0)pm58(1560,YB,200,240,HM,CGRN,q3>=0?P(q3,0,.5):0,'고정비 1,200 · 60명','240만',{ls:28,lm:360});
    if(k5>=0)stampBox('회원 · 회비 · 고정비 = 예시',1580,810,P(k5,0,.2)*2,{s:44,c:C.gold,bg:'rgba(40,30,0,.92)'});
    srcLine('예시 계산 — 270 × 6만 − 1,500 = 120만 · 210 × 6만 − 1,500 = −240만 · 240 × 6만 − 1,200 = 240만');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('경쟁을 재는 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','요금 차이','공공 요금과 내 회비의 차이','오늘: 한 달 1만 500원'],['q3','몫 배수','매출 나누기 몫 × 줄어든 비율','오늘: 6배 · 20% → 120%'],['q4','본전 회원 수','고정비 나누기 회비','오늘: 250명'],
      ['q5','공공이 닫힌 시간','그 시간 회원 = 안 옮기는 회원','오늘: 밤 · 주말 90명 (예시)'],['q6','구청 계획','반경 안 체육시설 · 요금표','오늘: 4만 9,500원 (한 구)']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('회원 200명 · 회비 5만 · 고정비 800만 · 30명이 옮겨 감 (예시)',0,-250,{f:'D',s:36,max:1540});
      text('몫은 몇 % 줄까?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('원래 · 200 × 5만 − 800만',0,-60,{f:'D',s:38,alpha:P(b,0,.3),max:1540});text('뒤 · 170 × 5만 − 800만 = 50만',0,10,{f:'D',s:38,alpha:P(b,1.6,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('200만',-320,150,{f:'D',s:100,c:CY,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('− 75%',360,150,{f:'D',s:100,c:CRED,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('동네 헬스장 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      gym58(330,480,.5,{alpha:P(a,0,.3),n:2});civic58(330,760,.38,{alpha:P(a,.2,.3)});
      const b=L('e2'),b2=L('e3'),b3=L('e3b');
      const rows=[['예시 헬스장 한 달 몫','300만',CGRN,b,.2],['60명이 옮겨 가면','− 60만',CRED,b,2.5],['따라 내리면 (회원 다 지켜도)','− 15만',CRED,b2,.3],['닫힌 시간을 팔면','+ 79만 5,000',CY,b3,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:32,vs:44});});
    }else{
      civic58(960,450,.85,{price:'4만 9,500'});
      stampBox('가격 싸움이 아니라 · 세금이 받쳐 주는 값과는 안 싸우는 길',960,770,c,{s:40,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('e5');if(e>=0&&L('e6')<0)pill('요금표 · 통계 = 공공기관 · 보도 · 장부 = 예시 · 창업 권유 아님 · 📌 설명란',1000,140,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e6');if(f>=0&&L('e7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 동네 구민 헬스장은 한 달 얼마?',0,4,{s:40,w:900,c:C.ink,max:1060});});
      const g=L('e7');if(g>=0){ctx.fillStyle=`rgba(6,13,32,${P(g,0,.3)})`;ctx.fillRect(0,0,W,H);calcLogo(960,420,1.3*E.back(P(g,.1,.4))+.001);text('비밀의 계산기',960,640,{f:'D',s:110,c:C.gold,alpha:P(g,.3,.3)});}
    }
  }},
  chap:{draw(s){
    const n=s.n,ch=s.ch,lt=T-s.t;
    ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,0,W,H);
    text('PART '+n,960,340,{f:'D',s:70,c:'rgba(255,255,255,.55)',alpha:P(lt,0,.3)});
    group(960,480,lerp(1.15,1,E.out(P(lt,0,.5))),0,P(lt,.1,.3),()=>text(ch,0,0,{f:'D',s:110,c:C.gold,glow:'rgba(255,197,49,.45)',max:1700}));
    ctx.fillStyle=C.gold;ctx.fillRect(960-400*E.out(P(lt,.2,.6)),570,800*E.out(P(lt,.2,.6)),6);
    drawMascot(960,790,.6,'happy',{alpha:P(lt,.3,.3)});
  }},
  end:{draw(){
    const lt=T-TL.voiceEnd;
    drawMascot(420,470,1.1,'wave');
    text('다음 계산서도',420,780,{f:'D',s:70,c:C.gold,alpha:P(lt,.3,.3)});text('같이 두드려요',420,870,{f:'D',s:70,c:'#fff',alpha:P(lt,.5,.3)});
    ctx.save();ctx.setLineDash([18,12]);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=4;rr(900,170,880,495,24);ctx.stroke();ctx.beginPath();ctx.arc(1340,860,110,0,7);ctx.stroke();ctx.restore();
    text('다음 영상',1340,417,{s:44,w:900,c:'rgba(255,255,255,.35)'});text('구독',1340,862,{s:40,w:900,c:'rgba(255,255,255,.35)'});
  }},
};
