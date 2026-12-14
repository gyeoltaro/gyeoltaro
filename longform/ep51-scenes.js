/* ════════════════════════════════════════════════════════════════════
   장면 (LF.51 저가 커피 폐점률 계산서 — 폐점률 0.5% · 같은 해 명의변경 333곳 · 문 닫은 가게 1곳마다 주인 바뀐 가게 23.8곳 · 넘기는 사장님의 본전 권리금 4,762만)
   원문: 비즈한국 2024.11.25(세 본사 2023 정보공개서 — 해지·폐점률·명의변경 추이·평균 영업 기간 · 업계 말 둘)
         딜사이트 2024.12.19(첫째 본사 2,156 + 539 = 2,695 중 14곳 · 외식 12.6% · 카페 7.8% · 종료·해지 추이 · 8,962만 · 양수도 서비스 각 300만)
   예시: 사장님 한 분(18달 × 250만 · 권리금 3,000 / 5,000만)
   중심 그림: 상표 없는 작은 커피 가게(줄무늬 차양 · 'COFFEE') · 가게 안 사장님(바뀌면 색이 바뀜) · 백 칸 판 · 해마다 막대.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['3','3','3','÷','1','4','='];   // 333 ÷ 14 = 23.785…
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPUR='#c08bff', CBRN='#c58b5a';
const OWN=['#3d5a80','#8e5bd6','#2f9e6e','#d0573a','#2b7bb9','#b8860b'];

/* 상표 없는 작은 커피 가게 (정면) · o.owner = 사장님 셔츠 색 · o.closed = 셔터 */
function shop51(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,150,170,14,0,0,7);ctx.fill();
  ctx.fillStyle='#e9e1d3';rr(-150,-150,300,300,8);ctx.fill();
  ctx.fillStyle='#2b2f3a';rr(-150,-200,300,56,8);ctx.fill();
  text(o.sign||'COFFEE',0,-171,{f:'D',s:34,c:o.signC||CY,max:270});
  for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#fff':(o.awn||'#c0392b');ctx.beginPath();ctx.moveTo(-150+i*50,-144);ctx.lineTo(-100+i*50,-144);ctx.lineTo(-100+i*50,-108);ctx.quadraticCurveTo(-125+i*50,-92,-150+i*50,-108);ctx.closePath();ctx.fill();}
  if(o.closed){ctx.fillStyle='#6b7280';rr(-130,-96,260,236,4);ctx.fill();ctx.strokeStyle='#4b5563';ctx.lineWidth=3;for(let i=0;i<10;i++)line(-130,-80+i*22,130,-80+i*22);if(o.rent){ctx.fillStyle='#fff';rr(-70,-40,140,70,6);ctx.fill();text('임대',0,-4,{f:'D',s:34,c:CRED});}return;}
  ctx.fillStyle='#bfe3f2';rr(-130,-96,170,140,6);ctx.fill();
  ctx.fillStyle='#5a3b28';rr(60,-60,70,200,4);ctx.fill();ctx.fillStyle=CY;ctx.beginPath();ctx.arc(72,40,5,0,7);ctx.fill();
  if(o.owner){ctx.save();ctx.beginPath();rr(-130,-96,170,140,6);ctx.clip();
    ctx.fillStyle=o.owner;rr(-90,-10,90,70,26);ctx.fill();ctx.fillStyle='#f2c9a0';ctx.beginPath();ctx.arc(-45,-34,26,0,7);ctx.fill();
    ctx.fillStyle='#2b2f3a';ctx.beginPath();ctx.arc(-54,-36,3.5,0,7);ctx.arc(-36,-36,3.5,0,7);ctx.fill();ctx.restore();}
  ctx.fillStyle='#d9cdb8';rr(-130,60,170,80,4);ctx.fill();text('☕',-45,100,{s:44});
  if(o.tag)text(o.tag,0,o.ty??200,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:380});
});}
/* 사람 (상반신) */
function person51(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle=col;rr(-50,6,100,96,30);ctx.fill();ctx.fillStyle='#f2c9a0';ctx.beginPath();ctx.arc(0,-28,36,0,7);ctx.fill();
  ctx.fillStyle='#2b2f3a';ctx.beginPath();ctx.arc(-12,-30,4.5,0,7);ctx.arc(12,-30,4.5,0,7);ctx.fill();
  ctx.strokeStyle='#2b2f3a';ctx.lineWidth=3.5;ctx.beginPath();if(o.sad)ctx.arc(0,-4,10,Math.PI*1.15,Math.PI*1.85);else ctx.arc(0,-18,10,.2*Math.PI,.8*Math.PI);ctx.stroke();
  if(o.tag)text(o.tag,0,o.ty??140,{f:'D',s:o.ts||28,c:o.tc||'#fff',max:320});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card51(x,y,w,h,t1,big,col,o={}){group(x,y,o.k??1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+52,{f:'D',s:o.ts||32,c:o.tc||'#fff',max:w-40});text(big,0,o.by??14,{f:'D',s:o.bs||84,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-36,{f:'D',s:o.ss||26,c:o.subc||C.dim,max:w-40});});}
