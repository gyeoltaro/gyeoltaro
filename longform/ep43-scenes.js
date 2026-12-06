/* ════════════════════════════════════════════════════════════════════
   장면 (LF.43 배달 라이더 보험료 계산서 — 같은 길, 다른 보험료
   원문: CEO스코어데일리 2026.7.17 (손해보험협회 공시 · 대면 · 최초 가입 · 개인 · 유상운송 · 50~100cc: 9개사 평균 666만 · 104만 ~ 2,132만 · 경력 3년 이상 23만 ~ 615만)
         비즈니스워치 · SBS Biz · 뉴데일리 · 인사이트 2025.12.15 (금감원: 유상운송 평균 103만 1,000원 · 가정용 17만 9,000원 · 종합 26.3% · 자손 약 28만 20~30% · 시간제 만 21세 · 18만 6,000대 · 시간당 1,000원 수준)
         더팩트 2022.12.27 (국토부 배달업 실태조사: 25.3일 · 381만 · 비용 약 95만)
   예시: 건당 3,800원 × 40건 × 25일 = 380만 · 리스 55 · 기름 정비 25 · 통신 5 · 250시간
   중심 그림: 배달 오토바이 · 보험 견적서 · 9개사 막대 · 시간 막대 · 달력 칸.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['6','6','6','0','0','0','0','÷','1','2','='];   // 6,660,000 ÷ 12 = 555,000 (0 세기: 6660000 = 0 네 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col,max:o.lmax||400});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d', CPINK='#ff9aa8';

/* 배달 오토바이 + 라이더 (상표 없음) · o.helm = 헬멧 색 · o.box = 상자 글자 */
function bike43(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,150,260,18,0,0,7);ctx.fill();
  const spin=(o.move?T*8:0);
  [[-160,95],[170,95]].forEach(([wx,wy])=>{ctx.fillStyle='#1b1d24';ctx.beginPath();ctx.arc(wx,wy,58,0,7);ctx.fill();ctx.fillStyle='#9aa1b2';ctx.beginPath();ctx.arc(wx,wy,24,0,7);ctx.fill();
    ctx.strokeStyle='#1b1d24';ctx.lineWidth=5;for(let i=0;i<3;i++){const an=spin+i*2.09;line(wx,wy,wx+Math.cos(an)*22,wy+Math.sin(an)*22);}});
  ctx.fillStyle=o.body||'#e8e9ee';ctx.beginPath();ctx.moveTo(-200,70);ctx.lineTo(-90,10);ctx.lineTo(60,10);ctx.lineTo(120,-40);ctx.lineTo(160,-40);ctx.lineTo(190,60);ctx.lineTo(120,80);ctx.lineTo(-120,95);ctx.closePath();ctx.fill();
  ctx.fillStyle='#2b2f3a';rr(-120,-10,170,26,10);ctx.fill();
  ctx.strokeStyle='#3a3f4c';ctx.lineWidth=10;line(150,-40,120,-120);line(105,-120,150,-120);
  ctx.fillStyle=o.boxc||'#d9332b';rr(-250,-150,140,140,12);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=4;rr(-250,-150,140,140,12);ctx.stroke();
  text(o.box||'배달',-180,-80,{f:'D',s:34,c:'#fff',max:120});
  ctx.fillStyle='#34405a';rr(-40,-150,70,150,24);ctx.fill();
  ctx.strokeStyle='#34405a';ctx.lineWidth=22;ctx.lineCap='round';line(10,-110,110,-115);ctx.lineCap='butt';
  ctx.fillStyle=o.helm||'#FFC531';ctx.beginPath();ctx.arc(0,-190,52,0,7);ctx.fill();ctx.fillStyle='rgba(20,30,50,.85)';rr(4,-210,52,34,12);ctx.fill();
  if(o.tag)text(o.tag,0,230,{f:'D',s:o.ts||40,c:o.tc||'#fff',max:520});
});}
/* 보험 견적서 종이 */
function doc43(x,y,s,title,lines,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||620,lh=o.lh||64,h=o.h||(130+lines.length*lh);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,10);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,10);ctx.fill();
  ctx.fillStyle=o.head||'#24406e';rr(-w/2,-h/2,w,80,10);ctx.fill();ctx.fillRect(-w/2,-h/2+56,w,24);text(title,0,-h/2+42,{f:'D',s:o.ts||36,c:'#fff',max:w-40});
  lines.forEach(([l,r,col,t0,hl],i)=>{if(t0!==undefined&&T<t0)return;const yy=-h/2+120+i*lh,k=t0!==undefined?P(T,t0,.3):1;ctx.save();ctx.globalAlpha*=k;
    if(hl){ctx.fillStyle=hl;rr(-w/2+14,yy-lh/2+6,w-28,lh-12,8);ctx.fill();}
    text(l,-w/2+30,yy,{a:'left',f:'D',s:o.ls||30,c:'#2b2f3a',max:w*.56});if(r)text(r,w/2-30,yy,{a:'right',f:'D',s:o.rs||34,c:col||'#2b2f3a',max:w*.42});
    ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;line(-w/2+26,yy+lh/2,w/2-26,yy+lh/2);ctx.restore();});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card43(x,y,w,h,t1,big,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+60,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:w-40});text(big,0,o.by??30,{f:'D',s:o.bs||96,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-44,{f:'D',s:o.ss||28,c:C.dim,max:w-40});});}
