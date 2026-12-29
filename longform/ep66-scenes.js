/* ════════════════════════════════════════════════════════════════════
   장면 (LF.66 청년 채용 지원금 계산서 — 청년일자리도약장려금: 취업애로청년 정규직 채용 · 6개월 이상 고용 유지 → 기업에 1년 월 60만 원(720만)
         · 6 · 9 · 12개월차 신청 · 6개월 미만 퇴사 전부 불가 · 인위적 감원이면 전원 중단 · 5인 이상(예외 업종) · 주 28시간 · 월 450만
         · 2027 최저 1만 700원 × 209 = 223만 6,300 · 지원 26.8% · 가게 몫 163만 6,300 · 예시 카페 청년 한 명 몫 190만
         · 1년째 +26만 3,700 · 13개월째 −33만 6,300 · 2년 −87만 1,200 · 누적 꼭대기 12개월 +316만 4,400 → 21.4개월 0
         · 평균 근속 1년 6.8개월(18.8) → +87만 7,560 · 본전 몫 163.6 / 193.6 / 203.6 / 223.6 · 손잡이 170 · 210 · 230 → −567 · +393 · +873)
   원문: 안양과천상공회의소 2026 안내문 PDF · 뉴시스 2026.12.22 · SBS Biz 2026.9.1 · 뉴시스 2026.7.23 · 최저임금위원회(LF.45)
   예시: 카페 · 직원 수 · 청년 한 명이 더 버는 몫 · 4대 보험 사업주 몫과 퇴직금은 계산에서 뺌
   중심 그림: 카페 가게 · 사람 줄 · 60만 원 지폐 열두 장 · 24칸 달력 띠 · 누적 통장 꺾은선(6 · 9 · 12개월 계단) · 달마다 막대(초록 → 빨강).
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['2','2','3','.','6','−','6','0','='];   // 223.6 − 60 = 163.6 (만 원)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPU='#b98cff', CGRY='#8a93a6';
const WAGE=223.63, MOK=190, SUB=60;
/* 누적 통장 (만 원): 달마다 몫 − 월급, 6 · 9 · 12개월째 지원금 */
const PAY66={6:360,9:180,12:180};
const PTS66=(()=>{const p=[[0,0]];let v=0;for(let k=1;k<=24;k++){v+=MOK-WAGE;p.push([k,v]);if(PAY66[k]){v+=PAY66[k];p.push([k,v]);}}return p;})();
function cumAt66(m){let v=0;for(let i=1;i<PTS66.length;i++){const [a,va]=PTS66[i-1],[b,vb]=PTS66[i];if(m<a)break;if(b===a){if(m>=b)v=vb;continue;}if(m>=b){v=vb;continue;}v=va+(vb-va)*(m-a)/(b-a);break;}return v;}
function fm66(v){const a=Math.abs(v),s=v<0?'−':'+';return s+(Math.round(a*10)/10).toLocaleString('ko-KR')+'만';}

/* 카페 가게 */
function cafe66(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#3a2c26';rr(-230,-150,460,300,10);ctx.fill();
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#f4efe6':'#c0392b';ctx.beginPath();ctx.moveTo(-250+i*62.5,-170);ctx.lineTo(-250+(i+1)*62.5,-170);ctx.lineTo(-250+(i+1)*62.5,-120);ctx.quadraticCurveTo(-250+(i+.5)*62.5,-95,-250+i*62.5,-120);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#24302c';rr(-200,-240,400,70,12);ctx.fill();text(o.name||'카페',0,-205,{f:'D',s:44,c:'#ffe9c2'});
  ctx.fillStyle='rgba(255,225,160,.85)';rr(-200,-90,240,150,6);ctx.fill();ctx.fillStyle='#5a3f33';ctx.fillRect(-200,-20,240,8);
  ctx.fillStyle='#fff';for(let i=0;i<3;i++){rr(-180+i*75,-58,40,34,6);ctx.fill();}
  ctx.fillStyle='#1d2433';rr(80,-60,110,210,6);ctx.fill();ctx.fillStyle='rgba(255,225,160,.9)';rr(88,-52,94,110,4);ctx.fill();
  if(o.label)text(o.label,0,200,{f:'D',s:40,c:o.lc||'#fff',max:600});});}
/* 사람 */
function person66(x,y,s,col='#6FA8FF',o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=col;rr(-34,-10,68,90,24);ctx.fill();ctx.fillStyle='#f2c9a0';ctx.beginPath();ctx.arc(0,-40,28,0,7);ctx.fill();
  ctx.fillStyle='#2a2a33';ctx.beginPath();ctx.arc(0,-50,28,Math.PI,0);ctx.fill();ctx.fillStyle='#2a2a33';ctx.beginPath();ctx.arc(-10,-38,3.5,0,7);ctx.arc(10,-38,3.5,0,7);ctx.fill();
  if(o.apron){ctx.fillStyle='#5a3f33';rr(-22,6,44,64,8);ctx.fill();}
  if(o.star){ctx.fillStyle=CY;ctx.beginPath();ctx.arc(30,-70,16,0,7);ctx.fill();text('새',30,-69,{f:'D',s:18,c:C.ink});}
  if(o.label)text(o.label,0,118,{f:'D',s:o.ls||28,c:o.lc||'#fff',max:220});});}
