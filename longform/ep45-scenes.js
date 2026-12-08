/* ════════════════════════════════════════════════════════════════════
   장면 (LF.45 2027 최저임금 계산서 — 시급 3.7%가 사장님 몫에선 8%가 되는 이유
   원문: 고용노동부 보도참고 2026.7.14 (최저임금위원회: 10,700원 · 380원 · 3.7% · 월 2,236,300원 · 15 대 11 · 무효 1 · 영향 66만 ~ 297.8만 명)
         세계일보 2026.8.5 (8.5 고시 · 이의 불수용) · 국민연금공단 국민연금온에어 2025.4.25 (2026 9.5% · 해마다 0.5%p · 2033 13%)
         전자신문 · 파이낸셜뉴스 2026.9.8 (2027 건강보험료율 7.19% 동결) · 농촌경제연구원 웹진 2026 제2호 (3,138곳 · 2024 평균)
   예시: 매출 2,000만 · 변동비 35% · 알바 셋 주 35시간 · 알바비 612만 · 고정비 388만 · 몫 300만
   중심 그림: 테이크아웃 커피 가게 · 알바 세 명 · 쌓은 막대 · 저울 · 가게 세 곳 몫 카드 · 시계 · 메뉴판.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['3','0','0','0','0','0','0','−','2','4','0','0','0','0','='];   // 3,000,000 − 240,000 = 2,760,000 (0 세기: 3 + 0 여섯 개 · 24 + 0 네 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col,max:o.lmax||400});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d';

/* 테이크아웃 커피 가게 (상표 없음) */
function cafe45(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,150,230,16,0,0,7);ctx.fill();
  ctx.fillStyle=o.wall||'#efe6d6';rr(-200,-120,400,270,8);ctx.fill();
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#f5efe3':'#5b3a24';ctx.beginPath();ctx.moveTo(-220+i*55,-120);ctx.lineTo(-165+i*55,-120);ctx.lineTo(-165+i*55,-70);ctx.arc(-192.5+i*55,-70,27.5,0,Math.PI);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#2b2f3a';rr(-210,-200,420,80,10);ctx.fill();text(o.sign||'TAKE OUT 커피',0,-160,{f:'D',s:40,c:'#FFC531',max:390});
  ctx.fillStyle='#ffe9a8';rr(-170,-40,220,120,6);ctx.fill();ctx.fillStyle='#d9cdb7';rr(-180,80,240,26,4);ctx.fill();
  emoji('☕',-60,20,80);ctx.fillStyle='#5b3a24';rr(80,-40,90,190,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(155,60,7,0,7);ctx.fill();
  if(o.tag)text(o.tag,0,215,{f:'D',s:o.ts||40,c:o.tc||'#fff',max:520});
});}
/* 앞치마 알바 · 사장님 (사람 그림) */
function worker45(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#f2c9a0';ctx.beginPath();ctx.arc(0,-70,34,0,7);ctx.fill();
  ctx.fillStyle=o.hair||'#2b2f3a';ctx.beginPath();ctx.arc(0,-80,35,Math.PI,0);ctx.fill();
  ctx.fillStyle=o.shirt||'#e8ecf5';rr(-46,-32,92,110,20);ctx.fill();
  ctx.fillStyle=col;rr(-32,-14,64,92,10);ctx.fill();
  ctx.fillStyle='#2b2f3a';ctx.beginPath();ctx.arc(-12,-72,4,0,7);ctx.arc(12,-72,4,0,7);ctx.fill();
  if(o.cap){ctx.fillStyle=col;rr(-38,-112,76,22,8);ctx.fill();}
  if(o.label)text(o.label,0,120,{f:'D',s:o.ls||30,c:o.lc||'#fff',max:220});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card45(x,y,w,h,t1,big,col,o={}){group(x,y,o.k??1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+56,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:w-40});text(big,0,o.by??20,{f:'D',s:o.bs||90,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-40,{f:'D',s:o.ss||28,c:o.subc||C.dim,max:w-40});});}
