/* ════════════════════════════════════════════════════════════════════
   장면 (LF.67 동네 횟집 계산서 — 12월 첫째 주 노량진 양식 광어 2만 5,300원(+17.1%) · 방어 1만 5,100원(−43.2%, 1년 전 2만 6,600원)
         · 1년 전 방어가 5,000원 비쌈 → 올해 1만 200원 쌈 · 1만 5,200원 반대로 · 11월 초 방어 2만 1,685원(+23.8%)
         · 예시 횟집 광어회 5만 원 · 회 500g · 수율 40%(원물 1.25kg) · 곁들임 5,000 · 600접시 · 고정비 700만
         · 광어 집 몫 1만 8,000 → 1만 3,375(−25.7%) · 한 달 380 → 102.5만(−73%) · 반반 집 192.5 → 485만 · 방어 집 5 → 867.5만
         · 본전 광어 2만 6,667원 vs 12월 둘째 주 2만 5,900원 · 몫 지키는 값 5만 4,625원(+9.25%) · 손잡이 수율 35 · 45% · 대방어 2만 3,000 · 손님 −10%)
   원문: 헤럴드경제 미주판 2026.12.15(수협노량진수산 자료 인용) · 위키트리 2026.12.16 · 2026.12.21
   예시: 접시 값 · 회 무게 · 수율 · 곁들임 · 접시 수 · 고정비 · 경락가 = 매입가(실제는 유통 몫이 더 붙음)
   중심 그림: 광어(납작한 몸 · 한쪽 눈) · 방어(유선형 · 노란 줄) · 회 접시(흰 살 / 붉은 살) · 횟집 가게(수조) · 메뉴판 · 가격표 두 장.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['2','5','3','0','0','×','1','.','2','5','='];   // 25300 × 1.25 = 31625 (원)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CGRY='#8a93a6';
const CGW='#f2e6d0', CBW='#e8737a';   // 광어 살 · 방어 살
function fmw(v){return Math.round(v).toLocaleString('ko-KR');}

/* 광어 — 납작한 몸, 위쪽에 두 눈, 둘레 지느러미 */
function flounder67(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{
  ctx.fillStyle='#7a5a3a';ctx.beginPath();ctx.ellipse(0,0,150,78,0,0,7);ctx.fill();
  ctx.fillStyle='#a07a52';ctx.beginPath();ctx.ellipse(0,0,128,60,0,0,7);ctx.fill();
  ctx.fillStyle='#8a6a46';ctx.beginPath();ctx.moveTo(130,0);ctx.lineTo(200,-46);ctx.lineTo(200,46);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(90,60,35,.55)';[[-40,-20,10],[10,18,12],[50,-14,9],[-70,22,8],[80,20,7],[-10,-34,7]].forEach(([a,b,r])=>{ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill();});
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-100,-22,11,0,7);ctx.arc(-80,-34,11,0,7);ctx.fill();
  ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-100,-22,5.5,0,7);ctx.arc(-80,-34,5.5,0,7);ctx.fill();
  if(o.label)text(o.label,0,o.ly||118,{f:'D',s:o.ls||40,c:o.lc||'#fff',max:360});});}
/* 방어 — 유선형, 짙은 파랑 등 · 은빛 배 · 노란 줄 · 갈라진 꼬리 */
function yellowtail67(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{
  ctx.fillStyle='#2d4f86';ctx.beginPath();ctx.moveTo(-170,0);ctx.quadraticCurveTo(-60,-70,120,-18);ctx.lineTo(150,0);ctx.lineTo(120,18);ctx.quadraticCurveTo(-60,70,-170,0);ctx.closePath();ctx.fill();
  ctx.fillStyle='#dfe6ee';ctx.beginPath();ctx.moveTo(-168,4);ctx.quadraticCurveTo(-60,64,120,18);ctx.lineTo(140,6);ctx.quadraticCurveTo(-40,26,-168,4);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#f3c632';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-150,-2);ctx.quadraticCurveTo(-30,-12,140,0);ctx.stroke();
  ctx.fillStyle='#2d4f86';ctx.beginPath();ctx.moveTo(140,0);ctx.lineTo(205,-52);ctx.lineTo(180,0);ctx.lineTo(205,52);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-130,-8,10,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-130,-8,5,0,7);ctx.fill();
  if(o.label)text(o.label,0,o.ly||100,{f:'D',s:o.ls||40,c:o.lc||'#fff',max:360});});}
/* 회 접시 — b = 방어 비율(0 ~ 1) */
function plate67(x,y,s,b=0,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#e9eef5';ctx.beginPath();ctx.ellipse(0,0,210,120,0,0,7);ctx.fill();ctx.strokeStyle='#2d5a9a';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(0,0,196,108,0,0,7);ctx.stroke();
  ctx.fillStyle='#4fa86a';for(let i=0;i<6;i++){ctx.beginPath();ctx.ellipse(-120+i*48,-50,26,12,-.4,0,7);ctx.fill();}
  const n=12;for(let i=0;i<n;i++){const isB=i>=Math.round(n*(1-b));const a=-.9+i/(n-1)*1.8,px=Math.sin(a)*120,py=Math.cos(a)*-10+20;
    ctx.save();ctx.translate(px,py);ctx.rotate(a*.6);ctx.fillStyle=isB?CBW:CGW;rr(-16,-44,32,88,12);ctx.fill();ctx.fillStyle=isB?'rgba(255,255,255,.35)':'rgba(255,190,170,.45)';rr(-16,-44,10,88,6);ctx.fill();ctx.restore();}
  if(o.label)text(o.label,0,o.ly||170,{f:'D',s:o.ls||40,c:o.lc||'#fff',max:440});});}
/* 횟집 가게 — 간판 · 수조 · 문 */
function shop67(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#203048';rr(-260,-150,520,300,10);ctx.fill();
  ctx.fillStyle='#16233a';rr(-230,-240,460,72,12);ctx.fill();ctx.strokeStyle='#6FA8FF';ctx.lineWidth=4;rr(-230,-240,460,72,12);ctx.stroke();text(o.name||'바다 횟집',0,-203,{f:'D',s:44,c:'#bfe0ff',max:420});
  const g=ctx.createLinearGradient(0,-110,0,60);g.addColorStop(0,'#5fb7e8');g.addColorStop(1,'#1f6aa0');ctx.fillStyle=g;rr(-230,-110,300,170,8);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=4;rr(-230,-110,300,170,8);ctx.stroke();
  const tt=(typeof T==='number'?T:0);
  for(let i=0;i<3;i++){const fx=-180+((tt*30+i*90)%240),fy=-60+i*42;ctx.fillStyle=i===1?'#2d4f86':'#a07a52';ctx.beginPath();ctx.ellipse(fx,fy,26,i===1?10:15,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(fx+24,fy);ctx.lineTo(fx+40,fy-10);ctx.lineTo(fx+40,fy+10);ctx.closePath();ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(-200+i*60,-90+((tt*40+i*30)%140),4,0,7);ctx.fill();}
  ctx.fillStyle='#0f1726';rr(100,-90,120,240,6);ctx.fill();ctx.fillStyle='rgba(255,225,160,.85)';rr(110,-80,100,110,4);ctx.fill();
  if(o.label)text(o.label,0,200,{f:'D',s:o.ls||40,c:o.lc||'#fff',max:620});});}