/* 60만 원 지폐 */
function bill66(x,y,s,lab='60만',a=1,col='#3fae6a'){group(x,y,s,0,a,()=>{ctx.fillStyle=col;rr(-60,-32,120,64,8);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=3;rr(-52,-24,104,48,6);ctx.stroke();text(lab,0,2,{f:'D',s:28,c:'#fff',max:100});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.56});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.4});});}
function hbar66(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function vbar66(x,yb,w,h,col,k=1){if(k<=0)return;const hh=h*E.out(Math.min(1,k));ctx.fillStyle=col;if(hh>=0)rr(x-w/2,yb-hh,w,Math.max(4,hh),8);else rr(x-w/2,yb,w,Math.max(4,-hh),8);ctx.fill();}
/* 달력 띠 (N칸) */
function months66(x,y,cw,n,k=1,o={}){for(let i=0;i<n;i++){const kk=P(k,i*.02,.25);if(kk<=0)continue;const m=i+1;ctx.save();ctx.globalAlpha*=kk*(o.dim&&o.dim(m)?.3:1);ctx.fillStyle=o.col?o.col(m):'rgba(255,255,255,.14)';rr(x+i*cw+2,y,cw-4,o.h||54,8);ctx.fill();ctx.restore();
  if(o.num!==false&&(n<=12||m%3===0||m===1))text(m+'',x+i*cw+cw/2,y+(o.h||54)/2+2,{f:'D',s:o.ns||24,c:o.nc||'#fff',alpha:kk});}}
/* 누적 통장 꺾은선 */
function chart66(X0,Y0,WW,HH,upTo,o={}){const mn=o.min??-250,mx=o.max??350,n=o.n||24,xm=m=>X0+m/n*WW,yv=v=>Y0+HH-(v-mn)/(mx-mn)*HH;
  ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=2;[-200,-100,100,200,300].forEach(v=>{if(v<mn||v>mx)return;line(X0,yv(v),X0+WW,yv(v));text((v>0?'+':'')+v,X0-14,yv(v),{a:'right',s:20,w:800,c:C.dim});});
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=4;line(X0,yv(0),X0+WW,yv(0));text('0',X0-14,yv(0),{a:'right',f:'D',s:24});
  for(let m=0;m<=n;m+=(o.step||6))text(m+'개월',xm(m),Y0+HH+30,{s:22,w:800,c:C.dim});
  if(upTo<=0)return {xm,yv};
  ctx.save();ctx.beginPath();ctx.rect(X0-4,Y0-60,xm(Math.min(upTo,n))-X0+8,HH+120);ctx.clip();
  ctx.lineWidth=8;ctx.lineJoin='round';for(let i=1;i<PTS66.length;i++){const [a,va]=PTS66[i-1],[b,vb]=PTS66[i];if(a>n)break;if(b===a&&upTo<a+.0005)continue;ctx.strokeStyle=(va+vb)/2>=0?CGRN:CRED;if(b===a)ctx.strokeStyle=CGRN;ctx.beginPath();ctx.moveTo(xm(a),yv(va));ctx.lineTo(xm(b),yv(vb));ctx.stroke();}
  ctx.restore();
  const m=Math.min(upTo,n),v=cumAt66(m);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(xm(m),yv(v),12,0,7);ctx.fill();
  return {xm,yv};}
function arr66(x1,y1,x2,y2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const a=Math.atan2(y2-y1,x2-x1);line(x1,y1,x2-22*Math.cos(a),y2-22*Math.sin(a));ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-30*Math.cos(a)+18*Math.sin(a),y2-30*Math.sin(a)-18*Math.cos(a));ctx.lineTo(x2-30*Math.cos(a)-18*Math.sin(a),y2-30*Math.sin(a)+18*Math.cos(a));ctx.closePath();ctx.fill();}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1');
      text('청년 정규직 한 명 = 1년 동안 매달 60만 원',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      cafe66(420,520,.85,{alpha:P(a,0,.3)});person66(700,610,1.1,'#6FA8FF',{apron:true,star:true,alpha:P(a,.2,.3)});
      for(let i=0;i<12;i++){const kk=E.back(P(a,.6+i*.12,.3));if(kk<=0)continue;bill66(1000+(i%4)*170,330+Math.floor(i/4)*100,kk,'60만');}
      if(T>FR('o1',.55))pill('최저임금 월급의 4분의 1이 넘는 돈 (26.8%)',1250,690,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('o1',.55),.3)});
      srcLine('청년일자리도약장려금 — 기업에 신규 채용 청년 1인당 1년간 최대 720만 원(60만 원 × 12개월) · 2026 운영기관 안내문 · 2027 최저임금 1만 700원 × 209시간 = 223만 6,300원');
    }else if(T<CT('o4')){
      const o2=L('o2'),o3=L('o3'),q0=K('o2',0),q1=K('o3',0);
      text('지원금 받고 뽑은 카페 · 2년 뒤 장부',960,160,{f:'D',s:58,c:C.gold,alpha:P(o2,0,.3)});
      group(560,470,1,0,P(o2,0,.3),()=>{panel(-380,-170,760,340,{bd:CGRN,bg:'rgba(8,40,24,1)'});text('1년째 · 한 달',0,-90,{f:'D',s:44,c:C.dim});text('+26만',0,30,{f:'D',s:110,c:CGRN});text('지원금 60만 원 있음',0,120,{f:'D',s:32});});
      if(o3>=0)group(1360,470,1,0,P(o3,0,.3),()=>{panel(-380,-170,760,340,{bd:CRED,bg:'rgba(40,10,10,1)'});text('13개월째부터 · 한 달',0,-90,{f:'D',s:44,c:C.dim});text(q1>=0?'−33만':'?',0,30,{f:'D',s:110,c:q1>=0?CRED:C.gold});text('같은 사람 · 같은 시간 · 같은 월급',0,120,{f:'D',s:32});});
      group(960,770,1,0,1,()=>{panel(-360,-62,720,124,{bg:'rgba(40,10,10,1)',bd:CRED});text(q0>=0?'2년 합계 −87만 원':'2년 합계 ?',0,6,{f:'D',s:54,c:q0>=0?CRED:C.gold});});
      srcLine('예시 계산 (python3) — 예시 카페, 청년 한 명이 더 버는 몫 한 달 190만 원 · 월급 223만 6,300원 · 지원 60만 원 × 12개월 · 4대 보험 사업주 몫 · 퇴직금 제외');
    }else if(T<CT('o5')){
      const o4=L('o4');
      text('지원금은 다 받았는데 · 왜 손해?',960,170,{f:'D',s:62,c:C.gold,alpha:P(o4,0,.3)});
      cafe66(560,540,.8,{alpha:P(o4,0,.3)});for(let i=0;i<12;i++)bill66(1180+(i%4)*130,420+Math.floor(i/4)*80,.8,'60만',P(o4,.1+i*.02,.3));
      text('?',960,500,{f:'D',s:160,c:C.gold,alpha:P(o4,.4,.3)});
      if(T>FR('o4',.6))pill('5장에서',960,820,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o4',.6),.3)});
    }else{
      const k9=L('o5'),k10=L('o6'),q=K('o5',0);
      text('지원금 사람을 뽑기 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o5',.55)){['지원 조건','첫 여섯 달의 통장','여섯 달 문턱','13개월째','몇 달을 함께'].forEach((s,i)=>pill(s,250+i*355,320,{s:30,bg:i===3?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o5',0):FR('o5',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['제도 = 운영기관 안내문 · 정부 발표 보도','카페 숫자 = 예시','창업 · 채용 권유 아님'].forEach((s,i)=>{const k=P(k10,.4+i*1.4,.3);if(k>0)pill(s,i===0?470:i===1?1060:1500,790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o7');
    text('청년 채용 지원금 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('720만 · 1,341만 · 0원 · 13개월째 · 21개월',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    cafe66(560,660,.85,{alpha:P(a,.1,.3)});
    person66(1000,690,1.2,'#6FA8FF',{apron:true,star:true,alpha:P(a,.2,.3)});
    drawMascot(1520,660,.6,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 무엇을 주나 ── */
  rule:{draw(){
    const a=L('g1'),g2=L('g2'),g3=L('g3'),g4=L('g4'),g5=L('g5'),g6=L('g6');
    if(g2<0){
      const q=K('g1',0);
      text(q>=0?'청년일자리도약장려금':'이 지원금의 이름은?',960,170,{f:'D',s:70,c:C.gold,alpha:P(a,0,.3),max:1800});
      group(480,540,1,0,P(a,.1,.3),()=>{ctx.fillStyle='#2b3550';rr(-160,-120,320,220,14);ctx.fill();ctx.fillStyle='#4a5a80';ctx.beginPath();ctx.moveTo(-190,-110);ctx.lineTo(0,-210);ctx.lineTo(190,-110);ctx.closePath();ctx.fill();
        for(let i=0;i<4;i++){ctx.fillStyle='#dfe6f5';ctx.fillRect(-120+i*75,-90,26,170);}text('나라',0,160,{f:'D',s:44});});
      if(T>FR('g1',.45)){const k=P(T,FR('g1',.45),.4);ctx.save();ctx.globalAlpha*=k;arr66(700,520,1150,520,CGRN);ctx.restore();bill66(925,450,1,'60만',k);
        cafe66(1420,560,.62,{alpha:k,label:'뽑은 가게가 받는다',lc:CGRN});}
      if(T>FR('g1',.7))pill('청년이 받는 돈이 아니다',960,780,{s:36,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('g1',.7),.3)});
      srcLine('2026 안내문 — 지원내용: 기업에 신규 채용 청년 1인당 1년간 최대 720만 원 (청년 본인에게 주는 근속 인센티브는 비수도권 따로)');
      return;}
    if(g4<0){
      text('누구를 · 어떻게 뽑으면',960,160,{f:'D',s:56,c:C.gold,alpha:P(g2,0,.3)});
      const items=[['만 15 ~ 34세 청년',0],['넉 달 이상 실업 · 고졸 이하 등',.5],['정규직으로 채용',1],['6개월 이상 고용 유지',1.5]];
      items.forEach(([s,d],i)=>{const t0=i<3?g2:g3;const k=P(t0,i<3?d:0,.3);if(k<=0)return;const y=280+i*100;checkMark(330,y,26,CGRN,k);text(s,380,y,{a:'left',f:'D',s:40,alpha:k,c:i===2&&K('g2',0)>=0?C.gold:'#fff',max:720});});
      if(g3>=0){for(let i=0;i<12;i++){const kk=E.back(P(g3,.6+i*.08,.3));if(kk<=0)continue;bill66(1220+(i%4)*140,310+Math.floor(i/4)*90,.95*kk,'60만');}
        const q=K('g3',0);group(1430,700,1,0,1,()=>{panel(-300,-62,600,124,{bg:'rgba(8,40,24,1)',bd:CGRN});text(q>=0?'1년 · 모두 720만 원':'1년 · 모두 ?',0,6,{f:'D',s:50,c:q>=0?CGRN:C.gold});});}
      srcLine('2026 안내문 — 채용일 현재 만 15 ~ 34세(군 복무기간 제외) 취업애로청년(4개월 이상 실업 · 고졸 이하 청년 등)을 정규직으로 채용 · 6개월 이상 고용 유지 필수 · 60만 원 × 12개월');
      return;}
    if(g6<0){
      text('가게 쪽 조건',960,160,{f:'D',s:56,c:C.gold,alpha:P(g4,0,.3)});
      const q=K('g4',0);
      for(let i=0;i<5;i++)person66(380+i*120,430,.95,['#6FA8FF','#35E08A','#ff8a3d','#b98cff','#FFC531'][i],{alpha:P(g4,.1+i*.1,.3),apron:true});
      text(q>=0?'고용보험 직원 다섯 명 이상':'고용보험 직원 ?',620,580,{f:'D',s:44,c:q>=0?C.gold:'#fff',alpha:P(g4,0,.3),max:760});
      if(T>FR('g4',.6))text('다섯 명 미만 = 청년 창업 기업 · 지식 서비스 · 문화 콘텐츠 등 일부만',620,650,{s:28,w:800,c:C.dim,alpha:P(T,FR('g4',.6),.3),max:880});
      if(g5>=0){rowBox(1420,380,700,'주 28시간 미만','제외',CRED,{alpha:P(g5,0,.3)});rowBox(1420,510,700,'월급 450만 원 이상','제외',CRED,{alpha:P(g5,.4,.3)});}
      if(L('g5b')>=0){const q=K('g5b',0);rowBox(1420,640,700,'지원 인원 한도',q>=0?'직원 수의 절반':'?',q>=0?CY:C.gold,{alpha:P(L('g5b'),0,.3)});}
      srcLine('2026 안내문 — 5인 이상 우선지원대상기업 (1인 이상 5인 미만은 청년창업기업 · 지식서비스산업 · 문화콘텐츠산업 등만) · 지원 제한: 주 소정 근로시간 28시간 미만 · 평균 월 급여 세전 450만 원 이상');
      return;}
    text('2027년 · 정부 발표',960,160,{f:'D',s:56,c:C.gold,alpha:P(g6,0,.3)});
    for(let i=0;i<40;i++){const kk=P(g6,i*.02,.25);if(kk<=0)continue;person66(330+(i%10)*140,300+Math.floor(i/10)*105,.62,i%3===0?'#6FA8FF':'#8ab4ff',{alpha:kk});}
    {const q=K('g6',0);if(q>=0)stampBox('내년 지원 인원 16만 명',960,750,P(q,0,.1)*2,{s:56,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('뉴시스 2026.12.22 — 3대 민생 프로젝트 추진방안(2027 경제정책방향): 내년 청년일자리도약장려금 지원 규모 청년 16만 명으로 확대');
  }},
  /* ── 예시 카페 ── */
  shop:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5');
    if(s2<0){
      text('예시 카페 · 직원 다섯 명 + 청년 한 명',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      cafe66(470,540,1.0,{alpha:P(a,0,.3)});
      for(let i=0;i<5;i++)person66(900+i*130,470,1,['#6FA8FF','#35E08A','#ff8a3d','#b98cff','#FFC531'][i],{apron:true,alpha:P(a,.2+i*.08,.3)});
      if(T>FR('s1',.45)){const k=E.back(P(T,FR('s1',.45),.4));person66(1220,640,1.2*k+.001,'#ff6b9a',{apron:true,star:true,label:'주말 줄 · 오전 오픈',ls:30,lc:C.gold});}
      srcLine('예시 가정 — 직원 다섯 명(고용보험)인 카페가 청년 한 명을 정규직 주 40시간으로 더 뽑는다');
      return;}
    text(s5<0?'청년 한 명 · 한 달 계산':'지원금 60만 원을 넣으면?',960,160,{f:'D',s:56,c:C.gold,alpha:P(s2,0,.3),max:1800});
    person66(300,520,1.5,'#ff6b9a',{apron:true,star:true,alpha:P(s2,0,.3)});
    const X0=560,WW=1100,MX=240;
    {const q=K('s2',0);text('월급 (1만 700원 × 209시간)',X0,300,{a:'left',f:'D',s:34,alpha:P(s2,0,.3)});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,330,WW,90,12);ctx.fill();
      if(q>=0){hbar66(X0,330,WW*WAGE/MX,90,CRED,P(q,0,.5));text('223만 6,300',X0+WW*WAGE/MX-24,375,{a:'right',f:'D',s:44,alpha:P(q,.3,.3)});}}
    if(s3>=0){const q=K('s3',0);text('더 벌어 오는 몫 (매출 − 재료 · 예시)',X0,480,{a:'left',f:'D',s:34,alpha:P(s3,0,.3),max:1000});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,510,WW,90,12);ctx.fill();
      if(q>=0){hbar66(X0,510,WW*MOK/MX,90,CGRN,P(q,0,.5));text('190만',X0+WW*MOK/MX-24,555,{a:'right',f:'D',s:44,c:C.ink,alpha:P(q,.3,.3)});}}
    if(L('s3b')>=0&&s4<0)pill('주말 줄 줄이기 · 아침 한 시간 일찍 열기 = 늘어난 매출 (예시)',1110,720,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(L('s3b'),0,.3)});
    if(s4>=0){const k=P(s4,0,.4);ctx.save();ctx.globalAlpha*=k;ctx.fillStyle='rgba(255,77,77,.35)';rr(X0+WW*MOK/MX,505,WW*(WAGE-MOK)/MX,100,8);ctx.fill();ctx.restore();
      stampBox('한 달 −33만 원',1260,720,P(s4,.3,.1)*2,{s:54,c:CRED,bg:'rgba(40,10,10,1)'});}
    if(s5>=0){text('?',1660,720,{f:'D',s:110,c:C.gold,alpha:P(s5,0,.3)});bill66(1500,720,1.2,'60만',P(s5,.2,.3));}
    srcLine('2027 최저임금 시간급 1만 700원(최저임금위원회) × 주 40시간 · 주휴 포함 209시간 = 2,236,300원 · 더 벌어 오는 몫 190만 원은 예시 가정');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='223.6 − 60 =';bigS='163.6';}
    else if(typed){const parts=typed.split('−');bigS=parts[parts.length-1]||'0';if(parts.length>1)small=parts.slice(0,-1).join(' − ')+' −';}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('월급 − 지원금 = 가게가 내는 돈 (만 원)',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4'),c5=L('c5');
    if(c2>=0){const q=K('c2',0);rowBox(1320,310,980,'가게가 내는 돈',q>=0?'163만 6,300':'?',q>=0?CGRN:C.gold,{vs:52,h:110,alpha:P(c2,0,.3)});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,440,980,'지원금이 덮는 몫',q>=0?'월급의 26.8%':'?',q>=0?CY:C.gold,{vs:50,h:110,alpha:P(c3,0,.3)});}
    if(c4>=0){const q=K('c4',0);rowBox(1320,570,980,'190만 − 163만 6,300',q>=0?'+26만 3,700':'?',q>=0?CGRN:C.gold,{vs:52,h:110,alpha:P(c4,0,.3)});
      if(q>=0&&T>FR('c4',.75))text('1년이면 +316만 원',1320,660,{f:'D',s:36,c:CGRN,alpha:P(T,FR('c4',.75),.3)});}
    if(c5>=0)stampBox('−33만 → +26만',1320,770,P(c5,.3,.1)*2,{s:56,c:C.gold,bg:'rgba(40,30,0,.95)'});
    text('예시 계산 (python3): 10,700 × 209 = 2,236,300 · − 600,000 = 1,636,300 · 600,000 나누기 2,236,300 = 26.8% · 1,900,000 − 1,636,300 = 263,700 · × 12 = 3,164,400',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 첫 여섯 달의 통장 ── */
  cash:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6');
    text(m6<0?'지원금이 들어오는 날 · 6 · 9 · 12개월째':'장부는 +26만 · 통장은 반년 마이너스',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const cw=110,X=300;
    months66(X,230,cw,12,P(a,0,.8),{col:m=>PAY66[m]?'rgba(53,224,138,.55)':'rgba(255,255,255,.14)'});
    if(K('m1',0)>=0)[6,9,12].forEach((m,i)=>bill66(X+(m-.5)*cw,330,.8,PAY66[m]+'만',P(K('m1',0),i*.2,.3)));
    // 꺾은선 (0 ~ 12개월)
    let up=0;
    if(m2>=0)up=Math.min(5.999,lerp(0,6,P(m2,0,2.2)));
    if(m4>=0&&K('m4',0)>=0)up=6+lerp(0,.001,1);
    if(m5>=0)up=6+lerp(0,6,P(m5,0,2.4));
    const g=chart66(300,410,1320,360,m2>=0?up:0,{n:12,step:3,min:-250,max:350});
    if(m2>=0&&m4<0){const q=K('m2',0);rowBox(1380,470,560,'여섯 달 월급',q>=0?'1,341만':'?',CRED,{vs:44,h:90,alpha:P(m2,0,.3)});}
    if(m3>=0&&m4<0){const q=K('m3',0);rowBox(1380,580,560,'벌어 온 몫','1,140만',CGRN,{vs:44,h:90,alpha:P(m3,0,.3)});if(q>=0)text('−201만',g.xm(6)-30,g.yv(-201.8)-34,{a:'right',f:'D',s:44,c:CRED,alpha:P(q,0,.3)});}
    if(m4>=0){const q=K('m4',0);if(q>=0){ctx.save();ctx.globalAlpha*=P(q,0,.3);arr66(g.xm(6)+40,g.yv(-190),g.xm(6)+40,g.yv(150),CGRN,6);ctx.restore();text('+360만',g.xm(6)+60,g.yv(0),{a:'left',f:'D',s:40,c:CGRN,alpha:P(q,0,.3)});
      if(T>FR('m4',.7))text('+158만',g.xm(6)-20,g.yv(158)-40,{a:'right',f:'D',s:38,c:'#fff',alpha:P(T,FR('m4',.7),.3)});}}
    if(m5>=0){const q=K('m5',0);if(q>=0)text('+316만',g.xm(12)-30,g.yv(316)+4,{a:'right',f:'D',s:46,c:CGRN,alpha:P(q,0,.3)});}
    if(L('m5b')>=0&&m6<0)pill('신청 뒤 서류 심사 → 실제 입금은 더 늦을 수 있다',1180,700,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(L('m5b'),0,.3)});
    if(m6>=0){const k=KE('m6',.6);if(k>=0)stampBox('통장으로는 반년 동안 마이너스',1180,700,k,{s:46,c:CRED,bg:'rgba(40,10,10,1)'});}
    srcLine('2026 안내문 — 채용자 6개월 근속 후 온라인 지원금 신청 (6 · 9 · 12개월차) · 예시 계산: 2,236,300 × 6 = 13,417,800 · 190만 × 6 = 1,140만 · 차이 −2,017,800 · 신청 뒤 심사 기간은 뺐다');
  }},
  /* ── 여섯 달 문턱 ── */
  door:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d6=L('d6');
    if(d4<0){
      text('6개월 미만에 그만두면',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const cw=200,X=360;
      months66(X,240,cw,6,P(a,0,.6),{h:80,ns:36,col:m=>m===6?'rgba(53,224,138,.55)':'rgba(255,255,255,.14)'});
      text('6개월 = 문턱',X+5.5*cw,360,{f:'D',s:34,c:CGRN,alpha:P(a,.5,.3)});
      const q2=K('d2',0);
      const pm=d2>=0?Math.min(4.5,lerp(0,4.5,P(d2,0,1.5))):0;
      person66(X+pm*cw+cw/2,540,1.3,'#ff6b9a',{apron:true,star:true,alpha:P(a,.3,.3)});
      if(d2>=0&&q2>=0){ctx.save();ctx.globalAlpha*=P(q2,0,.3);arr66(X+4.5*cw+80,540,X+4.5*cw+240,540,CRED,8);ctx.restore();
        text('다섯 달 만에 퇴사',X+4.5*cw+260,540,{a:'left',f:'D',s:30,c:CRED,alpha:P(q2,0,.3),max:250});stampBox('지원금 0원',1420,720,P(q2,.2,.1)*2,{s:64,c:CRED,bg:'rgba(40,10,10,1)'});}
      if(T>FR('d2',0)&&L('d3')<0)pill('일한 달만큼 나눠 주지도 않는다 (월할 지급 안 됨)',700,720,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('d2',0),.3)});
      if(d3>=0){rowBox(640,660,740,'다섯 달 월급','1,118만',CRED,{vs:44,h:90,alpha:P(d3,0,.3)});const q=K('d3',0);rowBox(640,770,740,'벌어 온 몫과의 차이',q>=0?'−168만':'?',q>=0?CRED:C.gold,{vs:44,h:90,alpha:P(d3,.3,.3)});}
      srcLine('2026 안내문 — 6개월 미만 퇴사 및 인위적 감원 = 지원금 전부 지급 불가 (월할 지급 안 됨) · 예시 계산: 2,236,300 × 5 = 11,181,500 · (190만 − 2,236,300) × 5 = −1,681,500');
      return;}
    if(d5<0){
      text('청년이 첫 직장을 그만둔 이유',960,160,{f:'D',s:56,c:C.gold,alpha:P(d4,0,.3)});
      const q=K('d4',0);const X0=420,WW=1200;
      text('근로 여건 불만족 (보수 · 근로 시간 등)',X0,330,{a:'left',f:'D',s:40,alpha:P(d4,0,.3),max:1200});
      ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,370,WW,110,14);ctx.fill();if(q>=0){hbar66(X0,370,WW*.444,110,CORG,P(q,0,.6));text('44.4% · 1위',X0+WW*.444+24,425,{a:'left',f:'D',s:56,c:CORG,alpha:P(q,.3,.3)});}
      if(T>FR('d4',.6))pill('첫 직장 평균 근속 1년 6.8개월',960,640,{s:40,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('d4',.6),.3)});
      srcLine('뉴시스 2026.7.23 — 국가데이터처 2026년 5월 경제활동인구조사 청년층 부가조사: 첫 직장을 그만둔 이유 보수 · 근로시간 등 근로여건 불만족 44.4% 1위 · 첫 직장 평균 근속기간 1년 6.8개월');
      return;}
    text(d6<0?'지원받는 동안 다른 직원을 내보내면':'지원금 = 여섯 달을 버틴 뒤에 받는 돈',960,160,{f:'D',s:54,c:C.gold,alpha:P(d5,0,.3),max:1800});
    const q=K('d5',0);
    for(let i=0;i<5;i++){const gone=i===1&&T>FR('d5',.25);person66(330+i*150,450,1,['#6FA8FF','#35E08A','#ff8a3d','#b98cff','#FFC531'][i],{apron:true,alpha:gone?.18:1});if(gone){ctx.save();ctx.globalAlpha*=P(T,FR('d5',.25),.3);ctx.strokeStyle=CRED;ctx.lineWidth=12;const cx=330+i*150;line(cx-40,390,cx+40,470);line(cx+40,390,cx-40,470);ctx.restore();}}
    for(let i=0;i<2;i++){person66(1250+i*170,450,1.1,'#ff6b9a',{apron:true,star:true});bill66(1250+i*170,600,.9,'60만',q>=0?1-P(q,0,.4)*.8:1);}
    if(q>=0&&d6<0)stampBox('뽑은 청년 모두 지원 중단',1340,720,P(q,0,.1)*2,{s:44,c:CRED,bg:'rgba(40,10,10,1)'});
    if(d6>=0){const k=KE('d6',.6);if(k>=0)stampBox('뽑는 날이 아니라 · 여섯 달 뒤',960,730,k,{s:50,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('2026 안내문 — 지원금 신청 단계: 인위적 감원이 있을 경우 모든 채용자 지원금 중단 · 6개월 미만 퇴사 = 전부 지급 불가');
  }},
  /* ── 13개월째 (어두운 장) ── */
  cliff:{draw(){
    const a=L('n1'),n2=L('n2'),n3=L('n3'),n4=L('n4'),n5=L('n5'),n6=L('n6'),n7=L('n7');
    if(n2<0){
      text('지원금은 다 받았는데 · 왜 손해?',960,170,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3),max:1800});
      cafe66(820,560,1.0,{alpha:P(a,0,.3)});text('?',1400,460,{f:'D',s:170,c:C.gold,alpha:P(a,.4,.3)});
      return;}
    text(n5<0?'같은 사람 · 같은 시간 · 한 달 남는 돈':'첫해 vs 둘째 해',960,160,{f:'D',s:54,c:C.gold,alpha:P(n2,0,.3),max:1800});
    const cw=56,X=288,Y0=470,SC=4.2;
    months66(X,240,cw,24,P(n2,0,.8),{h:44,ns:20,col:m=>m<=12?'rgba(53,224,138,.45)':(n3>=0?'rgba(255,77,77,.45)':'rgba(255,255,255,.12)')});
    {const q=K('n2',0);if(q>=0){ctx.save();ctx.globalAlpha*=P(q,0,.3);ctx.strokeStyle=C.gold;ctx.lineWidth=6;rr(X+12*cw-4,230,cw+8,64,10);ctx.stroke();ctx.restore();text('13개월째',X+12.5*cw,320,{f:'D',s:34,c:C.gold,alpha:P(q,0,.3)});}}
    ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=3;line(X,Y0,X+24*cw,Y0);
    for(let m=1;m<=24;m++){const v=m<=12?MOK-(WAGE-SUB):MOK-WAGE;if(m>12&&n3<0)continue;const k=m<=12?P(n2,m*.03,.3):P(n3,(m-12)*.04,.3);vbar66(X+(m-.5)*cw,Y0,cw-12,v*SC,v>=0?CGRN:CRED,k);}
    if(n2>=0&&n5<0)text('+26만 3,700 × 12',X+6*cw,Y0-130,{f:'D',s:36,c:CGRN,alpha:P(n2,.6,.3)});
    if(n3>=0&&n5<0){const q=K('n3',0);rowBox(X+18*cw,Y0+230,640,'가게가 내는 돈',q>=0?'163만 → 223만':'163만 → ?',CRED,{vs:40,h:90,alpha:P(n3,0,.3)});}
    if(n4>=0&&n5<0){const q=K('n4',0);if(q>=0)text('−33만 6,300 × 12',X+18*cw,Y0-40,{f:'D',s:36,c:CRED,alpha:P(q,0,.3)});if(T>FR('n4',.6))stampBox('한 달 60만 원이 사라진다',X+6*cw,Y0+250,P(T,FR('n4',.6),.1)*2,{s:44,c:CRED,bg:'rgba(40,10,10,1)'});}
    if(n5>=0){const k=P(n5,0,.3);rowBox(X+6*cw,Y0+200,620,'첫해','+316만',CGRN,{vs:48,h:100,alpha:k});const q=K('n5',0);rowBox(X+18*cw,Y0+200,620,'둘째 해',q>=0?'−403만':'?',q>=0?CRED:C.gold,{vs:48,h:100,alpha:k});}
    if(n6>=0&&n7<0){const q=K('n6',0);if(q>=0)stampBox('2년 −87만 원',960,Y0+300,P(q,0,.1)*2,{s:56,c:CRED,bg:'rgba(40,10,10,1)'});}
    if(n7>=0){const k=KE('n7',.6);if(k>=0)stampBox('남는 사람이 아니라 · 첫해만 남아 보인 사람',960,Y0+300,k,{s:44,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 (python3) — 첫해 1,900,000 − 1,636,300 = 263,700 × 12 = 3,164,400 · 둘째 해 1,900,000 − 2,236,300 = −336,300 × 12 = −4,035,600 · 2년 −871,200원');
  }},
  /* ── 몇 달을 함께 일하느냐 ── */
  tenure:{draw(){
    const a=L('t1'),t2=L('t2'),t3=L('t3'),t4=L('t4'),t5=L('t5'),t6=L('t6'),t7=L('t7'),t8=L('t8');
    if(t5<0){
      text('통장 그래프 · 2년',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const up=a>=0?lerp(0,24,P(a,.3,Math.max(1,(CT('t3')-CT('t1'))-.6))):0;
      const g=chart66(300,240,1320,500,up,{n:24,step:6,min:-250,max:350});
      if(t2>=0){text('꼭대기 +316만',g.xm(12),g.yv(316)-40,{f:'D',s:36,c:CGRN,alpha:P(t2,0,.3)});const q=K('t2',0);if(q>=0){const xz=g.xm(21.4);ctx.save();ctx.globalAlpha*=P(q,0,.3);ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(xz,g.yv(0),16,0,7);ctx.fill();ctx.restore();text('21.4개월 = 0',xz,g.yv(0)+60,{f:'D',s:36,c:C.gold,alpha:P(q,0,.3)});}
        if(T>FR('t2',.85))text('24개월 −87만',g.xm(24)-10,g.yv(-87)+56,{a:'right',f:'D',s:34,c:CRED,alpha:P(T,FR('t2',.85),.3)});}
      if(L('t2b')>=0&&t3<0)pill('1년째가 가장 넉넉하고 · 그 뒤로 매달 −33만',960,820,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(L('t2b'),0,.3)});
      if(t3>=0){const x=g.xm(18.8),q=K('t3',0);dashedV(x,240,740,CBL,4);text(q>=0?'평균 근속 1년 6.8개월':'평균 근속 ?',x-14,715,{a:'right',f:'D',s:34,c:CBL,alpha:P(t3,0,.3)});}
      if(t4>=0){const q=K('t4',0),x=g.xm(18.8);if(q>=0){ctx.fillStyle=CBL;ctx.beginPath();ctx.arc(x,g.yv(87.8),14,0,7);ctx.fill();text('+87만',x-24,g.yv(87.8)+44,{a:'right',f:'D',s:44,c:CBL,alpha:P(q,0,.3)});}
        if(T>FR('t4',.5))pill('평균만큼이면 +87만 · 2년을 채우면 −87만',960,820,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('t4',.5),.3)});}
      srcLine('예시 카페 누적 (python3) — 6개월째 +360만 · 9 · 12개월째 +180만 · 12개월 +3,164,400 · 0이 되는 날 720만 나누기 336,300 = 21.4개월 · 18.8개월 +877,560 · 첫 직장 평균 근속 1년 6.8개월 = 뉴시스 2026.7.23');
      return;}
    if(t7<0){
      text('가게의 지원 vs 청년의 근속 지원 (2027 발표)',960,160,{f:'D',s:50,c:C.gold,alpha:P(t5,0,.3),max:1800});
      const cw=56,X=288;
      text('가게',X-20,330,{a:'right',f:'D',s:36,alpha:P(t5,0,.3)});text('청년',X-20,480,{a:'right',f:'D',s:36,alpha:P(t5,0,.3)});
      months66(X,240,cw,24,P(t5,0,.6),{h:40,ns:20});
      ctx.fillStyle='rgba(255,255,255,.08)';rr(X,300,24*cw,60,10);ctx.fill();hbar66(X,300,12*cw,60,CGRN,P(t5,.2,.5));text('월 60만 · 12개월',X+6*cw,331,{f:'D',s:30,c:C.ink,alpha:P(t5,.4,.3)});
      {const q=K('t5',0);ctx.fillStyle='rgba(255,255,255,.08)';rr(X,450,24*cw,60,10);ctx.fill();if(q>=0){hbar66(X,450,24*cw,60,CBL,P(q,0,.6));text('수도권 청년 2년 480만 (비수도권 최대 1,800만)',X+12*cw,481,{f:'D',s:30,c:C.ink,alpha:P(q,.3,.3),max:1300});}}
      if(t6>=0){ctx.save();ctx.globalAlpha*=P(t6,0,.3);ctx.strokeStyle=CRED;ctx.lineWidth=5;ctx.setLineDash([12,10]);line(X+12*cw,280,X+12*cw,540);ctx.setLineDash([]);ctx.restore();
        text('12개월에 끝',X+12*cw,580,{f:'D',s:34,c:CRED,alpha:P(t6,0,.3)});const q=K('t6',0);if(q>=0)stampBox('가게 계산도 2년으로',960,740,P(q,0,.1)*2,{s:56,c:C.gold,bg:'rgba(40,30,0,1)'});}
      srcLine('뉴시스 2026.12.22 · SBS Biz 2026.9.1 — 청년 근속지원금 대상을 수도권까지 확대: 수도권 청년 2년간 480만 원 · 비수도권 최대 1,800만 원 (정부 발표 · 세부 지급 시점은 지침 확인)');
      return;}
    text('본전이 되려면 · 한 달에 벌어 와야 할 몫',960,160,{f:'D',s:52,c:C.gold,alpha:P(t7,0,.3),max:1800});
    const X0=620,WW=1100,MX=240,rows=[['1년만',163.6,t7,0,'163.6만'],['2년',193.6,t7,K('t7',0),'193.6만'],['3년',203.6,t7,FR('t7',.85)<=T?1:-1,'203.6만'],['지원 없이 (오래)',223.6,t8,K('t8',0),'223.6만']];
    rows.forEach(([l,v,t0,q,lab],i)=>{if(t0<0)return;const y=260+i*120;text(l,X0-30,y+40,{a:'right',f:'D',s:40,alpha:P(t0,0,.3),max:400});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,80,10);ctx.fill();
      const show=i===0||q>=0;hbar66(X0,y,WW*v/MX,80,i===3?CRED:CY,show?P(i===0?t0:q,0,.5):0);text(show?lab:'?',X0+WW*v/MX+20,y+40,{a:'left',f:'D',s:40,c:show?(i===3?CRED:CY):C.gold,alpha:P(t0,0,.3)});});
    {ctx.save();ctx.globalAlpha*=P(t7,.2,.3);ctx.strokeStyle=CGRN;ctx.setLineDash([12,10]);ctx.lineWidth=4;const x=X0+WW*MOK/MX;line(x,250,x,720);ctx.setLineDash([]);ctx.restore();text('예시 몫 190만',X0+WW*MOK/MX,228,{f:'D',s:30,c:CGRN,alpha:P(t7,.2,.3)});}
    if(t8>=0){const k=KE('t8',.6);if(k>=0)stampBox('지원 없이도 남는가',960,780,k,{s:52,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 — 본전 몫 = 월급 2,236,300 − 720만 나누기 함께 일한 달: 12개월 1,636,300 · 24개월 1,936,300 · 36개월 2,036,300 · 지원 없이 2,236,300원');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5'),k6=L('k6');
    text('가정을 바꾸면 · 한 달 몫에 따라 2년 합계',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=1060,SC=640/873,rows=[['몫 170만',-567.1,k2,K('k2',0),'−567만'],['몫 190만 (기준)',-87.1,a,1,'−87만'],['몫 210만',392.9,k3,K('k3',0),'+393만'],['몫 230만',872.9,k4,K('k4',0),'+873만']];
    ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(X0,240,X0,720);
    rows.forEach(([l,v,t0,q,lab],i)=>{if(t0<0)return;const y=260+i*112;text(l,300,y+38,{a:'left',f:'D',s:36,alpha:P(t0,0,.3),max:330});
      if(q>=0){const w=Math.abs(v)*SC,col=v>0?CGRN:CRED,k=P(i===1?t0:q,0,.5);if(v>0)hbar66(X0,y,w,76,col,k);else{const ww=w*E.out(Math.min(1,k));ctx.fillStyle=col;rr(X0-ww,y,Math.max(6,ww),76,10);ctx.fill();}
        text(lab,v>0?Math.min(X0+w+20,1700):X0-w-20,y+38,{a:v>0?'left':'right',f:'D',s:38,c:col,alpha:P(i===1?t0:q,.3,.3)});}
      else text('?',X0+40,y+38,{a:'left',f:'D',s:40,c:C.gold,alpha:P(t0,0,.3)});});
    if(k3>=0&&K('k3',0)>=0&&k4<0)pill('몫 20만 원 차이 × 24개월 = 480만 원',X0-260,780,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(K('k3',0),.5,.3)});
    if(L('k4b')>=0&&k5<0){const q=K('k4b',0);pill(q>=0?'2026 시급 1만 320원이면 · 월급 215만 6,880 · 지원 27.8% · 본전 몫 −8만':'2026 시급 1만 320원이면?',960,780,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(L('k4b'),0,.3)});}
    else if(k4>=0&&k5<0&&K('k4',0)>=0)pill('230만이면 지원이 끝나도 한 달 +6만 · 지원금은 덤',X0-260,780,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(K('k4',0),.3,.3)});
    if(k5>=0&&k6<0)group(960,790,1,0,P(k5,0,.3),()=>{panel(-760,-48,1520,96,{bg:'rgba(6,13,32,1)',bd:C.dim});text('뺀 것: 4대 보험 사장님 몫 · 퇴직금 → 넣으면 월급 쪽이 커지고 본전 몫도 올라간다',0,6,{f:'D',s:32,max:1460});});
    if(k6>=0){const k=KE('k6',.7);if(k>=0)stampBox('지원은 1년 720만 · 그 뒤 월급은 가게 혼자',960,792,k,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 (python3) — 2년 합계 = (몫 − 2,236,300) × 24 + 7,200,000: 170만 −5,671,200 · 190만 −871,200 · 210만 +3,928,800 · 230만 +8,728,800');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('뽑기 전에 볼 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','직원 수','고용보험 다섯 명 이상인지','아니면 예외 업종인지'],['q3','벌어 올 몫','늘어날 매출 − 재료비','월급과 나란히'],['q4','첫 여섯 달 월급','지원금 없이 먼저 낼 돈','예시: 1,341만'],
      ['q5','13개월째 장부','지원금 칸을 지운 한 달','예시: −33만'],['q6','함께 일할 기간','1년 · 2년 · 그보다 길게','본전 몫이 달라진다']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('월급 220만 · 벌어 오는 몫 200만 · 지원금 60만 × 12',0,-250,{f:'D',s:42,max:1540});
      text('2년 뒤와 3년 뒤엔 얼마가 남을까?',0,-160,{f:'D',s:50,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('매달 −20만 · 지원금 +720만',0,-50,{f:'D',s:46,alpha:P(b,0,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('2년 −480 + 720 = +240만',0,80,{f:'D',s:56,c:CGRN,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('3년 −720 + 720 = 0원',0,200,{f:'D',s:56,c:C.gold,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('z1'),c=KE('z4',.8);
    if(c<0){
      text('청년 채용 지원금 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      cafe66(330,520,.7,{alpha:P(a,0,.3)});
      const b=L('z2'),b2=L('z3');
      const rows=[['1년 · 매달 60만 원','720만',CGRN,b,.2],['예시 카페 1년째 한 달','−33만 → +26만',CY,b,3],['첫 여섯 달 통장','−201만',CRED,b2,.2],['5개월 퇴사 · 지원금','0원',CRED,b2,2.4],['13개월째 · 2년 합계','−33만 · −87만',CRED,b2,4.2]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,270+i*118,1240,l,v,col,{alpha:kk,ls:32,vs:38,h:96});});
    }else{
      cafe66(700,460,.85,{});person66(1180,520,1.4,'#ff6b9a',{apron:true,star:true});
      stampBox('월급 할인이 아니라 · 첫해만 빌려 쓰는 할인',960,770,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('z5');if(e>=0&&L('z6')<0)pill('제도 = 2026 안내문 · 정부 발표 · 카페 = 예시 · 4대 보험 · 퇴직금 제외 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z6');if(f>=0&&L('z7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 지원금 60만 원을 빼고도 뽑으시겠어요?',0,4,{s:36,w:900,c:C.ink,max:1060});});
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
