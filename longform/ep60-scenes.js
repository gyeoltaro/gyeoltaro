/* ════════════════════════════════════════════════════════════════════
   장면 (LF.60 캠핑장 날씨 계산서 — 30면 × 6만 = 만석 하룻밤 180만 · 한 해 남는 돈 2,800만 · 손님 취소 90% 남음 vs 특보 취소 0원
         · 여름 열두 밤 = 몫의 69% · 다섯 밤 취소 매출 −7.5% · 몫 −29% · 태풍 평년 3.4 vs 0 ~ 2 · 옮길 자리 · 약관 · 1박 +5,000원)
   원문: SBS Biz 2025.6.16 (소비자원 327건 · 기상 33.3% · 4천여 곳) · 법제처 생활법령(소비자분쟁해결기준 숙박업 · 특보 종류 · 90% · 7.15 ~ 8.24)
         기상청 보도자료 2026.10.2 (영향 태풍 평년 3.4 · 2023 1 · 2024 2 · 2025 0 · 2026 1) · 데일리안 2026.12.4 (634 → 546만 · 개업 547 → 367)
   예시: 사이트 30 · 1박 6만 · 만석 50밤 · 나머지 3,000만 · 변동비 10% · 고정비 8,000만
   중심 그림: 텐트 30동 판(불 켜짐 · 빈 자리 · 비) · 기상 특보 알림 · 여름 달력 · 막대.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','0','8','0','0','0','0','0','0','−','8','0','0','0','0','0','0','0','='];   // 108000000 − 80000000 = 28,000,000 (0 여섯 개 · 일곱 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPU='#b98cff', CGRY='#8a93a6';
const fmt=v=>Math.round(v).toLocaleString('ko-KR');

/* 텐트 한 동 — st: 'on' 손님 있음(불빛) · 'off' 빈 자리 · 'rain' 특보로 빈 자리 */
function tent60(x,y,s,st='on',o={}){group(x,y,s,0,o.alpha??1,()=>{
  if(st==='off'||st==='rain'){ctx.save();ctx.setLineDash([10,8]);ctx.strokeStyle=st==='rain'?'rgba(111,168,255,.9)':'rgba(255,255,255,.45)';ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(-50,30);ctx.lineTo(0,-45);ctx.lineTo(50,30);ctx.closePath();ctx.stroke();ctx.restore();
    if(st==='rain')text(o.mark||'0',0,8,{f:'D',s:30,c:CBL});return;}
  ctx.fillStyle=o.col||'#e0a43a';ctx.beginPath();ctx.moveTo(-50,30);ctx.lineTo(0,-45);ctx.lineTo(50,30);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.moveTo(0,-45);ctx.lineTo(50,30);ctx.lineTo(0,30);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.moveTo(-14,30);ctx.lineTo(0,2);ctx.lineTo(14,30);ctx.closePath();ctx.fill();});}
/* 텐트 판 (cols × rows) — fn(i) 가 상태를 준다 */
function grid60(x0,y0,cols,rows,dx,dy,s,fn,o={}){for(let i=0;i<cols*rows;i++){const c=i%cols,r=Math.floor(i/cols);tent60(x0+c*dx,y0+r*dy,s,fn(i),{alpha:o.alpha??1});}}
/* 비 */
function rain60(x,y,w,h,k=1){if(k<=0)return;ctx.save();ctx.strokeStyle=`rgba(150,190,255,${.55*Math.min(1,k)})`;ctx.lineWidth=3;
  for(let i=0;i<Math.floor(w*h/5200);i++){const rx=x+((i*97)%w),ph=((T*900+i*137)%h);line(rx,y+ph,rx-10,y+ph+26);}ctx.restore();}
/* 구름 */
function cloud60(x,y,s,col='#59617a',o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=col;for(const [cx,cy,r] of [[-70,10,50],[-10,-20,70],[60,5,55],[0,25,60]]){ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();}});}
/* 특보 알림 상자 */
function alert60(x,y,s,t1,t2,o={}){group(x,y,s,0,o.alpha??1,()=>{panel(-330,-110,660,220,{bg:'rgba(40,10,10,1)',bd:CRED,lw:6});
  ctx.fillStyle=CRED;ctx.beginPath();ctx.moveTo(-250,40);ctx.lineTo(-200,-50);ctx.lineTo(-150,40);ctx.closePath();ctx.fill();text('!',-200,14,{f:'D',s:50,c:'#fff'});
  text(t1,60,-30,{f:'D',s:46,c:'#fff',max:400});text(t2,60,40,{f:'D',s:32,c:'#ffb3b3',max:400});});}
