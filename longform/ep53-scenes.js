/* ════════════════════════════════════════════════════════════════════
   장면 (LF.53 유행 디저트 재고 계산서 — 두바이 쫀득 쿠키 · 꼭대기에 산 재료 2,400개분 1,080만 · 원가 4,500원짜리를 3,900원에 · 525만 vs 816만 · 새로 사는 날엔 7,500원)
   원문: 뉴시스 2026.1.15(원가 2,940 · 7,500 · 39.2% · 피스타치오 7만 5,900 → 11만) · 경향 2026.1.22(수입 단가 +84%) · 비즈워치 2026.1.22(카다이프 5kg 14만+ · 6,000 ~ 1만)
         세계일보 2026.1.14(5,000 ~ 1만 원) · 한국경제 2026.2.7(구매 제한 6 → 8 → 10 · 150개 · 50개 · 피스타치오 −52.2% · 카다이프 −12% · 메뉴 하나) · 뉴시스 2026.2.16(한풀 꺾임)
   예시: 재료 4,500원 × 2,400개분 = 1,080만 · 유통기한 30일 · 한 개 더 500원 · 하루 25/45/60/80/110개 (7,500/5,500/4,500/3,900/2,900원)
   중심 그림: 반 가른 쿠키(초록 속) · 상표 없는 카페 · 재료 상자 24개(상자 1개 = 100개분) · 값별 30일 몫 언덕.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['2','4','0','0','×','4','5','0','0','='];   // 2400 × 4500 = 10,800,000 (0 두 개 + 0 두 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPUR='#c08bff';
const PIST='#8fd14f', COCO='#7a4a2e';
const PRICES=[7500,5500,4500,3900,2900], DEM={7500:25,5500:45,4500:60,3900:80,2900:110};
function ev53(p,stock,days,extra,cost){const n=stock?Math.min(DEM[p]*days,stock):DEM[p]*days;return {n,m:n*(p-extra-(cost||0))};}
const man=v=>(Math.round(v/10000*10)/10).toLocaleString('ko-KR')+'만';

/* 반 가른 쿠키: 겉 코코아 · 속 피스타치오 초록 + 카다이프 결 */
function cookie53(x,y,r,o={}){group(x,y,1,o.rot||0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(0,r*.92,r*.95,r*.16,0,0,7);ctx.fill();
  const g=ctx.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);g.addColorStop(0,'#b98a68');g.addColorStop(1,COCO);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
  if(o.cut!==false){ctx.fillStyle='#f4ead8';ctx.beginPath();ctx.ellipse(r*.12,r*.05,r*.72,r*.62,0,0,7);ctx.fill();
    ctx.fillStyle=PIST;ctx.beginPath();ctx.ellipse(r*.12,r*.05,r*.56,r*.46,0,0,7);ctx.fill();
    ctx.strokeStyle='#d9b25c';ctx.lineWidth=Math.max(2,r*.05);for(let i=0;i<6;i++){const a=i*1.05;ctx.beginPath();ctx.moveTo(r*.12+Math.cos(a)*r*.12,r*.05+Math.sin(a)*r*.1);ctx.quadraticCurveTo(r*.12+Math.cos(a+.6)*r*.35,r*.05+Math.sin(a+.6)*r*.3,r*.12+Math.cos(a+.2)*r*.48,r*.05+Math.sin(a+.2)*r*.38);ctx.stroke();}}
  ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.arc(-r*.4,-r*.45,r*.18,0,7);ctx.fill();
  if(o.tag)text(o.tag,0,r+(o.ty??44),{f:'D',s:o.ts||34,c:o.tc||'#fff',max:o.tm||420});
});}
/* 상표 없는 카페 가게 앞 */
function cafe53(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#2a3142';ctx.fillRect(-320,-260,640,420);
  ctx.fillStyle='#e9e1d3';ctx.fillRect(-340,-300,680,60);text(o.name||'동네 카페',0,-270,{f:'D',s:40,c:'#2b2f3a'});
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#e9e1d3':'#2f9e6e';ctx.beginPath();ctx.moveTo(-340+i*85,-240);ctx.lineTo(-340+(i+1)*85,-240);ctx.lineTo(-340+(i+1)*85,-200);ctx.quadraticCurveTo(-340+(i+.5)*85,-170,-340+i*85,-200);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#bfe3f2';ctx.globalAlpha*=.85;rr(-290,-160,330,250,10);ctx.fill();ctx.globalAlpha/=.85;
  ctx.fillStyle='#5b4636';rr(80,-160,150,320,8);ctx.fill();ctx.fillStyle='#e9c46a';ctx.beginPath();ctx.arc(205,0,8,0,7);ctx.fill();
  cookie53(-200,40,34,{});cookie53(-110,40,34,{});cookie53(-20,40,34,{cut:false});
  if(o.price){ctx.fillStyle='#1d2433';rr(-270,-140,290,80,10);ctx.fill();text(o.price,-125,-100,{f:'D',s:46,c:o.pc||CY,max:270});}
  ctx.fillStyle='#3b4252';ctx.fillRect(-380,160,760,10);
});}
/* 재료 상자 (상자 1개 = 100개분) · st: 0 남음 1 팔림 2 버림 */
function crate53(x,y,w,st,k=1){if(k<=0)return;ctx.save();ctx.globalAlpha*=k;
  ctx.fillStyle=st===1?'rgba(53,224,138,.9)':st===2?'rgba(120,40,40,.9)':'#c8935a';rr(x,y,w,w*.78,8);ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;line(x+4,y+w*.26,x+w-4,y+w*.26);
  ctx.fillStyle=st===2?'#ff9a9a':st===1?'#0b3a22':PIST;ctx.beginPath();ctx.arc(x+w/2,y+w*.52,w*.15,0,7);ctx.fill();
  if(st===2){ctx.strokeStyle=CRED;ctx.lineWidth=6;line(x+6,y+6,x+w-6,y+w*.78-6);line(x+w-6,y+6,x+6,y+w*.78-6);}
  ctx.restore();}
