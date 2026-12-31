/* ════════════════════════════════════════════════════════════════════
   장면 (LF.68 적자 가게 임대차 계산서 — 신촌·이대 소규모 상가 공실률 15.1%(2025 4분기) · 대현동 2026 상반기 폐업 26 · 인허가 17
         · 2024 폐업 신고 100만 8,282명 · 사업 부진 50만 6,198명
         · 예시 옷가게 보증금 3,000만 · 월세 300만 · 남은 계약 15개월 · 매출 900 − 옷값 400 − 알바 170 − 관리비 등 150 = 180 · 한 달 −120
         · 열면 −1,800만 · 닫으면 −4,500만 · 차이 2,700만 · 닫고 최저시급 209시간 215만 6,880 → 한 달 −84만 3,120 · 15개월 535만 덜 잃음 · 문턱 180만 = 174시간
         · 묵시적 갱신(6 ~ 1개월 전 통지 없으면 1년) → 언제든 통고 · 3개월 → 360만 vs 900만 · 서울 9억(월세 × 100) · 갱신 요구 10년 · 집합 제한 해지권 · 3기 연체
         · 넘기기 석 달 1,440만 · 여섯 달 1,080만 · 아홉 달 720만 · 원상복구 평균 333만 · 권리금 보호 만료 6개월 전부터
         · 손잡이 몫 250 · 100 · 매출 −10% 130 · 여는 게 손해인 매출 576만 · 6개월 남음 720 vs 1,800)
   원문: 데일리안 2026.2.10 · 한국경제 2026.8.29 · 법제처 생활법령 '상가건물 임대차' · 중기중앙회 2026 폐업 소상공인 경영실태조사
   예시: 가게 숫자 전부 (매출 · 옷값 · 알바 · 관리비 · 월세 · 보증금 · 남은 달 · 사장님 시간)
   중심 그림: 골목 상가 일곱 칸(한 칸 '임대') · 옷가게(옷걸이 · 차양 · 셔터) · 15칸 달력 띠 · 계약서 · 통고 봉투 · 다음 임차인.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','8','0','−','3','0','0','='];   // 180 − 300 = −120 (만 원)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CGRY='#8a93a6';
function fmw(v){return Math.round(v).toLocaleString('ko-KR');}

/* 옷가게 — 차양 · 간판 · 쇼윈도(옷걸이와 옷) · 문. o.dark = 셔터 내림 + '임대' */
function shop68(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#2a2f3f';rr(-260,-170,520,330,10);ctx.fill();
  ctx.fillStyle='#1b2030';rr(-240,-250,480,64,12);ctx.fill();ctx.strokeStyle=o.dark?'#555c6e':'#ff8fb1';ctx.lineWidth=4;rr(-240,-250,480,64,12);ctx.stroke();
  text(o.name||'골목 옷가게',0,-217,{f:'D',s:40,c:o.dark?'#8a90a0':'#ffd0e0',max:440});
  for(let i=0;i<8;i++){ctx.fillStyle=o.dark?(i%2?'#4a4f5e':'#3a3f4e'):(i%2?'#fff':'#e8577e');ctx.beginPath();ctx.moveTo(-260+i*65,-176);ctx.lineTo(-260+(i+1)*65,-176);ctx.lineTo(-260+(i+1)*65-6,-136);ctx.lineTo(-260+i*65+6,-136);ctx.closePath();ctx.fill();}
  if(!o.dark){const g=ctx.createLinearGradient(0,-120,0,120);g.addColorStop(0,'rgba(255,236,190,.95)');g.addColorStop(1,'rgba(255,214,150,.85)');ctx.fillStyle=g;}else ctx.fillStyle='#151a26';
  rr(-235,-120,300,250,6);ctx.fill();
  if(!o.dark){ctx.strokeStyle='#6b5a3a';ctx.lineWidth=5;line(-215,-90,45,-90);
    const cols=['#e8577e','#6FA8FF','#35E08A','#FFC531','#b98cff'];
    for(let i=0;i<5;i++){const cx=-190+i*52;ctx.strokeStyle='#6b5a3a';ctx.lineWidth=3;line(cx,-90,cx,-78);ctx.fillStyle=cols[i];ctx.beginPath();ctx.moveTo(cx-22,-74);ctx.lineTo(cx+22,-74);ctx.lineTo(cx+26,10);ctx.lineTo(cx-26,10);ctx.closePath();ctx.fill();}
    }
  else{ctx.strokeStyle='#2a3142';ctx.lineWidth=4;for(let i=0;i<10;i++)line(-235,-110+i*24,65,-110+i*24);
    ctx.fillStyle='#f4f1e8';rr(-150,-40,130,90,6);ctx.fill();text('임대',-85,-14,{f:'D',s:34,c:'#c0242c'});text('문의',-85,24,{f:'D',s:26,c:'#333'});}
  ctx.fillStyle='#0f1420';rr(95,-110,140,270,6);ctx.fill();
  ctx.fillStyle=o.dark?'#1e2433':'rgba(255,225,160,.8)';rr(108,-96,114,120,4);ctx.fill();
  if(o.label)text(o.label,0,210,{f:'D',s:o.ls||40,c:o.lc||'#fff',max:620});});}
/* 골목 상가 n칸 — dark: 불 꺼진 칸 번호 목록 */
function street68(x,y,s,dark=[3],o={}){group(x,y,s,0,o.alpha??1,()=>{const n=o.n||7,w=220,g=16,X0=-(n*w+(n-1)*g)/2;
  ctx.fillStyle='#232838';ctx.fillRect(X0-40,120,n*(w+g)+60,26);
  for(let i=0;i<n;i++){const x0=X0+i*(w+g),d=dark.includes(i),k=o.k==null?1:P(o.k,i*.08,.25);if(k<=0)continue;
    ctx.save();ctx.globalAlpha*=k;
    ctx.fillStyle='#2a2f3f';rr(x0,-130,w,250,8);ctx.fill();
    ctx.fillStyle=d?'#3a3f4e':['#e8577e','#6FA8FF','#35E08A','#FFC531','#b98cff','#ff8a3d','#6fd6e8'][i%7];rr(x0+10,-120,w-20,34,6);ctx.fill();
    ctx.fillStyle=d?'#141924':'rgba(255,226,170,.85)';rr(x0+16,-72,w-32,170,6);ctx.fill();
    if(d){ctx.strokeStyle='#283044';ctx.lineWidth=3;for(let j=0;j<7;j++)line(x0+16,-62+j*24,x0+w-16,-62+j*24);ctx.fillStyle='#f4f1e8';rr(x0+w/2-50,-24,100,64,5);ctx.fill();text('임대',x0+w/2,8,{f:'D',s:30,c:'#c0242c'});}
    else if(o.ghost&&o.ghost.includes(i)){ctx.fillStyle='rgba(20,20,30,.25)';rr(x0+16,-72,w-32,170,6);ctx.fill();}
    ctx.restore();}});}
/* 15칸 달력 띠 — fn(i) → [색, 글자] */
function strip68(x,y,cell,n,fn,o={}){for(let i=0;i<n;i++){const r=fn(i);if(!r)continue;const [col,lab,al]=r;ctx.save();ctx.globalAlpha*=(al??1);ctx.fillStyle=col;rr(x+i*cell,y,cell-8,o.h||70,8);ctx.fill();ctx.restore();
  if(lab)text(lab,x+i*cell+(cell-8)/2,y+(o.h||70)/2+2,{f:'D',s:o.s||24,c:o.tc||'#fff',max:cell-14,alpha:al??1});}}
