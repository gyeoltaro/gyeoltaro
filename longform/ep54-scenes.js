/* ════════════════════════════════════════════════════════════════════
   장면 (LF.54 동네 카센터 계산서 — 단골 300명은 그대로 · 오는 횟수 1,200 → 975번 · 남는 돈 1,200 → 525만 · 방문 주기)
   원문: 뉴시스 2026.7.30(국토부 2026.6 말 등록 — 전체 약 2,667만 6,000 · 전기 109만 5,000 = 4.1% · 작년 말 89만 9,000 · +21.8% · 상반기 신규 85만 7,000 중 전기 19만 9,000 = 23% · 내연 −29만 7,000 · 서울 315만 4,610)
         세계일보 2026.1.29(2025 신규 전기 22만 1,000 = 13%) · 서울시 교통 누리집 '자동차 정비업 현황'(2025.12 말 — 계 3,151 · 종합 154 · 소형 308 · 전문 2,681 · 원동기 8)
         파이낸셜뉴스 2026.6.29(교통안전공단 2025 주행거리 — 비사업용 30.8km · 전기 69.4km · 휘발유 29.5km) · 코리아비즈니스리뷰(업계 매체 — 정비소 대표 말 · 타이어 마모 분석)
   예시: 단골 300명 · 1년 4번 · 한 번 몫 3만 · 고정비 2,400만 · 전기차 손님 1.5번
   중심 그림: 상표 없는 카센터(셔터 · 리프트) · 단골 300칸 판(전기차로 바꾼 칸 = 파랑) · 엔진차 / 전기차 옆모습.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','2','0','0','×','3','0','0','0','0','='];   // 1200 × 30000 = 36,000,000 (0 두 개 + 0 네 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d';
const NREG=300, VIS=4, EVV=1.5, MON=3, FIX=2400;
function shop54calc(x,ev=EVV,m_ev=MON,f=FIX){const v=x*ev+(NREG-x)*VIS,inc=x*ev*m_ev+(NREG-x)*VIS*MON;return {v,inc,p:inc-f};}
const fmt=v=>Math.round(v).toLocaleString('ko-KR');

/* 차 옆모습 · ev: 전기(파랑 · 번개) / 엔진(주황 · 배기구 · 기름 방울) */
function car54(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  const body=o.col||(o.ev?CBL:'#e0e4ec');
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,62,170,14,0,0,7);ctx.fill();
  ctx.fillStyle=body;rr(-170,-10,340,64,22);ctx.fill();
  ctx.beginPath();ctx.moveTo(-100,-10);ctx.lineTo(-60,-62);ctx.lineTo(70,-62);ctx.lineTo(115,-10);ctx.closePath();ctx.fill();
  ctx.fillStyle='#bfe3f2';ctx.beginPath();ctx.moveTo(-82,-14);ctx.lineTo(-52,-52);ctx.lineTo(0,-52);ctx.lineTo(0,-14);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(10,-14);ctx.lineTo(10,-52);ctx.lineTo(64,-52);ctx.lineTo(95,-14);ctx.closePath();ctx.fill();
  [-95,95].forEach(wx=>{ctx.fillStyle='#1d2230';ctx.beginPath();ctx.arc(wx,54,32,0,7);ctx.fill();ctx.fillStyle='#8a93a6';ctx.beginPath();ctx.arc(wx,54,13,0,7);ctx.fill();});
  if(o.ev){ctx.fillStyle=CY;ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(-14,30);ctx.lineTo(0,30);ctx.lineTo(-8,52);ctx.lineTo(18,18);ctx.lineTo(4,18);ctx.lineTo(14,0);ctx.closePath();ctx.fill();}
  else{ctx.fillStyle='#4b5563';rr(150,34,40,12,4);ctx.fill();ctx.fillStyle='rgba(200,200,200,.35)';[0,1,2].forEach(i=>{ctx.beginPath();ctx.arc(210+i*26,36-i*8,10+i*4,0,7);ctx.fill();});}
  if(o.tag)text(o.tag,0,o.ty??130,{f:'D',s:o.ts||36,c:o.tc||'#fff',max:o.tm||420});
});}
/* 기름통 */
function oil54(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#e0a526';rr(-50,-60,100,130,14);ctx.fill();ctx.fillStyle='#b97f10';rr(-24,-84,48,28,6);ctx.fill();
  ctx.fillStyle='#1d2433';rr(-36,-20,72,50,8);ctx.fill();text('OIL',0,6,{f:'D',s:30,c:'#ffd76a'});
  if(o.x){ctx.strokeStyle=CRED;ctx.lineWidth=12;line(-70,-90,70,80);line(70,-90,-70,80);}});}
