/* ════════════════════════════════════════════════════════════════════
   장면 (LF.41 가맹 본사 몫 계산서 — 고정 로열티 vs 매출 % vs 로열티 0원
   원문: 공정위 2025년도 가맹사업 현황(서울시 경제 누리집 게재 · 뉴시스 2026.4.12) · 2025 가맹 분야 서면 실태조사(서울시 누리집 · 파이낸셜뉴스 2025.12.30)
         데일리안 2026.2.25 · IB토마토 2026.3.11
   예시: 2,000만 − 재료 700 − 카드·포장 100 − 알바 330 − 월세 200 − 기타 70 = 본사 몫 전 600만
         A 고정 60 · B 3% · C 재료 마진 4.4% → 540 / 540 / 512
   중심 그림: 토스트 가게 · 계약서 세 장 · 재료 상자 · 달별 표 · 12달 막대 · 실제 요율 막대.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['2','0','0','0','×','0','.','0','4','4','='];   // 2,000만 × 0.044 = 88만 (0 세기: 2000 = 0 세 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
function fmtExpr(s){return s.replace(/\d+(\.\d+)?/g,m=>m.includes('.')?m:Number(m).toLocaleString('ko-KR'));}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d', CPUR='#B18CFF';
const CA=CBL, CB=CGRN, CC=CORG;   // A 고정 · B 비율 · C 재료 마진

/* 토스트 가게 (상표 없음 · '토스트' 일반 간판) */
function shop41(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{const w=560,L0=-280;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,232,w*.58,14,0,0,7);ctx.fill();
  ctx.fillStyle='#f3ead8';rr(L0,-200,w,430,10);ctx.fill();
  ctx.fillStyle='#e0882a';rr(L0+16,-196,w-32,72,8);ctx.fill();text('TOAST · 토스트',0,-158,{f:'D',s:44,c:'#fff'});
  ctx.fillStyle='#c84b2a';for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(L0+i*80,-120);ctx.lineTo(L0+i*80+80,-120);ctx.lineTo(L0+i*80+40,-80);ctx.closePath();ctx.fill();}
  ctx.fillStyle=o.dark?'#2a2f3a':'#fff3d6';rr(L0+30,-50,300,190,6);ctx.fill();ctx.strokeStyle='#7a4a1e';ctx.lineWidth=7;rr(L0+30,-50,300,190,6);ctx.stroke();
  if(!o.dark){toast41(L0+110,40,.5);toast41(L0+250,40,.5);}
  ctx.fillStyle='#7a4a1e';rr(L0+370,-50,170,278,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(L0+515,100,9,0,7);ctx.fill();
  ctx.fillStyle='#5a3a1a';rr(L0+20,160,340,70,6);ctx.fill();
});}
/* 토스트 한 조각 */
function toast41(x,y,s){group(x,y,s,0,1,()=>{ctx.fillStyle='#c98a3c';ctx.beginPath();ctx.moveTo(-90,60);ctx.lineTo(-90,-20);ctx.quadraticCurveTo(-90,-90,0,-90);ctx.quadraticCurveTo(90,-90,90,-20);ctx.lineTo(90,60);ctx.closePath();ctx.fill();
  ctx.fillStyle='#f3d39a';ctx.beginPath();ctx.moveTo(-74,48);ctx.lineTo(-74,-16);ctx.quadraticCurveTo(-74,-74,0,-74);ctx.quadraticCurveTo(74,-74,74,-16);ctx.lineTo(74,48);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(0,0,40,30,0,0,7);ctx.fill();ctx.fillStyle='#ff9f1a';ctx.beginPath();ctx.arc(0,0,14,0,7);ctx.fill();});}
