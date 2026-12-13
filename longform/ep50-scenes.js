/* ════════════════════════════════════════════════════════════════════
   장면 (LF.50 전기택시 본전 거리 계산서 — km당 LPG 105원 vs 전기 59원 · 차값 차이 1,000만 · 본전 21만 6,500km · 300km 기사 28개월 vs 120km 기사 90개월
   원문: 서울시 교통 누리집 '택시 현황'(2026.1말 · LPG 1,052.96원 · 유가보조금 179.47원 · 연료별 대수 · 건당 13,205원 18.9분)
         서울시 2026 전기차 보급(택시 전용 250만 · 35만km 보증 +10만) · 세계일보 2026.7.1(충전 요금 5단계) · 아시아경제 2023.7.3(연비 8.3 / 5.9 · 신규 39.8% · '1,000만 원 이상')
   예시: 김 기사 300km × 26일 · 박 기사 120km × 20일 · 차값 차이 1,000만
   중심 그림: 상표 없는 택시(LPG 주황 · 전기 하늘) · 계기판(주행거리) · 주유기·충전기 · 달 칸(한 칸 = 한 달).
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','0','0','0','0','0','0','0','÷','4','6','.','1','9','='];   // 10,000,000 ÷ 46.19 = 216,497 (0 세기: 1 + 0 일곱 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d', CPUR='#c08bff';
const LPGC='#ff9f43', EVC='#5ec8ff';

/* 상표 없는 택시 (옆모습) · o.ev 면 하늘색 + 번개 */
function taxi50(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  const body=o.ev?EVC:LPGC;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,92,250,16,0,0,7);ctx.fill();
  ctx.fillStyle=body;ctx.beginPath();ctx.moveTo(-240,60);ctx.lineTo(-240,0);ctx.quadraticCurveTo(-230,-20,-170,-26);ctx.lineTo(-110,-90);ctx.quadraticCurveTo(-90,-104,-50,-104);ctx.lineTo(70,-104);ctx.quadraticCurveTo(110,-104,135,-80);ctx.lineTo(180,-30);ctx.quadraticCurveTo(240,-22,245,10);ctx.lineTo(245,60);ctx.closePath();ctx.fill();
  ctx.fillStyle='#cfe6ff';ctx.beginPath();ctx.moveTo(-95,-30);ctx.lineTo(-55,-88);ctx.lineTo(-5,-88);ctx.lineTo(-5,-30);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(10,-30);ctx.lineTo(10,-88);ctx.lineTo(70,-88);ctx.quadraticCurveTo(100,-88,118,-66);ctx.lineTo(150,-30);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(-240,22,485,8);
  ctx.fillStyle='#2b2f3a';rr(-40,-140,110,36,8);ctx.fill();text('택시',15,-121,{f:'D',s:26,c:CY});
  [[-150,60],[150,60]].forEach(([wx,wy])=>{ctx.fillStyle='#1d2230';ctx.beginPath();ctx.arc(wx,wy,44,0,7);ctx.fill();ctx.fillStyle='#9aa4b8';ctx.beginPath();ctx.arc(wx,wy,18,0,7);ctx.fill();});
  if(o.ev){ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-170,-6);ctx.lineTo(-196,34);ctx.lineTo(-178,34);ctx.lineTo(-190,66);ctx.lineTo(-156,18);ctx.lineTo(-174,18);ctx.closePath();ctx.fill();}
  if(o.tag)text(o.tag,0,o.ty??150,{f:'D',s:o.ts||36,c:o.tc||'#fff',max:520});
});}
/* 계기판 (주행거리) */
function odo50(x,y,s,km,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#10151f';ctx.beginPath();ctx.arc(0,0,170,0,7);ctx.fill();ctx.strokeStyle=o.col||'#3a4560';ctx.lineWidth=10;ctx.beginPath();ctx.arc(0,0,170,0,7);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=5;for(let i=0;i<=10;i++){const a=Math.PI*.75+i*Math.PI*1.5/10;line(Math.cos(a)*130,Math.sin(a)*130,Math.cos(a)*150,Math.sin(a)*150);}
  const na=Math.PI*.75+(o.needle??.6)*Math.PI*1.5;ctx.strokeStyle=CRED;ctx.lineWidth=8;ctx.lineCap='round';line(0,0,Math.cos(na)*120,Math.sin(na)*120);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,14,0,7);ctx.fill();
  ctx.fillStyle='#000';rr(-120,50,240,62,10);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=3;rr(-120,50,240,62,10);ctx.stroke();
  text(km,0,83,{f:'D',s:40,c:o.kc||'#9dff9d',max:220});text('km',0,140,{s:24,w:800,c:C.dim});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card50(x,y,w,h,t1,big,col,o={}){group(x,y,o.k??1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+56,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:w-40});text(big,0,o.by??20,{f:'D',s:o.bs||90,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-40,{f:'D',s:o.ss||28,c:o.subc||C.dim,max:w-40});});}