/* 상표 없는 카센터 — 셔터 · 리프트 위 차 */
function shop54(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#2a3142';ctx.fillRect(-360,-230,720,410);
  ctx.fillStyle='#e9e1d3';ctx.fillRect(-380,-290,760,70);text(o.name||'동네 카센터',0,-255,{f:'D',s:46,c:'#2b2f3a'});
  ctx.fillStyle='#11151f';ctx.fillRect(-320,-190,440,370);
  const sh=o.shut??.25;ctx.fillStyle='#8a93a6';ctx.fillRect(-320,-190,440,370*sh);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;for(let i=1;i<10;i++){const yy=-190+i*37;if(yy<-190+370*sh)line(-320,yy,120,yy);}
  ctx.fillStyle='#f2c230';ctx.fillRect(-300,120,24,60);ctx.fillRect(76,120,24,60);ctx.fillRect(-300,110,400,14);
  car54(-100,40,.85,{ev:o.ev});
  ctx.fillStyle='#bfe3f2';ctx.globalAlpha*=.85;rr(160,-170,170,150,10);ctx.fill();ctx.globalAlpha/=.85;
  oil54(245,100,.6,{});
  ctx.fillStyle='#3b4252';ctx.fillRect(-420,180,840,10);
});}
/* 단골 판: n칸(cols열) · ev명은 파랑 · 칸 = 사람 머리 */
function regs54(x,y,cols,gap,n,ev,o={}){const r=gap*.34;for(let i=0;i<n;i++){const c=i%cols,rw=Math.floor(i/cols);const k=o.k===undefined?1:P(o.k,i*.004,.2);if(k<=0)continue;
  const isEv=i>=n-ev;ctx.save();ctx.globalAlpha*=k*(o.alpha??1);ctx.fillStyle=isEv?CBL:(o.col||'#f2c9a0');ctx.beginPath();ctx.arc(x+c*gap,y+rw*gap,r,0,7);ctx.fill();ctx.restore();}}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function hb54(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
/* 세로 막대 (만 원) */
function col54(x,YB,bw,v,HM,col,k,label,o={}){text(label,x,YB+40,{f:'D',s:o.ls||34,c:'#fff',max:o.lm||300});if(o.sub)text(o.sub,x,YB+80,{f:'D',s:26,c:C.dim,max:o.lm||300});
  if(k<=0){text('?',x,YB-90,{f:'D',s:80,c:C.gold});return;}const h=Math.max(6,v*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;rr(x-bw/2,YB-h,bw,h,10);ctx.fill();
  text(o.vt||(fmt(v)+'만'),x,YB-h-34,{f:'D',s:o.vs||44,c:col,alpha:P(k,.4,.3)});}
/* 1년 방문 띠: 한 사람 칸에 방문 점 */
function visits54(x,y,n,col,o={}){for(let i=0;i<4;i++){const on=i<Math.floor(n)||(i<n);const half=n-i>0&&n-i<1;ctx.fillStyle=i<n?col:'rgba(255,255,255,.12)';ctx.beginPath();if(half){ctx.arc(x+i*70,y,26,Math.PI/2,Math.PI*1.5);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x+i*70,y,26,0,7);ctx.stroke();}else{ctx.arc(x+i*70,y,26,0,7);ctx.fill();}}}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),q1=K('o1',1),o2=L('o2'),q2=K('o2',0);
      text('동네 카센터 · 단골 명단',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      shop54(480,520,.85,{alpha:P(a,0,.3)});
      rowBox(1380,330,820,'단골',q0>=0?'300명':'?',q0>=0?CY:C.gold,{vs:60,alpha:P(a,.2,.3)});
      rowBox(1380,460,820,'1년에 문이 열리는 횟수',q1>=0?'1,200번':'?',q1>=0?CGRN:C.gold,{vs:56,ls:30,alpha:P(a,.4,.3)});
      if(o2>=0){regs54(1020,600,30,24,300,0,{k:o2});
        if(q2>=0)stampBox('한 명도 안 빠졌는데',1380,730,KT('o2',0)+.2,{s:50,c:CRED,bg:'rgba(40,10,10,.95)'});}
      srcLine('예시 가정 — 단골 300명 × 1년 네 번 = 1,200번');
    }else if(T<CT('o6')){
      const o3=L('o3'),o4=L('o4'),q4=K('o4',0),o5=L('o5'),q5=K('o5',0);
      if(o5<0){
        text('열 명 중 세 명이 전기차로 바꾸는 날',960,160,{f:'D',s:52,c:C.gold,max:1800});
        regs54(150,290,30,24,300,T>FR('o3',.25)?90:0,{});
        car54(320,640,.9,{ev:false,tag:'엔진차 210명',tc:'#e0e4ec'});car54(780,640,.9,{ev:true,tag:'전기차 90명',tc:CBL,alpha:P(T,FR('o3',.25),.3)});
        if(o4>=0){rowBox(1450,330,760,'오는 횟수',T>FR('o4',.3)?'−19%':'?',T>FR('o4',.3)?CY:C.gold,{vs:56,alpha:P(o4,0,.3)});
          text(q4>=0?'525만':'?',1450,520,{f:'D',s:140,c:q4>=0?CRED:C.gold,glow:q4>=0?'rgba(255,77,77,.35)':null});
          text('남는 돈 1,200만 →',1450,410+0,{f:'D',s:40,c:C.dim});
          if(q4>=0)stampBox('−56%',1450,690,KT('o4',0)+.3,{s:70,c:CRED,bg:'rgba(40,10,10,.95)'});}
        srcLine('예시 계산 (python3) · 단골 · 방문 횟수 · 몫 · 고정비는 예시 가정');
      }else{
        text('이 날을 정하는 숫자',960,160,{f:'D',s:60,c:C.gold,alpha:P(o5,0,.3)});
        group(560,470,1,0,P(o5,0,.3),()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:'rgba(255,255,255,.5)'});text('길 위의 차 중 전기차',0,-130,{f:'D',s:40});text('100대 중 4대',0,10,{f:'D',s:90,c:'#fff'});});
        group(1360,470,1,0,P(T,q5>=0?KT('o5',0):1e9,.3),()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:CBL});text('새 차 중 전기차',0,-130,{f:'D',s:40,c:CBL});text('넷 중 하나',0,10,{f:'D',s:96,c:CBL});});
        if(q5<0)text('?',1360,470,{f:'D',s:120,c:C.gold});
        if(T>FR('o5',.8))pill('답은 5장에서',960,770,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.8),.3)});
        srcLine('국토교통부 자동차 등록 현황 2026.6 말 (뉴시스 2026.7.30) — 누적 4.1% · 상반기 신규 23%');
      }
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('손님이 오는 이유를 재는 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['새 차 넷 중 하나','단골 300명 쪼개기','고정비의 지렛대','메우는 길'].forEach((s,i)=>pill(s,330+i*420,320,{s:34,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.5,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['등록 대수 · 정비소 수 = 공공 통계','카센터 장부 · 방문 횟수 = 예시','세금 따로 계산 안 함'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,380+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('동네 카센터 계산서',960,200,{f:'D',s:110,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('단골 300명 · 1,200번 · 열 명 중 셋이 전기차로',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    shop54(760,650,.62,{alpha:P(a,.2,.3)});drawMascot(1450,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 새 차 넷 중 하나 ── */
  ev:{draw(){
    const a=L('v1'),v2=L('v2'),v3=L('v3'),v4=L('v4'),v5=L('v5'),v6=L('v6');
    if(v4<0){
      text('2026년 6월 말 · 길 위의 차',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      rowBox(1380,300,860,'국내 자동차 누적',T>FR('v1',.6)?'약 2,667만 대':'?',T>FR('v1',.6)?'#fff':C.gold,{vs:50,alpha:P(a,.2,.3)});
      // 100칸 판: 전기 4칸
      const q=K('v2',0),q1=K('v2',1);
      for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),isE=i>=96;ctx.fillStyle=(isE&&q1>=0)?CBL:'rgba(255,255,255,.22)';rr(150+c*62,230+r*54,52,42,8);ctx.fill();}
      text(q1>=0?'100대 중 4대꼴':'100칸 = 길 위의 차 100대',460,800,{f:'D',s:34,c:q1>=0?CBL:C.dim});
      if(v2>=0){rowBox(1380,430,860,'그중 전기차',q>=0?'109만 5,000대':'?',q>=0?CBL:C.gold,{vs:50});
        rowBox(1380,560,860,'전체의',q1>=0?'4.1%':'?',q1>=0?CBL:C.gold,{vs:56});}
      if(v3>=0){const q3=K('v3',0);text('작년 말 89만 9,000대 →',1240,690,{f:'D',s:38,c:C.dim});text(q3>=0?'+21.8%':'?',1610,690,{f:'D',s:56,c:q3>=0?CY:C.gold});}
      srcLine('뉴시스 2026.7.30 — 국토교통부: 6월 말 자동차 누적 약 2,667만 6,000대 · 전기차 109만 5,000대(4.1%) · 작년 말 89만 9,000대에서 21.8% 증가');
      return;}
    text('새로 등록한 차만 보면',960,160,{f:'D',s:56,c:C.gold,max:1800});
    const q=K('v4',0),YB=740,HM=18;
    col54(420,YB,200,13,HM,'rgba(111,168,255,.6)',1,'2025년 한 해',{vt:'13%',sub:'신규 169만 5,000 중 22만 1,000'});
    col54(780,YB,200,23,HM,CBL,q>=0?P(q,0,.5):0,'2026년 상반기',{vt:'23%',sub:'85만 7,000 중 19만 9,000',vs:60});
    col54(1140,YB,200,4.1,HM,'rgba(255,255,255,.5)',v6>=0?1:0,'길 위 전체',{vt:'4.1%',sub:'누적 비중'});
    if(v5>=0){const q5=K('v5',0);rowBox(1560,330,560,'반년 새 내연기관차',q5>=0?'−29만 7,000':'?',q5>=0?CRED:C.gold,{vs:38,ls:28});
      text('휘발유 · 경유 · LPG',1560,420,{f:'D',s:28,c:C.dim});}
    const v5b=L('v5b');if(v5b>=0&&v6<0){const q=K('v5b',0);rowBox(1560,560,560,'하이브리드 (엔진 있음)',q>=0?'281만 대':'?',q>=0?CY:C.gold,{vs:38,ls:26});text('이 편은 전기차만 센다',1560,650,{f:'D',s:28,c:C.dim,alpha:P(T,FR('v5b',.7),.3)});}
    if(v6>=0)stampBox('길 위엔 네 대 · 새 차는 넷 중 하나',1560,560,CT('v6')+.4,{s:36,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine(v5>=0?'뉴시스 2026.7.30 — 상반기 신규 85만 7,000건 중 전기 19만 9,000건(23%) · 내연기관차 작년 말보다 29만 7,000대 감소':'세계일보 2026.1.29 — 2025년 신규 전기차 22만 1,000대 · 전체 신규 169만 5,000대의 13% · 뉴시스 2026.7.30 — 상반기 23%');
  }},
  /* ── 단골 300명 쪼개기 ── */
  split:{draw(){
    const a=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5');
    if(p3<0){
      text('서울 · 카센터 한 곳에 몇 대?',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      shop54(480,520,.8,{alpha:P(a,0,.3)});
      if(p2>=0){const q=K('p2',0);rowBox(1380,300,860,'서울 전문 정비업 (카센터)',q>=0?'2,681곳':'?',q>=0?CY:C.gold,{vs:52,ls:30});
        rowBox(1380,420,860,'서울 등록 차','315만 4,610대','#fff',{vs:44,alpha:P(T,FR('p2',.5),.3)});
        if(T>FR('p2',.75))rowBox(1380,560,860,'한 곳에','약 1,177대',CGRN,{vs:56,alpha:P(T,FR('p2',.75),.3)});
        text('종합 154 · 소형 308 · 원동기 8곳은 뺐다',1380,660,{f:'D',s:28,c:C.dim,alpha:P(p2,1.2,.3)});}
      srcLine('서울시 교통 누리집 \'자동차 정비업 현황\' 2025.12 말 — 계 3,151 · 종합 154 · 소형 308 · 전문 2,681 · 원동기 8 · 서울 등록 대수: 뉴시스 2026.7.30');
      return;}
    text('예시 카센터 · 단골 300명',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const q0=K('p3',0),q1=K('p3',1);
    regs54(170,280,20,30,300,0,{k:q0>=0?q0:-1});
    if(q0<0)text('?',520,460,{f:'D',s:120,c:C.gold});
    text(q0>=0?'300명':'',455,770,{f:'D',s:40,c:CY});
    // 한 사람의 1년
    if(q1>=0){text('한 사람의 1년',1350,280,{f:'D',s:40,c:'#fff'});visits54(1240,360,4*Math.min(1,P(q1,0,.8)),CY);
      text('엔진오일 2 · 점검 2',1350,430,{f:'D',s:30,c:C.dim});}
    const p3b=L('p3b');if(p3b>=0&&p4<0){const q=K('p3b',0);rowBox(1350,560,880,'자가용 하루 30.8km · 1년',q>=0?'1만 1,000km+':'?',q>=0?CY:C.gold,{vs:46,ls:28});text('엔진오일 두 번은 이 거리를 놓고 잡은 예시',1350,650,{f:'D',s:28,c:C.dim});}
    if(p4>=0){const q=K('p4',0),qq=K('p4',1);rowBox(1350,540,880,'한 번 몫 (부품값 뺀 값)',q>=0?'3만 원':'?',q>=0?CGRN:C.gold,{vs:52,ls:30});
      rowBox(1350,660,880,'고정비 1년 (월세 · 기계 · 사람)',qq>=0?'2,400만':'?',qq>=0?CRED:C.gold,{vs:48,ls:28});}
    if(p5>=0)text('1년 횟수와 남는 돈은?',1350,780,{f:'D',s:46,c:C.gold,alpha:P(p5,0,.3)});
    srcLine('예시 가정 — 단골 300명 · 1년 네 번 · 한 번 몫 3만 원 · 고정비 1년 2,400만 원 (지나가는 손님 몫은 따로)');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='1200 × 30000 =';bigS='36,000,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('×',' × ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?70:84,f:'D',c:done?'#b0302a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('1년 횟수 곱하기 한 번 몫',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4');
    if(c2>=0){const q=K('c2',0);rowBox(1320,300,1000,'300명 × 4번 = 1,200번 × 3만',q>=0?'3,600만':'?',q>=0?CY:C.gold,{vs:54,ls:30});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,420,1000,'− 고정비 2,400만 = 사장님 몫',q>=0?'1,200만':'?',q>=0?CGRN:C.gold,{vs:54,ls:30});
      text('한 달 100만 원 · 단골 몫만 본 숫자',1320,510,{f:'D',s:32,c:C.dim,alpha:P(T,FR('c3',.6),.3)});}
    if(c4>=0){const q=K('c4',0);
      const X=880,Y=620,WW=880;ctx.fillStyle=CRED;rr(X,Y,WW*2/3,90,12);ctx.fill();text('고정비 2,400만',X+WW/3,Y+45,{f:'D',s:34,c:'#fff'});
      ctx.fillStyle=CGRN;rr(X+WW*2/3+6,Y,WW/3-6,90,12);ctx.fill();text('몫 1,200만',X+WW*5/6,Y+45,{f:'D',s:30,c:'#0b3a22'});
      if(q>=0)stampBox('매출의 3분의 1',1320,780,KT('c4',0)+.1,{s:46,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    if(c2<0)text('예시 계산 (python3): 1,200 × 30,000 = 36,000,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 열 명 중 한 명 ── */
  one:{draw(){
    const a=L('n1'),n2=L('n2'),n3=L('n3'),n4=L('n4'),n5=L('n5'),n6=L('n6'),n7=L('n7');
    if(n4<0){
      text('단골 열 명 중 한 명 · 30명이 전기차로',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      regs54(150,280,20,30,300,30,{});
      text('파랑 = 전기차로 바꾼 단골',450,760,{f:'D',s:32,c:CBL,alpha:P(a,.5,.3)});
      group(1360,330,1,0,P(a,.3,.3),()=>{text('엔진차 단골',-260,-40,{f:'D',s:34});visits54(-340,30,4,CY);text('4번',-60,30,{a:'left',f:'D',s:44,c:CY});});
      if(n2>=0){const q=K('n2',0);group(1360,520,1,0,P(n2,0,.3),()=>{text('전기차 단골',-260,-40,{f:'D',s:34,c:CBL});visits54(-340,30,q>=0?1.5:0,CBL);text(q>=0?'1.5번':'?',-60,30,{a:'left',f:'D',s:44,c:q>=0?CBL:C.gold});});
        oil54(1720,520,.7,{x:true,alpha:P(n2,.2,.3)});}
      if(n3>=0)pill('업계 매체 속 정비소 대표: 전기차 손님은 1년에 한 번 · 워셔액 · 에어컨 필터',1360,730,{s:26,bg:'rgba(255,255,255,.92)',alpha:P(n3,0,.3)});
      srcLine(n3>=0?'코리아비즈니스리뷰(업계 매체) — 서울 영등포 정비소 대표: "전기차 고객은 연 1회 방문해 워셔액이나 에어컨 필터 정도만" · 1.5번은 예시':'예시 가정 — 전기차 손님 1년 1.5번 (타이어 · 점검)');
      return;}
    text('열 명 중 한 명이 바꾸면',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const q4=K('n4',0),q5=K('n5',0),YB=760,HM=.36;
    col54(330,YB,180,1200,HM*.4,'rgba(255,255,255,.55)',1,'횟수 전',{vt:'1,200번'});
    col54(570,YB,180,1125,HM*.4,CY,q4>=0?P(q4,0,.5):0,'횟수 후',{vt:'1,125번'});
    col54(950,YB,180,1200,HM,'rgba(255,255,255,.55)',n5>=0?1:0,'몫 전',{vt:'1,200만'});
    col54(1190,YB,180,975,HM,CRED,q5>=0?P(q5,0,.5):0,'몫 후',{vt:'975만'});
    if(n6>=0){const q=K('n6',0),q1=K('n6',1);rowBox(1590,320,520,'횟수',q>=0?'−6.25%':'?',q>=0?CY:C.gold,{vs:48});rowBox(1590,440,520,'남는 돈',q1>=0?'−18.75%':'?',q1>=0?CRED:C.gold,{vs:48});
      if(T>FR('n6',.8))stampBox('딱 세 배',1590,580,FR('n6',.8),{s:64,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    if(n7>=0)pill('고정비는 그대로 · 줄어든 몫은 전부 사장님 몫에서',960,235,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(n7,0,.3)});
    srcLine('예시 계산 (python3): 30 × 1.5 + 270 × 4 = 1,125 · 1,125 × 3만 − 2,400만 = 975만 · 75 ÷ 1,200 = 6.25% · 225 ÷ 1,200 = 18.75%');
  }},
  /* ── 열 명 중 셋 ── */
  three:{draw(){
    const a=L('t1'),t2=L('t2'),t3=L('t3'),t4=L('t4'),t5=L('t5'),t6=L('t6');
    if(t5<0){
      text('바꾼 단골이 늘면 · 남는 돈',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      const q1=K('t1',0),q3=K('t3',0),q31=K('t3',1),YB=740,HM=.36;
      const cols=[[0,'0명',1],[30,'30명',1],[60,'60명',q1>=0?P(q1,0,.5):0],[90,'90명',q3>=0?P(q3,0,.5):0]];
      cols.forEach(([x,l,k],i)=>{const r=shop54calc(x);col54(300+i*300,YB,190,r.p,HM,i===3?CRED:i===0?'rgba(255,255,255,.55)':CY,k,l,{sub:fmt(r.v)+'번'});});
      if(t2>=0){const q=K('t2',0);rowBox(1590,320,520,'횟수',q>=0?'−18.75%':'?',q>=0?CY:C.gold,{vs:48});}
      if(t3>=0)rowBox(1590,440,520,'남는 돈',q31>=0?'−56%':'?',q31>=0?CRED:C.gold,{vs:52});
      if(t4>=0&&L('t4b')<0){regs54(1420,540,20,14,300,90,{});text('명단은 그대로 300명',1553,800,{f:'D',s:32,c:'#fff'});}
      if(L('t4b')>=0)pill('길 위 4.1%의 일곱 배쯤 · 몇 년 뒤 예시',1590,580,{s:28,bg:'rgba(255,197,49,.95)',alpha:P(L('t4b'),0,.3)});
      srcLine('예시 계산 (python3): 90 × 1.5 + 210 × 4 = 975 · 975 × 3만 = 2,925만 − 2,400만 = 525만 · 525 ÷ 1,200 − 1 = −56.25%');
      return;}
    text('몇 명이 바꾸면 0원?',960,160,{f:'D',s:56,c:C.gold,max:1800});
    const q6=K('t6',0);
    rowBox(960,300,1200,'800번 × 3만 원','2,400만 = 고정비',CY,{vs:46});
    const ev=q6>=0?160:Math.round(160*P(t5,1,2.5));
    regs54(330,420,30,30,300,ev,{});
    text('바꾼 단골 '+ev+'명',780,760,{f:'D',s:40,c:CBL});
    if(q6>=0){rowBox(1500,520,620,'단골 몫','0원',CRED,{vs:56,alpha:P(q6,0,.3)});stampBox('단골의 53%',1500,680,KT('t6',0)+.1,{s:70,c:CRED,bg:'rgba(40,10,10,.95)'});}
    srcLine('예시 계산 (python3): 160 × 1.5 + 140 × 4 = 800 · 800 × 3만 = 2,400만 · 160 ÷ 300 = 53.3%');
  }},
  /* ── 얼마나 빨리 오나 ── */
  speed:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6');
    if(s5<0){
      text('오프닝에서 숨긴 답 · 이 날은 언제 오나',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(s2<0){car54(620,520,1.1,{ev:false,alpha:P(a,0,.3)});text('→',960,520,{f:'D',s:90,c:'#fff',alpha:P(a,.3,.3)});car54(1300,520,1.1,{ev:true,alpha:P(a,.5,.3)});text('몇 년 뒤?',960,720,{f:'D',s:80,c:C.gold,alpha:P(a,.8,.3)});}
      if(s2>=0){const q=K('s2',0);rowBox(560,300,860,'단골이 차를 바꾸는 주기 (예시)',q>=0?'10년':'?',q>=0?CY:C.gold,{vs:52,ls:30});
        rowBox(560,420,860,'1년에 새 차를 사는 단골','30명','#fff',{vs:52,alpha:P(T,FR('s2',.7),.3)});}
      if(s3>=0){const q=K('s3',0);rowBox(560,560,860,'그중 전기차 (23%)',q>=0?'6.9명 / 년':'?',q>=0?CBL:C.gold,{vs:50,ls:30});}
      // 해마다 쌓이는 막대 (90명까지)
      const X0=1100,YB=780,bw=42,gap=52;
      const rows=[[6.9,13,CBL,s3,'23%면 약 13년',FR('s3',.6)],[15,6,CGRN,s4,'절반이면 6년',KT('s4',0)]];
      rows.forEach(([per,yrs,col,t0,lab,tt],j)=>{if(t0<0)return;const y=YB-j*230;const k=P(T,tt,1.5);
        for(let i=0;i<13;i++){if(i>=yrs*k)break;const h=Math.min(90,per*(i+1))*1.9;ctx.fillStyle=Math.min(90,per*(i+1))>=90?col:'rgba(255,255,255,.35)';rr(X0+i*gap,y-h,bw,h,6);ctx.fill();}
        ctx.strokeStyle='rgba(255,77,77,.7)';ctx.lineWidth=3;line(X0-10,y-171,X0+13*gap,y-171);text(lab,X0+13*gap-10,y-195,{a:'right',f:'D',s:34,c:col});});
      if(s3>=0)text('빨간 선 = 90명 (열 명 중 셋)',1430,840-10,{f:'D',s:26,c:C.dim});
      srcLine('예시 계산 (python3): 300 ÷ 10 = 30 · 30 × 23% = 6.9 · 90 ÷ 6.9 = 13.0년 · 30 × 50% = 15 · 90 ÷ 15 = 6년 (차 바꾸는 주기는 예시)');
      return;}
    text(s6<0?'길 위 숫자 vs 새 차 숫자':'장부에선 해마다 조금씩',960,160,{f:'D',s:56,c:C.gold,max:1800});
    if(s6<0){
      group(560,450,1,0,1,()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:'rgba(255,255,255,.5)'});text('길 위 4.1%',0,-110,{f:'D',s:56});text('지나간 10년의 평균',0,20,{f:'D',s:40,c:C.dim});});
      group(1360,450,1,0,1,()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:CBL});text('새 차 23%',0,-110,{f:'D',s:56,c:CBL});const q=K('s5',0);text(q>=0?'앞으로 10년의 방향':'?',0,20,{f:'D',s:40,c:q>=0?CY:C.gold});});
      srcLine('국토교통부 자동차 등록 현황 (뉴시스 2026.7.30) — 누적 4.1% · 상반기 신규 23%');
    }else{
      rowBox(960,320,1200,'해마다 바꾸는 단골 6.9명 × 2.5번','17번 남짓',CY,{vs:48,ls:32});
      rowBox(960,450,1200,'1년 횟수',T>FR('s6',.6)?'−1.4% / 년':'?',T>FR('s6',.6)?CY:C.gold,{vs:52});
      rowBox(960,580,1200,'남는 돈',T>FR('s6',.8)?'−4.3% / 년':'?',T>FR('s6',.8)?CRED:C.gold,{vs:52});
      if(T>FR('s6',.85))pill('눈에 띄지 않게 · 해마다',960,720,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('s6',.85),.3)});
      srcLine('예시 계산 (python3): 6.9 × 2.5 = 17.25번 · 17.25 ÷ 1,200 = 1.44% · 17.25 × 3만 = 51.75만 ÷ 1,200만 = 4.3%');
    }
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('h1'),h2=L('h2'),h2b=L('h2b'),h3=L('h3'),h4=L('h4'),h5=L('h5'),h6=L('h6');
    text('가정을 하나씩 바꾸면 · 열 명 중 셋일 때 남는 돈',960,160,{f:'D',s:48,c:C.gold,alpha:P(a,0,.3),max:1800});
    const rows=[['기준 (전기차 1.5번 · 한 번 몫 3만 · 고정비 2,400만)','525만',CRED,1,a],['전기차 타이어로 1년 2.5번','795만',CY,K('h2b',0),h2],['전기차 한 번 몫 2만 원','390만',CRED,K('h3',0),h3],['고정비 1,800만 원 가게','1,125만',CGRN,K('h4',0),h4]];
    rows.forEach(([l,v,col,q,t0],i)=>{if(t0<0)return;const y=290+i*120,on=i===0||q>=0;group(960,y,1,0,P(t0,0,.3),()=>{panel(-820,-50,1640,100,{bg:'rgba(6,13,32,1)',bd:on?col:'rgba(255,255,255,.3)'});
      text(l,-780,4,{a:'left',f:'D',s:34,max:1150});text(on?v:'?',640,4,{f:'D',s:52,c:on?col:C.gold});});});
    if(h2>=0&&h3<0)pill(h2b>=0?'전기차 하루 69.4km (사업용 섞임) · 휘발유 29.5km':'업계 매체: 전기차 타이어가 약 20% 빨리 닳는다는 분석',960,780,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(h2,0,.3)});
    if(h5>=0&&h6<0)stampBox('고정비가 작을수록 지렛대가 짧다',960,780,CT('h5')+.3,{s:42,c:CY,bg:'rgba(40,30,0,.95)'});
    if(h6>=0)pill('방문 횟수 · 몫은 예시 · 가게마다 장부로 직접',960,780,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(h6,0,.3)});
    if(h2>=0&&h2b<0)srcLine('코리아비즈니스리뷰(업계 매체) — 전기차는 동급 내연기관차보다 약 200kg 무거워 타이어가 약 20% 빨리 닳을 수 있다는 분석');else srcLine(h2b>=0&&h3<0?'파이낸셜뉴스 2026.6.29 — 교통안전공단 2025 주행거리: 비사업용 하루 30.8km · 연료별 전기 69.4km · 휘발유 29.5km':'예시 계산 (python3): 90 × 2.5 + 840 = 1,065 → 795만 · 135 × 2 + 2,520 = 2,790 → 390만 · 2,925 − 1,800 = 1,125만');
  }},
  /* ── 메우는 길 (어두운 장) ── */
  fill:{draw(){
    const a=L('f1'),f2=L('f2'),f3=L('f3'),f4=L('f4'),f5=L('f5'),f6=L('f6');
    text(f4<0?'한 사람이 바꿀 때 사라지는 돈':f5<0?'아니면 한 번 몫을 올린다':'새 단골도 전기차로',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(f4<0){
      car54(420,380,1,{ev:false,tag:'4번 × 3만 = 12만',tc:CY});car54(420,640,1,{ev:true,tag:'1.5번 × 3만 = 4만 5,000',tc:CBL,ty:120});
      if(f2>=0){const q=K('f2',0);rowBox(1350,320,860,'한 사람당 1년',q>=0?'−7만 5,000원':'?',q>=0?CRED:C.gold,{vs:50});}
      if(f3>=0){const q=K('f3',0);rowBox(1350,460,860,'새 엔진차 단골 한 명','+12만 원',CGRN,{vs:50});
        rowBox(1350,600,860,'90명을 메우려면',q>=0?'새 단골 56명+':'?',q>=0?CY:C.gold,{vs:50});}
      srcLine('예시 계산 (python3): (4 − 1.5) × 3만 = 7.5만 · 4 × 3만 = 12만 · 90 × 7.5 ÷ 12 = 56.25명');
      return;}
    if(f5<0){
      const q=K('f4',0);
      rowBox(960,330,1300,'975번으로 1,200만을 지키려면 · 한 번 몫','',CY,{});
      text('3만 원',440,520,{f:'D',s:110,c:'#c9ced9'});text('→',780,520,{f:'D',s:90,c:'#fff'});text(q>=0?'3만 6,923원':'?',1300,520,{f:'D',s:110,c:q>=0?CY:C.gold});
      if(q>=0&&L('f4b')<0)stampBox('+23%',960,720,KT('f4',0)+.2,{s:80,c:CY,bg:'rgba(40,30,0,.95)'});
      if(L('f4b')>=0)pill('값을 올리면 · 다른 카센터로 갈 이유도 생긴다',960,720,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(L('f4b'),0,.3)});
      srcLine('예시 계산 (python3): 3,600만 ÷ 975 = 36,923원 · 36,923 ÷ 30,000 − 1 = 23.1%');
      return;}
    shop54(520,520,.75,{shut:.6,ev:true});
    car54(1250,360,.8,{ev:true});car54(1600,360,.8,{ev:true,alpha:P(f5,.5,.3)});car54(1425,560,.8,{ev:false,alpha:.6});
    text('새 차를 사는 손님일수록 전기차',1420,700,{f:'D',s:38,c:CBL,alpha:P(f5,0,.3)});
    if(f6>=0)stampBox('오는 이유를 새로 만들어야',1420,800-10,KE('f6',.6),{s:44,c:C.gold,bg:'rgba(40,30,0,.95)'});
    srcLine('코리아비즈니스리뷰(업계 매체) — 고전압 배터리 정비용 절연 장비 · 전용 리프트 · 진단기 · 교육 필요 · 뉴시스 2026.7.30 신규 23%');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('손님이 오는 이유를 재는 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','단골 수','명단에 있는 사람 수','오늘: 300명'],['k3','1년 방문 횟수','한 사람이 몇 번 오나','오늘: 4번 → 1.5번'],['k4','한 번의 몫','부품값 빼고 남는 돈','오늘: 3만 원'],
      ['k5','고정비 비율','몫에서 고정비 몫 = 지렛대','오늘: 3분의 2'],['k6','새 차 비율','단골이 다음에 살 차','오늘: 넷 중 하나']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('단골 200명 · 1년 다섯 번 · 한 번 몫 2만 · 고정비 1,500만 (예시)',0,-250,{f:'D',s:36,max:1540});
      text('40명이 1년에 두 번만 오면?',0,-160,{f:'D',s:48,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('지금 · 1,000번 × 2만 − 1,500만 = 500만',0,-60,{f:'D',s:40,alpha:P(b,0,.3),max:1540});text('바뀐 뒤 · 880번 × 2만 − 1,500만',0,10,{f:'D',s:40,alpha:P(b,1.5,.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('260만 원',0,140,{f:'D',s:130,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});text('−48%',0,250,{f:'D',s:48,c:'#fff',alpha:P(k,.3,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('동네 카센터 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop54(380,520,.6,{alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['단골 300명 × 4번 (예시)','1,200번 · 1,200만',CY,b,.3],['열 명 중 셋이 전기차로','975번 · −19%',CBL,b2,.3],['남는 돈','525만 · −56%',CRED,b2,2.8],['단골 명단','그대로 300명','#fff',b2,4.5]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1220,280+i*130,1160,l,v,col,{alpha:kk,ls:32,vs:40});});
    }else{
      shop54(960,560,.7,{shut:.1});
      stampBox('잃는 건 손님이 아니라 오는 이유',960,800,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('손님 수만 말고 · 한 사람이 1년에 몇 번 오나',1000,180,{s:32,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('등록 대수 · 정비소 수 = 공공 통계 · 장부 · 방문 횟수 = 예시 · 📌 설명란',1000,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 전기차로 바꾼 뒤 카센터, 1년에 몇 번 가셨나요?',0,4,{s:38,w:900,c:C.ink,max:1060});});
      const g=L('e8');if(g>=0){ctx.fillStyle=`rgba(6,13,32,${P(g,0,.3)})`;ctx.fillRect(0,0,W,H);calcLogo(960,420,1.3*E.back(P(g,.1,.4))+.001);text('비밀의 계산기',960,640,{f:'D',s:110,c:C.gold,alpha:P(g,.3,.3)});}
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
