/* ════════════════════════════════════════════════════════════════════
   장면 (LF.63 동네 복권방 명당 계산서 — 1등 확률 1/8,145,060 · 동네 가게 한 주 1만 2,000게임 → 13년에 한 번
         · 명당 40만 게임(한 주 4억, 보도 '알려졌다') → 20주에 한 번 · 33배 · 동네 33곳 = 명당 한 곳 · 10년 25번씩 → 0번 15 · 1번 12 · 2번+ 6
         · 몫 5% = 한 주 60만 · 1년 3,120만 (보도 평균 3,102만) · 당첨금 몫 0원 · 1등 뒤 +30% = +936만 · 명당 한 주 2,000만
         · 2024 판매 5조 9,562억 → 계산 731명 · 실제 763명 · 최다 주 15.5명 · 최소 주 13.4명 · 1128회 63명 4억 1,992만 vs 1147회 8명 33억 2,300만
         · 5만 727건 → 52만 원 · 명당 가는 값 1.5시간 × 10,320 = 1만 5,480 = 3.1배 · 손잡이 6,000 / 3만 → 26 / 5.2년 · 10 / 50% → 312 / 1,560만 · 3시간 3만 960)
   원문: 아시아경제 2024.4.7 · 세계일보 2025.1.30 · 세계일보 2024.7.14 · 뉴시스 2024.11.23
   예시: 동네 가게 한 주 1만 2,000게임 · 1등 뒤 판매 +30% · 명당까지 왕복 1시간 + 줄 30분
   중심 그림: 로또 용지(공 여섯 개) · 복권방 가게 · 1등 현수막 · 줄 선 사람 · 추첨 공.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','2','0','0','0','×','5','0','='];   // 12000 × 50 = 600,000
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPU='#b98cff', CGRY='#8a93a6';
const fmt=v=>Math.round(v).toLocaleString('ko-KR');
const BALLC=n=>n<=10?'#f5c518':n<=20?'#3d8bfd':n<=30?'#ff5a5a':n<=40?'#9aa4b8':'#35c46a';

/* 추첨 공 */
function ball63(x,y,r,n,o={}){group(x,y,1,0,o.alpha??1,()=>{ctx.fillStyle=o.col||BALLC(n);ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(-r*.3,-r*.35,r*.35,r*.2,-.5,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,r*.58,0,7);ctx.fill();text(String(n),0,r*.04,{f:'D',s:r*.72,c:'#1d2433'});});}
/* 로또 용지 한 장 */
function slip63(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle='#fffdf6';rr(-150,-90,300,180,14);ctx.fill();ctx.fillStyle=o.top||'#e0242c';ctx.fillRect(-150,-90,300,34);
  text(o.label||'LOTTO 6/45',0,-72,{f:'D',s:22,c:'#fff'});const ns=o.nums||[3,11,19,24,33,42];ns.forEach((n,i)=>ball63(-115+i*46,0,19,n));
  ctx.fillStyle='rgba(29,36,51,.35)';for(let i=0;i<9;i++)ctx.fillRect(-130+i*30,50,18,16);});}
/* 복권방 가게 */
function shop63(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=o.wall||'#2c3550';rr(-180,-150,360,300,10);ctx.fill();
  ctx.fillStyle=o.sign||'#e0242c';rr(-190,-200,380,70,10);ctx.fill();text(o.name||'복권',0,-163,{f:'D',s:44,c:'#fff'});
  ctx.fillStyle='rgba(255,230,150,.85)';rr(-150,-110,130,120,6);ctx.fill();rr(20,-110,130,240,6);ctx.fill();ctx.fillStyle='#1d2433';ctx.fillRect(80,-110,4,240);
  slip63(-85,-50,.32,{});
  if(o.banners){for(let i=0;i<o.banners;i++){const bx=-170+(i%4)*90,by=-250-Math.floor(i/4)*44;ctx.fillStyle='#ffe14d';rr(bx,by,80,36,4);ctx.fill();text('1등',bx+40,by+19,{f:'D',s:20,c:'#c4161c'});}}});}
/* 1등 현수막 */
function banner63(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle='#ffe14d';rr(-220,-50,440,100,8);ctx.fill();ctx.strokeStyle='#c4161c';ctx.lineWidth=6;rr(-210,-40,420,80,6);ctx.stroke();
  text(o.t||'축 로또 1등 당첨',0,4,{f:'D',s:44,c:'#c4161c',max:400});});}
/* 사람 */
function man63(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=col||'#6FA8FF';rr(-22,0,44,60,16);ctx.fill();ctx.fillStyle='#ffd2a6';ctx.beginPath();ctx.arc(0,-18,18,0,7);ctx.fill();});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.56});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.4});});}
function hbar63(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function arr63(x1,y,x2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const d=x2>x1?1:-1;line(x1,y,x2-22*d,y);ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x2-30*d,y-18);ctx.lineTo(x2-30*d,y+18);ctx.closePath();ctx.fill();}
function quote63(x,y,w,lines,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||(60+lines.length*64);ctx.fillStyle='#fff';rr(-w/2,-h/2,w,h,28);ctx.fill();ctx.beginPath();ctx.moveTo(-w/2+120,h/2);ctx.lineTo(-w/2+90,h/2+50);ctx.lineTo(-w/2+190,h/2);ctx.fill();
  lines.forEach((s,i)=>text(s,0,-h/2+62+i*64,{f:'D',s:o.s||40,c:C.ink,max:w-60}));});}
