/* ════════════════════════════════════════════════════════════════════
   장면 (LF.55 치킨집 몫 쪼개기 계산서 — 같은 9,400만 원 · 몫 400만 vs 월급 215만 6,880 · 손 값 · 돈 값 · 위험 값)
   원문: 아시아경제 2025.4.30 · 세계일보 2025.4.29 (국세청 100대 생활업종 3년 생존율 — 평균 53.8 · 치킨 45.4 · 제과 58.5 · 미용실 73.4)
         세계일보 2025.7.12 (치킨 평균 창업비 9,394만 1,000 · 평균 연 영업이익 1,711만 · 외식 2,246만 5,000 · 72.2% 연 2,000만 미만)
         SBS Biz (국가데이터처 2023 치킨전문점 3만 9,789 · 2024 프랜차이즈 통계 가맹점당 매출 2억 7,960만 · 종사자 2.1명)
         이코노미스트 2026.11.25 (한국은행 2026.10 순수저축성예금 3.56%)
   예시: 창업비 9,400만 · 몫 400만 · 주 72시간(312시간) · 닫을 때 20% 돌려받음 · 3년 안에 닫는 가게는 고르게 닫힘
   중심 그림: 상표 없는 치킨집 앞 · 은행 · 만 원짜리 400장 판(손 값 주황 · 돈 값 파랑 · 위험 값 초록) · 일주일 시간표 · 가게 열 곳.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['4','0','0','0','0','0','0','−','2','1','5','6','8','8','0','='];   // 4000000 − 2156880 = 1,843,120 (0 여섯 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d';
const fmt=v=>Math.round(v).toLocaleString('ko-KR');

/* 상표 없는 치킨집 앞 — 차양 · 간판 · 창 · 튀김기 */
function shop55(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#2a3142';ctx.fillRect(-300,-200,600,380);
  ctx.fillStyle='#e9e1d3';ctx.fillRect(-320,-270,640,78);text(o.name||'동네 치킨',0,-231,{f:'D',s:48,c:'#b0302a'});
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#f4f0e6':'#d6332b';ctx.beginPath();ctx.moveTo(-320+i*80,-192);ctx.lineTo(-240+i*80,-192);ctx.lineTo(-250+i*80,-140);ctx.lineTo(-310+i*80,-140);ctx.closePath();ctx.fill();}
  const lit=o.shut?0:1;
  ctx.fillStyle=lit?'#ffe9a8':'#3a4152';rr(-270,-110,330,200,10);ctx.fill();
  if(lit){emoji('🍗',-180,-20,90);emoji('🍺',-40,-10,70);}
  ctx.fillStyle='#11151f';ctx.fillRect(100,-110,160,290);ctx.fillStyle=lit?'#ffd76a':'#555';ctx.beginPath();ctx.arc(230,40,8,0,7);ctx.fill();
  if(o.shut){ctx.fillStyle='#8a93a6';ctx.fillRect(-300,-140,600,320);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;for(let i=1;i<9;i++)line(-300,-140+i*36,300,-140+i*36);
    if(o.paper){ctx.fillStyle='#fff';rr(-90,-60,180,110,8);ctx.fill();text('임대',0,-5,{f:'D',s:56,c:'#c22'});}}
  ctx.fillStyle='#3b4252';ctx.fillRect(-340,180,680,10);
});}
/* 은행 */
function bank55(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#cfd6e4';ctx.beginPath();ctx.moveTo(-260,-150);ctx.lineTo(0,-260);ctx.lineTo(260,-150);ctx.closePath();ctx.fill();
  ctx.fillStyle='#e9eef7';ctx.fillRect(-240,-150,480,40);text('은행',0,-128,{f:'D',s:40,c:'#2b2f3a'});
  for(let i=0;i<5;i++){ctx.fillStyle='#dfe5f0';ctx.fillRect(-215+i*100,-105,50,250);}
  ctx.fillStyle='#b9c2d4';ctx.fillRect(-270,145,540,30);
  if(o.amt)text(o.amt,0,230,{f:'D',s:o.as||52,c:o.ac||CBL});
});}
/* 사람 (머리 + 몸) */
function person55(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,-70,38,0,7);ctx.fill();
  rr(-55,-26,110,120,40);ctx.fill();
  if(o.hat){ctx.fillStyle='#1d2433';rr(-46,-118,92,28,10);ctx.fill();ctx.fillRect(-58,-96,116,10);}
  if(o.apron){ctx.fillStyle='#fff';rr(-36,0,72,90,14);ctx.fill();}
});}
/* 만 원짜리 n장 판: parts=[[장 수, 색], …] 앞에서부터 칠한다 · 나머지는 흐린 흰색 */
function bills55(x,y,cols,gw,gh,n,parts,o={}){let idx=0;const segs=[];parts.forEach(([c,col,k])=>{segs.push([idx,idx+c,col,k??1]);idx+=c;});
  for(let i=0;i<n;i++){const c=i%cols,r=Math.floor(i/cols);let col='rgba(255,255,255,.18)';
    for(const [a,b,cl,k] of segs){if(i>=a&&i<b&&k>0&&(i-a)<(b-a)*k){col=cl;break;}}
    ctx.fillStyle=col;rr(x+c*gw,y+r*gh,gw-6,gh-6,4);ctx.fill();}}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
