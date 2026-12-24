/* ════════════════════════════════════════════════════════════════════
   장면 (LF.61 택배 기사 하루 쉬는 값 계산서 — 하루 250개 × 800원 = 20만 · 한 달 403만 · 일한 하루 18만
         · 용차 25만이면 쉰 날 −5만 · 하루 쉬는 값 23만 (1.28배) · 1,500원이면 35만 5,000 · 누가 내나 61.3 vs 36.7%
         · 월요일 125개 = 쉬는 값 10만 5,000 · 동료 8만 · 한 해 3 · 7 · 12일 = 69 · 161 · 276만 · 주 5일 −15% → −18%)
   원문: 경향 2025.4.9 (800원 · 휴일 25% · 노조 1,500원 · 연중 3일 · 주 6일) · 비즈워치 2025.1.8 (다른 구역 최대 25%)
         매일신문 2023.8.14 (대리점 대표 1,200 ~ 1,500원 · 200개 30만 · 예비군 사흘 100만) · 한 택배사 뉴스룸 2023.8.11 (25만보다 훨씬 적다 · 동료 분담 비용 없음 · 월요일 절반 이하)
         한국경제 2025.7.11 (물류과학기술학회 1,203명 · 61.3 · 36.7 · 79.0 · 66.3 · 516만 9,000 · 주 6일 이상 95% 이상)
         세계일보 2026.8.19 (노동경제학회 9시간 10분 · 572만 9,000 · 주 46시간 → 94만 16.4% · 규제 불필요 66.5% · 휴무일 확대 62.4%) · SBS Biz 2026.8.26 (마트배송 표준계약서)
   예시: 하루 250개 · 26일 · 기름 하루 2만 · 고정 65만 · 용차 개당 1,000원 · 월요일 125개
   중심 그림: 상자 판(한 상자 = 10개) · 배송 탑차 · 대신 오는 주황 탑차(용차) · 일한 날 ↑ 쉰 날 ↓ 막대 · 요일 막대.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['5','2','0','0','0','0','0','−','5','2','0','0','0','0','−','6','5','0','0','0','0','='];   // 5200000 − 520000 − 650000 = 4,030,000 (0 다섯 · 넷 · 넷)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPU='#b98cff', CGRY='#8a93a6';
const fmt=v=>Math.round(v).toLocaleString('ko-KR');

/* 상자 하나 — st: 'ok' 갈색 · 'sub' 주황 테두리(대신 배송) · 'off' 점선 빈칸 */
function box61(x,y,s,st='ok',o={}){group(x,y,s,0,o.alpha??1,()=>{
  if(st==='off'){ctx.save();ctx.setLineDash([8,6]);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;rr(-34,-28,68,56,6);ctx.stroke();ctx.restore();return;}
  ctx.fillStyle=st==='sub'?'#e8913a':'#c8955a';rr(-34,-28,68,56,6);ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(-34,-28,68,12);
  ctx.fillStyle=st==='sub'?'#fff3df':'#e9d3a8';ctx.fillRect(-7,-28,14,56);
  if(st==='sub'){ctx.strokeStyle='#ffd8a8';ctx.lineWidth=4;rr(-34,-28,68,56,6);ctx.stroke();}});}
function boxGrid61(x0,y0,cols,rows,dx,dy,s,fn,o={}){for(let i=0;i<cols*rows;i++){const c=i%cols,r=Math.floor(i/cols);const st=fn(i);if(st)box61(x0+c*dx,y0+r*dy,s,st,{alpha:o.alpha??1});}}
/* 배송 탑차 (상표 없음) — col 짐칸 색 */
function truck61(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle=o.col||'#e9edf5';rr(-170,-110,230,150,10);ctx.fill();ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(-170,10,230,30);
  ctx.fillStyle=o.cab||'#4f7fd6';rr(60,-60,110,100,14);ctx.fill();ctx.fillStyle='#bfe0ff';rr(80,-48,72,40,6);ctx.fill();
  ctx.fillStyle='#1d2433';for(const wx of [-110,110]){ctx.beginPath();ctx.arc(wx,48,28,0,7);ctx.fill();}ctx.fillStyle='#8a93a6';for(const wx of [-110,110]){ctx.beginPath();ctx.arc(wx,48,11,0,7);ctx.fill();}
  if(o.label)text(o.label,-55,-38,{f:'D',s:o.ls||40,c:o.lc||'#1d2433',max:210});});}
/* 사람 (머리 + 몸) */
function person61(x,y,s,col='#ffd2a6',o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=o.shirt||'#4f7fd6';rr(-36,0,72,80,24);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,-26,28,0,7);ctx.fill();
  if(o.sick){ctx.fillStyle='rgba(255,77,77,.55)';ctx.beginPath();ctx.arc(-12,-20,7,0,7);ctx.arc(12,-20,7,0,7);ctx.fill();}});}
