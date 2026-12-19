/* ════════════════════════════════════════════════════════════════════
   장면 (LF.56 호프집 영업정지 계산서 — 청소년 주류 제공 1차 7일 · 7일 치 몫 117만이 아니라 420만 · 예전 두 달 3,600만 · 과징금 · CCTV 면제)
   원문: law.go.kr 식품위생법 제44조②4 · 제75조① · 제82조① / 시행령 제52조③④ (2024. 3. 29.) / 시행규칙 부칙 <총리령 제1951호, 2024. 4. 19.>
         세계일보 2024.2.27 · 2.28 (1차 2개월 → 7일 · 2차 3개월 → 1개월 · 3차 폐쇄 → 2개월 · 과징금 전환) · 영등포구 보건소 처분표 (7일 · 1개월 · 2개월)
   예시: 월 매출 3,000만 · 변동비 40% · 고정비 1,300만(월세 300 · 인건비 800 · 나머지 200) · 30일 영업 → 남는 돈 500만
   중심 그림: 상표 없는 호프집 앞(불 켜짐 ↔ 셔터 + 영업정지 종이) · 7칸 달력 · 하루 세 숫자 막대 · 처분 계단 · 카운터 CCTV 화면.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['6','0','0','0','0','0','×','7','='];   // 600000 × 7 = 4,200,000 (0 다섯 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d';
const fmt=v=>Math.round(v).toLocaleString('ko-KR');

/* 상표 없는 호프집 앞 — 간판 · 창 · 맥주잔 · 셔터 + 영업정지 종이 */
function hof56(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#2a3142';ctx.fillRect(-300,-200,600,380);
  ctx.fillStyle='#1d2433';ctx.fillRect(-320,-275,640,82);ctx.strokeStyle='#ffc531';ctx.lineWidth=5;ctx.strokeRect(-316,-271,632,74);
  text(o.name||'동네 호프',0,-233,{f:'D',s:50,c:o.shut?'#8a7a4a':'#ffc531'});
  const lit=o.shut?0:1;
  ctx.fillStyle=lit?'#ffe3a0':'#3a4152';rr(-270,-160,330,250,10);ctx.fill();
  if(lit){emoji('🍺',-180,-40,90);emoji('🍗',-50,-30,70);}
  ctx.fillStyle='#11151f';ctx.fillRect(100,-160,160,340);ctx.fillStyle=lit?'#ffd76a':'#555';ctx.beginPath();ctx.arc(230,20,8,0,7);ctx.fill();
  if(o.shut){ctx.fillStyle='#8a93a6';ctx.fillRect(-300,-190,600,370);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;for(let i=1;i<10;i++)line(-300,-190+i*37,300,-190+i*37);
    if(o.paper!==false){ctx.fillStyle='#fff';rr(-150,-110,300,190,8);ctx.fill();text('영업정지',0,-50,{f:'D',s:52,c:'#c22'});text(o.days||'7일',0,25,{f:'D',s:56,c:'#1d2433'});}}
  ctx.fillStyle='#3b4252';ctx.fillRect(-340,180,680,10);
});}
/* 7칸 달력 (하루 = 칸) · off = 닫힌 날 수 */
function cal56(x,y,cw,ch,n,off,k=1,o={}){const NC=o.cols||7;for(let i=0;i<n;i++){const c=i%NC,r=Math.floor(i/NC);const kk=P(k*n,i,.6);if(kk<=0)continue;const shut=i<off;
  group(x+c*cw+cw/2,y+r*ch+ch/2,1,0,kk,()=>{ctx.fillStyle=shut?'#3a1c22':'#1d2433';rr(-cw/2+4,-ch/2+4,cw-8,ch-8,12);ctx.fill();ctx.strokeStyle=shut?CRED:'rgba(255,255,255,.25)';ctx.lineWidth=3;rr(-cw/2+4,-ch/2+4,cw-8,ch-8,12);ctx.stroke();
    if(!o.small)text((i+1)+'일',0,-ch/2+30,{f:'D',s:24,c:shut?'#ffb3b3':C.dim});if(shut){ctx.strokeStyle=CRED;ctx.lineWidth=o.small?4:6;const t0=o.small?14:50;line(-cw/2+16,-ch/2+t0,cw/2-16,ch/2-12);line(cw/2-16,-ch/2+t0,-cw/2+16,ch/2-12);}
    if(o.lab&&o.lab[i])text(o.lab[i],0,ch/2-26,{f:'D',s:22,c:o.labc||CRED,max:cw-12});});}}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
