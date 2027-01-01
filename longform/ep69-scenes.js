/* ════════════════════════════════════════════════════════════════════
   장면 (LF.69 버거 세트 계산서 — 대표 버거 5,500 → 5,700 · 감자 M 2,500 → 2,600 · 탄산 M 1,900 → 2,000 (2026.2) · 합 1만 300
         · 2022 4,600 → 5,700 (+24%) · 다른 브랜드 6,100 → 7,400 (+21.3%) · 2026.1 햄버거 물가 +2.5% · 외식 +2.9%
         · 2021 국감 세트 할인율 한 브랜드 안 9.26% ~ 32.26%
         · 예시 버거 5,000(재료 2,000) · 감자 2,500(400) · 콜라 2,000(200) · 따로 9,500 · 세트 7,500 · 몫 4,900 · 따로 6,900
         · 두 손님 −2,000 / +1,900 · 본전 51.3% · 한 달 3,000개 1,290만 → 0 / 500 / 1,000 / 1,500명 1,090 / 1,185 / 1,280 / 1,375만 · 본전 1,053명
         · 원가율 40 · 16 · 10% · 붙인 두 개 4,500 − 600 = 3,900 · 버거에서 깎으면 3,000 → 1,000 = 세 배 · 라지 +500 → +400
         · 손님 쪽: 다 먹을 손님 −2,000 아낌 · 버거만 +2,500 더 냄 · 버거 + 콜라 손님 500원에 감자 · 가게 +100
         · 손잡이 감자 700 → 55.6% · 할인 1,500 → 38.5% · 2,500 → 64.1% · 버거 재료 2,200 → 51.3%)
   원문: 뉴시스 2026.2.19 · 비즈워치 2026.2.20 · 베이비뉴스 2021.10.5
   예시: 가게 숫자 전부 (값 · 재료비 · 손님 수 · 섞임 비율)
   중심 그림: 쟁반 위 버거 · 감자 · 콜라(이모지) · 메뉴판 · 100원 동전 75개 · 두 손님 · 영수증.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['7','5','0','0','−','2','6','0','0','='];   // 7,500 − 2,600 = 4,900 (원)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CGRY='#8a93a6';
const CBUR='#c46a2a', CFRY='#f2c14e', CCOLA='#5b8def';
function fmw(v){return Math.round(v).toLocaleString('ko-KR');}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.56});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.4});});}
function hbar69(x,y,len,h,col,k=1,o={}){if(k<=0)return;const ww=len*E.out(Math.min(1,k));ctx.fillStyle=col;rr(x,y,Math.max(4,ww),h,10);ctx.fill();if(o.l&&k>.6)text(o.l,x+ww+20,y+h/2+2,{a:'left',f:'D',s:o.s||38,c:o.lc||col,max:o.max||500});}
function vbar69(x,yb,w,h,col,k=1){if(k<=0)return;const hh=h*E.out(Math.min(1,k));ctx.fillStyle=col;rr(x-w/2,yb-hh,w,Math.max(4,hh),8);ctx.fill();}
function arr69(x1,y1,x2,y2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const a=Math.atan2(y2-y1,x2-x1);line(x1,y1,x2-22*Math.cos(a),y2-22*Math.sin(a));ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-30*Math.cos(a)+18*Math.sin(a),y2-30*Math.sin(a)-18*Math.cos(a));ctx.lineTo(x2-30*Math.cos(a)-18*Math.sin(a),y2-30*Math.sin(a)+18*Math.cos(a));ctx.closePath();ctx.fill();}
/* 음식 한 칸 — 이모지 + 이름 + 값 (o.cost 있으면 재료비 줄) */
function item69(x,y,s,em,name,price,o={}){group(x,y,s,0,o.alpha??1,()=>{panel(-150,-170,300,340,{bd:o.bd||'rgba(255,255,255,.25)',bg:o.bg||'rgba(255,255,255,.06)'});emoji(em,0,-70,130);
  text(name,0,40,{f:'D',s:38,c:'#fff',max:270});text(price,0,100,{f:'D',s:46,c:o.pc||C.gold,max:270});
  if(o.cost)text(o.cost,0,150,{f:'D',s:28,c:o.cc||'#ff9a9a',max:270});});}
/* 쟁반 세트 */
function tray69(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#b5442c';rr(-260,-120,520,240,30);ctx.fill();ctx.fillStyle='#d9573a';rr(-240,-100,480,200,24);ctx.fill();
  emoji('🍔',-120,0,150);emoji('🍟',40,-10,120);emoji('🥤',160,-20,130);
  if(o.label)text(o.label,0,170,{f:'D',s:o.ls||44,c:o.lc||C.gold,max:520});});}
/* 사람 (두 손님) — 머리 위 생각 풍선 안 이모지 */
function guest69(x,y,s,col,wants,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(0,-70,40,0,7);ctx.fill();ctx.fillStyle=col;rr(-56,-24,112,150,34);ctx.fill();
  if(wants){const n=wants.length,bw=90*n+40;ctx.fillStyle='#fff';rr(-bw/2,-250,bw,110,40);ctx.fill();ctx.beginPath();ctx.arc(-10,-128,12,0,7);ctx.fill();ctx.beginPath();ctx.arc(-24,-110,7,0,7);ctx.fill();
    wants.forEach((em,i)=>emoji(em,-bw/2+65+i*90,-195,70));}
  if(o.label)text(o.label,0,180,{f:'D',s:o.ls||36,c:o.lc||'#fff',max:420});});}
