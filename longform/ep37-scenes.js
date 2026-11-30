/* ════════════════════════════════════════════════════════════════════
   장면 (LF.37 알바 두 명 분식집 퇴직금 계산서 — 퇴직금 적립 · 1년이 넘으면 생기는 빚
   원문: 근로자퇴직급여 보장법 [법률 제21475호, 2026.9.18 시행] 제3조·제4조①·제8조①·제9조① (casenote 사본, 국가법령정보센터 머리글과 같은 판본) ·
   근로기준법 제2조①6호 · 뉴시스 2025.6.25 · 2026.6.18 · 한국경제 2026.6.23 · 경향신문 2026.2.20
   예시 가게: 매출 2,000만 · 재료 800 · 월세 150 · 공과금·수수료 227 · 직원 215만 6,880 · 알바 107만 6,229 → 500만 /
   30일분 ≈ 월급 × 12 ÷ 365 × 30: 212만 7,334 · 106만 1,486 → 매달 26만 5,735 · 3년 956만 6,459 · 그달 −457만
   중심 그림: 분식집 앞모습 · 직원 둘 · 월급봉투 13개 · 36칸 달력 · 저금통.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['2','1','5','6','8','8','0','×','1','2','÷','3','6','5','×','3','0','='];   // 2,156,880 × 12 ÷ 365 × 30 = 2,127,333.7 (0 세기: 2156880 · 12 · 365 · 30)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
function KE1(id,j,f=.75){return T-Math.min(KT(id,j),FR(id,f));}
function fmtExpr(s){return s.replace(/\d+(\.\d+)?/g,m=>m.includes('.')?m:Number(m).toLocaleString('ko-KR'));}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#5d6678', CORG='#ff8a3d';
/* 분식집 앞모습 (상표 없음) */
function shop37(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{const w=560,L0=-280;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,232,w*.58,14,0,0,7);ctx.fill();
  ctx.fillStyle=o.dim?'#4a4550':'#f6efe2';rr(L0,-200,w,430,10);ctx.fill();
  for(let i=0;i<Math.ceil(w/56);i++){ctx.fillStyle=i%2?(o.dim?'#5a4f58':'#fff'):(o.dim?'#6b3a3a':'#e8473a');ctx.beginPath();const x0=L0+i*56;ctx.moveTo(x0,-150);ctx.lineTo(Math.min(L0+w,x0+56),-150);ctx.lineTo(Math.min(L0+w,x0+56),-110);ctx.quadraticCurveTo(x0+28,-80,x0,-110);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#2a1d24';rr(L0+20,-196,w-40,48,8);ctx.fill();text('분식',0,-171,{f:'D',s:38,c:o.dim?'#8a7a80':'#FFC531'});
  ctx.fillStyle=o.dim?'#30343e':'#ffe9b8';rr(L0+25,-60,320,220,6);ctx.fill();ctx.strokeStyle='#5a3a2a';ctx.lineWidth=8;rr(L0+25,-60,320,220,6);ctx.stroke();
  if(!o.dim){ // 김밥 접시 · 떡볶이 냄비
    for(let i=0;i<3;i++){const kx=L0+80+i*60;ctx.fillStyle='#1c2a1c';ctx.beginPath();ctx.arc(kx,10,24,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(kx,10,17,0,7);ctx.fill();ctx.fillStyle='#ffcf3a';ctx.fillRect(kx-6,4,12,5);ctx.fillStyle='#e8473a';ctx.fillRect(kx-6,11,12,5);}
    ctx.fillStyle='#8c93a3';rr(L0+80,70,220,70,14);ctx.fill();ctx.fillStyle='#d9361e';rr(L0+92,74,196,30,10);ctx.fill();
    for(let i=0;i<7;i++){ctx.fillStyle='#ffd7c2';rr(L0+100+i*26,80,20,10,5);ctx.fill();}}
  ctx.fillStyle='#5a3a2a';rr(L0+370,-60,160,288,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(L0+505,90,9,0,7);ctx.fill();
});}
/* 사람 한 명 (앞치마) */
function person37(x,y,s,col,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(x,y-62*s,26*s,0,7);ctx.fill();
  ctx.fillStyle='#2b2f3a';ctx.beginPath();ctx.arc(x,y-70*s,26*s,Math.PI,0);ctx.fill();
  ctx.fillStyle=col;rr(x-32*s,y-32*s,64*s,88*s,20*s);ctx.fill();ctx.fillStyle='rgba(255,255,255,.85)';rr(x-20*s,y-14*s,40*s,62*s,8*s);ctx.fill();
  if(o.label)text(o.label,x,y+90*s,{f:'D',s:30*s,c:o.lc||'#fff'});ctx.restore();}
/* 월급봉투 */
function env37(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{
  ctx.fillStyle=o.ghost?'rgba(255,255,255,.08)':(o.col||'#f3e3c0');rr(-60,-40,120,80,8);ctx.fill();
  if(o.ghost){ctx.save();ctx.setLineDash([8,6]);ctx.strokeStyle='rgba(255,197,49,.8)';ctx.lineWidth=3;rr(-60,-40,120,80,8);ctx.stroke();ctx.restore();}
  else{ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-60,-40);ctx.lineTo(0,4);ctx.lineTo(60,-40);ctx.stroke();}
  if(o.fill!==undefined&&o.fill>0){ctx.fillStyle=CY;rr(-60,40-80*o.fill,120,80*o.fill,8);ctx.fill();}
  if(o.t)text(o.t,0,o.ghost?2:20,{f:'D',s:o.ts||26,c:o.ghost?CY:'#5a4a2a'});
});}
/* 종이 장부 */
function doc37(x,y,s,title,lines,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||620,lh=o.lh||64,h=o.h||(130+lines.length*lh);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,10);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,10);ctx.fill();
  ctx.fillStyle=o.head||'#2f3a52';rr(-w/2,-h/2,w,80,10);ctx.fill();ctx.fillRect(-w/2,-h/2+56,w,24);text(title,0,-h/2+42,{f:'D',s:o.ts||38,c:'#fff',max:w-40});
  lines.forEach(([l,r,col,t0],i)=>{if(t0!==undefined&&T<t0)return;const yy=-h/2+120+i*lh,k=t0!==undefined?P(T,t0,.3):1;ctx.save();ctx.globalAlpha*=k;
    text(l,-w/2+30,yy,{a:'left',f:'D',s:o.ls||30,c:'#2b2f3a',max:w*.56});if(r)text(r,w/2-30,yy,{a:'right',f:'D',s:o.rs||34,c:col||'#2b2f3a',max:w*.42});
    ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;line(-w/2+26,yy+lh/2,w/2-26,yy+lh/2);ctx.restore();});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