/* 저울 (기울기 a: 왼쪽이 내려가면 +) */
function scale45(x,y,s,a,lw,rw,lt,rt,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#5a6684';ctx.beginPath();ctx.moveTo(-60,160);ctx.lineTo(60,160);ctx.lineTo(0,10);ctx.closePath();ctx.fill();
  ctx.save();ctx.rotate(-a);ctx.fillStyle='#c9ced9';rr(-520,-8,1040,16,8);ctx.fill();ctx.restore();
  const lx=-480*Math.cos(a),ly=480*Math.sin(a),rx=480*Math.cos(a),ry=-480*Math.sin(a);
  [[lx,ly,lw,CBL,lt],[rx,ry,rw,CGRN,rt]].forEach(([px,py,w,col,t])=>{ctx.strokeStyle='#c9ced9';ctx.lineWidth=4;line(px,py,px-70,py+90);line(px,py,px+70,py+90);ctx.fillStyle='#c9ced9';rr(px-110,py+86,220,14,6);ctx.fill();
    const hh=w;ctx.fillStyle=col;rr(px-80,py+86-hh,160,hh,10);ctx.fill();text(t,px,py+86-hh-34,{f:'D',s:40,c:col,max:300});});
});}
/* 시계 */
function clock45(x,y,r,f,col=CY,o={}){group(x,y,1,0,o.alpha??1,()=>{ctx.fillStyle='rgba(255,255,255,.08)';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
  if(f>0){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,f));ctx.closePath();ctx.fill();}
  ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();ctx.lineWidth=8;line(0,0,0,-r*.62);line(0,0,r*.45,0);});}
/* 메뉴판 */
function menu45(x,y,s,price,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{ctx.fillStyle='rgba(0,0,0,.35)';rr(-300,-190,620,400,14);ctx.fill();ctx.fillStyle='#1f2a22';rr(-310,-200,620,400,14);ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=14;rr(-310,-200,620,400,14);ctx.stroke();
  text('MENU',0,-140,{f:'D',s:44,c:'#e8ecf5'});text('아메리카노',-260,-40,{a:'left',f:'D',s:46,c:'#e8ecf5'});text(price,260,-40,{a:'right',f:'D',s:56,c:o.pc||CY});
  text('카페라테',-260,60,{a:'left',f:'D',s:40,c:'rgba(232,236,245,.6)'});text('· · ·',260,60,{a:'right',f:'D',s:40,c:'rgba(232,236,245,.6)'});});}