/* 메뉴판 — rows: [[이름, 값], …] */
function menu67(x,y,s,rows,o={}){const hw=o.hw||250;group(x,y,s,o.rot||0,o.alpha??1,()=>{const h=110+rows.length*78;
  ctx.fillStyle='#2b1f17';rr(-hw,-h/2,hw*2,h,18);ctx.fill();ctx.strokeStyle='#c9a46a';ctx.lineWidth=8;rr(-hw,-h/2,hw*2,h,18);ctx.stroke();
  text(o.title||'메뉴',0,-h/2+52,{f:'D',s:44,c:'#ffe3a8'});
  rows.forEach(([n,v,c],i)=>{const yy=-h/2+130+i*78;text(n,-hw+40,yy,{a:'left',f:'D',s:40,c:'#fff',max:hw-20});text(v,hw-40,yy,{a:'right',f:'D',s:44,c:c||CY,max:hw-60});});});}
/* 가격표 카드 */
function tag67(x,y,s,name,now,prev,col,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{panel(-230,-150,460,300,{bg:'rgba(6,13,32,1)',bd:col,lw:6});
  text(name,0,-100,{f:'D',s:44,c:'#fff'});text(now,0,-10,{f:'D',s:84,c:col,max:420});if(prev)text(prev,0,90,{s:30,w:800,c:C.dim,max:420});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.56});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.4});});}