/* 계약서 한 장: tag(A/B/C) · 큰 조건 · 작은 조건 */
function contract41(x,y,s,tag,big,small,col,o={}){group(x,y,s,o.rot??0,o.alpha??1,()=>{const w=380,h=500;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,12);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,12);ctx.fill();
  ctx.fillStyle=col;rr(-w/2,-h/2,w,90,12);ctx.fill();ctx.fillRect(-w/2,-h/2+60,w,30);text(tag+' 본사',0,-h/2+48,{f:'D',s:44,c:'#14100a'});
  text('가맹 계약서',0,-120,{f:'D',s:30,c:'#555'});
  ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=3;for(let i=0;i<3;i++)line(-w/2+40,150+i*30,w/2-40,150+i*30);
  text(big,0,-30,{f:'D',s:o.bs||64,c:o.bc||'#2b2f3a',max:w-40});text(small,0,50,{f:'D',s:30,c:'#555',max:w-40});
  if(o.res){text(o.res,0,h/2-30,{f:'D',s:40,c:o.rc||'#1f7a3a',max:w-30});}
});}
/* 재료 상자 (본사 공급) · o.open 열면 안에 숨은 몫 */
function box41(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,150,220,18,0,0,7);ctx.fill();
  ctx.fillStyle='#c8955a';rr(-200,-100,400,250,8);ctx.fill();ctx.fillStyle='#b07d45';ctx.fillRect(-200,-100,400,40);
  if(o.open){ctx.fillStyle='#d9a96a';ctx.beginPath();ctx.moveTo(-200,-100);ctx.lineTo(-250,-190);ctx.lineTo(-40,-190);ctx.lineTo(0,-100);ctx.fill();ctx.beginPath();ctx.moveTo(200,-100);ctx.lineTo(250,-190);ctx.lineTo(40,-190);ctx.lineTo(0,-100);ctx.fill();}
  ctx.fillStyle='#fff';rr(-130,0,260,90,6);ctx.fill();text('본사 공급',0,30,{f:'D',s:34,c:'#7a4a1e'});text('빵 · 소스 · 포장재',0,68,{f:'D',s:24,c:'#555'});
  if(o.q)text(o.q,0,o.open?-240:-150,{f:'D',s:o.qs||90,c:o.qc||C.gold});
});}
/* 장부 종이 */
function doc41(x,y,s,title,lines,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||620,lh=o.lh||64,h=o.h||(130+lines.length*lh);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,10);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,10);ctx.fill();
  ctx.fillStyle=o.head||'#2f3a52';rr(-w/2,-h/2,w,80,10);ctx.fill();ctx.fillRect(-w/2,-h/2+56,w,24);text(title,0,-h/2+42,{f:'D',s:o.ts||38,c:'#fff',max:w-40});
  lines.forEach(([l,r,col,t0,hl],i)=>{if(t0!==undefined&&T<t0)return;const yy=-h/2+120+i*lh,k=t0!==undefined?P(T,t0,.3):1;ctx.save();ctx.globalAlpha*=k;
    if(hl){ctx.fillStyle=hl;rr(-w/2+14,yy-lh/2+6,w-28,lh-12,8);ctx.fill();}
    text(l,-w/2+30,yy,{a:'left',f:'D',s:o.ls||30,c:'#2b2f3a',max:w*.56});if(r)text(r,w/2-30,yy,{a:'right',f:'D',s:o.rs||34,c:col||'#2b2f3a',max:w*.42});
    ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;line(-w/2+26,yy+lh/2,w/2-26,yy+lh/2);ctx.restore();});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