const fm=v=>Math.round(v).toLocaleString('ko-KR');

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q1=K('o1',0),b=L('o2'),q2=K('o2',0);
      text('2027년 1월 1일부터',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      card45(520,470,760,420,'최저임금 시간급',q1>=0?'10,700원':'?',q1>=0?CY:C.gold,{bs:150,by:30,sub:'올해 10,320원 · +380원 · +3.7%',ss:34,subc:'#fff',alpha:P(a,.1,.3)});
      if(b>=0){cafe45(1360,360,.62,{alpha:P(b,0,.3)});
        [0,1,2].forEach(i=>worker45(1180+i*180,740,.62,CBL,{cap:true,alpha:P(b,.3+i*.15,.3)}));
        text('사장님 몫',1360,200,{f:'D',s:40,c:'#fff',alpha:P(b,0,.3)});}
      if(q2>=0){group(1360,555,E.back(P(q2,0,.4))+.001,-.08,1,()=>{panel(-200,-80,400,160,{bg:'rgba(40,10,10,.95)',bd:CRED,lw:6});text('−8%',0,4,{f:'D',s:110,c:CRED});});}
      else if(b>=0)text('?',1360,570,{f:'D',s:140,c:C.gold,alpha:P(b,.6,.3)});
      if(b<0)srcLine('고용노동부 보도참고 2026.7.14 (최저임금위원회) — 2027년 적용 최저임금 시간급 10,700원');
      else srcLine('예시 커피 가게 · 알바 세 명 · 실제 가게가 아닙니다');
    }else if(T<CT('o4')){
      const hb=L('o3');
      text('3.7%가 왜 8%가 될까?',960,170,{f:'D',s:64,c:C.gold,alpha:P(hb,0,.3),max:1800});
      const h1=P(T,FR('o3',.4),.4);
      if(h1>0){const X=420,WB=1100;text('알바비',X-30,400,{a:'right',f:'D',s:44,c:CBL,alpha:h1});hbar(X,400,WB,90,612,612,CBL,'?',{k:E.out(h1),s:60,lc:C.gold});
        text('사장님 몫',X-30,560,{a:'right',f:'D',s:44,c:CGRN,alpha:h1});hbar(X,560,WB,90,300,612,CGRN,'?',{k:E.out(h1),s:60,lc:C.gold});}
      pill('힌트 · 두 숫자의 크기',960,720,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o3',.55),.3)});
      pill('답은 3장에서',960,810,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o3',.8),.3)});
    }else{
      const k9=L('o4'),k10=L('o5'),q=K('o4',0);
      text('1월 전에 먼저 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o4',.45)){if(q>=0)pill('메우는 길 ① 사장님 시간',620,320,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(q,0,.3)});pill('메우는 길 ② 한 잔 값',1300,320,{s:36,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o4',.25),.3)});}
      for(let i=0;i<5;i++){const k=E.back(P(T,FR('o4',.5)+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['최저임금 · 고용노동부 원문','보험료율 · 국민연금 안내 · 보도','평균 · 농촌경제연구원 · 가게 = 예시'].forEach((s,i)=>{const k=P(k10,.4+i*1.5,.3);if(k>0)pill(s,360+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('2027 최저임금 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('시급 3.7% · 사장님 몫은 몇 %?',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    cafe45(660,640,.85,{alpha:P(a,.2,.3)});drawMascot(1340,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 가게 ── */
  setup:{draw(){
    text('예시 가게 · 역 앞 테이크아웃 커피',960,160,{f:'D',s:50,c:C.gold,max:1800});
    cafe45(400,430,.9,{tag:'예시 가게'});
    const s4=L('s4');
    if(s4>=0)[0,1,2].forEach(i=>worker45(220+i*180,720,.62,CBL,{cap:true,alpha:P(s4,i*.2,.3),label:'주 35시간',ls:24}));
    const q2=K('s2',0),q3=K('s3',0),q4=K('s4',0),q5=K('s5',0),s6=L('s6');
    const rows=[[L('s2'),'매출 (2,500원 × 8,000잔)',q2>=0?'2,000만':'?',q2>=0?CY:C.gold],[L('s3'),'한 잔마다 나가는 돈',q3>=0?'매출의 35%':'?',q3>=0?CORG:C.gold],[s4,'알바 세 명',q4>=0?'주 35시간씩':'?',q4>=0?'#fff':C.gold],[L('s5'),'알바비 (주휴 · 보험 포함)',q5>=0?'612만':'?',q5>=0?CBL:C.gold],[s6,'고정비 (월세 · 관리비 · 그 밖)','388만',CREST]];
    rows.forEach(([t0,l,v,col],i)=>{if(t0<0)return;rowBox(1270,260+i*115,1040,l,v,col,{alpha:P(t0,0,.3),vs:44,ls:32});});
    if(L('s3')>=0&&s4<0)pill('원두 · 우유 · 컵 · 카드 수수료',1270,830,{s:28,bg:'rgba(255,255,255,.9)',alpha:P(L('s3'),.4,.3)});
    else if(L('s5')>=0&&s6<0)srcLine('예시 계산 (python3): 주 35 + 주휴 7 = 42시간 × 3명 = 월 547.5시간 × 10,320 = 565만 + 사업주 국민연금 4.75% · 건강 3.595% = 612만');
    else srcLine('예시 가정 · 실제 가게가 아닙니다 · 고용 · 산재보험과 정부 지원은 넣지 않았습니다');
  }},
  /* ── 2,000만 원 쪼개기 ── */
  split:{draw(){
    const a=L('p1');
    text('월 2,000만 원을 쪼개면 (예시)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=160,WW=1600,Y=330,HH=150,q2=K('p2',0),p3=L('p3'),p4=L('p4');
    const parts=[['한 잔마다',700,CORG,CT('p2')+.2,'700만'],['알바비',612,CBL,FR('p2',.25),'612만'],['고정비',388,CREST,FR('p2',.45),'388만'],['사장님 몫',300,CGRN,q2>=0?KT('p2',0):1e9,'300만']];
    let xx=X0;ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,Y-HH/2,WW,HH,20);ctx.fill();
    parts.forEach(([l,v,col,t0,lb],i)=>{const ww=WW*v/2000;
      if(T>=t0){const k=E.out(P(T,t0,.5));ctx.fillStyle=col;rr(xx+2,Y-HH/2,Math.max(2,(ww-4)*k),HH,10);ctx.fill();if(k>.6){text(lb,xx+ww/2,Y-10,{f:'D',s:52,c:'#14100a',max:ww-10});text(l,xx+ww/2,Y+44,{f:'D',s:26,c:'rgba(20,16,10,.8)',max:ww-10});}}
      else if(i===3)text('?',xx+ww/2,Y,{f:'D',s:70,c:C.gold});xx+=ww;});
    text('2,000만',X0+WW,Y-HH/2-30,{a:'right',f:'D',s:34,c:'#fff'});
    if(p3>=0&&p4<0){const X=480,WB=1000,k=E.out(P(p3,.2,.6));
      text('알바비',X-30,560,{a:'right',f:'D',s:44,c:CBL});hbar(X,560,WB,80,612*k,612,CBL,'612만',{s:50});
      text('사장님 몫',X-30,680,{a:'right',f:'D',s:44,c:CGRN});hbar(X,680,WB,80,300*k,612,CGRN,'300만',{s:50});
      const q3=K('p3',0);if(q3>=0)stampBox('2배가 넘는다',1380,650,KT('p3',0),{s:54,c:CY,bg:'rgba(40,30,0,.95)'});}
    if(p4>=0)group(960,640,1,0,P(p4,0,.3),()=>{panel(-700,-130,1400,260,{bg:'rgba(6,13,32,1)',bd:CY});text('2027년 시급 10,700원을 넣으면',0,-50,{f:'D',s:50,max:1300});text('사장님 몫 ?',0,50,{f:'D',s:64,c:C.gold});});
    srcLine('예시 계산 (python3): 2,000 × 0.35 = 700 · 2,000 − 700 − 612 − 388 = 300만 · 612 나누기 300 = 2.04배');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    const fms=s=>s.replace(/\d+/g,m=>Number(m).toLocaleString('ko-KR'));
    if(done){small='3,000,000 − 240,000 =';bigS='2,760,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fms(parts[parts.length-1]||'0');if(parts.length>1)small=fms(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:80,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('시급 10,320원 → 10,700원',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const q2=K('c2',0),q3a=K('c3',0),q3b=K('c3',1);
    if(L('c2')>=0&&L('c3')<0){
      rowBox(1320,320,1000,'시급 +3.7% · 알바비','+ 20만 8,050',CBL,{vs:44});
      rowBox(1320,450,1000,'국민연금 사업주 4.75 → 5%','+ 3만 2,007',CBL,{vs:44,alpha:P(T,FR('c2',.45),.3),ls:30});
      rowBox(1320,580,1000,'한 달 늘어난 돈',q2>=0?'+ 24만 원':'?',q2>=0?CRED:C.gold,{vs:54});
    }
    if(L('c3')>=0&&L('c4')<0){
      rowBox(1320,340,1000,'사장님 몫 (올해)','300만',CGRN,{vs:50});
      rowBox(1320,470,1000,'사장님 몫 (내년)',q3a>=0?'276만':'?',q3a>=0?CRED:C.gold,{vs:54});
      if(q3b>=0)stampBox('몫 −8%',1320,640,KT('c3',1),{s:70,c:CRED,bg:'rgba(40,10,10,.95)'});
    }
    if(L('c4')>=0){const X=900,WB=700,k=E.out(P(L('c4'),.2,.6));
      text('시급',X,360,{a:'left',f:'D',s:40,c:'#fff'});hbar(X,430,WB,70,3.68*k,8,CY,'+3.7%',{s:52,lc:CY});
      text('사장님 몫',X,540,{a:'left',f:'D',s:40,c:'#fff'});hbar(X,610,WB,70,8.0*k,8,CRED,'−8.0%',{s:52,lc:CRED});
    }
    if(L('c2')>=0)text('예시 계산 (python3): 547.5시간 × 380원 = 20만 8,050 · 585만 8,250 × 0.25%p + 보험 차이 = 3만 2,007 · 몫 275만 9,943원 (−8.0%)',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 실제 숫자 ── */
  real:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6');
    if(r5<0){
      text('2027년 적용 최저임금',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(r2<0){drawMascot(960,500,.9,'think',{alpha:P(a,0,.3)});srcLine('고용노동부 누리집 보도참고 2026.7.14 — 최저임금위원회 제14차 전원회의');return;}
      const q2=K('r2',0);
      card45(560,420,800,360,'최저임금위원회 의결 · 2026.7.14',q2>=0?'시간급 10,700원':'?',q2>=0?CY:C.gold,{bs:84,by:10,sub:'사용자위원 안 15 · 근로자위원 안 11 · 무효 1',ss:30,subc:'#fff'});
      if(r3>=0){const q3=K('r3',0);card45(1380,420,760,360,'월 환산 (주휴 포함 209시간)',q3>=0?'223만 6,300원':'?',q3>=0?CY:C.gold,{bs:76,by:10,sub:'8.5 고시 · 2027.1.1 부터',ss:30,subc:'#fff',alpha:P(r3,0,.3)});}
      if(r4>=0){const q4=K('r4',0);group(960,740,1,0,P(r4,0,.3),()=>{panel(-820,-90,1640,180,{bg:'rgba(6,13,32,1)',bd:CBL});for(let i=0;i<10;i++)worker45(-760+i*56,40,.42,i<2||q4<0?CBL:'rgba(111,168,255,.35)',{});
        text('영향 받는 근로자 (추정)',-160,-30,{a:'left',f:'D',s:32,c:'#fff'});text(q4>=0?'66만 ~ 298만 명':'?',-160,40,{a:'left',f:'D',s:52,c:q4>=0?CBL:C.gold});});}
      srcLine('고용노동부 보도참고 2026.7.14 · 세계일보 2026.8.5 (고시) — 영향 근로자: 고용형태별 66만 명(3.8%) · 경활 부가조사 297.8만 명(13.3%)');
      return;}
    text('보험료율 (사업주 몫)',960,160,{f:'D',s:52,c:C.gold,max:1800});
    const yrs=[['2025',9],['2026',9.5],['2027',10],['2028',10.5],['2029',11],['2030',11.5],['2031',12],['2032',12.5],['2033',13]];
    const BX=160,BW=130,BY=640,q5=K('r5',0);
    yrs.forEach(([y,v],i)=>{const k=E.out(P(r5,.2+i*.12,.4));if(k<=0)return;const hh=(v-8)*80*k,x=BX+i*(BW+12),hl=y==='2027'&&q5>=0;
      ctx.fillStyle=hl?CY:(y==='2026'?CBL:'rgba(255,255,255,.22)');rr(x,BY-hh,BW,hh,10);ctx.fill();text(v+'%',x+BW/2,BY-hh-28,{f:'D',s:34,c:hl?CY:'#fff'});text(y,x+BW/2,BY+34,{f:'D',s:30,c:'rgba(255,255,255,.7)'});});
    text('국민연금 보험료율 · 사업주는 절반',BX,250,{a:'left',f:'D',s:36,c:'#fff',alpha:P(r5,0,.3)});
    if(q5>=0)pill('사업주 4.75% → 5%',BX+2*(BW+12)+BW/2,BY+100,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(q5,.3,.3)});
    if(r6>=0)group(1680,440,1,0,P(r6,0,.3),()=>{panel(-180,-200,360,400,{bg:'rgba(6,13,32,1)',bd:CGRN});text('건강보험료율',0,-130,{f:'D',s:34});text('7.19%',0,-40,{f:'D',s:78,c:CGRN});text('2027 동결',0,40,{f:'D',s:40,c:'#fff'});text('사업주 3.595%',0,120,{f:'D',s:32,c:C.dim});});
    if(r6>=0&&T>FR('r6',.55))pill('계산에서 뺀 것 · 고용 · 산재보험 · 장기요양 · 정부 지원',960,800,{s:28,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('r6',.55),.3)});
    else srcLine('국민연금공단 국민연금온에어 2025.4.25 (2026 9.5% · 해마다 0.5%p · 2033 13%) · 전자신문 · 파이낸셜뉴스 2026.9.8 (건강보험료율 7.19% 동결)');
  }},
  /* ── 지렛대 ── */
  lever:{draw(){
    const a=L('l1'),l2=L('l2'),l3=L('l3'),l4=L('l4'),l5=L('l5');
    if(l3<0){
      text('3.7%가 왜 8%가 됐을까',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(l2<0){text('?',960,480,{f:'D',s:260,c:C.gold,alpha:P(a,.2,.3)});return;}
      const q0=K('l2',0),q1=K('l2',1),X=520,WB=1000;
      text('알바비 612만',X-30,340,{a:'right',f:'D',s:40,c:CBL});hbar(X,340,WB,90,612,612,CBL,'');
      ctx.fillStyle=CRED;rr(X+WB-WB*24/612,295,WB*24/612,90,8);ctx.fill();
      text(q0>=0?'+24만 = 3.9%':'+24만 = ?',X+WB-WB*24/612-20,430,{a:'right',f:'D',s:44,c:q0>=0?CY:C.gold});
      if(T>FR('l2',.45)){const k=P(T,FR('l2',.45),.4);
        text('사장님 몫 300만',X-30,600,{a:'right',f:'D',s:40,c:CGRN,alpha:k});hbar(X,600,WB,90,300,612,CGRN,'',{});
        ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=CRED;rr(X+WB*300/612-WB*24/612,555,WB*24/612,90,8);ctx.fill();ctx.restore();
        text(q1>=0?'−24만 = 8%':'−24만 = ?',X+WB*300/612+30,600,{a:'left',f:'D',s:52,c:q1>=0?CRED:C.gold,alpha:k});}
      srcLine('같은 24만 원 · 612만 기준이면 3.9% · 300만 기준이면 8.0% (python3)');
      return;}
    if(l5<0){
      text('몫이 줄어드는 비율',960,160,{f:'D',s:56,c:C.gold,max:1800});
      group(960,380,1,0,P(l3,0,.3),()=>{panel(-860,-120,1720,240,{bg:'rgba(6,13,32,1)',bd:CY});
        text('인건비 오르는 비율',-560,0,{f:'D',s:46,c:CBL});text('×',-250,0,{f:'D',s:60,c:'#fff'});
        text('인건비 나누기 몫',60,0,{f:'D',s:46,c:CY});text('=',360,0,{f:'D',s:60,c:'#fff'});text('몫 줄어드는 비율',620,0,{f:'D',s:44,c:CRED,max:440});});
      if(l4>=0){const q=K('l4',0);group(960,660,1,0,P(l4,0,.3),()=>{panel(-860,-110,1720,220,{bg:'rgba(6,13,32,1)',bd:CRED});
        text('3.9%',-560,0,{f:'D',s:80,c:CBL});text('×',-250,0,{f:'D',s:60,c:'#fff'});text(q>=0?'2.04배':'?',60,0,{f:'D',s:80,c:q>=0?CY:C.gold});text('=',360,0,{f:'D',s:60,c:'#fff'});
        text(T>FR('l4',.7)?'8.0%':'?',620,0,{f:'D',s:80,c:T>FR('l4',.7)?CRED:C.gold});});}
      srcLine('예시 계산 (python3): 인건비 612만 1,709 → 636만 1,767 (+3.92%) · 612 나누기 300 = 2.04 · 3.92 × 2.04 = 8.0%');
      return;}
    text('무거운 쪽이 조금 움직이면',960,160,{f:'D',s:56,c:C.gold,max:1800});
    const k=E.out(P(l5,.6,1.2)),tilt=.10+.05*k;
    scale45(960,470,1,tilt,240,118,'알바비 612만','몫 300만');
    if(k>.3)text('+24만 (3.9%)',480,700,{f:'D',s:40,c:CY,alpha:P(l5,1,.3)});
    if(k>.3)text('−24만 (8%)',1440,520,{f:'D',s:48,c:CRED,alpha:P(l5,1.3,.3)});
    pill('가벼운 쪽이 두 배로 흔들린다',960,810,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('l5',.6),.3)});
  }},
  /* ── 얇은 가게 ── */
  thin:{draw(){
    const a=L('t1'),t2=L('t2'),t3=L('t3'),t4=L('t4');
    if(t4<0){
      text('같은 +24만 원 · 몫만 다른 세 가게 (예시)',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
      const q0=K('t2',0),q1=K('t2',1);
      const shops=[['몫 600만','−4%',CGRN,q0>=0?KT('t2',0):1e9,600],['몫 300만 · 예시 가게','−8%',CY,FR('t2',.5),300],['몫 150만','−16%',CRED,q1>=0?KT('t2',1):1e9,150]];
      shops.forEach(([t1,v,col,t0,m],i)=>{const x=360+i*600;group(x,470,1,0,P(a,.2+i*.2,.3),()=>{panel(-270,-260,540,520,{bg:'rgba(6,13,32,1)',bd:col});text(t1,0,-210,{f:'D',s:36,max:500});
        const hh=m/600*260;ctx.fillStyle='rgba(53,224,138,.35)';rr(-90,120-hh,180,hh,10);ctx.fill();ctx.fillStyle=CRED;const dh=24/600*260;rr(-90,120-hh,180,Math.max(4,dh),6);ctx.fill();
        text(T>=t0?v:'?',0,200,{f:'D',s:84,c:T>=t0?col:C.gold});});});
      if(t3>=0)pill('몫이 얇을수록 같은 인상이 더 아프다',960,800,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(t3,0,.3)});
      else srcLine('예시 계산 (python3): 24만 나누기 600 = 4.0% · 나누기 300 = 8.0% · 나누기 150 = 16.0%');
      return;}
    text('실제 평균 · 외식업체 3,138곳 (2024년)',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const t5=L('t5'),t6=L('t6'),t7=L('t7');
    rowBox(560,290,800,'평균 매출','2억 5,526만',CY,{vs:46});
    rowBox(560,410,800,'영업이익 (8.7%)','2,232만',CGRN,{vs:46,alpha:P(t4,1.5,.3)});
    if(t5>=0){const q=K('t5',0);rowBox(560,530,800,'직원 인건비 (비용의 15.7%)','3,657만',CBL,{vs:46,alpha:P(t5,0,.3),ls:30});
      card45(1420,410,700,330,'직원 인건비 나누기 영업이익',q>=0?'1.6배':'?',q>=0?CY:C.gold,{bs:120,by:30,alpha:P(t5,.3,.3)});}
    if(t6>=0){const q=K('t6',0);rowBox(560,650,800,'3.7% 오르면 · 1년',q>=0?'+135만 · 이익 −6%':'?',q>=0?CRED:C.gold,{vs:42,alpha:P(t6,0,.3),ls:30});}
    if(t7>=0)pill('조사는 사장님 인건비(14.6%)를 먼저 뺀다 · 더하면 −2.4%',960,790,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(t7,0,.3)});
    else srcLine('한국농촌경제연구원 식품외식정보 웹진 2026 제2호 (2025 외식업체 경영실태조사) · 계산: 23,294 × 15.7% = 3,657 × 3.68% = 134.7만 (python3)');
  }},
  /* ── 사장님 시간 (어두운 장) ── */
  time:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6');
    if(m4<0){
      text('메우는 길 ① 사장님이 대신 선다',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(m2<0){worker45(760,520,1.3,CBL,{cap:true,alpha:P(a,.2,.3),label:'알바',ls:36});worker45(1160,520,1.3,'#7a2b1d',{alpha:P(a,.4,.3),label:'사장님',ls:36});srcLine('예시 계산 · 실제 가게가 아닙니다');return;}
      if(m3<0){const q=K('m2',0);
        const steps=[['시급','10,700원','#fff',CT('m2')],['주휴 (35시간 일하면 42시간 값)','× 1.2',CY,FR('m2',.3)],['사업주 국민연금 · 건강보험','× 1.086',CY,FR('m2',.5)],['알바 한 시간 쓰는 값',q>=0?'13,944원':'?',q>=0?CRED:C.gold,CT('m2')]];
        steps.forEach(([l,v,col,t0],i)=>{if(T<t0)return;rowBox(960,290+i*140,1300,l,v,col,{alpha:P(T,t0,.3),vs:52});});
        srcLine('예시 계산 (python3): 10,700 × 42 나누기 35 × 1.08595 = 13,943.6원');return;}
      const q=K('m3',0),f=q>=0?E.out(P(q,0,1.2)):0;
      clock45(560,500,220,f*17.2/40,CY);
      text(q>=0?'한 달 17시간':'?',1300,420,{f:'D',s:90,c:q>=0?CY:C.gold});
      text('일주일에 약 4시간',1300,560,{f:'D',s:60,c:'#fff',alpha:P(T,FR('m3',.6),.3)});
      srcLine('예시 계산 (python3): 24만 57 나누기 13,944 = 17.2시간 · 나누기 4.345주 = 주 4.0시간');return;}
    text('사장님 시급 (예시 · 주 60시간)',960,160,{f:'D',s:52,c:C.gold,max:1800});
    const X=420,WB=1100,max=14000,q5=K('m5',0);
    const rows=[['지금',11507,CGRN,m4,'11,507원'],['4시간 더 서면',10794,CRED,q5>=0?q5:-1,'10,794원'],['알바 한 시간 쓰는 값',13944,CBL,m6,'13,944원']];
    rows.forEach(([l,v,col,t0,lb],i)=>{const y=310+i*150;text(l,X-30,y,{a:'right',f:'D',s:36,c:'#fff',max:360});if(t0<0){text('?',X+40,y,{a:'left',f:'D',s:56,c:C.gold});return;}hbar(X,y,WB,80,v,max,col,lb,{k:E.out(P(t0,0,.6)),s:48});});
    const mx=X+WB*10700/max;ctx.save();ctx.setLineDash([14,10]);ctx.strokeStyle=CY;ctx.lineWidth=4;line(mx,240,mx,700);ctx.restore();text('2027 최저임금 10,700',mx,226,{f:'D',s:28,c:CY});
    if(m6>=0&&T>KT('m6',0))stampBox('몫은 지켰지만 사장님 시간으로 냈다',960,790,KT('m6',0),{s:44,c:C.gold,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): 주 60시간 = 월 260.7시간 · 300만 나누기 260.7 = 11,507 · 나누기 277.9 = 10,794원');
  }},
  /* ── 한 잔 값 ── */
  price:{draw(){
    const a=L('v1'),v2=L('v2'),v3=L('v3'),v4=L('v4'),v5=L('v5'),v6=L('v6');
    if(v3<0){
      text('메우는 길 ② 한 잔 값',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      group(960,450,1,0,P(a,.2,.3),()=>{panel(-760,-170,1520,340,{bg:'rgba(6,13,32,1)',bd:CY});text('24만 원 나누기 8,000잔',0,-80,{f:'D',s:56});const q=K('v2',0);text(q>=0?'한 잔 30원':'?',0,60,{f:'D',s:130,c:q>=0?CY:C.gold});});
      srcLine('예시 계산 (python3): 240,057 나누기 8,000 = 30.0원');return;}
    text('메우는 길 ② 메뉴판 값을 올리면 (예시)',960,160,{f:'D',s:50,c:C.gold,max:1800});
    menu45(480,470,1,T>FR('v3',.55)?'2,600':'2,500',{pc:T>FR('v3',.55)?CRED:CY});
    if(v3>=0&&v4<0)pill('메뉴판 값은 100원 단위',480,770,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(v3,0,.3)});
    if(v4>=0){rowBox(1340,280,900,'손님 그대로면','+ 80만',CGRN,{vs:48,alpha:P(v4,0,.3)});
      if(T>FR('v4',.55))pill('값을 올리면 떠나는 손님도 있다',1340,400,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('v4',.55),.3)});}
    if(v5>=0){const q=K('v5',0);rowBox(1340,480,900,'한 잔에 남는 돈','1,625 → 1,725원',CY,{vs:42,alpha:P(v5,0,.3)});
      rowBox(1340,610,900,'줄어도 되는 손님',q>=0?'한 달 324잔':'?',q>=0?CBL:C.gold,{vs:48});
      if(q>=0)text('하루 약 11잔 · 8,000잔의 4%',1340,700,{f:'D',s:34,c:'#fff',alpha:P(q,.5,.3)});}
    if(L('v7')>=0)pill('손님이 거의 안 줄면 · 100원이 인건비를 메우고도 남는다',960,800,{s:32,bg:'rgba(53,224,138,.95)',alpha:P(L('v7'),0,.3)});
    else if(v6>=0)stampBox('4% 넘게 줄면 올리고도 몫이 준다',1300,800,CT('v6')+.4,{s:40,c:CRED,bg:'rgba(40,10,10,.95)'});
    else srcLine('예시 계산 (python3): 필요한 몫 합계 1,324만 2,058 나누기 1,725 = 7,675.4잔 · 8,000 − 7,675.4 = 324.6잔 (4.06%)');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('1월 전에 먼저 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','인건비 배수','한 달 인건비 나누기 내 몫','오늘: 612 나누기 300 = 2.04배'],['k3','한 시간 쓰는 값','시급 + 주휴 + 보험료','오늘: 13,944원'],['k4','보험료율 변화','국민연금 사업주 몫 해마다 +0.25%p','오늘: 4.75 → 5%'],
      ['k5','한 잔에 메울 돈','늘어난 인건비 나누기 판매량','오늘: 한 잔 30원'],['k6','버틸 수 있는 손님 감소','값 올린 뒤 줄어도 되는 잔 수','오늘: 한 달 324잔']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('한 달 인건비 400만 · 사장님 몫 200만 (예시)',0,-250,{f:'D',s:44,max:1540});text('인건비가 4% 오르면 · 몫은 몇 % 줄까?',0,-160,{f:'D',s:44,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('인건비 나누기 몫 = 2배',0,-50,{f:'D',s:44,alpha:P(b,0,.3),max:1540});text('4% × 2',0,30,{f:'D',s:44,alpha:P(T,FR('k8',.2),.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('8%',0,150,{f:'D',s:120,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});text('+16만 · 몫 200만 → 184만',0,260,{f:'D',s:36,c:'#fff',alpha:P(k,.8,.3)});}else text('?',0,150,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('2027 최저임금 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      cafe45(330,520,.6,{alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['2027 최저임금','10,700원 · +3.7%',CY,b,.4],['예시 가게 사장님 몫','300만 → 276만 · −8%',CRED,b,4],['메우는 길 ① 사장님 시간','주 4시간 · 시급 10,794원',CBL,b2,.3],['메우는 길 ② 한 잔 값','30원 · 100원이면 손님 −4%까지',CBL,b2,2]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,280+i*130,1180,l,v,col,{alpha:kk,ls:30,vs:36});});
    }else{
      cafe45(420,500,.7);drawMascot(1450,450,.6,'happy');
      stampBox('3.7%가 사장님 몫에선 두 배가 된다',960,740,c,{s:46,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('1월 전에 · 인건비 나누기 내 몫',1100,180,{s:32,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('최저임금 = 고용노동부 원문 · 보험료율 = 국민연금 · 보도 · 평균 = 농경연 · 가게 = 예시 · 📌 설명란',1100,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 가게 인건비는 몫의 몇 배?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