/* 36칸 달력 (6 × 6) · n 칸까지 초록 · red 칸 빨강 */
function cal37(x,y,cs,n,o={}){for(let i=0;i<36;i++){const r=Math.floor(i/6),c2=i%6,xx=x+c2*cs,yy=y+r*cs;let col='rgba(255,255,255,.08)';if(i<n)col=o.redLast&&i===35?CRED:'rgba(53,224,138,.75)';
  ctx.fillStyle=col;rr(xx,yy,cs-8,cs-8,8);ctx.fill();if(o.nums&&i<n)text((i+1)+'',xx+(cs-8)/2,yy+(cs-8)/2+2,{s:cs*.32,w:900,c:i===35&&o.redLast?'#fff':'#0b2a1a'});
  if(o.slice&&i<n){ctx.fillStyle=CY;rr(xx+4,yy+cs-22,cs-16,10,4);ctx.fill();}}}
/* 저금통 (유리병) · k = 채움 0~1 */
function jar37(x,y,s,k,label,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(255,255,255,.08)';rr(-120,-150,240,300,40);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=6;rr(-120,-150,240,300,40);ctx.stroke();
  ctx.fillStyle='#8c93a3';rr(-90,-180,180,40,10);ctx.fill();
  const h=280*Math.min(1,Math.max(0,k));ctx.save();rr(-114,-144,228,288,36);ctx.clip();ctx.fillStyle=CY;ctx.fillRect(-114,144-h,228,h);
  for(let i=0;i<Math.floor(h/24);i++){ctx.strokeStyle='rgba(120,80,0,.35)';ctx.lineWidth=2;line(-114,144-i*24,114,144-i*24);}ctx.restore();
  if(label)text(label,0,210,{f:'D',s:40,c:o.lc||CY});
});}
/* 조문 카드 */
function lawCard(x,y,n,head,body,k,o={}){if(k<=0)return;group(x,y,lerp(.9,1,E.back(k)),0,Math.min(1,k*2),()=>{
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-262,-222,540,460,12);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-270,-230,540,460,12);ctx.fill();
  ctx.fillStyle='#2f3a52';rr(-270,-230,540,76,12);ctx.fill();ctx.fillRect(-270,-176,540,22);text(n,0,-190,{f:'D',s:32,c:'#FFC531'});
  text(head,0,-90,{f:'D',s:46,c:'#c0392b',max:500});
  body.forEach((b,i)=>text(b,0,-10+i*54,{f:'D',s:30,c:'#2b2f3a',max:500}));
  if(o.hl)text(o.hl,0,190,{f:'D',s:34,c:'#1f6fb0',max:500});
});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),b=L('o2'),q2=K('o2',0);
      shop37(380,480,.78,{alpha:P(a,0,.3)});
      person37(150,720,1.15,CBL,{alpha:P(a,.3,.3)});person37(620,720,1.15,CORG,{alpha:P(a,.4,.3)});
      text('장부 · 한 달 남는 돈',1320,190,{f:'D',s:44,c:'#fff',alpha:P(a,.3,.3)});
      group(1320,290,q0>=0?lerp(1.3,1,E.out(P(q0,0,.3))):1,0,P(a,.4,.3),()=>{panel(-300,-55,600,110,{bg:'rgba(6,13,32,1)',bd:q0>=0?CGRN:'rgba(255,255,255,.3)'});text(q0>=0?'+500만 원':'?',0,4,{f:'D',s:56,c:q0>=0?CGRN:C.gold});});
      const n=b>=0?36:Math.floor(36*P(a,1,3.5));cal37(1110,380,72,n,{redLast:q2>=0});
      if(T>FR('o1',.6))text('3년 = 36달',1560,600,{a:'left',f:'D',s:34,c:C.dim});
      if(q2>=0)group(1620,700,E.back(P(q2,0,.35))+.001,-.05,1,()=>{panel(-200,-60,400,120,{bg:'rgba(40,10,10,1)',bd:CRED});text('그달 −457만',0,4,{f:'D',s:46,c:CRED});});
      if(b<0)srcLine('예시 가정 · 직원 2명 · 장부의 남는 돈 = 매출 − 재료·월세·인건비·공과금 (python3)');
    }else if(T<CT('o3c')){
      const c3=L('o3');
      cal37(200,260,80,36,{});text('3년 내내 매달 조금씩',440,780,{f:'D',s:40,c:'#fff'});
      group(1300,420,1,0,P(c3,0,.3),()=>{panel(-500,-170,1000,340,{bg:'rgba(6,13,32,1)',bd:C.gold});text('한 달에 얼마씩 쌓였을까?',0,-90,{f:'D',s:48,c:'#fff',max:940});text('?',0,40,{f:'D',s:130,c:C.gold});});
      group(1300,720,1,0,P(c3,1.5,.3),()=>{panel(-500,-55,1000,110,{bg:'rgba(6,13,32,1)',bd:CRED});text(K('o3',0)>=0?'힌트 · 장부 어디에도 적혀 있지 않다':'힌트 · ?',0,4,{f:'D',s:40,c:C.gold,max:940});});
    }else{
      const k0=L('o3c'),k9=L('o4'),k10=L('o5');
      if(k9<0){shop37(560,460,.9,{alpha:P(k0,0,.3)});drawMascot(1400,480,.8,'think',{alpha:P(k0,.3,.3)});text('직원 둘 분식집, 퇴직금은 얼마씩 쌓일까?',960,820,{f:'D',s:44,c:C.gold,alpha:P(k0,.5,.3)});}
      else{
        text('직원을 쓰기 전에 확인할 숫자',960,230,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
        for(let i=0;i<5;i++){const k=E.back(P(k9,.3+i*.15,.35));if(k<=0)continue;group(320+i*320,470,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
        if(k10>=0)['법 조문 · 원문','체불 통계 · 보도','가게 숫자 · 예시 가정'].forEach((s,i)=>{const k=P(k10,.4+i*.9,.3);if(k>0)pill(s,360+i*600,750,{s:30,alpha:k,bg:'rgba(255,255,255,.9)'});});}
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('분식집 퇴직금 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('매달 26만 5,735원 · 3년 뒤 한 달에 956만 원',960,325,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    shop37(700,640,.62,{alpha:P(a,.2,.3)});drawMascot(1450,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 분식집 ── */
  setup:{draw(){
    text('예시 분식집 · 한 달 장부',960,160,{f:'D',s:50,c:C.gold,max:1800});
    shop37(380,430,.7,{});
    const q1=K('s1',0),q3=K('s3',0),q4=K('s4',0),q5=K('s5',0);
    if(L('s3')>=0)person37(220,740,1.05,CBL,{label:'직원 · 주 40시간',alpha:P(L('s3'),0,.3)});
    if(L('s4')>=0)person37(550,740,1.05,CORG,{label:'알바 · 주 20시간',alpha:P(L('s4'),0,.3)});
    doc37(1290,470,.95,'한 달 장부 (예시)',[
      ['매출',q1>=0?'2,000만':'?',q1>=0?'#1f6fb0':'#c08a00',CT('s1')+.6],
      ['재료비','−800만','#c0392b',CT('s2')+.2],['월세','−150만','#c0392b',FR('s2',.4)],['공과금·카드 수수료','−227만','#c0392b',FR('s2',.75)],
      ['직원 (209시간)',q3>=0?'−215만 6,880':'?',q3>=0?'#c0392b':'#c08a00',CT('s3')+.4],
      ['알바 (주휴 포함 104시간)',q4>=0?'−107만 6,229':'?',q4>=0?'#c0392b':'#c08a00',CT('s4')+.4],
      ['남는 돈',q5>=0?'500만':'?',q5>=0?'#1f7a3a':'#c08a00',CT('s5')]],{w:900,lh:66,ls:30,rs:34});
    srcLine('예시 가정 · 최저임금 2026년 시급 10,320원 · 209 × 10,320 = 2,156,880 · (20 + 4) × 365 ÷ 7 ÷ 12 × 10,320 = 1,076,229 (python3)');
  }},
  /* ── 법이 정한 세 줄 ── */
  law:{draw(){
    text('근로자퇴직급여 보장법',960,160,{f:'D',s:52,c:C.gold});
    if(L('w2')<0){group(960,500,1,0,P(L('w1'),0,.3),()=>{panel(-640,-120,1280,240,{bg:'rgba(6,13,32,1)',bd:C.gold});text('장부에 빠진 줄은 법 조문에 있다',0,-30,{f:'D',s:54,max:1220});text('제3조 · 제4조 · 제8조 · 제9조',0,60,{f:'D',s:36,c:C.dim});});}
    else{
      lawCard(340,470,'첫째 · 제3조','모든 사업장',['근로자를 쓰는 모든 사업','빠지는 것: 동거 친족만,','가구 내 고용'],P(L('w2'),0,.4),{hl:K('w2',0)>=0&&T>FR('w2',.7)?'다섯 명이 안 돼도':''});
      lawCard(960,470,'둘째 · 제4조','1년 · 주 15시간',['계속 1년 이상','4주 평균 주 15시간 이상','알바 주 20시간 → 대상'],L('w3')>=0?P(L('w3'),0,.4):0,{hl:T>FR('w3',.7)?'하루 4시간 × 5일 = 20':''});
      lawCard(1580,470,'셋째 · 제8조','1년마다 30일분',['평균임금 30일분 이상','평균임금 = 그만두기 전','석 달 임금 나누기 날수'],L('w4')>=0?P(L('w4'),0,.4):0,{hl:L('w4')>=0&&T>FR('w4',.6)?'근로기준법 제2조':''});
      const q5=K('w5',0);if(q5>=0&&L('w5b')<0)stampBox('제9조 · 그만둔 날부터 14일 안에',960,790,q5,{s:48,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(L('w5b')>=0)group(960,790,1,0,P(L('w5b'),0,.3),()=>{panel(-640,-50,1280,100,{bg:'rgba(0,40,20,1)',bd:CGRN});text(K('w5b',0)>=0?'우리 분식집 · 직원도 알바도 둘 다 대상':'우리 분식집 · ?',0,4,{f:'D',s:40,max:1220});});
    }
    if(K('w5',0)<0)srcLine('근로자퇴직급여 보장법 [법률 제21475호, 2026.9.18 시행] — casenote 사본(국가법령정보센터 머리글과 같은 판본) · 근로기준법 제2조 제1항 제6호');
  }},
  /* ── 열세 번째 봉투 ── */
  cut:{draw(){
    text('직원 한 명의 1년 = 월급봉투',960,160,{f:'D',s:52,c:C.gold,max:1800});
    const k1=L('t1'),q2=K('t2',0),q3=K('t3',0);
    const X0=210,GX=170,Y0=330,GY=200;
    for(let i=0;i<12;i++){const r=Math.floor(i/6),c2=i%6,k=E.back(P(k1,.2+i*.08,.3));if(k<=0)continue;
      const sl=q3>=0?P(T,KT('t3',0)+i*.12,.25):0;
      env37(X0+c2*GX,Y0+r*GY,k,{t:(i+1)+'월'});
      if(sl>0){ctx.fillStyle=CY;ctx.globalAlpha*=1;rr(X0+c2*GX-50,Y0+r*GY+48,100*sl,16,6);ctx.fill();}}
    if(q2>=0||L('t2')>=0){const t2=L('t2');
      const fill=q3>=0?P(T,KT('t3',0),1.6):0;
      env37(1620,430,1.5,{ghost:fill<=0,t:q2>=0?'13번째':'?',ts:30,fill:q3>=0?fill:undefined,alpha:P(t2,0,.3)});
      if(q2>=0)text('30일분 ≈ 한 달 치',1620,560,{f:'D',s:38,c:CY,alpha:P(q2,0,.3)});}
    if(q3>=0)text('열두 조각 → 매달 한 조각씩',X0+2.5*GX,Y0+2*GY+30,{f:'D',s:40,c:CY,alpha:P(q3,0,.3)});
    if(L('t4')>=0)group(960,790,1,0,P(L('t4'),0,.3),()=>{panel(-700,-50,1400,100,{bg:'rgba(6,13,32,1)',bd:CY});text('통장에서 안 나갈 뿐, 매달 쌓이는 직원 몫',0,4,{f:'D',s:40,max:1340});});
    else srcLine('예시 · 임금이 1년 내내 같다고 보면 30일분 평균임금은 대략 한 달 월급 (월급 × 12 ÷ 365 × 30)');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='2,156,880 × 12 ÷ 365 × 30 =';bigS='2,127,334';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fmtExpr(parts[parts.length-1]||'0');if(parts.length>1)small=fmtExpr(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?66:72,f:'D',c:done?'#1f7a3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('월급 × 12 나누기 365일 × 30일',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1000});
    const q2=K('c2',0),q3a=K('c3',0),q3b=K('c3',1);
    if(L('c2')>=0)rowBox(1320,310,880,'직원 · 1년 30일분',q2>=0?'212만 7,334원':'?',q2>=0?CY:C.gold);
    if(L('c3')>=0){rowBox(1320,430,880,'알바 · 1년 30일분',q3a>=0?'106만 1,486원':'?',q3a>=0?CY:C.gold);
      rowBox(1320,550,880,'둘 더해 나누기 12 = 한 달',q3b>=0?'26만 5,735원':'?',q3b>=0?CRED:C.gold,{vs:46});}
    if(L('c4')>=0){const X0=900,WW=840,k=P(L('c4'),0,.4);
      text('장부의 500만 원',X0,680,{a:'left',f:'D',s:32,c:'#fff',alpha:k});
      ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=CGRN;rr(X0,710,WW*473.4/500,70,14);ctx.fill();ctx.fillStyle=CY;rr(X0+WW*473.4/500+4,710,WW*26.6/500,70,8);ctx.fill();ctx.restore();
      text('473만',X0+20,748,{a:'left',f:'D',s:36,c:'#0b2a1a',alpha:k});
      if(KE('c4',.6)>=0)text('노란 칸 26만 = 직원 몫',X0+WW,815,{a:'right',f:'D',s:34,c:CY});}
    if(dt>=0&&L('c2')<0)group(1300,650,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    if(L('c2')>=0&&L('c4')<0){text('예시 계산 (python3) · 임금이 1년 내내 같다고 보고 1년 평균 날수로',1320,650,{s:24,w:700,c:C.dim,max:880});text('실제는 그만두기 전 석 달 임금 나누기 그 날수',1320,690,{s:24,w:700,c:C.dim,max:880});}
  }},
  /* ── 3년 뒤 그달 ── */
  year3:{draw(){
    sub('y1','y1',()=>{
      text('36번째 달 · 두 사람이 함께 그만둔다',960,170,{f:'D',s:50,c:C.gold,max:1800});
      cal37(240,260,88,36,{redLast:true,nums:true});
      person37(1250,620,1,CBL,{label:'직원 · 3년'});person37(1550,620,1,CORG,{label:'알바 · 3년'});
      srcLine('예시 가정 · 두 사람 모두 3년 동안 임금이 같다고 본다');});
    sub('y2','y4b',()=>{
      text('그만둔 날부터 14일 안에 줄 돈',960,160,{f:'D',s:50,c:C.gold,max:1800});
      const a0=K('y2',0),a1=K('y2',1),q3=K('y3',0),q4=K('y4',0);
      doc37(560,400,.9,'퇴직금 (예시)',[['직원 212만 × 3년',a0>=0?'638만 2,001':'?',a0>=0?'#c0392b':'#c08a00',CT('y2')+.3],['알바 106만 × 3년',a1>=0?'318만 4,458':'?',a1>=0?'#c0392b':'#c08a00',FR('y2',.6)],['합계',q3>=0?'956만 6,459':'?',q3>=0?'#c0392b':'#c08a00',CT('y3')]],{w:820,lh:70});
      if(L('y4')>=0){const CX=1420,SC=.38,k=P(L('y4'),0,.5);
        ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(CX-2,260,4,440);
        text('그달 장부',CX,240,{f:'D',s:34,c:'#fff'});
        ctx.fillStyle=CGRN;rr(CX-60,480-500*SC*k,120,500*SC*k,10);ctx.fill();text('+500만',CX-80,480-500*SC*k+20,{a:'right',f:'D',s:36,c:CGRN});
        ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(CX-300,478,600,4);
        if(q4>=0){const kk=E.out(P(q4,0,.6));ctx.fillStyle=CRED;rr(CX+70,480,120,457*SC*kk,10);ctx.fill();text('−457만',CX+210,480+457*SC*kk-20,{a:'left',f:'D',s:44,c:CRED});}}
      if(L('y3b')>=0&&L('y4')<0)pill('500만으로 두 달 모을 돈을 2주 안에',560,760,{s:34,bg:'rgba(255,197,49,.95)'});
      if(L('y4b')>=0)pill('합의로 날짜는 늦춰도 줄 돈은 그대로',960,800,{s:34,bg:'rgba(255,255,255,.94)'});
      else if(K('y4',0)>=0&&T>FR('y4',.65))stampBox('장부는 3년 흑자, 통장은 한 달 만에 바닥',960,800,KE('y4',.65),{s:42,c:CRED,bg:'rgba(40,10,10,.95)'});
      else srcLine('예시 계산 (python3): 2,127,334 × 3 = 6,382,001 · 1,061,486 × 3 = 3,184,458 · 합 9,566,459 · 500만 − 956.6만 = −456.6만');});
    sub('y5','y5b',()=>{
      text('매달 26만 5,735원씩 따로 떼어 뒀다면',960,170,{f:'D',s:50,c:C.gold,max:1800});
      const k=P(L('y5'),.2,FR('y5',.6)-CT('y5')),n=Math.floor(36*k);
      cal37(200,260,80,n,{slice:true});
      const q=K('y5',0);jar37(1400,470,1,k,q>=0?'956만 6,459원':'',{lc:CGRN});
      text(n+' / 36달',440,780,{f:'D',s:40,c:CY});
      if(L('y5b')>=0)pill('나눠 내느냐, 한 번에 내느냐',960,700,{s:36,bg:'rgba(255,197,49,.95)'});
      srcLine('예시 계산 (python3): 265,735 × 36 = 9,566,459 (이자 없이)');});
  }},
  /* ── 하루 모자란 계약 ── */
  day364:{draw(){
    text('1년에서 하루 모자란 계약',960,160,{f:'D',s:52,c:C.gold});
    const X0=220,WW=1480,q2=K('d2',0);
    const kk=L('d1')>=0?P(L('d1'),0,1.2):0;
    ctx.fillStyle='rgba(255,255,255,.1)';rr(X0,300,WW,70,16);ctx.fill();
    ctx.fillStyle=CBL;rr(X0,300,WW*364/365*kk,70,16);ctx.fill();
    text('1일',X0,410,{f:'D',s:30,c:C.dim});text('364일',X0+WW*364/365-40,410,{f:'D',s:30,c:CBL});
    ctx.save();ctx.setLineDash([10,8]);ctx.strokeStyle=CY;ctx.lineWidth=4;line(X0+WW,280,X0+WW,390);ctx.restore();text('1년',X0+WW,250,{f:'D',s:34,c:CY});
    if(L('d2')>=0){group(960,560,1,0,P(L('d2'),0,.3),()=>{panel(-760,-100,1520,200,{bg:'rgba(6,13,32,1)',bd:CBL});
      text('고용노동부 · 지방정부 30곳 감독 (보도 2026.6)',0,-40,{f:'D',s:36,c:C.dim,max:1460});
      text(q2>=0?'364일 계약 1,833명 · 11개월 이상 1년 미만 2,117명':'364일 계약 ?명',0,40,{f:'D',s:46,c:'#fff',max:1460});});}
    if(L('d3')>=0&&L('d4')<0)group(960,770,1,0,P(L('d3'),0,.3),()=>{panel(-760,-55,1520,110,{bg:'rgba(40,10,10,1)',bd:CRED});text(K('d3',0)>=0?'반복 단기계약 · 퇴직금 미지급 → 위반 적발 · 시정지시':'?',0,4,{f:'D',s:38,c:'#fff',max:1460});});
    const q4=K('d4',0);if(q4>=0)stampBox('계약서를 끊어도 이어 일했다면 몫은 그대로',960,780,q4,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('한국경제 2026.6.23 「퇴직금 안주려고 364일 고용한 지자체」 — 고용노동부 지방정부 비정규직 노동조건 기획감독 결과 · 법 위반 여부는 사안마다 판단');
  }},
  /* ── 체불 통계 ── */
  stats:{draw(){
    sub('n1','n3',()=>{
      text('2023년 신고된 임금체불 (보도)',960,170,{f:'D',s:50,c:C.gold});
      const X0=260,WW=1400,q2=K('n2',0),k=P(L('n2'),0,.6);
      if(L('n2')<0){group(960,480,1,0,P(L('n1'),0,.3),()=>{panel(-500,-80,1000,160,{bg:'rgba(6,13,32,1)',bd:C.gold});text('퇴직금은 왜 문제가 될까?',0,4,{f:'D',s:52});});return;}
      text('1조 7,845억 원',X0,300,{a:'left',f:'D',s:44,c:'#fff',alpha:k});
      ctx.fillStyle=CREST;rr(X0,350,WW*k,110,16);ctx.fill();
      if(q2>=0){const kk=E.out(P(q2,0,.6));ctx.fillStyle=CRED;rr(X0,350,WW*.383*kk,110,16);ctx.fill();text('퇴직금 6,838억 · 38%',X0+20,520,{a:'left',f:'D',s:44,c:CRED,alpha:kk});}
      if(L('n3')>=0)group(960,700,1,0,P(L('n3'),0,.3),()=>{panel(-760,-70,1520,140,{bg:'rgba(6,13,32,1)',bd:CY});text('회사 안에 쌓아 두다가 나갈 때 한꺼번에',0,-20,{f:'D',s:42,max:1460});text('→ 체불로 이어지는 경우가 많다 (보도 속 설명)',0,40,{f:'D',s:32,c:C.dim,max:1460});});
      srcLine('뉴시스 2025.6.25 — 한국노동연구원 노동리뷰 2025년 4월호 「퇴직급여 체불실태」 인용 · 퇴직급여 7,289억(40%) = 퇴직금 6,838억 + 퇴직연금 452억');});
    sub('n4','n5',()=>{
      const q4=K('n4',0);
      if(L('n5')<0){text('임금체불 총액 (고용노동부 자료 · 보도)',960,170,{f:'D',s:48,c:C.gold,max:1800});
        const BASE=740,SC=.024;ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(400,BASE,1120,3);
        [['2023년',17845,'1조 7,845억',CREST,CT('n4')+.2],['2025년',20679,'2조 679억',CRED,q4>=0?KT('n4',0):1e9]].forEach(([l,v,lb,col,t0],i)=>{const x=700+i*520;text(l,x,BASE+40,{f:'D',s:34,c:'#c9ced9'});if(T<t0){text('?',x,BASE-80,{f:'D',s:60,c:C.gold});return;}const h=v*SC*E.out(P(T,t0,.5));ctx.fillStyle=col;rr(x-120,BASE-h,240,h,12);ctx.fill();text(lb,x,BASE-h-34,{f:'D',s:44,c:col});});
        srcLine('2023: 뉴시스 2025.6.25(노동리뷰 인용) · 2025: 경향신문 2026.2.20 — 고용노동부가 국회의원실에 낸 임금체불 현황 · 2025년 퇴직금 몫은 원문 확인 못 해 그리지 않음');}
      else{const q5=K('n5',0);text('퇴직급여 사각지대 · 2024년 추정 (보도)',960,170,{f:'D',s:48,c:C.gold,max:1800});
        const X0=470,GX=98,Y0=270,GY=56;
        for(let i=0;i<100;i++){const r=Math.floor(i/10),c2=i%10,red=q5>=0&&i<21.3;const k=P(T,CT('n5')+i*.015,.2);if(k<=0)continue;
          ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=red?CRED:'rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(X0+c2*GX,Y0+r*GY,16,0,7);ctx.fill();ctx.restore();}
        if(q5>=0){text('100명 중 21.3명',1500,360,{f:'D',s:46,c:CRED});text('471만 4,000명',1500,440,{f:'D',s:40,c:'#fff'});}
        if(T>FR('n5',.75))pill('작은 사업체일수록 비율이 높다',1500,560,{s:30,bg:'rgba(255,197,49,.95)'});
        srcLine('뉴시스 2026.6.18 — 한국노동연구원 노동리뷰 2026년 5월호 「퇴직급여 사각지대 규모 추정과 특성」 · 법 적용 밖 + 대상인데 못 받는 사람을 합친 추정');}
    });
    sub('n6','n7',()=>{
      text('퇴직연금을 도입한 사업장 · 2023년 (보도)',960,170,{f:'D',s:48,c:C.gold,max:1800});
      const X0=620,q6=K('n6',0);
      [['전체',26.4,'26.4%',CREST,CT('n6')+.6],['300인 이상',91.7,'91.7%',CGRN,FR('n6',.45)],['5~29인',41.4,'41.4%',CY,FR('n6',.6)],['5인 미만',10,q6>=0?'10% 안팎':'?',CRED,q6>=0?KT('n6',0):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=290+i*115;text(l,X0-24,y,{a:'right',f:'D',s:36});if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,1000,80,v*E.out(P(T,t0,.5)),100,col,lb,{s:40,lc:col===CREST?'#c9ced9':col});});
      if(L('n7')>=0)pill('나머지는 퇴직금을 가게 통장 안에',960,780,{s:34,alpha:P(L('n7'),0,.3),bg:'rgba(255,197,49,.95)'});
      else srcLine('뉴시스 2025.6.25 — 도입 사업장 26.4% · 300인 이상 91.7% · 5~29인 41.4% · 5인 미만 10% 내외 (2023년 기준)');});
  }},
  /* ── 손잡이 ── */
  knob:{draw(){
    if(L('k3')<0){
      text('손잡이 ① · 최저임금이 해마다 3% 오르면 (예시)',960,160,{f:'D',s:48,c:C.gold,max:1800});
      const X0=640,MX=1100,q2=K('k2',0);
      [['그해 월급으로 떼어 둔 돈',985.6,'985만',CY,FR('k2',.4)],['석 달 임금으로 줄 돈',1014.9,'1,015만',CRED,FR('k2',.6)]].forEach(([l,v,lb,col,t0],i)=>{const y=340+i*140;text(l,X0-24,y,{a:'right',f:'D',s:34,max:560});if(L('k2')<0||T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,1000,90,v*E.out(P(T,t0,.5)),MX,col,lb,{s:42,lc:col,k:.92});});
      if(L('k1')>=0&&L('k2')<0)pill('퇴직금은 그만두기 전 석 달 임금으로 3년을 다 센다',960,640,{s:32,bg:'rgba(255,255,255,.94)'});
      if(q2>=0)stampBox('29만 원 모자람',960,700,q2,{s:56,c:CRED,bg:'rgba(40,10,10,.95)'});
      srcLine('예시 계산 (python3): 3%씩 오른 해마다 1/12씩 떼면 985.6만 · 마지막 해 임금 × 3년 = 1,014.9만 · 차이 29.3만 (두 사람 합)');
    }else if(L('k5')<0){
      const four=L('k4')>=0;
      text(four?'손잡이 ③ · 매달 따로 떼어 두면':'손잡이 ② · 직원 한 명만 그만두면',960,160,{f:'D',s:48,c:C.gold,max:1800});
      if(!four){const q3=K('k3',0);
        rowBox(960,330,1100,'그달 장부 남는 돈','+500만',CGRN);
        rowBox(960,460,1100,'직원 3년 퇴직금','−638만',CRED,{alpha:P(L('k3'),.3,.3)});
        rowBox(960,600,1100,'그달 통장',q3>=0?'−138만':'?',q3>=0?CRED:C.gold,{vs:56});
        if(L('k3b')>=0)pill(K('k3b',0)>=0?'다른 달에 나가도 합은 956만 원':'다른 달에 나가도 합은 ?',960,740,{s:32,bg:'rgba(255,255,255,.94)'});else if(T>FR('k3',.7))pill('한 명이어도 한 달 장사로는 못 메운다',960,740,{s:32,bg:'rgba(255,197,49,.95)'});
        srcLine('예시 계산 (python3): 5,000,000 − 6,382,001 = −1,382,001');}
      else{const q4=K('k4',0),X0=560,MX=520;
        [['평소 한 달 · 떼기 전',500,'500만',CREST,CT('k4')+.2],['평소 한 달 · 떼고 나서',473.4,q4>=0?'473만':'?',CY,q4>=0?KT('k4',0):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=330+i*130;text(l,X0-24,y,{a:'right',f:'D',s:32,max:500});if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,800,80,v*E.out(P(T,t0,.5)),MX,col,lb,{s:40,lc:col===CREST?'#c9ced9':col,k:.9});});
        jar37(1650,420,.7,P(L('k4'),.5,2),'',{});
        if(T>FR('k4',.6))stampBox('그만두는 달에도 통장은 그대로',960,720,KE('k4',.6),{s:48,c:CGRN,bg:'rgba(0,40,20,.95)'});
        srcLine('예시 계산 (python3): 5,000,000 − 265,735 = 4,734,265 · 그만두는 달엔 떼어 둔 돈으로 준다');}
    }else{
      text('회사 밖에 매달 쌓는 방식 · 퇴직연금',960,170,{f:'D',s:50,c:C.gold,max:1800});
      const k=L('k5');
      shop37(500,480,.6,{});arrow37(780,480,1150,480,CY,P(k,.3,.6));jar37(1400,470,.9,P(k,.6,2),'',{});
      text('회사 밖',1400,700,{f:'D',s:38,c:CY,alpha:P(k,.6,.3)});
      if(T>FR('k5',.45))pill('2026.2.6 노사정 TF · 모든 사업장 도입 의무화 선언 (보도)',960,790,{s:30,bg:'rgba(255,255,255,.94)'});
      srcLine('뉴시스 2026.6.18 · 2025.6.25 — 퇴직연금 도입 사업장 26.4%(2023) · 5인 미만 10% 안팎 · 시행 시기·방식은 확정 전');
    }
  }},
  /* ── 체크 ── */
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('직원을 쓰기 전에 확인할 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','주 15시간','4주 평균으로 넘는 사람','오늘: 알바 주 20시간 → 대상'],['q3','1년 되는 날','직원마다 입사일을 적는다','오늘: 3년 = 3번'],['q4','30일분 평균임금','그만두기 전 석 달 임금으로','오늘: 212만 · 106만'],
      ['q5','매달 떼어 둘 돈','30일분 나누기 12','오늘: 26만 5,735원'],['q6','한 달에 몰릴 돈','같은 달 여러 명 · 14일 안','오늘: 956만 6,459원']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:34,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('월급 180만 원 직원 · 2년 일하고 그만둔다',0,-250,{f:'D',s:42,max:1540});text('임금은 2년 내내 같다고 보고 (예시)',0,-185,{f:'D',s:34,max:1540,c:'#ffd0a3'});text('퇴직금은? 매달 얼마씩?',0,-115,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q7b');
      if(b>=0)text('180만 × 12 나누기 365 × 30 = 1년 177만 5,342원',0,-10,{f:'D',s:40,alpha:P(b,0,.3),max:1540});
      const k=KE('q7b',.7);if(k>=0)text('355만 685원',0,150,{f:'D',s:120,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(k,0,.3)});else text('?',0,150,{f:'D',s:120,c:C.gold});
      if(k>=0&&T>FR('q7b',.75))text('매달 14만 7,945원씩 떼어 뒀어야',0,265,{f:'D',s:36,c:'#fff',max:1540});});}
  }},
  /* ── 마무리 ── */
  outro:{draw(){
    const a=L('z1'),c=K('z3',0);
    if(c<0){
      text('분식집 퇴직금 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop37(330,520,.7,{alpha:P(a,0,.3)});
      const b=L('z2'),b2=L('z2b');
      const rows=[['장부의 남는 돈 · 매달','500만',CGRN,b,.2],['그 안의 직원 몫 · 매달','26만 5,735원',CY,b,3.5],['3년 뒤 두 사람이 함께 그만둔 달','956만 6,459원',CRED,b2,.2],['떼어 두지 않은 가게 · 그달','−457만',CRED,b2,3.5],['매달 떼어 둔 가게 · 그달','흔들림 없음',CGRN,L('z2c'),.2]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,260+i*120,1180,l,v,col,{alpha:kk,ls:30});});
    }else{
      shop37(560,450,.8,{});drawMascot(1450,450,.6,'happy');
      stampBox('퇴직금 = 나중에 줄 돈이 아니라 매달 이미 쌓이던 월급',960,780,c,{s:38,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('z4')>=0&&L('z4b')<0)pill('매달 장부에 한 줄 더 · 직원 몫',1250,180,{s:32,alpha:P(L('z4'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('z4b');if(e>=0&&L('z5')<0)pill('조문·통계는 원문·보도 · 가게는 예시 · 노무 상담 아님 · 📌 출처는 설명란',1100,180,{s:28,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z5');if(f>=0&&L('z6')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 퇴직금, 어떻게 준비하셨나요?',0,4,{s:40,w:900,c:C.ink,max:1020});});
      const g=L('z6');if(g>=0){ctx.fillStyle=`rgba(6,13,32,${P(g,0,.3)})`;ctx.fillRect(0,0,W,H);calcLogo(960,420,1.3*E.back(P(g,.1,.4))+.001);text('비밀의 계산기',960,640,{f:'D',s:110,c:C.gold,alpha:P(g,.3,.3)});}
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
function arrow37(x0,y0,x1,y1,col,k=1){if(k<=0)return;ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=10;
  ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+(x1-x0)*k,y0+(y1-y0)*k);ctx.stroke();
  if(k>.95){const ang=Math.atan2(y1-y0,x1-x0);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x1-30*Math.cos(ang-.45),y1-30*Math.sin(ang-.45));ctx.lineTo(x1-30*Math.cos(ang+.45),y1-30*Math.sin(ang+.45));ctx.closePath();ctx.fill();}
  ctx.restore();}
