/* ════════════════════════════════════════════════════════════════════
   장면 (LF.52 주유소 시간차 계산서 — 상한 60원 인하 · 탱크 속 열흘치 4만 리터 · 바로 내리면 240만 = 8.6일치 몫 · 오를 땐 840만 · 한 달 반영 89.7% vs 90.4%)
   원문: SBS Biz 2026.12.12(13차 −60원 1,724 · 12월 둘째 주 1,852.2) · 데일리안/뉴시스 2026.7.29(협회: 150 → 135.6 · 210 → 188.3 · 77 → 95.6 · 카드 30 · 150원 필요 · 29.8%)
         뉴시스 2026.3.6(재고 1~2주 · 유류세 50~60% · 유통 4~6%) · 3.15(유통비 약 100원) · 3.17(4일차 −66.07 vs +84.61) · 산업부 설명자료 2026.7.31(월평균 폐업 14곳)
   예시: 하루 4,000L · 재고 열흘 4만 L · 리터당 100 − 카드 30 = 70원
   중심 그림: 상표 없는 주유소(지붕 · 주유기 · 가격판) · 땅 밑 탱크 단면(옛값 기름 주황 / 새 값 기름 초록) · 열흘 띠.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['4','0','0','0','0','×','6','0','='];   // 40000 × 60 = 2,400,000 (0 네 개 + 0 한 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPUR='#c08bff';
const OLDC='#ff9a3c', NEWC='#35E08A';

/* 가격판 (세로 기둥 간판) · price 문자열 · o.pc 숫자 색 */
function sign52(x,y,s,price,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#4b5563';ctx.fillRect(-14,40,28,200);
  ctx.fillStyle='#1d2433';rr(-150,-170,300,220,16);ctx.fill();ctx.strokeStyle='#e5e7eb';ctx.lineWidth=6;rr(-150,-170,300,220,16);ctx.stroke();
  ctx.fillStyle='#e0242c';rr(-150,-170,300,60,16);ctx.fill();text('휘발유',0,-140,{f:'D',s:38,c:'#fff'});
  ctx.fillStyle='#050a14';rr(-128,-96,256,120,10);ctx.fill();
  text(price,0,-34,{f:'D',s:o.ps||74,c:o.pc||'#ff5e3a',glow:'rgba(255,94,58,.5)',gb:14,max:240});
  if(o.tag)text(o.tag,0,o.ty??280,{f:'D',s:o.ts||32,c:o.tc||'#fff',max:420});
});}
/* 주유기 */
function pump52(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,150,110,12,0,0,7);ctx.fill();
  ctx.fillStyle=o.col||'#e9e1d3';rr(-80,-150,160,300,16);ctx.fill();
  ctx.fillStyle='#1d2433';rr(-60,-125,120,80,8);ctx.fill();text(o.price||'1,852',0,-85,{f:'D',s:36,c:'#7CFFB2',max:110});
  ctx.fillStyle='#2b2f3a';rr(-50,-20,100,24,6);ctx.fill();
  ctx.strokeStyle='#2b2f3a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(80,-40);ctx.quadraticCurveTo(140,40,100,120);ctx.stroke();
  ctx.fillStyle='#2b2f3a';rr(88,110,30,44,6);ctx.fill();
});}
/* 주유소 전경 (지붕 + 주유기 둘) */
function station52(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#4b5563';ctx.fillRect(-300,-210,24,360);ctx.fillRect(276,-210,24,360);
  ctx.fillStyle='#e9e1d3';rr(-380,-270,760,70,10);ctx.fill();ctx.fillStyle='#e0242c';ctx.fillRect(-380,-215,760,14);
  text(o.name||'주유소',0,-240,{f:'D',s:40,c:'#2b2f3a'});
  pump52(-130,0,.8,{price:o.price});pump52(130,0,.8,{price:o.price});
  ctx.fillStyle='#3b4252';ctx.fillRect(-420,150,840,10);
});}
/* 땅 밑 탱크 단면: fill(0~1) 중 old 비율(앞쪽부터) 주황, 나머지 초록 */
function tank52(x,y,w,h,fill,old,o={}){group(x,y,1,0,o.alpha??1,()=>{
  ctx.save();ctx.beginPath();rr(-w/2,-h/2,w,h,h/2);ctx.clip();
  ctx.fillStyle='#0d1424';ctx.fillRect(-w/2,-h/2,w,h);
  const fh=h*fill;ctx.fillStyle=NEWC;ctx.fillRect(-w/2,h/2-fh,w,fh);
  const oh=fh*old;ctx.fillStyle=OLDC;ctx.fillRect(-w/2,h/2-oh,w,oh);
  if(o.days){ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;for(let i=1;i<o.days;i++){const yy=h/2-h*i/o.days;line(-w/2,yy,w/2,yy);}}
  ctx.restore();
  ctx.strokeStyle='#cbd5e1';ctx.lineWidth=6;rr(-w/2,-h/2,w,h,h/2);ctx.stroke();
  ctx.fillStyle='#94a3b8';ctx.fillRect(-20,-h/2-60,40,60);
  if(o.label)text(o.label,0,o.ly??(h/2+44),{f:'D',s:o.ls||34,c:o.lc||'#fff',max:w+200});
});}
function car52(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle=col;rr(-110,-30,220,60,20);ctx.fill();rr(-60,-70,120,50,16);ctx.fill();
  ctx.fillStyle='#bfe3f2';rr(-48,-62,96,36,10);ctx.fill();
  ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-60,32,22,0,7);ctx.arc(60,32,22,0,7);ctx.fill();
  if(o.tag)text(o.tag,0,o.ty??90,{f:'D',s:o.ts||28,c:o.tc||'#fff',max:360});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card52(x,y,w,h,t1,big,col,o={}){group(x,y,o.k??1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+52,{f:'D',s:o.ts||32,c:o.tc||'#fff',max:w-40});text(big,0,o.by??14,{f:'D',s:o.bs||84,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-36,{f:'D',s:o.ss||26,c:o.subc||C.dim,max:w-40});});}