/* 백 칸 판: 앞 red 칸(소수 가능) 빨강, 그 뒤 yel 칸(소수 가능) 노랑 */
function grid51(x,y,cell,red,yel,k=1){
  for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),q=P(k*30,i*.12,.5);if(q<=0)continue;const gx=x+c*cell,gy=y+r*cell,w=cell-8;
    ctx.save();ctx.globalAlpha*=q;ctx.fillStyle='rgba(255,255,255,.13)';rr(gx,gy,w,w,8);ctx.fill();
    const rf=Math.max(0,Math.min(1,red-i)),yf=Math.max(0,Math.min(1,red+yel-i))-rf;
    if(rf>0){ctx.save();ctx.beginPath();rr(gx,gy,w,w,8);ctx.clip();ctx.fillStyle=CRED;ctx.fillRect(gx,gy,w*rf,w);ctx.restore();}
    if(yf>0){ctx.save();ctx.beginPath();rr(gx,gy,w,w,8);ctx.clip();ctx.fillStyle=CY;ctx.fillRect(gx+w*rf,gy,w*yf,w);ctx.restore();}
    ctx.restore();}
}
function hb51(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function news51(x,y,s,t1,t2,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle='#f4f1ea';rr(-230,-150,460,300,10);ctx.fill();ctx.fillStyle='#2b2f3a';ctx.fillRect(-200,-120,400,38);text(t1,0,-100,{f:'D',s:26,c:'#fff',max:380});
  for(let i=0;i<5;i++){ctx.fillStyle='rgba(43,47,58,.35)';ctx.fillRect(-200,-50+i*32,i===4?240:400,12);}text(t2,0,122,{f:'D',s:24,c:'#2b2f3a',max:420});});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1'),q0=K('o1',0),q1=K('o1',1);
      text('한 저가 커피 본사 · 2023년 가맹점 폐점률',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      for(let i=0;i<5;i++)shop51(260+i*350,440,.8,{owner:OWN[i],alpha:P(a,i*.12,.3)});
      text(q0>=0?'0.5%':'?',700,740,{f:'D',s:130,c:q0>=0?CGRN:C.gold});
      text(q1>=0?'2,695곳 중 14곳':'?',1320,740,{f:'D',s:64,c:q1>=0?'#fff':C.gold,max:760});
      srcLine('딜사이트 2024.12.19 · 비즈한국 2024.11.25 — 공정위 정보공개서(2023년 기준) 인용 · 브랜드 이름 대신 "한 본사"');
    }else if(T<CT('o4')){
      const a=L('o2'),q0=K('o2',0),o3=L('o3');
      text('같은 해 · 같은 간판 아래',960,160,{f:'D',s:52,c:C.gold,max:1800});
      for(let i=0;i<5;i++){const sw=q0>=0&&P(q0,i*.15,.3)>.5;shop51(260+i*350,420,.8,{owner:sw?OWN[(i+3)%6]:OWN[i]});
        if(q0>=0&&P(q0,i*.15,.4)>0&&P(q0,i*.15,.4)<1){const k=P(q0,i*.15,.4);text('바뀜',260+i*350,250-k*20,{f:'D',s:40,c:CY,alpha:1-k});}}
      text(q0>=0?'가게를 넘긴 사장님 333명':'?',960,700,{f:'D',s:72,c:q0>=0?CY:C.gold,max:1700});
      if(o3>=0)stampBox('문 닫은 가게 1곳마다 · 주인 바뀐 가게 24곳',960,810,CT('o3')+.2,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(T>FR('o3',.55))pill('폐점률에는 0곳',1560,560,{s:36,bg:'rgba(255,77,77,.95)',alpha:P(T,FR('o3',.55),.3)});
      if(o3<0)srcLine('같은 보도 · 첫째 본사 2023년 명의변경 333곳 · 계약 종료·해지 14곳');
    }else if(T<CT('o5')){
      const hb=L('o4');
      text('왜 폐점률에 안 들어갈까?',960,170,{f:'D',s:62,c:C.gold,alpha:P(hb,0,.3),max:1800});
      shop51(960,520,1.4,{owner:OWN[1],sign:'?',signC:CY,alpha:P(hb,.2,.3)});
      pill('힌트 · 간판',960,790,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o4',.3),.3)});
      pill('답은 3장에서',1500,790,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o4',.65),.3)});
    }else{
      const k9=L('o5'),k10=L('o6'),q=K('o5',0);
      text('계약 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o5',.55)){['백 칸 쪼개기','폐점률이 세는 것','해마다 명의변경','넘기는 사장님'].forEach((s,i)=>pill(s,330+i*420,320,{s:34,bg:i===1?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.5,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o5',0):FR('o5',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['본사 숫자 = 정보공개서 인용 보도 (2024)','사장님 장부 = 예시 가정','세금 제외'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,380+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o7');
    text('저가 커피 폐점률 계산서',960,200,{f:'D',s:96,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('문 닫은 가게 14곳 · 주인 바뀐 가게 333곳',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    shop51(620,620,1,{owner:OWN[0],alpha:P(a,.2,.3)});shop51(1000,620,1,{owner:OWN[3],alpha:P(a,.25,.3)});drawMascot(1450,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 보도 속 세 본사 ── */
  setup:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6');
    if(s3<0){
      text('숫자의 출처',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      news51(620,470,1.15,'비즈한국 · 2024.11.25','매장 넘기는 가맹점주 늘고 있다',{alpha:P(a,.2,.3),rot:-.03});
      news51(1300,470,1.15,'딜사이트 · 2024.12.19','"0%대" 폐점률 비결은',{alpha:P(a,.5,.3),rot:.03});
      if(s2>=0)pill('공정위 등록 정보공개서 · 2023년 숫자',960,790,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(s2,.3,.3)});
      srcLine('bizhankook.com/articles/28637 · dealsite.co.kr/articles/133561 — 원문 확인 2026.12.15');
      return;}
    if(s5<0){
      text('저가 커피 세 본사 · 2023년',960,160,{f:'D',s:54,c:C.gold,max:1800});
      const q0=K('s3',0),q1=K('s3',1),q2=K('s4',0);
      const cols=[['첫째 본사',q0>=0?'2,695곳':'?','14곳 문 닫음','0.5%',CGRN,0],['둘째 본사','2,360곳','15곳 문 닫음',q1>=0?'0.6%':'?',CGRN,FR('s3',.55)],['셋째 본사','1,449곳','20곳 문 닫음',q2>=0?'1.4%':'?',CGRN,-1]];
      cols.forEach(([n,st,cl,r,col,t0],i)=>{const show=i===2?s4>=0:(i===1?T>=t0:true);if(!show)return;const x=360+i*600,kk=i===2?P(s4,0,.3):(i===1?P(T,t0,.3):P(s3,0,.3));
        group(x,500,1,0,kk,()=>{panel(-260,-240,520,480,{bg:'rgba(6,13,32,1)',bd:'rgba(255,255,255,.3)'});shop51(0,-110,.5,{owner:OWN[i]});text(n,0,10,{f:'D',s:40,c:'#fff'});text(st+' 중 '+cl,0,80,{f:'D',s:28,c:C.dim,max:480});text(r,0,170,{f:'D',s:84,c:r==='?'?C.gold:col});});});
      if(s4>=0&&T>FR('s4',.6))pill('세 곳 모두 1% 안팎',960,800,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('s4',.6),.3)});
      srcLine('비즈한국 2024.11.25 — 2023년 계약 해지 수 ÷ 가맹점 수 (첫째 2,681곳 기준 0.52%) · 딜사이트 2024.12.19 — 첫째 2,695곳 중 14곳');
      return;}
    text(s6>=0?'영상에서는 첫째 · 둘째 · 셋째 본사로 부릅니다':'폐점률 · 다른 업종과 나란히',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const q=K('s5',0),X0=520,px=95;
    const rows=[['외식업 평균',12.6,q>=0?'12.6%':'?',CRED],['카페',7.8,'7.8%',CORG],['셋째 본사',1.38,'1.4%',CGRN],['둘째 본사',0.64,'0.6%',CGRN],['첫째 본사',0.52,'0.5%',CGRN]];
    rows.forEach(([l,v,sv,col],i)=>{const y=260+i*112;text(l,X0-30,y+40,{a:'right',f:'D',s:34,max:320});if(i===0&&q<0){text('?',X0+60,y+44,{f:'D',s:60,c:C.gold});return;}hb51(X0,y,v*px,80,col,P(s5,i*.2,.6));text(sv,X0+v*px+24,y+44,{a:'left',f:'D',s:44,c:col});});
    if(T>FR('s5',.65)&&s6<0)stampBox('저가 커피만 열 배 넘게 낮아 보인다',1300,800,FR('s5',.65),{s:40,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('딜사이트 2024.12.19 — "국내 외식업종 폐점률 평균이 12.6%, 카페 폐점률이 7.8%" (기사 속 숫자 그대로)');
  }},
  /* ── 백 칸 쪼개기 ── */
  split:{draw(){
    const a=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5'),p6=L('p6');
    text('첫째 본사를 가게 백 곳으로 · 한 칸 = 한 곳',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const red=K('p2',0)>=0?.52*E.out(P(K('p2',0),0,.6)):0,yel=K('p3',0)>=0?12.36*E.out(P(K('p3',0),0,1.2)):0;
    grid51(180,230,62,red,yel,a);
    const RX=1340;
    if(p2>=0){const q=K('p2',0);rowBox(RX,290,900,'문 닫은 가게 (계약 종료·해지)',q>=0?'0.5칸':'?',q>=0?CRED:C.gold,{ls:30,vs:48});}
    if(p3>=0){const q=K('p3',0);rowBox(RX,410,900,'주인이 바뀐 가게 (명의변경)',q>=0?'12.4칸':'?',q>=0?CY:C.gold,{ls:30,vs:48});
      if(q>=0&&p4<0)pill('여덟 곳 중 한 곳꼴',RX,520,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(q,.8,.3)});}
    if(p4>=0&&p5<0){shop51(RX-180,640,.62,{owner:T>FR('p4',.55)?OWN[4]:OWN[1]});text('어제',RX-180,500,{f:'D',s:30,c:C.dim,alpha:T>FR('p4',.55)?0:1});text('오늘',RX-180,500,{f:'D',s:30,c:CY,alpha:P(T,FR('p4',.55),.3)});
      pill('간판은 그대로 · 사장님만 바뀐다',RX+170,640,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(p4,.4,.3)});}
    if(p5>=0){const q=K('p5',0);rowBox(RX,550,900,'문 닫거나 주인이 바뀐 가게',q>=0?'12.9곳':'?',q>=0?CORG:C.gold,{ls:30,vs:48});
      if(q>=0&&p6<0)stampBox('폐점률의 스물다섯 배',RX,700,KT('p5',0)+.5,{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});}
    if(p6>=0)text('1 : ?',RX,720,{f:'D',s:110,c:C.gold,alpha:P(p6,.2,.3)});
    srcLine('예시 계산 (python3): 14 ÷ 2,695 = 0.52% · 333 ÷ 2,695 = 12.36% · 347 ÷ 2,695 = 12.88% · 12.88 ÷ 0.52 = 24.8');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='333 ÷ 14 =';bigS='23.785714';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('÷',' ÷ ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?76:84,f:'D',c:done?'#b0302a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('주인 바뀐 가게 나누기 문 닫은 가게',1320,180,{f:'D',s:42,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4');
    if(c2>=0&&c4<0){const q=K('c2',0);
      rowBox(1320,300,1000,'첫째 본사 · 333 나누기 14',q>=0?'23.8곳':'?',q>=0?CY:C.gold,{vs:52});
      if(q>=0&&c3<0){shop51(900+0,560,.45,{closed:true,alpha:P(q,0,.3)});for(let i=0;i<24;i++){const k=P(q,.2+i*.05,.25);if(k<=0)continue;shop51(1060+(i%8)*100,470+Math.floor(i/8)*120,.24,{owner:OWN[i%6],alpha:k});}
        text('문 닫은 1곳',900,690,{f:'D',s:28,c:CRED,alpha:P(q,0,.3)});text('주인 바뀐 24곳',1410,790,{f:'D',s:30,c:CY,alpha:P(q,1.2,.3)});}
      if(c3>=0){const q3=K('c3',0);rowBox(1320,420,1000,'둘째 본사 · 338 나누기 15',q3>=0?'22.5곳':'?',q3>=0?CY:C.gold,{vs:52});
        rowBox(1320,540,1000,'셋째 본사 · 108 나누기 20','5.4곳',CORG,{vs:52,alpha:P(T,FR('c3',.6),.3)});}
    }
    if(c4>=0){const q=K('c4',0);text('세 본사 합계 · 2023년',1320,300,{f:'D',s:40,c:'#fff'});
      card51(1060,540,440,300,'문 닫은 가게','49곳',CRED,{bs:96});
      card51(1580,540,520,300,'주인 바뀐 가게',q>=0?'779곳':'?',q>=0?CY:C.gold,{bs:110,alpha:P(c4,.3,.3)});}
    text('비즈한국 2024.11.25 — 2023년 해지 14 · 15 · 20곳 · 명의변경 333 · 338 · 108곳 (합 779) · 예시 계산 (python3)',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 폐점률이 세는 것 ── */
  rule:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6'),r7=L('r7'),r8=L('r8');
    if(r5<0){
      text(r2<0?'왜 333곳은 폐점률에 안 들어갈까?':'폐점률이 세는 것 · 세지 않는 것',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(r2<0){shop51(960,500,1.3,{owner:OWN[1],sign:'?',alpha:P(a,.2,.3)});return;}
      group(0,0,1,0,P(r2,0,.3),()=>{panel(100,230,820,520,{bg:'rgba(6,13,32,1)',bd:CRED});text('계약 종료 · 해지',510,290,{f:'D',s:42,c:CRED});
        shop51(510,530,.95,{closed:T>FR('r2',.6),rent:true,owner:OWN[0]});text('간판을 내린다 → 폐점 1곳',510,710,{f:'D',s:34,alpha:P(T,FR('r2',.6),.3)});});
      if(r3>=0)group(0,0,1,0,P(r3,0,.3),()=>{panel(1000,230,820,520,{bg:'rgba(6,13,32,1)',bd:CY});text('명의변경 (양도 · 양수)',1410,290,{f:'D',s:42,c:CY});
        const q=K('r3',0);shop51(1410,530,.95,{owner:q>=0&&P(q,0,.3)>.5?OWN[4]:OWN[0]});
        if(q>=0){person51(1700,520,.8,OWN[4],{alpha:P(q,0,.3),tag:'새 사장님',ts:26,ty:130});person51(1130,520,.8,OWN[0],{alpha:1-P(q,0,.5)*.6,sad:true});}
        text('계약은 이어진다 → 폐점 0곳',1410,710,{f:'D',s:34,c:CY,alpha:r4>=0?1:P(T,FR('r3',.7),.3)});});
      if(r4>=0){const q=K('r4',0);if(q>=0)stampBox('본사 장부 · 가게 수 그대로',960,815,KT('r4',0)+.2,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});}
      if(r4<0)srcLine('보도 기준 폐점 = 가맹 계약 종료·해지 (비즈한국 · 딜사이트) · 명의변경 = 가맹점 운영권을 다른 사람에게 양도한 사례 (비즈한국)');
      return;}
    text('폐점률의 분모 · 첫째 본사 2023년',960,160,{f:'D',s:52,c:C.gold,max:1800});
    const X0=200,WB=1520,q5=K('r5',0);
    text('2,695곳',X0+WB,260,{a:'right',f:'D',s:44,c:'#fff'});
    hb51(X0,300,WB*2156/2695,140,'rgba(255,255,255,.35)',P(r5,0,.6));text('전년 말 2,156곳',X0+WB*.4,372,{f:'D',s:46,c:'#0b1220',alpha:P(r5,.4,.3)});
    if(q5>=0){ctx.save();ctx.globalAlpha*=P(q5,0,.3);ctx.fillStyle=CBL;rr(X0+WB*2156/2695+4,300,WB*539/2695-4,140,10);ctx.fill();ctx.restore();text('새로 연 539곳',X0+WB*.9,490,{f:'D',s:40,c:CBL,alpha:P(q5,.2,.3)});}
    else text('?',X0+WB*.9,372,{f:'D',s:70,c:C.gold});
    if(r6>=0){const q=K('r6',0);card51(560,640,640,220,'분모 중 그해 문을 연 가게',q>=0?'20%':'?',q>=0?CBL:C.gold,{bs:96,by:22,sub:'다섯 곳 중 한 곳'});
      if(T>FR('r6',.55))card51(1320,640,760,220,'문 닫은 14곳','0.5%',CGRN,{bs:96,by:22,sub:'연 지 몇 달 된 가게는 닫을 일이 드물다',alpha:P(T,FR('r6',.55),.3)});}
    if(r7>=0&&r8<0)pill('"최근에야 가파른 성장 · 아직 폐점률이 높아질 때는 아니다" — 시장 관계자 (보도)',960,860-40,{s:26,bg:'rgba(255,255,255,.92)',alpha:P(r7,.2,.3)});
    if(r8>=0)stampBox('빨리 늘수록 · 분모는 크고 닫는 가게는 늦게 온다',960,830,CT('r8')+.2,{s:40,c:CY,bg:'rgba(40,30,0,.95)'});
    if(r7<0)srcLine('딜사이트 2024.12.19 — "가맹점 2,695곳(2022년 말 가맹점수 2,156곳 + 신규개점 539곳) 중에 폐점한 점포가 14곳" · 539 ÷ 2,695 = 20.0%');
  }},
  /* ── 명의변경까지 넣어 다시 재면 ── */
  redo:{draw(){
    const a=L('x1'),x2=L('x2'),x3=L('x3'),x4=L('x4'),x5=L('x5'),x6=L('x6');
    text('명의변경까지 넣어 다시 재면',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(x2<0){shop51(700,500,1.1,{closed:true,rent:true,alpha:P(a,.1,.3)});text('+',960,500,{f:'D',s:120,c:'#fff',alpha:P(a,.3,.3)});shop51(1220,500,1.1,{owner:OWN[4],alpha:P(a,.5,.3)});
      text('문 닫은 가게',700,760,{f:'D',s:36,c:CRED,alpha:P(a,.2,.3)});text('주인 바뀐 가게',1220,760,{f:'D',s:36,c:CY,alpha:P(a,.6,.3)});srcLine('보도 속 의견 — "폐업률 계산 시 명의변경 건수를 포함해야 한다" (비즈한국 2024.11.25)');return;}
    const X0=420,px=58,q2=K('x2',0),q3a=K('x3',0),q3b=K('x3',1);
    const rows=[['첫째 본사',.52,12.88,q2,'12.9%'],['둘째 본사',.64,14.96,q3a,'15.0%'],['셋째 본사',1.38,8.83,q3b,'8.8%']];
    rows.forEach(([l,v0,v1,q,s],i)=>{const y=250+i*120;text(l,X0-30,y+42,{a:'right',f:'D',s:34});hb51(X0,y,v0*px,84,CGRN,1);
      if(q>=0){ctx.save();ctx.globalAlpha*=P(q,0,.3);ctx.fillStyle=CY;rr(X0+v0*px,y,Math.max(6,(v1-v0)*px*E.out(P(q,0,.7))),84,10);ctx.fill();ctx.restore();text(s,X0+v1*px+24,y+44,{a:'left',f:'D',s:46,c:CY,alpha:P(q,.4,.3)});}
      else text('?',X0+120,y+44,{f:'D',s:56,c:C.gold});});
    if(x4>=0){[['외식업 평균',12.6,CRED],['카페',7.8,CORG]].forEach(([l,v,col],i)=>{const x=X0+v*px;ctx.save();ctx.globalAlpha*=P(x4,i*.4,.3);ctx.setLineDash([12,10]);ctx.strokeStyle=col;ctx.lineWidth=4;line(x,236,x,600);ctx.restore();
      text(l+' '+v+'%',x,630+i*44,{f:'D',s:30,c:col,alpha:P(x4,i*.4,.3)});});}
    if(x5>=0&&x6<0)pill('다른 업종 숫자에도 명의변경은 안 들어가 있다 · 같은 잣대가 아니다',960,780,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(x5,.2,.3)});
    if(x6>=0)stampBox('0.5%와 12.9% 사이 · 이 거리만큼 사장님의 이동은 안 보인다',960,790,CT('x6')+.3,{s:40,c:CY,bg:'rgba(40,30,0,.95)'});
    if(x6<0)srcLine('예시 계산 (python3): (14 + 333) ÷ 2,695 = 12.88% · (15 + 338) ÷ 2,360 = 14.96% · (20 + 108) ÷ 1,449 = 8.83% · 초록 = 보도 폐점률 · 노랑 = 명의변경');
  }},
  /* ── 해마다 늘어난 명의변경 (어두운 장) ── */
  trend:{draw(){
    const a=L('t1'),t2=L('t2'),t3=L('t3'),t4=L('t4'),t5=L('t5'),t6=L('t6'),t7=L('t7');
    if(t7>=0){
      text('2023년 한 해 · 주인이 바뀐 가게',960,160,{f:'D',s:54,c:C.gold,max:1800});
      const q=K('t7',0);
      card51(560,480,720,420,'첫째 본사','여덟 곳 중 한 곳',CY,{bs:72,sub:'333 ÷ 2,695 = 12.4%'});
      card51(1360,480,720,420,'둘째 본사',q>=0?'일곱 곳 중 한 곳':'?',q>=0?CORG:C.gold,{bs:72,sub:'338 ÷ 2,360 = 14.3%',alpha:P(T,FR('t7',.4),.3)});
      srcLine('비즈한국 2024.11.25 — 둘째 본사 "전체 가맹점의 14.3%에 달하는 가맹점주가 매장을 다른 사람에게 넘겼다"');
      return;}
    text('해마다 · 주인이 바뀐 가게 (명의변경)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const YB=720,HM=1.25,yrs=['2020','2021','2022','2023'],X0=320,GW=360;
    const data=[[101,115,246,333,CY,t2,'첫째'],[79,133,225,338,CORG,t3,'둘째'],[55,65,90,108,CPUR,t4,'셋째']];
    yrs.forEach((y,i)=>text(y,X0+i*GW+120,YB+42,{f:'D',s:34,c:C.dim,alpha:P(a,.2,.3)}));
    ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(X0-40,YB,GW*4,4);
    data.forEach(([v0,v1,v2,v3,col,t0,nm],b)=>{if(t0<0)return;[v0,v1,v2,v3].forEach((v,i)=>{let show=1;
        if(b===0){const q0=K('t2',0),q1=K('t2',1);if(i===0&&q0<0)show=0;if(i>0&&i<3&&T<FR('t2',.25+i*.15))show=0;if(i===3&&q1<0)show=0;}
        if(b===1&&i===3&&K('t3',0)<0)show=0;if(b===1&&i<3&&T<FR('t3',.1+i*.12))show=0;
        if(b===2&&i===3&&K('t4',0)<0)show=0;if(b===2&&i<3&&T<FR('t4',.1+i*.12))show=0;
        if(!show)return;const x=X0+i*GW+b*85,h=v*HM;ctx.fillStyle=col;rr(x,YB-h,74,h,8);ctx.fill();text(v+'',x+37,YB-h-24,{f:'D',s:28,c:col});});
      text(nm+' 본사',250,250+b*46,{a:'left',f:'D',s:32,c:col});});
    if(t5>=0){const q=K('t5',0);const cl=[11,8,9,14];cl.forEach((v,i)=>{if(i===3&&q<0)return;if(i<3&&T<FR('t5',.35+i*.12))return;const x=X0+i*GW+255,h=v*HM*1.6;ctx.fillStyle=CRED;rr(x,YB-h,60,h,6);ctx.fill();text(v+'',x+30,YB-h-24,{f:'D',s:28,c:CRED});});
      text('빨강 = 첫째 본사 계약 종료·해지',250,388,{a:'left',f:'D',s:30,c:CRED});}
    if(t6>=0)pill('가맹점도 늘었다 · 첫째 본사 801곳(2019 말) → 2,695곳(2023) · 3.4배',960,820,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(t6,.3,.3)});
    else srcLine('비즈한국 2024.11.25 · 딜사이트 2024.12.19 — 공정위 정보공개서 명의변경 건수 · 계약 종료·해지 11 → 8 → 9 → 14곳 (첫째 본사)');
  }},
  /* ── 넘기는 사장님의 계산서 (예시) ── */
  handoff:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h5=L('h5'),h6=L('h6'),h7=L('h7'),h7b=L('h7b'),h7c=L('h7c'),h8=L('h8');
    if(h7b>=0&&h8<0){
      text('넘겨받은 새 사장님',960,160,{f:'D',s:54,c:C.gold,max:1800});
      shop51(480,500,1.05,{owner:OWN[4],tag:'같은 간판 · 같은 메뉴',ts:30,ty:210});
      const q=K('h7b',0);
      rowBox(1300,320,860,'권리금 (예시)','5,000만 원',CORG,{vs:44});
      rowBox(1300,440,860,'양수 수수료 (보도)','300만 원',CORG,{vs:44});
      rowBox(1300,580,860,'새 사장님의 본전 출발점',q>=0?'5,300만 원':'?',q>=0?CRED:C.gold,{vs:48});
      if(h7c>=0)stampBox('본전선은 주인이 바뀔 때마다 새로 그어진다',960,790,CT('h7c')+.3,{s:42,c:CY,bg:'rgba(40,30,0,.95)'});
      srcLine('예시 계산 (python3): 5,000 + 300 = 5,300만 원 · 가맹비·교육비 등 새 사장님이 더 낼 수 있는 돈은 넣지 않음');
      return;}
    if(h8<0)text('예시 사장님 · 가게를 넘기기까지',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    person51(220,470,1.3,OWN[1],{alpha:P(a,.2,.3),tag:'예시 사장님',ts:30,ty:150});
    const RX=1120,W1=1180;
    if(h2>=0){const q=K('h2',0);rowBox(RX,280,W1,'초기 투자금 (10평대 · 월세·보증금 별도)',q>=0?'−8,962만':'?',q>=0?CRED:C.gold,{ls:28,vs:44});}
    if(h3>=0){const q=K('h3',0);rowBox(RX,395,W1,'18달 × 한 달 손에 쥔 돈 250만 (예시)',q>=0?'+4,500만':'?',q>=0?CGRN:C.gold,{ls:28,vs:44});}
    if(h4>=0&&h6<0)pill('여기까지 · 넣은 돈의 절반',RX,505,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(h4,.2,.3)});
    if(h5>=0){const q=K('h5',0);rowBox(RX,620,W1,'넘길 때 수수료 (보도 · 양쪽 각각)',q>=0?'−300만':'?',q>=0?CRED:C.gold,{ls:28,vs:44});}
    if(h6>=0){const q=K('h6',0),h7k=K('h7',0),h7k1=K('h7',1);
      const good=h7>=0&&h7k1>=0;
      rowBox(RX,510,W1,good?'권리금 5,000만에 넘기면':'권리금 3,000만에 넘기면 (예시)',good?'+5,000만':'+3,000만',CBL,{ls:28,vs:44});
      const res=good?'+238만 원':(q>=0?'−1,762만 원':'?');
      rowBox(RX,795,W1,good?'남는 돈':'모자라는 돈',res,good?CGRN:(q>=0?CRED:C.gold),{ls:34,vs:56});
      if(h7>=0&&h7k>=0&&!good)pill('본전 권리금 = 4,762만 원',RX+300,702,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(h7k,0,.3)});
      if(good&&h8<0)pill('본전 권리금 4,762만',RX+330,702,{s:28,bg:'rgba(255,197,49,.95)'});}
    if(h8>=0)stampBox('권리금 2,000만 원 차이 = 손해와 본전 · 폐점률엔 0줄',960,200,CT('h8')+.3,{s:40,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine(h5>=0?'딜사이트 2024.12.19 — 2024년 7월 "가맹점 영업양수도" 서비스 · 양도인·양수인 각 300만 원 정도(알려짐) · 예시 계산 (python3): 8,962 − 4,500 + 300 = 4,762':'딜사이트 2024.12.19 — 공정위 기준 10평대 초기투자금 8,962만 원(가맹비·교육비·인테리어 등) · 사장님 몫·기간은 예시');
  }},
  /* ── 명의변경을 읽는 두 가지 눈 ── */
  view:{draw(){
    const a=L('v1'),v2=L('v2'),v3=L('v3'),v4=L('v4'),v5=L('v5'),v6=L('v6');
    if(v5<0){
      text('명의변경이 많다는 건?',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      const bub=(x,col,t1,lines,k)=>group(x,470,1,0,k,()=>{panel(-400,-240,800,480,{bg:'rgba(6,13,32,1)',bd:col});text(t1,0,-180,{f:'D',s:36,c:col,max:740});lines.forEach((s,i)=>text(s,0,-90+i*62,{f:'D',s:34,max:740}));});
      if(v2>=0)bub(520,CRED,'한 업계 종사자',['줄 선 손님을 보고 시작','들인 시간·노동에 비해','남는 게 크지 않다','→ 오래 못 버티고 내놓는다'],P(v2,0,.3));
      else{person51(700,480,1.4,OWN[0],{alpha:P(a,.2,.3)});person51(1220,480,1.4,OWN[3],{alpha:P(a,.4,.3)});}
      if(v3>=0)bub(1400,CGRN,'대한가맹거래사협회장',['침체된 시장에선','명의변경이 잘 안 된다','많다 = 들어오려는','사람이 아직 많다'],P(v3,0,.3));
      if(v4>=0)pill('"다만 너무 많은 건 경계" · 폐업률에 명의변경을 넣자는 의견도',960,800,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(v4,.2,.3)});
      srcLine('비즈한국 2024.11.25 — 업계 종사자 · 강성민 대한가맹거래사협회장 발언 (요약)');
      return;}
    text('가맹점 평균 영업 기간 (정보공개서 · 보도)',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const X0=420,px=.9,q=K('v5',0);
    const rows=[['첫째 본사',888,'888일 · 2022',CY],['둘째 본사',535,q>=0?'535일 · 2022':'?',CORG],['셋째 본사',1142,'1,142일 · 2023',CPUR]];
    rows.forEach(([l,v,s,col],i)=>{const y=260+i*120;text(l,X0-30,y+42,{a:'right',f:'D',s:34});if(s==='?'){text('?',X0+60,y+44,{f:'D',s:56,c:C.gold});return;}hb51(X0,y,v*px,84,col,P(v5,i*.3,.6));text(s,X0+v*px+24,y+44,{a:'left',f:'D',s:40,c:col});});
    if(v6>=0){pill('535일은 약 1년 6개월 · 예시 사장님의 18달',960,690,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(v6,0,.3)});
      if(T>FR('v6',.4))pill('연도가 섞였다 · 새 가게가 많을수록 짧아질 수 있다 · 단정하지 않음',960,790,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('v6',.4),.3)});}
    srcLine('비즈한국 2024.11.25 — 공정위 정보공개서(2023년 기준, 미공개 시 2022년) · 535 ÷ 30.4 = 17.6개월');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('계약 전에 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','폐점률의 분모','그해 새로 연 가게가 얼마나','오늘: 2,695곳 중 539곳 (20%)'],['k3','명의변경 건수','폐점 수와 나란히 · 나눠 보기','오늘: 333 나누기 14 = 23.8'],['k4','몇 년째 추세','한 해가 아니라 네 해','오늘: 101 → 333곳'],
      ['k5','평균 영업 기간','같은 해 숫자끼리','오늘: 535 · 888 · 1,142일'],['k6','넘길 때 받을 값','권리금 − 수수료로 본전이 되나','오늘: 본전 권리금 4,762만']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('가맹점 1,000곳 · 문 닫은 가게 10곳 · 주인 바뀐 가게 150곳 (예시)',0,-250,{f:'D',s:36,max:1540});text('사장님이 떠난 가게는 몇 %?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('10 더하기 150 = 160곳 · 나누기 1,000곳',0,-50,{f:'D',s:40,alpha:P(b,0,.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('16%',0,110,{f:'D',s:140,c:CY,glow:'rgba(255,197,49,.4)',alpha:P(k,0,.3)});text('폐점률 1%의 열여섯 배',0,240,{f:'D',s:40,c:'#fff',alpha:P(k,.3,.3),max:1540});}else text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('저가 커피 폐점률 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop51(300,500,.9,{owner:OWN[4],alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['첫째 본사 폐점률','0.5% · 14곳',CGRN,b,.3],['같은 해 주인 바뀐 가게','333곳',CY,b,2.5],['분모 중 그해 연 가게','20%',CBL,b2,.3],['넘긴 사장님의 본전','권리금 4,762만',CORG,b2,3.5]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1140,280+i*130,1260,l,v,col,{alpha:kk,ls:30,vs:40});});
    }else{
      shop51(520,480,1.05,{owner:OWN[1]});shop51(1400,480,1.05,{owner:OWN[4]});text('→',960,480,{f:'D',s:120,c:CY});
      stampBox('폐점률 1% = 간판의 수명 · 사장님의 수명이 아니다',960,760,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('간판 수보다 먼저 · 그 간판 아래 사장님이 몇 번 바뀌었나',1000,180,{s:32,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('본사 숫자 = 정보공개서 인용 보도 (2024) · 사장님 장부 = 예시 · 📌 설명란',1000,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 넘길 때 권리금이 본전을 채웠나요?',0,4,{s:40,w:900,c:C.ink,max:1060});});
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