/* 가로 막대 */
function hb56(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
/* 세로 막대 */
function col56(x,YB,bw,v,HM,col,k,label,o={}){text(label,x,YB+40,{f:'D',s:o.ls||32,c:'#fff',max:o.lm||300});if(o.sub)text(o.sub,x,YB+80,{f:'D',s:26,c:C.dim,max:o.lm||300});
  if(k<=0){text('?',x,YB-90,{f:'D',s:80,c:C.gold});return;}const h=Math.max(6,v*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;rr(x-bw/2,YB-h,bw,h,10);ctx.fill();
  text(o.vt||(fmt(v)+'만'),x,YB-h-34,{f:'D',s:o.vs||42,c:col,alpha:P(k,.4,.3),max:o.lm||300});}
/* 처분 계단 카드 */
function step56(x,y,w,n,before,after,k,o={}){if(k<=0)return;group(x,y,E.back(Math.min(1,k))+.001,0,1,()=>{panel(-w/2,-120,w,240,{bg:'rgba(6,13,32,1)',bd:o.bd||C.gold});
  text(n,0,-80,{f:'D',s:36,c:C.gold});ctx.save();ctx.strokeStyle=CRED;ctx.lineWidth=6;text(before,0,-18,{f:'D',s:36,c:C.dim,max:w-40});if(o.cut!==false){const tw=Math.min(w-60,before.length*34);line(-tw/2,-18,tw/2,-18);}ctx.restore();
  if(after)text(after,0,60,{f:'D',s:o.as||54,c:o.ac||CGRN,alpha:P(k,.6,.3),max:w-40});});}
/* 서류 한 장 */
function doc56(x,y,s,title,lines,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle='#f4f0e6';rr(-210,-270,420,540,14);ctx.fill();ctx.fillStyle='#1d2433';text(title,0,-220,{f:'D',s:34,c:'#1d2433',max:380});
  ctx.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<7;i++)ctx.fillRect(-170,-160+i*42,i%3===2?220:340,12);
  (lines||[]).forEach((l,i)=>text(l,0,160+i*48,{f:'D',s:30,c:o.lc||'#b0302a',max:380}));});}
/* 신분증 */
function idCard56(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle='#dfe7f5';rr(-170,-105,340,210,16);ctx.fill();ctx.fillStyle='#9fb0cc';rr(-145,-75,100,130,10);ctx.fill();
  ctx.fillStyle='#6b7a96';ctx.beginPath();ctx.arc(-95,-25,26,0,7);ctx.fill();rr(-130,10,70,40,16);ctx.fill();
  text('신분증',60,-60,{f:'D',s:32,c:'#1d2433'});ctx.fillStyle='rgba(29,36,51,.35)';for(let i=0;i<3;i++)ctx.fillRect(-20,-20+i*30,150,12);
  if(o.fake){ctx.save();ctx.strokeStyle=CRED;ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,0,130,0,7);ctx.stroke();ctx.restore();text('위조',90,70,{f:'D',s:38,c:CRED});}});}