/* 기사님 (모자) */
function driver50(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(0,150,90,14,0,0,7);ctx.fill();
  ctx.fillStyle=o.shirt||'#3d5a80';rr(-70,10,140,140,34);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-20,12);ctx.lineTo(0,50);ctx.lineTo(20,12);ctx.closePath();ctx.fill();
  ctx.fillStyle='#f2c9a0';ctx.beginPath();ctx.arc(0,-34,46,0,7);ctx.fill();
  if(o.gray){ctx.fillStyle='#d8dbe2';ctx.beginPath();ctx.arc(-40,-30,12,0,7);ctx.arc(40,-30,12,0,7);ctx.fill();}
  ctx.fillStyle='#2b2f3a';ctx.beginPath();ctx.arc(-15,-36,5,0,7);ctx.arc(15,-36,5,0,7);ctx.fill();
  ctx.strokeStyle='#2b2f3a';ctx.lineWidth=4;ctx.beginPath();if(o.sad)ctx.arc(0,-6,12,Math.PI*1.15,Math.PI*1.85);else ctx.arc(0,-22,12,.2*Math.PI,.8*Math.PI);ctx.stroke();
  ctx.fillStyle=o.cap||'#2b2f3a';ctx.beginPath();ctx.arc(0,-62,46,Math.PI,0);ctx.fill();rr(-6,-68,70,14,6);ctx.fill();
  if(o.tag)text(o.tag,0,o.ty??200,{f:'D',s:o.ts||36,c:o.tc||'#fff',max:420});
});}
/* 달 칸: n개월을 cols 열로 · 앞 fill 칸은 색, 나머지 흐림 · k = 나타나는 정도 */
function months50(x,y,n,cols,cell,fill,col,k=1){for(let i=0;i<n;i++){const c=i%cols,r=Math.floor(i/cols);const q=P(k*40,i*.25,.6);if(q<=0)continue;ctx.save();ctx.globalAlpha*=q;ctx.fillStyle=i<fill?col:'rgba(255,255,255,.12)';rr(x+c*cell,y+r*cell,cell-6,cell-6,6);ctx.fill();ctx.restore();}}
/* 가로 막대 (값 · 최대 · px) */
function hb50(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function pump50(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{const c=o.ev?EVC:LPGC;ctx.fillStyle='#2b2f3a';rr(-70,-130,140,260,16);ctx.fill();ctx.fillStyle=c;rr(-56,-116,112,70,8);ctx.fill();text(o.ev?'⚡':'LPG',0,-80,{f:'D',s:o.ev?44:34,c:'#0b1220'});
  ctx.fillStyle='#000';rr(-50,-30,100,50,6);ctx.fill();text(o.price||'',0,-4,{f:'D',s:24,c:'#9dff9d',max:92});ctx.strokeStyle=c;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(70,-40);ctx.quadraticCurveTo(130,-20,110,80);ctx.stroke();});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1'),q0=K('o1',0),q1=K('o1',1);
      text('택시를 전기차로 바꾸면 · 1km 연료비',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      taxi50(520,430,1.05,{alpha:P(a,0,.3),tag:'LPG 택시',tc:LPGC});
      taxi50(1400,430,1.05,{ev:true,alpha:P(a,.2,.3),tag:'전기 택시',tc:EVC});
      text(q0>=0?'105원':'?',520,700,{f:'D',s:110,c:q0>=0?CRED:C.gold});
      text(q1>=0?'59원':'?',1400,700,{f:'D',s:110,c:q1>=0?CGRN:C.gold});
      if(q1>=0)pill('거의 반값',960,560,{s:44,bg:'rgba(53,224,138,.95)',alpha:P(q1,.3,.3)});
      srcLine('서울시 택시 현황(2026.1 LPG 1,052.96원 · 유가보조금 179.47원) · 충전 100~200kW 348.4원(2026.8~) · 연비 8.3km/ℓ · 5.9km/kWh(아시아경제 2023.7.3)');
    }else if(T<CT('o3')){
      const a=L('o2'),q0=K('o2',0),q1=K('o2',1);
      text('같은 차 · 같은 값 · 차값을 찾는 데 걸리는 달',960,160,{f:'D',s:50,c:C.gold,max:1800});
      driver50(230,370,.85,{alpha:P(a,0,.3),tag:'김 기사',ts:30,ty:190});driver50(230,680,.85,{alpha:P(a,.2,.3),gray:true,tag:'박 기사',ts:30,ty:190});
      if(q0>=0){months50(420,300,28,30,46,28,CGRN,q0);text('28개월',1820,250,{a:'right',f:'D',s:60,c:CGRN,alpha:P(q0,.4,.3)});}
      else text('?',700,340,{f:'D',s:80,c:C.gold});
      if(q1>=0){months50(420,560,90,30,46,90,CRED,q1);text('90개월',1820,800,{a:'right',f:'D',s:64,c:CRED,alpha:P(q1,.8,.3)});}
      else if(T>CT('o2'))text('?',700,620,{f:'D',s:80,c:C.gold});
      srcLine('예시 계산 (python3) · 한 칸 = 한 달 · 차값 차이 1,000만 원(예시) · 두 기사님은 예시 인물');
    }else if(T<CT('o4')){
      const hb=L('o3');
      text('무엇이 세 배를 벌렸을까?',960,170,{f:'D',s:62,c:C.gold,alpha:P(hb,0,.3),max:1800});
      odo50(960,500,1.25,'??????',{alpha:P(hb,.2,.3),needle:.7});
      pill('힌트 · 계기판',960,760,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o3',.4),.3)});
      pill('답은 4장에서',960,840,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o3',.75),.3)});
    }else{
      const k9=L('o4'),k10=L('o5'),q=K('o4',0);
      text('바꾸기 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o4',.55)){['1km 쪼개기','본전 거리','두 기사의 본전 날짜','보조금 · 충전기'].forEach((s,i)=>pill(s,330+i*420,320,{s:34,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.5,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o4',0):FR('o4',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['LPG 값 · 택시 대수 = 서울시','충전 요금 = 정부 발표 보도','기사님 · 차값 차이 = 예시'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,360+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('전기택시 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('연료비는 반값, 본전은 몇 km 뒤?',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    taxi50(560,620,.9,{ev:true,alpha:P(a,.2,.3)});odo50(1080,600,.75,'216,500',{alpha:P(a,.25,.3)});drawMascot(1480,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 기사 두 분 ── */
  setup:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5');
    text('예시 기사 두 분 · 서울 개인택시 · 지금은 LPG',960,160,{f:'D',s:48,c:C.gold,max:1800});
    if(s4<0){
      group(0,0,1,0,P(a,0,.3),()=>{panel(120,240,800,580,{bg:'rgba(6,13,32,1)',bd:s2>=0?CGRN:'rgba(255,255,255,.2)'});panel(1000,240,800,580,{bg:'rgba(6,13,32,1)',bd:s3>=0?CORG:'rgba(255,255,255,.2)'});});
      driver50(300,480,1,{alpha:P(a,.2,.3),tag:'김 기사',ty:190});driver50(1180,480,1,{alpha:P(a,.4,.3),gray:true,tag:'박 기사',ty:190});
      if(s2>=0){const q=K('s2',0);text(q>=0?'하루 300km':'?',660,420,{f:'D',s:60,c:q>=0?CGRN:C.gold,max:460});text('한 달 26일',660,520,{f:'D',s:44,alpha:P(s2,1.4,.3)});text('새벽부터 저녁까지',660,610,{f:'D',s:30,c:C.dim,alpha:P(T,FR('s2',.6),.3)});}
      if(s3>=0){const q=K('s3',0);text(q>=0?'하루 120km':'?',1540,420,{f:'D',s:60,c:q>=0?CORG:C.gold,max:460});text('한 달 20일',1540,520,{f:'D',s:44,alpha:P(s3,1,.3)});text('일하는 시간을 줄였다',1540,610,{f:'D',s:30,c:C.dim,alpha:P(T,FR('s3',.6),.3)});}
      srcLine('예시 인물 · 실제 기사님이 아닙니다');
      return;}
    const q=K('s4',0);
    taxi50(520,380,1,{tag:'LPG 택시',tc:LPGC});taxi50(1400,380,1,{ev:true,tag:'전기 택시',tc:EVC});
    pill('보조금을 다 받은 뒤',960,600,{s:32,bg:'rgba(255,255,255,.92)'});
    card50(960,740,760,170,'전기차가 더 비싸다',q>=0?'+1,000만 원':'?',q>=0?CRED:C.gold,{bs:72,by:26});
    srcLine(s5>=0?'예시 가정 · 아시아경제 2023.7.3 "전기차 실구매 가격이 내연기관 택시보다 보통 1,000만 원 이상 비싸지만"':'예시 가정 · 차값 차이는 차종·보조금에 따라 다릅니다');
  }},
  /* ── 1km 쪼개기 ── */
  split:{draw(){
    const a=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5'),p6=L('p6');
    text('1km 연료비 쪼개기',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    pump50(230,470,1.1,{alpha:P(a,0,.3),price:p2>=0?'1,052':'?'});
    const X=420;
    if(p2>=0){const q=K('p2',0);rowBox(X+350,300,660,'LPG 1리터 (2026.1 서울 평균)',q>=0?'1,052원':'?',q>=0?'#fff':C.gold,{ls:28,vs:44});}
    if(p3>=0){const q=K('p3',0);rowBox(X+350,410,660,'택시 유가보조금',q>=0?'−179원':'?',q>=0?CGRN:C.gold,{ls:28,vs:44});
      if(T>FR('p3',.6))rowBox(X+350,520,660,'기사님이 내는 값','873원',CY,{ls:28,vs:44,alpha:P(T,FR('p3',.6),.3)});}
    if(p4>=0){const q=K('p4',0);rowBox(X+350,630,660,'나누기 8.3km',q>=0?'1km 105원':'?',q>=0?CRED:C.gold,{ls:28,vs:48});}
    if(p5>=0){pump50(1185,470,.9,{ev:true,price:'348.4'});const q0=K('p5',0),q1=K('p5',1);
      rowBox(1610,300,520,'급속 1kWh',q0>=0?'348.4원':'?',q0>=0?'#fff':C.gold,{ls:28,vs:44});
      rowBox(1610,410,520,'나누기 5.9km',q1>=0?'1km 59원':'?',q1>=0?CGRN:C.gold,{ls:28,vs:48});}
    if(p6>=0){stampBox('1km마다 46원이 남는다',1480,640,CT('p6')+.2,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});}
    srcLine(p5>=0?'충전 요금 100~200kW 348.4원(2026.8.1~, 세계일보 2026.7.1) · 연비는 아시아경제 2023.7.3 속 공인 도심 연비 · 예시 계산 (python3): 873.49 ÷ 8.3 = 105.24 · 348.4 ÷ 5.9 = 59.05':'서울시 택시 현황 — LPG 2026.1 평균 1,052.96원/ℓ(오피넷 자료) · 유가보조금 지급단가 LPG 179.47원/ℓ');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    const fms=s=>s.replace(/\d+(\.\d+)?/g,m=>m.includes('.')?m:Number(m).toLocaleString('ko-KR'));
    if(done){small='10,000,000 ÷ 46.19 =';bigS='216,497';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fms(parts[parts.length-1]||'0');if(parts.length>1)small=fms(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?76:80,f:'D',c:done?'#b0302a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('차값 차이 나누기 1km에 남는 돈',1320,180,{f:'D',s:42,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const q2=K('c2',0),c3=L('c3'),c4=L('c4');
    if(L('c2')>=0){
      rowBox(1320,310,1000,'차값을 찾는 거리 (본전 거리)',q2>=0?'약 21만 6,500km':'?',q2>=0?CRED:C.gold,{vs:52});
      if(q2>=0)odo50(1320,560,.85,'216,500',{alpha:P(q2,.2,.3),needle:.9});
      if(c3>=0){text('서울 ↔ 부산 (약 400km)',1320,760,{f:'D',s:34,c:'#fff',alpha:P(c3,0,.3)});text('오백 번 넘게',1700,640,{f:'D',s:44,c:CY,alpha:P(c3,.6,.3)});}
      if(c4>=0)pill('차값은 이 거리를 다 달린 뒤에야',1320,820,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(c4,.2,.3)});
      text('예시 계산 (python3): 10,000,000 ÷ 46.19 = 216,497 · 반올림 전 46.1898원이면 216,502km',1330,872,{s:22,w:700,c:C.dim,max:1060});
    }
  }},
  /* ── 실제 숫자로 보면 ── */
  real:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6');
    if(r4<0){
      text('서울 택시 · 2026년 1월말',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      const X0=200,WB=1520;
      if(r2<0){taxi50(960,480,1.2,{alpha:P(a,0,.3)});srcLine('서울시 교통 누리집 · 택시 현황 (2026년 1월말 기준)');return;}
      const q0=K('r2',0),q1=K('r2',1);
      text('연료별 택시 6만 5,000대',X0,280,{a:'left',f:'D',s:34,c:'#fff'});
      ctx.fillStyle='rgba(255,255,255,.12)';rr(X0,310,WB,130,14);ctx.fill();
      if(q0>=0){hb50(X0,310,WB*.847,130,LPGC,P(q0,0,.6));if(P(q0,0,.6)>.6)text('LPG 84.7%',X0+WB*.42,382,{f:'D',s:48,c:'#0b1220'});}
      if(q1>=0){ctx.save();ctx.globalAlpha*=P(q1,0,.3);ctx.fillStyle=EVC;rr(X0+WB*.847+4,310,WB*.12-4,130,10);ctx.fill();ctx.restore();text('전기 12.0%',X0+WB*.907,490,{f:'D',s:40,c:EVC,alpha:P(q1,.2,.3)});}
      if(r3>=0){const q=K('r3',0);rowBox(960,640,1100,'개인택시 4만 9,048대 중 전기차',q>=0?'7,102대':'?',q>=0?EVC:C.gold,{vs:52});}
      srcLine('서울시 택시 현황 — 연료별 65,000대: LPG 55,069 · 전기 7,793 · 휘발유 422 · 경유 36 · 하이브리드 1,674 · 수소 6 / 개인 49,048 중 전기 7,102');
      return;}
    if(r5<0){
      text('새로 사는 택시는 다르다',960,160,{f:'D',s:54,c:C.gold,max:1800});
      card50(560,470,700,380,'서울 택시 전체 중 전기','12.0%',EVC,{bs:130,sub:'2026년 1월말 · 서울시'});
      card50(1360,470,700,380,'새로 등록한 택시 중 전기','39.8%',CGRN,{bs:130,sub:'2023년 1~5월 · 전국 · 보도',alpha:P(r4,.4,.3)});
      if(T>FR('r4',.7))pill('연도·지역이 다른 숫자 · 나란히만 봅니다',960,760,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('r4',.7),.3)});
      srcLine('아시아경제 2023.7.3 — 2023년 1~5월 신규 등록 택시 17,096대 중 39.8%(6,808대) 전기 · 서울시 택시 현황 2026.1');
      return;}
    text('올해 서울시 전기 택시 보조금',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const q=K('r5',0);
    rowBox(960,310,1300,'전기 승용차 보조금','최대 754만 원',CBL,{vs:46});
    rowBox(960,440,1300,'택시 전용 추가 (국비 192 · 시비 58)',q>=0?'+250만 원':'?',q>=0?CGRN:C.gold,{vs:52});
    if(r6>=0){rowBox(960,570,1300,'배터리 보증 5년 또는 35만km 이상',' +10만 원',CGRN,{vs:46,alpha:P(r6,0,.3)});odo50(1640,740,.5,'350,000',{alpha:P(r6,.8,.3)});
      if(T>FR('r6',.6))pill('택시는 많이 달린다 · 정부도 계산에 넣었다',780,730,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('r6',.6),.3)});}
    srcLine('서울시 환경 누리집 2026 전기차 보급 (수정 2026.1.19) — 택시는 승용 보조금에 택시 전용 250만 원 추가 · 배터리 보증 5년 또는 35만km 이상 시비 10만 원');
  }},
  /* ── 두 기사님의 본전 날짜 (어두운 장) ── */
  payback:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d3b=L('d3b'),d4=L('d4'),d5=L('d5'),d6=L('d6'),d7=L('d7');
    text('두 기사님의 계기판',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(d2<0){odo50(620,490,1.05,'7,800',{alpha:P(a,0,.3),needle:.85});odo50(1300,490,1.05,'2,400',{alpha:P(a,.3,.3),needle:.3,kc:'#ffb36b'});text('김 기사 · 한 달',620,740,{f:'D',s:36,alpha:P(a,.2,.3)});text('박 기사 · 한 달',1300,740,{f:'D',s:36,alpha:P(a,.5,.3)});srcLine('예시 인물 · 한 달 거리 = 하루 km × 일하는 날');return;}
    driver50(160,360,.7,{tag:'김 기사',ts:28,ty:190});
    if(d4>=0)driver50(160,690,.7,{gray:true,tag:'박 기사',ts:28,ty:190,alpha:P(d4,0,.3)});
    const X0=300,cols=30,cell=50;
    { const q0=K('d2',0),q1=K('d2',1);
      text(q0>=0?'한 달 7,800km':'?',X0,250,{a:'left',f:'D',s:40,c:q0>=0?'#fff':C.gold});
      if(q1>=0)text('한 달 36만 원 아낌',X0+460,250,{a:'left',f:'D',s:40,c:CGRN,alpha:P(q1,0,.3)});
      const q3=K('d3',0);if(q3>=0){months50(X0,290,28,cols,cell,28,CGRN,q3);text('28개월 = 2년 4개월',1800,250,{a:'right',f:'D',s:40,c:CGRN,alpha:P(q3,.8,.3)});}
      if(d3b>=0&&d4<0){months50(X0,290,90,cols,cell,90,'rgba(53,224,138,.35)',1);months50(X0,290,28,cols,cell,28,CGRN,1);const q=K('d3b',0);
        rowBox(960,560,1200,'7년 반 동안 김 기사님이 더 아끼는 돈',q>=0?'2,200만 원+':'?',q>=0?CGRN:C.gold,{vs:52,ls:32});}
    }
    if(d4>=0){const q0=K('d4',0),q1=K('d4',1),Y=560;
      text(q0>=0?'한 달 2,400km':'?',X0,Y-40,{a:'left',f:'D',s:40,c:q0>=0?'#fff':C.gold});
      if(q1>=0)text('한 달 11만 원 아낌',X0+460,Y-40,{a:'left',f:'D',s:40,c:CORG,alpha:P(q1,0,.3)});
      const q5=K('d5',0);if(q5>=0){months50(X0,Y,90,cols,cell,90,CRED,q5);}
      else if(d5>=0)text('?',X0+700,Y+80,{f:'D',s:90,c:C.gold});
      if(q5>=0&&d6<0)stampBox('90개월 = 7년 반',1500,790,KT('d5',0)+.6,{s:48,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(d6>=0&&d7<0)pill('다른 건 하나 · 하루에 달리는 거리',1180,830,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(d6,.3,.3)});
      if(d7>=0)pill('7년 반 넘게 탈 차가 아니라면 · 아직 아끼는 차가 아니다',1100,830,{s:32,bg:'rgba(255,77,77,.95)',alpha:P(d7,.2,.3)});
    }
    srcLine(d4>=0?'예시 계산 (python3): 216,502 ÷ 2,400 = 90.2개월 · 2,400 × 46.19 = 11만 856원 · 한 칸 = 한 달':'예시 계산 (python3): 300km × 26일 = 7,800km · × 46.19원 = 36만 273원 · 216,502 ÷ 7,800 = 27.8개월 · 36만 273 × 90.2 − 1,000만 = 2,250만');
  }},
  /* ── 보조금 하나를 빼먹으면 ── */
  subsidy:{draw(){
    const a=L('u1'),u2=L('u2'),u3=L('u3'),u4=L('u4'),u5=L('u5');
    if(u4<0)text('리터당 179원을 빼먹으면',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(u2<0){pump50(700,480,1.4,{price:'1,052',alpha:P(a,0,.3)});card50(1300,470,640,300,'유가보조금 (1리터마다)','179원',CGRN,{bs:110,alpha:P(a,.4,.3)});srcLine('서울시 택시 현황 — 유가보조금 지급단가 LPG 179.47원/ℓ');return;}
    const X0=380,px=10,q0=K('u2',0),q1=K('u2',1);
    const rows=[['보조금 빼먹은 LPG',126.86,'127원',CRED,q0],['실제 LPG (보조금 뒤)',105.24,'105원',LPGC,1],['전기 (급속)',59.05,'59원',EVC,1]];
    rows.forEach(([l,v,s,col,q],i)=>{const y=260+i*110;text(l,X0-20,y+40,{a:'right',f:'D',s:30,c:'#fff',max:340});if(q<0){text('?',X0+60,y+44,{f:'D',s:60,c:C.gold});return;}hb50(X0,y,v*px,80,col,i===0?P(q,0,.5):1);text(s,X0+v*px+20,y+44,{a:'left',f:'D',s:44,c:col});});
    if(q1>=0&&u3<0)pill('차이 46원 → 68원',1400,640,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(q1,0,.3)});
    if(u3>=0){const q=K('u3',0);card50(560,680,720,240,'빼먹으면 · 박 기사 본전',q>=0?'61개월':'?',q>=0?CGRN:C.gold,{bs:90,by:30,sub:'본전 거리 14만 7,000km'});
      card50(1360,680,720,240,'실제 · 박 기사 본전','90개월',CRED,{bs:90,by:30,sub:'본전 거리 21만 6,500km',alpha:P(T,FR('u3',.7),.3)});}
    if(u4>=0&&u5<0)stampBox('179원 하나 = 본전이 두 해 넘게 당겨져 보인다',960,200,CT('u4')+.3,{s:40,c:CY,bg:'rgba(40,30,0,.95)'});
    if(u5>=0)stampBox('반값 계산에 LPG 보조금이 들어 있나?',960,200,CT('u5')+.3,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('예시 계산 (python3): 1,052.96 ÷ 8.3 = 126.86 · − 59.05 = 67.81 · 1,000만 ÷ 67.81 = 147,467km ÷ 2,400 = 61.4개월');
  }},
  /* ── 어느 충전기에 꽂느냐 ── */
  charger:{draw(){
    const a=L('g1'),g2=L('g2'),g3=L('g3'),g4=L('g4'),g5=L('g5'),g6=L('g6'),g7=L('g7'),g8=L('g8');
    text('공공 충전 요금 · 2026년 8월부터 다섯 단계',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(g7>=0){
      const q=K('g7',0);
      taxi50(480,460,1,{ev:true});
      rowBox(1320,330,900,'개인택시 손님 한 번 (평균)','18.9분',CBL,{vs:46});
      rowBox(1320,450,900,'한 번 결제 (평균)','1만 3,205원',CBL,{vs:46});
      rowBox(1320,570,900,'손님을 태운 30분이면',q>=0?'2만 원 남짓':'?',q>=0?CY:C.gold,{vs:46});
      if(g8>=0)pill('충전기 앞 30분 = 손님을 못 태우는 시간일 수도 · 계산엔 안 넣음',960,740,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(g8,.2,.3)});
      srcLine('서울시 택시 현황 2026.1 — 개인택시 건당 평균 결제 13,205원 · 탑승 18.9분 · 예시 계산 (python3): 13,205 ÷ 18.9 × 30 = 2만 960원');
      return;}
    if(g2<0){pump50(960,480,1.5,{ev:true,price:'?',alpha:P(a,0,.3)});}
    const tiers=[['30kW 미만',295.0],['30~50kW',307.2],['50~100kW',325.6],['100~200kW',348.4],['200kW 이상',393.1]];
    const X0=260,Yb=660,HM=1.05,q0=K('g3',0),q1=K('g3',1);
    tiers.forEach(([l,v],i)=>{const k=P(g2>=0?g2:-1,i*.25,.4);if(k<=0)return;const x=X0+i*200,h=(v-200)*HM*1.55*E.out(k);const col=i===0?CGRN:i===4?CRED:i===3?CBL:'rgba(255,255,255,.4)';
      ctx.fillStyle=col;rr(x-80,Yb-h,160,h,10);ctx.fill();text(l,x,Yb+40,{f:'D',s:26,c:C.dim,max:190});
      const show=(i===0?q0>=0:i===4?q1>=0:true);text(show?v.toFixed(1):'?',x,Yb-h-28,{f:'D',s:36,c:show?col:C.gold});});
    if(g2>=0&&g3<0)pill('느릴수록 싸고 · 빠를수록 비싸다',1500,300,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(g2,.6,.3)});
    if(g4>=0){const q0=K('g4',0),q1=K('g4',1);
      rowBox(1560,300,560,'완속만 · 1km 50원',q0>=0?'18만 1,000km':'?',q0>=0?CGRN:C.gold,{ls:26,vs:38});
      rowBox(1560,420,560,'초급속만 · 1km 67원',q1>=0?'25만 9,000km':'?',q1>=0?CRED:C.gold,{ls:26,vs:38});}
    if(g5>=0&&g6<0)stampBox('박 기사 · 75개월 vs 108개월',1560,560,CT('g5')+.6,{s:38,c:CY,bg:'rgba(40,30,0,.95)'});
    if(g6>=0)pill('집 · 쉬는 시간에 완속 = 유리 · 길에서 급하게 = 본전이 멀어진다',960,780,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(g6,.3,.3)});
    srcLine(g4>=0?'예시 계산 (python3): 295 ÷ 5.9 = 50.0 → 1,000만 ÷ 55.24 = 181,029km · 393.1 ÷ 5.9 = 66.6 → ÷ 38.61 = 258,983km · 박 기사 ÷ 2,400 = 75.4 / 107.9개월':'세계일보 · 파이낸셜뉴스 2026.7.1 — 기후에너지환경부 공공 충전요금 5단계 확정, 8월 1일 시행 (원/kWh · 회원카드 결제)');
  }},
  /* ── LPG 값이 바뀌면 ── */
  knob:{draw(){
    const a=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5'),k5b=L('k5b'),k6=L('k6'),k7=L('k7');
    if(k7>=0){
      text('오늘 계산에 넣지 않은 것',960,170,{f:'D',s:54,c:C.gold,max:1800});
      ['정비비 (엔진오일 등)','보험료','자동차세','배터리','되팔 때 값'].forEach((s,i)=>{const k=E.back(P(k7,i*.35,.35));if(k<=0)return;group(260+i*350,440,k,0,1,()=>{panel(-150,-110,300,220,{bd:'rgba(255,255,255,.4)',bg:'rgba(6,13,32,1)'});text(s,0,0,{f:'D',s:30,max:270});});});
      pill('전기차는 소모품이 적다는 보도 → 실제 본전은 조금 당겨질 수 있다',960,700,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('k7',.6),.3)});
      srcLine('아시아경제 2023.7.3 — "엔진오일 등 교체 소모품이 내연기관보다 적고 세금도 더 싸다" · 금액은 계산에 넣지 않음');
      return;}
    text('LPG 값 · 차값 차이를 바꾸면',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const hdr=['조건','1km 차이','김 기사','박 기사'],cx=[520,1000,1300,1600];
    hdr.forEach((h,i)=>text(h,cx[i],260,{f:'D',s:30,c:C.dim,alpha:P(a,.2,.3)}));
    const q2=K('k2',0),q3=K('k3',0),q4=K('k4',0),q5=K('k5b',0);
    const rows=[[a,'2026.1 · LPG 1,053원','46원','28개월','90개월',CY,true],[k2,'2020 · LPG 846원',q2>=0?'21원':'?',q3>=0?'60개월':'?',q3>=0?'196개월':'?',CRED],[k4,'2022 · LPG 1,141원',q4>=0?'57원':'?',q4>=0?'23개월':'?',q4>=0?'73개월':'?',CGRN],
      [k5,'차값 차이 500만','46원','14개월',k5b>=0&&q5>=0?'45개월':'?',CBL],[k5,'차값 차이 1,500만','46원','42개월','135개월',CORG]];
    rows.forEach(([t0,l,c1,c2,c3,col,base],i)=>{if(t0<0)return;const y=340+i*100,k=base?P(a,.4,.3):P(t0,0,.3);group(0,0,1,0,k,()=>{panel(200,y-44,1580,88,{bg:'rgba(6,13,32,1)',bd:col,lw:base?2:4});
      text(l,cx[0],y+4,{f:'D',s:30,c:'#fff',max:560});text(c1,cx[1],y+4,{f:'D',s:38,c:col,max:240});text(c2,cx[2],y+4,{f:'D',s:40,c:col,max:260});text(c3,cx[3],y+4,{f:'D',s:40,c:col,max:260});});});
    if(k3>=0&&k4<0)pill('박 기사 196개월 = 16년',1500,860-30,{s:30,bg:'rgba(255,77,77,.95)',alpha:P(k3,.6,.3)});
    if(k6>=0)stampBox('LPG 값이 내리면 · 전기차 본전도 멀어진다',960,850,CT('k6')+.5,{s:40,c:CY,bg:'rgba(40,30,0,.95)'});
    else if(k3<0||k4>=0)srcLine('서울시 택시 현황 LPG 평균(오피넷 자료) 2020 846.08 · 2022 1,141.15원 · 예시 계산 (python3): (값 − 179.47) ÷ 8.3 − 59.05 → 본전 거리 ÷ 한 달 거리');
  }},
  check:{draw(){
    const a=L('h1'),ov=L('h7');
    text('바꾸기 전에 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['h2','한 달 거리','하루 km × 일하는 날','오늘: 7,800 / 2,400km'],['h3','차값 차이','보조금을 다 받은 뒤','오늘: 1,000만 원 (예시)'],['h4','LPG 실제 값','주유소 값 − 유가보조금','오늘: 1,053 − 179 = 873원'],
      ['h5','충전 단가','내가 주로 꽂을 충전기','오늘: 급속 348.4원'],['h6','몇 년 탈지','본전 날짜보다 뒤인가','오늘: 28 / 90개월']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('하루 200km · 한 달 24일 · 차값 차이 800만 원 (예시)',0,-250,{f:'D',s:38,max:1540});text('몇 달 뒤에 본전일까?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('h8');
      if(b>=0){text('800만 나누기 46원 = 17만 3,000km · 나누기 4,800km',0,-50,{f:'D',s:38,alpha:P(b,0,.3),max:1540});}
      const k=K('h8',0);if(k>=0){text('약 36개월',0,110,{f:'D',s:120,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(k,0,.3)});text('3년 넘게 탈 차라면 · 바꾸는 쪽이 남는다',0,240,{f:'D',s:38,c:'#fff',alpha:P(k,.3,.3),max:1540});}else text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('전기택시 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      taxi50(330,500,.75,{ev:true,alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['1km 연료비 · LPG vs 전기','105원 vs 59원',CY,b,.3],['차값 1,000만을 찾는 거리','21만 6,500km',CRED,b,3.5],['하루 300km vs 120km','28 vs 90개월',CBL,b2,.3],['보조금을 빼먹으면','두 해 넘게 당겨져 보인다',CORG,b2,3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:30,vs:38});});
    }else{
      taxi50(420,520,.85,{ev:true});odo50(1450,470,.7,'216,500');
      stampBox('반값 연료 = 달린 거리로 갚는 할부',960,760,c,{s:46,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('먼저 볼 것 · 내 계기판의 한 달 거리',1100,180,{s:34,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('LPG 값 · 보조금 · 대수 = 서울시 · 충전 요금 = 정부 발표 보도 · 기사님 · 차값 = 예시 · 📌 설명란',1000,180,{s:24,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 하루 몇 km 달리세요? 본전은 몇 달?',0,4,{s:40,w:900,c:C.ink,max:1060});});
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