function hb52(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function news52(x,y,s,t1,t2,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle='#f4f1ea';rr(-230,-150,460,300,10);ctx.fill();ctx.fillStyle='#2b2f3a';ctx.fillRect(-200,-120,400,38);text(t1,0,-100,{f:'D',s:26,c:'#fff',max:380});
  for(let i=0;i<5;i++){ctx.fillStyle='rgba(43,47,58,.35)';ctx.fillRect(-200,-50+i*32,i===4?240:400,12);}text(t2,0,122,{f:'D',s:24,c:'#2b2f3a',max:420});});}
/* 열흘 띠: n칸, done 칸까지 색 */
function days52(x,y,cw,n,done,col,o={}){for(let i=0;i<n;i++){const k=P(o.k??99,i*.06,.3);if(k<=0)continue;ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=i<done?col:'rgba(255,255,255,.12)';rr(x+i*cw,y,cw-10,cw-10,10);ctx.fill();ctx.restore();
  if(o.lab)text(o.lab(i),x+i*cw+(cw-10)/2,y+(cw-10)/2+2,{f:'D',s:o.ls||26,c:i<done?'#0b1220':C.dim,alpha:k});}}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),o2=L('o2'),q2=K('o2',0);
      text('12월 12일 0시 · 정유사가 주유소에 파는 휘발유 값의 상한',960,160,{f:'D',s:46,c:C.gold,alpha:P(a,0,.3),max:1800});
      group(560,520,1,0,P(a,0,.3),()=>{panel(-330,-220,660,440,{bg:'rgba(6,13,32,1)',bd:'rgba(255,255,255,.3)'});text('정유사 → 주유소 상한',0,-160,{f:'D',s:38,c:'#fff'});
        text('1,784원',0,-50,{f:'D',s:90,c:q0>=0?C.dim:'#fff'});if(q0>=0){ctx.save();ctx.strokeStyle=CRED;ctx.lineWidth=8;line(-170,-50,170*(2*E.out(P(q0,0,.3))-1),-50);ctx.restore();}
        text(q0>=0?'1,724원':'?',0,90,{f:'D',s:100,c:q0>=0?CGRN:C.gold});
        if(q0>=0)pill('−60원',230,-130,{s:40,bg:'rgba(53,224,138,.95)',alpha:P(q0,0,.3)});});
      if(o2>=0){sign52(1350,470,1.2,q2>=0?'1,852':'1,852',{tag:q2>=0?'그날 아침 · 그대로일 수 있다':'',tc:CY,ty:300});
        if(q2>=0)text('?',1580,300,{f:'D',s:120,c:C.gold,alpha:P(q2,0,.3)});}
      srcLine('SBS Biz 2026.12.12 — 13차 석유 최고가격 L당 60원 인하 · 휘발유 1,724 · 경유 1,713원 · 12일 0시부터 2주 · 상한은 공급가에만');
    }else if(T<CT('o5')){
      const o3=L('o3'),q=K('o3',0),o4=L('o4');
      if(o4<0){
        text('하루 4,000리터 파는 예시 주유소',960,160,{f:'D',s:52,c:C.gold,max:1800});
        station52(620,480,.85,{price:T>FR('o3',.5)?'1,792':'1,852',alpha:P(o3,0,.3)});
        text(T>FR('o3',.5)?'가격판을 바로 −60원':'',620,740,{f:'D',s:40,c:CGRN});
        text(q>=0?'−240만 원':'?',1380,480,{f:'D',s:150,c:q>=0?CRED:C.gold,glow:q>=0?'rgba(255,77,77,.4)':null});
        if(q>=0)stampBox('그날 바로 내리면 잃는 돈',1380,680,KT('o3',0)+.3,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});
        srcLine('예시 계산 (python3) · 판매량·재고는 예시 가정');
      }else{
        text('왜 잃을까?',960,160,{f:'D',s:62,c:C.gold,alpha:P(o4,0,.3)});
        station52(960,420,.6,{price:'1,852'});ctx.fillStyle='#3b2f25';ctx.fillRect(0,520,W,260);
        tank52(960,650,640,170,.85,1,{alpha:P(T,FR('o4',.3),.3)});text('?',960,650,{f:'D',s:110,c:'#fff',alpha:P(T,FR('o4',.3),.3)});
        pill('힌트 · 땅 밑',1500,560,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o4',.3),.3)});
        pill('답은 3장에서',1500,660,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o4',.65),.3)});
      }
    }else{
      const k9=L('o5'),k10=L('o6'),q=K('o5',0);
      text('기름값 뉴스를 읽는 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o5',.55)){['상한이 정하는 것','리터당 100원','탱크 속 열흘','오를 때의 거꾸로 셈'].forEach((s,i)=>pill(s,330+i*420,320,{s:34,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.5,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o5',0):FR('o5',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['가격 · 상한 = 정부 발표 · 보도 (2026)','주유소 장부 = 예시 가정','세금 따로 계산 안 함'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,380+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o7');
    text('주유소 시간차 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('상한 −60원 · 탱크 속 4만 리터 · 240만 원',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    station52(760,620,.75,{price:'1,852',alpha:P(a,.2,.3)});drawMascot(1450,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 상한이 정하는 것 ── */
  setup:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6');
    if(s3<0){
      text('석유 최고가격제 · 2026년 3월 13일부터',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      group(0,0,1,0,P(a,.2,.3),()=>{panel(140,300,440,320,{bg:'rgba(6,13,32,1)',bd:CBL});text('정유사',360,380,{f:'D',s:50,c:CBL});text('🛢️',360,510,{s:110});});
      group(0,0,1,0,P(a,.4,.3),()=>{station52(960,500,.55);});
      car52(1600,560,1.1,'#6FA8FF',{alpha:P(a,.6,.3),tag:'우리',ts:32,ty:100});
      ctx.save();ctx.globalAlpha*=P(a,.5,.3);ctx.fillStyle=C.gold;ctx.fillRect(600,440,130,10);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(1230,440,190,10);ctx.restore();
      if(s2>=0){const q=K('s2',0);stampBox('상한 = 여기',665,300,CT('s2')+.2,{s:40,c:CGRN,bg:'rgba(0,40,20,.95)'});
        if(q>=0){text('판매가 = 상한 없음',1330,330,{f:'D',s:40,c:CRED,alpha:P(q,0,.3)});}}
      srcLine('뉴시스 2026.3.15 — 정유사는 주유소에 보통휘발유 L당 1,724원 · 경유 1,713원에 공급 · 판매가는 주유소가 정한다 · SBS Biz 2026.12.12');
      return;}
    if(s5<0){
      text('휘발유 상한 (정유사 → 주유소)',960,160,{f:'D',s:52,c:C.gold,max:1800});
      const q3=K('s3',0),q4=K('s4',0),X0=260,YB=760,HM=1.5,base=1650;
      const bars=[['7차 전','6.26까지',1934,CORG,1],['7차','6.27~',1784,CY,q3>=0],['8~12차','12.11까지',1784,CY,q3>=0&&T>FR('s3',.7)],['13차','12.12~',1724,CGRN,q4>=0]];
      bars.forEach(([n,d,v,col,show],i)=>{const x=X0+i*380;text(n,x+130,YB+40,{f:'D',s:34,c:'#fff'});text(d,x+130,YB+82,{f:'D',s:26,c:C.dim});
        if(!show){text('?',x+130,YB-120,{f:'D',s:80,c:C.gold});return;}const h=(v-base)*HM;hb52(x+40,YB-h,180,h,col,1);text(won(v)+'원',x+130,YB-h-34,{f:'D',s:44,c:col});});
      if(q3>=0&&s4<0)pill('−150원 · 다섯 달 넘게 그대로',960,250,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(q3,.4,.3)});
      if(q4>=0)pill('−60원 · 이번엔 2주만',1500,250,{s:34,bg:'rgba(53,224,138,.95)',alpha:P(q4,.3,.3)});
      srcLine('데일리안 2026.7.29 — 7차 휘발유 1,934 → 1,784원 · SBS Biz 2026.12.12 — 13차 1,724원 · 막대는 1,650원부터 그림');
      return;}
    text('13차 직전 · 12월 둘째 주 전국 평균 판매가',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const q=K('s5',0);
    sign52(560,450,1.3,q>=0?'1,852':'?',{pc:q>=0?'#ff5e3a':C.gold,tag:'휘발유 1,852.2원',ty:300,tc:CY});
    if(s6>=0){rowBox(1330,330,900,'상한 인하','−60원',CGRN,{vs:48});rowBox(1330,450,900,'다 따라가면','1,792원 근처',CGRN,{vs:48,alpha:P(s6,.4,.3)});
      if(T>FR('s6',.55))stampBox('하루 만에는 어렵다',1330,640,FR('s6',.55),{s:50,c:CY,bg:'rgba(40,30,0,.95)'});}
    srcLine('SBS Biz 2026.12.12 — 오피넷 12월 둘째 주(6~10일) 휘발유 1,852.2원 · 경유 1,840.1원 · 30주 연속 하락 · 1,852.2 − 60 = 1,792.2');
  }},
  /* ── 리터당 100원 쪼개기 ── */
  split:{draw(){
    const a=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5'),p6=L('p6');
    text('예시 주유소 · 휘발유 한 리터',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    // 세로 기둥 (한 리터)
    const X=260,Y0=230,HH=600;
    ctx.fillStyle='rgba(255,255,255,.1)';rr(X,Y0,240,HH,16);ctx.fill();
    if(p2>=0){const q=K('p2',0);const tax=.55*HH,dist=.05*HH;ctx.save();ctx.globalAlpha*=P(p2,0,.4);
      ctx.fillStyle='#7c8aa5';rr(X,Y0+HH-tax,240,tax,12);ctx.fill();ctx.fillStyle=CBL;ctx.fillRect(X,Y0+dist,240,HH-tax-dist);ctx.fillStyle=q>=0?CY:'rgba(255,255,255,.3)';rr(X,Y0,240,dist,12);ctx.fill();ctx.restore();
      text('유류세 약 50~60%',X+270,Y0+HH-tax/2,{a:'left',f:'D',s:34,c:'#c9d2e3',alpha:P(p2,.3,.3)});
      text('정유사 몫 · 원가',X+270,Y0+(HH-tax)/2+20,{a:'left',f:'D',s:34,c:CBL,alpha:P(p2,.5,.3)});
      text(q>=0?'주유소 유통비용 4~6%':'?',X+270,Y0+dist/2+6,{a:'left',f:'D',s:34,c:q>=0?CY:C.gold});}
    // 오른쪽 확대: 100원
    const RX=1380;
    if(p3>=0){const q=K('p3',0);group(RX,320,1,0,P(p3,0,.3),()=>{panel(-420,-90,840,180,{bg:'rgba(6,13,32,1)',bd:CY});text('사 온 값에 붙이는 돈 (예시)',0,-40,{f:'D',s:34});text(q>=0?'100원':'?',0,40,{f:'D',s:72,c:q>=0?CY:C.gold});});}
    if(p4>=0){const q0=K('p4',0),q1=K('p4',1);
      for(let i=0;i<10;i++){const x=RX-370+i*82,y=520,red=i<3;const k=P(T,(q0>=0?KT('p4',0):1e9)+i*.05,.2);
        coin(x,y,34,1);if(red&&k>0){ctx.save();ctx.globalAlpha*=k;ctx.strokeStyle=CRED;ctx.lineWidth=6;line(x-30,y-30,x+30,y+30);ctx.restore();}}
      text('동전 1개 = 10원',RX,580,{f:'D',s:26,c:C.dim});
      if(q0>=0)text('카드 수수료 약 30원',RX-260,640,{f:'D',s:32,c:CRED,alpha:P(q0,0,.3)});
      if(q1>=0)text('남는 70원',RX+200,640,{f:'D',s:40,c:CGRN,alpha:P(q1,0,.3)});}
    if(p5>=0){const q=K('p5',0);rowBox(RX,760,900,'70원 × 하루 4,000리터',q>=0?'하루 28만 원':'?',q>=0?CGRN:C.gold,{vs:48,alpha:p6>=0?.35:1});
      if(q>=0&&p6<0)pill('여기서 인건비 · 월세가 또 나간다',RX,860-14,{s:28,bg:'rgba(255,255,255,.92)',alpha:P(q,.8,.3)});}
    if(p6>=0)text('상한 −60원인 날 · 잃는 것은?',RX,860-10,{f:'D',s:40,c:C.gold,alpha:P(p6,0,.3)});
    if(p5<0)srcLine('뉴시스 2026.3.6 — 유류세 약 50~60% · 유통비용 4~6%(주유소협회) · 3.15 — 유통비 통상 약 100원 · 데일리안 7.29 — 2,000원이면 카드 수수료 약 30원(협회) · 그림 비율은 대략');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='40000 × 60 =';bigS='2,400,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('×',' × ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?76:84,f:'D',c:done?'#b0302a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('탱크 속 리터 곱하기 인하 폭',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3');
    if(c2>=0){const q0=K('c2',0),q1=K('c2',1);
      rowBox(1320,320,1000,'4만 리터 × 60원',q0>=0?'240만 원':'?',q0>=0?CRED:C.gold,{vs:56});
      rowBox(1320,450,1000,'나누기 하루 몫 28만 원',q1>=0?'8.6일치':'?',q1>=0?CY:C.gold,{vs:56});
      if(q1>=0)days52(860,560,92,10,q1>=0?Math.min(8.6,8.6*E.out(P(q1,0,.8))):0,CRED,{lab:i=>(i+1)+''});}
    if(c3>=0){ctx.fillStyle='#3b2f25';ctx.fillRect(820,700,1020,150);tank52(1320,770,700,110,.9,1,{alpha:P(c3,.2,.3)});
      if(T>FR('c3',.5))pill('그날 땅 밑에 이미 있던 기름',1320,690,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('c3',.5),.3)});}
    if(c3<0)text('예시 계산 (python3): 40,000 × 60 = 2,400,000 · 2,400,000 ÷ 280,000 = 8.57일',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 탱크 속 열흘 ── */
  tank:{draw(){
    const a=L('t1'),t2=L('t2'),t3=L('t3'),t4=L('t4'),t5=L('t5'),t6=L('t6'),t7=L('t7'),t8=L('t8');
    if(t6<0){
      text(t2<0?'오늘 산 기름을 오늘 팔지 않는다':'땅 밑 탱크 · 예시 주유소',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      station52(960,370,.5,{price:t5>=0?'1,792':'1,852'});
      ctx.fillStyle='#3b2f25';ctx.fillRect(0,460,W,260);
      const q3=K('t3',0);
      tank52(960,590,1100,200,q3>=0?.95:.6,1,{days:q3>=0?10:0,alpha:P(a,.2,.3)});
      if(t2>=0&&t5<0){const q=K('t2',0);pill(q>=0?'보통 1~2주 팔 재고 (정유업계 · 보도)':'?',960,800,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(t2,0,.3)});}
      if(q3>=0)text('4만 리터 = 하루 4,000 × 열흘',960,595,{f:'D',s:54,c:'#1d2433',alpha:P(q3,0,.3)});
      if(t4>=0&&t5<0){pill('상한이 60원 높던 때 사 온 기름',960,470,{s:32,bg:'rgba(255,154,60,.95)',alpha:P(t4,0,.3)});
        if(T>FR('t4',.6))pill('오늘 가격판 −60원',1560,330,{s:32,bg:'rgba(53,224,138,.95)',alpha:P(T,FR('t4',.6),.3)});}
      if(t5>=0){const q=K('t5',0);days52(460,735,100,10,q>=0?10*E.out(P(q,0,1)):0,CRED,{lab:()=>'−24만',ls:22});
        if(q>=0)stampBox('−240만 원',1560,330,KT('t5',0)+.1,{s:60,c:CRED,bg:'rgba(40,10,10,.95)'});}
      srcLine(t5>=0?'예시 계산 (python3): 4,000L × 60원 = 하루 24만 원 × 열흘 = 240만 원 · 하루 몫 28만 원':'뉴시스 2026.3.6 — "통상 주유소는 1~2주 가량 판매할 수 있는 기름 재고를 보유" (정유업계 설명) · 열흘은 예시');
      return;}
    text('같은 240만 원 · 누가 내나',960,160,{f:'D',s:56,c:C.gold,max:1800});
    const q6=K('t6',0);
    group(0,0,1,0,1,()=>{panel(100,240,820,520,{bg:'rgba(6,13,32,1)',bd:CRED});text('그날 바로 −60원',510,300,{f:'D',s:42,c:CRED});station52(510,520,.5,{price:'1,792'});text('주유소가 240만 원',510,700,{f:'D',s:44,c:CRED});});
    if(q6>=0)group(0,0,1,0,P(q6,0,.3),()=>{panel(1000,240,820,520,{bg:'rgba(6,13,32,1)',bd:CY});text('열흘 동안 옛값',1410,300,{f:'D',s:42,c:CY});
      for(let i=0;i<5;i++)car52(1170+i*120,470+(i%2)*70,.45,['#6FA8FF','#c08bff','#35E08A','#ff8a3d','#e5e7eb'][i]);text('손님들이 나눠 240만 원',1410,700,{f:'D',s:44,c:CY});});
    else text('?',1410,500,{f:'D',s:120,c:C.gold});
    if(t7>=0&&t8<0){const q=K('t7',0);pill(q>=0?'50리터 넣는 손님 한 명 · 3,000원':'50리터 넣는 손님 한 명 · ?',1410,820-6,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(t7,0,.3)});}
    if(t8>=0)stampBox('사라지지 않는다 · 내는 사람만 바뀐다',960,820,CT('t8')+.2,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    if(t7<0)srcLine('예시 계산 (python3): 탱크가 빌 때까지 옛값으로 팔면 40,000L × 60원 = 240만 원을 손님이 더 낸다 · 50L × 60 = 3,000원');
  }},
  /* ── 오를 때는 거꾸로 ── */
  up:{draw(){
    const a=L('u1'),u2=L('u2'),u3=L('u3'),u4=L('u4'),u5=L('u5'),u6=L('u6');
    if(u4<0){
      const q1=K('u1',0),q2=K('u2',0),q3=K('u3',0);
      text('3월 27일 · 2차 최고가격',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      text(q1>=0?'상한 +210원':'?',960,260,{f:'D',s:70,c:q1>=0?CRED:C.gold});
      ctx.fillStyle='#3b2f25';ctx.fillRect(0,430,W,280);
      tank52(700,570,820,200,.95,0,{alpha:P(a,.3,.3)});if(u2>=0)text('210원 싸게 사 온 4만 리터',700,570,{f:'D',s:40,c:'#0b1220'});
      if(q2>=0){text('+840만 원',1480,560,{f:'D',s:120,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(q2,0,.3)});text('그날 바로 +210원이면',1480,440,{f:'D',s:36,c:'#fff',alpha:P(q2,0,.3)});}
      if(u3>=0){days52(460,735,100,10,10,CGRN,{lab:()=>'+84만',ls:22,k:L('u3')*3});
        if(q3>=0)stampBox('하루 몫 30일치 · 열흘 만에',1480,320,KT('u3',0)+.1,{s:42,c:CGRN,bg:'rgba(0,40,20,.95)'});}
      srcLine('데일리안 2026.7.29 — 2차 최고가격(3.27~) 휘발유·경유 각 210원 인상 · 예시 계산 (python3): 40,000 × 210 = 840만 ÷ 28만 = 30일');
      return;}
    text('한 달 뒤 · 전국 평균 휘발유',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const q4=K('u4',0),X0=360,px=5.6;
    text('상한',X0-30,320,{a:'right',f:'D',s:38});hb52(X0,280,210*px,84,CRED,1);text('+210원',X0+210*px+24,322,{a:'left',f:'D',s:46,c:CRED});
    text('판매가',X0-30,450,{a:'right',f:'D',s:38});
    if(q4>=0){hb52(X0,410,188.3*px,84,CORG,P(q4,0,.6));text('+188.3원',X0+188.3*px+24,452,{a:'left',f:'D',s:46,c:CORG,alpha:P(q4,.3,.3)});
      ctx.save();ctx.globalAlpha*=P(q4,.6,.3);ctx.setLineDash([10,8]);ctx.strokeStyle='#fff';ctx.lineWidth=3;rr(X0+188.3*px,410,21.7*px,84,8);ctx.stroke();ctx.restore();
      text('덜 올린 21.7원',X0+199*px,540,{f:'D',s:32,c:'#fff',alpha:P(q4,.6,.3)});}
    else text('?',X0+80,452,{f:'D',s:60,c:C.gold});
    if(u5>=0&&u6<0){const q=K('u5',0);pill('"내릴 때 덜 내린 것 = 시간차 폭리라면"',960,650,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(u5,0,.3)});
      if(q>=0)stampBox('오를 때 덜 올린 것 = 시간차 손실',960,770,KT('u5',0)+.1,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});}
    if(u6>=0){pill('탱크 기준 · 늦게 오르고 늦게 내리면 같은 셈',960,700,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(u6,0,.3)});}
    srcLine('데일리안 2026.7.29 · 뉴시스 2026.7.29 — 한국주유소협회 입장자료 (2차 인상 한 달 뒤 휘발유 +188.3 · 경유 +185.9원)');
  }},
  /* ── 두 숫자를 나란히 ── */
  compare:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6'),m7=L('m7'),m8=L('m8');
    if(m5<0){
      text('한 달 안에 판매가가 따라간 비율',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      const g=(x,t1,t2,pct,col,q,t0)=>{group(x,500,1,0,t0>=0?P(t0,0,.3):0,()=>{panel(-360,-280,720,560,{bg:'rgba(6,13,32,1)',bd:col});text(t1,0,-220,{f:'D',s:40,c:col});text(t2,0,-160,{f:'D',s:30,c:C.dim,max:660});
        ctx.save();ctx.lineWidth=40;ctx.strokeStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.arc(0,60,150,0,7);ctx.stroke();
        if(q>=0){ctx.strokeStyle=col;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,60,150,-Math.PI/2,-Math.PI/2+Math.PI*2*pct*E.out(P(q,0,.8)));ctx.stroke();}ctx.restore();
        text(q>=0?(pct*100).toFixed(1)+'%':'?',0,64,{f:'D',s:78,c:q>=0?'#fff':C.gold});});};
      g(560,'오를 때 · 3월','상한 +210원 → 판매가 +188.3원',188.3/210,CRED,K('m2',0),m2);
      g(1360,'내릴 때 · 7월','상한 −150원 → 판매가 −135.6원',135.6/150,CGRN,K('m3',0),m3);
      const m4b=L('m4b');
      if(m4>=0&&m4b<0){const q=K('m4',0);if(q>=0)stampBox('거의 같다',960,845,KT('m4',0)+.1,{s:60,c:CY,bg:'rgba(40,30,0,.95)'});}
      if(m4b>=0){const qa=K('m4b',0),qb=K('m4b',1);text(qa>=0?'경유 +185.9원 · 88.5%':'경유 · ?',560,750,{f:'D',s:36,c:qa>=0?CORG:C.gold});text(qb>=0?'경유 −142.4원 · 94.9%':'경유 · ?',1360,750,{f:'D',s:36,c:qb>=0?CGRN:C.gold});
        if(qb>=0)stampBox('경유는 내릴 때가 더 빨랐다',960,835,KT('m4b',1)+.2,{s:44,c:CGRN,bg:'rgba(0,40,20,.95)'});}
      if(m4<0)srcLine('데일리안 2026.7.29 — 협회 집계 휘발유 6.26 2,005.83 → 7.26 1,870.23원 · 예시 계산 (python3): 188.3 ÷ 210 = 89.7% · 135.6 ÷ 150 = 90.4%');
      else if(L('m4b')>=0&&K('m4b',1)<0)srcLine('데일리안 2026.7.29 — 경유 1,996.72 → 1,854.32원 (−142.4) · 2차 인상 한 달 뒤 +185.9원 · 185.9 ÷ 210 = 88.5% · 142.4 ÷ 150 = 94.9%');
      return;}
    if(m7<0){
      text('처음 나흘 · 전국 평균 휘발유',960,160,{f:'D',s:54,c:C.gold,max:1800});
      const X0=520,px=7,q5=K('m5',0),q6=K('m6',0);
      text('상한 생긴 뒤 4일',X0-30,330,{a:'right',f:'D',s:34,max:440});
      if(q5>=0){hb52(X0,290,66.07*px,84,CGRN,P(q5,0,.6));text('−66.1원',X0+66.07*px+24,332,{a:'left',f:'D',s:46,c:CGRN});}else text('?',X0+80,332,{f:'D',s:60,c:C.gold});
      if(m6>=0){text('전쟁 뒤 4일',X0-30,460,{a:'right',f:'D',s:34,max:440});
        if(q6>=0){hb52(X0,420,84.61*px,84,CRED,P(q6,0,.6));text('+84.6원',X0+84.61*px+24,462,{a:'left',f:'D',s:46,c:CRED});}else text('?',X0+80,462,{f:'D',s:60,c:C.gold});
        if(T>FR('m6',.55))pill('두 번은 움직인 크기가 달라 그대로 견주긴 어렵다',960,640,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('m6',.55),.3)});}
      srcLine('뉴시스 2026.3.17 — 에너지·석유시장감시단: 최고가격 4일차 휘발유 −66.07원 · 전쟁 발발 뒤 4일차 +84.6128원 (경유 −87.15 · +130.92)');
      return;}
    text('평균은 90% · 다 내린 주유소는?',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const q7=K('m7',0);
    for(let i=0;i<100;i++){const c=i%20,r=Math.floor(i/20),x=330+c*66,y=290+r*80;const on=q7>=0&&i<30&&P(q7,i*.01,.2)>0;
      group(x,y,.5,0,1,()=>{ctx.fillStyle=on?CGRN:'rgba(255,255,255,.18)';ctx.fillRect(-14,-40,28,60);rr(-24,-52,48,18,6);ctx.fill();});}
    text(q7>=0?'150원을 제대로 내린 주유소 29.8% (시민단체 · 휘발유)':'?',960,730,{f:'D',s:40,c:q7>=0?CGRN:C.gold,max:1700});
    if(m8>=0)stampBox('내 동네 가격판은 평균이 아니다',960,820,CT('m8')+.2,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('뉴시스 2026.7.29 — 에너지·석유시장감시단 "주유소의 29.8%(휘발유 기준)만 제대로 반영" · 협회는 기준(150원 이상)이 적절하지 않다고 반박');
  }},
  /* ── 마진 77원의 정체 ── */
  margin:{draw(){
    const a=L('g1'),g2=L('g2'),g3=L('g3'),g4=L('g4'),g5=L('g5');
    text('경유 리터당 주유소 몫 · 무엇을 뺐나',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=560,px=6.2;
    const rows=[['시민단체 · 7차 뒤','판매가 − 공급가',95.6,CORG,g2,K('g2',0),'95.6원 (전 77원)'],['협회 · 카드 수수료 뺀 몫','− 카드 30원',65.6,CY,g3,K('g3',0),'65.6원 (전 47원)'],['협회 · 버티려면 필요한 몫','비용 빼기 전',150,CBL,g4,K('g4',0),'150원 안팎']];
    rows.forEach(([l,s,v,col,t0,q,lab],i)=>{const y=270+i*150;if(t0<0)return;text(l,X0-30,y+30,{a:'right',f:'D',s:32,max:500});text(s,X0-30,y+72,{a:'right',f:'D',s:24,c:C.dim,max:500});
      if(q<0&&i!==1){text('?',X0+80,y+50,{f:'D',s:60,c:C.gold});return;}
      if(i===0){ctx.save();ctx.globalAlpha*=.4;hb52(X0,y+8,77*px,84,col,1);ctx.restore();}
      hb52(X0,y+8,v*px,84,col,P(i===1&&q<0?t0:q,0,.6));text(lab,X0+v*px+24,y+52,{a:'left',f:'D',s:40,c:col,max:1880-(X0+v*px+24)});});
    if(g4>=0&&g5<0)pill('순이익이 아니라 인건비 · 월세 · 전기료를 빼기 전 몫 (협회)',960,760,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(g4,.5,.3)});
    if(g5>=0){const x=X0+100*px;ctx.save();ctx.setLineDash([10,8]);ctx.strokeStyle='#fff';ctx.lineWidth=4;line(x,664,x,712);ctx.restore();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x,662);ctx.lineTo(x-12,680);ctx.lineTo(x+12,680);ctx.fill();text('예시 주유소 100원',x,738,{f:'D',s:32,c:'#fff'});
      stampBox('틀린 숫자는 없다 · 뺀 것이 다르다',960,820,CT('g5')+.2,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});}
    if(g5<0)srcLine('데일리안 2026.7.29 — 감시단 "경유 주유소 마진 77 → 95.6원" · 협회 "카드수수료 약 30원 빼면 47 · 65.6원" · "리터당 150원 안팎 유통마진 필요"');
  }},
  /* ── 줄어 보이는 주유소 수 (어두운 장) ── */
  count:{draw(){
    const a=L('n1'),n2=L('n2'),n3=L('n3'),n4=L('n4'),n5=L('n5');
    if(n3<0){
      text('최고가격제 뒤 주유소가 많이 닫았다?',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      news52(620,470,1.15,'한 보도 · 2026.7.31','넉 달 만에 140곳 가까이 폐업',{alpha:P(a,.2,.3),rot:-.03});
      if(n2>=0)news52(1300,470,1.15,'산업통상부 설명자료','폐업 증가는 사실이 아님',{alpha:P(T,FR('n2',.5),.3),rot:.03});
      srcLine('산업통상부 보도설명자료 2026.7.31 (원문 PDF) — 보도 인용: 전국 주유소 1만 646곳 · "넉 달 만에 140곳 가까이 폐업"');
      return;}
    text('폐업 신고 · 한 달 평균',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const q=K('n3',0),YB=640,HM=20,X0=420;
    const bars=[['2023',15.3],['2024',13.5],['2025',15],['제도 뒤 · 2026.3~',14]];
    bars.forEach(([y,v],i)=>{const x=X0+i*300;text(y,x+90,YB+40,{f:'D',s:30,c:C.dim,max:280});if(i===3&&q<0){text('?',x+90,YB-120,{f:'D',s:80,c:C.gold});return;}
      if(i<3&&T<FR('n3',.35+i*.12))return;
      hb52(x+20,YB-v*HM,140,v*HM,i===3?CY:'rgba(255,255,255,.45)',1);text(v+'곳',x+90,YB-v*HM-34,{f:'D',s:40,c:i===3?CY:'#fff'});});
    if(n4>=0){const qq=K('n4',0);pill('줄어든 주유소 수 = 폐업 + 휴업 + 그날 문 안 연 곳 (오피넷 등록 기준)',960,760,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(n4,0,.3)});}
    if(n5>=0)stampBox('앞으로 늘 수 있다 · 아직 숫자로는 안 나왔다',960,250,CT('n5')+.3,{s:40,c:CORG,bg:'rgba(40,20,0,.95)'});
    srcLine('산업통상부 2026.7.31 — 최고가격제 시행 3월 이후 폐업 신고 기준 월평균 14개소 · 2023 15.3 · 2024 13.5 · 2025 15개소 · 협회(7.29) 휴·폐업 급증 우려');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h5=L('h5'),h6=L('h6'),h7=L('h7');
    text('바로 내리면 잃는 날 수',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(h2<0)drawMascot(960,520,.9,'think',{alpha:P(a,.2,.3)});
    if(h2>=0&&h7<0)group(960,260,1,0,P(h2,0,.3),()=>{panel(-820,-70,1640,140,{bg:'rgba(6,13,32,1)',bd:C.gold});text('재고 일수 × 인하 폭 나누기 리터당 몫',0,4,{f:'D',s:52,c:'#fff',max:1560});});
    if(h3>=0&&h4<0){pill('하루 판매량은 식에 없다',960,420,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(h3,0,.3)});
      station52(560,640,.45,{price:'2천 L'});station52(1360,640,.45,{price:'8천 L'});text('열흘치를 쌓으면 · 같은 날 수',960,790,{f:'D',s:36,c:CY,alpha:P(h3,.6,.3)});}
    if(h4>=0){const X0=640,px=48;
      const rows=[['기본 · 열흘 · 60원 · 70원',8.57,'8.6일',CY,1],['재고 일주일',6,'6일',CGRN,K('h4',0)>=0],['재고 2주',12,'12일',CORG,T>FR('h4',.6)],['7월 · 인하 150원',21.43,'21.4일',CRED,K('h5',0)>=0],['몫 47원 (협회)',12.77,'12.8일',CPUR,K('h6',0)>=0],['재고 사흘',2.57,'2.6일',CBL,K('h6b',0)>=0]];
      rows.forEach(([l,v,s,col,show],i)=>{const y=350+i*80;if(i===5&&L('h6b')<0)return;text(l,X0-30,y+30,{a:'right',f:'D',s:30,max:560});if(!show){if((i===3&&h5>=0)||(i===4&&h6>=0)||i<3||i===5)text('?',X0+60,y+32,{f:'D',s:50,c:C.gold});return;}hb52(X0,y,v*px,60,col,1);text(s,X0+v*px+20,y+32,{a:'left',f:'D',s:40,c:col});});
      if(h5>=0&&K('h5',0)>=0&&h6<0)pill('한 달 장사의 3분의 2',1300,790,{s:30,bg:'rgba(255,77,77,.95)',alpha:P(K('h5',0),.4,.3)});}
    if(h7>=0)stampBox('몫이 얇고 · 탱크가 크고 · 상한이 크게 움직일수록',960,265,CT('h7')+.2,{s:38,c:CY,bg:'rgba(40,30,0,.95)'});
    if(h4>=0)srcLine('예시 계산 (python3): 10 × 60 ÷ 70 = 8.57 · 7 × 60 ÷ 70 = 6 · 14 × 60 ÷ 70 = 12 · 10 × 150 ÷ 70 = 21.4 · 10 × 60 ÷ 47 = 12.8 · 3 × 60 ÷ 70 = 2.6');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('기름값 뉴스를 읽는 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','상한이 걸리는 곳','정유사 → 주유소 공급가','오늘: 1,784 → 1,724원'],['k3','탱크 속 날짜','오늘 기름 = 1~2주 전에 산 기름','오늘: 열흘치 4만 리터'],['k4','양쪽 방향','오를 때 몇 %, 내릴 때 몇 %','오늘: 89.7% · 90.4%'],
      ['k5','마진이 뺀 것','카드 수수료? 인건비까지?','오늘: 95.6 · 65.6 · 150원'],['k6','세는 방법','보고하는 주유소 수 ≠ 폐업','오늘: 폐업 월평균 14곳']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('재고 일주일치 · 상한 −150원 · 리터당 몫 50원 (예시)',0,-250,{f:'D',s:38,max:1540});text('바로 내리면 며칠치를 잃을까?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('7 곱하기 150 나누기 50',0,-50,{f:'D',s:44,alpha:P(b,0,.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('21일',0,110,{f:'D',s:140,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});text('석 주 장사가 탱크 속에서',0,240,{f:'D',s:40,c:'#fff',alpha:P(k,.3,.3),max:1540});}else text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('주유소 시간차 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      station52(330,480,.55,{price:'1,852',alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['상한 인하 (12.12)','−60원',CGRN,b,.3],['탱크 속 열흘치 (예시)','4만 리터',OLDC,b,2.2],['바로 내리면','−240만 · 8.6일치',CRED,b,4.5],['오를 때 바로 올리면','+840만',CGRN,b2,.3],['한 달 따라간 비율','89.7% · 90.4%',CY,b2,3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,260+i*118,1200,l,v,col,{alpha:kk,ls:30,vs:40});});
    }else{
      ctx.fillStyle='#3b2f25';ctx.fillRect(0,480,W,260);tank52(960,600,900,180,.9,.6,{});
      station52(560,360,.4,{price:'1,792'});car52(1360,390,.8,'#6FA8FF');text('?',960,350,{f:'D',s:90,c:CY});text('새 값 기름',960,572,{f:'D',s:30,c:'#0b1220'});text('옛값 기름',960,634,{f:'D',s:30,c:'#0b1220'});
      stampBox('시간차 = 탱크 속 기름값을 누가 내느냐',960,800,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('내릴 때만이 아니라 · 지난번 오를 때 얼마나 빨랐나',1000,180,{s:32,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('상한 · 평균 가격 = 정부 발표 · 보도 (2026) · 주유소 장부 = 예시 · 📌 설명란',1000,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 동네 가격판은 며칠 만에 따라 내렸나요?',0,4,{s:40,w:900,c:C.ink,max:1060});});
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
