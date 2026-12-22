/* ════════════════════════════════════════════════════════════════════
   장면 (LF.59 동네 카페 부가세 계산서 — 시설 1억 + 부가세 1,000만 · 첫 신고 환급 800만 · 1년 뒤 폐업 500만 (5% 칸 740만) · 반년 750 → 2년 0 · 파쇄 · 멸실 · 닫는 달 900만)
   원문: 토스페이먼츠 블로그 2022.2.22 세무사 기고 (잔존재화 과세표준 5% · 25% × 경과 과세기간 · 10% · 제10조 6항 · 다음 달 25일)
         한국세무사회 무료상담 2020.1.20 (과세기간당 25% · 2년 뒤 없음) · 부가가치세법 제49조 ① (casenote 사본) · 국세청 사전-2019-법령해석부가-0087 (2019.3.4)
         정책브리핑 2025.7.30 (점포철거비 400 → 600만)
   예시: 인테리어 6,000 · 기계 2,500 · 가구 1,500 · 5 ~ 6월 매출 3,000 (공급가액) · 재료 1,000 · 한 달 몫 300만
   중심 그림: 상표 없는 카페 앞 · 부가세 봉투(노랑) · 시설 카드 셋(벽 · 기계 · 의자) · 남은 값 막대 · 셔터 내린 카페.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','0','0','0','0','0','0','0','−','2','0','0','0','0','0','0','='];   // 10000000 − 2000000 = 8,000,000 (0 일곱 개 · 여섯 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPU='#b98cff', CGRY='#8a93a6';
const fmt=v=>Math.round(v).toLocaleString('ko-KR');

/* 상표 없는 동네 카페 앞 */
function cafe59(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#3a2f2a';ctx.fillRect(-300,-200,600,380);
  ctx.fillStyle='#2a221e';ctx.fillRect(-320,-270,640,70);text(o.label||'카페',0,-234,{f:'D',s:46,c:'#ffe3b8',max:560});
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#f4f0e6':'#c8553d';ctx.beginPath();ctx.moveTo(-320+i*80,-200);ctx.lineTo(-240+i*80,-200);ctx.lineTo(-250+i*80,-150);ctx.lineTo(-330+i*80,-150);ctx.closePath();ctx.fill();}
  if(!o.shut){
    ctx.fillStyle='#fff1d6';rr(-270,-130,540,260,10);ctx.fill();
    ctx.fillStyle='#7a5a44';ctx.fillRect(-270,60,540,70);
    machine59(-130,10,.55);
    ctx.fillStyle='#f4f0e6';rr(40,20,60,40,6);ctx.fill();ctx.strokeStyle='#f4f0e6';ctx.lineWidth=6;ctx.beginPath();ctx.arc(100,40,14,-1.4,1.4);ctx.stroke();
    for(let i=0;i<3;i++){ctx.fillStyle='#ffd27a';ctx.beginPath();ctx.arc(-160+i*160,-110,10,0,7);ctx.fill();ctx.strokeStyle='#59617a';ctx.lineWidth=2;line(-160+i*160,-130,-160+i*160,-118);}
  }else{
    ctx.fillStyle='#8a93a6';ctx.fillRect(-280,-140,560,320);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;for(let i=1;i<9;i++)line(-280,-140+i*35,280,-140+i*35);
    ctx.fillStyle='#fff';rr(-130,-80,260,150,8);ctx.fill();text(o.paper||'폐업',0,-5,{f:'D',s:60,c:'#c22',max:240});
  }
  ctx.fillStyle='#3b4252';ctx.fillRect(-340,180,680,10);
});}
/* 에스프레소 기계 */
function machine59(x,y,s){group(x,y,s,0,1,()=>{ctx.fillStyle='#c9ced9';rr(-120,-90,240,150,14);ctx.fill();ctx.fillStyle='#59617a';ctx.fillRect(-120,60,240,20);
  ctx.fillStyle='#1d2433';rr(-90,-60,180,40,8);ctx.fill();ctx.fillStyle='#35E08A';ctx.beginPath();ctx.arc(-60,-40,7,0,7);ctx.fill();
  ctx.fillStyle='#59617a';for(const dx of[-50,50]){ctx.fillRect(dx-12,-10,24,30);rr(dx-26,20,52,14,4);ctx.fill();}});}
/* 인테리어 벽 (나무 판 + 조명) */
function wall59(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#a8754f':'#8f6243';ctx.fillRect(-120+i*40,-90,40,180);}
  ctx.strokeStyle='#59617a';ctx.lineWidth=3;line(0,-90,0,-50);ctx.fillStyle='#ffd27a';ctx.beginPath();ctx.moveTo(-26,-30);ctx.lineTo(26,-30);ctx.lineTo(12,-52);ctx.lineTo(-12,-52);ctx.closePath();ctx.fill();
  ctx.fillStyle='#6b8f5e';ctx.beginPath();ctx.arc(-70,40,26,0,7);ctx.fill();ctx.fillStyle='#7a5a44';ctx.fillRect(-84,58,28,30);});}
/* 의자 + 탁자 */
function chair59(x,y,s){group(x,y,s,0,1,()=>{ctx.fillStyle='#c9ced9';rr(-20,-40,120,16,6);ctx.fill();ctx.fillRect(32,-26,12,80);ctx.fillRect(10,50,56,8);
  ctx.fillStyle='#a8754f';rr(-110,-80,14,130,4);ctx.fill();rr(-110,-10,80,14,4);ctx.fill();ctx.fillRect(-44,0,12,54);ctx.fillRect(-110,0,12,54);});}