function vbar67(x,yb,w,h,col,k=1){if(k<=0)return;const hh=h*E.out(Math.min(1,k));ctx.fillStyle=col;if(hh>=0)rr(x-w/2,yb-hh,w,Math.max(4,hh),8);else rr(x-w/2,yb,w,Math.max(4,-hh),8);ctx.fill();}
function arr67(x1,y1,x2,y2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const a=Math.atan2(y2-y1,x2-x1);line(x1,y1,x2-22*Math.cos(a),y2-22*Math.sin(a));ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-30*Math.cos(a)+18*Math.sin(a),y2-30*Math.sin(a)-18*Math.cos(a));ctx.lineTo(x2-30*Math.cos(a)-18*Math.sin(a),y2-30*Math.sin(a)+18*Math.cos(a));ctx.closePath();ctx.fill();}
/* 5만 원 접시 쪼개기 막대: 원물 · 곁들임 · 몫 (가로, 길이 1000 = 5만 원) */
function split67(x,y,raw,k=1,o={}){const Wd=o.w||1000,u=Wd/50000,h=o.h||96;const seg=[[raw,o.rc||CRED,o.rl||'생선'],[5000,CGRY,'곁들임'],[50000-raw-5000,CGRN,'몫']];let cx=x;
  seg.forEach(([v,col,l],i)=>{const kk=P(k,i*.25,.4);if(kk<=0){cx+=v*u;return;}const ww=v*u*E.out(kk);ctx.fillStyle=col;rr(cx,y,Math.max(4,ww-4),h,10);ctx.fill();
    if(kk>.6&&v*u>110){text(l,cx+v*u/2,y+h*.32,{f:'D',s:28,c:i===2?C.ink:'#fff',max:v*u-16});text(fmw(v),cx+v*u/2,y+h*.7,{f:'D',s:34,c:i===2?C.ink:'#fff',max:v*u-16});}cx+=v*u;});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1');
      text('12월 첫째 주 · 노량진 평균 경락가 (1kg)',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      flounder67(520,400,1.2,{alpha:P(a,0,.3)});yellowtail67(1400,400,1.2,{alpha:P(a,.3,.3)});
      if(T>FR('o1',.4))text('양식 광어 2만 5,300원',520,600,{f:'D',s:64,c:CRED,alpha:P(T,FR('o1',.4),.3)});
      if(T>FR('o1',.75))text('방어 1만 5,100원',1400,600,{f:'D',s:64,c:CGRN,alpha:P(T,FR('o1',.75),.3)});
      srcLine('헤럴드경제 미주판 2026.12.15 (수협노량진수산 자료 인용) — 11.30 ~ 12.5 노량진수산시장 국내산 방어 ㎏당 평균 경락가 1만 5,100원 · 양식 광어 2만 5,300원');
    }else if(T<CT('o4')){
      const o2=L('o2'),o3=L('o3'),q0=K('o2',0),q1=K('o3',0);
      if(o3<0){
        text('1년 전 같은 주 → 올해',960,160,{f:'D',s:58,c:C.gold,alpha:P(o2,0,.3)});
        group(560,470,1,0,P(o2,0,.3),()=>{panel(-380,-190,760,380,{bd:CGRY,bg:'rgba(20,24,34,1)'});text('1년 전',0,-130,{f:'D',s:44,c:C.dim});text('방어가 5,000원 비쌌다',0,-30,{f:'D',s:54,max:700});text('광어 2만 1,600 · 방어 2만 6,600',0,70,{s:32,w:800,c:C.dim});});
        group(1360,470,1,0,P(o2,.3,.3),()=>{panel(-380,-190,760,380,{bd:CGRN,bg:'rgba(8,40,24,1)'});text('올해',0,-130,{f:'D',s:44,c:C.dim});text(q0>=0?'방어가 1만 200원 싸다':'방어가 ?',0,-30,{f:'D',s:54,c:q0>=0?CGRN:C.gold,max:700});text('광어 2만 5,300 · 방어 1만 5,100',0,70,{s:32,w:800,c:C.dim});});
        if(T>FR('o2',.8))stampBox('순위가 뒤집혔다',960,790,T-FR('o2',.8),{s:56,c:C.gold,bg:'rgba(40,30,0,1)'});
        srcLine('1년 전 양식 광어 2만 1,600원 = 2만 6,600 − 5,000 (기사 \'지난해 이맘때 방어가 5,000원 비쌌다\'로 역산)');
      }else{
        text('같은 겨울 · 예시 횟집 두 곳의 한 달 남는 돈',960,160,{f:'D',s:54,c:C.gold,alpha:P(o3,0,.3),max:1800});
        group(560,480,1,0,P(o3,0,.3),()=>{panel(-380,-200,760,400,{bd:CRED,bg:'rgba(40,10,10,1)'});plate67(0,-80,.7,0);text('광어회만',0,40,{f:'D',s:44});text(q1>=0?'380만 → 102만':'380만 → ?',0,130,{f:'D',s:66,c:q1>=0?CRED:C.gold});});
        if(T>FR('o3',.65))group(1360,480,1,0,P(T,FR('o3',.65),.3),()=>{panel(-380,-200,760,400,{bd:CGRN,bg:'rgba(8,40,24,1)'});plate67(0,-80,.7,.5);text('광어 · 방어 반반',0,40,{f:'D',s:44});text('오히려 늘었다',0,130,{f:'D',s:66,c:CGRN});});
        srcLine('예시 계산 (python3) — 광어회 한 접시 5만 원 · 회 500g · 수율 40% · 곁들임 5,000원 · 한 달 600접시 · 고정비 700만 원 · 경락가를 매입가로 씀');
      }
    }else if(T<CT('o5')){
      const o4=L('o4');
      text('그럼 모둠회가 정답?',960,170,{f:'D',s:66,c:C.gold,alpha:P(o4,0,.3)});
      plate67(560,500,1.1,.5,{alpha:P(o4,0,.3)});
      if(T>FR('o4',.3))group(1340,500,1,0,P(T,FR('o4',.3),.3),()=>{panel(-360,-140,720,280,{bd:CGRY,bg:'rgba(20,24,34,1)'});text('1년 전엔',0,-60,{f:'D',s:46,c:C.dim});text('반반 집이 더 적게 남았다',0,40,{f:'D',s:52,c:CRED,max:680});});
      if(T>FR('o4',.7))pill('답은 4장에서',960,800,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o4',.7),.3)});
    }else{
      const k9=L('o5'),k10=L('o6'),q=K('o5',0);
      text('메뉴판을 짜기 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o5',.55)){['1kg 값','한 접시 쪼개기','한 달 장부','반반 모둠','메뉴판 값'].forEach((s,i)=>pill(s,250+i*355,320,{s:30,bg:i===3?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o5',0):FR('o5',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['생선값 = 수협 노량진수산 자료 인용 보도','가게 숫자 = 예시','창업 권유 아님'].forEach((s,i)=>{const k=P(k10,.4+i*1.4,.3);if(k>0)pill(s,i===0?480:i===1?1080:1510,790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o7');
    text('동네 횟집 계산서',960,200,{f:'D',s:110,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('2만 5,300 · 1만 5,100 · 3만 1,625 · 73% · 192만',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    shop67(560,640,.85,{alpha:P(a,.1,.3)});
    plate67(1060,700,.8,.5,{alpha:P(a,.2,.3)});
    drawMascot(1520,660,.6,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 1kg 값이 뒤집혔다 ── */
  price:{draw(){
    const p1=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5');
    if(p3<0){
      text('12월 첫째 주 · 노량진 평균 경락가 (1kg)',960,160,{f:'D',s:54,c:C.gold,alpha:P(p1,0,.3),max:1800});
      flounder67(520,330,.95,{alpha:P(p1,0,.3)});
      {const q=K('p1',0);tag67(520,620,1,'양식 광어',q>=0?'2만 5,300원':'?',T>FR('p1',.8)?'1년 전보다 +17.1%':'',q>=0?CRED:C.gold,{alpha:P(p1,.1,.3)});}
      if(p2>=0){yellowtail67(1400,330,.95,{alpha:P(p2,0,.3)});const q=K('p2',0);tag67(1400,620,1,'국내산 방어',q>=0?'1만 5,100원':'?',T>FR('p2',.6)?'1년 전 2만 6,600원 · −43.2%':'',q>=0?CGRN:C.gold,{alpha:P(p2,0,.3)});}
      srcLine('헤럴드경제 미주판 2026.12.15 · 위키트리 2026.12.16 — 수협노량진수산: 양식 광어 2만 5,300원(전년 동기 +17.1%) · 국내산 방어 1만 5,100원(전년 같은 기간 2만 6,600원, −43.2%)');
      return;}
    if(p4<0){
      text('두 생선의 1kg 값 · 1년 사이',960,160,{f:'D',s:56,c:C.gold,alpha:P(p3,0,.3)});
      const X0=420,X1=1300,yv=v=>800-(v-10000)/20000*540;
      ctx.strokeStyle='rgba(255,255,255,.15)';ctx.lineWidth=2;[10000,15000,20000,25000,30000].forEach(v=>{line(X0-40,yv(v),X1+40,yv(v));text((v/10000)+'만',X0-70,yv(v),{a:'right',s:22,w:800,c:C.dim});});
      text('1년 전 12월 첫째 주',X0,840,{s:26,w:800,c:C.dim});text('올해 12월 첫째 주',X1,840,{s:26,w:800,c:C.dim});
      const k=E.io(P(p3,.2,1.4));
      const ln=(a,b,col,nm)=>{ctx.strokeStyle=col;ctx.lineWidth=10;line(X0,yv(a),lerp(X0,X1,k),yv(lerp(a,b,k)));ctx.fillStyle=col;ctx.beginPath();ctx.arc(X0,yv(a),14,0,7);ctx.fill();if(k>=1){ctx.beginPath();ctx.arc(X1,yv(b),14,0,7);ctx.fill();}
        text(fmw(a),X0+30,a>b?yv(a)-34:yv(a)+36,{a:'left',f:'D',s:36,c:col});if(k>=1)text(nm+' '+fmw(b),X1+34,yv(b),{a:'left',f:'D',s:40,c:col});};
      ln(21600,25300,CRED,'광어');ln(26600,15100,CGRN,'방어');
      if(k>=1){const q=K('p3',0);dashedV(X0,yv(26600),yv(21600),C.gold,4);dashedV(X1,yv(25300),yv(15100),C.gold,4);
        text('+5,000',X0+24,(yv(26600)+yv(21600))/2,{a:'left',f:'D',s:34,c:C.gold});text('−1만 200',X1-24,(yv(25300)+yv(15100))/2,{a:'right',f:'D',s:34,c:C.gold});
        if(q>=0)stampBox('1만 5,200원 반대로',1500,300,P(q,0,.1)*2,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});}
      srcLine('같은 기사: 지난해 이맘때 방어는 양식 광어보다 ㎏당 5,000원 비쌌지만 올해는 1만 200원 저렴 · 1년 전 광어 2만 1,600원은 2만 6,600 − 5,000 으로 역산');
      return;}
    if(p5<0){
      text('방어 · 한 달 사이에도',960,160,{f:'D',s:56,c:C.gold,alpha:P(p4,0,.3)});
      yellowtail67(960,330,.9,{alpha:P(p4,0,.3)});
      {const q=K('p4',0);tag67(600,630,1,'11월 3 ~ 10일',q>=0?'2만 1,685원':'2만 1,685원',q>=0?'1년 전보다 +23.8%':'',CRED,{alpha:P(p4,.2,.3)});}
      if(T>FR('p4',.5)){const k=P(T,FR('p4',.5),.4);ctx.save();ctx.globalAlpha*=k;arr67(860,630,1060,630,C.gold);ctx.restore();tag67(1320,630,1,'12월 첫째 주','1만 5,100원','한 달 만에 −30.4%',CGRN,{alpha:k});}
      srcLine('헤럴드경제 미주판 2026.12.15 (파이낸셜뉴스 인용) — 11월 3 ~ 10일 노량진 방어 평균 경락가 ㎏당 2만 1,685원, 전년 동기보다 23.8% 상승 · 한 달 변화는 python3 계산');
      return;}
    text('같은 무게를 살 때',960,160,{f:'D',s:56,c:C.gold,alpha:P(p5,0,.3)});
    flounder67(560,360,.9,{alpha:P(p5,0,.3)});yellowtail67(1360,360,.9,{alpha:P(p5,0,.3)});
    vbar67(560,800,220,25300/25300*300,CRED,P(p5,.2,.6));vbar67(1360,800,220,15100/25300*300,CGRN,P(p5,.3,.6));
    if(P(p5,.6,.3)>0){text('2만 5,300',560,470,{f:'D',s:48,c:CRED,alpha:P(p5,.6,.3)});text('1만 5,100',1360,590,{f:'D',s:48,c:CGRN,alpha:P(p5,.6,.3)});}
    {const q=K('p5',0);if(q>=0)stampBox('방어가 약 40% 덜 든다',960,470,P(q,0,.1)*2,{s:50,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('같은 기사 — 현재 경락가격 기준으로 같은 무게의 원물을 확보하는 데 드는 비용은 방어가 양식 광어보다 약 40% 적다 (1 − 15,100 나누기 25,300 = 40.3%)');
  }},
  /* ── 예시 횟집 ── */
  shop:{draw(){
    const s1=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6');
    if(s2<0){
      text('예시 횟집',960,160,{f:'D',s:60,c:C.gold,alpha:P(s1,0,.3)});
      shop67(560,540,1.05,{alpha:P(s1,0,.3)});
      const q=K('s1',0);menu67(1340,520,1,[['광어회 한 접시',q>=0?'5만 원':'?'],['매운탕','포함']],{title:'메뉴판',hw:320,alpha:P(s1,.3,.3)});
      srcLine('예시 가정 — 광어회만 파는 동네 횟집 · 한 접시 5만 원');
      return;}
    if(s4<0){
      text('한 접시에 들어가는 것',960,160,{f:'D',s:58,c:C.gold,alpha:P(s2,0,.3)});
      flounder67(430,380,1,{alpha:P(s2,0,.3),label:'원물 1.25kg',ly:120});
      if(T>FR('s2',.35)){const k=P(T,FR('s2',.35),.4);ctx.save();ctx.globalAlpha*=k;arr67(680,380,880,380,C.gold);ctx.restore();
        text(K('s2',0)>=0?'회로 뜨는 살 40%':'회로 뜨는 살 ?',780,320,{f:'D',s:34,c:C.gold,alpha:k});}
      if(T>FR('s2',.2))plate67(1180,400,.95,0,{alpha:P(T,FR('s2',.2),.3),label:'회 500g',ly:170});
      if(s3>=0){const q=K('s3',0);group(1580,400,1,0,P(s3,0,.3),()=>{panel(-170,-140,340,280,{bd:CGRY,bg:'rgba(20,24,34,1)'});text('곁들임',0,-80,{f:'D',s:40});text('채소 · 쌈 · 밑반찬',0,-20,{s:26,w:800,c:C.dim});text('매운탕 재료',0,20,{s:26,w:800,c:C.dim});text(q>=0?'5,000원':'?',0,85,{f:'D',s:56,c:q>=0?'#fff':C.gold});});}
      pill('500g 나누기 0.4 = 원물 1.25kg',760,720,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('s2',.75),.3)*(T>FR('s2',.75)?1:0)});
      srcLine('예시 가정 — 한 접시 회 500g · 수율(원물에서 회로 뜨는 살) 40% · 곁들임 5,000원');
      return;}
    if(s5<0){
      text('경락가 = 매입가로 본다 (예시)',960,160,{f:'D',s:56,c:C.gold,alpha:P(s4,0,.3)});
      const st=[['노량진 경매','경락가',CBL],['중도매인 · 유통','+ 유통 몫',CGRY],['횟집','실제 매입가',CORG]];
      st.forEach(([a,b,col],i)=>{const k=P(s4,i*.4,.3);if(k<=0)return;group(400+i*560,450,1,0,k,()=>{panel(-220,-120,440,240,{bd:col,bg:'rgba(6,13,32,1)'});text(a,0,-40,{f:'D',s:44,max:400});text(b,0,40,{f:'D',s:40,c:col});});if(i<2&&k>=1){arr67(630+i*560,450,730+i*560,450,'rgba(255,255,255,.6)',6);}});
      if(T>FR('s4',.55))pill('이 영상은 오르내림만 보려고 경락가를 그대로 넣는다',960,700,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('s4',.55),.3)});
      srcLine('예시 가정 — 실제 횟집 매입가는 경락가에 중도매인 · 운송 등 유통 몫이 더 붙는다 · 비율 변화를 보려고 경락가를 그대로 씀');
      return;}
    text('1년 전 · 광어 1kg 2만 1,600원',960,160,{f:'D',s:56,c:C.gold,alpha:P(s5,0,.3)});
    plate67(960,370,.9,0,{alpha:P(s5,0,.3)});
    text('광어회 한 접시 5만 원',960,540,{f:'D',s:40,alpha:P(s5,.1,.3)});
    split67(460,590,27000,P(s5,.4,1.2));
    {const q=K('s5',0);if(q>=0)text('한 접시 몫 1만 8,000원',960,760,{f:'D',s:56,c:CGRN,alpha:P(q,0,.3)});}
    if(s6>=0)text('올해 값을 넣으면?',960,820,{f:'D',s:44,c:C.gold,alpha:P(s6,0,.3)});
    srcLine('예시 계산 (python3) — 21,600 × 1.25 = 27,000 · 50,000 − 27,000 − 5,000 = 18,000원');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='25300 × 1.25 =';bigS='31625';}
    else if(typed){const parts=typed.split('×');bigS=parts[parts.length-1]||'0';if(parts.length>1)small=parts.slice(0,-1).join(' × ')+' ×';}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:84,f:'D',c:done?'#a12020':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('올해 광어 1kg × 1.25kg = 한 접시 원물',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4'),c5=L('c5');
    if(c2>=0){const q=K('c2',0);rowBox(1320,300,980,'한 접시 원물',q>=0?'3만 1,625원':'?',q>=0?CRED:C.gold,{vs:52,h:100,alpha:P(c2,0,.3)});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,420,980,'접시 값에서 생선 몫',q>=0?'54% → 63%':'54% → ?',q>=0?CY:C.gold,{vs:50,h:100,alpha:P(c3,0,.3)});}
    if(c4>=0){const q=K('c4',0);rowBox(1320,540,980,'한 접시 몫',q>=0?'1만 3,375원':'?',q>=0?CRED:C.gold,{vs:52,h:100,alpha:P(c4,0,.3)});
      if(q>=0&&T>FR('c4',.7))text('1년 전 1만 8,000원보다 −4,625원',1320,620,{f:'D',s:34,c:CRED,alpha:P(T,FR('c4',.7),.3)});}
    if(c5>=0){const q=K('c5',0);rowBox(1320,700,980,'광어 값 +17.1% →',q>=0?'몫 −25.7%':'몫 ?',q>=0?CRED:C.gold,{vs:52,h:100,alpha:P(c5,0,.3)});
      if(q>=0)stampBox('17.1% 가 25.7% 로',1320,800,P(q,.2,.1)*2,{s:44,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    text('예시 계산 (python3): 25,300 × 1.25 = 31,625 · 27,000 나누기 50,000 = 54% · 31,625 나누기 50,000 = 63.25% · 50,000 − 31,625 − 5,000 = 13,375 · 13,375 나누기 18,000 − 1 = −25.7%',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 한 달 장부 (어두운 장) ── */
  lever:{draw(){
    const l1=L('l1'),l2=L('l2'),l3=L('l3'),l4=L('l4'),l5=L('l5'),l6=L('l6'),l7=L('l7');
    if(l3<0){
      text('한 달 · 600접시와 고정비',960,160,{f:'D',s:56,c:C.gold,alpha:P(l1,0,.3)});
      const q=K('l1',0);
      for(let i=0;i<25;i++){const k=P(l1,.3+i*.05,.25);if(k<=0)continue;const x=330+(i%5)*120,y=300+Math.floor(i/5)*100;group(x,y,.26,0,k,()=>plate67(0,0,1,0));}
      text(q>=0?'하루 24접시 × 25일 = 600접시':'하루 24접시 × 25일 = ?',570,820,{f:'D',s:40,c:q>=0?C.gold:'#fff',alpha:P(l1,0,.3),max:760});
      if(l2>=0){const q2=K('l2',0);group(1400,500,1,0,P(l2,0,.3),()=>{panel(-330,-230,660,460,{bd:CRED,bg:'rgba(40,10,10,1)'});text('고정비 (예시)',0,-170,{f:'D',s:44,c:C.dim});
        ['월세','직원 월급','수조 전기 · 가스'].forEach((s,i)=>text(s,0,-90+i*60,{f:'D',s:38}));text(q2>=0?'한 달 700만 원':'한 달 ?',0,150,{f:'D',s:64,c:q2>=0?CRED:C.gold});});}
      srcLine('예시 가정 — 하루 24접시 · 한 달 25일 영업 = 600접시 · 고정비(월세 · 직원 · 수조 전기 등) 한 달 700만 원');
      return;}
    if(l5<0){
      text('광어만 파는 집 · 한 달 장부',960,160,{f:'D',s:56,c:C.gold,alpha:P(l3,0,.3)});
      const yb=800,sc=380/1100,bars=[[l3,'1년 전',1080,380,K('l3',0)],[l4,'올해',802.5,102.5,K('l4',0)]];
      bars.forEach(([t0,nm,gross,net,q],i)=>{if(t0<0)return;const x=620+i*680;
        vbar67(x-110,yb,180,gross*sc,'rgba(255,255,255,.25)',P(t0,0,.6));text('접시 몫 '+(gross===1080?'1,080만':'802.5만'),x-110,yb-gross*sc-30,{f:'D',s:32,alpha:P(t0,.4,.3)});
        vbar67(x+110,yb,180,700*sc,'rgba(255,77,77,.55)',P(t0,.3,.6));text('고정비 700만',x+110,yb-700*sc-30,{f:'D',s:32,c:'#ff9a9a',alpha:P(t0,.6,.3)});
        text(nm,x,yb+40,{f:'D',s:40,c:C.dim});
        group(x,300,1,0,P(t0,.8,.3),()=>{panel(-230,-62,460,124,{bg:'rgba(6,13,32,1)',bd:i?CRED:CGRN});text(q>=0?(i?'102만 5,000원':'380만 원'):'?',0,6,{f:'D',s:56,c:q>=0?(i?CRED:CGRN):C.gold});});});
      srcLine('예시 계산 (python3) — 18,000 × 600 = 1,080만 − 700만 = 380만 · 13,375 × 600 = 802만 5,000 − 700만 = 102만 5,000원');
      return;}
    if(l7<0){
      text('그대로인 것 · 줄어든 것',960,160,{f:'D',s:56,c:C.gold,alpha:P(l5,0,.3)});
      ['손님 수 600접시','메뉴판 값 5만 원','고정비 700만 원'].forEach((s,i)=>{const k=P(l5,i*.4,.3);if(k<=0)return;checkMark(330,300+i*110,30,CGRN,k);text(s,380,300+i*110,{a:'left',f:'D',s:44,alpha:k});text('그대로',900,300+i*110,{a:'left',f:'D',s:40,c:CGRN,alpha:k});});
      {const q=K('l5',0);group(1420,410,1,0,P(l5,.2,.3),()=>{panel(-330,-170,660,340,{bd:CRED,bg:'rgba(40,10,10,1)'});text('남는 돈',0,-90,{f:'D',s:44,c:C.dim});text(q>=0?'−73%':'?',0,30,{f:'D',s:130,c:q>=0?CRED:C.gold});});}
      if(l6>=0)pill('고정비는 생선값이 올라도 안 줄어든다 → 줄어든 접시 몫이 그대로 사장님 몫에서',960,720,{s:30,bg:'rgba(255,255,255,.94)',alpha:P(l6,0,.3)});
      srcLine('예시 계산 (python3) — 102만 5,000 나누기 380만 − 1 = −73.0%');
      return;}
    text('장부 아래로 내려갈수록 커진다',960,160,{f:'D',s:56,c:C.gold,alpha:P(l7,0,.3)});
    const st=[['광어 1kg 값','+17.1%',CY,280],['한 접시 몫','−25.7%',CORG,420],['한 달 남는 돈','−73%',CRED,730]];
    st.forEach(([nm,v,col,w],i)=>{const k=P(l7,i*.5,.4);if(k<=0)return;const y=320+i*150;text(nm,560,y,{a:'right',f:'D',s:44,alpha:k});ctx.fillStyle=col;rr(600,y-45,w*E.out(k),90,12);ctx.fill();text(v,620+w*E.out(k),y,{a:'left',f:'D',s:54,c:col,alpha:k});});
    {const q=K('l7',0);if(q>=0)stampBox('원재료 값은 장부 아래에서 커진다',960,790,P(q,.3,.1)*2,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 — 막대 길이는 비율의 크기(부호 무시) · 고정비가 그대로면 몫이 줄어든 만큼 남는 돈에서 빠진다');
  }},
  /* ── 반반 모둠집 ── */
  mix:{draw(){
    const m1=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6'),m7=L('m7'),m8=L('m8');
    if(m4<0){
      text('같은 골목 · 반반 모둠집',960,160,{f:'D',s:56,c:C.gold,alpha:P(m1,0,.3)});
      shop67(420,440,.75,{alpha:P(m1,0,.3),name:'광어 횟집'});shop67(1500,440,.75,{alpha:P(m1,.2,.3),name:'모둠 횟집'});
      if(T>FR('m1',.5))['5만 원 · 500g · 600접시'].forEach(s=>pill(s,960,250,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('m1',.5),.3)}));
      plate67(960,460,.85,.5,{alpha:P(m1,.3,.3),label:'광어 반 · 방어 반',ly:160});
      if(m2>=0){const q=K('m2',0);rowBox(960,750,1000,'올해 두 생선 평균 1kg',q>=0?'2만 200원':'?',q>=0?CGRN:C.gold,{alpha:P(m2,0,.3),vs:48});
        if(T>FR('m2',.6))text('원물 2만 5,250원 · 한 접시 몫 1만 9,750원',960,825,{f:'D',s:34,c:CGRN,alpha:P(T,FR('m2',.6),.3)});}
      if(m3>=0){const q=K('m3',0);group(1500,630,1,0,P(m3,0,.3),()=>{panel(-260,-62,520,124,{bg:'rgba(8,40,24,1)',bd:CGRN});text(q>=0?'한 달 485만 원':'한 달 ?',0,6,{f:'D',s:52,c:q>=0?CGRN:C.gold});});
        group(420,630,1,0,P(m3,.4,.3),()=>{panel(-260,-62,520,124,{bg:'rgba(40,10,10,1)',bd:CRED});text('한 달 102.5만',0,6,{f:'D',s:52,c:CRED});});}
      srcLine('예시 계산 (python3) — (25,300 + 15,100) 나누기 2 = 20,200 · × 1.25 = 25,250 · 50,000 − 25,250 − 5,000 = 19,750 · × 600 − 700만 = 485만');
      return;}
    if(m7<0){
      text('두 해 · 세 집의 한 달 남는 돈',960,160,{f:'D',s:56,c:C.gold,alpha:P(m4,0,.3)});
      const yb=640,sc=400/900,shops=[['광어 집',380,102.5,CRED,0],['반반 집',192.5,485,CY,.5],['방어 집',5,867.5,CBL,1]];
      shops.forEach(([nm,a,b,col,mx],i)=>{const show=i<2||m6>=0;if(!show)return;const t0=i<2?m4:m6;const x=380+i*580;
        plate67(x,yb+70,.3,mx,{alpha:P(t0,0,.3)});text(nm,x,yb+135,{f:'D',s:38,alpha:P(t0,0,.3)});
        const k0=i===2?P(m6,.1,.5):P(m4,.1,.5),k1=i===2?(K('m6',0)>=0?P(T,FR('m6',.6),.5):0):P(m4,.6,.5);
        vbar67(x-80,yb,130,a*sc,'rgba(160,170,190,.75)',k0);if(k0>.5)text((a%1?a:fmw(a))+'만',x-80,yb-a*sc-28,{f:'D',s:30,c:'#cfd6e4'});
        vbar67(x+80,yb,130,b*sc,col,k1);if(k1>.5)text((b%1?b:fmw(b))+'만',x+80,yb-b*sc-28,{f:'D',s:32,c:col});});
      text('회색 = 1년 전 · 색 = 올해',1500,250,{f:'D',s:30,c:C.dim,alpha:P(m4,.3,.3)});
      if(m5>=0){const q=K('m5',0);if(q>=0)stampBox('순위가 통째로 뒤집혔다',820,300,P(q,0,.1)*2,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});}
      srcLine('예시 계산 (python3) — 1년 전 반반 (21,600 + 26,600) 나누기 2 = 24,100 · 원물 30,125 · 몫 14,875 × 600 − 700만 = 192만 5,000 · 방어 집 1년 전 33,250 → 5만 · 올해 18,875 → 867만 5,000');
      return;}
    text('가장 나쁜 해만 골라 보면',960,160,{f:'D',s:56,c:C.gold,alpha:P(m7,0,.3)});
    const worst=[['광어 집','102.5만','올해',CRED,0],['방어 집','5만','1년 전',CBL,1],['반반 집','192.5만','1년 전',CGRN,.5]];
    worst.forEach(([nm,v,yr,col,mx],i)=>{const k=P(m7,.2+i*.5,.3);if(k<=0)return;const x=400+i*560;
      group(x,440,1,0,k,()=>{panel(-240,-200,480,400,{bd:col,bg:'rgba(6,13,32,1)',lw:i===2?8:4});plate67(0,-90,.5,mx);text(nm,0,20,{f:'D',s:44});text(v,0,100,{f:'D',s:62,c:col});text('('+yr+')',0,160,{s:26,w:800,c:C.dim});});});
    {const q=KE('m8',.45);if(q>=0)stampBox('대박 메뉴가 아니라 · 가장 나쁜 해를 덜 나쁘게',960,790,q,{s:44,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 — 두 생선 값이 반대로 움직이면 반반 접시의 원물값은 두 값의 평균이라 한쪽이 다른 쪽을 메운다');
  }},
  /* ── 왜 뒤집혔나 ── */
  why:{draw(){
    const w1=L('w1'),w2=L('w2'),w3=L('w3'),w4=L('w4'),w5=L('w5'),w6=L('w6'),w7=L('w7');
    if(w2<0){
      text('두 생선이 오는 길',960,160,{f:'D',s:58,c:C.gold,alpha:P(w1,0,.3)});
      group(560,480,1,0,P(w1,0,.3),()=>{panel(-360,-220,720,440,{bd:CRED,bg:'rgba(6,13,32,1)'});flounder67(0,-60,.9);text('광어 = 양식장',0,130,{f:'D',s:50,c:CRED});});
      group(1360,480,1,0,P(w1,.3,.3),()=>{panel(-360,-220,720,440,{bd:CBL,bg:'rgba(6,13,32,1)'});yellowtail67(0,-60,.9);text('방어 = 바다에서 잡는다',0,130,{f:'D',s:50,c:CBL,max:660});});
      return;}
    if(w4<0){
      text('광어 · 양식장의 여름',960,160,{f:'D',s:56,c:C.gold,alpha:P(w2,0,.3)});
      {const q=K('w2',0);for(let i=0;i<54;i++){const k=P(w2,.1+i*.015,.25);if(k<=0)continue;const x=300+(i%9)*82,y=300+Math.floor(i/9)*70;ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=q>=0?'rgba(255,77,77,.75)':'rgba(95,183,232,.75)';rr(x-34,y-24,68,48,8);ctx.fill();ctx.restore();}
        text('제주 양식장 54곳',630,740,{f:'D',s:40,alpha:P(w2,.3,.3)});
        group(1400,380,1,0,P(w2,.3,.3),()=>{panel(-330,-120,660,240,{bd:CRED,bg:'rgba(40,10,10,1)'});text('올여름 고수온 폐사',0,-50,{f:'D',s:40,c:C.dim});text(q>=0?'광어 117만 마리':'?',0,40,{f:'D',s:66,c:q>=0?CRED:C.gold});});
        if(T>FR('w2',.7))text('2024 ~ 2026 세 해 518만 5,000마리',1400,560,{f:'D',s:38,c:'#ff9a9a',alpha:P(T,FR('w2',.7),.3)});}
      if(w3>=0){const q=K('w3',0);group(1400,700,1,0,P(w3,0,.3),()=>{panel(-330,-90,660,180,{bd:CORG,bg:'rgba(6,13,32,1)'});text('제주 10월 광어 출하',0,-35,{f:'D',s:36,c:C.dim});text(q>=0?'2,316t → 1,561t (−32.6%)':'2,316t → ?',0,40,{f:'D',s:44,c:q>=0?CORG:C.gold,max:620});});}
      srcLine('헤럴드경제 미주판 2026.12.15 · 위키트리 2026.12.21 (제주특별자치도 자료) — 올여름 고수온 양식장 54곳 광어 117만 마리 폐사 · 3년간 518만 5,000마리 · 10월 출하 1,561t(전년 2,316t)');
      return;}
    if(w6<0){
      text('방어 · 동해안의 겨울',960,160,{f:'D',s:56,c:C.gold,alpha:P(w4,0,.3)});
      {const q=K('w4',0);const yb=760,sc=430/4600;
        vbar67(560,yb,200,4508/1.66*sc,'rgba(160,170,190,.75)',P(w4,.2,.6));text('1년 전',560,yb+40,{f:'D',s:34,c:C.dim});text('약 2,716t',560,yb-4508/1.66*sc-30,{f:'D',s:30,c:'#cfd6e4',alpha:P(w4,.6,.3)});
        vbar67(860,yb,200,4508*sc,CBL,P(w4,.4,.6));text('올해',860,yb+40,{f:'D',s:34,c:C.dim});text('4,508t',860,yb-4508*sc-30,{f:'D',s:36,c:CBL,alpha:P(w4,.8,.3)});
        if(q>=0)stampBox('어획량 +66%',600,280,P(q,0,.1)*2,{s:50,c:CGRN,bg:'rgba(8,40,24,1)'});
        for(let i=0;i<4;i++)yellowtail67(1380+(i%2)*200,330+i*120,.45,{alpha:P(w4,.3+i*.1,.3),rot:-.05});}
      if(w5>=0)pill('강원 주변 바다 5년 +1.1도 · 방어가 오가는 바다가 고성까지',1300,800,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(w5,0,.3)});
      srcLine('헤럴드경제 미주판 2026.12.15 (강원특별자치도 주간 어획동향 · 국립수산과학원) — 12월 8일까지 강원 동해안 방어 누적 어획 4,508t(전년 같은 기간 +66%) · 1년 전 값은 4,508 나누기 1.66 으로 역산');
      return;}
    if(w7<0){
      text('한 생선의 값을 정하는 것',960,160,{f:'D',s:56,c:C.gold,alpha:P(w6,0,.3)});
      ['수온','양식장','그해의 바다'].forEach((s,i)=>{const k=E.back(P(w6,.2+i*.3,.4));if(k<=0)return;group(480+i*480,420,k,0,1,()=>{panel(-200,-110,400,220,{bd:CBL,bg:'rgba(6,13,32,1)'});text(s,0,4,{f:'D',s:60,c:CBL});});});
      if(T>FR('w6',.5)){const k=P(T,FR('w6',.5),.3);shop67(960,700,.5,{alpha:k*.6});ctx.save();ctx.globalAlpha*=k;ctx.strokeStyle=CRED;ctx.lineWidth=16;ctx.lineCap='round';line(900,630,1020,750);line(1020,630,900,750);ctx.restore();text('횟집이 정하지 않는다',960,820,{f:'D',s:40,c:CRED,alpha:k});}
      return;}
    text('12월 · 광어 산지가격은 벌써',960,160,{f:'D',s:56,c:C.gold,alpha:P(w7,0,.3)});
    flounder67(960,330,.8,{alpha:P(w7,0,.3)});
    tag67(620,640,1,'11월 제주 산지','2만 4,494원','',CGRY,{alpha:P(w7,.1,.3)});
    if(T>FR('w7',.35)){const k=P(T,FR('w7',.35),.3);ctx.save();ctx.globalAlpha*=k;arr67(880,640,1040,640,CGRN);ctx.restore();const q=K('w7',0);tag67(1300,640,1,'12월 제주 산지','2만 3,000원',q>=0?'전달보다 −6.1%':'',CGRN,{alpha:k});}
    srcLine('위키트리 2026.12.21 (헤럴드경제 인용) — 12월 제주산 광어 산지가격 ㎏당 2만 3,000원(전달 2만 4,494원, −6.1%) · 완도산 2만 1,000원(−14.4%) · 산지가는 경락가와 다른 집계');
  }},
  /* ── 메뉴판 값 ── */
  menu:{draw(){
    const n1=L('n1'),n2=L('n2'),n3=L('n3'),n4=L('n4'),n5=L('n5'),n6=L('n6'),n7=L('n7');
    if(n4<0){
      text('광어 집 · 남는 돈 0원이 되는 광어 값',960,160,{f:'D',s:54,c:C.gold,alpha:P(n1,0,.3),max:1800});
      const X0=300,X1=1620,xv=v=>X0+(v-20000)/10000*(X1-X0),Y=520;
      ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=6;line(X0,Y,X1,Y);
      [20000,22000,24000,26000,28000,30000].forEach(v=>{ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(xv(v)-2,Y-14,4,28);text((v/10000)+'만',xv(v),Y+44,{s:24,w:800,c:C.dim});});
      if(n1>=0&&n2<0){text('?',960,380,{f:'D',s:150,c:C.gold,alpha:P(n1,.3,.3)});}
      const mk=(v,lab,col,up,a)=>{if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col;ctx.beginPath();ctx.arc(xv(v),Y,16,0,7);ctx.fill();ctx.restore();text(lab,xv(v),up?Y-70:Y+110,{f:'D',s:34,c:col,alpha:a,max:460});};
      mk(21600,'1년 전 2만 1,600','#cfd6e4',false,P(n1,.3,.3));mk(25300,'12월 첫째 주 2만 5,300',CRED,true,P(n1,.6,.3));
      if(n2>=0){const q=K('n2',0);if(T>FR('n2',.15))pill('고정비 700만 나누기 600접시 = 한 접시 1만 1,667원은 남아야',960,245,{s:32,bg:'rgba(255,255,255,.94)',alpha:P(T,FR('n2',.15),.3)});
        if(q>=0){ctx.fillStyle='rgba(255,77,77,.18)';ctx.fillRect(xv(26667),Y-120,X1-xv(26667),240);dashedV(xv(26667),Y-130,Y+130,CRED,6);text('본전 2만 6,667',xv(26667)+40,Y+175,{f:'D',s:40,c:CRED});text('넘으면 적자',xv(28800),Y-90,{f:'D',s:34,c:CRED});}}
      if(n3>=0){mk(25900,'12월 둘째 주 2만 5,900',CORG,false,P(n3,0,.3));const q=K('n3',0);
        if(q>=0){ctx.strokeStyle=C.gold;ctx.lineWidth=6;line(xv(25900),Y-150,xv(26667),Y-150);stampBox('767원 남았다',xv(26280),Y-200,P(q,0,.1)*2,{s:48,c:C.gold,bg:'rgba(40,30,0,1)'});}}
      srcLine('예시 계산 (python3) — (50,000 − 5,000 − 7,000,000 나누기 600) 나누기 1.25 = 26,667원 · 12월 둘째 주 노량진 양식 광어 2만 5,900원(전년 +23.3%, 위키트리 2026.12.21 — 수협노량진수산)');
      return;}
    if(n6<0){
      text('메뉴판 값을 올린다면',960,160,{f:'D',s:56,c:C.gold,alpha:P(n4,0,.3)});
      const q=K('n4',0);
      menu67(560,470,1,[['광어회 한 접시',q>=0?'5만 4,625원':'5만 원',q>=0?CRED:CY]],{title:'메뉴판',hw:340,alpha:P(n4,0,.3)});
      if(q>=0)text('+9.25% (몫 1만 8,000원 지키기)',560,640,{f:'D',s:40,c:CRED,alpha:P(q,0,.3)});
      if(n5>=0){const q5=K('n5',0);group(1380,470,1,0,P(n5,0,.3),()=>{panel(-380,-210,760,420,{bd:CORG,bg:'rgba(6,13,32,1)'});text('음식 · 음료 서비스업 카드 이용금액',0,-140,{f:'D',s:34,c:C.dim,max:700});
        text('11월 둘째 · 셋째 주',0,-70,{f:'D',s:36});text(q5>=0?'1년 전보다 −11.4%':'?',0,30,{f:'D',s:64,c:q5>=0?CORG:C.gold,max:700});text('속보 지표 (나우캐스트)',0,120,{s:26,w:800,c:C.dim});});}
      srcLine('예시 계산 50,000 + 4,625 = 54,625 (+9.25%) · 헤럴드경제 미주판 2026.12.15 — 국가데이터처 나우캐스트: 11월 둘째 · 셋째 주 음식 · 음료 서비스업 신용카드 이용금액 각각 전년 동기 −11.4%');
      return;}
    if(n7<0){
      text('값 대신 \'시가\'',960,160,{f:'D',s:60,c:C.gold,alpha:P(n6,0,.3)});
      menu67(560,480,1,[['광어회','5만 원',CY],['모둠회','시가',CRED],['방어회','시가',CRED]],{title:'메뉴판',alpha:P(n6,0,.3)});
      if(T>FR('n6',.45)){const k=P(T,FR('n6',.45),.4);ctx.save();ctx.globalAlpha*=k;arr67(860,520,1120,520,C.gold);ctx.restore();
        group(1400,500,1,0,k,()=>{ctx.fillStyle='#fffdf6';rr(-230,-200,460,400,12);ctx.fill();text('손님 계산서',0,-150,{f:'D',s:40,c:C.ink});text('생선값이 움직이는 만큼',0,-50,{f:'D',s:32,c:'#3a4256'});text('그날 값으로',0,20,{f:'D',s:44,c:'#d23a3a'});text('위험이 손님 쪽으로',0,120,{f:'D',s:32,c:'#3a4256'});});}
      return;}
    text('광어만 파는 집의 세 갈래',960,160,{f:'D',s:56,c:C.gold,alpha:P(n7,0,.3)});
    const opt=[['값을 올린다','5만 4,625원',CORG,0],['시가로 넘긴다','그날 값',CY,0],['다른 생선을 끼운다','메뉴판에 한 종 더',CGRN,1]];
    opt.forEach(([a,b,col,hi],i)=>{const k=E.back(P(n7,.2+i*.5,.4));if(k<=0)return;group(400+i*560,470,k,0,1,()=>{panel(-250,-180,500,360,{bd:col,bg:'rgba(6,13,32,1)',lw:hi?8:4});text((i+1)+'',0,-110,{f:'D',s:56,c:col});text(a,0,-10,{f:'D',s:44,max:460});text(b,0,80,{f:'D',s:36,c:col,max:460});});});
    {const q=KE('n7',.8);if(q>=0)stampBox('셋째 길 = 메뉴판에 다른 생선',960,780,q,{s:46,c:CGRN,bg:'rgba(8,40,24,1)'});}
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const k1=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5'),k6=L('k6'),k7=L('k7');
    if(k4<0){
      text('손잡이 1 · 수율 (광어 집 · 올해 한 달)',960,160,{f:'D',s:54,c:C.gold,alpha:P(k1,0,.3),max:1800});
      const X0=960,sc=1/1.2,rows=[['수율 35%',-168.6,k2,'−168만'],['수율 40% (기본)',102.5,k1,'+102.5만'],['수율 45%',313.3,k2,'+313만']];
      ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=4;line(X0,260,X0,700);text('0',X0,720,{f:'D',s:28,c:C.dim});
      rows.forEach(([nm,v,t0,lab],i)=>{if(t0<0)return;const y=330+i*150,k=P(t0,i===1?.2:(i===0?.3:1.2),.5);if(k<=0)return;const w=v*sc*E.out(k);
        ctx.fillStyle=v<0?CRED:CGRN;if(w>=0)rr(X0,y-40,Math.max(4,w),80,10);else rr(X0+w,y-40,-w,80,10);ctx.fill();
        text(nm,v<0?X0+30:X0-30,y,{a:v<0?'left':'right',f:'D',s:38});text(lab,v<0?X0+w-24:X0+w+24,y,{a:v<0?'right':'left',f:'D',s:42,c:v<0?CRED:CGRN,alpha:P(k,.6,.3)});});
      if(k3>=0)pill('손질 솜씨 · 생선 크기에 따라 갈린다',960,800,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(k3,0,.3)});
      srcLine('예시 계산 (python3) — 수율 35%: 원물 1.43kg × 25,300 = 36,143 · 몫 8,857 × 600 − 700만 = −168만 6,000 · 45%: 원물 1.11kg · 28,111 · 몫 16,889 → +313만 3,000');
      return;}
    if(k6<0){
      text('손잡이 2 · 반반 집이 대방어를 산다면',960,160,{f:'D',s:54,c:C.gold,alpha:P(k4,0,.3),max:1800});
      yellowtail67(520,380,1.4,{alpha:P(k4,0,.3),label:'8kg 넘는 방어',ly:110});
      if(T>FR('k4',.5))tag67(520,725,.85,'한 유통업체 판매가 (12.15)','2만 3,000원','1kg · 경락 평균 1만 5,100원과 다른 집계',CORG,{alpha:P(T,FR('k4',.5),.3)});
      if(k5>=0){const q=K('k5',0),yb=780,sc=400/500;
        vbar67(1250,yb,200,485*sc,'rgba(53,224,138,.45)',P(k5,0,.5));text('경락 평균',1250,yb+36,{f:'D',s:30,c:C.dim});text('485만',1250,yb-485*sc-28,{f:'D',s:36,c:CGRN});
        vbar67(1560,yb,200,188.75*sc,CORG,q>=0?P(q,0,.5):0);text('대방어 값',1560,yb+36,{f:'D',s:30,c:C.dim});if(q>=0)text('188만',1560,yb-188.75*sc-28,{f:'D',s:40,c:CORG,alpha:P(q,.3,.3)});else text('?',1560,yb-100,{f:'D',s:90,c:C.gold});}
      srcLine('헤럴드경제 미주판 2026.12.15 — 노도시 15일 판매가: 국내산 자연산 방어 8kg 이상 ㎏당 2만 3,000원 · 예시 계산 (25,300 + 23,000) 나누기 2 = 24,150 · 몫 14,812.5 × 600 − 700만 = 188만 7,500');
      return;}
    if(k7<0){
      text('손잡이 3 · 손님이 10% 줄면 (540접시)',960,160,{f:'D',s:54,c:C.gold,alpha:P(k6,0,.3),max:1800});
      const yb=700,sc=400/500,q=K('k6',0);
      [['광어 집',102.5,22.25,CRED,620],['반반 집',485,366.5,CGRN,1300]].forEach(([nm,a,b,col,x],i)=>{
        vbar67(x-100,yb,160,a*sc,'rgba(160,170,190,.6)',P(k6,.1,.5));text('600접시',x-100,yb+36,{f:'D',s:28,c:C.dim});text((a%1?a:fmw(a))+'만',x-100,yb-a*sc-28,{f:'D',s:32,c:'#cfd6e4'});
        const kk=i===0?(q>=0?P(q,0,.5):0):P(T,FR('k6',.7),.5);vbar67(x+100,yb,160,b*sc,col,kk);text('540접시',x+100,yb+36,{f:'D',s:28,c:C.dim});if(kk>.3)text((i?'366만':'22만'),x+100,yb-b*sc-28,{f:'D',s:38,c:col});
        text(nm,x,yb+90,{f:'D',s:40});});
      srcLine('예시 계산 (python3) — 540 × 13,375 − 700만 = 22만 2,500 · 540 × 19,750 − 700만 = 366만 5,000 · 카드 −11.4%(나우캐스트)는 참고, 접시 −10%는 예시');
      return;}
    text('어떤 가정을 넣어도',960,160,{f:'D',s:56,c:C.gold,alpha:P(k7,0,.3)});
    flounder67(560,420,1.1,{alpha:P(k7,0,.3)});menu67(1340,440,.9,[['광어회','5만 원']],{title:'메뉴판',alpha:P(k7,.2,.3)});
    if(T>FR('k7',.35)){ctx.save();ctx.globalAlpha*=P(T,FR('k7',.35),.3);ctx.strokeStyle=C.gold;ctx.lineWidth=10;ctx.setLineDash([20,14]);line(760,430,1080,430);ctx.restore();}
    {const q=K('k7',0);if(q>=0)stampBox('한 종 메뉴판 = 그 생선의 한 해를 통째로',960,760,P(q,0,.1)*2,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});}
  }},
  /* ── 숫자 5가지 ── */
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('메뉴판 짜기 전 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','1kg 값','지난해 · 지난달 흐름까지','예시: 2만 1,600 → 2만 5,300'],['q3','수율','원물에서 회로 뜨는 살','예시: 40%'],['q4','접시 값 중 생선 몫','50%인지 · 60%를 넘는지','예시: 54% → 63%'],
      ['q5','본전 1kg 값','고정비 나누기 접시 수가 남는 값','예시: 2만 6,667원'],['q6','바꿔 끼울 생선','메뉴판에 몇 종이 있나','예시: 한 종 vs 두 종']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('접시 4만 원 · 원물 1kg · 곁들임 4,000원',0,-250,{f:'D',s:44,max:1540});
      text('생선값 1kg 2만 원 → 3만 원이면 한 접시 몫은?',0,-160,{f:'D',s:48,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0)text('40,000 − 20,000 − 4,000 = 1만 6,000원',0,-50,{f:'D',s:46,alpha:P(b,0,.3),max:1540,c:'#cfd6e4'});
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('40,000 − 30,000 − 4,000 = 6,000원',0,80,{f:'D',s:56,c:CRED,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('생선값 +50% · 몫 −62.5%',0,200,{f:'D',s:56,c:C.gold,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('z1'),c=KE('z4',.8);
    if(c<0){
      text('동네 횟집 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop67(330,520,.6,{alpha:P(a,0,.3)});
      const b=L('z2'),b2=L('z3');
      const rows=[['12월 첫째 주 광어 1kg','2만 5,300',CRED,b,.2],['같은 주 방어 1kg','1만 5,100',CGRN,b,2.2],['광어 집 한 접시 몫','−25.7%',CRED,b2,.2],['광어 집 한 달 남는 돈','−73%',CRED,b2,1.8],['반반 집 한 달','192만 → 485만',CGRN,b2,3.4]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,270+i*118,1240,l,v,col,{alpha:kk,ls:32,vs:38,h:96});});
    }else{
      shop67(620,450,.8,{});plate67(1180,470,.9,.5);
      stampBox('바다의 문제가 아니라 · 메뉴판에 생선이 몇 종인지',960,770,c,{s:42,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('z5');if(e>=0&&L('z6')<0)pill('생선값 = 수협 노량진수산 자료 인용 보도 · 가게 = 예시 · 실제 매입가엔 유통 몫 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z6');if(f>=0&&L('z7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 동네 횟집 메뉴판엔 생선이 몇 종?',0,4,{s:36,w:900,c:C.ink,max:1060});});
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