/* 가격표 */
function tag61(x,y,s,str,col,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle=col||'#f4f0e6';ctx.beginPath();ctx.moveTo(-170,-70);ctx.lineTo(120,-70);ctx.lineTo(170,0);ctx.lineTo(120,70);ctx.lineTo(-170,70);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1d2433';ctx.beginPath();ctx.arc(135,0,12,0,7);ctx.fill();text(o.top||'상자 하나',-30,-30,{f:'D',s:26,c:'#59617a',max:230});text(str,-30,22,{f:'D',s:50,c:'#1d2433',max:220});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.56});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.4});});}
function hbar61(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function arr61(x1,y,x2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const d=x2>x1?1:-1;line(x1,y,x2-22*d,y);ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x2-30*d,y-18);ctx.lineTo(x2-30*d,y+18);ctx.closePath();ctx.fill();}
/* 세로 막대 (아래에서 위, 음수면 아래로) */
function col61(x,YB,bw,v,HM,col,k,label,o={}){text(label,x,o.ly??(YB+40),{f:'D',s:o.ls||30,c:'#fff',max:o.lm||260});if(o.sub)text(o.sub,x,(o.ly??(YB+40))+38,{f:'D',s:24,c:C.dim,max:o.lm||260});
  if(k<=0){text('?',x,v<0?YB+90:YB-70,{f:'D',s:70,c:C.gold});return;}const h=Math.max(6,Math.abs(v)*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;
  if(v>=0){rr(x-bw/2,YB-h,bw,h,10);ctx.fill();text(o.vt||fmt(v),x,YB-h-30,{f:'D',s:o.vs||40,c:col,alpha:P(k,.4,.3),max:o.lm||260});}
  else{rr(x-bw/2,YB,bw,h,10);ctx.fill();text(o.vt||fmt(v),x,YB+h+36,{f:'D',s:o.vs||40,c:col,alpha:P(k,.4,.3),max:o.lm||260});}}
/* 따옴표 말풍선 */
function quote61(x,y,w,lines,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||(60+lines.length*64);ctx.fillStyle='#fff';rr(-w/2,-h/2,w,h,28);ctx.fill();ctx.beginPath();ctx.moveTo(-w/2+120,h/2);ctx.lineTo(-w/2+90,h/2+50);ctx.lineTo(-w/2+190,h/2);ctx.fill();
  lines.forEach((s,i)=>text(s,0,-h/2+62+i*64,{f:'D',s:o.s||40,c:C.ink,max:w-60}));});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),o2=L('o2'),q2=K('o2',0);
      text('상자 하나 800원 · 하루 250개',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      boxGrid61(150,300,5,5,84,72,.95,i=>q0>=0&&P(T,KT('o1',0)+i*.03,.1)>0?'ok':'off',{alpha:P(a,0,.3)});
      text('한 상자 = 10개',318,690,{f:'D',s:30,c:C.dim,alpha:P(a,0,.3)});
      truck61(760,560,.9,{alpha:P(a,.2,.3)});
      if(o2>=0){person61(760,330,1.3,'#ffd2a6',{sick:true,alpha:P(o2,0,.3)});text('🤒',830,250,{s:70,alpha:P(o2,0,.3)});}
      group(1380,420,1,0,P(a,.3,.3),()=>{panel(-360,-170,720,340,{bg:'rgba(6,13,32,1)',bd:o2>=0?CRED:CGRN,lw:5});text(o2>=0?'하루 쉰 날 · 통장':'하루 일한 날 · 매출',0,-110,{f:'D',s:40,c:C.dim});
        const s0=q2>=0?'−5만':(o2<0&&q0>=0)?'20만':'?';text(s0,0,10,{f:'D',s:120,c:q2>=0?CRED:(o2<0&&q0>=0)?CGRN:C.gold});text(o2>=0?'0원이 아니라':'250개 × 800원',0,115,{f:'D',s:34,c:'#fff'});});
      srcLine('예시 택배 기사 — 상표 없는 그림 · 하루 250개 × 800원 (한 택배사 서울 시내 건당 수수료, 경향신문 2025.4.9) · 쉰 날은 용차 25만 (예시)');
    }else if(T<CT('o5')){
      const o3=L('o3'),q3=K('o3',0),o4=L('o4'),q4=K('o4',0);
      text('같은 상자, 다른 값',960,160,{f:'D',s:56,c:C.gold,alpha:P(o3,0,.3)});
      group(520,420,1,0,P(o3,0,.3),()=>{box61(0,-50,2.4,'ok');text('내가 들면',0,90,{f:'D',s:40});text('800원',0,170,{f:'D',s:70,c:CGRN});});
      group(1400,420,1,0,P(o3,.6,.3),()=>{box61(0,-50,2.4,'sub');text('대신 들면',0,90,{f:'D',s:40});text(q3>=0?'1,000원':'?',0,170,{f:'D',s:70,c:q3>=0?CORG:C.gold});});
      if(o4>=0){rowBox(960,760,1400,'하루 일한 몫 18만이 아니라 · 하루 쉬는 값',q4>=0?'23만':'?',q4>=0?CRED:C.gold,{vs:56,ls:34,h:120,alpha:P(o4,0,.3)});}
      srcLine('용차 = 하루 대신 배송하는 기사 · 개당 1,000원은 예시 (보도된 범위: 한 대리점 대표 1,200 ~ 1,500원, 회사 입장 \'25만 원보다 훨씬 적다\')');
    }else if(T<CT('o6')){
      const o5=L('o5');
      text('거의 안 내고 쉬는 기사도 있다',960,170,{f:'D',s:64,c:C.gold,alpha:P(o5,0,.3)});
      [0,1,2].forEach(i=>person61(380+i*170,500,1.4,'#ffd2a6',{alpha:P(o5,i*.2,.3),shirt:i===1?CGRN:'#4f7fd6'}));
      text('?',1320,500,{f:'D',s:300,c:CRED,st:10,alpha:P(o5,.3,.3)});
      if(T>FR('o5',.5))pill('4장에서',1320,790,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.5),.3)});
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('택배 계약 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['하루 쉬는 값','대신 뛰는 단가','누가 내나','월요일','주 5일이면'].forEach((s,i)=>pill(s,260+i*350,320,{s:30,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['수수료 · 용차 = 보도 · 회사 입장','실태 = 두 조사','기사 장부 = 예시'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,i===0?430:i===1?1010:1520,790,{s:27,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('택배 기사 하루 쉬는 값 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('800원 · 18만 · 23만 · 1,500원 · 61.3%와 36.7% · 월요일 · 주 5일',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    boxGrid61(360,520,4,3,84,72,.95,i=>i===5||i===6?'sub':'ok',{alpha:P(a,.2,.3)});truck61(900,620,.9,{alpha:P(a,.3,.3)});drawMascot(1500,650,.65,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 예시 택배 구역 ── */
  shop:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6');
    if(s4<0){
      text('예시 택배 구역',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const q0=K('s1',0);
      boxGrid61(140,290,5,5,84,72,.95,i=>q0>=0&&P(T,KT('s1',0)+i*.03,.1)>0?'ok':'off',{alpha:P(a,0,.3)});
      text(q0>=0?'하루 250개':'하루 ?개',308,680,{f:'D',s:40,c:q0>=0?'#fff':C.gold,alpha:P(a,0,.3)});
      text('한 상자 그림 = 10개',308,730,{f:'D',s:26,c:C.dim,alpha:P(a,0,.3)});
      const q1=K('s2',0);if(q1>=0)tag61(880,330,.8,'800원','#f4f0e6',{alpha:P(q1,0,.3)});
      if(s2>=0){const ok=T>FR('s2',.7);rowBox(1450,330,560,'하루 매출',ok?'20만':'?',ok?CGRN:C.gold,{vs:52,alpha:P(T,FR('s2',.6),.3)});}
      if(s3>=0){const q=K('s3',0);
        rowBox(1240,520,980,'× 26일 = 한 달 매출',q>=0?'520만':'?',q>=0?CY:C.gold,{vs:52,h:120,alpha:P(s3,0,.3)});
        rowBox(1240,680,980,'1,203명 조사 · 월평균 총수입',T>FR('s3',.6)?'516만 9,000':'?',T>FR('s3',.6)?'#fff':C.gold,{vs:42,ls:30,alpha:P(T,FR('s3',.5),.3)});}
      srcLine('예시 가정 — 하루 250개 · 26일 · 건당 800원 (경향신문 2025.4.9) · 조사 평균 516만 9,000원 (한국물류과학기술학회, 한국경제 2025.7.11)');
      return;}
    text('한 달 장부 (예시)',960,160,{f:'D',s:56,c:C.gold,alpha:P(s4,0,.3)});
    rowBox(960,300,1300,'한 달 매출 (250개 × 800원 × 26일)','520만',CY,{vs:50,alpha:P(s4,0,.3)});
    {const q=K('s4',0);rowBox(960,430,1300,'− 일하는 날마다 (기름 · 소모품) 하루',q>=0?'2만':'?',q>=0?CORG:C.gold,{vs:48,ls:30,alpha:P(s4,.3,.3)});}
    if(s5>=0){const q=K('s5',0);rowBox(960,560,1300,'− 쉬어도 나가는 돈 (차 할부 · 보험 · 통신)',q>=0?'65만':'?',q>=0?CRED:C.gold,{vs:48,ls:30,alpha:P(s5,0,.3)});}
    if(s6>=0){group(960,730,1,0,P(s6,0,.3),()=>{panel(-500,-90,1000,180,{bg:'rgba(6,13,32,1)',bd:CY});text('한 달 남는 돈은?',0,4,{f:'D',s:64});});}
    srcLine('예시 가정 — 기름 하루 2만 · 고정 65만 · 세금 · 부가세 · 대리점 몫 차이는 단순하게 뺐다');
  }},
  /* ── 계산기 ── */
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='5200000 − 520000 − 650000 =';bigS='4,030,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).split('−').join(' − ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?76:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('520만 − 기름 52만 − 고정 65만',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4');
    if(c2>=0){const q=K('c2',0);rowBox(1320,290,980,'한 달 매출','520만',CY,{vs:44,alpha:P(c2,0,.3)});rowBox(1320,395,980,'− 기름 (2만 × 26일)','52만',CORG,{vs:44,alpha:P(c2,.5,.3)});
      rowBox(1320,500,980,'− 고정비','65만',CRED,{vs:44,alpha:P(c2,1,.3)});rowBox(1320,625,980,'한 달 남는 돈',q>=0?'403만':'?',q>=0?CGRN:C.gold,{vs:58,h:120,alpha:P(c2,1.4,.3)});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,765,980,'일한 하루 몫 (20만 − 2만)',q>=0?'18만':'?',q>=0?'#fff':C.gold,{vs:48,alpha:P(c3,0,.3)});}
    if(c4>=0)stampBox('쉬면 18만만 빠질까?',480,560,P(c4,.2,.1)*2,{s:54,c:C.gold,bg:'rgba(40,30,0,.95)'});
    if(c2<0)text('예시 계산 (python3): 5,200,000 − 520,000 − 650,000 = 4,030,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 하루 쉬는 값 ── */
  day:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d6=L('d6'),d7=L('d7');
    if(d4<0){
      text(d2<0?'월요일 아침 · 열 39도':'하루만 대신 배송 = 용차',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      group(420,470,1,0,P(a,0,.3),()=>{person61(0,-20,1.8,'#ffd2a6',{sick:true});text('🤒',90,-150,{s:80});text('39도',0,170,{f:'D',s:50,c:CRED});});
      group(1250,460,1,0,P(a,.4,.3),()=>{text('터미널에 와 있는 내 구역 상자',0,-222,{f:'D',s:34,c:C.dim});boxGrid61(-170,-150,5,5,84,72,.95,()=>d2>=0&&T>KT('d2',0)?'sub':'ok');text('250개',0,250,{f:'D',s:44});});
      if(d2>=0){const q=K('d2',0);if(q>=0)truck61(lerp(1900,1680,E.out(P(q,0,.8))),700,.6,{col:'#ffd8a8',cab:CORG,label:'용차',ls:46,lc:'#7a3a00'});}
      if(d3>=0){const q=K('d3',0);rowBox(700,780,860,'250개 × 1,000원',q>=0?'25만':'?',q>=0?CRED:C.gold,{vs:54,h:110,alpha:P(d3,0,.3)});}
      srcLine('용차 = 하루 대신 배송하는 기사 · 개당 1,000원은 예시 (매일신문 2023.8.14 한 대리점 대표 1,200 ~ 1,500원 · 한 택배사 뉴스룸 2023.8.11 \'25만 원보다 훨씬 적은 게 통상\')');
      return;}
    if(d7<0){
      text('일한 날과 쉰 날',960,160,{f:'D',s:56,c:C.gold,alpha:P(d4,0,.3)});
      group(470,470,1,0,P(d4,0,.3),()=>{panel(-380,-250,760,500,{bg:'#f4f0e6',r:18});text('쉰 날 장부',0,-195,{f:'D',s:44,c:'#24427a'});
        const q=K('d4',0);[['+ 내 구역 수수료','20만','#1d6b3a'],['− 용차','25만','#c22'],['기름','0원','#59617a']].forEach(([l,v,cc],i)=>{text(l,-320,-100+i*80,{a:'left',f:'D',s:38,c:'#1d2433'});text(v,320,-100+i*80,{a:'right',f:'D',s:42,c:cc});});
        ctx.fillStyle='#1d2433';ctx.fillRect(-330,130,660,4);text('그날',-320,190,{a:'left',f:'D',s:40,c:'#1d2433'});text(q>=0?'−5만':'?',320,190,{a:'right',f:'D',s:60,c:q>=0?'#c22':C.gold});});
      if(d5>=0){const YB=500,HM=12,q=K('d5',0);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(1020,YB,1720,YB);
        col61(1170,YB,180,18,HM,CGRN,P(d5,0,.5),'일한 날',{vt:'+18만',lm:240});
        col61(1520,YB,180,-5,HM,CRED,P(d5,1,.5),'쉰 날',{vt:'−5만',ly:YB-50,lm:240});
        if(q>=0){ctx.strokeStyle=CY;ctx.lineWidth=5;line(1650,YB-216,1700,YB-216);line(1700,YB-216,1700,YB+60);line(1650,YB+60,1700,YB+60);
          group(1560,YB+200,1,0,P(q,0,.3),()=>{panel(-200,-60,400,120,{bg:'rgba(40,30,0,1)',bd:CY});text('쉬는 값 23만',0,4,{f:'D',s:46,c:CY});});}}
      if(d6>=0){const q=K('d6',0);rowBox(470,800,760,'한 달 403만 →',q>=0?'380만 (1.28배)':'?',q>=0?CRED:C.gold,{vs:40,alpha:P(d6,0,.3)});}
      srcLine('예시 계산 (python3) — 일한 날 200,000 − 20,000 = 180,000 · 쉰 날 200,000 − 250,000 = −50,000 · 차이 230,000 · 230,000 나누기 180,000 = 1.28');
      return;}
    text('한 대리점 대표의 말 (2023)',960,160,{f:'D',s:54,c:C.gold,alpha:P(d7,0,.3)});
    quote61(960,400,1500,['"휴무 때 배송 건당 1,200 ~ 1,500원씩','200개면 하루 30만 원을 낸 적이 있다"'],{s:46,alpha:P(d7,0,.3)});
    {const q=K('d7',0);group(960,700,1,0,q>=0?P(q,0,.3):0,()=>{panel(-450,-80,900,160,{bg:'rgba(6,13,32,1)',bd:CRED});text('예비군 훈련 사흘 = 100만 원',0,4,{f:'D',s:50,c:CRED});});}
    srcLine('매일신문 2023.8.14 — 한 대리점 대표 인터뷰 (과거 한 대형 택배사 경험 · 한 사람의 말 · 평균 통계 아님)');
  }},
  /* ── 남이 들면 더 비싸다 ── */
  unit:{draw(){
    const a=L('u1'),u2=L('u2'),u3=L('u3'),u4=L('u4'),u5=L('u5'),u6=L('u6'),u7=L('u7');
    if(u4<0){
      text('같은 상자인데',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      if(u2<0){group(520,450,1,0,P(a,0,.3),()=>{box61(0,-40,2.6,'ok');text('내가 들면 800원',0,120,{f:'D',s:50,c:CGRN});});
        const q=K('u1',0);group(1400,450,1,0,q>=0?P(q,0,.3):0,()=>{box61(0,-40,2.6,'sub');text('남이 들면 1,000원',0,120,{f:'D',s:50,c:CORG});});return;}
      /* 처음 도는 길 */
      group(700,500,1,0,P(u2,0,.3),()=>{panel(-520,-300,1040,600,{bg:'#1b2a22',r:20});
        for(let r=0;r<4;r++)for(let c=0;c<6;c++){const hx=-430+c*170,hy=-220+r*140;ctx.fillStyle=(r+c)%3===0?'#8a93a6':'#c8cbd6';rr(hx,hy,110,90,8);ctx.fill();ctx.fillStyle='#3b4252';ctx.fillRect(hx+40,hy+50,30,40);}
        ctx.save();ctx.setLineDash([16,12]);ctx.strokeStyle=CORG;ctx.lineWidth=7;ctx.beginPath();const pts=[[-470,250],[-470,-250],[-130,-250],[-130,30],[220,30],[220,-110],[470,-110],[470,250]];const k=P(u2,.5,2.5);
        const nn=Math.max(2,Math.ceil(pts.length*k));ctx.moveTo(...pts[0]);for(let i=1;i<nn&&i<pts.length;i++)ctx.lineTo(...pts[i]);ctx.stroke();ctx.restore();
        text('?',-130,-250,{f:'D',s:70,c:CY,alpha:P(u2,1.2,.3)});text('?',220,30,{f:'D',s:70,c:CY,alpha:P(u2,2,.3)});});
      group(1550,440,1,0,P(u2,.6,.3),()=>{text('처음 도는 길',0,-120,{f:'D',s:42,c:CORG});text('동 순서 모름',0,-40,{f:'D',s:38});text('다음 날 일감 없음',0,40,{f:'D',s:38});});
      if(u3>=0){const q=K('u3',0);if(q>=0)stampBox('하루짜리 일은 더 비싸다',1400,720,q-.05,{s:50,c:CORG,bg:'rgba(40,20,0,1)'});}
      srcLine('예시 설명 — 대신 뛰는 기사의 단가가 높은 이유는 이 편의 풀이 (보도에 단가 구성 자료는 없음)');
      return;}
    if(u6<0){
      text('상자 하나 · 대신 뛰는 값',960,160,{f:'D',s:56,c:C.gold,alpha:P(u4,0,.3)});
      const X0=640,WW=1000,MX=1600,rows=[['내 수수료',800,CGRN,'800원',0],['예시 용차',1000,CORG,'1,000원',0],['한 대리점 대표 (2023)',1500,CGRY,'1,200 ~ 1,500원',.6],['노조 \'서울 최소\'',1500,CRED,'1,500원',-1]];
      rows.forEach(([l,v,col,vt,d],i)=>{const y=280+i*110,k=d<0?(K('u4',0)>=0?P(K('u4',0),0,.5):0):P(u4,d+i*.3,.5);text(l,X0-30,y+30,{a:'right',f:'D',s:32,alpha:P(u4,0,.3),max:520});
        if(i===2&&k>0){ctx.fillStyle='rgba(138,147,166,.45)';rr(X0,y,WW*1200/MX*E.out(Math.min(1,k)),56,10);ctx.fill();}
        hbar61(X0,y,WW*v/MX,56,i===2?'rgba(138,147,166,.9)':col,k);if(k>0)text(vt,X0+WW*v/MX+20,y+30,{a:'left',f:'D',s:38,c:i===2?'#fff':col,alpha:P(k,.4,.3)});});
      if(u5>=0){const q=K('u5',0);rowBox(960,780,1300,'1,500원 × 250개 = 37만 5,000 → 하루 쉬는 값',q>=0?'35만 5,000':'?',q>=0?CRED:C.gold,{vs:48,ls:30,h:110,alpha:P(u5,0,.3)});}
      srcLine('경향신문 2025.4.9 (노조: 대체 인력은 서울 최소 건당 1,500원) · 매일신문 2023.8.14 (한 대리점 대표) · 예시 계산: 375,000 − 200,000 + 180,000 = 355,000');
      return;}
    text('회사 쪽 입장 (2023)',960,160,{f:'D',s:56,c:C.gold,alpha:P(u6,0,.3)});
    group(960,420,1,0,P(u6,0,.3),()=>{panel(-700,-200,1400,400,{bg:'#f4f0e6',r:18});text('입장문',0,-140,{f:'D',s:40,c:'#24427a'});
      text('\'하루 25만 원 용차를 기사가 낸다\' = 왜곡',0,-50,{f:'D',s:44,c:'#1d2433',max:1300});const q=K('u6',0);
      text(q>=0?'돌발 용차는 25만 원보다 훨씬 적은 게 보통':'?',0,50,{f:'D',s:44,c:q>=0?'#1d6b3a':C.gold,max:1300});text('동료가 나눠 배송하면 별도 비용 없음',0,140,{f:'D',s:36,c:'#59617a',max:1300});});
    if(u7>=0)pill('용차 값 = 회사 · 지역 · 날마다 다름 → 마지막 장에서 여러 값으로',960,760,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(u7,0,.3)});
    srcLine('한 택배사 뉴스룸 2023.8.11 — 회사 입장 (\'택배쉬는날\' 관련) · 보도 · 업계 말과 회사 입장이 다르다는 것을 그대로 보인다');
  }},
  /* ── 누가 내나 ── */
  who:{draw(){
    const a=L('w1'),w2=L('w2'),w3=L('w3'),w4=L('w4'),w5=L('w5'),w6=L('w6'),w7=L('w7');
    if(w5<0){
      text(w2<0?'안 내고 쉬는 기사는 누구?':'일 못 하는 날 · 택배 기사 1,203명의 답',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(w2<0){[0,1,2].forEach(i=>person61(700+i*260,480,1.6,'#ffd2a6',{alpha:P(a,i*.2,.3)}));text('?',960,300,{f:'D',s:120,c:CY,alpha:P(a,.6,.3)});return;}
      const X0=640,WW=1000,rows=[['대체 인력을 구해 준다',61.3,CBL,'w2'],['비용까지 내 준다',36.7,CGRN,'w3']];
      text('전체',X0+WW/2,270,{f:'D',s:34,c:C.dim});
      rows.forEach(([l,v,col,id],i)=>{const y=310+i*120,t0=L(id),q=K(id,0);if(t0<0)return;text(l,X0-30,y+32,{a:'right',f:'D',s:34,max:560});ctx.fillStyle='rgba(255,255,255,.1)';rr(X0,y,WW,60,10);ctx.fill();
        const k=q>=0?P(q,0,.6):0;hbar61(X0,y,WW*v/100,60,col,k);if(k>0)text(v+'%',X0+WW*v/100+20,y+32,{a:'left',f:'D',s:44,c:col,alpha:P(k,.4,.3)});});
      if(w4>=0){text('한 회사',X0+WW/2,580,{f:'D',s:34,c:C.dim,alpha:P(w4,0,.3)});const q=K('w4',0);
        [['구해 준다',79.0,CBL,P(w4,.3,.6)],['비용도 낸다',66.3,CGRN,q>=0?P(q,0,.6):0]].forEach(([l,v,col,k],i)=>{const y=620+i*100;text(l,X0-30,y+28,{a:'right',f:'D',s:32,alpha:P(w4,0,.3),max:560});ctx.fillStyle='rgba(255,255,255,.1)';rr(X0,y,WW,50,10);ctx.fill();
          hbar61(X0,y,WW*v/100,50,col,k);if(k>0)text(v.toFixed(1)+'%',X0+WW*v/100+20,y+28,{a:'left',f:'D',s:38,c:col,alpha:P(k,.4,.3)});});}
      srcLine('한국물류과학기술학회 \'택배 기사 업무 여건 및 만족도 조사\' (6개 회사 1,203명, 한국경제 2025.7.11) — 영업점 또는 택배사가 확보 61.3% · 비용 부담 36.7%');
      return;}
    if(w7<0){
      text('또 하나의 길 · 동료',960,160,{f:'D',s:56,c:C.gold,alpha:P(w5,0,.3)});
      group(560,460,1,0,P(w5,0,.3),()=>{person61(0,-60,1.4,'#ffd2a6',{sick:true});text('쉬는 날',0,80,{f:'D',s:34,c:C.dim});
        [[-260,180],[0,240],[260,180]].forEach(([px,py],i)=>{person61(px,py,1.1,'#ffd2a6',{shirt:CGRN});const k=P(w5,.6+i*.3,.6);if(k>0)box61(lerp(0,px,E.out(k)),lerp(-10,py-70,E.out(k)),.8,'ok');});});
      {const q=K('w5',0);if(q>=0)pill('동료가 나눠 배송하면 별도 비용 없음 (회사 입장)',560,800-20,{s:32,bg:'rgba(53,224,138,.95)',alpha:P(q,0,.3)});}
      if(w6>=0){const YB=640,HM=14,q=K('w6',0);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(1080,YB,1800,YB);
        col61(1250,YB,170,23,HM,CRED,P(w6,0,.5),'용차를 내가',{vt:'23만',lm:260});col61(1600,YB,170,18,HM,CGRN,P(w6,.6,.5),'동료 · 회사가',{vt:'18만',lm:260});
        if(q>=0)stampBox('5만 원 차이 = 계약과 동료',1430,775,q-.05,{s:42,c:CY,bg:'rgba(40,30,0,1)'});}
      srcLine('한 택배사 뉴스룸 2023.8.11 (동료 분담 = 별도 비용 없음 · 경조사 용차비 지원) · 예시 계산: 동료가 맡으면 잃는 것은 그날 몫 18만');
      return;}
    text('택배가 아닌 마트배송에선',960,160,{f:'D',s:56,c:C.gold,alpha:P(w7,0,.3)});
    group(960,470,1,0,P(w7,0,.3),()=>{panel(-420,-280,840,560,{bg:'#f4f0e6',r:16});text('표준계약서 (2026.8)',0,-210,{f:'D',s:44,c:'#24427a'});
      ['수수료 · 업무 범위 명시','사회보험 가입'].forEach((s,i)=>text(s,0,-110+i*80,{f:'D',s:38,c:'#1d2433'}));const q=K('w7',0);
      text(q>=0?'일 못 할 때 용차 비용 = 떠넘기지 않기':'?',0,90,{f:'D',s:40,c:q>=0?'#c22':C.gold,max:780});ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=3;for(let i=0;i<3;i++)line(-320,170+i*34,320,170+i*34);});
    srcLine('SBS Biz 2026.8.26 — 고용노동부 마트배송 직종 표준계약서 (택배 기사 계약에 그대로 적용된다는 뜻은 아님)');
  }},
  /* ── 월요일에 쉬는 이유 ── */
  mon:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6'),m7=L('m7');
    if(m6<0){
      text('요일마다 · 내 구역 상자 (예시)',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
      const YB=640,HM=1.4,days=[['월',125],['화',250],['수',250],['목',250],['금',250],['토',250]];
      ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(120,YB,1060,YB);
      days.forEach(([d,v],i)=>{const x=200+i*150;const k=i===0?(m2>=0&&K('m2',0)>=0?P(K('m2',0),0,.5):P(a,0,.5)*(m2>=0?0:1)):P(a,i*.15,.5);
        col61(x,YB,110,i===0&&m2<0?250:v,HM,i===0?CY:CGRY,k,d,{vt:(i===0&&m2<0?250:v)+'개',vs:30,lm:140});});
      if(m2>=0){const q=K('m2',0);if(q>=0)pill('월요일 = 다른 요일의 절반 이하 (회사 입장)',590,780,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(q,0,.3)});}
      const X=1460;
      if(m3>=0){const q=K('m3',0);rowBox(X,290,760,'월요일 일한 몫 (10만 − 2만)',q>=0?'8만':'?',q>=0?'#fff':C.gold,{vs:46,ls:30,alpha:P(m3,0,.3)});}
      if(m4>=0){const q=K('m4',0);rowBox(X,420,760,'다른 날 · 용차로 쉬는 값','23만',CRED,{vs:46,ls:30,alpha:P(m4,0,.3)});rowBox(X,550,760,'월요일 · 용차로 쉬는 값',q>=0?'10만 5,000':'?',q>=0?CGRN:C.gold,{vs:46,ls:30,alpha:P(m4,.3,.3)});}
      if(m5>=0){rowBox(X,680,760,'월요일 · 동료가 맡으면','8만',CGRN,{vs:46,ls:30,alpha:P(m5,0,.3)});const q=K('m5',0);if(q>=0)pill('토 · 일 · 월 = 주말을 붙여',X,790,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(q,0,.3)});}
      srcLine('한 택배사 뉴스룸 2023.8.11 (월요일 물량 다른 요일 절반 이하 · 주당 근무일 5.3 ~ 5.5일) · 월요일 125개 · 계산은 예시: 125,000 − 100,000 + 80,000 = 105,000');
      return;}
    text('동료가 도와주는 날',960,160,{f:'D',s:56,c:C.gold,alpha:P(m6,0,.3)});
    group(540,450,1,0,P(m6,0,.3),()=>{box61(0,-40,2.4,'ok');text('내 구역 800원',0,110,{f:'D',s:44,c:CGRN});});
    {const q=K('m6',0);arr61(840,410,1080,CY,10);group(1380,450,1,0,q>=0?P(q,0,.3):0,()=>{box61(0,-40,2.4,'sub');text('다른 구역 지원 + 최대 25%',0,110,{f:'D',s:40,c:CORG});text('1,000원',0,180,{f:'D',s:56,c:CORG});});}
    if(m7>=0){const q=T-KE('m7',.8);if(q>=0)stampBox('쉬는 날 = 가장 싼 날',960,760,q-.05,{s:56,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('비즈워치 2025.1.8 — 한 택배사 기본협약: 다른 구역 지원 때 추가수수료 최대 25% (노조 요구 50%) · 휴일 배송 25% 가산 (경향 2025.4.9)');
  }},
  /* ── 한 해의 쉬는 날 (어두운 장) ── */
  year:{draw(){
    const a=L('y1'),y2=L('y2'),y3=L('y3'),y4=L('y4'),y5=L('y5'),y6=L('y6');
    if(y4<0){
      text('한 해에 며칠 쉴 수 있을까?',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      /* 한 주 칸: 월 ~ 일 */
      const ds=['월','화','수','목','금','토','일'];
      ds.forEach((d,i)=>{const x=330+i*180,k=P(a,i*.1,.3);group(x,360,1,0,k,()=>{panel(-75,-75,150,150,{bg:i===6?'rgba(255,255,255,.08)':'rgba(255,197,49,.18)',bd:i===6?'rgba(255,255,255,.3)':CY});text(d,0,-30,{f:'D',s:40});text(i===6?'쉼':'일',0,35,{f:'D',s:36,c:i===6?C.dim:CY});});});
      if(y2>=0){text('보통 주 6일',960,500,{f:'D',s:44,alpha:P(y2,0,.3)});const q=K('y2',0);group(960,640,1,0,q>=0?P(q,0,.3):0,()=>{panel(-420,-70,840,140,{bg:'rgba(6,13,32,1)',bd:CBL});text('한 회사 기본협약 · 연중 3일 휴가',0,4,{f:'D',s:42,c:CBL});});}
      if(y3>=0){const q=K('y3',0);pill(q>=0?'주 6일 이상 일한다 · 대부분 회사에서 95% 이상':'?',960,780,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(y3,0,.3)});}
      srcLine('경향신문 2025.4.9 (통상 주 6일 · 기본협약 연중 3일 휴가) · 한국물류과학기술학회 조사 (한국경제 2025.7.11 — 대부분 회사 주 6일 이상 95% 이상)');
      return;}
    text('한 해 · 용차로 쉰 날의 값 (예시)',960,160,{f:'D',s:54,c:C.gold,alpha:P(y4,0,.3)});
    const YB=740,HM=1.25;ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(220,YB,1700,YB);
    const lineY=YB-403*HM;ctx.save();ctx.setLineDash([14,10]);ctx.strokeStyle=CGRN;ctx.lineWidth=4;line(220,lineY,1700,lineY);ctx.restore();
    text('한 달 남는 돈 403만',240,lineY-26,{a:'left',f:'D',s:30,c:CGRN,alpha:P(y4,0,.3)});
    [[3,69],[7,161],[12,276]].forEach(([n,v],i)=>{const x=480+i*360;const k=i<2?P(y4,i*.8,.5):(K('y4',0)>=0?P(K('y4',0),0,.5):0);col61(x,YB,200,v,HM,i===2?CRED:CORG,k,n+'일',{vt:v+'만',lm:260});});
    if(y5>=0){const q=K('y5',0);if(q>=0)group(1540,560,1,0,P(q,0,.3),()=>{panel(-170,-70,340,140,{bg:'rgba(40,10,10,1)',bd:CRED});text('68%',0,4,{f:'D',s:72,c:CRED});});}
    if(y6>=0){const q=T-KE('y6',.8);if(q>=0)stampBox('아파도 나간다 · 쉬는 날에 값이 붙어서',960,300,q-.05,{s:44,c:CRED,bg:'rgba(40,10,10,1)'});}
    srcLine('예시 계산 (python3) — 하루 쉬는 값 23만 × 3 · 7 · 12일 = 69 · 161 · 276만 · 276 나누기 403 = 68%');
  }},
  /* ── 주 5일로 줄이면 ── */
  five:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h5=L('h5'),h6=L('h6'),h7=L('h7');
    if(h4<0){
      text('주 5일이면 (예시)',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const YB=720,q2=K('h2',0),q3=K('h3',0);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(160,YB,1760,YB);
      if(h2>=0){col61(330,YB,170,26,15,CGRY,P(h2,0,.5),'주 6일',{vt:'26일',sub:'한 달 일한 날',lm:240});col61(580,YB,170,22,15,CY,q2>=0?P(q2,0,.5):0,'주 5일',{vt:'22일',sub:'−15%',lm:240});}
      if(h3>=0){col61(1060,YB,170,403,.95,CGRY,P(h3,0,.5),'주 6일',{vt:'403만',sub:'남는 돈',lm:240});col61(1310,YB,170,331,.95,CRED,q3>=0?P(q3,0,.5):0,'주 5일',{vt:'331만',sub:'−18%',lm:240});
        if(T>FR('h3',.6))pill('차 할부 · 보험 65만은 그대로',1560,300,{s:30,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('h3',.6),.3)});}
      srcLine('예시 계산 (python3) — 22 나누기 26 = −15.4% · 180,000 × 22 − 650,000 = 3,310,000 · 331 나누기 403 = −17.9%');
      return;}
    if(h6<0){
      text('한국노동경제학회 택배 실태 조사',960,160,{f:'D',s:54,c:C.gold,alpha:P(h4,0,.3)});
      group(520,450,1,0,P(h4,0,.3),()=>{panel(-380,-240,760,480,{bg:'rgba(6,13,32,1)',bd:CY});text('하루 평균 업무',0,-160,{f:'D',s:36,c:C.dim});text('9시간 10분',0,-80,{f:'D',s:70,c:CY});
        text('월평균 수입',0,30,{f:'D',s:36,c:C.dim});text('572만 9,000',0,110,{f:'D',s:66,c:'#fff'});});
      if(h5>=0){const q=K('h5',0);group(1380,450,1,0,P(h5,0,.3),()=>{panel(-420,-240,840,480,{bg:'rgba(40,10,10,1)',bd:CRED});text('주 46시간으로 묶으면',0,-160,{f:'D',s:40});
        text('수입이 시간에 비례한다고 보면',0,-90,{f:'D',s:30,c:C.dim});text(q>=0?'한 달 약 −94만':'?',0,20,{f:'D',s:74,c:q>=0?CRED:C.gold});text('16.4%',0,130,{f:'D',s:56,c:CRED});});}
      srcLine('세계일보 2026.8.19 — 한국노동경제학회 \'택배서비스 구조 및 업무환경 실태 조사 연구\' · 감소 추산은 연구책임자 계산 (단가 · 물량 · 차량비 반영 안 함)');
      return;}
    text('같은 조사 · 택배 기사의 답',960,160,{f:'D',s:56,c:C.gold,alpha:P(h6,0,.3)});
    {const X0=640,WW=1000,q=K('h6',0);[['업무시간 규제 필요 없다',66.5,CGRY,P(h6,0,.6)],['바라는 개선 1순위 · 휴무일 확대',62.4,CY,q>=0?P(q,0,.6):0]].forEach(([l,v,col,k],i)=>{const y=300+i*130;
      text(l,X0-30,y+32,{a:'right',f:'D',s:32,max:580});ctx.fillStyle='rgba(255,255,255,.1)';rr(X0,y,WW,60,10);ctx.fill();hbar61(X0,y,WW*v/100,60,col,k);if(k>0)text(v+'%',X0+WW*v/100+20,y+32,{a:'left',f:'D',s:44,c:col,alpha:P(k,.4,.3)});});}
    if(h7>=0){const q=T-KE('h7',.8);if(q>=0)stampBox('쉬는 날 수 = 쉬는 날 값을 누가 내나',960,700,q-.05,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('세계일보 2026.8.19 — 규제 필요 없다 66.5% · 업무환경 개선 필요 50.3% 중 휴무일 확대 62.4%');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5');
    text('용차 값이 다르면 · 하루 쉬는 값',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    const X0=560,WW=1100,MX=40,rows=[['영업점이 내 줌',18,CGRN,k4,K('k4',0)],['용차 20만',18,CGRY,k2,K('k2',0)-1],['기준 25만',23,CY,a,0],['용차 30만',28,CORG,k2,K('k2',0)],['용차 37만 5,000',35.5,CRED,k3,K('k3',0)]];
    const lx=X0+WW*18/MX;ctx.save();ctx.setLineDash([12,10]);ctx.strokeStyle='rgba(53,224,138,.7)';ctx.lineWidth=3;line(lx,250,lx,800);ctx.restore();text('일한 하루 몫 18만',lx,236,{f:'D',s:26,c:CGRN,alpha:P(a,.3,.3)});
    rows.forEach(([l,v,col,t0,q],i)=>{if(t0<0)return;const y=280+i*104;text(l,X0-30,y+30,{a:'right',f:'D',s:32,alpha:P(t0,0,.3),max:480});
      const k=i===2?P(a,.5,.5):(i===1?P(k2,.2,.5):(q>=0?P(q,0,.5):0));hbar61(X0,y,WW*v/MX,56,col,k);if(k>0)text((v%1?'35만 5,000':v+'만'),X0+WW*v/MX+18,y+30,{a:'left',f:'D',s:38,c:col,alpha:P(k,.4,.3)});});
    if(k5>=0){ctx.fillStyle=`rgba(6,13,32,${P(k5,0,.3)})`;ctx.fillRect(500,760,920,100);stampBox('물량 · 단가 · 용차 · 고정비 = 예시',960,810,P(k5,0,.2)*2,{s:42,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 (python3) — 쉬는 값 = 일한 몫 18만 + (용차 − 내 수수료 20만) · 20 → 18 · 25 → 23 · 30 → 28 · 37.5 → 35.5만');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('계약 전에 볼 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','상자 하나 단가','내 구역 · 휴일 · 다른 구역','오늘: 800원 · 다른 구역 +25%'],['q3','하루 몫','단가 × 물량 − 기름값','오늘: 18만'],['q4','용차 단가','쉬는 날 대신 뛰는 값','오늘: 1,000원 (25만)'],
      ['q5','누가 내나','대체 인력 · 비용 · 계약서','오늘: 비용까지 36.7%'],['q6','쉬는 날 규칙','돌아가며 · 월요일','오늘: 월요일 10만 5,000']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('하루 200개 · 상자 850원 · 기름 하루 1만 5,000원 · 용차 개당 1,100원 (예시)',0,-250,{f:'D',s:34,max:1540});
      text('하루 쉬는 값은?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('일한 날: 200 × 850 − 15,000',0,-60,{f:'D',s:40,alpha:P(b,0,.3),max:1540});text('쉰 날: 200 × 850 − 200 × 1,100',0,10,{f:'D',s:40,alpha:P(b,1.2,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('+15만 5,000',-380,150,{f:'D',s:76,c:CGRN,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('쉬는 값 20만 5,000',380,150,{f:'D',s:68,c:CRED,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('택배 기사 하루 쉬는 값 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      boxGrid61(150,320,4,4,84,72,.9,i=>i===9||i===10?'sub':'ok',{alpha:P(a,0,.3)});truck61(330,700,.6,{alpha:P(a,.2,.3)});
      const b=L('e2'),b2=L('e3'),b3=L('e3b');
      const rows=[['한 달 남는 돈 · 일한 하루','403만 · 18만',CGRN,b,.2],['용차 25만 · 하루 쉬는 값','23만',CRED,b2,.2],['1,500원이면','35만 5,000',CRED,b2,2.5],['누가 내나 · 월요일 · 주 5일','계약 · 절반 · −18%',CY,b3,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:32,vs:40});});
    }else{
      boxGrid61(560,320,10,3,90,76,.95,i=>i===13||i===14?'sub':'ok');truck61(1460,430,.5,{col:'#ffd8a8',cab:CORG,label:'용차',ls:46,lc:'#7a3a00'});
      stampBox('하루치가 아니라 · 대신 맡길 사람의 값',960,770,c,{s:46,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('e5');if(e>=0&&L('e6')<0)pill('수수료 · 용차 = 보도 · 회사 입장 · 실태 = 조사 · 장부 = 예시 · 권유 아님 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e6');if(f>=0&&L('e7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 택배 기사님은 쉬는 날 얼마가 나갈까요?',0,4,{s:36,w:900,c:C.ink,max:1060});});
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