/* 세로 막대 (만 원) */
function col55(x,YB,bw,v,HM,col,k,label,o={}){text(label,x,YB+40,{f:'D',s:o.ls||34,c:'#fff',max:o.lm||300});if(o.sub)text(o.sub,x,YB+80,{f:'D',s:26,c:C.dim,max:o.lm||300});
  if(k<=0){text('?',x,YB-90,{f:'D',s:80,c:C.gold});return;}const h=Math.max(6,v*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;rr(x-bw/2,YB-h,bw,h,10);ctx.fill();
  text(o.vt||(fmt(v)+'만'),x,YB-h-34,{f:'D',s:o.vs||44,c:col,alpha:P(k,.4,.3)});}
/* 가로 막대 */
function hb55(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
/* 일주일 시간표: days 일 × hrs 시간 (칸 = 1시간) · 7열 × 14행(오전 10시 ~ 밤 12시) */
function week55(x,y,days,hrs,start,col,k=1){const cw=48,chh=26;const D=['월','화','수','목','금','토','일'];
  for(let d=0;d<7;d++){text(D[d],x+d*cw+cw/2-3,y-22,{f:'D',s:24,c:C.dim});for(let h=0;h<14;h++){const on=d<days&&h>=start&&h<start+hrs&&(d*14+h)<98*k;ctx.fillStyle=on?col:'rgba(255,255,255,.1)';rr(x+d*cw,y+h*chh,cw-6,chh-5,4);ctx.fill();}}}
/* 가게 열 곳 — alive 곳은 불 켜짐 · 반 칸은 반투명 */
function shops10(x,y,gap,s,alive,o={}){for(let i=0;i<10;i++){const on=i<Math.floor(alive),half=!on&&i<alive;const k=o.k===undefined?1:P(o.k,i*.08,.3);if(k<=0)continue;
  shop55(x+(i%5)*gap,y+Math.floor(i/5)*(o.rg||200),s,{shut:!on,alpha:k*(half?.55:1)});}}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),o2=L('o2'),q1=K('o2',0),q2=K('o2',1);
      text('같은 날 퇴직한 두 사람',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      shop55(520,500,.75,{alpha:P(a,0,.3)});bank55(1400,520,.75,{alpha:P(a,.2,.3)});
      pill(q0>=0?'9,400만 원':'?',520,228,{s:36,bg:'rgba(255,255,255,.92)',alpha:P(a,.2,.3)});pill(q0>=0?'9,400만 원':'?',1400,228,{s:36,bg:'rgba(255,255,255,.92)',alpha:P(a,.3,.3)});
      if(o2>=0){rowBox(520,700,640,'치킨집 몫 · 한 달',q1>=0?'400만':'?',q1>=0?CGRN:C.gold,{vs:56,alpha:P(o2,0,.3)});
        rowBox(1400,700,640,'월급 일자리',q2>=0?'215만':'?',q2>=0?CY:C.gold,{vs:56,alpha:P(o2,.4,.3)});}
      srcLine('예시 두 사람 — 창업비는 치킨집 평균 9,394만 원(세계일보 2025.7.12)에 맞춘 예시 9,400만 원');
    }else if(T<CT('o6')){
      const o3=L('o3'),q3=K('o3',0),o4=L('o4'),q4=K('o4',0),o5=L('o5');
      if(o5<0){
        text('184만 원 중 진짜 더 번 돈은?',960,160,{f:'D',s:56,c:C.gold,alpha:P(o3,0,.3)});
        const X=260,Y=330,WW=1400;
        if(q3>=0){hb55(X,Y,WW,110,CRED,P(q3,0,.5));text('한 달 차이 184만',X+WW/2,Y+55,{f:'D',s:52,c:'#fff',alpha:P(q3,.3,.3)});}
        else text('?',960,385,{f:'D',s:110,c:C.gold});
        if(o4>=0){const t1=FR('o4',.2),t2=FR('o4',.5);
          if(T>t1){hb55(X,Y+170,WW*28/184,90,CBL,P(T,t1,.4));text('이자 28만',X+20,Y+300,{a:'left',f:'D',s:34,c:CBL});}
          if(T>t2){hb55(X+WW*28/184+8,Y+170,WW*106/184,90,CORG,P(T,t2,.4));text('더 일한 시간 106만',X+WW*28/184+WW*53/184,Y+300,{f:'D',s:34,c:CORG});}
          if(q4>=0){hb55(X+WW*134/184+16,Y+170,WW*50/184-16,90,CGRN,P(q4,0,.4));text('약 50만',X+WW*159/184,Y+300,{f:'D',s:44,c:CGRN});}}
        srcLine('예시 계산 (python3) · 400만 − 215만 6,880 = 184만 3,120 · 이자 27만 8,867 · 312시간 손 값과의 차이 106만 2,960 · 남는 50만 1,293');
      }else{
        text('이 50만 원 = 9,400만 원을 거는 값',960,160,{f:'D',s:54,c:C.gold,alpha:P(o5,0,.3),max:1800});
        const sh=T>FR('o5',.3);
        shops10(330,380,320,.42,sh?4.5:10,{});
        if(sh)text('3년 뒤 · 열 곳 중 4.5곳',960,720,{f:'D',s:44,c:'#fff',alpha:P(T,FR('o5',.3),.3)});
        if(T>FR('o5',.7))pill('본전이 되는 값은 6장에서',960,800,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.7),.3)});
        srcLine('국세청 100대 생활업종 통계 — 치킨전문점 3년 생존율 45.4% (2020 창업 → 2023, 아시아경제 · 세계일보 2025.4.29~30)');
      }
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('가게 몫을 세 칸으로 나누는 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['돈 값','손 값','위험 값','평균 치킨집'].forEach((s,i)=>pill(s,330+i*420,320,{s:36,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.5,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['창업비 · 생존율 · 금리 = 공공 통계 · 보도','장부 · 일하는 시간 = 예시','세금 따로 계산 안 함'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,360+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('치킨집 몫 쪼개기 계산서',960,200,{f:'D',s:104,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('같은 9,400만 · 몫 400만 vs 월급 215만 · 손 값 · 돈 값 · 위험 값',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    shop55(760,620,.62,{alpha:P(a,.2,.3)});drawMascot(1450,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 같은 9,400만, 두 갈래 ── */
  two:{draw(){
    const a=L('w1'),w2=L('w2'),w3=L('w3'),w4=L('w4');
    if(w4<0){
      text('치킨집 · 공개된 숫자',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop55(450,500,.8,{alpha:P(a,0,.3)});
      const q=K('w1',0);rowBox(1330,300,900,'평균 창업 비용',q>=0?'9,394만 원':'?',q>=0?CY:C.gold,{vs:50,alpha:P(a,.2,.3)});
      text('외식업 중 가장 높은 편',1330,385,{f:'D',s:28,c:C.dim,alpha:P(a,1,.3)});
      if(w2>=0){const q=K('w2',0);rowBox(1330,480,900,'전국 치킨전문점 2023',q>=0?'3만 9,789곳':'?',q>=0?'#fff':C.gold,{vs:48,ls:30});text('2020년 4만 2,743곳에서 3,000곳 가까이 줄었다',1330,565,{f:'D',s:28,c:C.dim,alpha:P(T,FR('w2',.6),.3)});}
      if(w3>=0){const q=K('w3',0);rowBox(1330,660,900,'가맹점 한 곳 1년 매출 2024',q>=0?'2억 7,960만':'?',q>=0?CGRN:C.gold,{vs:46,ls:28});text('한 달 약 2,330만 원',1330,745,{f:'D',s:30,c:CGRN,alpha:P(T,FR('w3',.7),.3)});}
      srcLine(w3>=0?'SBS Biz — 국가데이터처 2024 프랜차이즈 통계: 치킨 가맹점당 매출 2억 7,960만 원 · 가맹점당 종사자 2.1명':w2>=0?'SBS Biz — 국가데이터처 국가통계포털: 전국 치킨전문점 2023년 3만 9,789곳 · 2020년 4만 2,743곳':'세계일보 2025.7.12 — 치킨집 평균 창업 비용 9,394만 1,000원');
      return;}
    text('예시 두 사람 · 같은 9,400만 원',960,160,{f:'D',s:56,c:C.gold});
    const w5=L('w5'),w6=L('w6'),w7=L('w7'),q4=K('w4',0),q6=K('w6',0),YB=740,HM=1.0;
    person55(300,590,1.1,'#f2c9a0',{apron:true});text('첫 번째 사람',300,730,{f:'D',s:32});text('치킨집',300,772,{f:'D',s:30,c:C.dim});
    col55(620,YB,200,400,HM,CGRN,q4>=0?P(q4,0,.5):0,'사장님 몫',{vt:'400만',sub:'매출의 17%쯤'});
    if(w5>=0){person55(1620,590,1.1,'#c9d6f2',{hat:true,alpha:P(w5,0,.3)});text('두 번째 사람',1620,730,{f:'D',s:32,alpha:P(w5,0,.3)});text('주 40시간 월급',1620,772,{f:'D',s:30,c:C.dim,alpha:P(w5,0,.3)});
      bank55(1620,300,.35,{alpha:P(w5,.5,.3)});text('9,400만 예금',1620,400,{f:'D',s:28,c:CBL,alpha:P(w5,.7,.3)});
      col55(1180,YB,200,215.688,HM,CY,q6>=0?P(q6,0,.5):0,'월급',{vt:'215만 6,880',vs:38,sub:'1만 320원 × 209시간'});}
    if(w7>=0)stampBox('184만 원 더?',900,300,L('w7')-.2,{s:58,c:CRED,bg:'rgba(40,10,10,.95)'});
    srcLine('2026 최저시급 1만 320원 × 월 209시간(주 40시간 + 주휴) = 215만 6,880원 · 몫 400만 · 매출 대비 17%는 예시 (400 ÷ 2,330)');
  }},
  /* ── 184만 원 쪼개기 ── */
  split:{draw(){
    const a=L('s1');
    text('사장님 몫 400만 원 = 세 칸',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
    bills55(150,240,25,36,36,400,[],{});
    text('만 원짜리 400장',600,840-10,{f:'D',s:30,c:C.dim});
    const rows=[['s2','⏰','손 값','직접 일한 시간의 값',CORG],['s3','💰','돈 값','9,400만 원을 묶어 둔 값',CBL],['s4','⚠️','위험 값','닫으면 잃을 수 있는 돈을 건 값',CGRN]];
    rows.forEach(([id,em,t1,t2,col],i)=>{const t=L(id);if(t<0)return;group(1420,300+i*170,1,0,P(t,0,.3),()=>{panel(-400,-70,800,140,{bg:'rgba(6,13,32,1)',bd:col});emoji(em,-320,0,64);text(t1,-240,-22,{a:'left',f:'D',s:46,c:col});text(t2,-240,34,{a:'left',f:'D',s:28,c:'#fff',max:600});text('?',340,0,{f:'D',s:64,c:C.gold});});});
    if(L('s5')>=0)pill('먼저 겉으로 보이는 차이부터',1420,800,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(L('s5'),0,.3)});
    srcLine('예시 — 몫 400만 원을 세 칸으로 나눈다 (세 칸의 크기는 3 ~ 5장에서 계산)');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='4000000 − 2156880 =';bigS='1,843,120';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('−',' − ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?76:84,f:'D',c:done?'#b0302a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('몫 빼기 월급',1320,180,{f:'D',s:48,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3');
    if(c2>=0){const q=K('c2',0);rowBox(1320,310,1000,'400만 − 215만 6,880',q>=0?'184만 3,120':'?',q>=0?CRED:C.gold,{vs:54,ls:32});}
    if(c3>=0){[['− 돈 값',CBL],['− 손 값',CORG],['= 위험 값',CGRN]].forEach(([l,col],i)=>{const k=P(c3,.6+i*.8,.3);if(k>0)rowBox(1320,450+i*120,1000,l,i===2&&K('c3',0)>=0?'?':'?',col,{vs:54,alpha:k});});}
    if(c2<0)text('예시 계산 (python3): 4,000,000 − 2,156,880 = 1,843,120',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 돈 값 ── */
  money:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6');
    if(m4<0){
      text('두 번째 사람의 9,400만 원',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      bank55(480,460,.95,{amt:'9,400만 원',alpha:P(a,0,.3)});
      if(m2>=0){const q=K('m2',0);rowBox(1340,320,880,'순수저축성예금 금리 2026.10',q>=0?'연 3.56%':'?',q>=0?CY:C.gold,{vs:52,ls:30});}
      if(m3>=0){const q=K('m3',0);rowBox(1340,460,880,'9,400만 × 3.56% 나누기 12',q>=0?'27만 8,867':'?',q>=0?CBL:C.gold,{vs:52,ls:32});
        text('한 달 · 세금 떼기 전',1340,545,{f:'D',s:30,c:C.dim,alpha:P(T,FR('m3',.7),.3)});
        if(q>=0)for(let i=0;i<28;i++){const k=P(q,i*.03,.3);if(k<=0)continue;ctx.globalAlpha=k;ctx.fillStyle=CBL;rr(950+(i%14)*58,620+Math.floor(i/14)*60,50,48,5);ctx.fill();ctx.globalAlpha=1;}}
      srcLine(m2>=0?'이코노미스트 2026.11.25 — 한국은행 2026년 10월 금융기관 가중평균금리: 순수저축성예금 연 3.56% (신규취급액 기준)':'예시 — 두 번째 사람은 9,400만 원을 정기예금에');
      return;}
    if(m5<0){
      text('치킨집 사장님의 9,400만 원은',960,160,{f:'D',s:56,c:C.gold});
      shop55(560,500,.85,{});
      ['튀김기','간판','인테리어','가맹비'].forEach((s,i)=>pill(s,1380,300+i*110,{s:38,bg:'rgba(255,255,255,.92)',alpha:P(m4,.3+i*.4,.3)}));
      text('이자 0원',1380,770,{f:'D',s:60,c:CRED,alpha:P(m4,2.2,.3)});
      srcLine('돈이 가게 안의 물건으로 바뀌면 이자가 나오지 않는다 — 이 이자가 돈 값');
      return;}
    text('184만 원에서 돈 값을 빼면',960,160,{f:'D',s:56,c:C.gold});
    const q=K('m5',0),YB=760,HM=2.6;
    col55(560,YB,220,184.312,HM,CRED,1,'겉 차이',{vt:'184만 3,120',vs:40});
    col55(960,YB,220,27.8867,HM,CBL,1,'돈 값',{vt:'− 27만 8,867',vs:36});
    col55(1360,YB,220,156.4253,HM,CY,q>=0?P(q,0,.5):0,'남는 차이',{vt:'156만 4,253',vs:40});
    if(m6>=0)pill('기억해 둘 숫자 · 6장에서 다시',1360,200+60,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(m6,.5,.3)});
    srcLine('예시 계산 (python3): 1,843,120 − 278,867 = 1,564,253');
  }},
  /* ── 손 값 ── */
  hand:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h6=L('h6'),h7=L('h7'),h8=L('h8');
    if(h4<0){
      text('일주일 · 몇 시간을 일하나',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      text('월급 일자리',460,240,{f:'D',s:40,c:CY,alpha:P(a,0,.3)});week55(290,300,5,8,0,CY,P(a,.3,1.2));text('주 40시간',460,700,{f:'D',s:50,c:CY,alpha:P(a,1,.3)});
      if(h2>=0){const q=K('h2',0);text('치킨집 사장님 (예시)',1060,240,{f:'D',s:40,c:CORG});week55(890,300,6,12,2,CORG,q>=0?P(q,0,1.2):0);text(q>=0?'주 72시간':'?',1060,700,{f:'D',s:50,c:q>=0?CORG:C.gold});}
      if(h3>=0){const q=K('h3',0);rowBox(1620,420,440,'가맹점당 일하는 사람',q>=0?'2.1명':'?',q>=0?'#fff':C.gold,{vs:48,ls:24,h:110});text('외식 프랜차이즈 중 가장 적다',1620,510,{f:'D',s:26,c:C.dim,max:440});}
      srcLine(h3>=0?'SBS Biz — 국가데이터처 2024 프랜차이즈 통계: 치킨 가맹점당 종사자 2.1명 (외식 중 가장 적음)':'예시 가정 — 하루 12시간 × 주 6일 = 72시간 (칸 = 1시간, 오전 10시 ~ 밤 12시)');
      return;}
    if(h7<0){
      text('400만 원 = 만 원짜리 400장',960,160,{f:'D',s:56,c:C.gold});
      const q1=K('h4',1),qh=K('h6',0);
      bills55(150,240,25,36,36,400,[[322,CORG,q1>=0?P(q1,0,1.2):0],[28,CBL,h6>=0?P(h6,0,.6):0],[50,CGRN,qh>=0?P(qh,0,.6):0]],{});
      const q0=K('h4',0);
      rowBox(1420,300,800,'한 달 일한 시간',q0>=0?'312시간':'?',q0>=0?'#fff':C.gold,{vs:50});
      rowBox(1420,420,800,'손 값 (× 1만 320원)',q1>=0?'321만 9,840':'?',q1>=0?CORG:C.gold,{vs:46,ls:30,alpha:P(h4,.5,.3)});
      if(L('h5')>=0&&h6<0)pill('야간 가산 · 주휴 빼고 가장 낮게',1420,520,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(L('h5'),0,.3)});
      if(h6>=0){rowBox(1420,540,800,'돈 값','27만 8,867',CBL,{vs:46});rowBox(1420,660,800,'남는 위험 값',qh>=0?'50만 1,293':'?',qh>=0?CGRN:C.gold,{vs:50});}
      srcLine('예시 계산 (python3): 12시간 × 26일 = 312시간 · 312 × 10,320 = 3,219,840 · 4,000,000 − 278,867 − 3,219,840 = 501,293');
      return;}
    text('시급으로 바꾸면',960,160,{f:'D',s:56,c:C.gold});
    const q0=K('h7',0),q1=K('h7',1),X=440,WW=1150;
    text('최저시급',X-30,340,{a:'right',f:'D',s:38});hb55(X,300,WW*10320/12500,80,CY,1);text('1만 320원',X+WW*10320/12500+20,340,{a:'left',f:'D',s:42,c:CY});
    text('치킨집 사장님',X-30,480,{a:'right',f:'D',s:38});
    if(q0>=0){hb55(X,440,WW*11927/12500,80,CORG,P(q0,0,.6));text('1만 1,927원',X+WW*11927/12500+20,480,{a:'left',f:'D',s:42,c:CORG,alpha:P(q0,.4,.3)});}else text('?',X+300,480,{f:'D',s:70,c:C.gold});
    text('(400만 − 이자 27만 8,867) 나누기 312시간',960,600,{f:'D',s:34,c:C.dim});
    if(q1>=0&&h8<0)stampBox('+1,607원',960,730,K('h7',1),{s:70,c:CRED,bg:'rgba(40,10,10,.95)'});
    if(h8>=0)stampBox('184만 원 = 대부분 더 일한 시간',960,730,L('h8')-.1,{s:48,c:C.gold,bg:'rgba(40,30,0,.95)'});
    srcLine('예시 계산 (python3): 3,721,133 ÷ 312 = 11,926.7원 · 11,927 − 10,320 = 1,607원');
  }},
  /* ── 위험 값 (어두운 장) ── */
  risk:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6');
    if(r4<0){
      text(r2<0?'남은 50만 원 = 무엇의 값?':'3년을 버틴 비율',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      if(r2<0){bills55(560,260,10,80,56,50,[[50,CGRN,1]],{});text('위험 값 50만 원 = 만 원짜리 50장',960,880-40,{f:'D',s:38,c:CGRN,alpha:P(a,.3,.3)});return;}
      const q2=K('r2',0),q3=K('r3',0),YB=760,HM=5.4;
      col55(300,YB,190,53.8,HM,'rgba(255,255,255,.6)',q2>=0?P(q2,0,.5):0,'생활업종 평균',{vt:'53.8%',ls:30});
      col55(560,YB,190,45.4,HM,CRED,q3>=0?P(q3,0,.5):0,'치킨',{vt:'45.4%'});
      col55(820,YB,190,58.5,HM,CY,r3>=0&&T>FR('r3',.65)?1:0,'빵집',{vt:'58.5%'});
      col55(1080,YB,190,73.4,HM,CGRN,r3>=0&&T>FR('r3',.8)?1:0,'미용실',{vt:'73.4%'});
      if(q3>=0)shops10(1330,330,105,.16,4.54,{k:q3});
      if(q3>=0)text('치킨집 열 곳 · 3년 뒤',1540,560,{f:'D',s:30,c:'#fff'});
      srcLine('국세청 100대 생활업종 통계 (2019~2023, 2020 창업 → 2023 존속) — 아시아경제 2025.4.30 · 세계일보 2025.4.29: 3년 생존율 평균 53.8% · 치킨 45.4% · 제과 58.5% · 미용실 73.4%');
      return;}
    text('닫으면 9,400만 원은',960,160,{f:'D',s:56,c:C.gold});
    const q0=K('r5',0),q1=K('r5',1),X=200,WW=1100,Y=300;
    text('치킨집',X,Y-30,{a:'left',f:'D',s:36,c:'#fff'});
    if(q0<0){hb55(X,Y,WW,100,'rgba(255,255,255,.35)',1);text('9,400만',X+WW/2,Y+50,{f:'D',s:44});
      ['주방 기계 · 되팔면 크게 깎임','인테리어 · 돌려받을 수 없음'].forEach((s,i)=>pill(s,X+WW/2,Y+190+i*90,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(r4,.6+i*1.2,.3)}));}
    else{hb55(X,Y,WW*.2,100,CGRN,P(q0,0,.4));text('20% · 1,880만',X+12,Y+150,{a:'left',f:'D',s:34,c:CGRN});
      if(q1>=0){hb55(X+WW*.2+8,Y,WW*.8-8,100,CRED,P(q1,0,.5));text('잃는 돈 7,520만',X+WW*.6,Y+50,{f:'D',s:46,c:'#fff',alpha:P(q1,.3,.3)});}}
    if(r6>=0){text('두 번째 사람',X,Y+330,{a:'left',f:'D',s:36,c:'#fff'});hb55(X,Y+360,WW,100,CBL,P(r6,0,.5));text('9,400만 · 은행에 그대로',X+WW/2,Y+410,{f:'D',s:42,c:'#fff'});
      bank55(1600,520,.5,{alpha:P(r6,.2,.3)});
      stampBox('50만 원 = 이 차이를 건 값',1500,800,KE('r6',.6),{s:40,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    srcLine('예시 가정 — 닫을 때 20%를 돌려받는다 (중고 주방기기 매입 시세는 LF.32 참고) · 9,400만 × 80% = 7,520만');
  }},
  /* ── 본전이 되는 위험 값 ── */
  fair:{draw(){
    const a=L('f1'),f2=L('f2'),f3=L('f3'),f4=L('f4'),f5=L('f5'),f6=L('f6'),f7=L('f7');
    if(f5<0){
      text('3년 · 열 곳이 여는 달',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const X=200,WW=900,rh=52,Y=240;
      const lens=[36,36,36,36,36,30,24,18,12,6];
      text('0',X,Y-24,{f:'D',s:24,c:C.dim});text('36달',X+WW,Y-24,{f:'D',s:24,c:C.dim});
      lens.forEach((m,i)=>{const k=f2>=0?P(f2,i*.15,.6):(i<5?P(a,.3,.6):0);if(k<=0)return;const half=i===4;ctx.globalAlpha=half?.55:1;hb55(X,Y+i*rh,WW*m/36,rh-12,i<5?CGRN:CRED,k);ctx.globalAlpha=1;if(i>=5)emoji('🔒',X+WW*m/36+30,Y+i*rh+20,30,{alpha:k});});
      text('초록 4.5곳 = 3년을 다 엶 · 빨강 5.5곳 = 고르게 닫힘 (예시)',X+WW/2,Y+10*rh+20,{f:'D',s:26,c:C.dim,max:1000});
      if(f3>=0){const q=K('f3',0),q1=K('f3',1);rowBox(1490,300,700,'평균 여는 달',q>=0?'26.2달':'?',q>=0?CGRN:C.gold,{vs:52});
        rowBox(1490,430,700,'잃는 돈 평균',q1>=0?'4,106만':'?',q1>=0?CRED:C.gold,{vs:52});text('7,520만 × 54.6%',1490,515,{f:'D',s:28,c:C.dim});}
      if(f4>=0){const q=K('f4',0);rowBox(1490,620,700,'본전 위험 값 · 한 달',q>=0?'156만 9,000':'?',q>=0?CY:C.gold,{vs:46,ls:30});}
      srcLine('예시 계산 (python3): 0.454 × 36 + 0.546 × 18 = 26.17달 · 0.546 × 7,520만 = 4,105.9만 · ÷ 26.17 = 156만 8,822원 (3년을 넘긴 가게의 돈은 남아 있다고 본다)');
      return;}
    if(f7<0){
      text('어디서 본 숫자',960,160,{f:'D',s:56,c:C.gold});
      group(560,440,1,0,1,()=>{panel(-360,-180,720,360,{bg:'rgba(6,13,32,1)',bd:CY});text('본전 위험 값',0,-100,{f:'D',s:40,c:CY});text('156만 9,000',0,20,{f:'D',s:86,c:CY});});
      const q=K('f5',0);group(1360,440,1,0,P(T,q>=0?KT('f5',0):1e9,.3),()=>{panel(-360,-180,720,360,{bg:'rgba(6,13,32,1)',bd:'#fff'});text('3장 · 이자만 뺀 차이',0,-100,{f:'D',s:40});text('156만 4,253',0,20,{f:'D',s:86});});
      if(q<0)text('?',1360,440,{f:'D',s:120,c:C.gold});
      if(f6>=0){pill('주 40시간 일자리와만 비교하면 · 딱 본전',960,700,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(f6,0,.3)});
        if(T>FR('f6',.6))stampBox('사장님은 주 32시간 더',960,800-10,T-FR('f6',.6),{s:44,c:CORG,bg:'rgba(40,20,0,.95)'});}
      srcLine('예시 계산 (python3): 본전 1,568,822원 · 4,000,000 − 2,156,880 − 278,867 = 1,564,253원');
      return;}
    text('시간까지 넣으면',960,160,{f:'D',s:56,c:C.gold});
    const q=K('f7',0),YB=760,HM=2.6;
    col55(560,YB,240,50.13,HM,CGRN,1,'받는 위험 값',{vt:'50만'});
    col55(960,YB,240,156.88,HM,CY,1,'본전 위험 값',{vt:'157만'});
    text('3분의 1도 안 됨',560,520,{f:'D',s:40,c:CRED,alpha:P(f7,1,.3)});
    group(1490,470,1,0,P(T,q>=0?KT('f7',0):1e9,.3),()=>{panel(-320,-200,640,400,{bg:'rgba(6,13,32,1)',bd:CGRN});text('본전이 되는 몫',0,-120,{f:'D',s:40});text('507만 원',0,0,{f:'D',s:96,c:CGRN});text('이자 28 + 손 값 322 + 157',0,110,{f:'D',s:30,c:C.dim});});
    if(q<0)text('?',1490,470,{f:'D',s:120,c:C.gold});
    srcLine('예시 계산 (python3): 278,867 + 3,219,840 + 1,568,822 = 5,067,529원');
  }},
  /* ── 평균 치킨집은 ── */
  avg:{draw(){
    const a=L('a1'),a2=L('a2'),a3=L('a3'),a4=L('a4'),a5=L('a5');
    text('평균 치킨집은 얼마를 남기나',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
    const q0=K('a2',0),q1=K('a2',1),YB=760,HM=1.15;
    col55(330,YB,200,400,HM,'rgba(53,224,138,.55)',1,'예시 몫',{vt:'400만'});
    col55(630,YB,200,142.58,HM,CRED,q1>=0?P(q1,0,.5):0,'보도 평균',{vt:'약 142만',sub:'1,711만 나누기 12'});
    if(a2>=0)rowBox(1350,300,860,'치킨집 평균 연간 영업이익',q0>=0?'1,711만':'?',q0>=0?CRED:C.gold,{vs:52,ls:30});
    if(a3>=0){rowBox(1350,420,860,'외식업 전체 평균','2,246만',CY,{vs:48,alpha:P(a3,0,.3)});
      const q=K('a3',0);for(let i=0;i<10;i++){person55(980+i*82,640,.5,i<7&&q>=0?CRED:'rgba(255,255,255,.5)',{});}
      text(q>=0?'열 곳 중 일곱 곳 · 연 2,000만 미만':'?',1350,730,{f:'D',s:34,c:q>=0?CRED:C.gold});}
    if(a4>=0&&a5<0)pill('손 값을 빼기 전인지 뒤인지 · 기사에 없음',1350,810,{s:28,bg:'rgba(255,255,255,.92)',alpha:P(a4,0,.3)});
    if(a5>=0)stampBox('예시 400만 = 넉넉하게 잡은 숫자',1350,810,L('a5')-.1,{s:36,c:C.gold,bg:'rgba(40,30,0,.95)'});
    srcLine('세계일보 2025.7.12 — 치킨집 평균 연간 영업이익 1,711만 원 · 외식업 전체 2,246만 5,000원 · 72.2%가 연 2,000만 원 미만 (집계 기관 · 무엇을 뺀 값인지 기사에 없음)');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1');
    text('가정을 하나씩 바꾸면',960,150,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3)});
    const rows=[
      ['기준 · 주 72시간 · 20% 돌려받음 · 생존 45.4% · 몫 400만','위험 50만 / 본전 157만','#fff','k1',-1],
      ['주 60시간 (손 값 268만)','위험 103만',CGRN,'k2',0],['주 84시간','위험 −3만 5,000',CRED,'k2',1],
      ['닫을 때 10% 돌려받음','본전 176만',CRED,'k3',0],['닫을 때 30% 돌려받음','본전 137만',CY,'k3',1],
      ['3년 생존율 53.8% (생활업종 평균)','본전 125만',CY,'k4',0],['몫 500만 원','위험 150만',CGRN,'k5',0]];
    rows.forEach(([l,v,col,id,j],i)=>{const t0=L(id);if(t0<0)return;const q=j<0?1:K(id,j),on=j<0||q>=0;const y=240+i*86;
      group(960,y,1,0,j<0?P(t0,0,.3):(j===1?P(q,-.6,.3):P(t0,0,.3)),()=>{panel(-840,-38,1680,76,{bg:'rgba(6,13,32,1)',bd:on?col:'rgba(255,255,255,.3)',r:18});
        text(l,-800,3,{a:'left',f:'D',s:30,max:1100});text(on?v:'?',620,3,{f:'D',s:40,c:on?col:C.gold,max:420});});});
    if(L('k6')>=0)stampBox('몫 · 시간 · 돌려받는 비율 = 예시',960,838,L('k6')-.1,{s:36,c:C.gold,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): 260 × 10,320 = 2,683,200 → 1,037,933 · 364시간 → −35,347 · 10% 1,764,924 · 30% 1,372,719 · 53.8% 1,254,963 · 500만 → 1,501,293');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('가게 몫을 세 칸으로 나누는 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','내 몫','다 빼고 남는 돈 (매출 아님)','오늘: 400만 원'],['q3','묶인 돈의 이자','창업비 × 예금 금리 ÷ 12','오늘: 27만 8,867원'],['q4','일하는 시간','한 달 시간 × 시급','오늘: 312시간 · 322만'],
      ['q5','3년 생존율','업종마다 다르다 · 공개 통계','오늘: 치킨 45.4%'],['q6','돌려받는 비율','기계 · 인테리어가 팔리는 값','오늘: 20% (예시)']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('창업비 6,000만 · 몫 300만 · 한 달 260시간 (예시)',0,-250,{f:'D',s:38,max:1540});
      text('예금 3.56% · 최저시급 1만 320원 · 위험 값은?',0,-160,{f:'D',s:44,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('이자 · 6,000만 × 3.56% 나누기 12 = 17만 8,000',0,-60,{f:'D',s:38,alpha:P(b,0,.3),max:1540});text('손 값 · 260시간 × 1만 320 = 268만 3,200',0,10,{f:'D',s:38,alpha:P(b,1.2,.3),max:1540});}
      const k=K('q8',0);if(k>=0){text('13만 8,800원',0,150,{f:'D',s:120,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('치킨집 몫 쪼개기 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop55(330,520,.55,{alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['몫 400만 − 월급 215만 (예시)','184만',CRED,b,.3],['− 돈 값 (이자 3.56%)','27만 8,867',CBL,b2,.2],['− 손 값 (312시간)','321만 9,840',CORG,b2,1.6],['= 위험 값 · 본전은 157만','50만',CGRN,b2,3.2]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:32,vs:44});});
    }else{
      shop55(960,520,.7,{});
      stampBox('번 돈이 아니라 · 더 일한 시간과 건 돈의 값',960,800-10,c,{s:40,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('몫 = 손 값 + 돈 값 + 위험 값',1000,180,{s:34,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('생존율 · 창업비 · 금리 = 공공 통계 · 보도 · 장부 · 시간 = 예시 · 창업 권유 아님 · 📌 설명란',1000,180,{s:24,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 일주일에 몇 시간 가게에 계신가요?',0,4,{s:40,w:900,c:C.ink,max:1060});});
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