/* 가격표 */
function tag60(x,y,s,str,col,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle=col||'#f4f0e6';ctx.beginPath();ctx.moveTo(-170,-70);ctx.lineTo(120,-70);ctx.lineTo(170,0);ctx.lineTo(120,70);ctx.lineTo(-170,70);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1d2433';ctx.beginPath();ctx.arc(135,0,12,0,7);ctx.fill();text(o.top||'1박',-30,-30,{f:'D',s:26,c:'#59617a',max:230});text(str,-30,22,{f:'D',s:50,c:'#1d2433',max:220});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function hbar60(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function arr60(x1,y,x2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const d=x2>x1?1:-1;line(x1,y,x2-22*d,y);ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x2-30*d,y-18);ctx.lineTo(x2-30*d,y+18);ctx.closePath();ctx.fill();}
/* 세로 막대 (아래에서 위) */
function col60(x,YB,bw,v,HM,col,k,label,o={}){text(label,x,YB+40,{f:'D',s:o.ls||30,c:'#fff',max:o.lm||260});if(o.sub)text(o.sub,x,YB+78,{f:'D',s:24,c:C.dim,max:o.lm||260});
  if(k<=0){text('?',x,YB-70,{f:'D',s:70,c:C.gold});return;}const h=Math.max(6,v*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;rr(x-bw/2,YB-h,bw,h,10);ctx.fill();
  text(o.vt||fmt(v),x,YB-h-30,{f:'D',s:o.vs||40,c:col,alpha:P(k,.4,.3),max:o.lm||260});}
/* 여름 달력: 2026.7.15(수) ~ 8.24(월) 41일, 금 · 토 밤 = 12 */
function summerCal60(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{panel(-420,-300,840,600,{bg:'#f4f0e6',r:20});ctx.fillStyle='#2f8a5b';rr(-420,-300,840,80,20);ctx.fill();ctx.fillRect(-420,-250,840,30);
  text('7월 15일 ~ 8월 24일',0,-258,{f:'D',s:40,c:'#fff'});['일','월','화','수','목','금','토'].forEach((d,i)=>text(d,-330+i*110,-185,{f:'D',s:28,c:i>=5?'#c22':'#59617a'}));
  let n=0;for(let d=0;d<41;d++){const i=d+3,c=i%7,r=Math.floor(i/7),cx=-330+c*110,cy=-130+r*68;const day=d<17?15+d:d-16,lab=(d<17?'7.':'8.')+day;
    const we=c===5||c===6;if(we){n++;const k=P(o.k??1,n*.08,.2);if(k>0){ctx.fillStyle=o.rainAt&&o.rainAt.includes(n)?`rgba(111,168,255,${k})`:`rgba(255,197,49,${k})`;rr(cx-48,cy-26,96,52,10);ctx.fill();}}
    text(lab,cx,cy+2,{f:'D',s:24,c:'#1d2433'});}});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),o2=L('o2'),q2=K('o2',0);
      text('주말마다 꽉 차는 캠핑장',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      const rainy=o2>=0&&T>FR('o2',.45);
      grid60(160,300,6,5,110,110,.8,i=>rainy&&P(T,FR('o2',.45)+i*.03,.1)>0?'rain':'on',{alpha:P(a,0,.3)});
      if(rainy)rain60(100,220,720,600,P(T,FR('o2',.4),.4));
      group(1380,400,1,0,P(a,.3,.3),()=>{panel(-330,-170,660,340,{bg:'rgba(6,13,32,1)',bd:rainy?CRED:CGRN,lw:5});text(rainy?'특보 취소 · 받는 돈':'만석 하룻밤 매출',0,-110,{f:'D',s:40,c:C.dim});
        const s0=q2>=0?'0원':q0>=0?'180만':'?';text(s0,0,10,{f:'D',s:110,c:q2>=0?CRED:q0>=0?CGRN:C.gold});text('사이트 30 × 6만 원',0,110,{f:'D',s:34,c:'#fff'});});
      if(o2>=0)alert60(1380,720,.8,'호우 경보','토요일 아침 · 기상청',{alpha:P(o2,0,.3)});
      srcLine('예시 캠핑장 — 상표 없는 그림 · 사이트 30 × 1박 6만 = 180만 · 특보로 당일 취소하면 계약금 환급 (소비자분쟁해결기준 숙박업 · 예시는 전액 선결제)');
    }else if(T<CT('o5')){
      const o3=L('o3'),q3=K('o3',0),o4=L('o4'),q4=K('o4',0);
      text('같은 빈자리, 다른 값',960,160,{f:'D',s:56,c:C.gold,alpha:P(o3,0,.3)});
      group(500,420,1,0,P(o3,0,.3),()=>{tent60(0,-40,1.6,'off');text('손님 사정 당일 취소',0,90,{f:'D',s:38});text(q3>=0?'90% 남음':'?',0,170,{f:'D',s:70,c:q3>=0?CGRN:C.gold});});
      group(1420,420,1,0,P(o3,.8,.3),()=>{tent60(0,-40,1.6,'rain');rain60(-120,-160,240,200,1);text('특보로 당일 취소',0,90,{f:'D',s:38});text('0원',0,170,{f:'D',s:70,c:CRED});});
      if(o4>=0){rowBox(960,760,1300,'취소된 꽉 찬 밤 다섯 번 · 매출 −7.5%',q4>=0?'남는 돈 −29%':'?',q4>=0?CRED:C.gold,{vs:50,ls:34,h:120,alpha:P(o4,0,.3)});}
      srcLine('성수기 주말 소비자 당일 취소 = 총요금 90% 공제 후 환급 (소비자분쟁해결기준 숙박업 · 법제처 생활법령) · 다섯 밤 계산은 예시 (python3)');
    }else if(T<CT('o6')){
      const o5=L('o5');
      text('꽉 찬 가게일수록, 왜?',960,170,{f:'D',s:64,c:C.gold,alpha:P(o5,0,.3)});
      grid60(260,330,5,4,110,110,.8,()=> 'on',{alpha:P(o5,0,.3)});
      text('?',1320,500,{f:'D',s:300,c:CRED,st:10,alpha:P(o5,.3,.3)});
      if(T>FR('o5',.5))pill('5장에서',1320,790,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.5),.3)});
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('캠핑장 계약 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['두 가지 빈자리','여름 열두 밤','오는 해 · 안 오는 해','옮길 자리','요금에 얹기'].forEach((s,i)=>pill(s,260+i*350,320,{s:30,bg:i===1?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['환불 기준 = 소비자분쟁해결기준','피해 = 소비자원 · 태풍 = 기상청','캠핑장 장부 = 예시'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,i===0?430:i===1?1010:1520,790,{s:27,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('캠핑장 날씨 계산서',960,200,{f:'D',s:110,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('180만 · 90%와 0원 · 여름 열두 밤 · 3.4개 · 옮길 자리 · 5,000원',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    grid60(420,560,4,2,120,120,.9,i=>i===5?'rain':'on',{alpha:P(a,.2,.3)});cloud60(1060,560,.9,'#59617a',{alpha:P(a,.3,.3)});rain60(960,620,220,160,P(a,.3,.3));drawMascot(1500,650,.65,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 예시 캠핑장 ── */
  shop:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6');
    if(s4<0){
      text('예시 캠핑장',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const q0=K('s1',0);
      grid60(140,300,6,5,100,100,.75,i=>q0>=0&&P(T,KT('s1',0)+i*.025,.1)>0?'on':'off',{alpha:P(a,0,.3)});
      text(q0>=0?'사이트 30':'사이트 ?',390,800,{f:'D',s:40,c:q0>=0?'#fff':C.gold,alpha:P(a,0,.3)});
      const q1=K('s1',1);if(q1>=0)tag60(880,330,.8,'6만 원','#f4f0e6',{alpha:P(q1,0,.3)});
      if(s2>=0){const q=K('s2',0);rowBox(1450,330,560,'만석 하룻밤',q>=0?'180만':'?',q>=0?CGRN:C.gold,{vs:52,alpha:P(s2,0,.3)});}
      if(s3>=0){const q=K('s3',0),q1=K('s3',1);
        rowBox(1240,500,980,'꽉 찬 밤 × 50',q>=0?'9,000만':'?',q>=0?CGRN:C.gold,{vs:46,alpha:P(s3,0,.3)});
        rowBox(1240,620,980,'나머지 주말 · 평일',T>FR('s3',.55)?'3,000만':'?',T>FR('s3',.55)?'#fff':C.gold,{vs:46,alpha:P(T,FR('s3',.5),.3)});
        rowBox(1240,760,980,'한 해 매출',q1>=0?'1억 2,000만':'?',q1>=0?CY:C.gold,{vs:56,h:120,alpha:P(T,FR('s3',.7),.3)});}
      srcLine('예시 가정 — 사이트 30 · 1박 6만 · 꽉 찬 밤 50번 (봄 · 여름 · 가을 주말) · 나머지 3,000만 · 상표 없는 그림');
      return;}
    text('한 해 장부 (예시)',960,160,{f:'D',s:56,c:C.gold,alpha:P(s4,0,.3)});
    rowBox(960,300,1300,'한 해 매출','1억 2,000만',CY,{vs:50,alpha:P(s4,0,.3)});
    {const q=K('s4',0);rowBox(960,430,1300,'− 손님 따라 드는 돈 (장작 · 전기 · 소모품 · 카드)',q>=0?'10%':'?',q>=0?CORG:C.gold,{vs:48,ls:30,alpha:P(s4,.3,.3)});}
    if(s5>=0){const q=K('s5',0);rowBox(960,560,1300,'− 손님 없어도 나가는 돈 (임대 · 이자 · 관리인 · 보험)',q>=0?'8,000만':'?',q>=0?CRED:C.gold,{vs:48,ls:30,alpha:P(s5,0,.3)});}
    if(s6>=0){group(960,730,1,0,P(s6,0,.3),()=>{panel(-500,-90,1000,180,{bg:'rgba(6,13,32,1)',bd:CY});text('한 해 남는 돈은?',0,4,{f:'D',s:64});});}
    srcLine('예시 가정 — 변동비 10% · 고정비 8,000만 · 세금 · 사장님 가족 손값은 빼지 않은 몫');
  }},
  /* ── 계산기 ── */
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='108000000 − 80000000 =';bigS='28,000,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('−',' − ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?72:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('1억 2,000만 × 90% − 8,000만',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4');
    if(c2>=0){const q=K('c2',0);rowBox(1320,300,980,'매출 − 10%','1억 800만',CY,{vs:44,alpha:P(c2,0,.3)});rowBox(1320,410,980,'− 고정비','8,000만',CRED,{vs:44,alpha:P(c2,.6,.3)});
      rowBox(1320,540,980,'한 해 남는 돈',q>=0?'2,800만':'?',q>=0?CGRN:C.gold,{vs:58,h:120,alpha:P(c2,1,.3)});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,680,980,'한 달로 나누면',q>=0?'233만':'?',q>=0?'#fff':C.gold,{vs:48,alpha:P(c3,0,.3)});}
    if(c4>=0)stampBox('꽉 찬 밤 50번이 다 열렸을 때',480,560,P(c4,.2,.1)*2,{s:50,c:C.gold,bg:'rgba(40,30,0,.95)'});
    if(c2<0)text('예시 계산 (python3): 120,000,000 × 0.9 − 80,000,000 = 28,000,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 두 가지 빈자리 ── */
  two:{draw(){
    const a=L('t1'),t2=L('t2'),t3=L('t3'),t4=L('t4'),t5=L('t5'),t6=L('t6'),t7=L('t7');
    if(t7>=0){
      text('캠핑장 피해구제 (2020 ~ 2024)',960,160,{f:'D',s:54,c:C.gold,alpha:P(t7,0,.3)});
      const q=K('t7',0),q1=K('t7',1);
      group(520,460,1,0,P(t7,0,.3),()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:CY});text('피해구제 신청',0,-120,{f:'D',s:40,c:C.dim});text(q>=0?'327건':'?',0,10,{f:'D',s:120,c:q>=0?CY:C.gold});text('5년 · 한국소비자원',0,130,{f:'D',s:32,c:'#fff'});});
      const X0=980,WW=760,rows=[['기상변화 · 천재지변',33.3,CBL],['소비자 사유 취소 · 환불 기준',31.2,CGRY],['감염병',19.1,CGRY]];
      text('계약해제 · 위약금 다툼의 이유',X0+WW/2,300,{f:'D',s:34,c:C.dim,alpha:P(t7,.6,.3)});
      rows.forEach(([l,v,col],i)=>{const y=360+i*140,k=i===0?(q1>=0?P(q1,0,.6):0):P(t7,2.5+i*.3,.6);text(l,X0,y,{a:'left',f:'D',s:30,alpha:P(t7,.6,.3),max:WW});
        hbar60(X0,y+24,WW*v/40,56,col,k);if(k>0)text(v+'%',X0+WW*v/40+20,y+54,{a:'left',f:'D',s:40,c:i===0?CBL:'#fff',alpha:P(k,.4,.3)});});
      srcLine('한국소비자원 발표 (SBS Biz 2025.6.16) — 2020 ~ 2024 캠핑장 피해구제 327건 · 계약해제 · 위약금 55.9% · 그중 기상변화 · 천재지변 33.3%');
      return;}
    text('토요일 밤, 비어 있는 사이트 하나',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    group(500,430,1,0,P(a,0,.3),()=>{tent60(0,-60,1.8,'off');text('손님 사정 · 당일 취소',0,90,{f:'D',s:40});
      if(t2>=0){const q=K('t2',0);text(q>=0?'총요금 90% 공제':'?',0,170,{f:'D',s:48,c:q>=0?CY:C.gold,alpha:P(t2,0,.3)});}
      if(t3>=0){const q=K('t3',0);text(q>=0?'가게에 5만 4,000원':'?',0,250,{f:'D',s:54,c:q>=0?CGRN:C.gold,alpha:P(t3,0,.3)});text('30면이면 162만',0,330,{f:'D',s:38,c:'#fff',alpha:P(t3,1.5,.3)});}});
    if(t4>=0){group(1420,430,1,0,P(t4,0,.3),()=>{tent60(0,-60,1.8,'rain');rain60(-160,-200,320,240,1);text('특보로 · 당일 취소',0,90,{f:'D',s:40});
        const q=K('t4',0);if(q>=0)text('강풍 · 호우 · 태풍 주의보 · 경보',0,170,{f:'D',s:34,c:CBL,alpha:P(q,0,.3),max:560});
        if(t5>=0){const q5=K('t5',0);text(q5>=0?'가게에 0원':'?',0,250,{f:'D',s:60,c:q5>=0?CRED:C.gold,alpha:P(t5,0,.3)});}});}
    if(t6>=0){const q=T-KE('t6',.8);if(q>=0)stampBox('날씨 위험 = 가게 몫',960,780,q-.05,{s:56,c:CRED,bg:'rgba(40,10,10,1)'});}
    srcLine('소비자분쟁해결기준 숙박업 (법제처 생활법령) — 성수기 주말 당일 취소 90% 공제 · 기상청 주의보 · 경보로 이동 · 이용 불가 → 숙박 당일 취소 계약금 환급');
  }},
  /* ── 여름 열두 밤 ── */
  summer:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6'),m7=L('m7');
    if(m6<0){
      text(m2<0?'날씨가 빼앗는 밤은 언제?':'여름 성수기 41일 · 금 · 토 밤',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
      if(m2<0){cloud60(960,480,1.6,'#59617a',{alpha:P(a,.2,.3)});rain60(760,560,400,260,P(a,.4,.3));return;}
      const q2=K('m2',0);
      summerCal60(560,520,.95,{alpha:P(m2,0,.3),k:q2>=0?T-KT('m2',0):0,rainAt:m5>=0?[3,4,7,8,10].filter((n,i)=>P(m5,i*.25,.2)>0):[]});
      const X=1420;
      if(q2>=0)rowBox(X,300,700,'금 · 토 밤',q2>=0?'12밤':'?',CY,{vs:56,alpha:P(q2,0,.3)});
      if(m3>=0){const q=K('m3',0);rowBox(X,430,700,'다 차면 매출','2,160만',CY,{vs:46,alpha:P(m3,0,.3)});rowBox(X,560,700,'− 10% = 남는 몫',q>=0?'1,944만':'?',q>=0?CGRN:C.gold,{vs:50,alpha:P(m3,.4,.3)});}
      if(m4>=0){const q=K('m4',0);rowBox(X,700,700,'한 해 2,800만 중',q>=0?'69%':'?',q>=0?CRED:C.gold,{vs:64,h:130,alpha:P(m4,0,.3)});}
      if(m5>=0){const q=K('m5',0);if(q>=0)stampBox('가장 비싼 밤 = 장마 · 태풍 철',560,520,q-.05,{s:48,c:CBL,bg:'rgba(10,20,40,1)'});}
      srcLine('여름시즌 7.15 ~ 8.24 · 주말 = 금 · 토 숙박 (생활법령 숙박업 기준 · 성수기는 약관 기간을 따른다) · 2026년 달력 · 1,944 나누기 2,800 = 69% (예시)');
      return;}
    text('꽉 찬 밤 다섯 번이 취소되면',960,160,{f:'D',s:56,c:C.gold,alpha:P(m6,0,.3)});
    grid60(140,300,6,5,100,100,.75,i=>'rain',{alpha:P(m6,0,.3)});rain60(80,220,640,560,P(m6,0,.3));text('× 다섯 밤 = 900만',390,800,{f:'D',s:40,c:CBL,alpha:P(m6,.3,.3)});
    rowBox(1340,320,900,'매출 1억 2,000만 →','1억 1,100만',CY,{vs:46,alpha:P(m6,.5,.3)});text('−7.5%',1340,400,{f:'D',s:44,c:CY,alpha:P(m6,1,.3)});
    if(m7>=0){const q=K('m7',0);rowBox(1340,520,900,'손님 몫 비용 아낌','+ 90만',CGRN,{vs:44,alpha:P(m7,0,.3)});rowBox(1340,650,900,'남는 돈 2,800만 →',q>=0?'1,990만':'?',q>=0?CRED:C.gold,{vs:54,h:120,alpha:P(m7,.3,.3)});
      if(q>=0)stampBox('−29%',1340,790,q-.05,{s:60,c:CRED,bg:'rgba(40,10,10,1)'});}
    srcLine('예시 계산 (python3) — 180만 × 5 = 900만 · 2,800 − 900 × 0.9 = 1,990 · 1 − 1,990 나누기 2,800 = 28.9%');
  }},
  /* ── 태풍이 오는 해, 안 오는 해 (어두운 장) ── */
  year:{draw(){
    const a=L('y1'),y2=L('y2'),y3=L('y3'),y4=L('y4'),y5=L('y5'),y6=L('y6'),y7=L('y7');
    if(y5<0){
      text('우리나라에 영향을 준 태풍 수',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
      if(y2<0){cloud60(960,480,1.4,'#3b4252',{alpha:P(a,.2,.3)});text('?',960,500,{f:'D',s:200,c:C.gold,alpha:P(a,.4,.3)});return;}
      const YB=720,HM=110,q2=K('y2',0),q3=K('y3',0);
      ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(220,YB,1700,YB);
      col60(360,YB,170,3.4,HM,CGRY,q2>=0?P(q2,0,.5):0,'평년',{vt:'3.4개',lm:240});
      const ys=[['2023년',1],['2024년',2],['2025년',0],['2026년',1]];
      ys.forEach(([l,v],i)=>{const x=700+i*290;const k=y3<0?0:i<2?P(y3,i*.9,.5):i===2?(q3>=0?P(q3,0,.5):0):P(T,FR('y3',.75),.5);
        if(v===0&&k>0){text(l,x,YB+40,{f:'D',s:30});text('0개',x,YB-60,{f:'D',s:56,c:CRED,alpha:P(k,0,.3)});}
        else col60(x,YB,170,v,HM,i===3?CPU:CBL,k,l,{vt:v+'개',lm:240,sub:i===3?'9월까지':''});});
      if(y4>=0)pill('영향 태풍 = 우리나라 특보 구역에 태풍특보가 나온 태풍 · 우리 동네 비와는 다름',1150,280,{s:28,bg:'rgba(255,255,255,.92)',alpha:P(y4,0,.3)});
      srcLine('기상청 보도자료 2026.10.2 (9월 기후특성) — 영향 태풍 평년 3.4개 · 2023년 1 · 2024년 2 · 2025년 0 · 2026년 9월까지 1');
      return;}
    text('취소된 꽉 찬 밤 수에 따라 · 한 해 남는 돈',960,160,{f:'D',s:52,c:C.gold,alpha:P(y5,0,.3),max:1800});
    const YB=720,HM=.16,bars=[[0,2800],[2,2476],[5,1990],[10,1180]];
    ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(220,YB,1700,YB);
    bars.forEach(([n,v],i)=>{const x=380+i*300;const k=i<3?P(y5,i*.9,.5):(K('y5',0)>=0?P(K('y5',0),0,.5):0);col60(x,YB,180,v,HM,i===0?CGRN:i===3?CRED:CY,k,n+'밤',{vt:fmt(v)+'만',lm:260});});
    if(y6>=0){const q=K('y6',0);group(1560,YB,1,0,P(y6,0,.3),()=>{text('17.3밤',0,40,{f:'D',s:30});text(q>=0?'0원':'?',0,-60,{f:'D',s:56,c:q>=0?CRED:C.gold});});}
    if(y7>=0){const q=T-KE('y7',.75);if(q>=0)stampBox('날씨는 한 해씩 온다',1320,300,q-.05,{s:52,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 (python3) — 2,800 − 180 × 밤 수 × 0.9 · 본전 = 2,800 나누기 162 = 17.3밤');
  }},
  /* ── 옮길 자리가 없다 ── */
  move:{draw(){
    const a=L('v1'),v2=L('v2'),v3=L('v3'),v4=L('v4'),v5=L('v5'),v6=L('v6'),v7=L('v7');
    if(v5<0){
      text('다른 주말로 옮기면?',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const half=v3>=0;
      group(500,450,1,0,P(a,0,.3),()=>{text('특보 주말',0,-230,{f:'D',s:36,c:CBL});grid60(-250,-150,6,3,100,100,.7,()=> 'rain');rain60(-300,-210,600,320,1);});
      group(1420,450,1,0,P(a,.3,.3),()=>{text(half?'빈자리 넉넉한 다음 주말':'다음 주말',0,-230,{f:'D',s:36});
        grid60(-250,-150,6,3,100,100,.7,i=>half?(i%2?'off':'on'):'on');});
      const k=P(a,.8,.8);if(k>0)arr60(820,450,1080,half?CGRN:CY,10);
      if(v2>=0&&!half){const q=K('v2',0);if(q>=0)stampBox('옮길 자리가 없다',1420,720,q-.05,{s:52,c:CRED,bg:'rgba(40,10,10,1)'});}
      if(half){const q=K('v3',0);rowBox(960,740,1200,'다섯 밤의 손해 810만 →',q>=0?'405만':'?',q>=0?CGRN:C.gold,{vs:54,h:120,alpha:P(v3,0,.3)});}
      if(v4>=0){const q=T-KE('v4',.8);if(q>=0)stampBox('"주말엔 자리가 없다" = 날씨 앞의 약점',960,610,q-.05,{s:40,c:C.gold,bg:'rgba(40,30,0,1)'});}
      srcLine('예시 계산 — 꽉 찬 주말이면 옮겨 올 자리 0 · 빈자리가 넉넉하면 취소 손님 절반이 옮겨 온다고 두면 810 나누기 2 = 405만');
      return;}
    text(v6<0?'빈자리 많은 캠핑장이 늘고 있다':'캠핑 이용자 · 새로 연 캠핑장',960,160,{f:'D',s:54,c:C.gold,alpha:P(v5,0,.3)});
    if(v6<0){grid60(460,340,10,3,110,110,.8,i=>i%3===0?'on':'off',{alpha:P(v5,0,.3)});return;}
    const YB=720,q6=K('v6',0),q7=K('v7',0);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(160,YB,1760,YB);
    col60(330,YB,170,634,.6,CGRY,P(v6,0,.5),'2023년',{vt:'634만',sub:'이용자',lm:240});col60(580,YB,170,546,.6,CRED,q6>=0?P(q6,0,.5):0,'2024년',{vt:'546만',sub:'−13.9%',lm:240});
    if(v7>=0){col60(1060,YB,170,547,.6,CGRY,P(v7,0,.5),'2022년',{vt:'547곳',sub:'새로 연 곳',lm:240});col60(1310,YB,170,367,.6,CORG,q7>=0?P(q7,0,.5):0,'2025년',{vt:'367곳',sub:'−32.9%',lm:240});
      text('폐업 해마다 49 ~ 75곳',1600,600,{f:'D',s:30,c:C.dim,alpha:P(v7,1.5,.3),max:300});}
    srcLine('데일리안 2026.12.4 — 한국관광공사 캠핑이용자 실태조사 634만 (2023) → 546만 (2024) · 신규 개업 547 (2022) → 367 (2025) · 폐업 해마다 49 ~ 75곳');
  }},
  /* ── 약관으로 막으면 ── */
  rule:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6');
    if(r4<0){
      text('날씨 취소에도 위약금을 받는다면?',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
      group(560,480,1,0,P(a,0,.3),()=>{panel(-330,-260,660,520,{bg:'#f4f0e6',r:16});text('이용 약관',0,-200,{f:'D',s:44,c:'#24427a'});
        ['당일 취소 불가','날씨 · 천재지변 = 위약금'].forEach((s,i)=>{text(s,0,-90+i*90,{f:'D',s:40,c:i===1?'#c22':'#1d2433',max:600});});
        ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=3;for(let i=0;i<4;i++)line(-260,100+i*36,260,100+i*36);});
      if(r2>=0){const q=K('r2',0);pill(q>=0?'해제 기준 없음 · 위약금':'?',1380,330,{s:38,bg:'rgba(255,77,77,.95)',alpha:P(r2,0,.3)});}
      if(r3>=0){group(1380,600,1,0,P(r3,0,.3),()=>{panel(-420,-170,840,340,{bg:'rgba(6,13,32,1)',bd:CRED});text('한 손님 · 6만 원 결제',0,-100,{f:'D',s:38});
          text('이용 당일 태풍',0,-20,{f:'D',s:42,c:CBL});const q=K('r3',0);text(q>=0?'"당일 취소는 안 된다"':'?',0,80,{f:'D',s:46,c:q>=0?CRED:C.gold,max:780});});}
      srcLine('한국소비자원 사례 (SBS Biz 2025.6.16) — 강풍 · 폭우 해제 기준이 없거나 위약금 부과 · 6만 원 결제 손님 당일 태풍에도 당일 취소 · 환급 거부');
      return;}
    text('소비자분쟁해결기준은',960,160,{f:'D',s:56,c:C.gold,alpha:P(r4,0,.3)});
    {const q=K('r4',0);group(560,420,1,0,P(r4,0,.3),()=>{text('⚖️',0,-40,{s:180});text(q>=0?'권고 기준':'?',0,130,{f:'D',s:64,c:q>=0?CY:C.gold});text('한쪽이 받아들이지 않으면 조정 불성립',0,210,{f:'D',s:30,c:C.dim,max:640});});}
    if(r5>=0){const q=K('r5',0);group(1380,420,1,0,P(r5,0,.3),()=>{panel(-420,-200,840,400,{bg:'rgba(6,13,32,1)',bd:CY});text('소비자원 · 한국관광공사',0,-120,{f:'D',s:38,c:C.dim});
        text('전국 4천여 곳 캠핑장에',0,-30,{f:'D',s:48});text('기준 배포',0,50,{f:'D',s:48});text(q>=0?'다툼의 잣대':'?',0,140,{f:'D',s:52,c:q>=0?CY:C.gold});});}
    if(r6>=0){const q=K('r6',0);if(q>=0)stampBox('날씨 위험을 손님에게 넘기는 길은 좁다',960,760,q-.05,{s:44,c:CRED,bg:'rgba(40,10,10,1)'});}
    srcLine('생활법령 — 소비자분쟁해결기준은 합의 · 권고의 기준 (일방이 수락하지 않으면 조정 불성립) · 소비자원 · 관광공사 4천여 캠핑장 배포 (SBS Biz)');
  }},
  /* ── 요금에 얹으면 ── */
  price:{draw(){
    const a=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5'),p6=L('p6'),p7=L('p7');
    if(p6<0){
      text('날씨 위험을 값에 넣으면',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      tag60(420,360,1.1,'6만 원','#f4f0e6',{alpha:P(a,.2,.3)});
      if(p2>=0){const q=K('p2',0);rowBox(420,560,640,'한 해 파는 1박',q>=0?'2,000박':'?',q>=0?'#fff':C.gold,{vs:48,alpha:P(p2,0,.3)});text('꽉 찬 50밤 × 30면 + 나머지 3,000만 나누기 6만',420,640,{s:24,w:700,c:C.dim,alpha:P(p2,.6,.3),max:620});}
      if(p3>=0){const q=K('p3',0);arr60(780,360,980,CY,10);tag60(1250,360,1.1,q>=0?'6만 5,000원':'?',q>=0?'#FFD23F':'#f4f0e6',{alpha:P(p3,0,.3),top:'1박 + 5,000원'});}
      const YB=820,HM=.1;
      if(p4>=0){const q=K('p4',0);
        rowBox(1250,560,820,'다섯 밤 취소된 해',q>=0?'2,822만':'?',q>=0?CGRN:C.gold,{vs:50,alpha:P(p4,0,.3)});text('원래 계획 2,800만',1250,640,{f:'D',s:30,c:C.dim,alpha:P(p4,.4,.3)});}
      if(p5>=0){const q=K('p5',0);rowBox(1250,740,820,'열 밤 취소된 해',q>=0?'1,945만':'?',q>=0?CRED:C.gold,{vs:50,alpha:P(p5,0,.3)});}
      srcLine('예시 계산 (python3) — 열린 밤만 5,000원 더 받음: 다섯 밤 해 1,990 + 1,850박 × 0.5 × 0.9 = 2,822 · 열 밤 해 1,180 + 1,700박 × 0.5 × 0.9 = 1,945');
      return;}
    if(p7<0){
      text('값을 올리면 손님은?',960,160,{f:'D',s:56,c:C.gold,alpha:P(p6,0,.3)});
      group(960,450,1,0,P(p6,0,.3),()=>{ctx.fillStyle='#fff';rr(-640,-150,1280,300,30);ctx.fill();ctx.beginPath();ctx.moveTo(-200,150);ctx.lineTo(-240,210);ctx.lineTo(-130,150);ctx.fill();
        text('"1박 3만 ~ 4만 원이 7만 ~ 8만 원대로…',0,-50,{f:'D',s:44,c:C.ink,max:1200});text('그 돈이면 근교 숙소가 낫겠다"',0,40,{f:'D',s:44,c:C.ink,max:1200});});
      text('기사 속 한 이용자 말',960,700,{f:'D',s:34,c:C.dim,alpha:P(p6,.5,.3)});
      srcLine('데일리안 2026.12.4 — 이용자 인터뷰 (한 사람의 말 · 평균 요금 통계 아님)');
      return;}
    text('값은 평균 해를, 나쁜 해는',960,160,{f:'D',s:56,c:C.gold,alpha:P(p7,0,.3)});
    const YB=700,HM=.11,bars=[['0밤 해',3700,CGRN],['다섯 밤 해',2822,CY],['열 밤 해',1945,CRED]];
    ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(220,YB,1150,YB);
    bars.forEach(([l,v,col],i)=>col60(380+i*300,YB,180,v,HM,col,P(p7,i*.4,.5),l,{vt:fmt(v)+'만',lm:270}));
    const q=K('p7',0);group(1480,440,1,0,q>=0?P(q,0,.3):0,()=>{ctx.fillStyle='#2f8a5b';rr(-220,-150,440,300,24);ctx.fill();ctx.fillStyle='#f4f0e6';rr(-180,-110,360,90,12);ctx.fill();text('날씨 통장',0,-62,{f:'D',s:46,c:'#1d2433'});
      text('좋은 해 몫을',0,40,{f:'D',s:38,c:'#fff'});text('떼어 둔다',0,100,{f:'D',s:38,c:'#fff'});});
    srcLine('예시 계산 — 1박 6만 5,000원 · 0밤 해 2,800 + 2,000박 × 0.5 × 0.9 = 3,700만 · 좋은 해 900만이 나쁜 해 몫');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5');
    text('고정비가 다르면 · 같은 다섯 밤',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    const X0=420,WW=1200,MX=4800,rows=[['고정비 6,000만',4800,3990,'−17%',CGRN,k2,K('k2',0)],['기준 8,000만',2800,1990,'−29%',CY,a,0],['고정비 9,000만',1800,990,'−45%',CRED,k3,K('k3',0)]];
    rows.forEach(([l,v0,v1,pc,col,t0,q],i)=>{if(t0<0)return;const y=300+i*170;text(l,X0-30,y+40,{a:'right',f:'D',s:32,alpha:P(t0,0,.3),max:360});
      ctx.fillStyle='rgba(255,255,255,.12)';rr(X0,y,WW*v0/MX,40,8);ctx.fill();text('원래 '+fmt(v0)+'만',X0+WW*v0/MX+16,y+22,{a:'left',f:'D',s:26,c:C.dim,alpha:P(t0,0,.3)});
      const k=i===1?P(a,.5,.5):(q>=0?P(q,0,.5):0);hbar60(X0,y+50,WW*v1/MX,48,col,k);if(k>0)text(fmt(v1)+'만 '+pc,X0+WW*v1/MX+16,y+76,{a:'left',f:'D',s:36,c:col,alpha:P(k,.4,.3)});});
    if(k4>=0)pill('땅을 빌리고 대출로 지은 캠핑장일수록 날씨에 약하다',960,800-20,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(k4,0,.3)});
    if(k5>=0){ctx.fillStyle=`rgba(6,13,32,${P(k5,0,.3)})`;ctx.fillRect(560,720,800,120);stampBox('요금 · 꽉 찬 밤 · 고정비 = 예시',960,780,P(k5,0,.2)*2,{s:44,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 (python3) — 매출 1억 2,000만 · 변동비 10% · 다섯 밤 취소 = 몫 −810만: 4,800 → 3,990 · 2,800 → 1,990 · 1,800 → 990');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('계약 전에 볼 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','꽉 찬 밤 수','한 해 만석 밤 · 그중 여름','오늘: 50밤 · 여름 12밤'],['q3','여름 몫','한 해 남는 돈 중 성수기 %','오늘: 69%'],['q4','본전 밤 수','몇 밤 취소되면 0원','오늘: 17.3밤'],
      ['q5','환불 약관','날씨 취소를 기준에 맞게','오늘: 특보 당일 = 계약금 환급'],['q6','날씨 통장','좋은 해 몫을 떼어 두는지','오늘: 0밤 해 +900만']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('사이트 20 · 1박 5만 · 꽉 찬 밤 네 번 날씨 취소 · 손님 몫 비용 10% (예시)',0,-250,{f:'D',s:34,max:1540});
      text('남는 돈은 얼마 줄까?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('20 × 5만 × 4 = 400만',0,-60,{f:'D',s:40,alpha:P(b,0,.3),max:1540});text('400만 × 90%',0,10,{f:'D',s:40,alpha:P(b,1.4,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('매출 −400만',-360,150,{f:'D',s:80,c:CY,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('몫 −360만',380,150,{f:'D',s:80,c:CRED,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('캠핑장 날씨 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      grid60(160,330,4,2,110,110,.75,()=> 'on',{alpha:P(a,0,.3)});grid60(160,640,4,2,110,110,.75,()=> 'rain',{alpha:P(a,.2,.3)});rain60(100,560,460,240,P(a,.2,.3));
      const b=L('e2'),b2=L('e3'),b3=L('e3b');
      const rows=[['한 해 남는 돈 (여름 열두 밤이 69%)','2,800만',CGRN,b,.2],['특보 취소 밤 = 받는 돈','0원',CRED,b2,.2],['다섯 밤 사라지면 · 매출 −7.5%','몫 −29%',CRED,b2,2.5],['값에 얹으면 · 평균 해만','나쁜 해는 통장',CY,b3,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:32,vs:42});});
    }else{
      grid60(510,330,10,3,100,100,.75,i=>i===12||i===13?'rain':'on');rain60(700,240,260,240,1);
      stampBox('운이 아니라 · 장부에 미리 적을 비용',960,770,c,{s:46,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('e5');if(e>=0&&L('e6')<0)pill('환불 기준 · 피해 · 태풍 = 공개 자료 · 장부 = 예시 · 창업 권유 아님 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e6');if(f>=0&&L('e7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 비로 캠핑 취소해 보셨나요? 얼마 돌려받았나요?',0,4,{s:36,w:900,c:C.ink,max:1060});});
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