/* 상자 판: n개, sold개 팔림 · thrown개 버림(뒤쪽부터) */
function crates53(x,y,cols,w,gap,n,sold,thrown,o={}){for(let i=0;i<n;i++){const c=i%cols,r=Math.floor(i/cols);const st=i<sold?1:(i>=n-thrown?2:0);crate53(x+c*(w+gap),y+r*(w*.78+gap),w,st,P(o.k??99,i*.03,.2));}}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function hb53(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
/* 값별 30일 몫 세로 막대 · vals[i] 원 · show(i) 0~1 · best 강조 */
function hill53(X0,YB,gap,bw,HM,vals,show,o={}){
  vals.forEach((v,i)=>{const x=X0+i*gap,k=show(i);text(won(PRICES[i])+'원',x,YB+40,{f:'D',s:36,c:'#fff'});if(o.sub)text(o.sub(i),x,YB+80,{f:'D',s:26,c:C.dim,max:gap-10});
    if(k<=0){text('?',x,YB-90,{f:'D',s:70,c:C.gold});return;}
    const h=Math.max(6,Math.abs(v)/10000*HM*E.out(k)),col=o.col?o.col(i):(i===o.best?CGRN:'rgba(255,255,255,.55)');
    ctx.fillStyle=col;if(v>=0)rr(x-bw/2,YB-h,bw,h,10);else rr(x-bw/2,YB,bw,h,10);ctx.fill();
    text(man(v),x,v>=0?YB-h-32:YB+h+32,{f:'D',s:40,c:col===CGRN||i===o.best?CGRN:'#fff',alpha:P(k,.5,.3)});});}
function news53(x,y,s,t1,t2,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle='#f4f1ea';rr(-230,-150,460,300,10);ctx.fill();ctx.fillStyle='#2b2f3a';ctx.fillRect(-200,-120,400,38);text(t1,0,-100,{f:'D',s:26,c:'#fff',max:380});
  for(let i=0;i<5;i++){ctx.fillStyle='rgba(43,47,58,.35)';ctx.fillRect(-200,-50+i*32,i===4?240:400,12);}text(t2,0,122,{f:'D',s:24,c:'#2b2f3a',max:420});});}