/* 10년 동안 33곳에 흩어진 1등 (고정된 예시 배치: 0번 15 · 1번 12 · 2번 5 · 3번 1 = 12 + 10 + 3 = 25) */
const SPREAD=[0,1,0,2,0,1,1,0,1,1,3,0,1,0,0,1,2,0,1,0,1,0,0,2,1,0,1,2,0,0,1,2,0];

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),o2=L('o2'),q2=K('o2',0);
      text('1등이 다섯 번 나온 가게에서 사면',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      group(520,480,1,0,P(a,0,.3),()=>{shop63(0,90,.95,{banners:5,name:'복권 명당'});text('명당',0,300,{f:'D',s:46,c:CY});});
      group(1400,480,1,0,P(a,.4,.3),()=>{shop63(0,90,.95,{sign:'#59617a'});text('동네 가게',0,300,{f:'D',s:46});});
      if(o2<0){if(T>FR('o1',.6))text('확률은 몇 배?',960,470,{f:'D',s:64,c:'#fff',alpha:P(T,FR('o1',.6),.3)});}
      else{group(960,450,q2>=0?E.back(P(q2,0,.4))+.001:1,0,1,()=>{panel(-170,-90,340,180,{bg:'rgba(40,30,0,1)',bd:CY});text(q2>=0?'1배':'?',0,6,{f:'D',s:100,c:CY});});
        if(T>FR('o2',.5))pill('한 게임 = 814만 5,060분의 1',960,800,{s:36,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('o2',.5),.3)});}
      srcLine('1등 확률 = 45개 중 6개를 고르는 조합 수 8,145,060 분의 1 (계산) · 가게 그림은 예시');
    }else if(T<CT('o5')){
      const o3=L('o3'),q3=K('o3',0),o4=L('o4'),q4=K('o4',0);
      text('가게 하나에 1등이 나오는 주기',960,160,{f:'D',s:56,c:C.gold,alpha:P(o3,0,.3)});
      group(520,470,1,0,P(o3,0,.3),()=>{shop63(0,40,.85,{banners:5,name:'복권 명당'});text('한 주 40만 게임',0,220,{f:'D',s:40});text(q3>=0?'20주에 한 번':'?',0,300,{f:'D',s:60,c:q3>=0?CGRN:C.gold});});
      if(o4>=0)group(1400,470,1,0,P(o4,0,.3),()=>{shop63(0,40,.85,{sign:'#59617a'});text('한 주 1만 2,000게임',0,220,{f:'D',s:40});text(q4>=0?'13년에 한 번':'?',0,300,{f:'D',s:60,c:q4>=0?CRED:C.gold});});
      if(o4>=0&&T>FR('o4',.7))stampBox('운이 아니라 판매량',960,470,P(T,FR('o4',.7),.1)*2,{s:50,c:C.gold,bg:'rgba(40,30,0,.95)'});
      srcLine('예시 계산 (python3) — 8,145,060 나누기 400,000 = 20.4주 · 나누기 12,000 = 678.8주 = 13.05년 · 명당 한 주 판매 4억은 보도 \'알려졌다\' (아시아경제 2024.4.7)');
    }else if(T<CT('o6')){
      const o5=L('o5');
      text('당첨금에서 가게 몫',960,170,{f:'D',s:60,c:C.gold,alpha:P(o5,0,.3)});
      banner63(560,420,1.3,{alpha:P(o5,0,.3)});
      group(1360,420,1,0,P(o5,.3,.3),()=>{panel(-260,-120,520,240,{bg:'rgba(40,10,10,1)',bd:CRED});text('0원',0,6,{f:'D',s:120,c:CRED});});
      text('그런데 사장님은 왜 반길까?',960,680,{f:'D',s:56,alpha:P(T,FR('o5',.45),.3)});
      if(T>FR('o5',.6))pill('5장에서',960,800,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.6),.3)});
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('소문을 믿기 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['한 장의 확률','1등 주기','33곳과 한 곳','전국 1등 수','가는 값'].forEach((s,i)=>pill(s,260+i*350,320,{s:30,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['수수료 · 판매액 = 보도','동네 가게 판매량 = 예시','구매 권유 아님'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,i===0?440:i===1?990:1500,790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('동네 복권방 명당 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('814만 5,060분의 1 · 13년 · 20주 · 33곳 · 763명 · 1만 5,480원',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    [7,14,22,29,36,43].forEach((n,i)=>ball63(420+i*120,540+Math.sin(i*1.3)*30,52,n,{alpha:P(a,.1+i*.06,.3)}));
    shop63(1240,620,.8,{banners:3,alpha:P(a,.3,.3)});drawMascot(1620,650,.6,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 예시 복권방 ── */
  shop:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5');
    if(s3<0){
      text('예시 복권방 · 골목의 작은 가게',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop63(460,500,1.25,{sign:'#59617a',alpha:P(a,0,.3)});
      const q0=K('s1',0);
      for(let i=0;i<24;i++){const kk=q0>=0?P(q0,i*.02,.2):0;if(kk>0)slip63(980+(i%6)*130,330+Math.floor(i/6)*95,.36,{alpha:kk,nums:[1+i%7,9+i%5,17+i%4,25+i%6,33+i%3,40+i%5]});}
      text(q0>=0?'한 주 1만 2,000게임':'한 주 ?게임',1300,740,{f:'D',s:50,c:q0>=0?'#fff':C.gold,alpha:P(a,0,.3)});
      if(s2>=0){const q=K('s2',0);group(960,450,q>=0?E.back(P(q,0,.4))+.001:0,0,1,()=>{panel(-330,-120,660,240,{bg:'rgba(6,30,18,1)',bd:CGRN});text('판매액의 5%',0,-40,{f:'D',s:56,c:CGRN});text('1,000원 → 50원',0,50,{f:'D',s:60});});}
      srcLine('예시 가정 — 한 주 1만 2,000게임 · 판매점 몫 판매액의 5% (아시아경제 2024.4.7, 동행복권 공개 자료)');
      return;}
    if(s4<0){
      text('당첨금이 커져도 · 가게 몫',960,160,{f:'D',s:56,c:C.gold,alpha:P(s3,0,.3)});
      banner63(560,330,1,{t:'1등 10억',alpha:P(s3,0,.3)});banner63(560,520,1,{t:'1등 79억',alpha:P(s3,.4,.3)});
      const q=K('s3',0);group(1360,430,1,0,P(s3,.2,.3),()=>{panel(-300,-150,600,300,{bg:'rgba(40,10,10,1)',bd:CRED});text('가게 몫',0,-70,{f:'D',s:42,c:C.dim});text(q>=0?'0원':'?',0,40,{f:'D',s:110,c:q>=0?CRED:C.gold});});
      if(T>FR('s3',.2))pill('당첨금 일부를 판매점이 떼는 규정 없음',960,760,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('s3',.2),.3)});
      srcLine('아시아경제 2024.4.7 — 로또 당첨금의 일부를 판매점이 수수료로 떼어 간다는 규정은 없다 · 10억이든 79억이든 판매점과 무관');
      return;}
    text(s5<0?'판매점은 누가 여나':'이 가게의 한 주 몫은?',960,160,{f:'D',s:56,c:C.gold,alpha:P(s4,0,.3)});
    {const q=K('s4',0),X0=360,WW=1200;ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,330,WW,110,14);ctx.fill();
      hbar63(X0,330,WW*.9,110,CBL,q>=0?P(q,0,.6):0);hbar63(X0+WW*.9,330,WW*.1,110,CPU,P(T,FR('s4',.7),.5));
      if(q>=0)text('우선계약 대상자 90%',X0+WW*.45,388,{f:'D',s:46,alpha:P(q,.3,.3)});
      if(T>FR('s4',.7))text('차상위 10%',X0+WW*.95,500,{f:'D',s:34,c:CPU,alpha:P(T,FR('s4',.7),.3)});
      text('장애인 · 기초생활수급자 · 한부모가족 세대주 · 국가유공자 등',960,590,{f:'D',s:36,c:C.dim,alpha:P(s4,.4,.3),max:1700});}
    if(L('s4b')>=0&&s5<0){const q=K('s4b',0);pill(q>=0?'2024 신규 판매인 1,463명 · 지역 인구 · 판매액 보고':'2024 신규 판매인 ?명',960,720,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(L('s4b'),0,.3)});}
    if(s5>=0)text('한 주 1만 2,000게임 × 50원 = ?',960,740,{f:'D',s:60,c:C.gold,alpha:P(s5,0,.3)});
    srcLine('아시아경제 2024.4.7 — 우선계약대상자에게 90%, 차상위계층에 10% 배정 · 2024년 신규 판매인 모집 1,463명');
  }},
  /* ── 계산기 ── */
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='12,000 × 50 =';bigS='600,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=parts[0]+' ×';}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('한 주 1만 2,000게임 × 50원',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4');
    if(c2>=0){const q=K('c2',0);rowBox(1320,320,980,'한 주 몫',q>=0?'60만 원':'?',q>=0?CGRN:C.gold,{vs:56,h:120,alpha:P(c2,0,.3)});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,460,980,'1년 52주',q>=0?'3,120만 원':'?',q>=0?CGRN:C.gold,{vs:52,h:110,alpha:P(c3,0,.3)});
      if(T>FR('c3',.4))rowBox(1320,590,980,'보도 · 2021 판매점 평균','3,102만 원',CGRY,{vs:46,alpha:P(T,FR('c3',.4),.3)});}
    if(c4>=0)stampBox('몫 = 판 종이의 수',1320,760,P(c4,.6,.1)*2,{s:56,c:C.gold,bg:'rgba(40,30,0,.95)'});
    if(c4<0)text('예시 계산 (python3): 12,000 × 50 = 600,000 · × 52 = 31,200,000 · 평균 3,102만 = 아시아경제 2024.4.7 (2021년)',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 한 장의 확률 (어두운 장) ── */
  odds:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d6=L('d6');
    if(d4<0){
      text(d2<0?'45개 중 6개':'나올 수 있는 조합',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      for(let i=0;i<45;i++){const n=i+1,c=i%15,r=Math.floor(i/15),kk=P(a,.2+i*.02,.25);if(kk<=0)continue;const pick=[3,11,19,24,33,42].includes(n);
        ball63(300+c*94,300+r*100,38,n,{alpha:kk*(d2>=0&&!pick?.35:1)});}
      if(d2>=0){const q=K('d2',0);group(960,680,q>=0?E.back(P(q,0,.4))+.001:0,0,1,()=>{panel(-480,-80,960,160,{bg:'rgba(6,13,32,1)',bd:CY});text('814만 5,060가지',0,6,{f:'D',s:86,c:CY});});
        if(q<0)text('?',960,680,{f:'D',s:100,c:C.gold});}
      if(d3>=0){const q=K('d3',0);pill(q>=0?'하루 한 게임이면 · 평균 2만 2,315년에 한 번':'하루 한 게임이면 · 평균 ?',960,810,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(d3,0,.3)});}
      srcLine('조합 수 = 45 × 44 × 43 × 42 × 41 × 40 나누기 720 = 8,145,060 · 8,145,060 나누기 365 = 22,315년 (계산)');
      return;}
    text('추첨기는 가게 이름을 보지 않는다',960,160,{f:'D',s:56,c:C.gold,alpha:P(d4,0,.3)});
    group(520,460,1,0,P(d4,0,.3),()=>{slip63(0,-40,1.5,{nums:[5,12,18,27,34,41]});text('명당에서 산 한 장',0,150,{f:'D',s:42,c:CY});});
    group(1400,460,1,0,P(d4,.3,.3),()=>{slip63(0,-40,1.5,{nums:[2,9,21,28,36,44]});text('골목에서 산 한 장',0,150,{f:'D',s:42});});
    if(d5>=0){const q=K('d5',0);group(960,700,1,0,P(d5,0,.3),()=>{panel(-560,-70,1120,140,{bg:'rgba(6,13,32,1)',bd:CY});text(q>=0?'둘 다 814만 5,060분의 1':'둘 다 ?',0,6,{f:'D',s:60,c:CY});});}
    if(d6>=0){const q=T-KE('d6',.8);if(q>=0)stampBox('답은 가게 전체에',960,825,q-.05,{s:48,c:C.gold,bg:'rgba(40,30,0,1)'});}
  }},
  /* ── 가게의 1등 주기 ── */
  store:{draw(){
    const a=L('g1'),g2=L('g2'),g3=L('g3'),g4=L('g4'),g5=L('g5'),g6=L('g6');
    text('가게 하나의 1등 = 판매 게임 수 × 확률',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    /* 시간 띠: 한 칸 = 1년, 0 ~ 14년 */
    const X0=420,XW=1360,YR=14,xa=y=>X0+XW*y/YR;
    const row=(y,lab,per,col,t0,qq,vt)=>{if(t0<0)return;text(lab,X0-30,y,{a:'right',f:'D',s:34,alpha:P(t0,0,.3),max:360});
      ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y-34,XW,68,10);ctx.fill();for(let i=0;i<=YR;i++){ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(xa(i)-1,y-34,2,68);}
      if(qq<0)return;const k=E.out(P(qq,0,1.2));const nn=Math.floor(YR*k/per+1e-6);for(let i=1;i<=nn;i++){const x=xa(i*per);if(x>X0+XW+1)break;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,per<1?11:22,0,7);ctx.fill();}
      text(vt,X0+XW,y+66,{a:'right',f:'D',s:36,c:col,alpha:P(qq,.6,.3)});};
    [0,5,10,14].forEach(i=>text(i+'년',xa(i),300,{f:'D',s:24,c:C.dim,alpha:P(a,.2,.3)}));
    row(390,'동네 가게',13.05,CRED,g2,g2>=0?K('g2',0):-1,'한 주 1만 2,000게임 · 13년에 한 번');
    if(g3>=0&&g4<0){const q=K('g3',0);group(960,680,1,0,P(g3,0,.3),()=>{shop63(-420,30,.75,{banners:6,name:'명당'});text(q>=0?'한 주 판매액 4억 원':'한 주 판매액 ?',140,10,{f:'D',s:62,c:q>=0?CY:C.gold});text('보도 · \'알려졌다\'',140,90,{f:'D',s:32,c:C.dim});});}
    if(g4>=0)row(620,'명당',.392,CGRN,g4,K('g4',0),'한 주 40만 게임 · 20주에 한 번');
    if(L('g4b')>=0&&g5<0){const q=K('g4b',0);pill(q>=0?'10년이면 현수막 약 25장':'10년이면 현수막 ?장',960,790,{s:38,bg:'rgba(255,197,49,.95)',alpha:P(L('g4b'),0,.3)});}
    if(g5>=0){const q=K('g5',0);if(q>=0)group(1500,780,E.back(P(q,0,.4))+.001,0,1,()=>{panel(-280,-55,560,110,{bg:'rgba(40,30,0,1)',bd:CY});text('판매량 33배 = 1등 33배',0,4,{f:'D',s:40,c:CY});});
      if(T>FR('g5',.5))pill('손님 한 명의 확률 = 그대로',620,780,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('g5',.5),.3)});}
    if(g6>=0){const q=T-KE('g6',.8);if(q>=0){ctx.fillStyle=`rgba(6,13,32,${P(q,0,.2)*.95})`;ctx.fillRect(0,680,W,185);stampBox('행운이 모인 곳 아니라 · 종이가 많이 팔린 곳',960,770,q-.05,{s:44,c:C.gold,bg:'rgba(40,30,0,1)'});}}
    if(g5<0)srcLine('예시 계산 (python3) — 8,145,060 나누기 12,000 = 678.8주 (13.05년) · 나누기 400,000 = 20.4주 · 4억 나누기 1,000원 = 40만 게임 · 한 주 4억 = 아시아경제 2024.4.7 \'알려졌다\'');
  }},
  /* ── 서른세 곳과 한 곳 ── */
  spread:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6'),m7=L('m7');
    text(m3<0?'같은 판매량, 두 가지로 나누기':'10년 동안 1등 (예시 배치)',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    /* 왼쪽: 동네 가게 33곳 (11 × 3) */
    const q2=m2>=0?K('m2',0):-1;
    for(let i=0;i<33;i++){const c=i%11,r=Math.floor(i/11),x=150+c*84,y=330+r*150,kk=q2>=0?P(q2,i*.02,.2):(m2<0?P(a,.3+i*.01,.2)*.5:0);if(kk<=0)continue;
      shop63(x,y,.2,{sign:'#59617a',alpha:kk});
      if(m4>=0){const nb=SPREAD[i],qq=K('m4',0);if(qq>=0){for(let j=0;j<nb;j++){const kb=P(qq,.2+i*.02,.2);if(kb>0){ctx.fillStyle='#ffe14d';ctx.globalAlpha*=1;rr(x-30+j*22,y-62,18,18,3);ctx.fill();}}
        if(nb===0&&P(qq,.2+i*.02,.2)>0){ctx.save();ctx.globalAlpha*=.55;ctx.fillStyle='#0b1226';rr(x-36,y-40,72,80,6);ctx.fill();ctx.restore();}}}
    }
    if(m2>=0)text(q2>=0?'동네 가게 33곳 · 한 주 39만 6,000게임':'동네 가게 ?곳',570,770,{f:'D',s:36,c:q2>=0?'#fff':C.gold,alpha:P(m2,0,.3),max:900});
    /* 오른쪽: 명당 한 곳 */
    group(1480,470,1,0,P(m2>=0?m2:-1,.6,.3),()=>{shop63(0,60,1.05,{name:'명당',banners:m5>=0?Math.min(8,Math.floor(P(m5,0,1.5)*25)):0});text('명당 1곳 · 한 주 40만 게임',0,300,{f:'D',s:36,max:640});if(m5>=0){const nb=Math.min(25,Math.floor(P(m5,0,1.5)*25));pill('1등 현수막 '+nb+'장',0,140,{s:40,bg:'rgba(255,225,77,.97)'});}});
    if(m3>=0){const q=K('m3',0);if(q>=0)group(960,830,E.back(P(q,0,.4))+.001,0,1,()=>{panel(-420,-34,840,68,{bg:'rgba(40,30,0,1)',bd:CY});text('10년 · 양쪽 다 1등 약 25번',0,3,{f:'D',s:36,c:CY});});}
    if(m4>=0&&m6<0){const q=K('m4',0);if(q>=0)group(570,250,1,0,P(q,.6,.3),()=>{text('0번 15곳 · 1번 12곳 · 2번 이상 6곳',0,0,{f:'D',s:34,c:'#fff',max:900});});}
    if(m6>=0&&m7<0){const q=K('m6',0);if(q>=0)stampBox('흩어진 1등은 소문이 안 된다',570,250,q-.05,{s:40,c:CRED,bg:'rgba(40,10,10,1)'});}
    if(m7>=0){const q=K('m7',0);ctx.fillStyle=`rgba(6,13,32,${P(m7,0,.3)*.96})`;ctx.fillRect(0,200,W,680);
      group(960,440,1,0,P(m7,0,.3),()=>{
        text('손님이 믿는 것',-430,-150,{f:'D',s:40,c:C.dim});banner63(-430,-50,.75);arr63(-430-90,60,-430+90,'rgba(255,255,255,.4)',8);text('손님 ↑',-430,140,{f:'D',s:46});
                text('실제',430,-150,{f:'D',s:40,c:CY});man63(370,-60,1.2,CBL);man63(430,-60,1.2,CGRN);man63(490,-60,1.2,CORG);arr63(430-90,60,430+90,CY,8);
        if(q>=0)group(430,140,1,0,P(q,0,.3),()=>text('1등 ↑',0,0,{f:'D',s:46,c:CY}));});
      if(q>=0)stampBox('많이 팔려서 1등이 나온다',960,760,q-.05,{s:52,c:C.gold,bg:'rgba(40,30,0,1)'});}
    if(m4<0&&m3>=0)srcLine('예시 계산 (python3) — 33 × 12,000 = 396,000 · 10년 520주 × 12,000 나누기 8,145,060 = 0.77번 × 33곳 = 25.3 · 명당 520 × 400,000 나누기 8,145,060 = 25.5');
    else if(m4>=0&&m7<0)srcLine('예시 계산 (python3, 푸아송) — 가게마다 10년 기대 0.77번 → 0번 46.5% (15.3곳) · 1번 35.6% (11.8곳) · 2번 이상 17.9% (5.9곳) · 그림의 배치는 그중 한 예',872);
  }},
  /* ── 사장님이 1등을 반기는 이유 ── */
  rumor:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6');
    if(r3<0){
      text('당첨금 몫 0원인데 · 현수막부터?',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop63(520,590,1.1,{sign:'#59617a',alpha:P(a,0,.3)});banner63(520,320,.8,{alpha:P(a,.4,.3)});
      if(r2>=0){const steps=[['현수막',CY],['손님 ↑',CBL],['판매 ↑',CGRN],['다음 1등',CORG]];
        steps.forEach(([l,col],i)=>{const qk=K('r2',0);const k=i<3?P(r2,i*.8,.3):(qk>=0?P(qk,0,.3):0);if(k<=0)return;
          group(1320,290+i*150,1,0,k,()=>{panel(-260,-55,520,110,{bg:'rgba(6,13,32,1)',bd:col});text(l,0,4,{f:'D',s:48,c:col});});if(i<3)text('↓',1320,365+i*150,{f:'D',s:40,c:C.dim,alpha:k});});}
      srcLine('가게 몫은 판매액의 5% · 당첨금에서 떼는 규정 없음 (아시아경제 2024.4.7)');
      return;}
    if(r6<0){
      text(r5<0?'1등 한 번의 값 · 예시 가게 1년':'명당 · 한 주 몫 (알려진 판매액으로 계산)',960,160,{f:'D',s:52,c:C.gold,alpha:P(r3,0,.3),max:1800});
      if(r5<0){
        const YB=720,HM=.000012,q=K('r3',0);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(300,YB,1200,YB);
        ctx.fillStyle=CGRY;const h1=31200000*HM;rr(400,YB-h1,240,h1,10);ctx.fill();text('3,120만',520,YB-h1-30,{f:'D',s:40});text('1등 전',520,YB+40,{f:'D',s:32});
        ctx.fillStyle=CGRY;rr(860,YB-h1,240,h1,10);ctx.fill();if(q>=0){const h2=9360000*HM*E.out(P(q,0,.6));ctx.fillStyle=CGRN;rr(860,YB-h1-h2,240,h2,10);ctx.fill();text('+936만',980,YB-h1-h2-30,{f:'D',s:44,c:CGRN,alpha:P(q,.4,.3)});}
        else text('?',980,YB-h1-80,{f:'D',s:80,c:C.gold});text('1등 뒤 판매 +30%',980,YB+40,{f:'D',s:32});
        if(r4>=0){const qq=K('r4',0);group(1480,460,1,0,P(r4,0,.3),()=>{panel(-300,-170,600,340,{bg:'rgba(6,13,32,1)',bd:CY});text('당첨금 몫',0,-100,{f:'D',s:38,c:C.dim});text('0원',0,-30,{f:'D',s:60,c:CRED});
          text(qq>=0?'소문이 데려온 손님':'?',0,60,{f:'D',s:40,c:CY,max:560});text(qq>=0?'의 수수료':'',0,120,{f:'D',s:40,c:CY});});}
        if(L('r4b')>=0){const q=K('r4b',0);ctx.fillStyle=`rgba(6,13,32,${P(L('r4b'),0,.3)})`;ctx.fillRect(260,780,1400,80);pill('1등 없는 가게 = 줄 없음 · 같은 확률의 종이'+(q>=0?' · 같은 값':''),960,820,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(L('r4b'),0,.3)});}
        srcLine('예시 계산 (python3) — 31,200,000 × 0.3 = 9,360,000 · 1등 뒤 판매가 얼마 느는지는 공식 자료 없음 (30%는 예시)');
        return;}
      const q=K('r5',0);shop63(520,590,1.05,{banners:8,name:'명당'});
      group(1360,470,1,0,P(r5,.2,.3),()=>{panel(-380,-200,760,400,{bg:'rgba(6,30,18,1)',bd:CGRN});text('한 주 4억 × 5%',0,-110,{f:'D',s:46});text(q>=0?'2,000만 원':'?',0,10,{f:'D',s:100,c:q>=0?CGRN:C.gold});text('알려진 판매액 · 실제와 다를 수 있음',0,130,{f:'D',s:30,c:C.dim,max:700});});
      srcLine('아시아경제 2024.4.7 — 1등 최다 배출 판매점 한 주 판매액 4억 원에 달한다고 \'알려졌다\' · 400,000,000 × 5% = 20,000,000 (계산)');
      return;}
    text('스스로 굴러가는 바퀴',960,160,{f:'D',s:56,c:C.gold,alpha:P(r6,0,.3)});
    const ang=T*.6,R0=195;const items=[['소문',CY],['손님',CBL],['판매',CGRN],['1등',CORG]];
    ctx.save();ctx.globalAlpha*=P(r6,0,.3);ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=10;ctx.beginPath();ctx.arc(960,455,R0,0,7);ctx.stroke();ctx.restore();
    items.forEach(([l,col],i)=>{const t=ang+i*Math.PI/2,x=960+Math.cos(t)*R0,y=455+Math.sin(t)*R0;group(x,y,1,0,P(r6,i*.3,.3),()=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,0,82,0,7);ctx.fill();text(l,0,4,{f:'D',s:44,c:'#0b1226'});});});
    {const q=T-KE('r6',.8);if(q>=0)stampBox('명당 = 스스로 굴러가는 바퀴',960,815,q-.05,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});}
  }},
  /* ── 전국으로 넓히면 ── */
  nation:{draw(){
    const a=L('n1'),n2=L('n2'),n3=L('n3'),n4=L('n4'),n5=L('n5'),n6=L('n6');
    if(n5<0){
      text('2024년 로또 · 전국',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      {const q=n2>=0?K('n2',0):-1;rowBox(960,290,1400,'판매액 (역대 최대)',q>=0?'5조 9,562억 원':'?',q>=0?CY:C.gold,{vs:52,h:110,alpha:P(a,.2,.3)});}
      if(n3>=0){rowBox(960,420,1400,'게임 수 (1,000원 한 게임)','59억 5,620만',CBL,{vs:46,alpha:P(n3,0,.3)});}
      const YB=780,HM=.25,q3=n3>=0?K('n3',0):-1,q4=n4>=0?K('n4',0):-1;
      if(n3>=0){ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(520,YB,1400,YB);
        if(q3>=0){const h=731*HM*E.out(P(q3,0,.6));ctx.fillStyle=CBL;rr(620,YB-h,260,h,10);ctx.fill();text('계산 731명',750,YB-h-30,{f:'D',s:40,c:CBL,alpha:P(q3,.4,.3)});}else text('?',750,YB-80,{f:'D',s:80,c:C.gold});
        text('판매 나누기 814만 5,060',750,YB+36,{f:'D',s:26,c:C.dim});
        if(q4>=0){const h=763*HM*E.out(P(q4,0,.6));ctx.fillStyle=CY;rr(1040,YB-h,260,h,10);ctx.fill();text('실제 763명',1170,YB-h-30,{f:'D',s:40,c:CY,alpha:P(q4,.4,.3)});text('실제 1등',1170,YB+36,{f:'D',s:26,c:C.dim});}
        if(q4>=0&&T>FR('n4',.6))pill('거의 맞는다',1620,560,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('n4',.6),.3)});}
      srcLine('세계일보 2025.1.30 (기재부 · 동행복권) — 2024 로또 판매 5조 9,562억 · 1등 763명 · 계산: 5,956,200,000 게임 나누기 8,145,060 = 731.3');
      return;}
    text('한 주에 팔린 게임 수 → 1등 기대값',960,160,{f:'D',s:54,c:C.gold,alpha:P(n5,0,.3)});
    if(n6<0){const X0=560,WW=1100,MX=130000000;[['가장 많이 팔린 주 (1106회)',126600000,CGRN,P(n5,0,.5),'1억 2,660만 · 15.5명'],['가장 적게 팔린 주 (1131회)',109100000,CORG,K('n5',0)>=0?P(K('n5',0),0,.5):0,'1억 910만 · 13.4명']].forEach(([l,v,col,k,vt],i)=>{const y=330+i*170;
        text(l,X0-30,y+40,{a:'right',f:'D',s:32,alpha:P(n5,0,.3),max:480});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,80,12);ctx.fill();hbar63(X0,y,WW*v/MX*.8,80,col,k);if(k>0)text(vt,X0+WW*v/MX*.8+20,y+42,{a:'left',f:'D',s:38,c:col,alpha:P(k,.4,.3),max:420});});
      text('1등 수는 그 주에 팔린 종이 수를 따라간다',960,700,{f:'D',s:44,alpha:P(T,FR('n5',.7),.3)});
      if(L('n5b')>=0){const q=K('n5b',0);pill(q>=0?'같은 번호를 고른 사람이 많은 주 = 더 크게 튄다':'주마다 들쭉날쭉 = 우연',960,800,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(L('n5b'),0,.3)});}
      srcLine('세계일보 2025.1.30 — 1106회 1,266억(1억 2,660게임) · 1131회 1,091억(1억 910게임) · 나누기 8,145,060 = 15.5 · 13.4 (계산)');return;}
    {const q=T-KE('n6',.85);quote63(960,420,1500,['"점점 로또를 사는 이들이 늘고 있기 때문에','당첨자 숫자가 늘어나는 건 당연한 일"'],{s:46,alpha:P(n6,0,.3)});
      text('— 기획재정부 복권위원회 (1등 63명 조작 의혹 때)',960,620,{f:'D',s:34,c:C.dim,alpha:P(n6,.3,.3)});
      if(q>=0)stampBox('판매가 늘면 1등도 는다',960,760,q-.05,{s:50,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('세계일보 2024.7.14 — 기획재정부 복권위원회 설명 (1128회 1등 63명 조작 의혹 당시)');
  }},
  /* ── 63명이 나눈 1등 ── */
  share:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h5=L('h5'),h6=L('h6');
    if(h4<0){
      text('1등 한 사람 당첨금',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const YB=760,HM=.000000125,q2=h2>=0?K('h2',0):-1,q3=h3>=0?K('h3',0):-1;
      ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(300,YB,1620,YB);
      group(560,YB,1,0,P(a,.2,.3),()=>{text('2024.7 · 1128회',0,40,{f:'D',s:32});text('1등 63명',0,80,{f:'D',s:30,c:C.dim});
        if(q2>=0){const h=419925560*HM*E.out(P(q2,0,.6));ctx.fillStyle=CRED;rr(-140,-h,280,h,10);ctx.fill();text('4억 1,992만',0,-h-34,{f:'D',s:44,c:CRED,alpha:P(q2,.4,.3)});}else if(h2>=0)text('?',0,-80,{f:'D',s:80,c:C.gold});});
      if(h3>=0)group(1360,YB,1,0,P(h3,0,.3),()=>{text('2024.11 · 1147회',0,40,{f:'D',s:32});text('1등 8명',0,80,{f:'D',s:30,c:C.dim});
        if(q3>=0){const h=3323000000*HM*E.out(P(q3,0,.6));ctx.fillStyle=CGRN;rr(-140,-h,280,h,10);ctx.fill();text('33억 2,300만',0,-h-34,{f:'D',s:44,c:CGRN,alpha:P(q3,.4,.3)});}else text('?',0,-80,{f:'D',s:80,c:C.gold});});
      if(h2<0){for(let i=0;i<63;i++){const kk=P(a,.2+i*.01,.2);if(kk>0)man63(860+(i%9)*42,330+Math.floor(i/9)*58,.6,CBL,{alpha:kk});}}
      srcLine('세계일보 2024.7.14 (1128회 1등 4억 1,992만 5,560원 · 63명) · 세계일보 2025.1.30 (1147회 8명 · 각 33억 2,300여만 원)');
      return;}
    text(h5<0?'많은 사람이 고르는 조합':'가장 많이 팔린 번호가 맞았다면',960,160,{f:'D',s:56,c:C.gold,alpha:P(h4,0,.3)});
    if(h5<0){/* 한 줄로 긋는 용지 */
      group(960,470,1,0,P(h4,0,.3),()=>{ctx.fillStyle='#fffdf6';rr(-420,-230,840,400,18);ctx.fill();
        for(let r=0;r<7;r++)for(let c=0;c<7;c++){const n=r*7+c+1;if(n>45)continue;const x=-330+c*110,y=-180+r*52;ctx.strokeStyle='#e0242c';ctx.lineWidth=3;rr(x-30,y-18,60,36,6);ctx.stroke();text(String(n),x,y+2,{f:'D',s:24,c:'#e0242c'});}
        const q=K('h4',0);if(q>=0){const k=E.out(P(q,0,.8));ctx.strokeStyle='rgba(29,36,51,.9)';ctx.lineWidth=14;ctx.lineCap='round';line(-330,-180+52*3,-330+660*k,-180+52*3);}});
      if(T>FR('h4',.55))pill('"숫자를 한 줄로 긋는 걸 가장 좋아한다" — 동행복권 측',960,790,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('h4',.55),.3)});
      srcLine('뉴시스 2024.11.23 — 동행복권 상무 \'선호 조합이 있기 때문\' · \'우리나라는 숫자를 일렬로 긋는 것을 가장 선호\'');
      return;}
    {const q=K('h5',0);group(560,470,1,0,P(h5,0,.3),()=>{panel(-340,-180,680,360,{bg:'rgba(6,13,32,1)',bd:CBL});text('그 회차 가장 많이 팔린 번호',0,-100,{f:'D',s:36,c:C.dim,max:640});text('5만 727건',0,10,{f:'D',s:86,c:CBL});});
      arr63(940,470,1060,'rgba(255,255,255,.6)',10);
      group(1400,470,1,0,P(h5,.4,.3),()=>{panel(-320,-180,640,360,{bg:'rgba(40,10,10,1)',bd:CRED});text('한 사람 당첨금',0,-100,{f:'D',s:36,c:C.dim});text(q>=0?'52만 원':'?',0,10,{f:'D',s:100,c:q>=0?CRED:C.gold});});}
    if(h6>=0){const q=T-KE('h6',.8);if(q>=0)stampBox('고르는 법 = 나눠 가질 사람 수',960,770,q-.05,{s:50,c:C.gold,bg:'rgba(40,30,0,1)'});}
    else srcLine('뉴시스 2024.11.23 — 동행복권 상무 \'해당 회차 가장 많이 팔린 번호 5만 727건 · 당첨됐다면 1인당 52만 원\'');
  }},
  /* ── 명당까지 가는 값 ── */
  trip:{draw(){
    const a=L('t1'),t2=L('t2'),t3=L('t3'),t4=L('t4'),t5=L('t5');
    if(t4<0){
      text('명당까지 가는 값 (예시)',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      /* 길 + 줄 */
      ctx.save();ctx.globalAlpha*=P(a,0,.3);ctx.fillStyle='rgba(255,255,255,.1)';rr(180,330,1100,40,20);ctx.fill();ctx.restore();
      man63(220+900*E.out(P(a,.2,2)),310,1,CBL,{alpha:P(a,0,.3)});shop63(1560,420,.7,{banners:6,name:'명당'});
      for(let i=0;i<9;i++)man63(1400-i*55,450,.8,[CGRN,CORG,CPU][i%3],{alpha:P(a,.5+i*.05,.3)});
      if(t2>=0){const q=K('t2',0);rowBox(960,600,1400,'왕복 1시간 + 줄 30분 = 1.5시간 × 1만 320원',q>=0?'1만 5,480원':'?',q>=0?CRED:C.gold,{vs:50,ls:32,h:110,alpha:P(t2,0,.3)});}
      if(t3>=0){const q=K('t3',0);rowBox(960,715,1400,'5,000원어치 (다섯 게임)','5,000원',CGRY,{vs:46,alpha:P(t3,0,.3)});
        const q3b=L('t3b')>=0?K('t3b',0):-1;
        if(q>=0)group(960,822,E.back(P(q,0,.4))+.001,0,1,()=>{panel(-380,-40,760,80,{bg:'rgba(40,10,10,1)',bd:CRED});text(L('t3b')<0?'시간 = 종이 값의 3.1배':(q3b>=0?'매주 1년 = 80만 4,960원':'매주 1년 = ?'),0,4,{f:'D',s:44,c:CRED});});}
      if(t3<0)srcLine('예시 계산 (python3) — 1.5 × 10,320 = 15,480 · 15,480 나누기 5,000 = 3.1 · 이동 · 줄 시간은 예시, 최저시급 2026 = 1만 320원');
      return;}
    text('다섯 장의 확률',960,160,{f:'D',s:56,c:C.gold,alpha:P(t4,0,.3)});
    group(520,430,1,0,P(t4,0,.3),()=>{for(let i=0;i<5;i++)slip63(-40+i*20,-80+i*30,.9,{nums:[2+i,10+i,17+i,26+i,31+i,40+i]});text('명당 · 1시간 반',0,200,{f:'D',s:40,c:CY});});
    group(1400,430,1,0,P(t4,.3,.3),()=>{for(let i=0;i<5;i++)slip63(-40+i*20,-80+i*30,.9,{nums:[3+i,8+i,19+i,23+i,35+i,39+i]});text('집 앞 가게 · 5분',0,200,{f:'D',s:40});});
    {const q=K('t4',0);if(q>=0)text('=',960,430,{f:'D',s:140,c:CY,alpha:P(q,0,.3)});}
    if(t5>=0){const q=T-KE('t5',.8);pill('줄 서는 재미 = 경험의 값',960,690,{s:36,bg:'rgba(255,255,255,.95)',alpha:P(t5,0,.3)});if(q>=0)stampBox('당첨 확률은 그대로',960,790,q-.05,{s:48,c:C.gold,bg:'rgba(40,30,0,1)'});}
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5');
    if(k3<0){
      text('동네 가게 판매량이 다르면 · 1등 주기',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3)});
      const X0=640,WW=1000,MX=30,rows=[['한 주 6,000게임',26.1,CRED,k2>=0?K('k2',0):-1,'26년'],['한 주 1만 2,000게임 (기준)',13.05,CY,P(a,.5,.5)>0?.01:-1,'13년'],['한 주 3만 게임',5.22,CGRN,k2>=0?K('k2',1):-1,'5.2년']];
      rows.forEach(([l,v,col,q,vt],i)=>{const y=300+i*150;text(l,X0-30,y+40,{a:'right',f:'D',s:34,alpha:P(a,.2,.3),max:560});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,80,12);ctx.fill();
        const k=i===1?P(a,.5,.5):(q>=0?P(q,0,.5):0);hbar63(X0,y,WW*v/MX,80,col,k);if(k>0)text(vt+'에 한 번',X0+WW*v/MX+20,y+42,{a:'left',f:'D',s:38,c:col,alpha:P(k,.4,.3)});});
      srcLine('예시 계산 (python3) — 8,145,060 나누기 6,000 · 12,000 · 30,000 = 1,357.5 · 678.8 · 271.5주 나누기 52 = 26.1 · 13.05 · 5.22년');
      return;}
    if(k5<0){
      text(k4<0?'1등 뒤 판매가 늘면 · 1년 몫에 붙는 돈':'명당까지 가는 값이 다르면',960,160,{f:'D',s:52,c:C.gold,alpha:P(k3,0,.3)});
      if(k4<0){const X0=520,WW=1100,MX=1700;[['판매 +10%',312,CGRN,K('k3',0)],['판매 +30% (기준)',936,CY,0],['판매 +50%',1560,CGRN,P(T,FR('k3',.6),.01)>0?T-FR('k3',.6):-1]].forEach(([l,v,col,q],i)=>{const y=300+i*150;
          text(l,X0-30,y+40,{a:'right',f:'D',s:34,alpha:P(k3,0,.3),max:440});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,80,12);ctx.fill();const k=i===1?P(k3,0,.5):(q>=0?P(q,0,.5):0);hbar63(X0,y,WW*v/MX,80,col,k);if(k>0)text(fmt(v)+'만',X0+WW*v/MX+20,y+42,{a:'left',f:'D',s:40,c:col,alpha:P(k,.4,.3)});});
        srcLine('예시 계산 (python3) — 31,200,000 × 0.1 · 0.3 · 0.5 = 3,120,000 · 9,360,000 · 15,600,000');return;}
      {const q=K('k4',0);rowBox(960,330,1400,'왕복 1시간 + 줄 30분 (기준)','1만 5,480원',CY,{vs:46,alpha:P(k4,0,.3)});
        rowBox(960,470,1400,'왕복 2시간 + 줄 1시간 = 3시간 × 1만 320원',q>=0?'3만 960원':'?',q>=0?CRED:C.gold,{vs:50,ls:32,h:110,alpha:P(k4,.3,.3)});}
      srcLine('예시 계산 (python3) — 3 × 10,320 = 30,960');return;}
    text('어떤 가정을 넣어도',960,160,{f:'D',s:56,c:C.gold,alpha:P(k5,0,.3)});
    slip63(960,420,1.7,{alpha:P(k5,0,.3)});
    {const q=K('k5',0);if(q>=0)stampBox('내 한 장 = 814만 5,060분의 1',960,720,q-.05,{s:52,c:C.gold,bg:'rgba(40,30,0,1)'});}
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('소문을 믿기 전에 볼 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','한 장의 확률','어디서 사든 같다','814만 5,060분의 1'],['q3','가게의 판매량','한 주에 몇 게임','오늘: 1만 2,000 vs 40만'],['q4','1등 주기','814만 5,060 나누기 한 주 게임 수','오늘: 13년 vs 20주'],
      ['q5','가게의 몫','판매액의 5% · 당첨금 0원','오늘: 한 주 60만'],['q6','가는 값','이동 · 줄 시간 × 시급','오늘: 1만 5,480원']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('한 주에 2만 게임을 파는 가게 (예시)',0,-250,{f:'D',s:40,max:1540});
      text('1등은 몇 년에 한 번?',0,-160,{f:'D',s:50,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('814만 5,060 나누기 2만',0,-50,{f:'D',s:48,alpha:P(b,0,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('407주',-380,150,{f:'D',s:90,c:CY,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('약 7.8년',380,150,{f:'D',s:90,c:CGRN,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('동네 복권방 명당 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop63(330,450,.9,{banners:5,name:'명당',alpha:P(a,0,.3)});slip63(330,750,.8,{alpha:P(a,.2,.3)});
      const b=L('e2'),b2=L('e3'),b3=L('e3b');
      const rows=[['한 게임 1등 확률 (어디서나)','814만 5,060분의 1',CY,b,.2],['동네 1만 2,000 vs 명당 40만 게임','13년 vs 20주',CRED,b2,.2],['판매량 차이','33배',CY,b2,3],['가게 몫 · 2024 1등 계산 vs 실제','5% · 731 vs 763명',CGRN,b3,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:30,vs:38});});
    }else{
      for(let i=0;i<6;i++)ball63(360+i*110,330,46,[4,13,21,30,38,45][i]);shop63(1500,520,.8,{banners:8,name:'명당'});
      stampBox('행운이 모인 자리 아니라 · 종이가 많이 팔린 자리',960,770,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('e5');if(e>=0&&L('e6')<0)pill('판매액 · 수수료 = 보도 · 동네 가게 판매량 = 예시 · 정해 둔 만큼만 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e6');if(f>=0&&L('e7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 동네 1등 현수막 가게, 줄은 얼마나?',0,4,{s:36,w:900,c:C.ink,max:1060});});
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