/* 시설 카드 (그림 + 이름 + 값) */
function card59(x,y,kind,label,val,col,o={}){group(x,y,o.s||1,0,o.alpha??1,()=>{panel(-230,-110,460,220,{bg:'rgba(6,13,32,1)',bd:col,lw:4});
  group(-140,-5,.62,0,1,()=>{if(kind==='wall')wall59(0,0,1);else if(kind==='mach')machine59(0,10,.8);else chair59(10,0,1);});
  text(label,70,-44,{f:'D',s:32,c:C.dim,max:250});text(val,70,30,{f:'D',s:46,c:o.vc||col,max:250});
  if(o.strike){ctx.strokeStyle=CRED;ctx.lineWidth=10;line(-200,-80,200,80);line(-200,80,200,-80);}});}
/* 부가세 봉투 */
function env59(x,y,s,str,col,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle=col||CY;rr(-150,-95,300,190,14);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(-150,-95);ctx.lineTo(0,10);ctx.lineTo(150,-95);ctx.stroke();text(o.top||'부가세',0,-50,{f:'D',s:30,c:'#1d2433'});text(str,0,45,{f:'D',s:52,c:'#1d2433',max:270});});}
/* 사람 (사장님) */
function man59(x,y,s,col){group(x,y,s,0,1,()=>{ctx.fillStyle=col||'#c9ced9';ctx.beginPath();ctx.arc(0,-70,34,0,7);ctx.fill();rr(-46,-30,92,110,30);ctx.fill();});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function hbar59(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function arr59(x1,y,x2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const d=x2>x1?1:-1;line(x1,y,x2-22*d,y);ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x2-30*d,y-18);ctx.lineTo(x2-30*d,y+18);ctx.closePath();ctx.fill();}
function arrD59(x,y1,y2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;line(x,y1,x,y2-22);ctx.beginPath();ctx.moveTo(x,y2);ctx.lineTo(x-18,y2-30);ctx.lineTo(x+18,y2-30);ctx.closePath();ctx.fill();}
/* 세로 막대 (아래에서 위) */
function col59(x,YB,bw,v,HM,col,k,label,o={}){text(label,x,YB+40,{f:'D',s:o.ls||30,c:'#fff',max:o.lm||260});if(o.sub)text(o.sub,x,YB+78,{f:'D',s:24,c:C.dim,max:o.lm||260});
  if(k<=0){text('?',x,YB-70,{f:'D',s:70,c:C.gold});return;}const h=Math.max(6,v*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;rr(x-bw/2,YB-h,bw,h,10);ctx.fill();
  text(o.vt||fmt(v),x,YB-h-30,{f:'D',s:o.vs||40,c:col,alpha:P(k,.4,.3),max:o.lm||260});}
/* 달력 (11월) */
function cal59(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{panel(-280,-250,560,500,{bg:'#f4f0e6',r:20});ctx.fillStyle=CRED;rr(-280,-250,560,90,20);ctx.fill();ctx.fillRect(-280,-190,560,30);
  text(o.title||'11월',0,-205,{f:'D',s:48,c:'#fff'});
  const start=o.start??0,days=o.days??30;for(let d=1;d<=days;d++){const i=d-1+start,c=i%7,r=Math.floor(i/7);const cx=-240+c*80,cy=-120+r*72;
    text(d+'',cx,cy,{f:'D',s:30,c:d===o.mark?CRED:'#1d2433'});
    if(d===o.mark&&(o.k??1)>0){ctx.strokeStyle=CRED;ctx.lineWidth=6;ctx.beginPath();ctx.arc(cx,cy,32,0,6.29*Math.min(1,o.k??1));ctx.stroke();}}});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),o2=L('o2'),q2=K('o2',0);
      text('동네 카페 · 첫 부가세 신고',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      cafe59(480,500,.95,{alpha:P(a,0,.3)});
      group(1380,420,1,0,P(a,.3,.3),()=>{panel(-330,-170,660,340,{bg:'rgba(6,13,32,1)',bd:CGRN,lw:5});text('통장 · 입금',0,-110,{f:'D',s:40,c:C.dim});
        text(q0>=0?'+ 800만':'?',0,10,{f:'D',s:110,c:q0>=0?CGRN:C.gold});text('부가세 환급',0,110,{f:'D',s:36,c:'#fff'});});
      if(o2>=0){env59(1380,760,.55,'1,000만',CY,{alpha:P(o2,0,.3),top:'4월에 낸 부가세'});
        if(q2>=0)stampBox('넉 달 전 내가 낸 돈',1380,640,q2-.05,{s:46,c:C.gold,bg:'rgba(40,30,0,.95)'});}
      srcLine('예시 카페 — 상표 없는 그림 · 시설 1억 + 부가세 1,000만 · 첫 신고 매출 부가세 300 − 재료 100 − 시설 1,000 = −800만 (돌려받음)');
    }else if(T<CT('o5')){
      const o3=L('o3'),q3=K('o3',0),o4=L('o4'),q4=K('o4',0);
      text('1년 만에 문을 닫는 날',960,160,{f:'D',s:56,c:C.gold,alpha:P(o3,0,.3)});
      cafe59(480,500,.95,{shut:true,alpha:P(o3,0,.3)});
      rowBox(1380,350,820,'팔지도 않은 시설에',q3>=0?'부가세 500만':'?',q3>=0?CRED:C.gold,{vs:52,h:120,alpha:P(o3,.3,.3)});
      if(o4>=0){rowBox(1380,510,820,'인테리어가 5% 칸이면',q4>=0?'740만':'?',q4>=0?CRED:C.gold,{vs:52,h:120,alpha:P(o4,0,.3)});
        if(T>FR('o4',.7))rowBox(1380,670,820,'닫는 날에 따라','0원도',CGRN,{vs:52,h:120,alpha:P(T,FR('o4',.7),.3)});}
      srcLine('예시 계산 — 남은 값 = 산 값 × (1 − 25% × 지난 과세기간 수) · 1년 = 두 번 → 1억 × 50% × 10% = 500만 (세무사 안내 · 한국세무사회 상담)');
    }else if(T<CT('o6')){
      const o5=L('o5');
      text('팔지도 않았는데, 왜?',960,170,{f:'D',s:64,c:C.gold,alpha:P(o5,0,.3)});
      cafe59(560,520,.8,{shut:true,alpha:P(o5,0,.3)});
      text('?',1320,500,{f:'D',s:300,c:CRED,st:10,alpha:P(o5,.3,.3)});
      if(T>FR('o5',.5))pill('3장에서',1320,790,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.5),.3)});
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('폐업 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['돌려받은 돈','문 닫는 날','인테리어의 칸','닫는 날짜','뜯고 닫는 길'].forEach((s,i)=>pill(s,260+i*350,320,{s:32,bg:i===1?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['세금 규칙 = 법 조문 · 세무사 안내 · 국세청 해석','카페 장부 = 예시','내 가게는 세무사와 확인'].forEach((s,i)=>{const k=P(k10,.4+i*1.4,.3);if(k>0)pill(s,i===0?420:i===1?1010:1500,790,{s:27,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('동네 카페 부가세 계산서',960,200,{f:'D',s:104,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('환급 800만 · 문 닫는 날 500만 · 25%와 5% · 2년 · 뜯고 닫으면',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    cafe59(600,650,.55,{alpha:P(a,.2,.3)});env59(1060,650,.6,'800만',CGRN,{alpha:P(a,.3,.3),top:'환급'});drawMascot(1500,650,.65,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 예시 카페 ── */
  shop:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6');
    if(s4<0){
      text('예시 카페 · 시설',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const it=[['wall','인테리어','6,000만',CORG],['mach','기계 · 주방','2,500만',CBL],['chair','가구 · 집기','1,500만',CPU]];
      it.forEach(([k,l,v,col],j)=>{const q=K('s1',j);card59(420,305+j*205,k,l,q>=0?v:'?',q>=0?col:C.gold,{s:.88,alpha:P(a,j*.4,.3)});});
      const X=1320,WW=900;
      if(s2>=0){const q=K('s2',0);rowBox(X,320,WW,'시설값',q>=0?'1억':'?',q>=0?'#fff':C.gold,{vs:56,alpha:P(s2,0,.3)});}
      if(s3>=0){const q=K('s3',0),q1=K('s3',1);rowBox(X,460,WW,'+ 부가세 10%',q>=0?'1,000만':'?',q>=0?CY:C.gold,{vs:52,alpha:P(s3,0,.3)});
        rowBox(X,620,WW,'업체에 보낸 돈',q1>=0?'1억 1,000만':'?',q1>=0?CRED:C.gold,{vs:56,h:130,alpha:P(s3,.3,.3)});
        if(q>=0)env59(X+330,780,.4,'1,000만',CY,{alpha:P(q,0,.3)});}
      srcLine('예시 가정 — 시설값은 부가세를 뺀 값(공급가액) · 부가세율 10% · 상표 없는 그림');
      return;}
    text('4월 공사 · 5월 개업 · 반년마다 신고',960,160,{f:'D',s:52,c:C.gold,alpha:P(s4,0,.3),max:1800});
    const X0=200,DX=240,Y=330,mon=['1월','2월','3월','4월','5월','6월','7월'];
    ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=4;line(X0-40,Y,X0+6*DX+40,Y);
    mon.forEach((m,i)=>{text(m,X0+i*DX,Y+46,{f:'D',s:32,c:i===6?CY:'#fff'});ctx.fillStyle=i===3?CORG:i===4||i===5?CGRN:i===6?CY:'#59617a';ctx.beginPath();ctx.arc(X0+i*DX,Y,14,0,7);ctx.fill();});
    text('공사',X0+3*DX,Y-50,{f:'D',s:34,c:CORG,alpha:P(s4,.3,.3)});text('장사 두 달',X0+4.5*DX,Y-50,{f:'D',s:34,c:CGRN,alpha:P(s4,.8,.3)});text('첫 신고',X0+6*DX,Y-50,{f:'D',s:34,c:CY,alpha:P(s4,1.3,.3)});
    if(s5>=0){const q=K('s5',0),q1=K('s5',1);
      rowBox(560,560,760,'5 ~ 6월 매출 (부가세 뺀 값)',q>=0?'3,000만':'?',q>=0?CGRN:C.gold,{vs:48,ls:30,h:110,alpha:P(s5,0,.3)});
      rowBox(560,700,760,'재료 (원두 · 우유)',q1>=0?'1,000만':'?',q1>=0?CORG:C.gold,{vs:48,ls:30,h:110,alpha:P(s5,.3,.3)});}
    if(s6>=0){group(1400,630,1,0,P(s6,0,.3),()=>{panel(-380,-140,760,280,{bg:'rgba(6,13,32,1)',bd:CY});text('7월 첫 신고',0,-70,{f:'D',s:44,c:CY});text('낼 돈은?',0,40,{f:'D',s:80});});}
    srcLine('예시 가정 — 일반과세자 · 1 ~ 6월이 한 과세기간 · 매출 · 재료 금액은 이 편의 예시 (카드 매출 세액공제 등은 뺐다)');
  }},
  /* ── 계산기 ── */
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='10000000 − 2000000 =';bigS='8,000,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('−',' − ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?76:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('시설 부가세 1,000만 − 낼 돈 200만',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4');
    if(c2>=0){const q=K('c2',0);rowBox(1320,300,980,'손님에게 받은 부가세','300만',CGRN,{vs:44,alpha:P(c2,0,.3)});rowBox(1320,410,980,'− 재료 부가세','100만',CORG,{vs:44,alpha:P(c2,.6,.3)});
      rowBox(1320,520,980,'= 낼 돈',q>=0?'200만':'?',q>=0?'#fff':C.gold,{vs:48,alpha:P(c2,1,.3)});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,640,980,'− 시설 부가세','1,000만',CY,{vs:44,alpha:P(c3,0,.3)});
      rowBox(1320,770,980,'돌려받는 돈',q>=0?'800만':'?',q>=0?CGRN:C.gold,{vs:60,h:120,alpha:P(c3,.4,.3)});}
    if(c4>=0)stampBox('두 달 장사에 + 800만',480,560,P(c4,.2,.1)*2,{s:56,c:CGRN,bg:'rgba(0,40,20,.95)'});
    if(c2<0)text('예시 계산 (python3): 3,000,000 − 1,000,000 − 10,000,000 = −8,000,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 돌려받은 800만 ── */
  back:{draw(){
    const a=L('b1'),b2=L('b2'),b3=L('b3'),b4=L('b4'),b5=L('b5'),b6=L('b6');
    if(b4<0){
      text('800만 원은 어디서 왔을까',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      if(b2<0){text('?',960,500,{f:'D',s:260,c:C.gold,alpha:P(a,.3,.3)});return;}
      const q2=K('b2',0),q3=K('b3',0),sp=b3>=0?E.out(P(b3,0,1)):0;
      env59(960,330,.9,q2>=0?'1,000만':'?',CY,{alpha:P(b2,0,.3),top:'4월에 낸 부가세'});
      if(b3>=0){
        const X0=360,WW=1200,y=600;ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,110,12);ctx.fill();
        hbar59(X0,y,WW*.2,110,CGRY,sp);hbar59(X0+WW*.2,y,WW*.8,110,CGRN,q3>=0?P(q3,0,.6):0);
        text('200만',X0+WW*.1,y+57,{f:'D',s:40,alpha:P(b3,.4,.3)});text('손님 부가세와 맞바꿈',X0+WW*.1,y+160,{f:'D',s:30,c:C.dim,alpha:P(b3,.6,.3),max:400});
        if(q3>=0){text('800만 · 돌아옴',X0+WW*.6,y+57,{f:'D',s:48,c:C.ink,alpha:P(q3,.2,.3)});}
      }
      srcLine('예시 계산 — 시설 부가세 1,000만 = 매출 부가세 300 − 재료 100 으로 200만 상쇄 + 돌려받음 800만');
      return;}
    if(b5<0){
      text('통장으로 보면',960,160,{f:'D',s:56,c:C.gold,alpha:P(b4,0,.3)});
      const YB=500;ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=4;line(200,YB,1720,YB);
      text('4월',420,YB+50,{f:'D',s:36});text('5 ~ 6월',960,YB+50,{f:'D',s:36});text('여름',1500,YB+50,{f:'D',s:36});
      group(420,YB,1,0,P(b4,0,.3),()=>{ctx.fillStyle=CRED;rr(-110,80,220,210,12);ctx.fill();text('− 1억 1,000만',0,330,{f:'D',s:44,c:CRED,max:400});text('시설 + 부가세',0,180,{f:'D',s:28,c:'#fff',max:200});});
      group(960,YB,1,0,P(b4,.5,.3),()=>{text('장사',0,-80,{f:'D',s:40,c:C.dim});});
      group(1500,YB,1,0,P(b4,1,.3),()=>{ctx.fillStyle=CGRN;rr(-110,-130,220,120,12);ctx.fill();text('+ 800만',0,-170,{f:'D',s:48,c:CGRN});text('환급',0,-70,{f:'D',s:30,c:C.ink});});
      const q=K('b4',0);if(q>=0)stampBox('가게가 번 돈 0원',1260,760,q-.05,{s:56,c:CRED,bg:'rgba(40,10,10,.95)'});
      srcLine('예시 — 환급은 내가 낸 부가세가 돌아온 것 · 장사로 남긴 돈(매출 − 비용)과는 따로');
      return;}
    text('부가세는 맡아 두는 세금',960,160,{f:'D',s:56,c:C.gold,alpha:P(b5,0,.3)});
    man59(300,520,1.1,'#c9ced9');text('손님',300,640,{f:'D',s:36});
    cafe59(960,500,.55,{});text('가게 = 맡아 둠',960,660,{f:'D',s:36,c:CY});
    group(1600,480,1,0,1,()=>{ctx.fillStyle='#24427a';ctx.fillRect(-150,-110,300,220);ctx.fillStyle='#1b2f57';ctx.beginPath();ctx.moveTo(-170,-110);ctx.lineTo(0,-180);ctx.lineTo(170,-110);ctx.closePath();ctx.fill();text('나라',0,0,{f:'D',s:52,c:'#fff'});});
    arr59(400,420,750,CY,8);arr59(1170,420,1430,CY,8);text('부가세',575,380,{f:'D',s:30,c:CY});text('신고 · 납부',1300,380,{f:'D',s:30,c:CY});
    if(T>FR('b5',.55)&&!(b6>=0&&T>=KE('b6',.7)))pill('시설 부가세 = 사업에 쓰는 물건이라 돌려받음',960,780,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('b5',.55),.3)});
    if(b6>=0){const q=T-KE('b6',.7);if(q>=0)stampBox('사업에 안 쓰게 되는 날',960,780,q-.05,{s:54,c:CRED,bg:'rgba(40,10,10,1)'});}
  }},
  /* ── 문 닫는 날 (어두운 장) ── */
  close:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d6=L('d6'),d7=L('d7'),d8=L('d8'),d9=L('d9');
    if(d6<0){
      text('1년 만에 문을 닫는 날',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      cafe59(420,500,.8,{shut:true,alpha:P(a,0,.3)});
      if(d2>=0&&d4<0){group(1280,430,1,0,P(d2,0,.3),()=>{panel(-500,-200,1000,400,{bg:'#f4f0e6',r:16});text('부가가치세법 제10조 ⑥',0,-140,{f:'D',s:42,c:'#24427a'});
          text('폐업할 때 남아 있는 재화',0,-50,{f:'D',s:46,c:'#1d2433'});const q=K('d2',0);text('= 자기에게 공급한 것으로 본다',0,40,{f:'D',s:46,c:q>=0?'#c22':'#1d2433',max:940});
          text('(매입세액을 공제받은 재화)',0,130,{f:'D',s:30,c:'#59617a'});});
        if(d3>=0){const q=K('d3',0);if(q>=0)stampBox('판 것처럼',1280,720,q-.05,{s:64,c:CRED,bg:'rgba(40,10,10,1)'});}}
      if(d4>=0){group(1300,470,1,0,P(d4,0,.3),()=>{env59(-300,-60,.7,'800만',CGRN,{top:'돌려받은 부가세'});arr59(-120,-60,120,'#fff',8);
          group(300,-40,1,0,1,()=>{card59(0,0,'mach','남은 시설','사장님 몫',CY,{s:.9});});});
        if(d5>=0)pill('돌려받은 물건만 · 돌려받지 않은 물건은 빠짐',1300,760,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(d5,0,.3)});}
      srcLine('부가가치세법 제10조 ⑥ — 세무사 기고(토스페이먼츠 2022.2.22) · 국세청 사전-2019-법령해석부가-0087 인용 · law.go.kr 머리글 법률 제21065호(2026.1.2 시행)');
      return;}
    text('남은 값 · 반년마다 25%',960,160,{f:'D',s:56,c:C.gold,alpha:P(d6,0,.3)});
    const X0=260,WW=1400,y=300,hh=130;
    ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,hh,12);ctx.fill();
    const q6=K('d6',0),q7=K('d7',0);
    for(let i=0;i<4;i++){const cut=i<2&&q7>=0?P(q7,i*.4,.4):0;const col=i<2?(cut>0?'rgba(255,77,77,.25)':CORG):CORG;
      ctx.fillStyle=col;rr(X0+i*WW/4+4,y,WW/4-8,hh,10);ctx.fill();text(i<2&&cut>0?'반년 지남':'25%',X0+(i+.5)*WW/4,y+hh/2+3,{f:'D',s:38,c:i<2&&cut>0?CRED:C.ink,alpha:q6>=0?1:.4});}
    text('시설 1억',X0-30,y+hh/2,{a:'right',f:'D',s:30,c:'#fff'});
    if(q7>=0){text('남은 값 5,000만',X0+WW*.75,y+hh+50,{f:'D',s:44,c:CORG,alpha:P(q7,.8,.3)});}
    if(d8>=0){const q=K('d8',0);rowBox(960,620,1000,'남은 값 5,000만 × 10%',q>=0?'500만':'?',q>=0?CRED:C.gold,{vs:64,h:140,alpha:P(d8,0,.3)});}
    if(d9>=0){const q=K('d9',0);if(q>=0)stampBox('800만 중 500만이 돌아간다',960,790,q-.05,{s:50,c:CRED,bg:'rgba(40,10,10,1)'});}
    srcLine('세무사 안내 — 기타 감가상각자산 = 취득가액 × (1 − 25% × 지난 과세기간 수) · 과세기간 = 반년 (한국세무사회 상담 2020 · 토스페이먼츠 기고 2022)');
  }},
  /* ── 인테리어는 어느 칸 ── */
  which:{draw(){
    const a=L('w1'),w2=L('w2'),w3=L('w3'),w4=L('w4'),w5=L('w5');
    text('인테리어 6,000만 · 1년 뒤 남은 값',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
    wall59(960,330,.9,{alpha:P(a,0,.3)});text('?',960,330,{f:'D',s:120,c:C.gold,st:8,alpha:w2<0?P(a,.4,.3):0});
    const YB=760,HM=.05;
    group(0,0,1,0,P(a,.3,.3),()=>{
      text('기계와 같은 칸 (25%)',470,250,{f:'D',s:38,c:CORG});
      col59(370,YB,150,3000,HM,CORG,P(a,.6,.5),'인테리어',{vt:'3,000만'});col59(570,YB,150,2000,HM,CBL,P(a,.9,.5),'기계 · 가구',{vt:'2,000만'});});
    if(w2>=0){const q=K('w2',0);group(0,0,1,0,P(w2,0,.3),()=>{text('건물 · 구축물 칸 (5%)',1450,250,{f:'D',s:38,c:CPU});
        col59(1350,YB,150,5400,HM,CPU,q>=0?P(q,0,.6):0,'인테리어',{vt:'5,400만'});col59(1550,YB,150,2000,HM,CBL,P(w2,.5,.5),'기계 · 가구',{vt:'2,000만'});});}
    if(w3>=0){const q=K('w3',0);rowBox(470,860-40,520,'부가세','500만',CRED,{vs:46,h:84,alpha:P(w3,0,.3)});rowBox(1450,860-40,520,'부가세',q>=0?'740만':'?',q>=0?CRED:C.gold,{vs:46,h:84,alpha:P(w3,.3,.3)});}
    if(w4>=0&&w5<0)pill('어느 칸인지 = 공사 내용 · 해석 따라',960,600,{s:26,bg:'rgba(255,255,255,.95)',alpha:P(w4,0,.3)});
    if(w5>=0){const q=K('w5',0);if(q>=0)stampBox('240만 차이',960,600,q-.05,{s:50,c:CRED,bg:'rgba(40,10,10,.95)'});}
    if(w3<0)srcLine('세무사 안내 — 건물 · 구축물 = 취득가액 × (1 − 5% × 지난 과세기간 수) · 1년(두 번) = 90% 남음 · 인테리어의 칸은 예시로 두 경우를 나란히');
  }},
  /* ── 닫는 날을 바꾸면 ── */
  time:{draw(){
    const a=L('t1'),t2=L('t2'),t3=L('t3'),t4=L('t4'),t5=L('t5'),t6=L('t6'),t7=L('t7');
    text('문 닫는 날 · 다시 내는 부가세',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
    const YB=700,HM=.42,xs=[420,820,1220,1620],lab=['반년','1년','1년 반','2년'],v25=[750,500,250,0],v5=[870,740,610,480];
    ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(220,YB,1800,YB);
    env59(200,330,.45,'800만',CGRN,{alpha:P(a,.3,.3),top:'돌려받음'});
    const ks=[t2>=0?P(K('t2',0),0,.5):0,t3>=0?P(T-CT('t3'),.2,.5):0,t3>=0?P(K('t3',0),0,.5):0,t4>=0?P(K('t4',0),0,.5):0];
    xs.forEach((x,i)=>{const dx=t5>=0?-70:0;
      if(i===3&&ks[3]>0){text('0원',x+dx,YB-50,{f:'D',s:50,c:CGRN,alpha:ks[3]});text(lab[i],x,YB+40,{f:'D',s:32});}
      else col59(x+dx,YB,120,v25[i],HM,CORG,ks[i],i===3?'':lab[i],{vt:v25[i]+'만',lm:240});
      if(i===3&&ks[3]<=0)text(lab[i],x,YB+40,{f:'D',s:32});
      if(t5>=0){const k=i===3?P(K('t5',0),0,.5):P(t5,.2+i*.3,.5);col59(x+70,YB,120,v5[i],HM,CPU,k,'',{vt:v5[i]+'만',lm:240});}});
    if(t5>=0){pill('25% 칸',1250,250,{s:30,bg:CORG,alpha:P(t5,0,.3)});pill('인테리어 5% 칸',1500,250,{s:30,bg:CPU,alpha:P(t5,0,.3)});}
    if(t6>=0&&t7<0)pill('과세기간 세는 법 = 산 날 · 닫는 날이 어느 반년에 드는지 → 세무사와 맞춰 보기',960,820,{s:28,bg:'rgba(255,255,255,.95)',alpha:P(t6,0,.3)});
    if(t7>=0){const q=K('t7',0);if(q>=0)stampBox('쓰고 남은 값만큼 내는 세금',960,822,q-.05,{s:50,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    if(t6<0)srcLine('예시 계산 — 기계 · 가구 4,000만 + 인테리어 6,000만 · 25% 칸: 1억 × (1 − 0.25n) × 10% · 5% 칸 인테리어: 6,000 × (1 − 0.05n) · 5% 칸은 스무 번(10년)에 0원');
  }},
  /* ── 뜯고 닫으면 ── */
  tear:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6'),r7=L('r7');
    if(r4<0){
      text('문 닫기 전에 뜯으면?',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const sh=Math.max(0,Math.sin(T*18))*(r2>=0?0:1)*P(a,.5,.3);
      wall59(400,500,1.6,{alpha:P(a,0,.3)});emoji('🔨',560,380-sh*30,140,{alpha:P(a,.4,.3),rot:-.5+sh*.4});
      if(r2>=0){group(1240,480,1,0,P(r2,0,.3),()=>{panel(-540,-260,1080,520,{bg:'#f4f0e6',r:16});text('국세청 사전-2019-법령해석부가-0087 (2019.3.4)',0,-205,{f:'D',s:30,c:'#24427a',max:1000});
          text('음식점 · 부가세를 돌려받은 인테리어',0,-120,{f:'D',s:38,c:'#1d2433',max:1000});const q=K('r2',0);text('폐업 전에 파쇄 · 멸실했다면',0,-40,{f:'D',s:46,c:q>=0?'#c22':'#1d2433',max:1000});
          text('→ 폐업 때 남은 재화가 아니다',0,40,{f:'D',s:46,c:'#1d2433',max:1000});text('없앴는지는 관련 사실을 모아 판단',0,130,{f:'D',s:32,c:'#59617a',alpha:r3>=0?1:.3,max:1000});});
        if(r3>=0){const q=K('r3',0);if(q>=0)stampBox('사실판단',1240,790,q-.05,{s:60,c:CRED,bg:'rgba(40,10,10,1)'});}}
      srcLine('국세청 사전-2019-법령해석부가-0087 (법령해석과-528, 2019.3.4) — 알법(albup.co.kr) 게재 회신 원문');
      return;}
    if(r5<0){
      text('인테리어를 없애고 닫으면 · 1년 뒤',960,160,{f:'D',s:52,c:C.gold,alpha:P(r4,0,.3),max:1800});
      card59(520,400,'wall','인테리어','뜯음',CGRY,{alpha:P(r4,0,.3),strike:true,vc:CGRY});
      card59(520,660,'mach','기계 · 가구','2,000만',CBL,{alpha:P(r4,.3,.3)});
      const q=K('r4',0);rowBox(1320,420,820,'뜯지 않으면 (25% 칸)','500만',CGRY,{vs:46,alpha:P(r4,.5,.3)});
      rowBox(1320,580,820,'뜯고 닫으면',q>=0?'200만':'?',q>=0?CGRN:C.gold,{vs:56,h:120,alpha:P(r4,.8,.3)});
      srcLine('예시 계산 — 기계 · 가구 4,000만 × 50% × 10% = 200만 · 인테리어를 실제로 없앴는지는 사실판단 (증빙)');
      return;}
    text('뜯는 데도 돈이 든다',960,160,{f:'D',s:56,c:C.gold,alpha:P(r5,0,.3)});
    cafe59(460,480,.8,{shut:true,paper:'원상복구',alpha:P(r5,0,.3)});
    if(r6>=0){const q=K('r6',0);group(1320,430,1,0,P(r6,0,.3),()=>{panel(-440,-180,880,360,{bg:'rgba(6,13,32,1)',bd:CBL});text('폐업 점포 철거비 지원 한도',0,-110,{f:'D',s:38,c:CBL});
        text('400만',-200,20,{f:'D',s:70,c:CGRY});arr59(-60,20,80,'#fff',8);text(q>=0?'600만':'?',230,20,{f:'D',s:80,c:q>=0?CGRN:C.gold});text('2025년 7월 발표',0,120,{f:'D',s:30,c:C.dim});});}
    if(r7>=0){const q=K('r7',0);if(q>=0)stampBox('언제 뜯고 무엇을 남기나',960,780,q-.05,{s:52,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    srcLine('정책브리핑 2025.7.30 — 희망리턴패키지 원스톱폐업지원 점포철거비 최대 400만 → 600만 원 (2차 추경 뒤 폐업 소상공인 · 지금 공고는 따로 확인)');
  }},
  /* ── 닫는 달의 통장 ── */
  cash:{draw(){
    const a=L('x1'),x2=L('x2'),x3=L('x3'),x4=L('x4'),x5=L('x5'),x6=L('x6'),x7=L('x7');
    if(x4<0){
      text('문 닫는 달의 통장',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      cafe59(420,500,.7,{shut:true,paper:'10/30 폐업',alpha:P(a,0,.3)});
      if(x2>=0){const q=K('x2',0);cal59(1300,520,.95,{alpha:P(x2,0,.3),start:0,days:30,mark:25,k:q>=0?P(q,0,.6):0});
        if(q>=0)pill('다음 달 25일까지 신고 · 납부',1300,830,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(q,0,.3)});}
      if(x3>=0)pill('마지막 반년 매출 부가세 + 남은 시설 부가세',700,800,{s:30,bg:'rgba(255,255,255,.95)',alpha:P(x3,0,.3)});
      srcLine('부가가치세법 제49조 ① — 폐업하는 경우 폐업일이 속한 달의 다음 달 25일 이내 신고 (casenote 사본, 법률 제20614호) · 예: 10월 30일 폐업 → 11월 25일 (세무사 기고)');
      return;}
    text('11월 25일에 한 번에',960,160,{f:'D',s:56,c:C.gold,alpha:P(x4,0,.3)});
    const q0=K('x4',0),q1=K('x4',1),X0=300,y=300,WW=1320,hh=130,u=WW/900;
    ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,hh,12);ctx.fill();
    hbar59(X0,y,400*u,hh,CORG,q0>=0?P(q0,0,.5):0);hbar59(X0+400*u,y,500*u,hh,CRED,q0>=0?P(q0,.4,.5):0);
    if(q0>=0){text('넉 달 매출 부가세 400만',X0+200*u,y+hh/2+3,{f:'D',s:34,c:C.ink,alpha:P(q0,.2,.3),max:400*u-20});text('남은 시설 500만',X0+650*u,y+hh/2+3,{f:'D',s:38,c:'#fff',alpha:P(q0,.6,.3)});}
    else text('?',X0+WW/2,y+hh/2,{f:'D',s:80,c:C.gold});
    text(q1>=0?'= 900만':'= ?',X0+WW+30,y+hh/2,{a:'left',f:'D',s:44,c:q1>=0?CRED:C.gold,max:220});
    if(x5>=0){const q=K('x5',0);for(let i=0;i<3;i++){const k=q>=0?P(q,i*.2,.3):0;if(k<=0)continue;group(X0+(i+.5)*WW/3,y+300,E.back(k),0,1,()=>{panel(-200,-90,400,180,{bg:'rgba(6,13,32,1)',bd:CGRN});text('한 달 몫',0,-35,{f:'D',s:30,c:C.dim});text('300만',0,30,{f:'D',s:52,c:CGRN});});}
      if(q>=0)stampBox('석 달 치',960,800,q-.05+.6,{s:56,c:CRED,bg:'rgba(40,10,10,.95)'});}
    if(x6>=0&&x7<0){group(0,0,1,0,P(x6,0,.3),()=>{ctx.fillStyle='rgba(6,13,32,1)';ctx.fillRect(0,480,W,420);env59(700,640,.7,'800만',CGRN,{top:'여름 환급'});ctx.strokeStyle=CRED;ctx.lineWidth=12;line(570,560,830,720);line(570,720,830,560);
        text('번 돈인 줄 알고 썼다면',1280,620,{f:'D',s:50,c:'#fff'});text('닫는 달에 마련할 곳이 없다',1280,700,{f:'D',s:40,c:CRED});});}
    if(x7>=0){group(0,0,1,0,P(x7,0,.3),()=>{ctx.fillStyle='rgba(6,13,32,1)';ctx.fillRect(0,480,W,420);env59(560,640,.6,'800만',CGRN,{top:'환급'});arr59(720,640,960,'#fff',8);env59(1120,640,.5,'떼어 둠',CY,{top:'따로'});});
      const q=K('x7',0);if(q>=0)stampBox('가장 싼 준비',1560,640,q-.05,{s:56,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    if(x6<0)srcLine('예시 계산 — 7 ~ 10월 매출 6,000만 × 10% − 재료 2,000만 × 10% = 400만 · + 500만 = 900만 · 900 나누기 예시 몫 300 = 3');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5');
    text('가정을 하나씩 바꾸면 · 1년 뒤 다시 내는 부가세',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(k3>=0&&k5<0){
      if(k4<0){group(960,500,1,0,P(k3,0,.3),()=>{
          card59(-420,-80,'mach','기계 · 가구 많으면','2년 뒤 0원',CGRN,{});card59(420,-80,'wall','인테리어 많고 5%','오래 남음',CPU,{});
          text('같은 1억이라도 구성에 따라',0,160,{f:'D',s:44});});return;}
      group(960,480,1,0,P(k4,0,.3),()=>{panel(-700,-200,1400,400,{bg:'rgba(6,13,32,1)',bd:C.gold});text('살 때 부가세를 돌려받지 않은 물건',0,-90,{f:'D',s:46,max:1340});
        text('→ 문 닫는 날 다시 낼 것도 없음',0,10,{f:'D',s:52,c:CGRN});text('돌려받은 만큼만 다시 묻는 구조',0,110,{f:'D',s:40,c:C.dim,alpha:P(k4,1.5,.3)});});
      srcLine('세무사 기고 — 잔존재화 = 매입세액 공제를 받았는데 폐업 시점에 남아 있는 물건');return;}
    const YB=720,HM=.4;ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(200,YB,1720,YB);
    col59(460,YB,200,500,HM,CGRY,P(a,.3,.5),'기준 · 시설 1억',{vt:'500만',lm:340});
    const q2=K('k2',0),q21=K('k2',1);
    if(k2>=0){col59(960,YB,200,250,HM,CGRN,q2>=0?P(q2,0,.5):0,'시설 5,000만',{vt:'250만',lm:340});col59(1460,YB,200,1000,HM,CRED,q21>=0?P(q21,0,.5):0,'시설 2억',{vt:'1,000만',lm:340});}
    if(k5>=0)stampBox('시설값 · 칸 · 닫는 날 = 예시',760,300,P(k5,0,.2)*2,{s:44,c:C.gold,bg:'rgba(40,30,0,.92)'});
    srcLine('예시 계산 — 모두 25% 칸 · 1년(두 번) 뒤: 5,000만 × 50% × 10% = 250만 · 2억 × 50% × 10% = 1,000만');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('폐업 전에 볼 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','돌려받은 시설 부가세','개업 때 환급 중 시설 몫','오늘: 1,000만 (환급 800만)'],['q3','지난 과세기간 수','산 뒤 반년이 몇 번','오늘: 두 번 (1년)'],['q4','칸','기계 · 가구 25% · 건물 · 구축물 5%','오늘: 500만 또는 740만'],
      ['q5','뜯는 날','폐업 전 철거 · 증빙','오늘: 뜯으면 200만'],['q6','다음 달 25일','닫는 달 다음 달에 한 번에','오늘: 900만 = 석 달 치']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('기계 · 가구 3,000만 · 부가세 돌려받고 삼 · 과세기간 세 번 뒤 폐업 (예시)',0,-250,{f:'D',s:34,max:1540});
      text('다시 낼 부가세는?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('3,000만 × (1 − 25% × 3) = 750만',0,-60,{f:'D',s:40,alpha:P(b,0,.3),max:1540});text('750만 × 10%',0,10,{f:'D',s:40,alpha:P(b,1.6,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('750만',-320,150,{f:'D',s:100,c:CY,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('75만',360,150,{f:'D',s:100,c:CRED,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('동네 카페 부가세 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      cafe59(330,420,.45,{alpha:P(a,0,.3)});cafe59(330,730,.45,{shut:true,alpha:P(a,.2,.3)});
      const b=L('e2'),b2=L('e3'),b3=L('e3b');
      const rows=[['첫 신고 환급 (넉 달 전 낸 돈)','+ 800만',CGRN,b,.2],['1년 뒤 문 닫는 날 (25% 칸)','− 500만',CRED,b2,.3],['인테리어가 5% 칸이면','− 740만',CRED,b2,2.5],['폐업 전 실제로 없앤 시설','안 붙을 수 있음',CY,b3,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:32,vs:42});});
    }else{
      env59(960,430,1.1,'800만',CGRN,{top:'첫 환급'});
      stampBox('보너스가 아니라 · 문 닫는 날까지 맡아 둔 돈',960,770,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('e5');if(e>=0&&L('e6')<0)pill('법 조문 · 세무사 안내 · 국세청 해석 · 장부 = 예시 · 세무 상담 · 창업 권유 아님 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e6');if(f>=0&&L('e7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 개업 때 돌려받은 부가세, 어디에 쓰셨나요?',0,4,{s:38,w:900,c:C.ink,max:1060});});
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