/* 계약서 */
function contract68(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle='#f4f1e8';rr(-200,-260,400,520,12);ctx.fill();
  text('상가 임대차 계약서',0,-210,{f:'D',s:36,c:'#222',max:360});ctx.fillStyle='#c9c3b2';for(let i=0;i<7;i++)rr(-160,-150+i*44,i%3===2?220:320,14,6),ctx.fill();
  const rows=o.rows||[['월세','300만 원'],['남은 기간','15개월']];rows.forEach(([a,b],i)=>{text(a,-160,160+i*50,{a:'left',f:'D',s:30,c:'#333'});text(b,160,160+i*50,{a:'right',f:'D',s:32,c:'#c0242c'});});
  ctx.strokeStyle='#c0242c';ctx.lineWidth=5;ctx.beginPath();ctx.arc(130,-40,36,0,7);ctx.stroke();text('인',130,-38,{f:'D',s:32,c:'#c0242c'});});}
/* 사람(다음 임차인) */
function person68(x,y,s,col='#6FA8FF',o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(0,-70,30,0,7);ctx.fill();ctx.fillStyle=col;rr(-40,-34,80,110,26);ctx.fill();if(o.label)text(o.label,0,110,{f:'D',s:30,c:'#fff',max:260});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.56});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.4});});}
function hbar68(x,y,len,h,col,k=1,o={}){if(k<=0)return;const ww=len*E.out(Math.min(1,k));ctx.fillStyle=col;rr(x,y,Math.max(4,ww),h,10);ctx.fill();if(o.l&&k>.6)text(o.l,x+ww+20,y+h/2+2,{a:'left',f:'D',s:o.s||38,c:o.lc||col,max:o.max||500});}
function arr68(x1,y1,x2,y2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const a=Math.atan2(y2-y1,x2-x1);line(x1,y1,x2-22*Math.cos(a),y2-22*Math.sin(a));ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-30*Math.cos(a)+18*Math.sin(a),y2-30*Math.sin(a)-18*Math.cos(a));ctx.lineTo(x2-30*Math.cos(a)-18*Math.sin(a),y2-30*Math.sin(a)+18*Math.cos(a));ctx.closePath();ctx.fill();}
/* 만 원짜리 900장 막대: 옷값 · 알바 · 관리비 · 남는 몫 (1장 = u px) */
function bills68(x,y,u,k=1,o={}){const seg=[[400,'#8a5a3a','옷값 400장'],[170,'#6a4fb0','알바 170장'],[150,CGRY,'관리비 150장'],[180,CGRN,'남은 180장']];let cx=x;const h=o.h||90;
  seg.forEach(([v,col,l],i)=>{const kk=P(k,i*.25,.35);if(kk<=0){cx+=v*u;return;}const ww=v*u*E.out(kk);ctx.fillStyle=col;rr(cx,y,Math.max(4,ww-4),h,10);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=2;for(let t=cx+20;t<cx+ww-8;t+=20)line(t,y+6,t,y+h-6);
    if(kk>.6)text(l,cx+v*u/2,y+h/2+2,{f:'D',s:28,c:i===3?C.ink:'#fff',max:v*u-14});cx+=v*u;});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1');
      text('서울 이대 앞 골목 · 작은 상가',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      street68(960,450,.95,[3],{k:a,ghost:[1,5]});
      if(T>FR('o1',.35))pill('일곱 곳 중 한 곳꼴로 빈 가게 (공실률 15.1%)',960,680,{s:40,alpha:P(T,FR('o1',.35),.3)});
      if(T>FR('o1',.72))text('불만 켜진 가게도 많다',960,780,{f:'D',s:52,c:'#ffd0a0',alpha:P(T,FR('o1',.72),.3)});
      srcLine('데일리안 2026.2.10 — 한국부동산원: 2025년 4분기 신촌·이대 소규모 상가 공실률 15.1% (서울 평균의 세 배에 가까움)');
    }else if(T<CT('o4')){
      const o2=L('o2'),o3=L('o3'),q0=K('o2',0),q1=K('o3',0);
      if(o3<0){
        text('예시 옷가게',960,170,{f:'D',s:58,c:C.gold,alpha:P(o2,0,.3)});
        shop68(600,500,1,{alpha:P(o2,0,.3)});
        group(1380,470,1,0,P(o2,.3,.3),()=>{panel(-340,-150,680,300,{bd:CRED,bg:'rgba(40,10,10,1)'});text('문을 열면 한 달',0,-70,{f:'D',s:46});text(q0>=0?'−120만 원':'?',0,40,{f:'D',s:96,c:q0>=0?CRED:C.gold});});
        if(T>FR('o2',.75))stampBox('그래도 안 닫는다',1380,730,T-FR('o2',.75),{s:52,c:C.gold,bg:'rgba(40,30,0,1)'});
        srcLine('예시 가정 — 보증금 3,000만 · 월세 300만 · 월 매출 900만 · 옷값 400 · 알바 170 · 관리비 · 공과금 · 카드 수수료 150');
      }else{
        text('남은 계약 15개월 동안',960,170,{f:'D',s:58,c:C.gold,alpha:P(o3,0,.3)});
        group(560,480,1,0,P(o3,0,.3),()=>{panel(-380,-200,760,400,{bd:'#ffb86b',bg:'rgba(40,26,6,1)'});shop68(0,-60,.45,{});text('열어 두면',0,80,{f:'D',s:48});text('−1,800만 원',0,150,{f:'D',s:66,c:'#ffb86b'});});
        if(T>FR('o3',.55))group(1360,480,1,0,P(T,FR('o3',.55),.3),()=>{panel(-380,-200,760,400,{bd:CRED,bg:'rgba(40,10,10,1)'});shop68(0,-60,.45,{dark:true});text('닫으면',0,80,{f:'D',s:48});text(q1>=0?'−4,500만 원':'?',0,150,{f:'D',s:66,c:q1>=0?CRED:C.gold});});
        srcLine('예시 계산 (python3) — 열면 (180 − 300) × 15 = −1,800만 · 닫으면 −300 × 15 = −4,500만');
      }
    }else if(T<CT('o5')){
      const o4=L('o4');
      text('그럼 무조건 버티는 게 답?',960,170,{f:'D',s:66,c:C.gold,alpha:P(o4,0,.3)});
      drawMascot(960,520,.75,'think',{alpha:P(o4,0,.3)});
      if(T>FR('o4',.25))group(460,480,1,0,P(T,FR('o4',.25),.3),()=>{panel(-330,-130,660,260,{bd:CBL,bg:'rgba(10,20,44,1)'});text('사장님 시간을 넣으면',0,-50,{f:'D',s:44,max:600});text('답이 뒤집힌다',0,40,{f:'D',s:56,c:CBL});});
      if(T>FR('o4',.55))group(1460,480,1,0,P(T,FR('o4',.55),.3),()=>{panel(-330,-130,660,260,{bd:CGRN,bg:'rgba(8,40,24,1)'});text('계약서 한 줄이면',0,-50,{f:'D',s:44,max:600});text('360만 원까지',0,40,{f:'D',s:56,c:CGRN});});
      if(T>FR('o4',.8))pill('답은 4장 · 5장에서',960,800,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o4',.8),.3)});
    }else{
      const k9=L('o5'),k10=L('o6'),q=K('o5',0);
      text('적자 가게를 닫기 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o5',.55)){['이대 앞 숫자','가게 쪼개기','닫는 값','계약서 한 줄','넘기는 값'].forEach((s,i)=>pill(s,250+i*355,320,{s:30,bg:i===3?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o5',0):FR('o5',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['상권 = 보도','법 = 법제처 생활법령 안내','가게 = 예시','법률 상담 · 창업 권유 아님'].forEach((s,i)=>{const k=P(k10,.4+i*1.1,.3);if(k>0)pill(s,[330,800,1240,1620][i],790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o7');
    text('적자 가게 임대차 계산서',960,200,{f:'D',s:104,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('15.1% · −120만 · 1,800만 vs 4,500만 · 180만 · 360만',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    shop68(520,650,.8,{alpha:P(a,.1,.3)});
    contract68(1020,660,.6,{alpha:P(a,.2,.3),rot:-.05});
    drawMascot(1500,660,.6,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 이대 앞 숫자 ── */
  street:{draw(){
    const a1=L('a1'),a2=L('a2'),a3=L('a3'),a4=L('a4'),a5=L('a5');
    if(a2<0){
      text('신촌 · 이대 소규모 상가 공실률 (2025년 4분기)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a1,0,.3),max:1800});
      street68(960,400,.9,[3],{k:a1});
      const q=K('a1',0);
      text(q>=0?'15.1%':'?',960,680,{f:'D',s:150,c:q>=0?CRED:C.gold,alpha:P(a1,.3,.3)});
      if(T>FR('a1',.75))pill('서울 평균의 세 배에 가깝다',960,800,{s:38,alpha:P(T,FR('a1',.75),.3),bg:'rgba(255,255,255,.92)'});
      srcLine('데일리안 2026.2.10 — 한국부동산원에 따르면 지난해(2025년) 4분기 신촌·이대 소규모 상가의 공실률은 15.1%로, 여전히 서울 평균의 세 배에 가까움');
      return;}
    if(a3<0){
      text('이대 앞 대현동 · 음식점 (2026년 상반기)',960,160,{f:'D',s:54,c:C.gold,alpha:P(a2,0,.3),max:1800});
      const yb=760,u=16,q=K('a2',0);
      vbar68(700,yb,220,26*u,CRED,P(a2,.2,.6));text('문 닫음',700,yb+50,{f:'D',s:40,c:'#fff'});if(P(a2,.2,.6)>.7)text('26곳',700,yb-26*u-50,{f:'D',s:64,c:CRED});
      if(q>=0){vbar68(1220,yb,220,17*u,CGRN,P(q,0,.6));text('새로 허가',1220,yb+50,{f:'D',s:40,c:'#fff'});if(P(q,0,.6)>.7)text('17곳',1220,yb-17*u-50,{f:'D',s:64,c:CGRN});
        if(q>1)stampBox('닫은 곳이 9곳 더 많다',1560,330,q-1,{s:42,c:C.gold,bg:'rgba(40,30,0,1)'});}
      else text('?',1220,yb-120,{f:'D',s:120,c:C.gold});
      srcLine('한국경제 2026.8.29 — 서울 열린데이터광장 일반·휴게음식점 인허가 자료 분석: 대현동 올해(2026) 상반기 폐업 26곳 · 신규 인허가 17곳 (전년 같은 기간 폐업 18 · 인허가 31)');
      return;}
    if(a4<0){
      text('전국 · 2024년 폐업 신고 사업자',960,160,{f:'D',s:56,c:C.gold,alpha:P(a3,0,.3)});
      const q=K('a3',0);
      text(q>=0?'100만 8,282명':'?',960,330,{f:'D',s:120,c:q>=0?CRED:C.gold});
      if(q>=0){const k=P(q,.2,.8),X=360,Wd=1200;ctx.fillStyle='rgba(255,255,255,.12)';rr(X,470,Wd,90,12);ctx.fill();
        ctx.fillStyle=CRED;rr(X,470,Wd*.502*E.out(k),90,12);ctx.fill();
        if(T>FR('a3',.6)){text('사업 부진 50만 6,198명 (50.2%)',X+20,520,{a:'left',f:'D',s:38,c:'#fff',alpha:P(T,FR('a3',.6),.3)});text('그 밖의 이유',X+Wd-20,520,{a:'right',f:'D',s:34,c:C.dim});}
        if(T>FR('a3',.35))pill('1995년 집계 이후 처음 100만 명 넘음',960,680,{s:38,alpha:P(T,FR('a3',.35),.3)});}
      srcLine('데일리안 2026.2.10 — 국세청 국세통계포털: 2024년 폐업 신고 개인·법인 사업자 100만 8,282명(통계 시작 1995년 이후 처음 100만 명 넘음) · 이유 \'사업 부진\' 50만 6,198명');
      return;}
    text(a5<0?'기자가 더 눈에 띈다고 쓴 것':'장사가 안 되는데 왜 안 닫을까?',960,170,{f:'D',s:58,c:C.gold,alpha:P(a4,0,.3)});
    group(560,500,1,0,P(a4,0,.3),()=>{shop68(0,0,.8,{dark:true});text('완전히 빈 가게',0,240,{f:'D',s:40,c:C.dim});});
    group(1360,500,1,0,P(a4,.3,.3),()=>{shop68(0,0,.8,{});text('문은 연 가게',0,240,{f:'D',s:40,c:'#ffd0a0'});});
    {const q=KE('a4',.6);if(q>=0&&a5<0)stampBox('사실상 폐업 상태',1360,470,q,{s:48,c:CRED,bg:'rgba(40,10,10,.95)'});}
    if(a5>=0){text('?',1700,520,{f:'D',s:140,c:C.gold,alpha:P(a5,0,.3)});}
    srcLine('데일리안 2026.2.10 — \'가장 큰 문제는 완전히 문을 닫은 공실보다는, 사실상 폐업 상태에 놓인 가게들이 더 눈에 띄었다는 점\'');
  }},
  /* ── 예시 옷가게 ── */
  shop:{draw(){
    const s1=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5');
    shop68(420,470,.95,{alpha:P(s1,0,.3),label:'예시 옷가게 · 이대 앞 골목'});
    {const q0=K('s1',0),q1=K('s1',1);
      rowBox(1270,210,1000,'보증금','3,000만 원',CGRY,{alpha:P(s1,.2,.3),h:84,vs:38});
      rowBox(1270,305,1000,'월세',q0>=0?'300만 원':'?',q0>=0?CRED:C.gold,{alpha:P(s1,.4,.3),h:84,vs:42});
      rowBox(1270,400,1000,'남은 계약',q1>=0?'15개월':'?',q1>=0?C.gold:C.gold,{alpha:P(s1,.6,.3),h:84,vs:42});}
    if(s2>=0){const q=K('s2',0);text('한 달 매출',800,500,{a:'left',f:'D',s:38,alpha:P(s2,0,.3)});text(q>=0?'900만 원':'?',1760,500,{a:'right',f:'D',s:48,c:q>=0?'#fff':C.gold,alpha:P(s2,0,.3)});}
    if(s3>=0){[['− 옷값','400만',.1],['− 주말 알바비','170만',.3],['− 관리비 · 공과금 · 카드 수수료','150만',.6]].forEach(([l,v,f],i)=>{const t0=FR('s3',f);if(T<t0)return;const k=P(T,t0,.3);text(l,800,570+i*58,{a:'left',f:'D',s:34,c:C.dim,alpha:k,max:700});text(v,1760,570+i*58,{a:'right',f:'D',s:40,c:'#ff9a9a',alpha:k});});}
    if(s4>=0){const q=K('s4',0);ctx.fillStyle=`rgba(255,255,255,${.3*P(s4,0,.3)})`;ctx.fillRect(800,735,960,4);text('월세 내기 전 몫',800,780,{a:'left',f:'D',s:40,alpha:P(s4,0,.3)});text(q>=0?'180만 원':'?',1760,780,{a:'right',f:'D',s:56,c:q>=0?CGRN:C.gold,alpha:P(s4,0,.3)});}
    if(s5>=0)pill('그런데 월세는 300만 원 → 한 달 결과는?',420,800,{s:34,alpha:P(s5,0,.3)});
    srcLine('예시 가정 — 보증금 3,000만 · 월세 300만 · 남은 계약 15개월 · 매출 900만 · 옷값 400만 · 알바 170만 · 관리비 · 공과금 · 카드 수수료 150만 (실제 가게마다 다름)');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='180 − 300 =';bigS='−120';}
    else if(typed){const parts=typed.split('−');bigS=parts[parts.length-1]||'0';if(parts.length>1)small=parts.slice(0,-1).join(' − ')+' −';}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(420,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(420,500,.74*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:96,f:'D',c:done?'#a12020':'#1f2b1c',max:460});
      text('(만 원)',-225,-405,{a:'left',s:22,w:700,c:'#4a5a44'});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('월세 내기 전 몫 − 월세 = 한 달',1300,170,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,500,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4'),c5=L('c5');
    if(c2>=0){const q=K('c2',0);rowBox(1300,270,1000,'한 달',q>=0?'−120만 원':'?',q>=0?CRED:C.gold,{vs:54,h:96,alpha:P(c2,0,.3)});}
    if(c3>=0){const u=1.05,X=830,k=P(c3,.1,2.2);
      text('만 원짜리 900장',X,370,{a:'left',f:'D',s:32,c:C.dim,alpha:P(c3,0,.3)});
      bills68(X,395,u,k,{h:80});
      text('월세 300장',X,520,{a:'left',f:'D',s:32,c:C.dim,alpha:P(c3,1,.3)});
      if(T>FR('c3',.45)){const kk=P(T,FR('c3',.45),.6);ctx.fillStyle=CGRN;rr(X,545,180*u*E.out(kk),80,10);ctx.fill();
        if(kk>=1){const q=K('c3',0);ctx.save();ctx.setLineDash([12,8]);ctx.strokeStyle=CRED;ctx.lineWidth=5;rr(X+180*u,545,120*u,80,10);ctx.stroke();ctx.restore();
          text(q>=0?'120장 모자람':'?',X+180*u+120*u+20,585,{a:'left',f:'D',s:40,c:q>=0?CRED:C.gold});text('180',X+90*u,587,{f:'D',s:34,c:C.ink});}}}
    if(c4>=0){const q=K('c4',0);rowBox(1300,700,1000,'15개월 열어 두면',q>=0?'−1,800만 원':'?',q>=0?CRED:C.gold,{vs:54,h:96,alpha:P(c4,0,.3)});}
    if(c5>=0)stampBox('당장 닫는 게 맞다?',1300,800,P(c5,.1,.1)*2,{s:44,c:C.gold,bg:'rgba(40,30,0,.95)'});
    text('예시 계산 (python3): 900 − 400 − 170 − 150 = 180 · 180 − 300 = −120 · −120 × 15 = −1,800 (만 원)',1300,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 닫으면 (어두운 장) ── */
  close:{draw(){
    const d1=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d6=L('d6'),d7=L('d7');
    if(d4<0){
      text('문을 닫으면',960,160,{f:'D',s:60,c:C.gold,alpha:P(d1,0,.3)});
      shop68(440,480,.95,{dark:true,alpha:P(d1,0,.3)});
      const q=K('d1',0);
      [['매출','0원'],['옷값','0원'],['알바비','0원']].forEach(([l,v],i)=>rowBox(1290,250+i*105,920,l,i===0?'0원':(q>=0?v:'?'),i===0?CGRY:(q>=0?CGRY:C.gold),{alpha:P(d1,.3+i*.5,.3),h:88,vs:44}));
      if(d2>=0){const q2=K('d2',0);rowBox(1290,590,920,'월세',q2>=0?'300만 원 그대로':'?',q2>=0?CRED:C.gold,{alpha:P(d2,0,.3),h:110,vs:48,ls:40});
        if(q2>=0)stampBox('계약이 남은 동안',1290,700,P(q2,.2,.1)*2,{s:40,c:CRED,bg:'rgba(40,10,10,.95)'});}
      if(d3>=0)pill('일반적 설명: 계약 기간이 남으면 원칙적으로 끝날 때까지 월세 · 따로 열린 길은 5장',960,800,{s:28,alpha:P(d3,0,.3),bg:'rgba(255,255,255,.92)'});
      srcLine('예시 가정 — 닫으면 매출 · 옷값 · 알바비 0원 (관리비 등 기본 비용이 남을 수 있지만 여기선 월세만 계산)');
      return;}
    if(d6<0){
      text('15개월 · 한 칸 = 한 달',960,160,{f:'D',s:54,c:C.gold,alpha:P(d4,0,.3)});
      const X=300,cell=92;
      text('닫으면',X-30,320,{a:'right',f:'D',s:42,c:CRED,alpha:P(d4,0,.3)});
      const kc=P(d4,.1,2.4),nc=Math.floor(kc*15+1e-6);
      strip68(X,285,cell,15,i=>i<nc?[CRED,'−300']:['rgba(255,255,255,.08)',''],{s:24});
      {const q=K('d4',0);text(q>=0?'−4,500만':'?',X+15*cell+10,320,{a:'left',f:'D',s:44,c:q>=0?CRED:C.gold});}
      if(d5>=0){text('열면',X-30,470,{a:'right',f:'D',s:42,c:'#ffb86b',alpha:P(d5,0,.3)});const ko=P(d5,0,1.6),no=Math.floor(ko*15+1e-6);
        strip68(X,435,cell,15,i=>i<no?['#ffb86b','−120']:['rgba(255,255,255,.08)',''],{s:24,tc:C.ink});
        if(ko>=1)text('−1,800만',X+15*cell+10,470,{a:'left',f:'D',s:44,c:'#ffb86b'});
        const q=K('d5',0);if(q>=0){rowBox(960,650,1200,'열어 두면 덜 잃는다',q>=0?'+2,700만 원':'?',CGRN,{alpha:P(q,0,.3),h:120,vs:60,ls:42});
          stampBox('적자 가게를 여는 쪽이',960,790,P(q,.3,.1)*2,{s:42,c:CGRN,bg:'rgba(8,40,24,.95)'});}}
      srcLine('예시 계산 (python3): 닫으면 −300 × 15 = −4,500 · 열면 −120 × 15 = −1,800 · 차이 2,700 (만 원)');
      return;}
    text('월세 300만 원 · 어차피 낸다',960,160,{f:'D',s:58,c:C.gold,alpha:P(d6,0,.3)});
    {const X=360,u=4,y=330,q=K('d6',0),k=P(d6,.1,.8);
      ctx.fillStyle='rgba(255,255,255,.08)';rr(X,y,300*u,130,14);ctx.fill();
      ctx.fillStyle=CGRN;rr(X,y,180*u*E.out(q>=0?P(q,0,.6):0),130,14);ctx.fill();
      ctx.fillStyle=CRED;if(k>0){rr(X+180*u,y,120*u*E.out(k),130,14);ctx.fill();}
      if(q>=0)text('장사로 메운 180만',X+90*u,y+68,{f:'D',s:44,c:C.ink});text('−120만',X+240*u,y+68,{f:'D',s:42,c:'#fff',alpha:k});
      text('월세 300만 원',X,y-36,{a:'left',f:'D',s:36,c:C.dim});}
    shop68(960,660,.55,{});
    if(d7>=0){const q=KE('d7',.55);stampBox('미련이 아니라 계산',1460,650,q,{s:52,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    srcLine('예시 계산 — 문을 열면 월세 300만 중 180만을 장사(월세 내기 전 몫)로 메운다');
  }},
  /* ── 월세를 지우면 ── */
  rule:{draw(){
    const r1=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6'),r7=L('r7'),r8=L('r8'),r9=L('r9');
    if(r6<0){
      text('열면 vs 닫으면 · 한 달',960,160,{f:'D',s:56,c:C.gold,alpha:P(r1,0,.3)});
      const col=(cx,title,c,shop)=>{panel(cx-400,220,800,600,{bd:c,bg:'rgba(6,13,32,1)'});text(title,cx,270,{f:'D',s:48,c});};
      group(0,0,1,0,P(r1,0,.3),()=>{col(540,'문을 열면','#ffb86b');col(1380,'문을 닫으면',CRED);});
      const q=K('r1',0),strike=q>=0?P(q,.2,.5):0,fade=r2>=0?P(r2,.6,.5):0;
      [540,1380].forEach(cx=>{group(cx,360,1,0,1-fade*.7,()=>{ctx.fillStyle='rgba(138,147,166,.5)';rr(-320,-45,640,90,12);ctx.fill();text('월세 300만',0,4,{f:'D',s:44,c:'#fff'});
        if(strike>0){ctx.strokeStyle=CRED;ctx.lineWidth=10;line(-340,0,-340+680*E.out(strike),0);}});});
      if(r2>=0&&r4<0)pill('어느 쪽을 골라도 같은 돈 → 지운다',960,460,{s:36,alpha:P(r2,0,.3)});
      if(r3>=0){const q3=K('r3',0);text(q3>=0?'+180만':'?',540,600,{f:'D',s:100,c:q3>=0?CGRN:C.gold,alpha:P(r3,0,.3)});text('월세 내기 전 몫',540,700,{f:'D',s:36,c:C.dim,alpha:P(r3,0,.3)});
        text('+ ?',1380,600,{f:'D',s:100,c:C.gold,alpha:P(T,FR('r3',.7),.3)});text('닫으면 생기는 돈',1380,700,{f:'D',s:36,c:C.dim,alpha:P(T,FR('r3',.7),.3)});}
      if(r4>=0){group(1380,600,1,0,P(r4,0,.3),()=>{ctx.fillStyle='rgba(6,13,32,1)';rr(-380,-140,760,260,20);ctx.fill();
        ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.beginPath();ctx.arc(-250,-10,70,0,7);ctx.stroke();line(-250,-10,-250,-60);line(-250,-10,-210,10);
        text('하루 10시간',60,-60,{f:'D',s:44,c:'#fff'});
        const q5=r5>=0?K('r5',0):-1;text(q5>=0?'+215만 6,880원':'다른 일을 한다면?',60,20,{f:'D',s:q5>=0?52:40,c:q5>=0?CGRN:C.gold,max:440});
        if(r5>=0)text('최저시급 1만 320원 × 209시간',60,85,{s:26,w:800,c:C.dim,alpha:P(r5,0,.3),max:440});});}
      srcLine('2026년 최저시급 10,320원 (최저임금위원회) · 월 209시간 = 2,156,880원 · 사장님 시간 하루 10시간은 예시');
      return;}
    if(r7<0){
      text('15개월 · 어느 쪽이 덜 잃나',960,160,{f:'D',s:56,c:C.gold,alpha:P(r6,0,.3)});
      const q=K('r6',0);
      rowBox(960,320,1400,'열어 두면 한 달','−120만 원','#ffb86b',{alpha:P(r6,0,.3),h:110,vs:54,ls:40});
      rowBox(960,450,1400,'닫고 다른 일을 하면 한 달','−84만 3,120원',CBL,{alpha:P(r6,.4,.3),h:110,vs:54,ls:40});
      if(q>=0){rowBox(960,610,1400,'닫는 쪽이 덜 잃는다 (한 달)','35만 6,880원',CGRN,{alpha:P(q,0,.3),h:120,vs:60,ls:40});
        if(T>FR('r6',.8))stampBox('15개월이면 535만 원',960,760,T-FR('r6',.8),{s:48,c:CGRN,bg:'rgba(8,40,24,.95)'});}
      srcLine('예시 계산 (python3): −3,000,000 + 2,156,880 = −843,120 · −843,120 − (−1,200,000) = 356,880 · × 15 = 5,353,200원');
      return;}
    text('기준은 하나',960,160,{f:'D',s:60,c:C.gold,alpha:P(r7,0,.3)});
    {const q=K('r7',0);
      group(960,380,1,0,P(r7,0,.3),()=>{ctx.fillStyle='#c9a46a';ctx.fillRect(-6,-60,12,200);ctx.fillRect(-120,130,240,20);ctx.save();ctx.rotate(-.05);ctx.fillRect(-520,-70,1040,14);ctx.restore();
        panel(-760,-60,480,150,{bd:'#ffb86b',bg:'rgba(40,26,6,1)'});text('문을 열면',-520,-20,{f:'D',s:36,c:C.dim});text(q>=0?'180만':'?',-520,45,{f:'D',s:60,c:'#ffb86b'});
        panel(280,-110,480,150,{bd:CBL,bg:'rgba(10,20,44,1)'});text('닫고 다른 데서',520,-70,{f:'D',s:36,c:C.dim});text('얼마?',520,-5,{f:'D',s:60,c:CBL});});
      if(q>=0)stampBox('180만 원보다 더 벌 수 있느냐',960,620,P(q,.2,.1)*2,{s:46,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    if(r8>=0){const q=K('r8',0);pill(q>=0?'최저시급으로 180만 원 나누기 1만 320원 = 한 달 174시간':'최저시급으로 치면 ?',960,740,{s:36,alpha:P(r8,0,.3)});}
    if(r9>=0)pill('새 일자리가 바로 생긴다는 보장은 없다 · 시간 값은 사람마다 다르다',960,820,{s:30,alpha:P(r9,0,.3),bg:'rgba(255,255,255,.92)'});
    srcLine('예시 계산 (python3): 1,800,000 나누기 10,320 = 174.4시간 · 그보다 많이 일할 곳이 있으면 닫는 쪽, 없으면 여는 쪽이 덜 잃는다');
  }},
  /* ── 계약서 한 줄 ── */
  lease:{draw(){
    const l1=L('l1'),l2=L('l2'),l3=L('l3'),l4=L('l4'),l5=L('l5'),l6=L('l6'),l7=L('l7'),l8=L('l8'),l9=L('l9');
    if(l2<0){
      text('남은 15개월, 정말 15개월?',960,170,{f:'D',s:60,c:C.gold,alpha:P(l1,0,.3)});
      contract68(960,540,.95,{alpha:P(l1,0,.3)});
      srcLine('법 내용 — 법제처 찾기쉬운 생활법령정보 \'상가건물 임대차\' (상가건물 임대차보호법 [시행 2026.5.12] [법률 제21083호])');
      return;}
    if(l4<0){
      text('묵시적 갱신',960,160,{f:'D',s:60,c:C.gold,alpha:P(l2,0,.3)});
      const X0=220,X1=1700,yl=440,mx=m=>lerp(X0,X1,m/18);
      ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=6;line(X0,yl,X1,yl);
      text('계약이 끝나는 날',mx(6),yl+60,{f:'D',s:32,c:'#fff'});ctx.fillStyle='#fff';rr(mx(6)-4,yl-40,8,80,4);ctx.fill();
      {const k=P(l2,.3,.5);ctx.fillStyle=`rgba(255,197,49,${.25*k})`;rr(mx(0),yl-90,mx(5)-mx(0),70,10);ctx.fill();text('6개월 전 ~ 1개월 전',(mx(0)+mx(5))/2,yl-55,{f:'D',s:30,c:C.gold,alpha:k});
        if(T>FR('l2',.35))text('건물주 통지 없음',(mx(0)+mx(5))/2,yl-130,{f:'D',s:36,c:'#fff',alpha:P(T,FR('l2',.35),.3)});}
      {const q=K('l2',0);if(q>=0){const k=P(q,0,.8);ctx.fillStyle=CBL;rr(mx(6),yl-28,(mx(18)-mx(6))*E.out(k),56,10);ctx.fill();if(k>=1)text('같은 조건으로 1년',(mx(6)+mx(18))/2,yl+2,{f:'D',s:34,c:'#fff'});}}
      if(l3>=0){const q=K('l3',0);group(mx(8),650,1,0,P(l3,0,.3),()=>{ctx.fillStyle='#f4f1e8';rr(-90,-55,180,110,8);ctx.fill();ctx.strokeStyle='#999';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-90,-55);ctx.lineTo(0,10);ctx.lineTo(90,-55);ctx.stroke();text('해지 통고',0,85,{f:'D',s:32,c:'#fff'});});
        if(q>=0){const k=P(q,0,.6);ctx.fillStyle=CGRN;rr(mx(8),560,(mx(11)-mx(8))*E.out(k),50,10);ctx.fill();if(k>=1){text('3개월 뒤 끝',mx(11)+20,585,{a:'left',f:'D',s:40,c:CGRN});}}
        else text('?',mx(10),585,{f:'D',s:70,c:C.gold});}
      srcLine('생활법령 안내 — 상가건물 임대차보호법 제10조 ④ 6개월 ~ 1개월 전 통지가 없으면 같은 조건 · 존속기간 1년 ⑤ 임차인은 언제든 해지 통고 · 임대인이 받은 날부터 3개월 뒤 효력');
      return;}
    if(l6<0){
      text('통고하고 석 달',960,160,{f:'D',s:60,c:C.gold,alpha:P(l4,0,.3)});
      const X=420,u=.6;
      const rows=[['계약 기간 중 · 15개월 열기',1800,'#ffb86b',l4,-.1],['통고 + 석 달 열기',360,CGRN,l4,FR('l4',.3)-CT('l4')],['통고 + 석 달 닫기',900,CRED,l4,FR('l4',.75)-CT('l4')]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const k=P(t0,d,.6);if(k<=0)return;const y=270+i*150;text(l,X,y-30,{a:'left',f:'D',s:34,c:C.dim,alpha:k});
        const isA=i===1,q=K('l4',0);hbar68(X,y,v*u,70,col,k,{l:isA&&q<0?'?':'−'+fmw(v)+'만 원',s:44,lc:isA&&q<0?C.gold:col});});
      if(l5>=0){const q=K('l5',0);if(q>=0)stampBox('같은 가게 · 1,800만 → 360만',1180,780,P(q,0,.1)*2,{s:46,c:C.gold,bg:'rgba(40,30,0,.95)'});}
      srcLine('예시 계산 (python3): −120 × 3 = −360 · −300 × 3 = −900 · −120 × 15 = −1,800 (만 원) — 통고가 건물주에게 닿은 날부터 3개월');
      return;}
    text('계약서에서 같이 볼 것',960,160,{f:'D',s:56,c:C.gold,alpha:P(l6,0,.3)});
    const cards=[[l6,'적용 범위 (서울)','보증금 + 월세 × 100 이 9억 원 이하','예시: 3,000만 + 3억 = 3억 3,000만',CGRN],
      [l7,'갱신 요구권 10년','더 있을 권리 · 일찍 나갈 권리는 아님','정해진 기간 한가운데면 통고 문은 없다',CBL],
      [l8,'집합 제한 해지권','감염병 집합 제한 · 금지 합쳐 3개월 넘게 + 폐업','통고 뒤 3개월 · 불황은 해당 없음','#b98cff'],
      [l9,'월세 3기 연체','계약을 끝낼 수 있는 쪽은','건물주 · 밀린 월세는 그대로',CRED]];
    cards.forEach(([t0,a,b,c2,col],i)=>{if(t0<0)return;const k=E.back(P(t0,0,.4));const x=i%2?1390:530,y=i<2?345:615;
      group(x,y,k,0,1,()=>{panel(-410,-125,820,250,{bd:col,bg:'rgba(6,13,32,1)'});text(a,-370,-70,{a:'left',f:'D',s:40,c:col,max:740});text(b,-370,0,{a:'left',s:28,w:800,c:'#fff',max:760});text(c2,-370,60,{a:'left',s:28,w:900,c:C.gold,max:760});
        if(i===0&&P(t0,1.5,.4)>0)checkMark(330,-70,60,CGRN,P(t0,1.5,.4));});});
    {const q=KE('l9',.55);if(l9>=0&&K('l9',0)>=0)stampBox('그 문은 건물주의 것',1390,795,q,{s:38,c:CRED,bg:'rgba(40,10,10,.95)'});}
    srcLine('생활법령 안내 — 제2조(서울 9억 원 이하 · 월세 × 100 합산) · 제10조 ②(전체 10년) · 제11조의2(집합 제한 · 금지 총 3개월 이상 → 폐업 → 해지 · 3개월 뒤) · 제10조의8(3기 연체 → 임대인 해지)');
  }},
  /* ── 넘기는 값 ── */
  exit:{draw(){
    const e1=L('e1'),e2=L('e2'),e3=L('e3'),e4=L('e4'),e5=L('e5'),e6=L('e6'),e7=L('e7'),e8=L('e8');
    if(e2<0){
      text('다음 사람에게 넘기기',960,170,{f:'D',s:60,c:C.gold,alpha:P(e1,0,.3)});
      shop68(620,500,.95,{alpha:P(e1,0,.3)});
      if(T>FR('e1',.4)){const k=P(T,FR('e1',.4),.5);arr68(950,500,lerp(950,1250,E.out(k)),500,C.gold,10);person68(1400,520,1.4,CBL,{alpha:k,label:'새 임차인'});}
      return;}
    if(e5<0){
      text(e4<0?'새 임차인이 석 달 뒤에 온다면':'늦을수록 줄어드는 넘기는 값',960,160,{f:'D',s:54,c:C.gold,alpha:P(e2,0,.3)});
      const X=300,cell=92;
      const row=(y,m,lab,k)=>{strip68(X,y,cell,15,i=>i<m?['#ffb86b','−120',k]:[CGRN,'+120',k*P(T,CT('e2')+.6+i*.05,.2)],{s:22,tc:C.ink,h:66});text(lab,X-24,y+34,{a:'right',f:'D',s:36,c:'#fff',alpha:k});};
      if(e4<0){row(300,3,'석 달',P(e2,0,.3));
        const q=K('e2',0);text('손해 −360만',X+1.5*cell,410,{f:'D',s:34,c:'#ffb86b',alpha:P(e2,.4,.3)});
        text(q>=0?'아끼는 돈 +1,440만':'아끼는 돈 ?',X+9*cell,410,{f:'D',s:44,c:q>=0?CGRN:C.gold,alpha:P(e2,.4,.3)});
        if(e3>=0){const q3=K('e3',0);group(960,620,1,0,P(e3,0,.3),()=>{panel(-640,-110,1280,220,{bd:CGRN,bg:'rgba(8,40,24,1)'});text('권리금 0원이어도 · 새 사람에게 얹어 줘도',0,-45,{f:'D',s:40,max:1200});
          text(q3>=0?'1,440만 원까지 본전':'?',0,40,{f:'D',s:62,c:q3>=0?CGRN:C.gold});});}
      }else{
        [[3,'석 달',1440],[6,'여섯 달',1080],[9,'아홉 달',720]].forEach(([m,lab,v],i)=>{const k=P(e4,i*.6,.3);if(k<=0)return;const y=280+i*150;row(y,m,lab,k);
          const isLast=i===2,q=K('e4',0);text(isLast&&q<0?'?':'+'+fmw(v)+'만',X+15*cell+16,y+34,{a:'left',f:'D',s:40,c:isLast&&q<0?C.gold:CGRN,alpha:k});});}
      srcLine('예시 계산 (python3): 넘기는 달 m 까지 −120 × m · 아끼는 돈 120 × (15 − m) → 석 달 1,440 · 여섯 달 1,080 · 아홉 달 720 (만 원) · 새 사람이 같은 조건을 받는다고 가정');
      return;}
    if(e7<0){
      if(e6<0){text('시설을 그대로 쓰면',960,170,{f:'D',s:58,c:C.gold,alpha:P(e5,0,.3)});
        shop68(560,500,.9,{});const q=K('e5',0);
        group(1360,470,1,0,P(e5,.2,.3),()=>{panel(-380,-150,760,300,{bd:CGRN,bg:'rgba(8,40,24,1)'});text('원상복구비 (폐업 소상공인 평균)',0,-70,{f:'D',s:34,max:700});text(q>=0?'333만 원 아낌':'?',0,30,{f:'D',s:72,c:q>=0?CGRN:C.gold});});
        srcLine('중소기업중앙회 2026 폐업 소상공인 경영실태조사 (2026.11.17 발표) — 폐업 비용 평균 1,386만 원 중 원상복구비 333만 원');
        return;}
      text('새 사람은 고를 수 있다',960,170,{f:'D',s:58,c:C.gold,alpha:P(e6,0,.3)});
      street68(960,430,.85,[3],{k:e6});
      person68(960,720,1.1,CBL,{alpha:P(e6,.4,.3)});
      if(T>FR('e6',.5)){const k=P(T,FR('e6',.5),.5);[-.85,0,.85].forEach((dx,i)=>arr68(960,650,960+dx*510*E.out(k)*(i===1?.6:1),560,'rgba(111,168,255,.8)',6));}
      if(T>FR('e6',.7))pill('빈 가게 일곱 곳 중 한 곳 · 고를 곳이 많을수록 얹어 줄 돈이 커진다',960,830,{s:30,alpha:P(T,FR('e6',.7),.3),bg:'rgba(255,255,255,.92)'});
      srcLine('공실률 15.1% = 대략 일곱 곳 중 한 곳 (데일리안 2026.2.10, 한국부동산원 2025년 4분기 신촌·이대 소규모 상가)');
      return;}
    text('넘기는 값은 줄고 · 법의 보호는 늦게',960,160,{f:'D',s:54,c:C.gold,alpha:P(e7,0,.3)});
    {const X=300,cell=92,y=330;
      strip68(X,y,cell,15,i=>[i>=9?'rgba(111,168,255,.85)':'rgba(255,255,255,.12)',(i+1)+''],{s:24});
      text('남은 달',X-24,y+36,{a:'right',f:'D',s:32,c:C.dim});
      const q=K('e7',0);if(q>=0){const k=P(q,0,.5);ctx.save();ctx.globalAlpha*=k;ctx.strokeStyle=CBL;ctx.lineWidth=5;rr(X+9*cell-6,y-14,6*cell+4,98,12);ctx.stroke();ctx.restore();
        text('계약 끝나기 6개월 전부터 · 법이 새 임차인 계약 거절을 막는 기간',X+12*cell,y-44,{f:'D',s:30,c:CBL,alpha:k,max:900});}
      else text('?',X+12*cell,y-44,{f:'D',s:50,c:C.gold});
      if(e8>=0){const k=P(e8,0,1.2);
        const vy=v=>760-v*.18;ctx.strokeStyle=CGRN;ctx.lineWidth=8;ctx.beginPath();for(let m=0;m<=15*k;m+=.25){const xx=X+m*cell,yy=vy(120*(15-m));m===0?ctx.moveTo(xx,yy):ctx.lineTo(xx,yy);}ctx.stroke();
        text('넘기면 아끼는 돈',X+10,vy(1800)+130,{a:'left',f:'D',s:32,c:CGRN,alpha:P(e8,.3,.3)});
        if(k>=.6){ctx.fillStyle=CGRN;ctx.beginPath();ctx.arc(X+9*cell,vy(720),12,0,7);ctx.fill();text('9개월 뒤 720만',X+9*cell+20,vy(720)-34,{a:'left',f:'D',s:32,c:CGRN});}
        arr68(X+20,y+130,X+9*cell-20,y+130,C.gold,6);text('지금 → 9개월 더',X+4.5*cell,y+160,{f:'D',s:30,c:C.gold});}}
    srcLine('생활법령 안내 — 제10조의4 ① 임대인은 임대차기간이 끝나기 6개월 전부터 종료 때까지 권리금 회수를 방해하면 안 됨(정당한 사유 없이 신규 임차인과 계약 거절 등) · 그 전엔 건물주와 합의');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const k1=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5'),k6=L('k6');
    if(k4<0){
      text('15개월 손해 · 월세 내기 전 몫에 따라',960,160,{f:'D',s:52,c:C.gold,alpha:P(k1,0,.3),max:1800});
      const X=520,u=.22;
      const rows=[['몫 250만',750,CGRN,k2,0,0],['몫 180만 (지금)',1800,'#ffb86b',k1,.4,-1],['몫 130만 (매출 −10%)',2550,CORG,k3,0,1],['몫 100만',3000,CRED,k2,FR('k2',.5)-CT('k2'),-1],['닫으면',4500,CGRY,k2,FR('k2',.8)-CT('k2'),-1]];
      rows.forEach(([l,v,col,t0,d,mk],i)=>{if(t0<0)return;const k=P(t0,d,.5);if(k<=0)return;const y=240+i*120;text(l,X-24,y+35,{a:'right',f:'D',s:34,c:'#fff',alpha:k});
        let lab='−'+fmw(v)+'만';if(mk===0&&K('k2',0)<0)lab='?';if(mk===1&&K('k3',0)<0)lab='?';hbar68(X,y,v*u,70,col,k,{l:lab,s:40,lc:lab==='?'?C.gold:col});});
      srcLine('예시 계산 (python3): (몫 − 300) × 15 → 250: −750 · 180: −1,800 · 130: −2,550 · 100: −3,000 · 닫으면 −4,500 (만 원) · 매출 810 × (1 − 400 나누기 900) − 320 = 130');
      return;}
    if(k5<0){
      text('여는 게 더 손해가 되는 매출',960,160,{f:'D',s:54,c:C.gold,alpha:P(k4,0,.3)});
      const X0=360,X1=1600,sx=s=>lerp(X0,X1,(s-400)/600),vy=v=>540-v*1.4;
      ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=3;line(X0,vy(0),X1,vy(0));text('0원',X0-20,vy(0),{a:'right',f:'D',s:28,c:C.dim});
      [400,600,800,1000].forEach(s=>text(s+'만',sx(s),780,{f:'D',s:28,c:C.dim}));text('한 달 매출',X1,830,{a:'right',f:'D',s:28,c:C.dim});
      const k=P(k4,.1,1.4);ctx.strokeStyle=CY;ctx.lineWidth=8;ctx.beginPath();for(let s=400;s<=400+600*k;s+=5){const v=s*5/9-320;const xx=sx(s),yy=vy(v);s===400?ctx.moveTo(xx,yy):ctx.lineTo(xx,yy);}ctx.stroke();
      text('월세 내기 전 몫',sx(1000)-10,vy(1000*5/9-320)-36,{a:'right',f:'D',s:30,c:CY,alpha:P(k4,1.2,.3)});
      [[900,180,'#ffb86b','지금 900만 · 180만',-46,'right'],[810,130,CORG,'810만 · 130만',40,'left']].forEach(([s,v,col,l,dy,al])=>{if(k<1)return;ctx.fillStyle=col;ctx.beginPath();ctx.arc(sx(s),vy(v),14,0,7);ctx.fill();text(l,sx(s)+(al==='left'?24:-24),vy(v)+dy,{a:al,f:'D',s:30,c:col});});
      const q=K('k4',0);if(q>=0){ctx.fillStyle=CRED;ctx.beginPath();ctx.arc(sx(576),vy(0),16,0,7);ctx.fill();dashedV(sx(576),vy(0),760,CRED,4);text('576만',sx(576),vy(0)+50,{f:'D',s:40,c:CRED});
        stampBox('이 아래면 여는 게 더 손해',sx(576)+120,vy(-140),P(q,.3,.1)*2,{s:40,c:CRED,bg:'rgba(40,10,10,.95)'});}
      srcLine('예시 계산 (python3): 옷값 = 매출의 44.4% (400 나누기 900) · 알바 + 관리비 320만 고정 → 몫 = 매출 × 0.556 − 320 → 0원이 되는 매출 576만');
      return;}
    text('남은 달 수는 크기만 바꾼다',960,160,{f:'D',s:56,c:C.gold,alpha:P(k5,0,.3)});
    {const X=560,u=.2;
      [['6개월 · 열면',720,'#ffb86b'],['6개월 · 닫으면',1800,CRED],['15개월 · 열면',1800,'#ffb86b'],['15개월 · 닫으면',4500,CRED]].forEach(([l,v,col],i)=>{const k=P(k5,.2+i*.5,.5);if(k<=0)return;const y=250+i*110;text(l,X-24,y+32,{a:'right',f:'D',s:34,c:'#fff',alpha:k});hbar68(X,y,v*u,64,col,k,{l:'−'+fmw(v)+'만',s:38});});}
    if(k6>=0){const q=KE('k6',.55);stampBox('결정은 월세를 뺀 숫자로',960,780,q,{s:50,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    srcLine('예시 계산 (python3): 6개월 −120 × 6 = −720 · −300 × 6 = −1,800 (만 원) — 어느 쪽이 덜 잃는지는 남은 달 수와 상관없이 같다');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('닫기 전 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','남은 달 수','계약이 끝나는 날까지','예시: 15개월'],['q3','계약 상태','정해진 기간 중 · 저절로 이어진 계약','예시: 묵시적 갱신이면 석 달'],['q4','월세 내기 전 몫','월세 말고 나가는 돈을 다 빼고','예시: 180만 원'],
      ['q5','내 시간의 다른 값','닫으면 다른 데서 벌 수 있는 돈','예시: 215만 6,880원'],['q6','넘겨받을 사람이 오는 달','그 달까지 손해 · 아끼는 돈','예시: 석 달 → 1,440만 원']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('월세 200만 · 월세 내기 전 몫 120만 · 계약 10개월 남음',0,-250,{f:'D',s:42,max:1540});
      text('열면 · 닫으면 · 닫고 한 달 150만을 벌면?',0,-160,{f:'D',s:48,max:1540,c:C.gold});
      const b=L('q8'),k=K('q8',0),k2=K('q8',1);
      if(b>=0){text(k>=0?'열면 (120 − 200) × 10 = −800만':'열면 ?',0,-40,{f:'D',s:48,c:k>=0?'#ffb86b':C.gold,alpha:P(b,0,.3),max:1540});
        text('닫으면 −200 × 10 = −2,000만',0,60,{f:'D',s:48,c:CRED,alpha:P(T,FR('q8',.35),.3),max:1540});
        text(k2>=0?'닫고 150만 벌면 (−200 + 150) × 10 = −500만':'닫고 150만 벌면 ?',0,160,{f:'D',s:48,c:k2>=0?CGRN:C.gold,alpha:P(T,FR('q8',.45),.3),max:1540});
        if(k2>=0&&T>FR('q8',.8))text('150만이 몫 120만보다 크다 → 닫는 쪽이 덜 잃는다',0,250,{f:'D',s:38,c:C.gold,alpha:P(T,FR('q8',.8),.3),max:1540});}
      else text('?',0,90,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('z1'),c=KE('z4',.8);
    if(c<0){
      text('적자 가게 임대차 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop68(330,520,.6,{alpha:P(a,0,.3)});
      const b=L('z2'),b2=L('z3');
      const rows=[['이대 앞 작은 상가 공실률','15.1%',CRED,b,.2],['예시 옷가게 · 열면 한 달','−120만',CORG,b,2.6],['15개월 · 닫으면','−4,500만',CRED,b2,.2],['15개월 · 열면','−1,800만',CORG,b2,1.6],['다른 데서 180만 넘게 · 묵시적 갱신이면','답이 바뀐다',CGRN,b2,3.6]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,270+i*118,1240,l,v,col,{alpha:kk,ls:32,vs:38,h:96});});
    }else{
      shop68(620,450,.8,{});shop68(1300,450,.8,{dark:true});
      stampBox('버티는 게 아니라 · 덜 잃는 쪽을 고른 것',960,770,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('z5');if(e>=0&&L('z6')<0)pill('상권 = 보도 · 법 = 생활법령 안내 · 가게 = 예시 · 실제 계약은 계약서와 전문가 상담 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z6');if(f>=0&&L('z7')<0)group(1000,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-620,-70,1240,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 동네 불만 켜진 가게, 계약이 몇 달 남았을까?',0,4,{s:36,w:900,c:C.ink,max:1180});});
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
function vbar68(x,yb,w,h,col,k=1){if(k<=0)return;const hh=h*E.out(Math.min(1,k));ctx.fillStyle=col;rr(x-w/2,yb-hh,w,Math.max(4,hh),8);ctx.fill();}