/* 표 칸 */
function cell41(x,y,w,h,v,col,o={}){group(x,y,1,0,1,()=>{panel(-w/2,-h/2,w,h,{bg:o.bg||'rgba(6,13,32,1)',bd:o.bd||'rgba(255,255,255,.2)'});text(v,0,4,{f:'D',s:o.s||46,c:col,max:w-16,alpha:o.alpha??1});});}
function fm(v){return (v<0?'−':'')+Math.abs(v).toLocaleString('ko-KR')+'만';}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o4')){
      const a=L('o1'),qa=K('o1',0),b=L('o2'),qc=K('o2',0),c3=L('o3'),hb=L('o3b');
      if(hb<0){
        shop41(300,560,.62,{alpha:P(a,0,.3)});
        contract41(830,500,.92,'A',qa>=0?'60만 원':'?','매달 고정',CA,{alpha:P(a,.3,.3),rot:-.03,res:c3>=0&&T>FR('o3',.45)?'→ 60만':'',rc:'#1f6fb0'});
        contract41(1240,500,.92,'B',T>FR('o1',.85)?'매출 3%':'?','매출에 따라',CB,{alpha:P(T,FR('o1',.75),.3),res:c3>=0&&T>FR('o3',.5)?'→ 60만':'',rc:'#1f7a3a'});
        if(b>=0)contract41(1650,500,.92,'C',qc>=0?'로열티 0원':'?','"우리는 안 받아요"',CC,{alpha:P(b,0,.3),rot:.03,bs:52,bc:'#c0392b'});
        if(c3>=0&&T<FR('o3',.45))pill('어느 계약서가 가장 쌀까?',1240,170,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(c3,0,.3)});
        if(T>FR('o3',.45))pill('한 달 2,000만 원 파는 가게라면 · 1년을 합쳐도 같다',1240,170,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o3',.45),.3)});
        srcLine('예시 가게 · 본사 세 곳과 계약서는 모두 예시 가정 · 세금 제외');
      }else{
        const q0=K('o3b',0),q1=K('o3b',1);
        text('같은 두 계약서, 다른 가게 · 0원 계약서의 값은 어디에?',960,180,{f:'D',s:50,c:C.gold,alpha:P(hb,0,.3),max:1800});
        group(560,520,1,0,P(hb,.2,.3),()=>{panel(-380,-260,760,520,{bg:'rgba(6,13,32,1)',bd:q0>=0?CRED:'rgba(255,255,255,.25)'});text('힌트 1 · 장사가 안 되는 달',0,-190,{f:'D',s:38,c:'#fff'});
          ['좋은 달','보통 달','나쁜 달'].forEach((l,i)=>{const h=[220,160,90][i];ctx.fillStyle=i===2&&q0>=0?CRED:CREST;rr(-230+i*170,170-h,120,h,8);ctx.fill();text(l,-170+i*170,210,{f:'D',s:28,c:'#c9ced9'});});
          if(q0<0)text('?',0,-40,{f:'D',s:90,c:C.gold});});
        group(1360,520,1,0,P(T,FR('o3b',.5),.3),()=>{panel(-380,-260,760,520,{bg:'rgba(6,13,32,1)',bd:q1>=0?CC:'rgba(255,255,255,.25)'});text('힌트 2 · 재료 상자',0,-190,{f:'D',s:38,c:'#fff'});
          box41(0,60,.9,{q:'?',qs:80});});
        srcLine('힌트 두 개 · 답은 영상 안에서');
      }
    }else{
      const k9=L('o4'),k10=L('o5');
      text('가맹 계약서를 받았을 때 먼저 적어 볼 숫자',960,230,{f:'D',s:58,c:C.gold,alpha:P(k9,0,.3),max:1800});
      for(let i=0;i<5;i++){const k=E.back(P(k9,.3+i*.15,.35));if(k<=0)continue;group(320+i*320,470,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['통계 · 공정거래위원회','보도 · 데일리안 · IB토마토','가게·본사 숫자 · 예시 가정'].forEach((s,i)=>{const k=P(k10,.4+i*1.2,.3);if(k>0)pill(s,360+i*600,750,{s:30,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('가맹 본사 몫 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('고정 60만 원 · 매출 3% · 로열티 0원',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    shop41(620,640,.6,{alpha:P(a,.2,.3)});drawMascot(1350,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 가게 ── */
  setup:{draw(){
    text('예시 가게 · 동네 상가 1층 토스트 가맹점',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const q2=K('s2',0),q5=K('s5',0);
    if(L('s3')<0){
      shop41(480,560,.85,{});
      if(L('s2')>=0)group(1340,500,1,0,P(L('s2'),0,.3),()=>{panel(-470,-240,940,480,{bg:'rgba(6,13,32,1)',bd:CY});
        text('한 번 주문 평균',0,-170,{f:'D',s:36,c:C.dim});
        text('5,000원 × 하루 160건 × 25일',0,-80,{f:'D',s:46,max:880});
        text(q2>=0?'매출 2,000만 원':'매출 ?',0,80,{f:'D',s:q2>=0?86:96,c:q2>=0?CY:C.gold});});
      srcLine(L('s2')>=0?'예시 계산 (python3): 5,000 × 160 × 25 = 20,000,000원':'예시 가정 · 실제 가게가 아닙니다');return;}
    shop41(300,520,.55,{});
    doc41(1160,500,.9,'한 달 장부 · 본사 몫 내기 전 (예시)',[
      ['매출','2,000만','#1f6fb0',CT('s3')-.4],
      ['재료비 (35%)','−700만','#c0392b',CT('s3')+.2,'rgba(53,224,138,.14)'],['카드 수수료 · 포장재','−100만','#c0392b',FR('s3',.35),'rgba(53,224,138,.14)'],
      ['알바 인건비','−330만','#c0392b',CT('s4'),'rgba(255,77,77,.12)'],['월세','−200만','#c0392b',FR('s4',.25),'rgba(255,77,77,.12)'],['전기 · 나머지','−70만','#c0392b',FR('s4',.4),'rgba(255,77,77,.12)'],
      ['남는 돈',q5>=0?'600만':'?',q5>=0?'#1f7a3a':'#c08a00',CT('s5'),q5>=0?'rgba(53,224,138,.25)':null]],{w:1000,lh:60,ls:30,rs:34});
    if(T>FR('s3',.7))pill('초록 = 파는 만큼 같이 움직인다',300,800,{s:26,bg:'rgba(53,224,138,.95)',alpha:P(T,FR('s3',.7),.3)});
    if(L('s4')>=0)pill('빨강 = 덜 팔아도 그대로',300,860,{s:26,bg:'rgba(255,140,140,.95)',alpha:P(T,FR('s4',.7),.3)});
    if(L('s5')>=0&&T>FR('s5',.6))text('사장님이 일한 값까지 들어 있는 돈',1160,880-12,{f:'D',s:30,c:CY,alpha:P(T,FR('s5',.6),.3)});
  }},
  /* ── 세 계약서 ── */
  contract:{draw(){
    const a=L('t1');
    text('2,000만 원 가게에 세 계약서를 대 보면 (예시)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('t5')<0){
      const items=[['A','60만 원','매달 고정',CA,'t2',540],['B','매출 3%','2,000만 × 3% = 60만',CB,'t3',540],['C','로열티 0원','?',CC,'t4',null]];
      items.forEach(([tg,big,sm,col,id,res],i)=>{const show=L(id)>=0,q=id==='t4'?-1:K(id,0);
        contract41(380+i*580,450,.8,tg,big,sm,col,{alpha:show?1:.35,bs:56,res:res&&q>=0?('남는 돈 '+res+'만'):(id==='t4'&&show?'남는 돈 600만?':''),rc:id==='t4'?'#c08a00':'#1f7a3a'});
        if(show&&id!=='t4'){const y=760;hbar(380+i*580-220,y,440,50,600,600,'rgba(255,255,255,.25)','',{});const k=q>=0?E.out(P(q,0,.5)):0;ctx.fillStyle=CRED;rr(380+i*580-220+440*(1-60/600*k),y-25,440*60/600*k,50,10);ctx.fill();text('600만 − 60만',380+i*580,y+60,{f:'D',s:28,c:'#c9ced9'});}});
      if(L('t4')>=0)text('?',1540,760,{f:'D',s:80,c:C.gold});
      srcLine('예시 계산 (python3): 600 − 60 = 540 · 20,000,000 × 0.03 = 600,000원');return;}
    const q5=K('t5',0);
    contract41(420,470,.85,'C','로열티 0원','"우리는 안 받아요"',CC,{bs:52,bc:'#c0392b',rot:-.03});
    box41(1250,560,1.1,{open:q5>=0,q:q5>=0?'본사 몫':'?',qs:q5>=0?64:90,qc:q5>=0?CC:C.gold});
    if(q5>=0&&L('t6')<0)stampBox('차액가맹금',420,800,q5,{s:60,c:CC,bg:'rgba(40,20,0,.95)'});
    if(L('t6')>=0)pill('적당한 도매가격보다 더 받는 부분 = 본사의 유통 마진',960,820,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(L('t6'),0,.3)});
    else srcLine('빵 · 소스 · 포장재를 본사에서만 받는 계약 (예시)');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='2,000만 × 0.044 =';bigS='88만';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fmtExpr(parts[parts.length-1]||'0');if(parts.length>1)small=fmtExpr(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:80,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('로열티 0원 계약서의 재료 마진 (외식 평균 4.4%)',1320,180,{f:'D',s:40,c:C.gold,alpha:P(a,.2,.3),max:1040});
    const q2=KE('c2',.75),q3=K('c3',0);
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    if(L('c2')>=0){
      rowBox(1320,330,1000,'A 고정 60만','540만',CA,{vs:48});
      rowBox(1320,460,1000,'B 매출 3% (60만)','540만',CB,{vs:48});
      rowBox(1320,590,1000,q2>=0?'C 로열티 0원 + 재료 마진 88만':'C 로열티 0원 + 재료 마진 ?',L('c3')>=0?'512만':'?',L('c3')>=0?CRED:C.gold,{vs:52});
      if(q3>=0&&L('c4')<0)stampBox('0원 계약서가 가장 비쌌다',1320,760,q3,{s:48,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(L('c4')>=0)pill('4.4%는 외식 업종 전체 평균 · 본사마다 크게 다르다',1320,760,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(L('c4'),0,.3)});
      text('예시 계산 (python3): 20,000,000 × 0.044 = 880,000 · 600 − 88 = 512만 · 4.4% = 공정위 2025 가맹사업 현황 외식 평균',1330,872,{s:22,w:700,c:C.dim,max:1060});
    }
  }},
  /* ── 실제 숫자 ── */
  real:{draw(){
    const a=L('r1');
    if(L('r5')<0){
      text('공정위 가맹사업 현황 · 외식 가맹점 평균 (2024년 말 기준)',960,170,{f:'D',s:48,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(L('r2')<0){shop41(600,560,.7,{});doc41(1300,520,.9,'정보공개서',[['가맹점 평균 매출',''],['차액가맹금',''],['개점 · 폐점','']],{w:560,lh:70,ls:32});srcLine('공정위 「2025년도 가맹사업 현황」 — 가맹본부가 등록한 정보공개서를 모아 분석');return;}
      const X0=620,MW=900;
      const q2=K('r2',0),q3=K('r3',0);
      [['평균 매출','3억 3,100만 → 3억 5,100만',6.1,CBL,q2>=0?KT('r2',0):1e9,'+6.1%'],['평균 차액가맹금','2,300만 → 2,600만',13.0,CC,q3>=0?KT('r3',0):1e9,'+13.0%']].forEach(([l,sub2,v,col,t0,lb],i)=>{const y=340+i*190;
        text(l,X0-30,y-20,{a:'right',f:'D',s:40});text(sub2,X0-30,y+30,{a:'right',s:26,w:800,c:C.dim});
        if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,MW,90,v*E.out(P(T,t0,.6)),15,col,lb,{s:54,lc:col});});
      if(T>FR('r3',.7))pill('매출보다 두 배 넘게 빨리 늘었다',960,680,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('r3',.7),.3)});
      if(L('r4')>=0)text('매출 대비 차액가맹금 4.2% → 4.4% (평균 매출 2억 원 이상 가맹점만 집계)',960,780,{f:'D',s:34,c:'#fff',alpha:P(L('r4'),0,.3),max:1800});
      srcLine('공정위 「2025년도 가맹사업 현황」 (서울시 경제 누리집 게재 보도자료 · 뉴시스 2026.4.12) · 매출·차액가맹금은 2024년 말 정보공개서 기준');return;}
    text('업종별 가맹점 평균 차액가맹금 (1년, 2024년 말 기준)',960,170,{f:'D',s:48,c:C.gold,max:1800});
    const q=K('r5',0);
    [['치킨',4100,CRED],['제과제빵',3000,CC],['커피',2600,CC],['피자',2400,CC],['한식',2000,CC]].forEach(([l,v,col],i)=>{const y=290+i*104;text(l,560,y,{a:'right',f:'D',s:40});
      const t0=i===0?(q>=0?KT('r5',0):1e9):FR('r5',.4+i*.12);if(T<t0){text('?',620,y,{f:'D',s:44,c:C.gold});return;}hbar(590,y,900,72,v*E.out(P(T,t0,.5)),4500,col,v.toLocaleString('ko-KR')+'만',{s:42,lc:col});});
    srcLine('공정위 2025년도 가맹사업 현황 (뉴시스 2026.4.12 보도) · 가맹점 한 곳이 1년 동안 낸 평균');
  }},
  /* ── 본사가 받는 방법 ── */
  how:{draw(){
    const a=L('h1');
    text('본사가 계속 받는 돈, 어떤 방식으로? (본사 200곳 조사)',960,165,{f:'D',s:48,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('h5')<0){
      const q=K('h2',0),X0=160,WW=1600,Y=360;let xx=X0;
      [['로열티만',38.6,CB,q>=0?KT('h2',0):1e9],['차액가맹금만',22.9,CC,FR('h2',.6)],['둘 다',38.6,'#c9a227',FR('h2',.85)]].forEach(([l,v,col,t0])=>{const ww=WW*v/100;
        if(T>=t0){const k=E.out(P(T,t0,.5));ctx.fillStyle=col;rr(xx+3,Y-70,(ww-6)*k,140,12);ctx.fill();if(k>.6){text(v+'%',xx+ww/2,Y,{f:'D',s:56,c:'#14100a'});text(l,xx+ww/2,Y+110,{f:'D',s:38,c:col});}}
        else{ctx.fillStyle='rgba(255,255,255,.07)';rr(xx+3,Y-70,ww-6,140,12);ctx.fill();text('?',xx+ww/2,Y,{f:'D',s:56,c:C.gold});}xx+=ww;});
      if(L('h3')>=0&&L('h4')<0)group(960,640,1,0,P(L('h3'),0,.3),()=>{panel(-760,-90,1520,180,{bg:'rgba(6,13,32,1)',bd:CB});text('공정위 자료 속 로열티 = 보통 매출액 · 영업이익의 일정 비율',0,-24,{f:'D',s:38,max:1460});text('공정위는 로열티 쪽으로 옮겨 가도록 정책을 펴는 중',0,46,{f:'D',s:30,c:C.dim,max:1460});});
      if(L('h4')>=0)group(960,660,1,0,P(L('h4'),0,.3),()=>{ctx.fillStyle='#fff';rr(-760,-100,1520,200,30);ctx.fill();text('"매출이 부진한 점포는 로열티 부담도 자연스럽게 줄어든다"',0,-20,{f:'D',s:40,c:C.ink,max:1460});text('— 데일리안 2026.2.25 (정률 로열티를 두고)',0,50,{f:'D',s:28,c:'#555',max:1460});});
      srcLine('공정위 「2025년 가맹 분야 서면 실태조사」 (21개 업종 본부 200곳 · 가맹점 1만 2,000곳 · 서울시 누리집 게재 · 파이낸셜뉴스 2025.12.30)');return;}
    const q6=K('h6',0);
    group(560,470,1,0,P(L('h5'),0,.3),()=>{panel(-380,-230,760,460,{bg:'rgba(6,13,32,1)',bd:CA});text('한 편의점 본사 · 방식 1',0,-170,{f:'D',s:34,c:C.dim});text('매달 고정 월회비',0,-60,{f:'D',s:54,c:CA});text('72만 ~ 176만 원',0,50,{f:'D',s:60,c:'#fff'});});
    group(1360,470,1,0,P(T,FR('h5',.55),.3),()=>{panel(-380,-230,760,460,{bg:'rgba(6,13,32,1)',bd:CB});text('같은 본사 · 방식 2',0,-170,{f:'D',s:34,c:C.dim});text('매출 이익의 일정 비율',0,-60,{f:'D',s:50,c:CB,max:780});text('29 ~ 49%',0,50,{f:'D',s:60,c:'#fff'});});
    if(q6>=0)stampBox('점포 약 80%는 아직 고정',960,790,q6,{s:48,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('IB토마토 2026.3.11 — 한 편의점 본사의 계약 유형 (매출 이익 = 매출총이익) · 브랜드 이름은 쓰지 않음');
  }},
  /* ── 좋은 달 나쁜 달 ── */
  swing:{draw(){
    const a=L('g1');
    text('매출이 움직이면 · 본사 몫을 낸 뒤 남는 돈 (예시)',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const colsX=[620,980,1340,1700],cols=[['1,000만','반 토막',1000,'g6'],['1,400만','나쁜 달',1400,'g4'],['2,000만','보통 달',2000,null],['2,600만','좋은 달',2600,'g2']];
    const rows=[['본사 몫 전',s=>s*.6-600,'#fff'],['A 고정 60만',s=>s*.6-600-60,CA],['B 매출 3%',s=>s*.6-600-s*.03,CB]],Y0=390,RH=145,CW=330;
    rows.forEach(([l,f,col],i)=>text(l,420,Y0+i*RH,{a:'right',f:'D',s:38,c:col}));
    cols.forEach(([t1,t2,sv,id],j)=>{const vis=id===null?1:(L(id)>=0?P(L(id),0,.3):0);const x=colsX[j];
      text(t1,x,Y0-120,{f:'D',s:40,c:vis>0?'#fff':'rgba(255,255,255,.25)'});text(t2,x,Y0-76,{f:'D',s:28,c:vis>0?C.dim:'rgba(255,255,255,.15)'});
      rows.forEach(([l,f,col],i)=>{let show=vis;
        if(i>0&&id==='g2')show=L('g3')>=0?P(T,FR('g3',i===1?.15:.45),.3):0;
        if(i>0&&id==='g4')show=L('g5')>=0?(i===1?P(T,FR('g5',.2),.3):(K('g5',0)>=0?P(K('g5',0),0,.3):0)):0;
        if(i>0&&id==='g6')show=K('g6',0)>=0?P(K('g6',0),0,.3):0;
        const v=Math.round(f(sv));const win=(id==='g2'&&i===1&&L('g3')>=0&&K('g3',0)>=0)||(id==='g4'&&i===2&&K('g5',0)>=0)||(id==='g6'&&i===2&&show>0);
        cell41(x,Y0+i*RH,CW-24,120,show>0?fm(v):'?',show>0?(v<0?CRED:col):C.gold,{alpha:show>0?show:1,bd:win?CY:undefined,bg:win?'rgba(255,197,49,.12)':undefined});});});
    if(K('g3',0)>=0&&L('g4')<0)pill('좋은 달엔 고정이 18만 원 낫다',1500,810,{s:32,bg:'rgba(111,168,255,.95)'});
    if(K('g5',0)>=0&&L('g6')<0)pill('나쁜 달엔 비율이 18만 원 낫다',1160,810,{s:32,bg:'rgba(53,224,138,.95)'});
    if(L('g6')>=0)pill('반 토막이면 고정 −60만 · 비율 −30만',800,810,{s:32,bg:'rgba(255,140,140,.95)',alpha:P(L('g6'),.3,.3)});
    srcLine('예시 계산 (python3): 남는 돈 = 매출 × 0.6 − 600 (재료 35% · 카드·포장 5% · 알바·월세·기타 600만) · B = 매출 × 3%',872);
  }},
  /* ── 1년을 합치면 ── */
  year:{draw(){
    const a=L('y1');
    text('1년을 합치면 · 좋은 달 4 · 보통 달 4 · 나쁜 달 4 (예시)',960,160,{f:'D',s:48,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('y5')<0){
      const ms=[2000,2600,2600,2000,1400,1400,2000,2600,2600,2000,1400,1400];
      const X0=110,BW=62,GAP=20,YB=600,SC=.13;
      ms.forEach((m,i)=>{const t0=CT('y2')+i*.18;if(T<t0)return;const k=E.out(P(T,t0,.4)),x=X0+i*(BW+GAP),h=m*SC*k,col=m>2000?CA:(m<2000?CRED:CREST);ctx.fillStyle=col;rr(x,YB-h,BW,h,8);ctx.fill();text((i+1)+'월',x+BW/2,YB+30,{s:22,w:800,c:C.dim});if(k>.8)text(m.toLocaleString('ko-KR'),x+BW/2,YB-h-22,{s:22,w:900,c:'#c9ced9'});});
      ctx.strokeStyle='rgba(255,255,255,.4)';ctx.setLineDash([10,8]);ctx.lineWidth=3;line(X0-10,YB-2000*SC,X0+12*(BW+GAP),YB-2000*SC);ctx.setLineDash([]);text('평균 2,000만',X0+12*(BW+GAP)+70,YB-2000*SC,{s:24,w:800,c:'#fff'});
      if(L('y3')>=0){const q=K('y3',0);
        rowBox(1530,330,560,'A 로열티 1년','720만',CA,{vs:44,alpha:P(L('y3'),0,.3)});
        rowBox(1530,450,560,'B 로열티 1년',q>=0?'720만':'?',q>=0?CB:C.gold,{vs:44});
        if(T>FR('y3',.6))rowBox(1530,570,560,'남는 돈 1년','둘 다 6,480만',CY,{vs:40,alpha:P(T,FR('y3',.6),.3)});}
      if(L('y4')>=0)stampBox('합계는 같다 · 다른 건 언제 내느냐',960,760,L('y4')-.1,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
      else srcLine('예시 계산 (python3): 2,600 × 4 + 2,000 × 4 + 1,400 × 4 = 24,000만 · × 3% = 720만 = 60만 × 12 · 막대 숫자는 만 원 단위');
      return;}
    if(L('y6')<0){
      const q=K('y5',0);
      text('본전 매출 · 본사 몫까지 내고 남는 돈이 0원이 되는 매출',960,250,{f:'D',s:40,c:'#fff',max:1800});
      const X0=560,MW=1000,MX=1300;
      [['A 고정 60만',1100,q>=0?'1,100만':'?',CA,q>=0?KT('y5',0):1e9],['B 매출 3%',1053,'약 1,053만',CB,FR('y5',.7)]].forEach(([l,v,lb,col,t0],i)=>{const y=400+i*160;text(l,X0-30,y,{a:'right',f:'D',s:40,c:col});
        if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,MW,90,v*E.out(P(T,t0,.6)),MX,col,lb,{s:46,lc:col});});
      if(T>FR('y5',.85))text('고정은 본전 선을 47만 원어치 위로 올린다',960,740,{f:'D',s:38,c:CY,alpha:P(T,FR('y5',.85),.3)});
      srcLine('예시 계산 (python3): (600 + 60) ÷ 0.6 = 1,100만 · 600 ÷ (0.6 − 0.03) = 1,052.6만');return;}
    const q=K('y6',0);
    text('공정위 실태조사 · 가맹점주 1만 2,000곳',960,250,{f:'D',s:44,c:'#fff'});
    group(560,520,1,0,1,()=>{panel(-400,-200,800,400,{bg:'rgba(6,13,32,1)',bd:q>=0?CRED:'rgba(255,255,255,.25)'});text('계약 중간에 그만둘까 생각해 봤다',0,-120,{f:'D',s:36,max:740});text(q>=0?'42.5%':'?',0,40,{f:'D',s:120,c:q>=0?CRED:C.gold});});
    group(1360,520,1,0,P(T,FR('y6',.65),.3),()=>{panel(-400,-200,800,400,{bg:'rgba(6,13,32,1)',bd:CY});text('그 이유 · 매출 부진',0,-120,{f:'D',s:36});text('74.5%',0,40,{f:'D',s:120,c:CY});});
    if(L('y7')>=0)pill('버티느냐는 1년 평균이 아니라 나쁜 달에 정해진다',960,800,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(L('y7'),0,.3)});
    else srcLine('공정위 「2025년 가맹 분야 서면 실태조사」 · 중도해지 고려 이유 복수 응답 (매출 부진 74.5% · 불공정거래 31.3%)');
  }},
  /* ── 우리 가게 매출 ── */
  mine:{draw(){
    const a=L('m1');
    text('고정 60만 원은 몇 퍼센트일까 · 가게 매출로 나누면 (예시)',960,160,{f:'D',s:48,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('m4')<0){
      const X0=600,MW=900,q=KE('m2',.8);
      [['2,600만',2.3,CA],['2,000만',3.0,CB],['1,400만',4.3,CORG],['1,000만',6.0,CRED]].forEach(([l,v,col],i)=>{const y=310+i*120;text('매출 '+l,X0-30,y,{a:'right',f:'D',s:40});
        const t0=i<3?FR('m2',.15+i*.2):(q>=0?T-q:1e9);if(T<t0||L('m2')<0){text('?',X0+40,y,{f:'D',s:46,c:C.gold});return;}hbar(X0,y,MW,80,v*E.out(P(T,t0,.5)),7,col,v.toFixed(1)+'%',{s:46,lc:col});});
      ctx.strokeStyle='rgba(53,224,138,.7)';ctx.setLineDash([10,8]);ctx.lineWidth=3;line(X0+MW*3/7,250,X0+MW*3/7,700);ctx.setLineDash([]);text('B = 3%',X0+MW*3/7,730,{f:'D',s:28,c:CB});
      if(K('m3',0)>=0)stampBox('덜 파는 가게일수록 비싼 요율',1320,800,K('m3',0),{s:42,c:CRED,bg:'rgba(40,10,10,.95)'});
      else srcLine('예시 계산 (python3): 60 ÷ 2,600 = 2.3% · ÷ 2,000 = 3.0% · ÷ 1,400 = 4.3% · ÷ 1,000 = 6.0%');return;}
    const q5=KE('m5',.85);
    group(960,300,1,0,P(L('m4'),0,.3),()=>{panel(-760,-80,1520,160,{bg:'rgba(6,13,32,1)',bd:CY});text('본사가 보여 주는 숫자 = 전체 가맹점의 평균 매출',0,-22,{f:'D',s:38,max:1460});text('우리 가게가 평균보다 덜 팔면?',0,40,{f:'D',s:34,c:CY});});
    if(L('m5')>=0){rowBox(560,520,720,'A 고정 · 한 달','60만',CA,{vs:48});rowBox(1360,520,720,'B 1,500만 × 3%','45만',CB,{vs:48,alpha:P(L('m5'),.3,.3)});
      group(960,700,1,0,P(T,FR('m5',.5),.3),()=>{panel(-560,-70,1120,140,{bg:'rgba(6,13,32,1)',bd:q5>=0?CRED:'rgba(255,255,255,.25)'});text(q5>=0?'매달 15만 · 1년 180만 원 차이':'매달 15만 · 1년 ?',0,4,{f:'D',s:52,c:q5>=0?CRED:C.gold,max:1080});});}
    srcLine('예시 계산 (python3): 1,500 × 3% = 45만 · (60 − 45) × 12 = 180만 · 우리 가게 평균 1,500만은 예시 가정');
  }},
  /* ── 로열티 0원의 값 (어두운 장) ── */
  zero:{draw(){
    const a=L('z0');
    text('로열티 0원 계약서를 다시 보면 (예시)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('z0c')<0){
      box41(420,520,1.05,{q:'4.4%',qs:70,qc:CC,alpha:P(a,.2,.3)});
      if(L('z0b')>=0){const X0=1000,MW=640;
        [['나쁜 달 1,400만','61만 6,000',61.6],['보통 달 2,000만','88만',88],['좋은 달 2,600만','114만 4,000',114.4]].forEach(([l,lb,v],i)=>{const t0=FR('z0b',.3+i*.17);const y=350+i*150;text(l,X0-20,y-56,{a:'left',f:'D',s:32,c:'#c9ced9'});if(T<t0){text('?',X0+40,y+4,{f:'D',s:46,c:C.gold});return;}hbar(X0,y+4,MW,70,v*E.out(P(T,t0,.5)),130,CC,lb,{s:38,lc:CC});});
        if(T>FR('z0b',.85))pill('매출을 따라 움직인다 · 비율 로열티와 닮았다',1300,810,{s:30,bg:'rgba(255,138,61,.95)'});}
      srcLine('예시 계산 (python3): 1,400 × 4.4% = 61.6 · 2,000 × 4.4% = 88 · 2,600 × 4.4% = 114.4만');return;}
    if(L('z0e')<0){
      const qc=K('z0c',0),qd=KE('z0d',.8);
      contract41(380,480,.78,'B','매출 3%','계약서에 적힌 요율',CB,{bs:56});
      group(1000,480,.78,0,1,()=>box41(0,0,1,{open:qc>=0,q:qc>=0?'4.4%?':'?',qs:70,qc:CC}));
      text('빵값 · 소스값 안에 섞여 있다',1000,720,{f:'D',s:32,c:CC,alpha:qc>=0?P(qc,.3,.3):0});
      if(L('z0d')>=0){rowBox(1550,360,560,'B · 한 달','60만',CB,{vs:44});rowBox(1550,480,560,'C · 한 달','88만',CC,{vs:44});
        group(1550,620,1,0,P(L('z0d'),.4,.3),()=>{panel(-280,-60,560,120,{bg:'rgba(6,13,32,1)',bd:qd>=0?CRED:'rgba(255,255,255,.25)'});text(qd>=0?'1년 336만':'1년 ?',0,4,{f:'D',s:50,c:qd>=0?CRED:C.gold});});}
      srcLine('예시 계산 (python3): 88 − 60 = 28만 · 28 × 12 = 336만 · C의 4.4%는 공정위 외식 평균을 대 본 예시 값');return;}
    const qf=K('z0f',0);
    doc41(560,500,.95,'가맹 계약서 (예시)',[['로열티','0원','#2b2f3a'],['필수품목 종류','빵 · 소스 · 포장재','#2b2f3a'],['공급가격 산정 방식','적어야 함','#c0392b',FR('z0e',.55),'rgba(255,197,49,.3)']],{w:700,lh:80,ls:32,rs:34});
    if(L('z0e')>=0&&T<FR('z0e',.55))text('공급가가 오르면 → 매출이 그대로여도 본사 몫 ↑',1360,300,{f:'D',s:34,c:CC,max:900});
    group(1360,540,1,0,qf>=0?1:.4,()=>{panel(-400,-180,800,360,{bg:'rgba(6,13,32,1)',bd:qf>=0?CY:'rgba(255,255,255,.25)'});text('이 제도를 안다 (가맹점주)',0,-100,{f:'D',s:36});text(qf>=0?'66.5%':'?',0,50,{f:'D',s:110,c:qf>=0?CY:C.gold});});
    srcLine('공정위 「2025년 가맹 분야 서면 실태조사」 — 필수품목 종류와 공급가격 산정 방식을 계약서에 적어야 함을 아는 가맹점주 66.5%');
  }},
  /* ── 체크 ── */
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('가맹 계약서를 받았을 때 먼저 적어 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','받는 방식','고정 · 매출 비율 · 재료 마진 · 둘 다','오늘: A 고정 · B 3% · C 0원'],['q3','실제 요율','고정 금액 나누기 우리 가게 예상 매출','오늘: 60만 = 3% ~ 6%'],['q4','재료 마진','필수품목 공급가 − 시중 도매가','오늘: 4.4% = 88만'],
      ['q5','나쁜 달','매출을 30% 줄여 다시 계산','오늘: 180만 vs 198만'],['q6','본전 매출','고정으로 나가는 돈을 다 내는 매출','오늘: 1,100만 vs 1,053만']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('매달 고정 로열티 50만 원 (예시)',0,-250,{f:'D',s:44,max:1540});text('우리 가게 매출 한 달 1,250만 원 → 실제 요율은?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q7b');
      if(b>=0)text('50만 나누기 1,250만',0,-40,{f:'D',s:46,alpha:P(b,0,.3),max:1540});
      const k=K('q7b',0);if(k>=0){text('4%',0,120,{f:'D',s:150,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});text('3% 본사보다 비싼 계약서',0,240,{f:'D',s:36,c:'#fff',alpha:P(k,.8,.3)});}else text('?',0,120,{f:'D',s:130,c:C.gold});});}
  }},
  /* ── 마무리 ── */
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('가맹 본사 몫 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop41(330,560,.55,{alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['A 고정 60만 · 2,000만 가게','540만',CA,b,.6],['B 매출 3% · 1년 합계도 같다','540만',CB,b,2],['C 로열티 0원 + 재료 마진 88만','512만',CC,b,4.5],['나쁜 달 1,400만','A 180 · B 198만',CY,b2,.2],['우리 가게 평균 1,500만이면','1년 180만 차이',CRED,b2,2.8]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,260+i*120,1180,l,v,col,{alpha:kk,ls:32,vs:38});});
    }else{
      shop41(420,500,.6,{});drawMascot(1450,450,.6,'happy');
      stampBox('로열티 = 나쁜 달에 본사가 같이 지느냐',960,720,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('무조건 좋은 방식은 없다 · 본사가 해 주는 일의 값도 같이',1150,180,{s:30,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('통계 = 공정위·보도 · 가게·본사 = 예시 가정 · 📌 출처는 설명란',1100,180,{s:28,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 본사는 고정 · 비율 · 재료 마진?',0,4,{s:38,w:900,c:C.ink,max:1020});});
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