/* 줄 선 사람들 (머리 + 몸) */
function queue53(x,y,n,gap,s,o={}){for(let i=0;i<n;i++){const k=P(o.k??99,i*.04,.2);if(k<=0)continue;group(x+i*gap,y,s,0,k*(o.alpha??1),()=>{ctx.fillStyle=['#6FA8FF','#ff8a3d','#c08bff','#35E08A','#FFC531'][i%5];rr(-26,-10,52,80,20);ctx.fill();ctx.fillStyle='#f2c9a0';ctx.beginPath();ctx.arc(0,-34,22,0,7);ctx.fill();});}}
function trash53(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#4b5563';rr(-90,-110,180,220,14);ctx.fill();ctx.fillStyle='#6b7280';rr(-110,-140,220,40,10);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=6;for(let i=-1;i<=1;i++)line(i*45,-80,i*45,90);});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),q1=K('o1',1),o2=L('o2'),q2=K('o2',0);
      text('두바이 쫀득 쿠키 · 한 개',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      cookie53(560,500,190,{alpha:P(a,0,.3)});
      rowBox(1350,380,820,'판매가',q0>=0?'7,500원':'?',q0>=0?CY:C.gold,{vs:56,alpha:P(a,.2,.3)});
      rowBox(1350,510,820,'재료 원가 (분석)',q1>=0?'2,940원':'?',q1>=0?CGRN:C.gold,{vs:56,alpha:P(a,.4,.3)});
      if(o2>=0){ctx.save();ctx.globalAlpha*=P(o2,0,.3);ctx.fillStyle='rgba(6,13,32,.92)';ctx.fillRect(900,600,960,240);ctx.restore();
        queue53(1000,740,10,82,1,{k:o2,alpha:q2>=0?1-P(q2,0,.6):1});
        if(q2>=0)stampBox('2월 · 줄이 사라졌다',1380,720,KT('o2',0)+.2,{s:52,c:CRED,bg:'rgba(40,10,10,.95)'});}
      srcLine('뉴시스 2026.1.15 — 한 유튜버 분석 재료 원가 약 2,940원 · 판매가 7,500원 · 원가율 39.2% · 한국경제 2026.2.7 현장 보도');
    }else if(T<CT('o6')){
      const o3=L('o3'),o4=L('o4'),q4=K('o4',0),o5=L('o5'),q5=K('o5',0);
      if(o5<0){
        text('예시 카페 · 유행 꼭대기에 한 달 치 재료',960,160,{f:'D',s:50,c:C.gold,max:1800});
        cafe53(560,520,.85,{price:T>FR('o3',.6)?'3,900원':'4,500원',pc:T>FR('o3',.6)?CGRN:CY,alpha:P(o3,0,.3)});
        text(T>FR('o3',.6)?'원가 4,500원짜리를 3,900원에?':'',560,780,{f:'D',s:40,c:CY,max:800});
        if(o4>=0){text(q4>=0?'+291만 원':'?',1380,450,{f:'D',s:150,c:q4>=0?CGRN:C.gold,glow:q4>=0?'rgba(53,224,138,.4)':null});
          if(q4>=0)stampBox('600원 밑지고 팔아야 더 남는다',1380,660,KT('o4',0)+.3,{s:42,c:CGRN,bg:'rgba(0,40,20,.95)'});}
        srcLine('예시 계산 (python3) · 재료값 · 손님 수는 예시 가정');
      }else{
        text('재료를 새로 사는 날엔?',960,160,{f:'D',s:60,c:C.gold,alpha:P(o5,0,.3)});
        group(560,480,1,0,P(o5,0,.3),()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:CGRN});text('이미 산 재료',0,-130,{f:'D',s:44,c:CGRN});text('3,900원',0,10,{f:'D',s:110,c:CGRN});});
        group(1360,480,1,0,P(T,q5>=0?KT('o5',0):1e9,.3),()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:CRED});text('새로 사는 재료',0,-130,{f:'D',s:44,c:CRED});text('7,500원',0,10,{f:'D',s:110,c:CRED});});
        if(q5<0)text('?',1360,480,{f:'D',s:120,c:C.gold});
        if(T>FR('o5',.5))pill('힌트 · 이미 낸 돈',960,760,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.5),.3)});
        if(T>FR('o5',.75))pill('답은 6장에서',960,840-20,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o5',.75),.3)});
      }
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('남은 재고 값을 정하는 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['줄이 사라진 2월','쿠키 한 개 쪼개기','이미 낸 돈','새로 사는 날'].forEach((s,i)=>pill(s,330+i*420,320,{s:34,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.5,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['값 · 재료 시세 = 보도 (2026.1 ~ 2)','카페 장부 · 손님 수 = 예시 가정','세금 따로 계산 안 함'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,380+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('유행 디저트 재고 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('재료 1,080만 원 · 원가 4,500원 · 3,900원의 셈',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    cafe53(760,640,.7,{price:'7,500원',alpha:P(a,.2,.3)});drawMascot(1450,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 줄이 사라진 2월 ── */
  boom:{draw(){
    const a=L('b1'),b2=L('b2'),b3=L('b3'),b3b=L('b3b'),b4=L('b4'),b5=L('b5'),b6=L('b6');
    if(b4<0){
      text('2026년 1월 · 문을 열자마자 품절',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      cafe53(420,470,.6,{price:'품절',pc:CRED,alpha:P(a,.1,.3)});queue53(140,760,8,74,.9,{k:a});
      if(b2>=0){const q=K('b2',0);rowBox(1330,310,960,'피스타치오 수입 단가 (1년 새)',q>=0?'+84%':'?',q>=0?CRED:C.gold,{vs:56});
        text('t당 약 1,500만 → 약 2,800만 원',1330,390,{f:'D',s:30,c:C.dim,alpha:P(b2,.6,.3)});}
      if(b3>=0){const q=K('b3',0);rowBox(1330,490,960,'볶은 카다이프 5킬로 도매',q>=0?'14만 원+':'?',q>=0?CRED:C.gold,{vs:56});
        text('유행 전 6만 ~ 7만 원대 · 두 배',1330,570,{f:'D',s:30,c:C.dim,alpha:P(b3,.6,.3)});}
      if(b3b>=0){const q=K('b3b',0);rowBox(1330,670,960,'개당 판매가',q>=0?'5,000 ~ 1만 원+':'?',q>=0?CY:C.gold,{vs:48});}
      srcLine(b3b>=0?'세계일보 2026.1.14 — 개당 5,000원에서 많게는 1만 원 넘어 · 비즈워치 2026.1.22 — 시중가 6,000원 ~ 1만 원':b3>=0?'비즈워치 2026.1.22 — 온라인 도매 볶은 카다이프(5kg) 14만 원 이상 · 유행 이전 6만 ~ 7만 원대':'경향신문 2026.1.22 — 관세청 자료(정일영 의원): 피스타치오 수입 단가 1월 t당 약 2,800만 원 · 1년 전 1,500만 원 · 약 84% 급등');
      return;}
    if(b6<0){
      text('2월 6일 · 서울 유명 가게들',960,160,{f:'D',s:52,c:C.gold,max:1800});
      cafe53(480,480,.75,{price:'바로 구매',pc:CGRN});
      const q4=K('b4',0);
      group(1330,320,1,0,1,()=>{panel(-460,-100,920,200,{bg:'rgba(6,13,32,1)',bd:CY});text('한 사람당 구매 제한',0,-55,{f:'D',s:34});
        ['6개','8개',q4>=0?'10개':'?'].forEach((s,i)=>{text(s,-260+i*260,30,{f:'D',s:64,c:i===2?(q4>=0?CGRN:C.gold):'#fff',alpha:i===1?P(b4,1.2,.3):1});if(i<2)text('→',-130+i*260,30,{f:'D',s:50,c:C.dim});});});
      if(b5>=0){const q=K('b5',0);rowBox(1330,530,920,'문 연 지 두 시간 뒤',q>=0?'150개+ 남음':'?',q>=0?CY:C.gold,{vs:48});
        rowBox(1330,650,920,'한 카페 사장님','재고 50개+',CY,{vs:48,alpha:P(b5,2.4,.3)});}
      srcLine('한국경제 2026.2.7 — 6일 현장: 대기 줄 줄거나 사라져 · 구매 제한 6 → 8 → 10개 · 오픈 2시간 뒤 150개 이상 · 한 카페 사장 "재고가 50개 이상"');
      return;}
    text('재료값도 내려왔다',960,160,{f:'D',s:56,c:C.gold,max:1800});
    const q=K('b6',0),X0=520,YB=780,HM=.0052;
    [['한 달 전','8만 5,900원',85900,CRED,1],['2월 6일',q>=0?'4만 990원':'?',40990,CGRN,q>=0]].forEach(([n,v,val,col,show],i)=>{const x=X0+i*420;text(n,x,YB+40,{f:'D',s:36});
      if(!show){text('?',x,YB-150,{f:'D',s:90,c:C.gold});return;}const h=val*HM;hb53(x-120,YB-h,240,h,col,1);text(v,x,YB-h-36,{f:'D',s:44,c:col});});
    text('온라인 쇼핑몰 피스타치오 판매 1위 제품 900g',730,240,{f:'D',s:32,c:C.dim});
    if(q>=0){stampBox('−52.2%',1450,420,KT('b6',0)+.2,{s:110,c:CGRN,bg:'rgba(0,40,20,.95)'});text('볶은 카다이프 500g도 −12% 넘게',1450,620,{f:'D',s:40,c:CY,alpha:P(q,.8,.3)});}
    srcLine('한국경제 2026.2.7 — 가격 추적 앱(폴센트): 온라인 쇼핑몰 피스타치오 판매 1위 900g 8만 5,900 → 4만 990원(−52.2%) · 볶은 카다이프면 500g −12% 이상');
  }},
  /* ── 쿠키 한 개 쪼개기 ── */
  split:{draw(){
    const a=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5'),p6=L('p6');
    if(p5<0){
      text('예시 카페 · 쿠키 한 개 7,500원',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      cookie53(380,500,170,{alpha:P(a,0,.3),tag:'7,500원',ts:54,tc:CY});
      // 가로 막대: 7,500 = 재료 + 500 + 남는 돈
      const X=700,Y=360,WW=1120,sc=WW/7500;
      ctx.fillStyle='rgba(255,255,255,.1)';rr(X,Y,WW,110,14);ctx.fill();
      if(p2>=0){text('보도 속 분석 · 재료 2,940원 (피스타치오 1kg 7만 5,900원 때)',X,Y-40,{a:'left',f:'D',s:30,c:CBL,alpha:P(p2,0,.3),max:1140});
        ctx.save();ctx.globalAlpha*=P(p2,0,.4)*(p3>=0?.35:1);ctx.fillStyle=CBL;rr(X,Y,2940*sc,110,14);ctx.fill();ctx.restore();
        if(T>FR('p2',.6))pill('그 뒤 피스타치오 11만 원까지',X+560,Y+180,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('p2',.6),.3)});}
      if(p3>=0){const q=K('p3',0);const Y2=Y+250;ctx.fillStyle='rgba(255,255,255,.1)';rr(X,Y2,WW,110,14);ctx.fill();
        if(q>=0){hb53(X,Y2,4500*sc,110,CORG,P(q,0,.5));text('재료 4,500원 (꼭대기 값)',X+20,Y2+55,{a:'left',f:'D',s:36,c:'#1d2433',alpha:P(q,.3,.3)});}
        else text('?',X+300,Y2+55,{f:'D',s:60,c:C.gold});
        if(p4>=0){const q0=K('p4',0),q1=K('p4',1);
          if(q0>=0){ctx.fillStyle=CRED;ctx.fillRect(X+4500*sc,Y2,500*sc,110);text('500',X+4750*sc,Y2+55,{f:'D',s:30,c:'#fff'});text('포장 · 전기 · 카드',X+4750*sc,Y2+150,{f:'D',s:28,c:CRED});}
          if(q1>=0){ctx.save();ctx.globalAlpha*=P(q1,0,.3);ctx.fillStyle=CGRN;rr(X+5000*sc,Y2,2500*sc,110,14);ctx.fill();ctx.restore();text('남는 2,500원',X+6250*sc,Y2+55,{f:'D',s:38,c:'#0b3a22',alpha:P(q1,0,.3)});}}}
      srcLine(p3>=0?'예시 가정 — 재료 4,500원 · 한 개 더 만들 때 드는 돈 500원 · 7,500 − 4,500 − 500 = 2,500원':'뉴시스 2026.1.15 — 한 유튜버 분석: 재료 원가 약 2,940원 · 촬영 때 피스타치오 1kg 약 7만 6,000원, 최근 11만 원까지(댓글)');
      return;}
    text('1월 말 · 한 달 팔 재료를 한 번에',960,160,{f:'D',s:52,c:C.gold,max:1800});
    const q=K('p5',0);
    crates53(260,270,12,104,16,24,0,0,{k:q>=0?K('p5',0):-1});
    if(q<0)text('?',960,420,{f:'D',s:120,c:C.gold});
    text(q>=0?'상자 하나 = 100개분 · 24상자 = 2,400개분':'',960,560,{f:'D',s:38,c:CY});
    if(T>FR('p5',.6))pill('피스타치오 스프레드 · 카다이프 — 한 달 안에 써야 (예시)',960,650,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('p5',.6),.3)});
    if(p6>=0)text('재료값은 모두 얼마?',960,780,{f:'D',s:56,c:C.gold,alpha:P(p6,0,.3)});
    srcLine('예시 가정 — 한 달 30일 · 2,400개분 · 유통기한 30일');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='2400 × 4500 =';bigS='10,800,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('×',' × ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?70:84,f:'D',c:done?'#b0302a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('재료 개수 곱하기 한 개 재료값',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3');
    if(c2>=0){const q0=K('c2',0);
      rowBox(1320,320,1000,'2,400개 × 4,500원',q0>=0?'1,080만 원':'?',q0>=0?CRED:C.gold,{vs:56});
      if(T>FR('c2',.55))stampBox('사는 날 이미 나간 돈',1320,460,FR('c2',.55),{s:48,c:CRED,bg:'rgba(40,10,10,.95)'});}
    if(c3>=0){queue53(920,640,3,90,1,{k:c3});text('2월 · 손님이 줄었다',1200,620,{a:'left',f:'D',s:40,c:'#fff',alpha:P(c3,0,.3)});
      if(T>FR('c3',.5))text('얼마에 팔아야 할까?',1320,800,{f:'D',s:58,c:C.gold,alpha:P(T,FR('c3',.5),.3)});}
    if(c3<0)text('예시 계산 (python3): 2,400 × 4,500 = 10,800,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 원가 밑으로는 못 판다 ── */
  floor:{draw(){
    const a=L('f1'),f2=L('f2'),f2b=L('f2b'),f3=L('f3'),f4=L('f4'),f5=L('f5'),f6=L('f6');
    if(f3<0){
      text('줄이 사라진 뒤 · 값별 하루 손님 (예시)',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
      const q0=K('f2',0),q1=K('f2',1);
      PRICES.slice(0,4).forEach((p,i)=>{const y=300+i*130,show=f2>=0&&(i===0?q0>=0:i===3?q1>=0:T>FR('f2',.25+i*.15));
        group(0,0,1,0,P(a,.2+i*.2,.3),()=>{text(won(p)+'원',380,y,{f:'D',s:52,c:'#fff'});
          if(!show){text('?',700,y,{f:'D',s:52,c:C.gold});return;}
          const n=DEM[p];for(let j=0;j<Math.round(n/5);j++)cookie53(620+j*56,y,22,{cut:false,alpha:P(T,(i===0?KT('f2',0):i===3?KT('f2',1):FR('f2',.25+i*.15))+j*.03,.2)});
          text('하루 '+n+'개',620+Math.round(n/5)*56+20,y,{a:'left',f:'D',s:44,c:i===3?CGRN:CY});});});
      if(f2b>=0)pill('내릴수록 늘지만 · 느는 폭은 줄어든다',960,820-10,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(f2b,0,.3)});
      srcLine('예시 가정 — 손님 수는 실제 조사 숫자가 아니다 · 쿠키 그림 1개 = 하루 5개');
      return;}
    text(f5<0?'원가 4,500원 밑으로는 절대 못 판다':'값을 지킨 한 달',960,160,{f:'D',s:52,c:C.gold,max:1800});
    if(f4<0){cafe53(560,500,.8,{price:'7,500원'});drawMascot(1350,520,.8,'think');
      stampBox('원가 밑으로는 NO',1350,240+40,K('f3',0)>=0?KT('f3',0)+.1:-1,{s:50,c:CRED,bg:'rgba(40,10,10,.95)'});
      srcLine('예시 가정 — 사장님 생각');return;}
    const q4=K('f4',0),q5=K('f5',0);
    crates53(140,250,8,92,14,24,q4>=0?Math.round(8*E.out(P(q4,0,.8))):0,q5>=0?16:0,{});
    rowBox(1400,320,760,'7,500원 · 하루 25개 × 30일','750개',CY,{vs:44,ls:30,alpha:P(f4,0,.3)});
    rowBox(1400,440,760,'한 개 7,000원씩',q4>=0?'525만 원':'?',q4>=0?CGRN:C.gold,{vs:52,alpha:P(f4,.3,.3)});
    if(f5>=0){rowBox(1400,560,760,'남아서 버리는 재료',q5>=0?'1,650개분':'?',q5>=0?CRED:C.gold,{vs:52});
      text('재료값 742만 5,000원어치',1400,650,{f:'D',s:36,c:CRED,alpha:P(f5,1.2,.3)});
      trash53(560,770,.5,{alpha:P(f5,.5,.3)});}
    if(f6>=0)stampBox('산 재료의 3분의 2를 버린다',560,610,CT('f6')+.2,{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});
    srcLine('예시 계산 (python3): 25 × 30 = 750 · 750 × (7,500 − 500) = 5,250,000 · 2,400 − 750 = 1,650 · 1,650 × 4,500 = 7,425,000');
  }},
  /* ── 이미 낸 돈 ── */
  sunk:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s3b=L('s3b'),s4=L('s4'),s5=L('s5'),s6=L('s6'),s7=L('s7'),s8=L('s8');
    if(s4<0){
      text('오프닝에서 준 힌트 · 이미 낸 돈',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      group(960,340,1,0,P(a,0,.3),()=>{panel(-420,-110,840,220,{bg:'rgba(6,13,32,1)',bd:CRED});text('재료값 1,080만 원',0,-40,{f:'D',s:60,c:CRED});text('지켜도 · 내려도 돌아오지 않는다',0,50,{f:'D',s:36,c:'#fff'});
        const q=K('s2',0);if(q>=0){const k=E.out(P(q,0,.4));ctx.save();ctx.strokeStyle=C.gold;ctx.lineWidth=12;line(-300,-40,-300+600*k,-40);ctx.restore();}});
      if(s2>=0&&K('s2',0)>=0)stampBox('고르는 계산에서 지운다',960,540,KT('s2',0)+.2,{s:48,c:C.gold,bg:'rgba(40,30,0,.95)'});
      if(s3>=0){const q=K('s3',0);rowBox(960,690,1000,'한 개 더 팔 때 새로 드는 돈',q>=0?'500원뿐':'?',q>=0?CGRN:C.gold,{vs:52});}
      if(s3b>=0){const q=K('s3b',0);text(q>=0?'받아들일 수 있는 가장 낮은 값 = 500원':'',960,800,{f:'D',s:44,c:CY,alpha:P(q,0,.3)});}
      srcLine('매몰 비용 — 이미 냈고 어느 선택에서도 돌려받지 못하는 돈은 선택을 가르지 않는다 · 예시 가정');
      return;}
    if(s8<0){
      text('다시 재 보기 · 값별 30일 몫 (값 − 500원)',960,160,{f:'D',s:50,c:C.gold,max:1800});
      const vals=PRICES.slice(0,4).map(p=>ev53(p,2400,30,500).m);
      const q4=K('s4',0),q6=K('s6',0);
      hill53(330,760,420,220,.45,vals,i=>i===0?1:i===1?(q4>=0?P(q4,0,.5):0):i===2?(T>FR('s4',.6)?P(T,FR('s4',.6),.5):0):(q6>=0?P(q6,0,.5):0),{best:q6>=0?3:-1,sub:i=>ev53(PRICES[i],2400,30,500).n.toLocaleString('ko-KR')+'개 팔림'});
      if(s5>=0&&q6<0)pill('600원 밑지는 3,900원은?',1590,250,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(s5,0,.3)});
      if(q6>=0)pill('2,400개 다 팔림 · 버리는 재료 0',1590,250,{s:30,bg:'rgba(53,224,138,.95)',alpha:P(q6,.4,.3)});
      if(s7>=0&&K('s7',0)>=0)stampBox('+291만 원',960,300,KT('s7',0)+.1,{s:70,c:CGRN,bg:'rgba(0,40,20,.95)'});
      srcLine('예시 계산 (python3): 1,350 × 5,000 = 675만 · 1,800 × 4,000 = 720만 · 2,400 × 3,400 = 816만 · 816 − 525 = 291만');
      return;}
    text('장부로 보면 · 재료값 1,080만 원을 빼면',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const q0=K('s8',0),q1=K('s8',1),YB=330,HM=.042;
    [['7,500원 지키기',525,-555,q0,CRED],['3,900원 내리기',816,-264,q1,CY]].forEach(([n,g,v,q,col],i)=>{const x=620+i*680;text(n,x,YB-80,{f:'D',s:44});
      const hg=g*HM*10;ctx.fillStyle='rgba(53,224,138,.35)';rr(x-130,YB,260,10,4);ctx.fill();
      if(q<0){text('?',x,YB+150,{f:'D',s:90,c:C.gold});return;}const h=-v*HM*10*E.out(P(q,0,.5));ctx.fillStyle=col;rr(x-130,YB,260,h,10);ctx.fill();text((v).toLocaleString('ko-KR')+'만',x,YB+h+44,{f:'D',s:56,c:col});});
    ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=4;line(300,YB,1620,YB);text('0원',260,YB,{a:'right',f:'D',s:30,c:C.dim});
    if(T>FR('s8',.8))stampBox('둘 다 적자 · 내린 쪽이 덜 잃는다',960,780,FR('s8',.8),{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('예시 계산 (python3): 525 − 1,080 = −555만 · 816 − 1,080 = −264만 · 월세 · 인건비 같은 고정비는 두 쪽 같아서 뺐다');
  }},
  /* ── 더 깎으면 ── */
  more:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4');
    text('2,900원이면 하루 110개 (예시)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(m3<0){
      // 30일 띠: 22일째 재료 끝
      const X=170,cw=52,day=m2>=0?Math.min(30,30*P(m2,.2,3.4)):0;
      for(let i=0;i<30;i++){const on=i<day,empty=i>=22;ctx.fillStyle=!on?'rgba(255,255,255,.1)':empty?'rgba(255,77,77,.55)':CGRN;rr(X+i*cw,330,cw-8,80,8);ctx.fill();if(i%5===4)text((i+1)+'일',X+i*cw+(cw-8)/2,450,{f:'D',s:24,c:C.dim});}
      if(day>22){dashedV(X+22*cw-4,300,480,CRED,5);text('22일째 재료 끝',X+22*cw,270,{f:'D',s:36,c:CRED});}
      crates53(560,540,12,64,10,24,m2>=0?Math.min(24,Math.round(24*Math.min(1,day/21.8))):0,0,{});
      if(day>22)queue53(1440,690,4,80,.9,{k:T-FR('m2',.8)});if(day>22)text('팔 게 없다',1560,610,{f:'D',s:40,c:CRED});
      srcLine('예시 계산 (python3): 2,400 ÷ 110 = 21.8일 → 22일째에 재료가 떨어진다');
      return;}
    const vals=PRICES.map(p=>ev53(p,2400,30,500).m),q3=K('m3',0);
    hill53(250,760,355,200,.45,vals,i=>i<4?1:(q3>=0?P(q3,0,.5):0),{best:3,col:i=>i===3?CGRN:i===4?CRED:'rgba(255,255,255,.4)',sub:i=>DEM[PRICES[i]]+'개/일'});
    if(m4>=0)stampBox('정답 = 재료가 딱 다 팔리는 값',960,300,KE('m4',.6),{s:48,c:C.gold,bg:'rgba(40,30,0,.95)'});
    srcLine('예시 계산 (python3): 2,400 × (2,900 − 500) = 576만 · 816 − 576 = 240만');
  }},
  /* ── 새로 사는 날 ── */
  rebuy:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6'),r7=L('r7'),r7b=L('r7b');
    if(r4<0){
      text('3월 · 재료가 다 떨어졌다 · 다시 살까?',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      crates53(220,260,8,80,12,24,24,0,{});
      text('빈 창고',570,560,{f:'D',s:40,c:C.dim,alpha:P(a,.3,.3)});
      if(r2>=0){const q=K('r2',0);group(1440,360,1,0,P(r2,0,.3),()=>{panel(-380,-130,760,260,{bg:'rgba(6,13,32,1)',bd:CGRN});text('새로 사는 재료 한 개 (예시)',0,-70,{f:'D',s:34});text(q>=0?'3,000원':'?',0,30,{f:'D',s:100,c:q>=0?CGRN:C.gold});});
        text('피스타치오 −52.2% · 카다이프 −12% 뒤',1440,530,{f:'D',s:30,c:C.dim,alpha:P(r2,.6,.3)});}
      if(r3>=0){const q=K('r3',0);rowBox(960,700,1300,'이번엔 지울 수 없다',q>=0?'만들 때마다 새로 나간다':'?',q>=0?CRED:C.gold,{vs:42,ls:36});}
      srcLine('예시 가정 — 새 재료 3,000원 · 원가가 다시 계산에 들어온다 · 한국경제 2026.2.7 재료값 하락');
      return;}
    text('새로 사는 날 · 값별 30일 몫 (값 − 500 − 3,000원)',960,160,{f:'D',s:48,c:C.gold,max:1800});
    const newv=PRICES.slice(0,4).map(p=>ev53(p,0,30,500,3000).m),oldv=PRICES.slice(0,4).map(p=>ev53(p,2400,30,500).m);
    const q4=K('r4',0),q5=K('r5',0);
    hill53(330,760,420,220,1.0,newv,i=>i===3?(q4>=0?P(q4,0,.5):0):i<3?(q5>=0?P(q5,0,.5):(i===1&&T>FR('r5',.2)?1:0)):0,{best:q5>=0?0:-1,col:i=>i===0&&q5>=0?CGRN:'rgba(255,255,255,.55)'});
    if(r6>=0){const q=K('r6',0);group(1500,290,1,0,P(r6,0,.3),()=>{panel(-330,-80,660,160,{bg:'rgba(6,13,32,1)',bd:C.gold});text('이미 산 재료',-160,-30,{f:'D',s:30,c:CGRN});text('3,900원',-160,30,{f:'D',s:50,c:CGRN});text('→',0,10,{f:'D',s:50,c:'#fff'});text('새로 사는 재료',160,-30,{f:'D',s:30,c:CRED});text(q>=0?'7,500원':'?',160,30,{f:'D',s:50,c:q>=0?CRED:C.gold});});}
    if(r7>=0&&r7b<0)stampBox('이미 냈느냐 · 앞으로 내느냐',760,330,CT('r7')+.3,{s:48,c:C.gold,bg:'rgba(40,30,0,.95)'});
    if(r7b>=0)pill('3월 원가 = 오늘 값 3,000원 (꼭대기 4,500원 아님)',760,330,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(r7b,0,.3)});
    srcLine('예시 계산 (python3): 2,400 × 400 = 96만 · 1,350 × 2,000 = 270만 · 750 × 4,000 = 300만 · 같은 손님 수 가정');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h4b=L('h4b'),h5=L('h5'),h6=L('h6');
    text('가정을 하나씩 바꾸면 · 가장 많이 남는 값',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const rows=[['지금 (30일 · 2,400개분 · 500원)','3,900원','816만',CGRN,0,a],['유통기한 두 달','5,500원','1,200만',CY,K('h2',0),h2],['재료를 반만 (1,200개분)','5,500원','600만',CY,K('h3',0),h3],['한 개 더 1,500원 (알바비 포함)','3,900원','576만',CGRN,K('h4',0),h4]];
    rows.forEach(([l,p,v,col,q,t0],i)=>{if(t0<0)return;const y=290+i*120,on=i===0||q>=0;group(960,y,1,0,P(t0,0,.3),()=>{panel(-820,-50,1640,100,{bg:'rgba(6,13,32,1)',bd:on?col:'rgba(255,255,255,.3)'});
      text(l,-780,4,{a:'left',f:'D',s:34,max:900});text(on?p:'?',420,4,{f:'D',s:48,c:on?col:C.gold});text(on?v:'',700,4,{f:'D',s:40,c:'#fff'});});});
    if(h4b>=0&&h5<0)pill('버릴 재료를 다른 메뉴에 쓸 수 있다면 · 그 값도 한 개 더의 값에',960,780,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(h4b,0,.3)});
    if(h5>=0&&h6<0)stampBox('남은 날 짧을수록 · 재고 많을수록 값은 아래로',960,780,CT('h5')+.3,{s:42,c:CY,bg:'rgba(40,30,0,.95)'});
    if(h6>=0)pill('손님 수는 예시 · 가게마다 직접 재 볼 숫자',960,780,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(h6,0,.3)});
    srcLine('예시 계산 (python3): 두 달 → 5,500원 2,400 × 5,000 · 1,200개분 → 1,200 × 5,000 · 1,500원 → 2,400 × 2,400 (4,500원 540만 · 5,500원 540만)');
  }},
  /* ── 사는 날 정해진 손해 (어두운 장) ── */
  peak:{draw(){
    const a=L('d1'),d2=L('d2'),d2b=L('d2b'),d3=L('d3'),d4=L('d4'),d5=L('d5');
    text(d4<0?'손해는 언제 생겼나':'메뉴 하나라도',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(d4<0){
      const q=K('d2',0),X0=560,YB=760,HM=.042;
      [['1월 꼭대기 값','4,500원 × 2,400',1080,CRED,1],['2월 값이었다면','3,000원 × 2,400',720,CGRN,d2>=0]].forEach(([n,s,v,col,show],i)=>{const x=X0+i*420;text(n,x,YB+40,{f:'D',s:34});text(s,x,YB+80,{f:'D',s:26,c:C.dim});
        if(!show){text('?',x,YB-150,{f:'D',s:80,c:C.gold});return;}const h=v*.45;hb53(x-120,YB-h,240,h,col,1);text(v.toLocaleString('ko-KR')+'만',x,YB-h-34,{f:'D',s:44,c:col});});
      if(q>=0)stampBox('+360만 원',1460,330,KT('d2',0)+.2,{s:80,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(d2b>=0){const q2=K('d2b',0);rowBox(1460,500,700,'2주 치씩 두 번 샀다면',q2>=0?'−180만':'?',q2>=0?CGRN:C.gold,{vs:48,ls:30});}
      if(d3>=0)pill('값을 지키든 내리든 이 손해는 같다',1460,640,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(d3,0,.3)});
      srcLine('예시 계산 (python3): 2,400 × (4,500 − 3,000) = 360만 · 1,200 × 1,500 = 180만');
      return;}
    cafe53(520,470,.7,{price:'메뉴 +1'});
    if(K('d4',0)>=0)pill('전문점보다 기존 가게의 메뉴 하나',520,760,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(K('d4',0),0,.3)});
    if(d5>=0){crates53(1060,300,6,104,14,24,0,0,{k:d5});const q=K('d5',0);
      if(q>=0)stampBox('위험은 창고에 먼저 쌓인다',1430,790,KT('d5',0)+.2,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});}
    srcLine('한국경제 2026.2.7 — 최철 숙명여대 교수: 두쫀쿠는 기존 매장에서 메뉴 하나를 추가하는 형태가 많아 타격은 상대적으로 제한적일 가능성');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('재고 값을 정하는 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','이미 낸 돈','어느 값이든 안 돌아오는 돈은 지운다','오늘: 1,080만 원'],['k3','한 개 더의 값','새로 나가는 돈만 센다','오늘: 500원'],['k4','남은 날','유통기한까지 몇 개를 팔 수 있나','오늘: 30일 · 2,400개분'],
      ['k5','값마다 손님 수','값을 바꾸면 하루 몇 개','오늘: 25 · 45 · 60 · 80개'],['k6','새로 사는 날','다시 사면 원가가 돌아온다','오늘: 3,900 → 7,500원']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('이미 산 재료 1,000개분 · 남은 날 15일 · 한 개 더 500원 (예시)',0,-250,{f:'D',s:36,max:1540});
      text('4,000원 하루 70개  vs  6,000원 하루 40개',0,-160,{f:'D',s:44,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('4,000원 · 1,000개 다 팔아 350만',0,-60,{f:'D',s:42,alpha:P(b,0,.3),max:1540});text('6,000원 · 600개에 330만',0,10,{f:'D',s:42,alpha:P(b,1.5,.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('4,000원',0,140,{f:'D',s:130,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(k,0,.3)});text('20만 원 더',0,250,{f:'D',s:44,c:'#fff',alpha:P(k,.3,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('유행 디저트 재고 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      cookie53(330,480,150,{alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['꼭대기에 산 재료 (예시)','2,400개분 · 1,080만',CORG,b,.3],['7,500원 지키면','525만 · 1,650개분 버림',CRED,b,3.2],['3,900원 내리면','816만 · +291만',CGRN,b2,.3],['새로 사는 날','정답 7,500원',CY,b2,4]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1200,l,v,col,{alpha:kk,ls:32,vs:40});});
    }else{
      cookie53(960,420,170,{});crates53(600,640,12,56,8,24,24,0,{});
      text('3,900원 − 500원 = 3,400원',960,200,{f:'D',s:50,c:CY});
      stampBox('버릴 재료를 3,400원에 살려 내는 값',960,800,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('얼마에 샀는지보다 · 오늘부터 무엇이 새로 나가는지',1000,290,{s:32,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('값 · 재료 시세 = 보도 (2026.1 ~ 2) · 카페 장부 · 손님 수 = 예시 · 📌 설명란',1000,290,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1100,290,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 유행 끝난 메뉴의 재료, 어떻게 하셨나요?',0,4,{s:40,w:900,c:C.ink,max:1060});});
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
