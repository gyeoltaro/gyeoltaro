/* ════════════════════════════════════════════════════════════════════
   장면 (LF.47 모바일 상품권 커피 계산서 — 같은 4,500원, 결제 수단이 바꾸는 몫 · 새 손님 한 명 = 단골 여덟 명의 수수료
   원문: 카카오 보도자료 2024.12.26 (상한 8% · 우대 추가 인하 · 정산 월 4 → 10회 · 3년) · 경향 2024.12.26 (5 ~ 14% → 5 ~ 8% · 반반 우대 3% · 60일 → 30일)
         YTN 2024.12.26 (반반 3.5% · 67일 → 37일 · 시장 10조 · 선물하기 3조 8,000억 · 점주 70% 동의) · 딜사이트 2023.10.16 국감 (7.5% 전부 · 45일 · 본사 0% · 점주 8%)
         KDI 경제정보센터 (공정위 2025.10.1 한 저가 커피 본사 제재 · 22.92억) · 아시아경제 2025.10.16 (현금영수증 표시금액 · 국세청 실제 받은 금액) · 금융위 2024.12.17 (영세 0.40%)
   예시: 4,500 · 재료 1,300 · 하루 180잔 · 쿠폰 10% (하루 18잔 · 한 달 540잔)
   중심 그림: 동네 커피 가게(상표 없음) · 커피 잔 · 선물 쿠폰 휴대폰 · 영수증 두 장 · 수수료 막대 · 날짜 띠 · 단골 vs 새 손님 저울.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['4','5','0','0','×','1','4','÷','1','0','0','='];   // 4,500 × 14 ÷ 100 = 630 (0 세기: 45 + 0 두 개 · 1 + 0 두 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col,max:o.lmax||400});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const fm=v=>Math.round(v).toLocaleString('ko-KR');
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d', CPUR='#c08bff';

/* 동네 커피 가게 (상표 없음) */
function cafe47(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,150,240,16,0,0,7);ctx.fill();
  ctx.fillStyle=o.wall||'#efe4d6';rr(-210,-120,420,270,8);ctx.fill();
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#f6efe6':'#2f6b4f';ctx.beginPath();ctx.moveTo(-230+i*57.5,-120);ctx.lineTo(-172.5+i*57.5,-120);ctx.lineTo(-172.5+i*57.5,-72);ctx.arc(-201.25+i*57.5,-72,28.75,0,Math.PI);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#2b2f3a';rr(-220,-205,440,85,10);ctx.fill();text(o.sign||'동네 커피',30,-162,{f:'D',s:46,c:'#FFC531',max:300});emoji('☕',-150,-162,58);
  ctx.fillStyle=o.night?'#ffd77a':'#ffe9a8';rr(-180,-40,230,125,6);ctx.fill();ctx.fillStyle='#cdbfa9';rr(-190,85,250,24,4);ctx.fill();
  emoji('☕',-65,22,70);ctx.fillStyle='#6b4a2f';rr(85,-40,95,190,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(162,60,7,0,7);ctx.fill();
  if(o.tag)text(o.tag,0,215,{f:'D',s:o.ts||40,c:o.tc||'#fff',max:520});
});}
/* 테이크아웃 컵 */
function cup47(x,y,s,o={}){group(x,y,s,o.rot??0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,150,95,12,0,0,7);ctx.fill();
  ctx.fillStyle='#f4f1ea';ctx.beginPath();ctx.moveTo(-90,-110);ctx.lineTo(90,-110);ctx.lineTo(66,145);ctx.lineTo(-66,145);ctx.closePath();ctx.fill();
  ctx.fillStyle=o.sleeve||'#8a5a2b';ctx.beginPath();ctx.moveTo(-82,-20);ctx.lineTo(82,-20);ctx.lineTo(74,70);ctx.lineTo(-74,70);ctx.closePath();ctx.fill();
  ctx.fillStyle='#e3ddd2';rr(-104,-150,208,44,14);ctx.fill();ctx.fillStyle='#cfc7b9';rr(-70,-172,140,26,10);ctx.fill();
  text(o.label||'4,500',0,26,{f:'D',s:o.ls||46,c:'#fff',max:150});
});}
/* 선물 쿠폰 휴대폰 (앱 이름 없음) */
function gift47(x,y,s,o={}){group(x,y,s,o.rot??.03,o.alpha??1,()=>{const w=400,h=700;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+14,-h/2+16,w,h,46);ctx.fill();ctx.fillStyle='#101522';rr(-w/2,-h/2,w,h,46);ctx.fill();
  ctx.fillStyle='#fdf7e3';rr(-w/2+18,-h/2+40,w-36,h-80,28);ctx.fill();
  ctx.fillStyle=o.hc||'#ffd84d';rr(-w/2+18,-h/2+40,w-36,100,28);ctx.fill();ctx.fillRect(-w/2+18,-h/2+100,w-36,40);
  text(o.title||'선물이 도착했어요',0,-h/2+94,{f:'D',s:32,c:'#3b2b10',max:w-70});
  emoji('🎁',0,-h/2+230,110);
  ctx.fillStyle='#fff';rr(-w/2+40,-h/2+320,w-80,180,18);ctx.fill();emoji('☕',-w/2+100,-h/2+410,64);
  text('아메리카노',40,-h/2+380,{f:'D',s:32,c:'#2b2f3a',max:200});text(o.price||'4,500원',40,-h/2+440,{f:'D',s:40,c:'#2b2f3a',max:200});
  ctx.fillStyle='#2b2f3a';for(let i=0;i<22;i++){const bw=(i*7)%3+2;ctx.fillRect(-w/2+60+i*12,-h/2+540,bw*2,70);}
  if(o.fee)pill(o.fee,0,h/2-60,{s:30,bg:o.feebg||'rgba(255,77,77,.95)'});
});}
/* 영수증 */
function receipt47(x,y,s,title,rows,total,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||600,h=210+rows.length*80;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,8);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,8);ctx.fill();
  text(title,0,-h/2+54,{f:'D',s:42,c:o.tc||'#2b2f3a',max:w-40});ctx.strokeStyle='rgba(0,0,0,.25)';ctx.setLineDash([10,8]);ctx.lineWidth=3;line(-w/2+24,-h/2+94,w/2-24,-h/2+94);
  rows.forEach(([l,v,col],i)=>{const yy=-h/2+140+i*80;text(l,-w/2+30,yy,{a:'left',f:'D',s:36,c:'#2b2f3a',max:w*.5});text(v,w/2-30,yy,{a:'right',f:'D',s:46,c:col||'#2b2f3a',max:w*.45});});
  const ty=h/2-58;line(-w/2+24,ty-46,w/2-24,ty-46);ctx.setLineDash([]);
  text(o.tl||'남는 돈',-w/2+30,ty,{a:'left',f:'D',s:40,c:'#2b2f3a'});text(total[0],w/2-30,ty,{a:'right',f:'D',s:58,c:total[1]||'#2b2f3a',max:w*.55});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card47(x,y,w,h,t1,big,col,o={}){group(x,y,o.k??1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+56,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:w-40});text(big,0,o.by??20,{f:'D',s:o.bs||90,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-40,{f:'D',s:o.ss||28,c:o.subc||C.dim,max:w-40});});}