/* CCTV 화면 — 카운터 위 카메라가 찍은 장면 */
function cctv56(x,y,s,lt,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#0a0f0a';rr(-420,-260,840,520,18);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=8;rr(-420,-260,840,520,18);ctx.stroke();
  ctx.fillStyle='#16301f';ctx.fillRect(-390,-230,780,460);
  ctx.fillStyle='#24402c';ctx.fillRect(-390,90,780,140);   // 카운터
  ctx.fillStyle='#3d6a4a';ctx.beginPath();ctx.arc(-150,-40,48,0,7);ctx.fill();rr(-215,10,130,90,30);ctx.fill();   // 손님
  ctx.fillStyle='#4f8a5e';ctx.beginPath();ctx.arc(170,-30,44,0,7);ctx.fill();rr(110,15,120,85,30);ctx.fill();   // 사장님
  const k=o.k??1;ctx.save();ctx.translate(lerp(-120,40,E.out(Math.min(1,k))),40);ctx.fillStyle='#b8e6c4';rr(-46,-28,92,56,6);ctx.fill();ctx.restore();   // 신분증이 건너간다
  if(Math.sin(lt*5)>0){ctx.fillStyle='#ff3b3b';ctx.beginPath();ctx.arc(-350,-195,12,0,7);ctx.fill();}
  text('REC',-300,-193,{f:'D',s:28,c:'#d6ffd9'});text(o.ts||'21:47:03',290,-193,{f:'D',s:28,c:'#d6ffd9'});
  ctx.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<23;i++)ctx.fillRect(-390,-230+i*20,780,2);
});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),o2=L('o2'),q1=K('o2',0);
      text('청소년에게 술 · 처음 걸리면',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      hof56(560,520,.82,{shut:q0>=0,days:'7일',alpha:P(a,0,.3)});
      if(q0>=0)step56(1380,430,560,'영업정지',o2>=0&&q1>=0?'두 달':'',q0>=0?'7일':'',P(q0,0,.4),{cut:o2>=0&&q1>=0,as:96});
      if(o2>=0&&T>FR('o2',.45))pill('2024년 4월부터',1380,640,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o2',.45),.3)});
      srcLine('식품위생법 시행규칙 처분 기준 — 1차 2개월 → 7일 (세계일보 2024.2.27 · 시행 2024.4.19 개정 총리령 제1951호 · 영등포구 보건소 처분표)');
    }else if(T<CT('o6')){
      const o3=L('o3'),q3=K('o3',0),o4=L('o4'),q4=K('o4',0),q5=K('o4',1),o5=L('o5');
      if(o5<0){
        text('한 달 500만 원 남기는 가게 · 7일을 닫으면',960,160,{f:'D',s:52,c:C.gold,alpha:P(o3,0,.3),max:1800});
        const YB=760,HM=1.15;
        col56(640,YB,260,116.7,HM,CY,q3>=0?P(q3,0,.5):0,'7일 치 몫',{vt:'117만'});
        col56(1280,YB,260,420,HM,CRED,q4>=0?P(q4,0,.6):0,'실제로 사라지는 돈',{vt:'420만',lm:420});
        if(q5>=0)stampBox('남는 돈 25일 치',1640,330,q5-.1,{s:50,c:CRED,bg:'rgba(40,10,10,.95)'});
        srcLine('예시 계산 (python3) · 월 매출 3,000만 · 재료비 등 40% · 고정비 1,300만 → 남는 돈 500만 · 7일 × 하루 60만 = 420만 ÷ 하루 몫 16만 6,667 = 25.2일');
      }else{
        text('7일을 쉬었는데 왜 거의 한 달 치?',960,160,{f:'D',s:56,c:C.gold,alpha:P(o5,0,.3),max:1800});
        cal56(420,250,154,140,28,T>FR('o5',.15)?25:7,1,{});
        if(T>FR('o5',.45)){group(960,560,1,0,P(T,FR('o5',.45),.3),()=>{panel(-560,-90,1120,180,{bg:'rgba(6,13,32,1)',bd:C.gold});text('420만 → 0원 만드는 장면',0,0,{f:'D',s:60,c:CGRN});});}
        if(T>FR('o5',.75))pill('6장에서',960,700,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.75),.3)});
        srcLine('예시 계산 — 7일 정지로 사라지는 420만 원 = 평균 몫 25.2일 치 (달력의 빨간 칸)');
      }
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('쉬는 날의 값을 재는 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['바뀐 규칙','7일의 값','예전 두 달','과징금','면제되는 길'].forEach((s,i)=>pill(s,280+i*340,320,{s:34,bg:i===4?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['처분 기준 = 법령 원문 · 보도','가게 장부 = 예시','세금 따로 계산 안 함'].forEach((s,i)=>{const k=P(k10,.4+i*1.4,.3);if(k>0)pill(s,360+i*600,790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('호프집 영업정지 계산서',960,200,{f:'D',s:104,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('처음 걸리면 7일 · 7일 치 몫이 아니라 420만 · 예전 두 달 · 과징금 · 면제',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    hof56(760,640,.6,{alpha:P(a,.2,.3)});drawMascot(1450,650,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 바뀐 규칙 ── */
  rule:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6');
    if(r3<0){
      text('식품위생법 · 청소년에게 술을 주면',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      doc56(520,520,.95,'식품위생법',['제44조 · 청소년 주류 제공 금지','제75조 · 6개월 이내 영업정지'],{alpha:P(a,0,.3)});
      const q=K('r1',0);rowBox(1320,360,860,'영업정지 최대',q>=0?'6개월':'?',q>=0?CRED:C.gold,{vs:60,alpha:P(a,.4,.3)});
      if(r2>=0){rowBox(1320,520,860,'몇 달을 멈출지','처분 기준표',CY,{vs:40,alpha:P(r2,0,.3)});
        if(T>FR('r2',.55))stampBox('2024. 4. 19. 개정',1320,690,P(T,FR('r2',.55),.1)*2,{s:50,c:C.gold,bg:'rgba(40,30,0,.92)'});}
      srcLine(r2>=0?'식품위생법 시행규칙 제89조 · 별표 23 행정처분 기준 — 부칙 <총리령 제1951호, 2024. 4. 19.> 공포한 날부터 시행 (law.go.kr)':'식품위생법 [시행 2026. 10. 8.] [법률 제21525호] 제44조제2항제4호 · 제75조제1항 (law.go.kr)');
      return;}
    text('청소년 주류 제공 · 처분 기준',960,160,{f:'D',s:56,c:C.gold});
    const q1=K('r3',0),q2=K('r3',1),q3=K('r4',0);
    step56(420,430,520,'처음','두 달',q1>=0?'7일':'',P(r3,0,.4),{});
    step56(960,430,520,'1년 안 두 번째','석 달',q2>=0?'1개월':'',P(T,FR('r3',.45),.4),{});
    if(r4>=0)step56(1500,430,520,'1년 안 세 번째','영업소 폐쇄',q3>=0?'영업정지 두 달':'',P(r4,0,.4),{as:44});
    if(r5>=0)pill('지금 구청 보건소 처분표도 7일 · 1개월 · 2개월',960,640,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(r5,0,.3)});
    if(r5>=0&&T>FR('r5',.55))pill('1년 안 다시 걸리면 다음 단계',960,720,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('r5',.55),.3)});
    if(r6>=0&&K('r6',0)>=0)stampBox('영업정지 대신 과징금 길',960,790,K('r6',0)-.1,{s:44,c:CGRN,bg:'rgba(0,30,15,.95)'});
    srcLine(r5>=0?'영등포구 보건소 행정처분사항(식품접객업) — 청소년 주류제공 1차 영업정지 7일 · 2차 1개월 · 3차 2개월 · 1년 이내 재적발 가중':'세계일보 2024.2.27 — 1차 2개월 → 7일 · 2차 3개월 → 1개월 · 3차 영업소 폐쇄 → 영업정지 2개월 · 과징금 전환 허용 (식약처 입법예고)');
  }},
  /* ── 예시 호프집 ── */
  shop:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h5=L('h5'),h6=L('h6');
    if(h5<0){
      text('예시 호프집 · 한 달 장부',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      hof56(420,520,.78,{alpha:P(a,0,.3)});
      const q=K('h1',0);rowBox(1260,290,1000,'한 달 매출 · 30일',q>=0?'3,000만':'?',q>=0?'#fff':C.gold,{vs:52});
      if(h2>=0){const q=K('h2',0);rowBox(1260,420,1000,'재료 · 카드 수수료 (팔수록)',q>=0?'− 1,200만 (40%)':'?',q>=0?CORG:C.gold,{vs:42,ls:30,alpha:P(h2,0,.3)});}
      if(h3>=0){const q=K('h3',0);rowBox(1260,550,1000,'월세 300 · 인건비 800 · 나머지 200',q>=0?'− 1,300만':'?',q>=0?CRED:C.gold,{vs:46,ls:28,alpha:P(h3,0,.3)});}
      if(h4>=0){const q=K('h4',0);rowBox(1260,700,1000,'한 달 남는 돈',q>=0?'500만':'?',q>=0?CGRN:C.gold,{vs:60,h:120,alpha:P(h4,0,.3)});}
      srcLine('예시 가정 — 매출 · 비율 · 고정비는 이 편의 예시 (세금 · 사장님 손 값 따로 계산 안 함)');
      return;}
    text('하루로 나누면 · 세 숫자',960,160,{f:'D',s:56,c:C.gold});
    const YB=720,HM=4.2,q1=K('h5',0),q2=K('h5',1);
    col56(480,YB,240,100,HM,'#c9ced9',P(h5,0,.5),'하루 매출',{vt:'100만'});
    col56(960,YB,240,60,HM,CORG,q1>=0?P(q1,0,.5):0,'재료비를 뺀 돈',{vt:'60만'});
    col56(1440,YB,240,16.667,HM,CGRN,q2>=0?P(q2,0,.5):0,'평균 몫',{vt:'16만 6,667',vs:38});
    if(h6>=0)stampBox('7일은 어느 숫자로?',960,300,P(h6,0,.1)*2,{s:54,c:C.gold,bg:'rgba(40,30,0,.92)'});
    srcLine('예시 계산 (python3) · 3,000만 ÷ 30 = 100만 · × 60% = 60만 · 남는 돈 500만 ÷ 30 = 16만 6,667');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='600000 × 7 =';bigS='4,200,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('×',' × ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?76:84,f:'D',c:done?'#b0302a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('하루 60만 원 × 7일',1320,180,{f:'D',s:48,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3');
    if(c2>=0){const q=K('c2',0);rowBox(1320,320,1000,'60만 × 7일',q>=0?'420만':'?',q>=0?CRED:C.gold,{vs:60,ls:34});}
    if(c3>=0){rowBox(1320,460,1000,'7일 치 몫이라면','117만',CY,{vs:54,alpha:P(c3,0,.3)});
      if(T>FR('c3',.45))stampBox('왜 3.6배?',1320,640,P(T,FR('c3',.45),.1)*2,{s:60,c:C.gold,bg:'rgba(40,30,0,.92)'});}
    if(c2<0)text('예시 계산 (python3): 600,000 × 7 = 4,200,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 7일의 값 ── */
  week:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d6=L('d6'),d7=L('d7');
    if(d5<0){
      text('문 닫은 7일 · 멈추는 것과 계속되는 것',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      hof56(300,520,.55,{shut:true,alpha:P(a,0,.3)});
      cal56(620,250,170,130,7,7,P(a,.3,1.2),{});
      const rows=[['d2','매출 (멈춤)',K('d2',0)>=0?'− 700만':'?','#c9ced9'],['d3','재료비 (멈춤 · 덜 산다)','+ 280만 안 씀',CORG],['d4','월세 · 인건비 (계속)',K('d4',1)>=0?'303만 그대로':K('d4',0)>=0?'하루 43만 3,333':'?',CRED]];
      rows.forEach(([id,l,v,col],i)=>{const t=L(id);if(t<0)return;rowBox(1210,470+i*125,1180,l,v,col,{alpha:P(t,0,.3),ls:32,vs:44});});
      srcLine(d4>=0?'예시 계산 · 고정비 1,300만 ÷ 30 = 하루 43만 3,333 × 7 = 303만 3,333 · 문을 닫아도 나간다':'예시 계산 · 7일 매출 700만 · 그중 재료비 40% 280만은 안 쓴다');
      return;}
    text('7일 정지 = 420만 원',960,160,{f:'D',s:58,c:C.gold});
    const X=260,WW=1400,Y=300,u=WW/420;
    hb56(X,Y,116.67*u,120,CY,P(d5,0,.4));text('7일 치 몫 117만',X+116.67*u/2,Y+190,{f:'D',s:36,c:CY,alpha:P(d5,.3,.3)});
    hb56(X+116.67*u+8,Y,303.33*u-8,120,CRED,P(d5,.8,.5));text('매출 없이 나간 고정비 303만',X+116.67*u+303.33*u/2,Y+190,{f:'D',s:36,c:CRED,alpha:P(d5,1.1,.3)});
    const q1=K('d5',0),q2=K('d5',1);
    if(q1>=0)text('= 420만',X+WW/2,Y+62,{f:'D',s:64,c:'#fff',alpha:P(q1,0,.3)});
    if(q2>=0&&d7<0)stampBox('평균 몫 25.2일 치',960,620,q2-.1,{s:56,c:CRED,bg:'rgba(40,10,10,.95)'});
    if(d6>=0&&L('d6b')<0)pill('평소엔 매출이 고정비를 나눠 낸다 · 닫으면 주머니에서',960,770,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(d6,0,.3)});
    if(L('d6b')>=0&&L('d6c')<0)pill('연달아 7일 · 금요일 · 토요일이 꼭 들어간다',960,770,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(L('d6b'),0,.3)});
    if(L('d6c')>=0&&d7<0)pill('정기 휴무는 날을 고른다 · 처분 7일은 못 고른다',960,770,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(L('d6c'),0,.3)});
    if(d7>=0){const q=K('d7',0);rowBox(960,640,1100,'한 달 몫 500만 중',q>=0?'84%':'?',q>=0?CRED:C.gold,{vs:70,h:130,alpha:P(d7,0,.3)});}
    srcLine('예시 계산 (python3) · 116만 6,667 + 303만 3,333 = 420만 · 420 ÷ 16.667 = 25.2일 · 420 ÷ 500 = 84%');
  }},
  /* ── 예전 두 달 ── */
  before:{draw(){
    const a=L('b1'),b2=L('b2'),b3=L('b3'),b4=L('b4'),b5=L('b5');
    if(b4<0){
      text('예전 기준 · 처음 걸려도 두 달',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      cal56(330,230,105,66,60,60,P(a,0,1.5),{cols:12,small:true});text('60일',1670,395,{f:'D',s:50,c:CRED,alpha:P(a,.8,.3)});
      const q1=K('b2',0),q2=K('b2',1);
      if(b2>=0){group(760,680,1,0,P(b2,0,.3),()=>{panel(-450,-110,900,220,{bg:'rgba(6,13,32,1)',bd:CRED,lw:5});text('60일 × 60만',-230,0,{f:'D',s:46});text(q1>=0?'3,600만':'?',210,0,{f:'D',s:90,c:q1>=0?CRED:C.gold});});}
      if(q2>=0)stampBox('남는 돈 7.2달 치',1500,680,q2-.1,{s:52,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(b3>=0)pill('두 달 쉬면 반년 넘게 번 돈이 사라진다',960,810,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(b3,0,.3)});
      srcLine('예시 계산 (python3) · 60 × 60만 = 3,600만 · 3,600 ÷ 500 = 7.2 · 개정 전 1차 2개월은 세계일보 2024.2.27');
      return;}
    text('지금 기준 · 다시 걸리면',960,160,{f:'D',s:56,c:C.gold});
    const YB=760,HM=.14,q1=K('b4',0),q2=K('b4',1);
    col56(360,YB,240,420,HM,CY,P(b4,0,.4),'처음 · 7일',{vt:'420만'});
    col56(740,YB,240,1800,HM,CORG,q1>=0?P(q1,0,.5):0,'두 번째 · 1개월',{vt:'1,800만'});
    if(b5>=0)col56(1120,YB,240,3600,HM,CRED,P(b5,0,.5),'세 번째 · 2개월',{vt:'3,600만'});
    if(q2>=0)stampBox('처음 + 두 번째 = 2,220만',1570,330,q2-.1,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});
    if(b5>=0&&T>FR('b5',.5))pill('줄어든 건 첫 번째의 무게',1570,450,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('b5',.5),.3)});
    srcLine('예시 계산 · 30일 × 60만 = 1,800만 · 420 + 1,800 = 2,220만 · 60일 3,600만 (2차 1개월 · 3차 2개월 — 영등포구 보건소 처분표)');
  }},
  /* ── 과징금으로 바꾸면 ── */
  fine:{draw(){
    const a=L('f1'),f2=L('f2'),f3=L('f3'),f4=L('f4'),f5=L('f5'),f6=L('f6');
    if(f4<0){
      text('문을 닫는 대신 과징금',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      doc56(480,520,.9,'식품위생법 제82조',['영업정지를 갈음해','과징금 10억 원 이하'],{alpha:P(a,0,.3)});
      if(f2>=0){const q=K('f2',0);rowBox(1300,320,920,'과징금 한도',q>=0?'10억 원 이하':'?',q>=0?CY:C.gold,{vs:46});if(T>FR('f2',.6))rowBox(1300,450,920,'금액 기준','지난해 매출',CBL,{vs:44,alpha:P(T,FR('f2',.6),.3)});}
      if(f3>=0){const q=K('f3',0);rowBox(1300,580,920,'1년 매출 3억 6,000만',q>=0?'하루 47만':'?',q>=0?CORG:C.gold,{vs:46,ls:30,alpha:P(f3,0,.3)});text('법령 사본 표 · 3억 3,000만 ~ 4억 구간',1300,665,{f:'D',s:26,c:C.dim,alpha:P(f3,1,.3)});}
      srcLine(f3>=0?'과징금 하루 금액 = 식품위생법 시행령 별표 1 — 법령 사본(위키 게재, 2016. 7. 26. 개정 표시) 기준 · 원문 별표는 확인 못 함':'식품위생법 제82조제1항 · 시행령 제53조(별표 1) · 매출 기준은 처분일 전년도 1년 (law.go.kr · 별표 사본)');
      return;}
    text('7일 · 두 가지 값',960,160,{f:'D',s:56,c:C.gold});
    const YB=740,HM=1.05,q1=K('f4',0),q2=K('f4',1);
    hof56(250,620,.36,{shut:true});hof56(1680,620,.36,{});
    col56(560,YB,260,420,HM,CRED,P(f4,0,.4),'문을 닫으면',{vt:'420만'});
    col56(1360,YB,260,329,HM,CORG,q1>=0?P(q1,0,.5):0,'과징금 (사본 표)',{vt:'329만',lm:360});
    if(q2>=0)stampBox('91만 원 적다',960,450,q2-.1,{s:56,c:CGRN,bg:'rgba(0,30,15,.95)'});
    if(f5>=0&&L('f5b')<0)pill('문은 열려 있다 · 단골이 안 떠난다',960,580,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(f5,0,.3)});
    if(L('f5b')>=0&&f6<0)pill('납부 1년 안 연기 · 세 번까지 나눠 내기 (시행령 제54조의2)',960,580,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(L('f5b'),0,.3),max:1500});
    if(f6>=0)pill('법 문장은 "매길 수 있다" · 바꿔 줄지는 처분 기관이 정한다',960,580,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(f6,0,.3),max:1500});
    srcLine('예시 계산 · 47만 × 7 = 329만 · 420 − 329 = 91만 · 과징금 전환은 재량(제82조 "부과할 수 있다") · 금액은 사본 표 기준');
  }},
  /* ── 면제되는 길 (어두운 장) ── */
  exempt:{draw(){
    const a=L('x1'),x2=L('x2'),x3=L('x3'),x4=L('x4'),x5=L('x5'),x6=L('x6'),x7=L('x7');
    if(x4<0){
      text('420만 원 → 0원',960,160,{f:'D',s:60,c:CGRN,alpha:P(a,0,.3)});
      idCard56(520,460,1.1,{fake:x2>=0,alpha:P(a,.3,.3),rot:-.06});
      if(x2>=0){const q=K('x2',0);rowBox(1320,360,900,'신분증 위조 · 도용에 속았다',q>=0?'면제':'?',q>=0?CGRN:C.gold,{vs:54,ls:30});}
      if(x3>=0)rowBox(1320,500,900,'폭행 · 협박으로 확인 못 했다','면제',CGRN,{vs:54,ls:30,alpha:P(x3,0,.3)});
      srcLine('식품위생법 제75조제1항 단서 · 시행령 제52조제3항 "행정처분을 면제한다" (2024. 3. 29. 개정, law.go.kr)');
      return;}
    if(x7<0){
      text('확인하는 방법이 바뀌었다',960,160,{f:'D',s:56,c:C.gold});
      const q=K('x4',0);
      cctv56(560,500,.85,T,{k:q>=0?P(q,0,1.2):0});
      rowBox(1380,330,820,'지금 · 2024. 3. 29.~',q>=0?'CCTV · 진술':'?',q>=0?CGRN:C.gold,{vs:46,ls:30});
      if(x5>=0)rowBox(1380,470,820,'예전','불기소 · 선고유예 뒤',C.dim,{vs:34,ls:30,alpha:P(x5,0,.3)});
      if(x5>=0&&T>FR('x5',.6))text('결과까지 몇 달',1380,550,{f:'D',s:30,c:C.dim,alpha:P(T,FR('x5',.6),.3)});
      if(x6>=0)rowBox(1380,650,820,'유죄 확정되면','면제 안 함',CRED,{vs:42,ls:30,alpha:P(x6,0,.3)});
      if(L('x6b')>=0)pill('신분증 든 손이 화면 안에 있나',560,800,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(L('x6b'),0,.3)});
      srcLine(x6>=0?'시행령 제52조제4항 — 유죄 확정(선고유예 제외)이면 면제하지 않는다 · 형사 처벌은 따로 (law.go.kr)':'시행령 제52조제3항제1호 · 제2호 영상정보처리기기 영상 · 진술 · 제3호 불송치 · 불기소 · 선고유예 (law.go.kr)');
      return;}
    text('카운터 위 카메라의 3초',960,160,{f:'D',s:58,c:C.gold});
    cctv56(620,500,.95,T,{k:1,ts:'21:47:06'});
    const q=K('x7',0);
    group(1500,400,1,0,P(x7,0,.3),()=>{panel(-300,-150,600,300,{bg:'rgba(6,13,32,1)',bd:CGRN,lw:5});text('찍혀 있으면',0,-80,{f:'D',s:38,c:'#fff'});text('0원',0,20,{f:'D',s:100,c:CGRN});});
    group(1500,680,1,0,P(x7,.6,.3),()=>{panel(-300,-90,600,180,{bg:'rgba(6,13,32,1)',bd:CRED,lw:5});text('없으면 420만',0,4,{f:'D',s:56,c:CRED});});
    if(q>=0)stampBox('3초',620,240,q-.1,{s:70,c:C.gold,bg:'rgba(40,30,0,.95)'});
    srcLine('예시 가게 7일 정지 420만 원 기준 · 면제는 처분 기관이 사정을 확인할 때 (시행령 제52조제3항)');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1');
    text('가정을 하나씩 바꾸면 · 기준 420만 · 25일 치',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const rows=[['k2','재료비 비율 50%','350만',CGRN,0],['k3','고정비 1,500만 · 몫 300만','42일 치',CRED,0],['k4','시급 알바 쉬게 함 (하루 15만)','315만',CGRN,0],['k5','다시 연 뒤 한 달 손님 −10%','600만',CRED,0],['k5b','매출 두 배 · 한 달 6,000만','840만 · 과징금 616만',CRED,0]];
    rows.forEach(([id,l,v,col],i)=>{const t=L(id);if(t<0)return;const q=K(id,0);rowBox(960,280+i*112,1500,l,q>=0?v:'?',q>=0?col:C.gold,{alpha:P(t,0,.3),ls:34,vs:46,h:92});});
    if(L('k4')>=0&&L('k5')<0)pill('가게 사정으로 쉬게 하면 휴업수당이 붙을 수 있다',960,815,{s:28,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('k4',.55),.3)});
    if(L('k6')>=0)stampBox('내 가게 장부로 다시',960,805,P(L('k6'),0,.1)*2,{s:44,c:C.gold,bg:'rgba(40,30,0,.92)'});
    srcLine('예시 계산 (python3) · 7 × 50만 = 350만 · 몫 300만 ÷ 30 = 10만 → 420 ÷ 10 = 42일 · 420 − 7 × 15 = 315만 · 3,000 × 10% × 60% = 180만');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('쉬는 날의 값을 재는 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','하루 매출','한 달 매출 나누기 여는 날','오늘: 100만 원'],['q3','팔수록 드는 돈 비율','재료비 · 카드 수수료','오늘: 40% (예시)'],['q4','하루 고정비','월세 · 인건비 · 쉬어도 나간다','오늘: 43만 3,333원'],
      ['q5','한 달 몫','쉬는 값이 몇 달 치인지','오늘: 500만 원'],['q6','처분 단계','처음 7일 · 두 번째 1개월','오늘: 처음 → 420만']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('한 달 매출 2,400만 · 재료비 50% · 고정비 1,000만 (예시)',0,-250,{f:'D',s:38,max:1540});
      text('7일 문을 닫으면 · 얼마 · 며칠 치?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('하루 · 2,400만 나누기 30 × 50% = 40만',0,-60,{f:'D',s:38,alpha:P(b,0,.3),max:1540});text('한 달 몫 · 1,200만 − 1,000만 = 200만',0,10,{f:'D',s:38,alpha:P(b,1.4,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('280만',-300,150,{f:'D',s:120,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('42일 치',330,150,{f:'D',s:110,c:CRED,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('호프집 영업정지 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      hof56(330,520,.55,{shut:true,alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['처음 걸리면 영업정지','두 달 → 7일',CY,b,.3],['7일 치 몫 (예시)','117만',CY,b2,.2],['고정비까지 · 실제','420만 · 25일 치',CRED,b2,1.6],['예전 두 달이면','3,600만',CRED,b2,4.0]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:32,vs:44});});
    }else{
      hof56(960,500,.7,{shut:true});
      stampBox('7일 휴가가 아니라 · 쉬어도 나가는 고정비',960,800-10,c,{s:40,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('되돌리는 건 신분증 3초 · 찍힌 화면',1000,180,{s:34,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('처분 기준 = 법령 원문 · 보도 · 장부 = 예시 · 법률 상담 아님 · 📌 설명란',1000,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 하루 문 닫으면 얼마 나가나요?',0,4,{s:40,w:900,c:C.ink,max:1060});});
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