/* 100원 동전 — 색 칠한 동전 */
function coin69(x,y,r,col,a=1){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r*.78,0,7);ctx.stroke();ctx.restore();}
/* 영수증 */
function receipt69(x,y,s,rows,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{const h=120+rows.length*56;ctx.fillStyle='#f6f3ea';rr(-200,-h/2,400,h,8);ctx.fill();
  ctx.fillStyle='#f6f3ea';for(let i=0;i<10;i++){ctx.beginPath();ctx.moveTo(-200+i*40,h/2);ctx.lineTo(-180+i*40,h/2+16);ctx.lineTo(-160+i*40,h/2);ctx.fill();}
  text(o.title||'영수증',0,-h/2+40,{f:'D',s:32,c:'#333'});ctx.strokeStyle='#bbb';ctx.setLineDash([8,6]);ctx.lineWidth=2;line(-170,-h/2+70,170,-h/2+70);ctx.setLineDash([]);
  rows.forEach(([a,b,c2],i)=>{text(a,-170,-h/2+110+i*56,{a:'left',f:'D',s:30,c:'#333',max:230});text(b,170,-h/2+110+i*56,{a:'right',f:'D',s:32,c:c2||'#333',max:150});});});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1');
      text('따로 사면 vs 세트',960,170,{f:'D',s:60,c:C.gold,alpha:P(a,0,.3)});
      [['🍔','버거','5,000원'],['🍟','감자','2,500원'],['🥤','콜라','2,000원']].forEach(([e,n,p],i)=>item69(260+i*330,470,.9,e,n,p,{alpha:P(a,i*.3,.3)}));
      if(T>FR('o1',.3))text('= 9,500원',590,720,{f:'D',s:64,c:'#fff',alpha:P(T,FR('o1',.3),.3)});
      if(T>FR('o1',.55))group(1480,470,1,0,P(T,FR('o1',.55),.3),()=>{panel(-330,-230,660,460,{bd:C.gold,bg:'rgba(40,30,0,1)'});tray69(0,-40,.9,{});text('세트 7,500원',0,170,{f:'D',s:60,c:C.gold});});
      if(T>FR('o1',.8))stampBox('2,000원 할인',1480,770,T-FR('o1',.8),{s:50,c:CGRN,bg:'rgba(8,40,24,1)'});
      srcLine('예시 가정 — 동네 버거 가게 · 버거 5,000 · 감자 2,500 · 콜라 2,000 · 세트 7,500원');
    }else if(T<CT('o4')){
      const o2=L('o2'),o3=L('o3'),q0=K('o2',0),q1=K('o3',0);
      if(o3<0){
        text('세트 하나 vs 버거 하나',960,170,{f:'D',s:60,c:C.gold,alpha:P(o2,0,.3)});
        group(560,480,1,0,P(o2,0,.3),()=>{panel(-330,-220,660,440,{bd:'rgba(255,255,255,.3)'});emoji('🍔',0,-50,170);text('버거 하나',0,130,{f:'D',s:48});});
        group(1360,480,1,0,P(o2,.3,.3),()=>{panel(-330,-220,660,440,{bd:CGRN,bg:'rgba(8,40,24,1)'});tray69(0,-60,.85,{});text('세트 하나',0,100,{f:'D',s:48});text(q0>=0?'+1,900원 더 남김':'?',0,175,{f:'D',s:52,c:q0>=0?CGRN:C.gold});});
        srcLine('예시 계산 (python3) — 세트 몫 7,500 − 2,600 = 4,900 · 버거 몫 5,000 − 2,000 = 3,000 · 차이 1,900원');
      }else{
        text('같은 세트, 두 손님',960,170,{f:'D',s:60,c:C.gold,alpha:P(o3,0,.3)});
        guest69(560,520,1,'#8a5a3a',['🍔','🍟','🥤'],{alpha:P(o3,0,.3),label:'원래 셋 다 시킬 손님',ls:38});
        if(q1>=0)text('−2,000원',560,760,{f:'D',s:70,c:CRED,alpha:P(q1,0,.3)});
        if(T>FR('o3',.35)){guest69(1360,520,1,'#2f7de1',['🍔'],{alpha:P(T,FR('o3',.35),.3),label:'원래 버거만 먹을 손님',ls:38});text('+1,900원',1360,760,{f:'D',s:70,c:CGRN,alpha:P(T,FR('o3',.45),.3)});}
        if(T>FR('o3',.7))pill('갈림길 = 원래 무엇을 사려던 사람인가',960,840,{s:32,alpha:P(T,FR('o3',.7),.3),bg:'rgba(255,197,49,.95)'});
      }
    }else if(T<CT('o5')){
      const o4=L('o4');
      text('몇 명이어야 본전? 손님에겐 정말 싼가?',960,170,{f:'D',s:60,c:C.gold,alpha:P(o4,0,.3),max:1800});
      drawMascot(960,520,.75,'think',{alpha:P(o4,0,.3)});
      if(T>FR('o4',.1))group(460,480,1,0,P(T,FR('o4',.1),.3),()=>{panel(-330,-130,660,260,{bd:CBL,bg:'rgba(10,20,44,1)'});text('세트 손님 몇 명이면',0,-50,{f:'D',s:44,max:600});text('본전일까?',0,40,{f:'D',s:56,c:CBL});});
      if(T>FR('o4',.4))group(1460,480,1,0,P(T,FR('o4',.4),.3),()=>{panel(-330,-130,660,260,{bd:CGRN,bg:'rgba(8,40,24,1)'});text('손님 쪽에서',0,-50,{f:'D',s:44,max:600});text('정말 2,000원 쌀까?',0,40,{f:'D',s:52,c:CGRN,max:600});});
      if(T>FR('o4',.8))pill('답은 4장 · 6장에서',960,800,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o4',.8),.3)});
    }else{
      const k9=L('o5'),k10=L('o6'),q=K('o5',0);
      text('세트 메뉴를 짜기 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o5',.55)){['버거 값 숫자','세트 쪼개기','두 손님','한 달 본전','붙인 물건의 원가'].forEach((s,i)=>pill(s,230+i*365,320,{s:30,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o5',0):FR('o5',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['가격 = 보도','가게 = 예시','특정 브랜드 이야기 아님','창업 권유 아님'].forEach((s,i)=>{const k=P(k10,.4+i*.9,.3);if(k>0)pill(s,[360,760,1170,1580][i],790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o7');
    text('버거 세트 계산서',960,200,{f:'D',s:110,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('9,500 → 7,500 · 몫 4,900 · −2,000 / +1,900 · 본전 51.3%',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    tray69(620,620,1.1,{alpha:P(a,.1,.3)});
    drawMascot(1380,640,.6,'happy',{alpha:P(a,.4,.3)});
  }},
  /* ── 버거 값 숫자 ── */
  price:{draw(){
    const a1=L('a1'),a2=L('a2'),a3=L('a3'),a4=L('a4'),a5=L('a5'),a6=L('a6'),a7=L('a7'),a8=L('a8');
    if(a4<0){
      text('2026년 2월 · 한 브랜드 가격 인상',960,160,{f:'D',s:54,c:C.gold,alpha:P(a1,0,.3),max:1800});
      const q1=K('a1',0),q2=K('a2',0);
      item69(420,450,1,'🍔','대표 버거',q1>=0?'5,700원':'5,500원',{alpha:P(a1,0,.3),pc:q1>=0?CRED:C.gold,cost:q1>=0?'5,500 → 5,700':'',cc:'#ffb0b0'});
      if(a2>=0){item69(860,450,1,'🍟','감자튀김 M',T>FR('a2',.35)?'2,600원':'2,500원',{alpha:P(a2,0,.3),pc:T>FR('a2',.35)?CRED:C.gold,cost:T>FR('a2',.35)?'2,500 → 2,600':'',cc:'#ffb0b0'});
        item69(1300,450,1,'🥤','탄산음료 M',q2>=0?'2,000원':'1,900원',{alpha:P(a2,.4,.3),pc:q2>=0?CRED:C.gold,cost:q2>=0?'1,900 → 2,000':'',cc:'#ffb0b0'});}
      if(a3>=0){const q=K('a3',0);group(1660,450,1,0,P(a3,0,.3),()=>{panel(-170,-170,340,340,{bd:CRED,bg:'rgba(40,10,10,1)'});text('따로 사면',0,-80,{f:'D',s:40});text(q>=0?'1만 300원':'?',0,20,{f:'D',s:58,c:q>=0?CRED:C.gold,max:320});text('한 끼 만 원 넘음',0,100,{f:'D',s:28,c:'#ffd0d0',max:320});});}
      srcLine('뉴시스 2026.2.19 — 2.20부터 단품 35개 100 ~ 400원 · 평균 2.4% 인상: 대표 버거 5,500 → 5,700 · 후렌치 후라이(M) 2,500 → 2,600 · 탄산음료(M) 1,900 → 2,000원');
      return;}
    if(a6<0){
      text(a5<0?'대표 버거 단품, 4년 사이':'햄버거 물가 (2026년 1월, 1년 전보다)',960,160,{f:'D',s:56,c:C.gold,alpha:P(a4,0,.3),max:1800});
      if(a5<0){const yb=760,u=.06,q=K('a4',0);
        [[300,4600,'2022 · 한 브랜드',CGRY,0],[540,5700,'2026',CRED,1],[1060,6100,'2022 · 다른 브랜드',CGRY,2],[1300,7400,'2026',CRED,3]].forEach(([x,v,l,col,i])=>{const t0=i<2?FR('a4',i*.12):FR('a4',.55+(i-2)*.12);if(T<t0)return;const k=P(T,t0,.6);
          vbar69(x,yb,200,v*u,col,k);text(l,x,yb+44,{f:'D',s:32,c:'#fff',max:300});if(k>.7)text(fmw(v)+'원',x,yb-v*u-40,{f:'D',s:46,c:col});});
        if(q>=0)stampBox('+24%',780,480,q,{s:60,c:CRED,bg:'rgba(40,10,10,.95)'});
        if(T>FR('a4',.85))stampBox('+21.3%',1580,420,T-FR('a4',.85),{s:60,c:CRED,bg:'rgba(40,10,10,.95)'});
        srcLine('비즈워치 2026.2.20 — 2022년 4,600원이었던 대표 버거 단품은 이제 5,700원(인상률 24%) · 다른 브랜드 대표 버거 단품 6,100 → 7,400원(21.3%)');
      }else{const X=520,q=K('a5',0);
        text('햄버거',X-30,380,{a:'right',f:'D',s:44});hbar69(X,340,2.5*380,90,CRED,P(a5,.1,.6));if(q>=0)text('+2.5%',X+2.5*380+24,385,{a:'left',f:'D',s:54,c:CRED});else text('?',X+40,385,{a:'left',f:'D',s:54,c:C.gold});
        if(T>FR('a5',.6)){text('외식 전체',X-30,540,{a:'right',f:'D',s:44,alpha:P(T,FR('a5',.6),.3)});hbar69(X,500,2.9*380,90,CORG,P(T,FR('a5',.6),.6),{l:'+2.9%',s:54});}
        srcLine('뉴시스 2026.2.19 — 국가데이터처: 지난달(2026년 1월) 외식물가지수 전년 동기 대비 +2.9% · 햄버거 +2.5%');}
      return;}
    text(a8<0?'같은 브랜드 안에서도 세트 할인율은 제각각':'이 할인은 누가, 어디서 메울까?',960,160,{f:'D',s:54,c:C.gold,alpha:P(a6,0,.3),max:1800});
    {const X0=360,X1=1560,sx=v=>lerp(X0,X1,v/40),y=470;
      ctx.fillStyle='rgba(255,255,255,.12)';rr(X0,y,X1-X0,60,30);ctx.fill();
      [0,10,20,30,40].forEach(v=>text(v+'%',sx(v),y+110,{f:'D',s:30,c:C.dim}));
      if(a7>=0){const k=P(a7,.3,1),q=K('a7',0);ctx.fillStyle=CY;rr(sx(9.26),y,(sx(9.26+(32.26-9.26)*E.out(k))-sx(9.26)),60,30);ctx.fill();
        text('9.26%',sx(9.26),y-50,{f:'D',s:42,c:CY});if(q>=0)text('32.26%',sx(32.26),y-50,{f:'D',s:42,c:CY});
        if(q>=0)text('한 브랜드 안에서 가장 낮은 세트 ↔ 가장 높은 세트',960,y+190,{f:'D',s:36,c:'#fff',alpha:P(q,.2,.3)});}
      if(a8>=0){ctx.fillStyle=CGRN;ctx.beginPath();ctx.arc(sx(21.05),y+30,22,0,7);ctx.fill();text('예시 가게 21%',sx(21.05),y-120,{f:'D',s:40,c:CGRN,alpha:P(a8,0,.3)});text('?',1720,y+20,{f:'D',s:120,c:C.gold,alpha:P(a8,.3,.3)});}
    }
    srcLine('베이비뉴스 2021.10.5 — 국회 정무위 의원실이 소비자원 자료로 5대 햄버거 브랜드 단품·세트 가격 분석: 한 브랜드 안 세트 할인율 32.26%(단품 합 6,200 → 세트 4,200) ~ 9.26%');
  }},
  /* ── 예시 버거 가게 ── */
  shop:{draw(){
    const s1=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5');
    text('예시 버거 가게 메뉴판',960,160,{f:'D',s:56,c:C.gold,alpha:P(s1,0,.3)});
    const q0=K('s1',0),q1=K('s2',0),q2=K('s2',1);
    item69(330,440,1,'🍔','버거',q0>=0?'5,000원':'?',{alpha:P(s1,0,.3),cost:'재료비 2,000원'});
    if(s2>=0){item69(700,440,1,'🍟','감자튀김','2,500원',{alpha:P(s2,0,.3),cost:q1>=0?'재료비 400원':'재료비 ?'});
      item69(1070,440,1,'🥤','콜라','2,000원',{alpha:P(s2,.4,.3),cost:q2>=0?'재료비 200원':'재료비 ?'});}
    if(s3>=0)pill('재료비 = 기름 · 컵 포함 · 예시 가정',700,700,{s:32,alpha:P(s3,0,.3),bg:'rgba(255,255,255,.92)'});
    if(s4>=0){const q=K('s4',0);group(1560,440,1,0,P(s4,0,.3),()=>{panel(-230,-230,460,460,{bd:C.gold,bg:'rgba(40,30,0,1)'});text('따로 9,500원',0,-170,{f:'D',s:38,c:'#fff'});tray69(0,-40,.72,{});text(q>=0?'세트 7,500원':'세트 ?',0,110,{f:'D',s:54,c:C.gold});
      if(T>FR('s4',.45))text('2,000원 · 21% 할인',0,180,{f:'D',s:36,c:CGRN,alpha:P(T,FR('s4',.45),.3)});});
      if(T>FR('s4',.75))pill('보도된 할인율 9 ~ 32%의 가운데쯤',1560,740,{s:28,alpha:P(T,FR('s4',.75),.3),bg:'rgba(255,255,255,.92)'});}
    if(s5>=0){text('재료비 합 2,000 + 400 + 200 = 2,600원',700,790,{f:'D',s:40,c:'#ff9a9a',alpha:P(s5,0,.3)});text('세트 하나 남는 돈은?',1560,800,{f:'D',s:40,c:C.gold,alpha:P(s5,.4,.3)});}
    srcLine('예시 가정 — 버거 5,000(재료 2,000) · 감자 2,500(400) · 콜라 2,000(200) · 세트 7,500원 · 실제 가게마다 다름');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='7,500 − 2,600 =';bigS='4,900';}
    else if(typed){const parts=typed.split('−');bigS=parts[parts.length-1]||'0';if(parts.length>1)small=parts.slice(0,-1).join(' − ')+' −';}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(420,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(420,500,.74*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:96,f:'D',c:done?'#1c6b33':'#1f2b1c',max:460});
      text('(원)',-225,-405,{a:'left',s:22,w:700,c:'#4a5a44'});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('세트 값 − 재료비 = 세트 하나의 몫',1300,170,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,500,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4'),c5=L('c5');
    if(c2>=0&&c3<0){const q=K('c2',0);rowBox(1300,290,1000,'세트 하나의 몫',q>=0?'4,900원':'?',q>=0?CGRN:C.gold,{vs:54,h:96,alpha:P(c2,0,.3)});}
    if(c3>=0&&c4<0){const k=P(c3,.2,2.4),q=K('c3',0);
      text('100원짜리 동전 75개 = 7,500원',1300,260,{f:'D',s:38,c:'#fff',alpha:P(c3,0,.3)});
      const cols=i=>i<20?CBUR:i<24?CFRY:i<26?CCOLA:CGRN;
      for(let i=0;i<75;i++){const r=i%15,cc=Math.floor(i/15),x=860+r*60,y=340+cc*64;const kk=i<26?P(k,i*.03,.2):(q>=0?P(q,(i-26)*.01,.2):.25);coin69(x,y,26,i<26||q>=0?cols(i):'#4a5266',i<26?kk:(q>=0?kk:.5));}
      [['버거 재료 20개',CBUR],['감자 4개',CFRY],['콜라 2개',CCOLA],[q>=0?'남는 몫 49개':'남는 몫 ?',CGRN]].forEach(([l,col],i)=>{if(i===3&&q<0&&T<FR('c3',.5))return;ctx.fillStyle=col;ctx.beginPath();ctx.arc(880+i*240,700,14,0,7);ctx.fill();text(l,900+i*240,702,{a:'left',f:'D',s:28,c:col,max:210});});}
    if(c4>=0){const q=K('c4',0);
      rowBox(1300,300,1000,'셋을 따로 팔면 몫','6,900원','#fff',{vs:50,h:96,alpha:P(c4,0,.3)});
      rowBox(1300,420,1000,'세트로 팔면 몫','4,900원',CGRN,{vs:50,h:96,alpha:P(c4,.3,.3)});
      if(q>=0)rowBox(1300,560,1000,'차이 = 깎아 준 돈','−2,000원',CRED,{vs:58,h:110,alpha:P(q,0,.3)});}
    if(c5>=0)stampBox('그럼 세트는 손해?',1300,740,P(c5,.1,.1)*2,{s:46,c:C.gold,bg:'rgba(40,30,0,.95)'});
    text('예시 계산 (python3): 2,000 + 400 + 200 = 2,600 · 7,500 − 2,600 = 4,900 · 9,500 − 2,600 = 6,900 · 6,900 − 4,900 = 2,000 (원)',1300,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 두 손님 (어두운 장) ── */
  two:{draw(){
    const w1=L('w1'),w2=L('w2'),w3=L('w3'),w4=L('w4'),w5=L('w5'),w6=L('w6'),w7=L('w7');
    if(w7>=0){
      text('계산대에선 똑같아 보인다',960,160,{f:'D',s:58,c:C.gold,alpha:P(w7,0,.3)});
      receipt69(620,480,1,[['세트','1개'],['','7,500원']],{title:'영수증 A',alpha:P(w7,0,.3)});
      receipt69(1300,480,1,[['세트','1개'],['','7,500원']],{title:'영수증 B',alpha:P(w7,.3,.3)});
      text('원래 셋 다 시킬 손님',620,700,{f:'D',s:34,c:'#ffb0b0',alpha:P(w7,.8,.3)});text('원래 버거만 먹을 손님',1300,700,{f:'D',s:34,c:'#a0ffc8',alpha:P(w7,1,.3)});
      srcLine('예시 — 영수증엔 어느 손님이든 세트 1개 7,500원으로 찍힌다');
      return;}
    text('세트를 사는 손님은 두 종류',960,160,{f:'D',s:58,c:C.gold,alpha:P(w1,0,.3)});
    guest69(480,500,1,'#8a5a3a',w2>=0?['🍔','🍟','🥤']:null,{alpha:P(w1,0,.3),label:w2>=0?'첫 번째 · 원래 셋 다':'첫 번째 손님',ls:40,lc:w2>=0?'#ffb0b0':'#fff'});
    guest69(1440,500,1,'#2f7de1',w3>=0?['🍔']:null,{alpha:P(w1,.3,.3),label:w3>=0?'두 번째 · 원래 버거만':'두 번째 손님',ls:40,lc:w3>=0?'#a0ffc8':'#fff'});
    if(w2>=0){const q=K('w2',0);text('몫 6,900 → 4,900원',480,740,{f:'D',s:42,c:'#fff',alpha:P(w2,.4,.3)});text(q>=0?'−2,000원':'?',480,815,{f:'D',s:64,c:q>=0?CRED:C.gold});}
    if(w3>=0){const q=K('w3',0),q2=K('w4',0);text(w4>=0?'몫 3,000 → 4,900원':(q>=0?'버거 하나 몫 3,000원':'버거 하나 몫 ?'),1440,740,{f:'D',s:42,c:'#fff',alpha:P(w3,.3,.3)});
      if(w4>=0)text(q2>=0?'+1,900원':'?',1440,815,{f:'D',s:64,c:q2>=0?CGRN:C.gold});}
    if(w4>=0&&w5<0){tray69(960,480,.6,{alpha:P(w4,0,.3),label:'+2,500원 내고 세트로',ls:64,lc:CGRN});}
    if(w5>=0){group(960,470,1,0,P(w5,0,.3),()=>{panel(-200,-120,400,240,{bd:C.gold,bg:'rgba(20,16,0,1)'});text('같은 세트',0,-50,{f:'D',s:40});text('7,500원',0,30,{f:'D',s:56,c:C.gold});});}
    if(w6>=0){const q=K('w6',0);if(q>=0)stampBox('세트가 주문을 바꿨나?',960,660,q,{s:44,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    srcLine('예시 계산 (python3): 셋 다 시킬 손님 (9,500 − 2,600) − (7,500 − 2,600) = 2,000 · 버거만 먹을 손님 (7,500 − 2,600) − (5,000 − 2,000) = 1,900 (원)');
  }},
  /* ── 한 달 본전 ── */
  even:{draw(){
    const e1=L('e1'),e2=L('e2'),e3=L('e3'),e4=L('e4'),e5=L('e5'),e6=L('e6'),e7=L('e7'),e8=L('e8');
    if(e4<0){
      text('한 달 버거 3,000개 팔리는 예시 가게',960,160,{f:'D',s:54,c:C.gold,alpha:P(e1,0,.3),max:1800});
      const X=260,Wd=1400,y1=300,u=Wd/3000;
      if(e2<0){group(960,500,1,0,P(e1,0,.3),()=>{for(let i=0;i<10;i++)emoji('🍔',-540+i*120,-40,90,{alpha:P(e1,.2+i*.08,.2)});text('한 달 3,000개',0,120,{f:'D',s:80,c:'#fff'});text('예시 가정',0,200,{f:'D',s:36,c:C.dim});});}
      if(e2>=0){const k=P(e2,0,.8);ctx.fillStyle='#8a5a3a';rr(X,y1,1000*u*E.out(k),110,12);ctx.fill();ctx.fillStyle='#2f7de1';if(k>=1){const k2=P(e2,.8,.8);rr(X+1000*u,y1,2000*u*E.out(k2),110,12);ctx.fill();}
        if(k>.6)text('셋 다 따로 1,000명 · 한 명 6,900원',X+500*u,y1+58,{f:'D',s:30,max:1000*u-20});if(P(e2,1.2,.3)>0)text('버거만 2,000명 · 한 명 3,000원',X+2000*u,y1+58,{f:'D',s:32,alpha:P(e2,1.2,.3)});
        text('세트 없을 때',X,y1-36,{a:'left',f:'D',s:34,c:C.dim});
        const q=K('e2',0);text(q>=0?'한 달 몫 1,290만 원':'한 달 몫 ?',1660,y1+190,{a:'right',f:'D',s:50,c:q>=0?'#fff':C.gold});}
      if(e3>=0){const y2=560,k=P(e3,0,.6),q=K('e3',0);text('세트를 만들면',X,y2-36,{a:'left',f:'D',s:34,c:C.dim,alpha:P(e3,0,.3)});
        ctx.fillStyle=C.gold;rr(X,y2,1000*u*E.out(k),110,12);ctx.fill();if(k>.6)text('1,000명 → 세트 · 한 명 4,900원',X+500*u,y2+58,{f:'D',s:30,c:C.ink,max:1000*u-20});
        ctx.fillStyle='rgba(47,125,225,.5)';rr(X+1000*u,y2,2000*u,110,12);ctx.fill();text('버거만 2,000명 — 몇 명이 넘어올까?',X+2000*u,y2+58,{f:'D',s:30,alpha:P(e3,.5,.3)});
        if(q>=0)text('여기서만 −200만 원',1660,y2+190,{a:'right',f:'D',s:50,c:CRED,alpha:P(q,0,.3)});}
      srcLine('예시 계산 (python3): 1,000 × 6,900 + 2,000 × 3,000 = 1,290만 · 1,000 × (6,900 − 4,900) = 200만 (원)');
      return;}
    if(e7<0){
      text('버거만 먹던 손님 중 세트로 넘어온 사람 수',960,160,{f:'D',s:52,c:C.gold,alpha:P(e4,0,.3),max:1800});
      const yb=720,base=1290,sy=v=>yb-(v-1000)*1.15,xs=[440,800,1160,1520];
      ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=3;ctx.setLineDash([14,10]);line(260,sy(base),1700,sy(base));ctx.setLineDash([]);text('세트 없을 때 1,290만',270,sy(base)-26,{a:'left',f:'D',s:30,c:'#fff'});text('막대 바닥 = 1,000만',260,250,{a:'left',f:'D',s:26,c:C.dim});
      const bars=[[0,1090,'e4',0],[500,1185,'e4',1],[1000,1280,'e5',0],[1500,1375,'e5',1]];
      bars.forEach(([n,v,id,j],i)=>{const show=j===0?(L(id)>=0&&(id==='e4'?T>FR('e4',.15):true)):(K(id,0)>=0||(id==='e4'&&K('e4',0)>=0));const t0=i===0?FR('e4',.15):i===1?KT('e4',0):i===2?CT('e5'):KT('e5',0);if(T<t0)return;const k=P(T,t0,.5);
        const col=v>=base?CGRN:(i===0?CGRY:CRED);vbar69(xs[i],yb+10,200,(v-1000)*1.15+10,col,k);text(fmw(n)+'명',xs[i],yb+50,{f:'D',s:36,c:'#fff'});
        if(k>.7){text(fmw(v)+'만',xs[i],sy(v)-36,{f:'D',s:40,c:col});text((v-base>=0?'+':'−')+Math.abs(v-base)+'만',xs[i],sy(v)-84,{f:'D',s:32,c:col});}});
      if(e6>=0){const q=K('e6',0),xb=lerp(xs[2],xs[3],53/500);if(q>=0){ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(xb,sy(base),18,0,7);ctx.fill();text('본전',1345,sy(base)+40,{f:'D',s:34,c:C.gold});text('1,053명',1345,sy(base)+82,{f:'D',s:34,c:C.gold});}
        if(T>FR('e6',.5))pill('세트 손님 2,053명 중 51.3%가 넘어온 손님',960,820,{s:32,alpha:P(T,FR('e6',.5),.3),bg:'rgba(255,197,49,.95)'});}
      srcLine('예시 계산 (python3): 1,000 × 4,900 + N × 4,900 + (2,000 − N) × 3,000 → N = 0 · 500 · 1,000 · 1,500 → 1,090 · 1,185 · 1,280 · 1,375만 · 본전 N = 1,000 × 2,000 나누기 1,900 = 1,053명');
      return;}
    text('본전 비율 한 줄 식',960,160,{f:'D',s:58,c:C.gold,alpha:P(e7,0,.3)});
    group(960,400,1,0,P(e7,0,.3),()=>{panel(-820,-170,1640,340,{bd:C.gold,bg:'rgba(6,13,32,1)'});
      text('잃는 돈 2,000원',0,-90,{f:'D',s:52,c:CRED});ctx.fillStyle='#fff';ctx.fillRect(-560,-30,1120,6);
      text('잃는 돈 2,000원 + 버는 돈 1,900원',0,40,{f:'D',s:46,c:'#fff'});const q=K('e7',0);text(q>=0?'= 3,900원':'= ?',0,110,{f:'D',s:40,c:q>=0?C.gold:C.gold});});
    if(T>FR('e7',.85))text('= 51.3%',960,660,{f:'D',s:110,c:C.gold,alpha:P(T,FR('e7',.85),.3)});
    if(e8>=0){pill('세트 둘 중 하나가 넘어온 손님이면 거의 본전',960,800,{s:34,alpha:P(e8,0,.3),bg:'rgba(255,255,255,.92)'});}
    srcLine('예시 계산 (python3): 2,000 나누기 (2,000 + 1,900) = 0.5128 → 51.3% — 세트를 사는 손님 가운데 넘어온 손님의 비율');
  }},
  /* ── 붙인 물건의 원가 ── */
  side:{draw(){
    const p1=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5'),p6=L('p6'),p7=L('p7'),p8=L('p8');
    if(p5<0){
      text('값에서 재료비가 차지하는 몫',960,160,{f:'D',s:56,c:C.gold,alpha:P(p1,0,.3)});
      const X=560,u=.2,rows=[['🍔','버거',5000,2000,'40%',null],['🍟','감자',2500,400,'16%',0],['🥤','콜라',2000,200,'10%',1]];
      rows.forEach(([em,n,pr,cs,pc,mk],i)=>{const t0=i===0?CT('p1')+.8:(mk===0?KT('p2',0):KT('p2',1));if(i>0&&T<t0&&!(p2>=0&&T>=CT('p2')))return;const k=P(T,t0,.6);const y=270+i*150;
        emoji(em,X-260,y+45,80);text(n,X-30,y+48,{a:'right',f:'D',s:40});ctx.fillStyle='rgba(255,255,255,.18)';rr(X,y,pr*u,90,10);ctx.fill();
        const hit=i===0||(mk===0?K('p2',0)>=0:K('p2',1)>=0);if(hit){ctx.fillStyle=CRED;rr(X,y,cs*u*E.out(k),90,10);ctx.fill();text('재료 '+pc,X+pr*u+24,y+48,{a:'left',f:'D',s:44,c:CRED});}else text('?',X+pr*u+24,y+48,{a:'left',f:'D',s:44,c:C.gold});
        text(fmw(pr)+'원',X+pr*u-16,y+48,{a:'right',f:'D',s:32,c:'#fff'});});
      if(p3>=0){const q=K('p3',0);group(960,760,1,0,P(p3,0,.3),()=>{panel(-700,-70,1400,140,{bd:CGRN,bg:'rgba(8,40,24,1)'});text('붙인 두 개: 정가 4,500 − 재료 600 =',-60,4,{f:'D',s:42,max:980});text(q>=0?'3,900원':'?',560,4,{f:'D',s:54,c:q>=0?CGRN:C.gold});});}
      if(p4>=0)stampBox('할인은 재료비 싼 쪽에서 나온다',1560,470,T-FR('p4',.5),{s:40,c:C.gold,bg:'rgba(40,30,0,.95)'});
      srcLine('예시 계산 (python3): 2,000 나누기 5,000 = 40% · 400 나누기 2,500 = 16% · 200 나누기 2,000 = 10% · (2,500 + 2,000) − (400 + 200) = 3,900원');
      return;}
    if(p7<0){
      text('같은 2,000원을 버거 값에서 깎으면',960,160,{f:'D',s:56,c:C.gold,alpha:P(p5,0,.3)});
      group(560,470,1,0,P(p5,0,.3),()=>{panel(-360,-230,720,460,{bd:CRED,bg:'rgba(40,10,10,1)'});emoji('🍔',0,-100,140);text('버거 5,000 → 3,000원',0,40,{f:'D',s:44});const q=K('p5',0);text(q>=0?'몫 3,000 → 1,000원':'몫 ?',0,130,{f:'D',s:54,c:q>=0?CRED:C.gold});});
      if(p6>=0){const q=K('p6',0);group(1360,470,1,0,P(p6,0,.3),()=>{panel(-360,-230,720,460,{bd:C.gold,bg:'rgba(40,30,0,1)'});
        for(let i=0;i<3;i++)emoji('🍔',-200+i*200,-100,110,{alpha:i===0?1:(q>=0?P(q,i*.2,.3):.15)});text('같은 돈을 남기려면',0,40,{f:'D',s:40});text(q>=0?'세 배 팔아야':'?',0,130,{f:'D',s:62,c:q>=0?C.gold:C.gold});});
        if(T>FR('p6',.55))pill('세트는 같은 2,000원으로 손님이 하나 더 사게 만든다',960,790,{s:32,alpha:P(T,FR('p6',.55),.3),bg:'rgba(255,255,255,.92)'});}
      srcLine('예시 계산 (python3): 버거 3,000 − 재료 2,000 = 1,000원 · 3,000 나누기 1,000 = 3배');
      return;}
    text(p8<0?'크기 올리기 500원':'감자 재료비가 오르면',960,160,{f:'D',s:58,c:C.gold,alpha:P(p7,0,.3)});
    if(p8<0){group(560,460,1,0,P(p7,0,.3),()=>{emoji('🍟',-110,-20,120);emoji('🍟',120,-40,170);arr69(-40,0,30,0,C.gold,8);text('+500원',0,130,{f:'D',s:56,c:'#fff'});text('재료 +100원',0,200,{f:'D',s:40,c:'#ff9a9a'});});
      const q=K('p7',0);group(1360,460,1,0,P(T,FR('p7',.5),.3),()=>{panel(-330,-160,660,320,{bd:CGRN,bg:'rgba(8,40,24,1)'});text('500원 가운데',0,-60,{f:'D',s:44});text(q>=0?'400원이 남는다':'?',0,40,{f:'D',s:60,c:q>=0?CGRN:C.gold});text('(80%)',0,110,{f:'D',s:36,c:CGRN,alpha:q>=0?1:0});});}
    else{group(960,470,1,0,P(p8,0,.3),()=>{panel(-700,-200,1400,400,{bd:CORG,bg:'rgba(40,22,6,1)'});emoji('🍟',-500,-20,140);text('감자 재료비가 오르면',80,-90,{f:'D',s:48});text('버는 쪽의 돈이 먼저 줄어든다',80,0,{f:'D',s:48,c:CORG});text('→ 7장 가정을 바꾸면',80,100,{f:'D',s:40,c:C.gold});});}
    srcLine('예시 계산 (python3): 크기 올리기 +500원 − 재료 +100원 = +400원 (500원의 80%)');
  }},
  /* ── 손님 쪽 계산 ── */
  guest:{draw(){
    const g1=L('g1'),g2=L('g2'),g3=L('g3'),g4=L('g4'),g5=L('g5'),g6=L('g6'),g7=L('g7');
    text(g6<0?'세트는 손님에게 정말 2,000원 쌀까?':'손님에게 세트의 값',960,160,{f:'D',s:56,c:C.gold,alpha:P(g1,0,.3),max:1800});
    const cards=[['g2',['🍔','🍟','🥤'],'다 먹을 생각이던 손님','9,500 → 7,500','2,000원 아낌',CGRN,'#8a5a3a'],['g3',['🍔'],'버거만 먹으려던 손님','5,000 → 7,500','2,500원 더 냄',CRED,'#2f7de1'],['g4',['🍔','🥤'],'콜라만 마시려던 손님','7,000 → 7,500','500원에 감자',C.gold,'#6a4fb0']];
    if(g1>=0&&g2<0){tray69(960,480,1,{alpha:P(g1,0,.3),label:'메뉴판: 2,000원 할인',ls:50});}
    cards.forEach(([id,em,l,v,res,col,pc],i)=>{const t=L(id);if(t<0)return;const x=360+i*600,q=K(id,0);
      group(x,480,1,0,P(t,0,.3),()=>{panel(-270,-250,540,500,{bd:col,bg:'rgba(6,13,32,1)'});guest69(0,-20,.62,pc,em,{});text(l,0,110,{f:'D',s:34,max:500});text(v,0,165,{f:'D',s:38,c:'#fff'});text(q>=0?res:'?',0,225,{f:'D',s:44,c:q>=0?col:C.gold,max:500});});});
    if(g5>=0&&g6<0){const q=K('g5',0);group(1500,800,1,0,P(g5,0,.3),()=>{panel(-330,-52,660,104,{bd:CGRN,bg:'rgba(8,40,24,1)'});text('가게 몫 4,800 → 4,900',-50,4,{f:'D',s:34,max:420});text(q>=0?'+100원':'?',230,4,{f:'D',s:40,c:CGRN});});}
    if(g6>=0&&g7<0){const q=KE('g6',.6);stampBox('원래 먹으려 했느냐가 값을 정한다',960,800,q,{s:44,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    if(g7>=0)pill('2021 국감: 메뉴판에 세트 할인율을 적자는 주장',960,800,{s:34,alpha:P(g7,0,.3),bg:'rgba(255,255,255,.92)'});
    srcLine(g7>=0?'베이비뉴스 2021.10.5 — \'메뉴판에 단순 가격만 기록하기보다 할인율을 명확히 적시해 소비자의 합리적 선택권을 보장해야\'':'예시 계산 (python3): 버거 + 콜라 따로 7,000(몫 5,000 − 2,000 + 2,000 − 200 = 4,800) · 세트 7,500(몫 4,900) → 손님 +500 · 가게 +100');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const k1=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5'),k6=L('k6');
    text('본전 비율 · 가정에 따라',960,160,{f:'D',s:56,c:C.gold,alpha:P(k1,0,.3)});
    const X=700,u=14;
    const rows=[['지금 (할인 2,000 · 감자 400)',51.3,'#fff',k1,.4,-1,'k1'],['감자 재료비 700원',55.6,CRED,k2,.3,0,'k2'],['할인 1,500원 (세트 8,000)',38.5,CGRN,k3,.3,0,'k3'],['할인 2,500원 (세트 7,000)',64.1,CRED,k4,.3,0,'k4'],['버거 재료비 2,200원',51.3,CBL,k5,.3,0,'k5']];
    rows.forEach(([l,v,col,t0,d,mk,id],i)=>{if(t0<0)return;const k=P(t0,d,.5);if(k<=0)return;const y=230+i*95;text(l,X-24,y+32,{a:'right',f:'D',s:32,c:'#fff',alpha:k,max:560});
      const lab=mk===0&&K(id,0)<0?'?':v+'%';hbar69(X,y,v*u,64,col,k,{l:lab,s:40,lc:lab==='?'?C.gold:col});});
    {ctx.save();ctx.setLineDash([10,8]);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=3;line(X+50*u,215,X+50*u,690);ctx.restore();text('50%',X+50*u,712,{f:'D',s:28,c:C.dim});}
    if(k6>=0){const q=KE('k6',.55);stampBox('본전 = 깎는 돈 나누기 붙인 물건의 몫',1060,805,q,{s:42,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    srcLine('예시 계산 (python3): 2,000 나누기 (4,500 − 900) = 55.6% · 1,500 나누기 3,900 = 38.5% · 2,500 나누기 3,900 = 64.1% · 버거 재료비는 두 손님 모두에게 같아 51.3% 그대로');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('세트 전 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','붙일 물건의 재료비','값의 몇 퍼센트인지','예시: 감자 16% · 콜라 10%'],['q3','깎아 주는 돈','따로 산 값 − 세트 값','예시: 9,500 − 7,500 = 2,000원'],['q4','본전 비율','깎는 돈 나누기 붙인 물건의 몫','예시: 2,000 나누기 3,900 = 51.3%'],
      ['q5','원래 셋 다 시키던 손님','세트가 생기면 먼저 옮겨 온다','예시: 1,000명 → −200만'],['q6','세트 뒤 단품 손님 수','줄어든 만큼이 넘어온 손님','예시: 본전 1,053명']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:36,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('떡볶이 5,000(재료 1,500) · 순대 4,000(재료 1,000) · 세트 7,500원',0,-250,{f:'D',s:40,max:1540});
      text('세트 손님 몇 %가 넘어온 손님이어야 본전?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q8'),k=K('q8',0),k2=K('q8',1);
      if(b>=0){text(k>=0?'둘 다 먹던 손님: (9,000 − 2,500) − (7,500 − 2,500) = −1,500원':'둘 다 먹던 손님 ?',0,-40,{f:'D',s:42,c:k>=0?CRED:C.gold,alpha:P(b,0,.3),max:1540});
        text('떡볶이만 먹던 손님: 5,000 − 3,500 = +1,500원',0,60,{f:'D',s:42,c:CGRN,alpha:P(T,FR('q8',.4),.3),max:1540});
        text(k2>=0?'본전 = 1,500 나누기 (1,500 + 1,500) = 50%':'본전 ?',0,170,{f:'D',s:52,c:k2>=0?C.gold:C.gold,max:1540});}
      else text('?',0,90,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('z1'),c=KE('z4',.8);
    if(c<0){
      text('버거 세트 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      tray69(330,520,.8,{alpha:P(a,0,.3)});
      const b=L('z2'),b2=L('z3');
      const rows=[['버거 · 감자 · 콜라 따로 (2026.2 보도)','1만 300원',CRED,b,.2],['예시 세트 9,500원어치를','7,500원',C.gold,b,2.2],['세트 하나 몫 (따로보다)','−2,000원',CRED,b,4.2],['버거만 먹던 손님이 넘어오면','+1,900원',CGRN,b2,.3],['본전 = 세트 손님 중 넘어온 손님','51.3%',C.gold,b2,3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,270+i*118,1240,l,v,col,{alpha:kk,ls:32,vs:40,h:96});});
    }else{
      tray69(960,430,1.2,{});
      stampBox('버거를 깎은 게 아니라 · 감자와 콜라를 붙여 판 값',960,740,c,{s:42,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('z5');if(e>=0&&L('z6')<0)pill('가격 = 보도 · 가게 = 예시 · 실제 재료비는 가게마다 다름 · 📌 설명란',960,150,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z6');if(f>=0&&L('z7')<0)group(960,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-620,-70,1240,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 세트파? 단품파? 원래 감자까지 드실 생각이었나요?',0,4,{s:36,w:900,c:C.ink,max:1180});});
      const g=L('z7');if(g>=0){ctx.fillStyle=`rgba(6,13,32,${P(g,0,.3)})`;ctx.fillRect(0,0,W,H);calcLogo(960,420,1.3*E.back(P(g,.1,.4))+.001);text('비밀의 계산기',960,640,{f:'D',s:110,c:C.gold,alpha:P(g,.3,.3)});}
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