function arrow47(x1,y1,x2,y2,col,k=1){if(k<=0)return;ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=10;const xe=x1+(x2-x1)*k,ye=y1+(y2-y1)*k;line(x1,y1,xe,ye);const a=Math.atan2(y2-y1,x2-x1);ctx.beginPath();ctx.moveTo(xe+Math.cos(a)*26,ye+Math.sin(a)*26);ctx.lineTo(xe+Math.cos(a+2.4)*26,ye+Math.sin(a+2.4)*26);ctx.lineTo(xe+Math.cos(a-2.4)*26,ye+Math.sin(a-2.4)*26);ctx.closePath();ctx.fill();ctx.restore();}
/* 사람 (머리 + 몸) */
function person47(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,-46,26,0,7);ctx.fill();rr(-34,-14,68,74,22);ctx.fill();});}
/* 막대 하나 (값 · 최대) */
function vbar47(x,y0,w,hMax,v,max,col,top,bot,k=1){const hh=hMax*v/max*k;ctx.fillStyle=col;rr(x-w/2,y0-hh,w,Math.max(4,hh),10);ctx.fill();if(top&&k>.6)text(top,x,y0-hh-30,{f:'D',s:40,c:col,max:w+120});if(bot)text(bot,x,y0+40,{f:'D',s:30,c:'#fff',max:w+100});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1'),q=K('o1',0);
      text('같은 4,500원 아메리카노',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      cup47(330,500,1.15,{alpha:P(a,0,.3)});gift47(640,520,.72,{alpha:P(a,.3,.3)});
      rowBox(1340,350,900,'카드로 결제 · 수수료','18원',CGRN,{vs:56,alpha:P(a,.5,.3)});
      rowBox(1340,490,900,'선물하기 쿠폰 · 수수료',q>=0?'630원':'?',q>=0?CRED:C.gold,{vs:56,alpha:P(a,.7,.3)});
      if(q>=0)stampBox('쿠폰이면 −630원',1340,670,KT('o1',0),{s:70,c:CRED,bg:'rgba(40,10,10,.95)'});
      srcLine('예시 계산 (python3): 4,500 × 0.4% = 18 · 4,500 × 14% = 630 (상생안 전 소규모 브랜드 상단 · 점주가 다 낼 때)');
    }else if(T<CT('o3')){
      const a=L('o2'),q=K('o2',0);
      text('카드 18원 · 쿠폰 630원',960,160,{f:'D',s:56,c:C.gold,max:1800});
      const Y0=720;vbar47(560,Y0,220,460,18,630,CGRN,'18원','카드',E.out(P(a,0,.5)));vbar47(900,Y0,220,460,630,630,CRED,'630원','쿠폰 14%',E.out(P(a,.3,.6)));
      if(q>=0)stampBox('35배',1450,330,KT('o2',0),{s:110,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(T>FR('o2',.6))group(1450,600,1,0,P(T,FR('o2',.6),.3),()=>{panel(-300,-110,600,220,{bg:'rgba(6,13,32,1)',bd:CBL});text('돈이 들어오는 날',0,-46,{f:'D',s:38,c:'#fff'});text('약 두 달 뒤',0,34,{f:'D',s:64,c:CBL});});
      srcLine('예시 계산 (python3): 630 나누기 18 = 35 · 정산 약 67일 (YTN 2024.12.26 — 상생안 전)');
    }else if(T<CT('o4')){
      const hb=L('o3');
      text('쿠폰 손님은 반갑지 않은 손님일까?',960,170,{f:'D',s:62,c:C.gold,alpha:P(hb,0,.3),max:1800});
      const ppl=[['원래 오던 단골',CBL,560],['처음 온 손님',CPUR,1360]];
      ppl.forEach(([l,col,x],i)=>{const k=E.back(P(hb,.3+i*.3,.4));if(k<=0)return;group(x,450,k,0,1,()=>{panel(-300,-170,600,340,{bd:col,bg:'rgba(255,255,255,.04)'});person47(-120,10,1.6,col);gift47(120,0,.3,{});text(l,0,130,{f:'D',s:40,c:col});});});
      text('?',960,450,{f:'D',s:140,c:C.gold,alpha:P(hb,.8,.3)});
      pill('힌트 · 원래 오던 단골인가, 처음 온 손님인가',960,710,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o3',.4),.3)});
      pill('답은 7장에서',960,800,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o3',.75),.3)});
    }else{
      const k9=L('o4'),k10=L('o5'),q=K('o4',0);
      text('사장님이 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o4',.55)){pill('수수료는 누가?',420,320,{s:36,bg:'rgba(255,255,255,.92)',alpha:P(k9,0,.3)});pill('작년에 바뀐 규칙',960,320,{s:36,bg:'rgba(255,255,255,.92)',alpha:P(k9,.6,.3)});pill('늦게 들어오는 돈',1500,320,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(k9,1.2,.3)});}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o4',0):FR('o4',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['수수료 · 카카오 발표 · 공정위 발표 보도','국정감사 보도','가게 숫자 = 예시'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,360+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('모바일 상품권 커피 계산서',960,200,{f:'D',s:96,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('선물로 온 한 잔 · 가게엔 얼마가 남을까?',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    cafe47(600,640,.85,{alpha:P(a,.2,.3)});gift47(1000,620,.45,{alpha:P(a,.25,.3)});drawMascot(1400,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 카페 ── */
  setup:{draw(){
    const s2=L('s2'),s3=L('s3'),s4=L('s4'),s4b=L('s4b'),s5=L('s5');
    text('예시 카페 · 동네 커피 가맹점',960,160,{f:'D',s:50,c:C.gold,max:1800});
    cafe47(300,470,.8,{tag:'예시 가게'});
    if(s4<0){
      const q0=K('s2',0),q1=K('s2',1);
      if(s2>=0){rowBox(1180,320,1080,'아메리카노 한 잔',q0>=0?'4,500원':'?',q0>=0?CY:C.gold,{vs:52});rowBox(1180,440,1080,'재료비 · 원두 · 컵 · 얼음',q1>=0?'1,300원':'?',q1>=0?'#fff':C.gold,{vs:48,alpha:P(s2,.6,.3)});}
      if(s3>=0){const q=K('s3',0);rowBox(1180,580,1080,'하루 180잔 · 한 달','5,400잔',CBL,{vs:44,alpha:P(s3,0,.3)});rowBox(1180,700,1080,'1년 매출 · 3억 원 아래','2억 9,160만 원',CBL,{vs:40,alpha:P(T,FR('s3',.35),.3)});
        if(q>=0)pill('카드 우대 수수료 0.4%',1180,800,{s:34,bg:'rgba(53,224,138,.95)',alpha:P(q,0,.3)});}
      srcLine(s3>=0?'금융위원회 2024.12.17 — 연 매출 3억 원 이하 영세 가맹점 신용카드 우대 0.40% · 값 · 재료비 · 잔 수는 예시 (python3: 180 × 30 = 5,400 · × 4,500 × 12 = 2억 9,160만)':'예시 가정 · 실제 가게가 아닙니다 · 세금은 뺐습니다');
      return;}
    if(s4b<0){
      const q=K('s4',0);text('열 잔 가운데',1180,250,{f:'D',s:44,c:'#fff'});
      for(let i=0;i<10;i++){const x=780+(i%5)*200,y=400+Math.floor(i/5)*240,k=E.back(P(s4,i*.08,.3));if(k<=0)continue;cup47(x,y,.55*k,{label:'',sleeve:q>=0&&i===9?'#e0242c':'#8a5a2b'});if(q>=0&&i===9)emoji('🎁',x+50,y-80,56);}
      if(q>=0)pill('한 잔은 모바일 상품권 · 하루 18잔',1180,810,{s:34,bg:'rgba(255,77,77,.95)',alpha:P(q,.2,.3)});
      srcLine('예시 가정 · 쿠폰 비율 10% (180 × 10% = 18잔 · 한 달 540잔)');return;}
    const b=s5>=0?1:P(s4b,0,.3);
    group(0,0,1,0,b,()=>{person47(820,470,1.7,CBL);text('사는 사람',820,600,{f:'D',s:36,c:CBL});text('몇 주 전 결제',820,650,{s:28,w:800,c:C.dim});
      arrow47(900,440,1060,440,CY,E.out(P(s4b,.4,.4)));gift47(1180,460,.42,{});arrow47(1300,440,1460,440,CY,E.out(P(s4b,.9,.4)));
      person47(1560,470,1.7,CPUR);text('마시는 사람',1560,600,{f:'D',s:36,c:CPUR});text('오늘 쿠폰 한 장',1560,650,{s:28,w:800,c:C.dim});});
    if(s5>=0)srcLine('카드 우대 수수료 = 금융위원회 발표 · 값 · 재료비 · 잔 수 · 쿠폰 비율 = 예시');
  }},
  /* ── 영수증 두 장 ── */
  split:{draw(){
    const a=L('p1'),q0=K('p2',0),q1=K('p2',1),p3=L('p3');
    text('같은 한 잔 · 영수증 두 장',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    receipt47(540,500,.92,'카드 결제',[['아메리카노','4,500'],['카드 수수료 0.4%',q0>=0?'−18':'?',q0>=0?CRED:'#b8860b'],['재료비','−1,300']],[q1>=0?'3,182':'?',q1>=0?'#14a37f':'#b8860b'],{alpha:P(a,.2,.3)});
    receipt47(1380,500,.92,'선물하기 쿠폰',[['아메리카노','4,500'],['쿠폰 수수료 14%','?','#b8860b'],['재료비','−1,300']],['?','#b8860b'],{alpha:p3>=0?P(p3,0,.3):P(a,.6,.3)*.35,rot:.02});
    if(p3>=0)pill('상생안 전 소규모 브랜드 · 최대 14% · 점주가 다 내면?',960,830,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(p3,.4,.3)});
    else srcLine('예시 계산 (python3): 4,500 × 0.4% = 18 · 4,500 − 18 − 1,300 = 3,182');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    const fms=s=>s.replace(/\d+/g,m=>Number(m).toLocaleString('ko-KR'));
    if(done){small='4,500 × 14 ÷ 100 =';bigS='630';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fms(parts[parts.length-1]||'0');if(parts.length>1)small=fms(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:80,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('쿠폰 수수료 14% · 점주가 다 내면',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const q2a=K('c2',0),q2b=K('c2',1),q3=K('c3',0);
    if(L('c2')>=0&&L('c3')<0){
      rowBox(1320,330,1000,'쿠폰 수수료 · 한 잔',q2a>=0?'630원':'?',q2a>=0?CRED:C.gold,{vs:56});
      rowBox(1320,460,1000,'카드 수수료 · 한 잔','18원',CGRN,{vs:50,alpha:P(T,FR('c2',.4),.3)});
      if(q2b>=0)stampBox('35배',1320,640,KT('c2',1),{s:90,c:CRED,bg:'rgba(40,10,10,.95)'});
    }
    if(L('c3')>=0&&L('c4')<0){
      const X0=920,WB=860,px=v=>WB*v/4500;
      [[330,'카드',3182,18,CGRN,'3,182'],[480,'쿠폰 14%',q3>=0?2570:3182,q3>=0?630:0,CRED,q3>=0?'2,570':'?']].forEach(([y,l,keep,cut,col,kl],i)=>{
        text(l,X0+10,y-80,{a:'left',f:'D',s:32,c:'#fff'});ctx.fillStyle=col;rr(X0,y-45,px(keep),90,10);ctx.fill();text(kl,X0+px(keep)/2,y+2,{f:'D',s:44,c:'#0b1a12',max:px(keep)-10});
        ctx.fillStyle='rgba(255,255,255,.25)';rr(X0+px(keep)+4,y-45,px(1300)-4,90,10);ctx.fill();text('재료 1,300',X0+px(keep)+px(650),y+2,{f:'D',s:28,c:'#fff',max:px(1300)-10});
        if(cut>0){ctx.fillStyle=i?'#9e1b1b':CORG;rr(X0+px(keep)+px(1300)+4,y-45,Math.max(8,px(cut)-4),90,8);ctx.fill();}});
      if(L('c3b')>=0)stampBox('결제 수단 하나에 −612원',1320,660,CT('c3b')+.4,{s:52,c:CRED,bg:'rgba(40,10,10,.95)'});
      else if(T>FR('c3',.55))pill('한 잔 몫의 5분의 1이 사라졌다',1320,660,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('c3',.55),.3)});
    }
    if(L('c4')>=0){const c4=L('c4');cup47(1100,480,1,{alpha:P(c4,0,.3)});
      group(1500,480,1,0,P(c4,.4,.3),()=>{panel(-230,-150,460,300,{bg:'rgba(6,13,32,1)',bd:CY});text('손님 · 같은 커피',0,-70,{f:'D',s:36});text('가게 · 다른 몫',0,10,{f:'D',s:44,c:CY});text('결제 수단 하나로',0,80,{f:'D',s:30,c:C.dim});});}
    if(L('c2')>=0)text('예시 계산 (python3): 4,500 × 14% = 630 · 630 나누기 18 = 35 · 3,182 − 612 = 2,570 · 630 나누기 3,182 = 약 5분의 1',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 실제 숫자 ── */
  real:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6');
    if(r4<0){
      text('14%는 과장일까? · 실제 기록',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(r2<0){drawMascot(960,500,.9,'think',{alpha:P(a,0,.3)});srcLine('국정감사 · 공정위 발표 (보도 인용)');return;}
      const q=K('r2',0);
      card47(r3>=0?620:960,450,r3>=0?980:1300,420,'2023 국정감사 · 한 커피 브랜드',q>=0?'7.5% 전부 가맹점':'?',q>=0?CRED:C.gold,{bs:r3>=0?74:96,by:10,sub:'선물하기 수수료 · 정산 최장 45일',ss:32,subc:'#fff',ts:34});
      if(r3>=0){const Y0=700,q3=K('r3',0);text('다른 모바일 상품권',1500,260,{f:'D',s:36,c:'#fff'});
        vbar47(1380,Y0,180,360,q3>=0?0.0001:0,8,CGRN,'',' 본사',1);text(q3>=0?'0%':'?',1380,Y0-40,{f:'D',s:60,c:q3>=0?CGRN:C.gold});
        vbar47(1640,Y0,180,360,8,8,CRED,'8%','점주',E.out(P(r3,.2,.5)));}
      srcLine('딜사이트 2023.10.16 — 국회 정무위원회 국정감사 질의 (민병덕 의원) · 영상에선 브랜드 이름을 쓰지 않습니다');
      return;}
    if(r5<0){
      text('2025년 10월 · 공정위 제재',960,160,{f:'D',s:54,c:C.gold,max:1800});
      const q=K('r4',0);
      group(560,470,1,0,P(r4,0,.3),()=>{emoji('⚖️',0,-40,200);text('한 저가 커피 본사',0,130,{f:'D',s:44});});
      rowBox(1320,320,980,'상품권 도입 · 2016년 8월부터','협의 없이',CY,{vs:40,alpha:P(r4,.3,.3)});
      rowBox(1320,450,980,'수수료 부담',q>=0?'전액 점주':'?',q>=0?CRED:C.gold,{vs:48,alpha:P(r4,.5,.3)});
      if(T>FR('r4',.65))rowBox(1320,580,980,'과징금 · 다른 위반 포함','22억 9,200만',CREST,{vs:42,alpha:P(T,FR('r4',.65),.3)});
      if(L('r4b')>=0)pill('새로운 유형의 불공정거래 · 공정위 설명',1320,730,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(L('r4b'),0,.3)});
      srcLine('KDI 경제정보센터 — 공정위 2025.10.1 발표 정리 (시정명령 · 과징금 22.92억 원 · 제빙기 구매 강제 · 판촉 동의 위반 포함)');
      return;}
    text('시장은 커졌다',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const Y0=760,q=K('r5',0);
    vbar47(700,Y0,300,480,q>=0?10:0.0001,10,CY,q>=0?'10조 원':'',' 모바일 상품권 · 한 해',E.out(P(T,q>=0?KT('r5',0):1e9,.5)));if(q<0)text('?',700,Y0-200,{f:'D',s:120,c:C.gold});
    if(T>FR('r5',.6))vbar47(1220,Y0,300,480,3.8,10,CORG,'3조 8,000억',' 선물하기 · 2023 추정',E.out(P(T,FR('r5',.6),.5)));
    if(r6>=0)pill('가장 비싼 결제로 들어오는 매출도 함께 늘었다',960,240,{s:34,bg:'rgba(255,77,77,.95)',alpha:P(r6,0,.3)});
    srcLine('YTN 2024.12.26 — 연간 모바일 상품권 시장 10조 원 · 카카오 선물하기 모바일 상품권 거래 3조 8,000억 원(2023년 기준 추정)');
  }},
  /* ── 바뀐 규칙 ── */
  rule:{draw(){
    const a=L('u1'),u2=L('u2'),u3=L('u3'),u4=L('u4'),u4b=L('u4b'),u5=L('u5'),u6=L('u6');
    text('2024년 12월 · 모바일 상품권 상생안',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(u2<0){gift47(960,520,.7,{alpha:P(a,.2,.3)});srcLine('공정위 모바일 상품권 민관협의체 성과발표회 2024.12.26');return;}
    if(u3<0){const X0=420,WB=1200,px=v=>X0+WB*v/15,q=K('u2',0);
      [0,5,8,14].forEach(v=>{text(v+'%',px(v),770,{f:'D',s:30,c:C.dim});});
      text('전',X0-60,400,{a:'right',f:'D',s:40});ctx.fillStyle=CRED;rr(px(5),360,px(14)-px(5),80,20);ctx.fill();text('5 ~ 14%',px(9.5),402,{f:'D',s:42,c:'#fff'});
      text('후',X0-60,580,{a:'right',f:'D',s:40,alpha:P(u2,.3,.3)});const k=E.out(P(T,q>=0?KT('u2',0):1e9,.5));
      if(k>0){ctx.fillStyle=CGRN;rr(px(5),540,(px(8)-px(5))*k,80,20);ctx.fill();text('5 ~ 8%',px(6.5),582,{f:'D',s:38,c:'#0b2416',alpha:k});}
      if(q>=0){ctx.save();ctx.setLineDash([14,10]);ctx.strokeStyle=CY;ctx.lineWidth=5;line(px(8),300,px(8),720);ctx.restore();text('상한 8%',px(8)+20,310,{a:'left',f:'D',s:40,c:CY,alpha:P(q,0,.3)});}
      srcLine('카카오 보도자료 2024.12.26 (상한 8%) · 경향신문 2024.12.26 (기존 5 ~ 14% → 5 ~ 8%)');return;}
    if(u5<0){
      if(u4<0){const q=K('u3',0);
        group(960,460,1,0,P(u3,0,.3),()=>{panel(-700,-200,1400,400,{bg:'rgba(6,13,32,1)',bd:CY});text('본사와 점주가 반씩 나누면',0,-130,{f:'D',s:42});
          ctx.fillStyle=CBL;rr(-600,-60,590,130,16);ctx.fill();text('본사 몫',-305,6,{f:'D',s:44,c:'#0b1a33'});ctx.fillStyle=CY;rr(10,-60,590,130,16);ctx.fill();text('점주 몫 · 우대',305,6,{f:'D',s:44,c:'#2b1d00'});
          text(q>=0?'점주 우대 3% · 3.5% (보도마다 다름)':'?',0,140,{f:'D',s:44,c:q>=0?CY:C.gold,max:1300});});
        srcLine('경향신문 2024.12.26 (반반이면 점주 3%) · YTN 2024.12.26 (점주 3.5% 이하) · 카카오 원문은 \'우대수수료 0.5 ~ 1.0% 추가 인하\'');return;}
      const items=[['우선 3년 적용',u4,0],['발행 때 점주 70% 이상 동의',u4,.4],['정산 한 달 4번 → 10번',u4b,0],['기한 지난 쿠폰 환불 90 → 95%',u4b,.45]];
      items.forEach(([l,t0,d],i)=>{if(t0<0)return;const k=P(T,t0<0?1e9:(d?FR(i<2?'u4':'u4b',d):(i<2?CT('u4'):CT('u4b'))),.3);if(k<=0)return;rowBox(960,300+i*125,1300,l,'',CGRN,{alpha:k,vs:40,ls:40});ctx.save();ctx.globalAlpha*=k;checkMark(1540,300+i*125,40,CGRN);ctx.restore();});
      srcLine('카카오 보도자료 2024.12.26 (3년 · 정산 월 4 → 10회) · YTN 2024.12.26 (2024.4 심사지침 · 점주 70% 동의 · 환불 95% 추진)');return;}
    text('한 잔으로 다시 재면',960,250,{f:'D',s:44,c:'#fff'});
    const Y0=760,q0=K('u5',0),q1=K('u5',1),xs=[420,800,1180,1560];
    vbar47(xs[0],Y0,220,420,630,630,CRED,'630원','14% · 점주 다',1);
    vbar47(xs[1],Y0,220,420,360,630,CORG,q0>=0?'360원':'','8% · 점주 다',E.out(P(T,q0>=0?KT('u5',0):1e9,.5)));if(q0<0)text('?',xs[1],Y0-100,{f:'D',s:80,c:C.gold});
    vbar47(xs[2],Y0,220,420,157.5,630,CY,q1>=0?'157원':'','반반 · 3.5%',E.out(P(T,q1>=0?KT('u5',1):1e9,.5)));if(q1<0)text('?',xs[2],Y0-100,{f:'D',s:80,c:C.gold});
    vbar47(xs[3],Y0,220,420,18,630,CGRN,'18원','카드 0.4%',1);
    if(u6>=0)stampBox('상한만으론 여전히 카드의 20배',1000,330,CT('u6')+.6,{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});
    else srcLine('예시 계산 (python3): 4,500 × 8% = 360 · × 3.5% = 157.5 · × 0.4% = 18 · 360 나누기 18 = 20');
  }},
  /* ── 한 달 ── */
  month:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m4b=L('m4b'),m4c=L('m4c'),m5=L('m5');
    text('한 달 · 쿠폰으로 들어온 540잔의 수수료',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(m4b>=0&&m5<0){
      const rows=[['14% · 점주가 다','408만 2,400원',CRED],['상한 8% · 점주가 다','233만 2,800원',CORG],['카드였다면','11만 6,640원',CGRN]];
      text('1년이면',960,260,{f:'D',s:44,c:'#fff',alpha:P(m4b,0,.3)});
      rows.forEach(([l,v,col],i)=>rowBox(960,370+i*130,1300,l,v,col,{vs:50,alpha:P(m4b,.3+i*.6,.3)}));
      if(m4c>=0)pill('쿠폰이 열 잔 중 두 잔이면 · 모두 두 배',960,790,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(m4c,0,.3)});
      else srcLine('예시 계산 (python3): 340,200 × 12 = 4,082,400 · 194,400 × 12 = 2,332,800 · 9,720 × 12 = 116,640');
      return;}
    for(let i=0;i<54;i++){const k=P(a,i*.015,.2);if(k<=0)continue;emoji('☕',150+(i%9)*46,300+Math.floor(i/9)*46,34);}
    text('10잔 = ☕ 하나',350,600,{f:'D',s:28,c:C.dim,alpha:P(a,.8,.3)});
    const X0=820,WB=680,px=v=>WB*v/340200;
    const rows=[[m2,'14% · 점주가 다',340200,CRED,K('m2',0),'34만 200원'],[m3,'상한 8% · 점주가 다',194400,CORG,K('m3',0),'19만 4,400원'],[m3,'반반 3.5%',85050,CY,K('m3',1),'8만 5,050원'],[m4,'카드였다면',9720,CGRN,K('m4',0),'9,720원']];
    rows.forEach(([t0,l,v,col,q,lab],i)=>{if(t0<0)return;const y=320+i*130;text(l,X0,y-52,{a:'left',f:'D',s:30,c:'#fff',alpha:P(t0,0,.3)});
      const k=q>=0?E.out(P(q,0,.5)):0;ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,y-30,WB,60,20);ctx.fill();if(k>0){ctx.fillStyle=col;rr(X0,y-30,Math.max(8,px(v)*k),60,20);ctx.fill();}
      text(q>=0?lab:'?',X0+Math.max(px(v)*k,8)+20,y+2,{a:'left',f:'D',s:40,c:q>=0?col:C.gold,max:1880-(X0+px(v)+20)});});
    if(m5>=0)stampBox('같은 잔 · 같은 값 · 한 달 33만 원 차이',960,800,CT('m5')+1,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});
    else srcLine('예시 계산 (python3): 540 × 4,500 × 14% = 340,200 · × 8% = 194,400 · × 3.5% = 85,050 · × 0.4% = 9,720 · 340,200 − 9,720 = 330,480');
  }},
  /* ── 늦게 오는 돈 (어두운 장) ── */
  float:{draw(){
    const a=L('f1'),f2=L('f2'),f3=L('f3'),f4=L('f4'),f5=L('f5'),f6=L('f6'),f7=L('f7');
    if(f6<0){
      text('쿠폰을 쓴 날 → 돈이 들어온 날',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      const X0=260,WB=1400,dx=d=>X0+WB*d/70,q2=K('f2',0);
      ctx.fillStyle='rgba(255,255,255,.12)';rr(X0,290,WB,24,12);ctx.fill();
      for(let d=0;d<=70;d+=10)text(d+'일',dx(d),350,{f:'D',s:26,c:C.dim});
      emoji('🎁',dx(0),240,56);
      const bars=[['상생안 전',67,CRED,q2>=0?KT('f2',0):1e9],['상생안 후',37,CY,FR('f2',.7)],['카드 · 예시',3,CGRN,f4>=0?FR('f4',.5):1e9]];
      bars.forEach(([l,d,col,t0],i)=>{const k=E.out(P(T,t0,.6));if(k<=0)return;const y=440+i*110;ctx.fillStyle=col;rr(X0,y-34,(dx(d)-X0)*k,68,16);ctx.fill();text(l,X0-20,y+2,{a:'right',f:'D',s:30,c:'#fff',max:230});
        if(k>.8)text(d+'일',dx(d)+20,y+2,{a:'left',f:'D',s:40,c:col});});
      if(f3>=0){const q=K('f3',0),q4=K('f4',0);
        group(960,790,1,0,P(f3,0,.3),()=>{panel(-760,-60,1520,120,{bg:'rgba(6,13,32,1)',bd:CRED});text('하루 8만 1,000원 쿠폰 매출이 가게 밖에',-200,4,{f:'D',s:36,max:900});
          text(f4>=0&&q4>=0?'299만 7,000원 (37일)':q>=0?'542만 7,000원':'?',460,4,{f:'D',s:46,c:f4>=0&&q4>=0?CY:q>=0?CRED:C.gold,max:560});});}
      if(f5>=0)pill('월세 · 원두값은 이번 달에 나간다',1400,220,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(f5,0,.3)});
      srcLine(f3>=0?'예시 계산 (python3): 18 × 4,500 = 81,000 · × 67 = 5,427,000 · × 37 = 2,997,000 · × 3 = 243,000 (카드 정산 3일은 예시)':'YTN 2024.12.26 — 사용 뒤 약 67일 → 37일 · 경향 2024.12.26 — 유통사 → 발행사 약 7일 → 3일 · 발행사 → 본부 약 60일 → 30일');
      return;}
    text('장부의 4,500원 · 통장의 돈',960,160,{f:'D',s:52,c:C.gold,max:1800});
    receipt47(560,470,.85,'현금영수증',[['아메리카노','4,500'],['찍히는 금액','4,500',CY]],['4,500'],{tl:'표시금액',alpha:P(f6,0,.3)});
    receipt47(1360,470,.85,'정산서 (예시 8%)',[['쿠폰 금액','4,500'],['수수료','−360',CRED]],['4,140','#14a37f'],{tl:'받은 돈',alpha:P(f6,.4,.3),rot:.02});
    const q=K('f6',0);if(q>=0&&f7<0)pill('국세청 답변 · 부가세는 실제로 받은 금액이 기준',960,800,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(q,0,.3)});
    if(f7>=0)stampBox('정산서와 영수증을 맞춰 보기',960,790,CT('f7')+.8,{s:48,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('아시아경제 2025.10.16 — 현금영수증은 표시금액 기준으로 발행 · 국세청 "부가가치세 과세표준은 실제로 받은 금액" · 4,140원은 예시');
  }},
  /* ── 새 손님 vs 단골 ── */
  who:{draw(){
    const a=L('w1'),w2=L('w2'),w3=L('w3'),w4=L('w4'),w5=L('w5'),w5b=L('w5b'),w6=L('w6'),w7=L('w7');
    text('쿠폰 손님 · 단골이냐 새 손님이냐',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(w4<0){
      if(w2<0){drawMascot(960,500,.9,'think',{alpha:P(a,0,.3)});srcLine('상한 8%를 점주가 다 낸다고 둔 예시');return;}
      const q2=K('w2',0),q3=K('w3',0);
      group(560,470,1,0,P(w2,0,.3),()=>{panel(-340,-240,680,480,{bd:CBL,bg:'rgba(111,168,255,.06)'});person47(-160,-40,1.6,CBL);text('원래 오던 단골',60,-130,{f:'D',s:38,c:CBL});
        text('카드 → 쿠폰',60,-60,{f:'D',s:32,c:'#fff'});text('3,182 → 2,840',60,0,{f:'D',s:32,c:C.dim});text(q2>=0?'−342원':'?',0,150,{f:'D',s:90,c:q2>=0?CRED:C.gold});});
      if(L('w2b')>=0&&w3<0)pill('342원짜리 할인을 해 준 셈',560,780,{s:34,bg:'rgba(255,77,77,.95)',alpha:P(L('w2b'),0,.3)});
      if(w3>=0)group(1360,470,1,0,P(w3,0,.3),()=>{panel(-340,-240,680,480,{bd:CPUR,bg:'rgba(192,139,255,.06)'});person47(-160,-40,1.6,CPUR);text('쿠폰 받고 처음 온 손님',60,-130,{f:'D',s:34,c:CPUR,max:400});
        text('없었으면 0원',60,-60,{f:'D',s:32,c:'#fff'});text('4,500 − 360 − 1,300',60,0,{f:'D',s:30,c:C.dim});text(q3>=0?'+2,840원':'?',0,150,{f:'D',s:90,c:q3>=0?CGRN:C.gold});});
      srcLine('예시 계산 (python3): 360 − 18 = 342 · 4,500 − 360 − 1,300 = 2,840');return;}
    if(w5<0){const q=K('w4',0);
      person47(330,480,2.6,CPUR);text('새 손님 한 명',330,660,{f:'D',s:40,c:CPUR});text('+2,840',330,730,{f:'D',s:44,c:CGRN});
      text('=',620,480,{f:'D',s:120,c:'#fff'});
      for(let i=0;i<8;i++){const k=E.back(P(T,(q>=0?KT('w4',0):1e9)+i*.08,.3));if(k<=0)continue;person47(800+(i%4)*240,380+Math.floor(i/4)*230,1.3*k,CBL);}
      if(q>=0)text('단골 여덟 명의 수수료 (342 × 8.3)',1160,780,{f:'D',s:40,c:CBL,alpha:P(q,.5,.3)});else text('2,840 나누기 342 = ?',1160,480,{f:'D',s:56,c:C.gold});
      srcLine('예시 계산 (python3): 2,840 나누기 342 = 8.3');return;}
    if(w6<0){const q=K('w5',0);
      for(let i=0;i<100;i++){const cx=210+(i%20)*48,cy=300+Math.floor(i/20)*70,k=P(w5,i*.006,.2);if(k<=0)continue;ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=q>=0&&i<11?CPUR:'rgba(111,168,255,.55)';ctx.beginPath();ctx.arc(cx,cy,15,0,7);ctx.fill();rr(cx-16,cy+18,32,26,10);ctx.fill();ctx.restore();}
      text('쿠폰 손님 100명',690,690,{f:'D',s:34,c:'#fff'});
      rowBox(1480,330,700,'본전선 · 새 손님 비율',q>=0?'10.7%':'?',q>=0?CY:C.gold,{vs:56});
      if(q>=0)text('열 명 중 한 명 남짓',1480,450,{f:'D',s:42,c:CPUR,alpha:P(q,.4,.3)});
      if(w5b>=0){rowBox(1480,600,700,'한 달 540잔 중 새 손님','58잔',CPUR,{vs:52,alpha:P(w5b,0,.3)});text('새 손님 몫 16만 4,720 · 단골 쪽 16만 4,844',1480,710,{f:'D',s:34,c:C.dim,alpha:P(T,FR('w5b',.6),.3)});}
      srcLine('예시 계산 (python3): 342 나누기 (2,840 + 342) = 10.7% · 540 × 10.7% = 58 · 58 × 2,840 = 164,720 · 482 × 342 = 164,844');return;}
    const Y0=740,xs=[520,960,1400],vals=[[19.2,'14% · 점주가 다',CRED],[10.7,'상한 8% · 점주가 다',CORG],[4.4,'반반 3.5%',CGRN]];
    text('새 손님이 몇 %면 본전일까',960,250,{f:'D',s:42,c:'#fff'});
    vals.forEach(([v,l,col],i)=>vbar47(xs[i],Y0,240,380,v,20,col,v+'%',l,E.out(P(T,i===0?CT('w6'):i===1?CT('w6')+.4:FR('w6',.5),.5))));
    if(w7>=0)stampBox('쿠폰 = 결제 수단이 아니라 광고비',1300,330,CT('w7')+.8,{s:40,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): (630 − 18) 나누기 3,182 = 19.2% · (360 − 18) 나누기 3,182 = 10.7% · (157.5 − 18) 나누기 3,182 = 4.4%');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('사장님이 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','상품권 수수료율','계약서 · 정산서의 요율','오늘: 14% · 8% · 3.5%'],['k3','점주 분담','본사가 반을 내는지','반반이면 우대 3% · 3.5%'],['k4','정산 일수','쓴 날부터 통장까지','오늘: 67일 → 37일'],
      ['k5','쿠폰 매출 비중','열 잔 중 몇 잔','오늘: 10% (예시)'],['k6','새 손님 비율','쿠폰 손님 중 처음 온 손님','오늘 본전: 10.7%']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('라테 5,000원 · 재료비 1,500원 · 쿠폰 수수료 10% 점주 부담 (예시)',0,-250,{f:'D',s:40,max:1540});text('새 손님 한 명이 단골 몇 명 몫을 메울까?',0,-160,{f:'D',s:44,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('단골 −480원 (500 − 카드 20) · 새 손님 +3,000원',0,-50,{f:'D',s:40,alpha:P(b,0,.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('약 6명',0,110,{f:'D',s:120,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(k,0,.3)});text('3,000 나누기 480 = 6.25',0,240,{f:'D',s:38,c:'#fff',alpha:P(k,.3,.3),max:1540});}else text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('모바일 상품권 커피 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      cup47(300,520,1,{alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['카드로 온 한 잔','3,182원 남음',CGRN,b,.8],['쿠폰 14% · 점주가 다','2,570원 · 두 달 늦게',CRED,b,3.4],['상한 8% · 반반 분담','차이가 줄었다',CY,b2,.2],['새 손님 본전선','열 명 중 한 명 남짓',CPUR,b2,2.4]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:32,vs:38});});
    }else{
      cafe47(420,500,.7);drawMascot(1450,450,.6,'happy');
      stampBox('쿠폰 = 새 손님을 데려올 때만 남는 광고비',960,740,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('쿠폰 손님께 · 처음 오셨나요?',1100,180,{s:34,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('수수료 · 정산 = 카카오 · 공정위 발표 보도 · 국정감사 보도 · 가게 = 예시 · 📌 설명란',1100,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 가게 쿠폰 손님, 열 명 중 몇 명?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