/* 한 달 25칸 달력 · red = 보험료를 벌려고 달리는 날 수(소수 = 칸 일부) */
function cal43(x,y,s,red,o={}){group(x,y,s,0,o.alpha??1,()=>{const CS=92,G=10;
  for(let i=0;i<25;i++){const r=Math.floor(i/5),c2=i%5,xx=-2.5*(CS+G)+c2*(CS+G),yy=-2.5*(CS+G)+r*(CS+G);
    ctx.fillStyle='rgba(255,255,255,.1)';rr(xx,yy,CS,CS,12);ctx.fill();
    const f=Math.max(0,Math.min(1,red-i));if(f>0){ctx.fillStyle=o.col||CRED;rr(xx,yy,CS*f,CS,12);ctx.fill();}
    text((i+1)+'',xx+CS/2,yy+CS/2+2,{f:'D',s:30,c:f>0?'#fff':'rgba(255,255,255,.5)'});}
  if(o.label)text(o.label,0,2.5*(CS+G)+50,{f:'D',s:o.ls||36,c:o.lc||'#fff',max:560});
});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o4')){
      const a=L('o1'),q1=K('o1',0),b=L('o2'),q2=K('o2',0),c3=L('o3'),hb=L('o3b');
      if(hb<0){
        text('같은 길 · 같은 시간 · 매출 '+(q1>=0?'380만 원':'?'),960,170,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
        bike43(520,480,.95,{move:true,helm:'#FFC531',tag:'라이더 A',alpha:P(a,.1,.3)});
        bike43(1400,480,.95,{move:true,helm:'#6FA8FF',tag:'라이더 B',alpha:P(a,.3,.3)});
        if(b>=0){rowBox(520,780,620,'보험료 한 달',q2>=0?'55만 원':'?',q2>=0?CRED:C.gold,{alpha:P(b,0,.3),vs:48});
          rowBox(1400,780,620,'보험료 한 달',T>FR('o2',.75)?'14만 원':'?',T>FR('o2',.75)?CGRN:C.gold,{alpha:P(b,.2,.3),vs:48});}
        else srcLine('예시 라이더 두 명 · 보험료는 손해보험협회 공시 인용 보도의 평균');
        if(c3>=0){pill(T>FR('o3',.5)?'차이 = 보험에 처음 드느냐 · 3년째 드느냐':'더 달린 것도 · 사고를 낸 것도 아니다',960,330,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(c3,0,.3)});}
      }else{
        const q0=K('o3b',0);
        text('같은 조건 · 다른 보험사 · 견적이 '+(q0>=0?'20배':'몇 배?'),960,180,{f:'D',s:54,c:C.gold,alpha:P(hb,0,.3),max:1800});
        for(let i=0;i<9;i++){const x=240+i*180,k=P(hb,.2+i*.08,.3);if(k<=0)continue;group(x,500,k,0,1,()=>{doc43(0,0,.55,'견적',[['?','']],{w:300,h:440,ts:48,rot:(i%2?.03:-.03)});text('?',0,30,{f:'D',s:120,c:C.gold});});}
        pill('어디가 얼마인지 · 답은 4장에서',960,790,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o3b',.6),.3)});
      }
    }else{
      const k9=L('o4'),k10=L('o5');
      text('배달을 시작하기 전에 먼저 볼 숫자',960,230,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      for(let i=0;i<5;i++){const k=E.back(P(k9,.3+i*.15,.35));if(k<=0)continue;group(320+i*320,470,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['보험료 · 금융감독원 발표 보도','보험료 · 손해보험협회 공시 보도','라이더 숫자 · 예시 가정'].forEach((s,i)=>{const k=P(k10,.4+i*1.2,.3);if(k>0)pill(s,360+i*600,750,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('배달 라이더 보험료 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('같은 길 · 첫해 55만 원 vs 3년 차 14만 원',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    bike43(640,620,.75,{move:true,alpha:P(a,.2,.3)});drawMascot(1350,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 라이더 ── */
  setup:{draw(){
    text('예시 라이더 · 오토바이 배달',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const q2=K('s2',0),q4=K('s4',0);
    if(L('s3')<0){
      bike43(500,500,.95,{move:true,tag:'예시 라이더'});
      if(L('s2')>=0)group(1340,480,1,0,P(L('s2'),0,.3),()=>{panel(-470,-250,940,500,{bg:'rgba(6,13,32,1)',bd:CY});
        text('한 건 3,800원',0,-170,{f:'D',s:44,max:880});text('× 하루 40건 × 25일',0,-80,{f:'D',s:44,c:'#c9ced9',max:880});
        text(q2>=0?'한 달 380만 원':'한 달 ?',0,90,{f:'D',s:q2>=0?84:96,c:q2>=0?CY:C.gold,max:880});});
      srcLine(L('s2')>=0?'예시 계산 (python3): 3,800 × 40 × 25 = 380만 원 · 건당 값은 예시':'예시 가정 · 실제 라이더가 아닙니다');return;}
    if(L('s4')<0){
      card43(560,480,760,460,'국토교통부 배달업 실태조사 (2022)','381만 원',CBL,{sub:'한 달 평균 25.3일 · 6대 도시 1,200명 면접',bs:110});
      card43(1360,480,760,460,'우리 예시 라이더','380만 원',CY,{sub:'25일 · 하루 40건 · 건당 3,800원',bs:110,alpha:P(T,FR('s3',.6),.3)});
      srcLine('더팩트 2022.12.27 — 국토교통부 배달업 실태조사 (월 25.3일 · 381만 원 · 하루 배달 주중 37.4건 · 주말 42.3건)');return;}
    cal43(560,470,.95,0,{label:'한 달 25일'});
    group(1360,440,1,0,P(L('s4'),0,.3),()=>{panel(-420,-180,840,360,{bg:'rgba(6,13,32,1)',bd:CY});text('하루 10시간 × 25일',0,-90,{f:'D',s:44,max:780});text(q4>=0?'250시간':'?',0,50,{f:'D',s:110,c:q4>=0?CY:C.gold});});
    if(L('s5')>=0)pill('조사 · 보험료 · 렌탈료 같은 비용 한 달 약 95만 원',1360,740,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(L('s5'),0,.3)});
    srcLine('하루 10시간은 예시 · 비용 95만 원은 국토교통부 배달업 실태조사 (더팩트 2022.12.27)');
  }},
  /* ── 380만 원 쪼개기 ── */
  split:{draw(){
    const a=L('p1');
    text('한 달 380만 원을 쪼개면 (예시)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=160,WW=1600,Y=400,HH=170,q3=K('p3',0),q4=K('p4',0);
    const parts=[['리스',55,CREST,FR('p2',.05),'55'],['기름 · 정비',25,CORG,FR('p2',.4),'25'],['통신',5,CBL,FR('p2',.75),''],['보험',8.6,CRED,q3>=0?KT('p3',0):1e9,''],['남는 돈',286.4,CGRN,q4>=0?KT('p4',0):1e9,'286만 4,000원']];
    let xx=X0;ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,Y-HH/2,WW,HH,20);ctx.fill();
    parts.forEach(([l,v,col,t0,lb],i)=>{const ww=WW*v/380;
      if(T>=t0){const k=E.out(P(T,t0,.5));ctx.fillStyle=col;rr(xx+2,Y-HH/2,Math.max(2,(ww-4)*k),HH,10);ctx.fill();if(k>.6&&lb)text(lb,xx+ww/2,Y,{f:'D',s:i===4?60:40,c:'#14100a',max:ww-10});}
      else if(i===4)text('?',xx+ww/2,Y,{f:'D',s:70,c:C.gold});xx+=ww;});
    const legend=[['리스 55만',CREST,FR('p2',.05)],['기름 · 정비 25만',CORG,FR('p2',.4)],['통신 · 장비 5만',CBL,FR('p2',.75)],['보험 8만 6,000',CRED,q3>=0?KT('p3',0):1e9]];
    legend.forEach(([l,col,t0],i)=>{if(T<t0)return;const k=P(T,t0,.3);pill(l,300+i*440,Y+150,{s:32,bg:col,alpha:k});});
    if(q3>=0&&L('p4')<0)rowBox(960,680,1100,'금감원 · 배달용 평균 한 해','103만 1,000원',CRED,{vs:46,alpha:P(q3,0,.3)});
    if(L('p4')>=0)rowBox(960,680,1100,'남는 돈 286만 4,000원 나누기 250시간',q4>=0?'시급 1만 1,456원':'?',q4>=0?CGRN:C.gold,{vs:44,ls:30});
    if(L('p5')>=0)pill('평균 보험료 = 몇 년씩 이어 온 라이더가 섞인 숫자',960,790,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(L('p5'),0,.3)});
    else srcLine('예시 계산 (python3): 103.1만 나누기 12 = 8.59만 · 380 − 55 − 25 − 5 − 8.59 = 286.4만 · 나누기 250 = 11,456원 · 보험 평균은 금감원 (비즈니스워치 · SBS Biz 2025.12.15)');
  }},
  /* ── 첫해 ── */
  first:{draw(){
    const a=L('f1');
    text('오늘 처음 배달을 시작하는 라이더',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    bike43(440,500,.85,{helm:'#ffffff',tag:'첫해 · 보험 경력 0년',tc:CY,alpha:P(a,.1,.3)});
    const q=K('f2',0);
    if(L('f2')>=0)doc43(1270,460,1,'유상운송 보험 견적 (공시)',[
      ['가입','처음 (최초 가입)','#2b2f3a',CT('f2')],['9개 보험사 평균',q>=0?'한 해 666만 원':'?',q>=0?'#c0392b':'#c08a00',FR('f2',.5),q>=0?'rgba(255,77,77,.15)':null],
      ['조건','대면 · 개인 · 50~100cc','#2b2f3a',CT('f3')],['나이 · 보장 구성','기사에 없음','#7a8290',FR('f3',.6)]],{w:900,lh:80,ls:32,rs:36});
    srcLine('CEO스코어데일리 2026.7.17 — 손해보험협회 공시 (그날 기준) · 대면 · 최초 가입 · 개인 · 유상운송 · 소형 50~100cc');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    const fm=s=>s.replace(/\d+/g,m=>Number(m).toLocaleString('ko-KR'));
    if(done){small='6,660,000 ÷ 12 =';bigS='555,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fm(parts[parts.length-1]||'0');if(parts.length>1)small=fm(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:80,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('첫해 보험료 · 한 달로 나누면',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const q2=K('c2',0),q3=K('c3',0),q4=K('c4',0);
    if(L('c2')>=0&&L('c3')<0){
      rowBox(1320,330,1000,'평균 보험료 한 달','8만 6,000원',CBL,{vs:48});
      rowBox(1320,460,1000,'첫해 평균 한 달',q2>=0?'55만 5,000원':'?',q2>=0?CRED:C.gold,{vs:50});
      if(T>FR('c2',.7))stampBox('여섯 배가 넘는다',1320,640,FR('c2',.7),{s:52,c:CRED,bg:'rgba(40,10,10,.95)'});
    }
    if(L('c3')>=0&&L('c4')<0){cal43(1320,470,.82,q3>=0?3.65*E.out(P(q3,0,.8)):0,{label:q3>=0?'146건 = 하루 40건으로 사흘 반':'보험료 55만 5,000원 나누기 3,800원',lc:q3>=0?CRED:'#fff'});}
    if(L('c4')>=0){
      rowBox(1320,330,1000,'남는 돈','239만 5,000원',CY,{vs:48});
      rowBox(1320,460,1000,'시급 (250시간)',q4>=0?'9,580원':'?',q4>=0?CRED:C.gold,{vs:52});
      rowBox(1320,590,1000,'2026 최저시급','1만 320원',CBL,{vs:48,alpha:P(T,FR('c4',.6),.3)});
    }
    if(L('c2')>=0)text('예시 계산 (python3): 666만 나누기 12 = 55.5만 · 나누기 3,800 = 146건 · 380 − 85 − 55.5 = 239.5만 · 나누기 250 = 9,580원',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 3년 ── */
  years:{draw(){
    const a=L('y1');
    text('조건 하나만 바꾸면 · 가입 경력 3년 이상',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const q2=K('y2',0),q3=K('y3',0),q4=K('y4',0);
    if(L('y4')<0){
      const X0=620,MW=1000;
      [['처음 드는 라이더',666,'666만 원',CRED,CT('y1')+.6],['경력 3년 이상',173.6,'173만 6,000원',CGRN,q2>=0?KT('y2',0):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=330+i*150;text(l,X0-30,y,{a:'right',f:'D',s:42});
        if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,MW,90,v*E.out(P(T,t0,.6)),700,col,lb,{s:44,lc:col});});
      text('9개 보험사 평균 · 한 해',960,250,{f:'D',s:30,c:'#c9ced9'});
      if(L('y3')>=0){rowBox(560,700,700,'한 달',q3>=0?'14만 5,000원':'?',CGRN,{vs:46});rowBox(1360,700,700,'시급 (250시간)',q3>=0?'1만 1,221원':'?',q3>=0?CGRN:C.gold,{vs:46});}
      srcLine('CEO스코어데일리 2026.7.17 — 같은 조건에서 가입 경력만 3년 이상 · 9개사 23만 ~ 615만 (평균은 python3: 1,562 나누기 9 = 173.6만)');return;}
    bike43(500,480,.8,{helm:'#ffffff',tag:'첫해 · 한 달 55만 5,000원',tc:CRED});
    bike43(1420,480,.8,{helm:'#35E08A',tag:'3년 차 · 한 달 14만 5,000원',tc:CGRN});
    text('같은 길 · 같은 시간',960,250,{f:'D',s:40,c:'#fff'});
    if(T>FR('y4',.25))card43(960,560,420,200,'한 달 차이','41만 원',CY,{bs:72,by:20,ts:30,alpha:P(T,FR('y4',.25),.3)});
    if(L('y5')>=0)pill('기록이 쌓일 때까지 · 모르는 값을 미리 낸다',960,790,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(L('y5'),0,.3)});
    else if(q4>=0)stampBox('첫해 = 아직 없는 경력의 값',960,790,q4,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): 55.5 − 14.47 = 41.0만');
  }},
  /* ── 같은 조건, 다른 회사 (어두운 장) ── */
  company:{draw(){
    const a=L('h1');
    text('같은 조건 · 처음 드는 라이더 · 9개 보험사 견적 (한 해)',960,160,{f:'D',s:46,c:C.gold,alpha:P(a,0,.3),max:1800});
    const q2=K('h2',0),q3=K('h3',0),q5=K('h5',0),q7=K('h7',0);
    if(L('h5')<0){
      const rows=[['가',104,CGRN,q2>=0?KT('h2',0):1e9],['나',295,CREST,FR('h4',.1)],['다',319,CREST,FR('h4',.18)],['라',332,CREST,FR('h4',.26)],['마',618,CREST,FR('h4',.34)],['바',720,CREST,FR('h4',.42)],['사',732,CREST,FR('h4',.5)],['아',745,CREST,FR('h4',.58)],['자',2132,CRED,q3>=0?KT('h3',0):1e9]];
      const X0=300,MW=1250,Y0=235,DY=60;
      rows.forEach(([l,v,col,t0],i)=>{const y=Y0+i*DY;text(l+' 보험사',X0-20,y,{a:'right',f:'D',s:30,c:'#c9ced9'});
        if(T<t0){text('?',X0+30,y,{f:'D',s:36,c:C.gold});return;}
        const lb=v>=1000?(v/1000|0)+','+String(v%1000).padStart(3,'0')+'만':v+'만';hbar(X0,y,MW,44,v*E.out(P(T,t0,.5)),2200,col,lb,{s:34,lc:col==CREST?'#c9ced9':col,lmax:220});});
      if(q3>=0&&L('h4b')<0)stampBox('최저와 최고 · 약 20.5배',1180,800,q3+.5,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(L('h4b')>=0)pill('차이 2,028만 원 = 우리 라이더 매출 다섯 달 넘게',1100,800,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(L('h4b'),0,.3)});
      else srcLine('CEO스코어데일리 2026.7.17 — 손해보험협회 공시 · 보험사 이름 대신 가 ~ 자 (값이 낮은 순)');return;}
    const X0=160,WW=1600,Y=360,HH=150;
    text('가장 비싼 견적이면 · 한 달 380만 원 중',960,250,{f:'D',s:40,c:'#fff'});
    ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,Y-HH/2,WW,HH,20);ctx.fill();
    const segs=[['리스 · 기름 · 통신 85',85,CREST],['보험 177.7',177.7,CRED],['남는 돈 117.3',117.3,CGRN]];let xx=X0;
    segs.forEach(([l,v,col],i)=>{const ww=WW*v/380,k=E.out(P(L('h5'),.2+i*.3,.5));ctx.fillStyle=col;rr(xx+2,Y-HH/2,(ww-4)*k,HH,12);ctx.fill();if(k>.6)text(l,xx+ww/2,Y,{f:'D',s:38,c:'#14100a',max:ww-12});xx+=ww;});
    rowBox(560,600,700,'시급 (250시간)',q5>=0?'4,693원':'?',q5>=0?CRED:C.gold,{vs:48});
    if(L('h6')>=0)rowBox(1360,600,700,'가장 싼 견적 한 달','8만 7,000원',CGRN,{vs:46,alpha:P(L('h6'),0,.3)});
    if(T>FR('h6',.5)&&L('h7')<0)pill('기사 · 보험사마다 위험을 받는 성향이 다르다',960,740,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('h6',.5),.3)});
    if(q7>=0)stampBox('첫해의 손잡이 = 견적을 몇 곳에 받느냐',960,780,q7,{s:42,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): 2,132만 나누기 12 = 177.7만 · 380 − 85 − 177.7 = 117.3만 · 나누기 250 = 4,693원 · 104만 나누기 12 = 8.67만');
  }},
  /* ── 시간제 ── */
  hourly:{draw(){
    const a=L('t1');
    text('한 해치를 미리 낼까 · 일한 시간만 낼까',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const q2=K('t2',0),q3=K('t3',0),q5=K('t5',0);
    if(L('t5')<0){
      group(560,470,1,0,P(a,.2,.3),()=>{panel(-380,-250,760,500,{bg:'rgba(6,13,32,1)',bd:CBL});text('연간 보험',0,-180,{f:'D',s:46,c:CBL});
        text('한 해치를 한꺼번에',0,-100,{f:'D',s:34,c:'#c9ced9'});
        text('첫해 평균 한 달',0,0,{f:'D',s:34});text('55만 5,000원',0,80,{f:'D',s:60,c:CRED});text('3년 차 14만 5,000원',0,170,{f:'D',s:40,c:CGRN,alpha:P(L('t4'),0,.3)});});
      group(1360,470,1,0,P(a,.5,.3),()=>{panel(-380,-250,760,500,{bg:'rgba(6,13,32,1)',bd:q3>=0?CY:CGRN,lw:q3>=0?8:4});text('시간제 보험',0,-180,{f:'D',s:46,c:CGRN});
        text('앱에 접속해 일한 시간만',0,-100,{f:'D',s:34,c:'#c9ced9'});
        text(q2>=0?'시간당 1,000원 수준':'시간당 ?',0,0,{f:'D',s:44,c:q2>=0?'#fff':C.gold});text(L('t3')>=0?'250시간 = 25만 원':'',0,80,{f:'D',s:54,c:CY});});
      if(q3>=0&&L('t4')<0)stampBox('첫해라면 한 달 30만 원 적다',960,790,q3,{s:44,c:CGRN,bg:'rgba(0,40,20,.95)'});
      else if(L('t4')>=0)stampBox('3년 차라면 시간제가 10만 원 더',960,790,CT('t4')+.5,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});
      else srcLine('인사이트 2025.12.15 — 시간제 이륜차보험 만 24세 이상 시간당 1,000원 수준 (보도) · 250시간은 예시');return;}
    /* 본전 시간 그래프: 가로 = 한 달 시간 0~600, 세로 = 한 달 보험료 */
    const GX=260,GY=760,GW=1400,GH=520,HM=600,VM=60;
    const gx=h=>GX+GW*h/HM,gy=v=>GY-GH*v/VM;
    ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=3;line(GX,GY,GX+GW,GY);line(GX,GY,GX,GY-GH);
    [0,100,200,300,400,500,600].forEach(h=>text(h+'',gx(h),GY+30,{s:24,w:800,c:C.dim}));text('한 달 달린 시간',GX+GW-10,GY+64,{a:'right',s:24,w:800,c:C.dim});
    [0,20,40,60].forEach(v=>text(v+'만',GX-14,gy(v),{a:'right',s:24,w:800,c:C.dim}));
    const k=P(L('t5'),0,1.2);
    ctx.strokeStyle=CY;ctx.lineWidth=7;line(gx(0),gy(0),gx(HM*k),gy(HM*k*.1));text('시간제 · 1,000원 × 시간',gx(400),gy(34),{a:'left',f:'D',s:30,c:CY,alpha:P(k,.6,.2)});
    ctx.strokeStyle=CGRN;ctx.lineWidth=6;line(gx(0),gy(14.47),gx(HM*k),gy(14.47));text('3년 차 연간 14만 5,000',gx(600),gy(14.47)+34,{a:'right',f:'D',s:28,c:CGRN});
    ctx.strokeStyle=CRED;ctx.lineWidth=6;line(gx(0),gy(55.5),gx(HM*k),gy(55.5));text('첫해 연간 55만 5,000',gx(10),gy(55.5)-28,{a:'left',f:'D',s:28,c:CRED});
    if(q5>=0){const kk=P(q5,0,.3);ctx.save();ctx.globalAlpha*=kk;ctx.fillStyle=CGRN;ctx.beginPath();ctx.arc(gx(144.7),gy(14.47),14,0,7);ctx.fill();ctx.restore();text('145시간',gx(144.7),gy(14.47)-40,{f:'D',s:36,c:CGRN,alpha:kk});}
    if(T>FR('t5',.75)){const kk=P(T,FR('t5',.75),.3);ctx.save();ctx.globalAlpha*=kk;ctx.strokeStyle=CRED;ctx.setLineDash([10,8]);ctx.lineWidth=4;line(gx(555),gy(0),gx(555),gy(55.5));ctx.restore();text('555시간',gx(555)+14,gy(44),{a:'left',f:'D',s:32,c:CRED,alpha:kk});text('하루 22시간 × 25일',gx(555)-14,gy(5),{a:'right',f:'D',s:26,c:CRED,alpha:kk});}
    if(L('t6')>=0)pill('시간제와 연간 보험은 보장 범위가 다를 수 있다 · 같은 보장끼리',1200,212,{s:28,bg:'rgba(255,255,255,.92)',alpha:P(L('t6'),0,.3)});
    srcLine('예시 계산 (python3): 같아지는 시간 = 연 보험료 나누기 12 나누기 1,000원 · 173.6만 = 145시간 · 666만 = 555시간 · 250시간 = 25만 원',872);
  }},
  /* ── 실제 숫자 ── */
  real:{draw(){
    const a=L('r1');
    text('금융감독원 · 이륜차 보험 요율체계 손질 (2025년 12월)',960,160,{f:'D',s:46,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('r4')<0){
      const X0=560,MW=1000,q2=K('r2',0),q3=K('r3',0);
      [['배달용 (유상운송)',103.1,'103만 1,000원',CRED,CT('r2')+.3],['가정용',17.9,'17만 9,000원',CBL,FR('r2',.55)]].forEach(([l,v,lb,col,t0],i)=>{const y=330+i*150;text(l,X0-30,y,{a:'right',f:'D',s:40});
        if(T<t0||L('r2')<0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,MW,90,v*E.out(P(T,t0,.6)),120,col,lb,{s:44,lc:col});});
      text('한 대 평균 · 한 해 (2025년 10월 말)',960,250,{f:'D',s:30,c:'#c9ced9',alpha:P(L('r2'),0,.3)});
      if(q2>=0&&L('r3')<0)stampBox('여섯 배 가깝다',1400,680,q2,{s:48,c:CY,bg:'rgba(40,30,0,.95)'});
      if(L('r3')>=0){card43(960,690,760,240,'배달용 오토바이 종합보험 가입률',q3>=0?'26.3%':'?',q3>=0?CRED:C.gold,{bs:96,by:30,ts:30});}
      srcLine('비즈니스워치 · SBS Biz · 뉴데일리 2025.12.15 — 금융감독원 · 보험개발원 발표 (유상운송용 1대당 평균 보험료 · 종합보험 가입률)');return;}
    if(L('r5')<0){
      group(560,480,1,0,P(L('r4'),0,.3),()=>{panel(-400,-260,800,520,{bg:'rgba(6,13,32,1)',bd:CBL});text('자기신체사고 보험료',0,-190,{f:'D',s:40,c:'#c9ced9'});text('연 약 28만 원',0,-90,{f:'D',s:64});text('20 ~ 30% 인하 검토',0,10,{f:'D',s:46,c:CBL});text('한 해 5만 6,000 ~ 8만 4,000원',0,120,{f:'D',s:40,c:CGRN,alpha:P(T,FR('r4',.55),.3)});});
      group(1360,480,1,0,P(T,FR('r4',.75),.3),()=>{panel(-400,-260,800,520,{bg:'rgba(6,13,32,1)',bd:CY});text('한 달로 나누면',0,-190,{f:'D',s:40,c:'#c9ced9'});text('1만 원 안 된다',0,-20,{f:'D',s:80,c:CY});text('첫해 한 달 55만 5,000원 앞에서',0,110,{f:'D',s:34,c:'#fff'});});
      srcLine('인사이트 · 비즈니스워치 2025.12.15 — 유상운송 자기신체사고 보험료 약 28만 원 · 20~30% 인하 검토 · 예시 계산 (python3): 28 × 0.2 = 5.6만 · × 0.3 = 8.4만');return;}
    const q5=K('r5',0);
    group(560,470,1,0,P(L('r5'),0,.3),()=>{panel(-400,-270,800,540,{bg:'rgba(6,13,32,1)',bd:q5>=0?CY:'rgba(255,255,255,.25)'});text('시간제 보험 가입 나이',0,-200,{f:'D',s:40,c:'#c9ced9'});
      text('만 24세 이상',0,-100,{f:'D',s:56,c:CREST});text('↓',0,-20,{f:'D',s:50,c:C.dim});text(q5>=0?'만 21세 이상':'?',0,70,{f:'D',s:q5>=0?70:80,c:q5>=0?CY:C.gold});
      text('만 21 ~ 23세 · 시간당 1,300원 수준 (전망)',0,180,{f:'D',s:30,c:'#fff',alpha:P(T,FR('r5',.7),.3),max:740});});
    if(L('r6')>=0)group(1360,470,1,0,P(L('r6'),0,.3),()=>{panel(-400,-270,800,540,{bg:'rgba(6,13,32,1)',bd:CGRN});text('시간제 보험 가입 오토바이',0,-200,{f:'D',s:40,c:'#c9ced9'});
      text('18만 6,000대',0,-70,{f:'D',s:90,c:CGRN});text('2025년 6월 말',0,30,{f:'D',s:36,c:'#fff'});text('적용 예정 2026년 1분기 · 실제 조건은 보험사마다',0,160,{f:'D',s:28,c:C.dim,alpha:P(T,FR('r6',.5),.3),max:740});});
    srcLine('인사이트 · 뉴데일리 · SBS Biz 2025.12.15 — 시간제 가입 연령 만 24세 → 21세 · 18만 6,000대 · 만 21~23세 1,300원은 보도의 전망');
  }},
  /* ── 손잡이 ── */
  knob:{draw(){
    const a=L('n1');
    text('달리는 시간을 바꾸면 · 한 시간에 나가는 보험료',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const q2=K('n2',0),q3=K('n3',0);
    const rows=[['첫해 연간 · 100시간',5550,'5,550원',CRED,q2>=0?KT('n2',0):1e9],['첫해 연간 · 250시간',2220,'2,220원',CORG,FR('n2',.95)],['시간제 · 몇 시간이든',1000,'1,000원',CY,FR('n3',.2)],['3년 차 연간 · 300시간',482,'482원',CGRN,CT('n4')+.5]];
    const X0=640,MW=1000;
    rows.forEach(([l,v,lb,col,t0],i)=>{const y=290+i*130;text(l,X0-30,y,{a:'right',f:'D',s:38,max:560});
      if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,MW,84,v*E.out(P(T,t0,.6)),6000,col,lb,{s:44,lc:col});});
    if(q3>=0&&L('n4')<0)stampBox('연간 = 고정비 · 시간제 = 변동비',960,800,q3,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    else if(L('n5')>=0)pill('3년 차 150시간 · 연간 14만 5,000 ≈ 시간제 15만 · 내 시간부터 잰다',960,800,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(L('n5'),0,.3)});
    else if(L('n4')>=0)pill('오래 · 많이 달릴수록 연간 보험이 유리',960,800,{s:34,bg:'rgba(53,224,138,.95)',alpha:P(T,FR('n4',.6),.3)});
    else srcLine('예시 계산 (python3): 55.5만 나누기 100 = 5,550 · 나누기 250 = 2,220 · 173.6만 나누기 12 나누기 300 = 482원');
  }},
  /* ── 체크 ── */
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('배달을 시작하기 전에 먼저 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','내 가입 경력','처음인지 · 몇 년째인지','오늘: 첫해 666만 · 3년 173.6만'],['k3','견적의 개수','같은 조건 · 여러 보험사','오늘: 104만 ~ 2,132만'],['k4','한 달 달릴 시간','연 보험료 나누기 12 나누기 시간','오늘: 100시간이면 5,550원'],
      ['k5','시간제 본전 시간','연 보험료 나누기 12 나누기 1,000','오늘: 3년 차 145시간'],['k6','같은 보장','두 보험의 보장 범위가 같은지','시간제 vs 연간']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('연 보험료 견적 180만 원 · 한 달 200시간 (예시)',0,-250,{f:'D',s:44,max:1540});text('시간당 1,000원 시간제와 어느 쪽이 쌀까?',0,-160,{f:'D',s:48,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('연간 180만 나누기 12 = 15만 원',0,-50,{f:'D',s:44,alpha:P(b,0,.3),max:1540});text('시간제 200 × 1,000 = 20만 원',0,30,{f:'D',s:44,alpha:P(T,FR('k8',.25),.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('연간 보험 · 5만 원 싸다',0,150,{f:'D',s:96,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(k,0,.3)});text('본전은 한 달 150시간',0,250,{f:'D',s:36,c:'#fff',alpha:P(k,.8,.3)});}else text('?',0,150,{f:'D',s:120,c:C.gold});});}
  }},
  /* ── 마무리 ── */
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('배달 라이더 보험료 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      bike43(330,520,.6,{move:true,alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['같은 380만 원 · 첫해 평균 견적','한 달 55만 5,000',CRED,b,.4],['3년 차 평균','한 달 14만 5,000',CGRN,b,3],['같은 조건 · 보험사 견적','20배',CY,b2,.3],['덜 달리면 시간제','고정비 → 변동비',CBL,b2,2.6]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,280+i*130,1180,l,v,col,{alpha:kk,ls:32,vs:38});});
    }else{
      bike43(420,500,.7,{move:true});drawMascot(1450,450,.6,'happy');
      stampBox('보험료는 달린 거리가 아니라 햇수와 견적에서 정해졌다',960,740,c,{s:40,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('보험 없이 달리라는 이야기가 아니다 · 사고 한 번의 값은 훨씬 크다',1100,180,{s:28,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('보험료 = 금감원 발표 · 협회 공시 보도 · 라이더 = 예시 · 📌 출처는 설명란',1100,180,{s:28,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 첫해 오토바이 보험료는 얼마였나요?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
