/* ════════════════════════════════════════════════════════════════════
   장면 (LF.46 무료배달 치킨 계산서 — 배달비는 없어진 게 아니라 메뉴마다 붙었다
   원문: 한국소비자연맹 2026.11.27 (연합 · 한민족센터 게재: 113곳 · 45곳 중 31곳 68.9% · 프랜차이즈 20곳 모두 · 일반 11/25 · 400 ~ 3,500원 · 1,000원 최다 · 포장 17/31)
         한국소비자단체협의회 2026.5.20 (디지털데일리 · 한경 매거진: 치킨 프랜차이즈 배달앱 평균 약 2,000원 · 일부 5,000원 이상 · 멤버십 4,990 → 7,890)
         디지털데일리 2025.11.18 (한 브랜드 순살 권장가 23,000 → 일부 매장 배달앱 25,000 · 본사 '가맹점 자율')
         한국소비자단체협의회 보도자료 2022.10.28 PDF (서울 2km 미만 배달비 최빈 대부분 3,000원) · 디지털데일리 2025.2.23 (중개 7.8% · LF.06)
   예시: 매장 20,000 · 앱 22,000 · 예전 배달비 3,000 · 사이드 +1,500 · 가게 쪽 수수료 5,644
   중심 그림: 치킨집 · 치킨 상자 · 매장 메뉴판 ↔ 배달앱 화면 · 영수증 두 장 · 손익 막대 · 가게 45곳 판.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['2','0','0','0','×','2','−','3','0','0','0','='];   // 2,000 × 2 − 3,000 = 1,000 (0 세기: 2 + 0 세 개 · 3 + 0 세 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col,max:o.lmax||400});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const fm=v=>Math.round(v).toLocaleString('ko-KR');
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d';

/* 동네 치킨집 (상표 없음) */
function shop46(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,150,240,16,0,0,7);ctx.fill();
  ctx.fillStyle=o.wall||'#f3e6cf';rr(-210,-120,420,270,8);ctx.fill();
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#fff4e0':'#d63a2f';ctx.beginPath();ctx.moveTo(-230+i*57.5,-120);ctx.lineTo(-172.5+i*57.5,-120);ctx.lineTo(-172.5+i*57.5,-72);ctx.arc(-201.25+i*57.5,-72,28.75,0,Math.PI);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#2b2f3a';rr(-220,-205,440,85,10);ctx.fill();text(o.sign||'동네 치킨',30,-162,{f:'D',s:46,c:'#FFC531',max:300});emoji('🍗',-150,-162,58);
  ctx.fillStyle=o.night?'#ffd77a':'#ffe9a8';rr(-180,-40,230,125,6);ctx.fill();ctx.fillStyle='#d9cdb7';rr(-190,85,250,24,4);ctx.fill();
  emoji('🍗',-65,22,74);ctx.fillStyle='#7a3b22';rr(85,-40,95,190,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(162,60,7,0,7);ctx.fill();
  if(o.tag)text(o.tag,0,215,{f:'D',s:o.ts||40,c:o.tc||'#fff',max:520});
});}
/* 치킨 상자 */
function box46(x,y,s,o={}){group(x,y,s,o.rot??0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,92,150,14,0,0,7);ctx.fill();
  ctx.fillStyle='#c98a4b';rr(-140,-40,280,130,10);ctx.fill();ctx.fillStyle='#e0a868';ctx.beginPath();ctx.moveTo(-150,-40);ctx.lineTo(150,-40);ctx.lineTo(120,-95);ctx.lineTo(-120,-95);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff6e6';rr(-70,0,140,56,10);ctx.fill();text(o.label||'치킨',0,30,{f:'D',s:34,c:'#7a3b22',max:130});emoji('🍗',-100,-62,46);
});}
/* 매장 메뉴판 */
function board46(x,y,s,rows,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const h=150+rows.length*92;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-290,-h/2+12,600,h,14);ctx.fill();ctx.fillStyle='#1f2a22';rr(-300,-h/2,600,h,14);ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=14;rr(-300,-h/2,600,h,14);ctx.stroke();
  text(o.title||'매장 메뉴판',0,-h/2+60,{f:'D',s:44,c:'#e8ecf5'});
  rows.forEach(([l,v,col],i)=>{const yy=-h/2+150+i*92;text(l,-260,yy,{a:'left',f:'D',s:42,c:'#e8ecf5',max:280});text(v,260,yy,{a:'right',f:'D',s:52,c:col||CY,max:240});});});}
/* 배달앱 화면 (상표 없음) */
function phone46(x,y,s,rows,o={}){group(x,y,s,o.rot??.02,o.alpha??1,()=>{const w=440,h=760;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+14,-h/2+16,w,h,48);ctx.fill();ctx.fillStyle='#101522';rr(-w/2,-h/2,w,h,48);ctx.fill();
  ctx.fillStyle='#f6f7fb';rr(-w/2+18,-h/2+40,w-36,h-80,30);ctx.fill();
  ctx.fillStyle=o.hc||'#2ec4b6';rr(-w/2+18,-h/2+40,w-36,110,30);ctx.fill();ctx.fillRect(-w/2+18,-h/2+110,w-36,40);
  text(o.title||'배달앱 · 동네 치킨',0,-h/2+98,{f:'D',s:34,c:'#fff',max:w-70});
  rows.forEach(([l,v,col],i)=>{const yy=-h/2+210+i*96;ctx.fillStyle='#fff';rr(-w/2+34,yy-40,w-68,82,14);ctx.fill();
    text(l,-w/2+56,yy+2,{a:'left',f:'D',s:32,c:'#2b2f3a',max:200});text(v,w/2-56,yy+2,{a:'right',f:'D',s:40,c:col||'#2b2f3a',max:190});});
  if(o.fee!=null){const yy=h/2-130;ctx.fillStyle='#e9fbf4';rr(-w/2+34,yy-40,w-68,82,14);ctx.fill();text('배달비',-w/2+56,yy+2,{a:'left',f:'D',s:32,c:'#2b2f3a'});text(o.fee,w/2-56,yy+2,{a:'right',f:'D',s:44,c:o.feec||'#14a37f',max:190});}
});}
/* 영수증 */
function receipt46(x,y,s,title,rows,total,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||600,h=210+rows.length*86;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,8);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,8);ctx.fill();
  text(title,0,-h/2+54,{f:'D',s:42,c:o.tc||'#2b2f3a',max:w-40});ctx.strokeStyle='rgba(0,0,0,.25)';ctx.setLineDash([10,8]);ctx.lineWidth=3;line(-w/2+24,-h/2+94,w/2-24,-h/2+94);
  rows.forEach(([l,v,col],i)=>{const yy=-h/2+142+i*86;text(l,-w/2+30,yy,{a:'left',f:'D',s:38,c:'#2b2f3a',max:w*.45});text(v,w/2-30,yy,{a:'right',f:'D',s:48,c:col||'#2b2f3a',max:w*.5});});
  const ty=h/2-58;line(-w/2+24,ty-46,w/2-24,ty-46);ctx.setLineDash([]);
  text('합계',-w/2+30,ty,{a:'left',f:'D',s:42,c:'#2b2f3a'});text(total[0],w/2-30,ty,{a:'right',f:'D',s:60,c:total[1]||'#2b2f3a',max:w*.6});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card46(x,y,w,h,t1,big,col,o={}){group(x,y,o.k??1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+56,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:w-40});text(big,0,o.by??20,{f:'D',s:o.bs||90,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-40,{f:'D',s:o.ss||28,c:o.subc||C.dim,max:w-40});});}
function arrow46(x1,y1,x2,y2,col,k=1){if(k<=0)return;ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=10;const xe=x1+(x2-x1)*k,ye=y1+(y2-y1)*k;line(x1,y1,xe,ye);const a=Math.atan2(y2-y1,x2-x1);ctx.beginPath();ctx.moveTo(xe+Math.cos(a)*26,ye+Math.sin(a)*26);ctx.lineTo(xe+Math.cos(a+2.4)*26,ye+Math.sin(a+2.4)*26);ctx.lineTo(xe+Math.cos(a-2.4)*26,ye+Math.sin(a-2.4)*26);ctx.closePath();ctx.fill();ctx.restore();}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1'),q0=K('o1',0),q1=K('o1',1);
      text('배달비 0원 치킨 · 두 마리를 시키면',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      box46(330,420,1,{alpha:P(a,0,.3)});box46(560,470,1,{alpha:P(a,.2,.3),rot:.04});
      pill('배달비 0원',450,640,{s:40,bg:'rgba(53,224,138,.95)',alpha:P(a,.4,.3)});
      rowBox(1300,330,980,'예전 · 배달비 따로',q0>=0?'43,000원':'?',q0>=0?'#fff':C.gold,{vs:56,alpha:P(a,.5,.3)});
      rowBox(1300,470,980,'무료배달 · 배달비 0원',q1>=0?'44,000원':'?',q1>=0?CRED:C.gold,{vs:56,alpha:P(a,.7,.3)});
      if(q1>=0)stampBox('+1,000원',1300,650,KT('o1',1),{s:80,c:CRED,bg:'rgba(40,10,10,.95)'});
      srcLine('예시 계산 (python3): 예전 20,000 × 2 + 배달비 3,000 = 43,000 · 무료배달 22,000 × 2 = 44,000');
    }else if(T<CT('o3')){
      const a=L('o2');
      text('같은 후라이드 한 마리',960,160,{f:'D',s:54,c:C.gold,max:1800});
      board46(480,470,.95,[['후라이드','20,000'],['양념','22,000','#c9ced9']],{alpha:P(a,0,.3)});
      phone46(1420,500,.8,[['후라이드','22,000',CRED],['양념','24,000','#8c93a3']],{fee:'0원',alpha:P(a,.3,.3)});
      arrow46(820,470,1180,470,CRED,E.out(P(a,.8,.5)));
      if(a>1.1)text('+2,000',1000,410,{f:'D',s:60,c:CRED,alpha:P(a,1.1,.3)});
      const q=K('o2',0);if(q>=0)stampBox('배달비 → 메뉴마다',1000,640,KT('o2',0),{s:54,c:CY,bg:'rgba(40,30,0,.95)'});
      srcLine('예시 가게 · 실제 가게가 아닙니다 · 매장 2만 원 / 앱 2만 2,000원');
    }else if(T<CT('o4')){
      const hb=L('o3');
      text('몇 마리부터 무료배달이 손해일까?',960,170,{f:'D',s:64,c:C.gold,alpha:P(hb,0,.3),max:1800});
      for(let i=0;i<4;i++){const k=E.back(P(hb,.3+i*.15,.35));if(k<=0)continue;group(420+i*360,440,k,0,1,()=>{panel(-150,-150,300,300,{bd:C.gold,bg:'rgba(255,197,49,.08)'});
        for(let j=0;j<=i;j++)emoji('🍗',-((i)*38)/2+j*38,-50,64);text((i+1)+'마리',0,40,{f:'D',s:44});text('?',0,110,{f:'D',s:60,c:C.gold});});}
      pill('힌트 · 2,000원과 3,000원의 비율',960,700,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o3',.4),.3)});
      pill('답은 4장에서',960,800,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o3',.75),.3)});
    }else{
      const k9=L('o4'),k10=L('o5'),q=K('o4',0);
      text('주문 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o4',.5)){pill('사이드 메뉴',420,320,{s:36,bg:'rgba(255,255,255,.92)',alpha:P(k9,0,.3)});pill('포장 주문',960,320,{s:36,bg:'rgba(255,255,255,.92)',alpha:P(k9,.6,.3)});
        if(q>=0)pill('더 낸 2,000원 · 사장님 손에?',1500,320,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(q,0,.3)});}
      for(let i=0;i<5;i++){const k=E.back(P(T,FR('o4',.55)+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['가격 차이 · 소비자연맹 · 소비자단체협의회','수수료 · 보도','주문 · 가게 숫자 = 예시'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,360+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('무료배달 치킨 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('배달비 0원 · 몇 마리부터 손해일까?',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    shop46(660,640,.85,{alpha:P(a,.2,.3)});drawMascot(1340,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 주문 ── */
  setup:{draw(){
    text('예시 주문 · 동네 프랜차이즈 치킨집',960,160,{f:'D',s:50,c:C.gold,max:1800});
    shop46(300,450,.8,{tag:'예시 가게'});
    const q2=K('s2',0),s3=L('s3'),qa=K('s3',0),qb=K('s3',1),s4=L('s4'),q4=K('s4',0),s5=L('s5');
    board46(900,440,.85,[['후라이드',q2>=0?'20,000':'?',q2>=0?CY:C.gold]],{alpha:P(L('s2'),0,.3)});
    if(s3>=0)phone46(1520,480,.78,[['후라이드',qa>=0?'22,000':'?',qa>=0?CRED:C.gold]],{fee:qb>=0?'0원':'?',feec:qb>=0?'#14a37f':C.gold,alpha:P(s3,0,.3)});
    if(qa>=0)text('+2,000',1250,360,{f:'D',s:56,c:CRED,alpha:P(qa,.3,.3)});
    if(s4>=0&&s5<0){group(820,760,1,0,P(s4,0,.3),()=>{panel(-560,-62,1120,124,{bg:'rgba(6,13,32,1)',bd:CBL});text('예전 · 메뉴 20,000 + 배달비',-120,4,{f:'D',s:40,max:760});text(q4>=0?'3,000':'?',400,4,{f:'D',s:56,c:q4>=0?CBL:C.gold});});}
    if(s5>=0){group(820,760,1,0,P(s5,0,.3),()=>{panel(-560,-62,1120,124,{bg:'rgba(6,13,32,1)',bd:CBL});text('서울 2km 안 배달비 최빈값 (2022)',-80,4,{f:'D',s:36,max:740});text('3,000원',400,4,{f:'D',s:52,c:CBL});});
      srcLine('한국소비자단체협의회 보도자료 2022.10.28 — 서울 25개 구 · 2km 미만 배달비 최빈값 대부분 3,000원 · 가게와 주문 숫자는 예시');}
    else srcLine('예시 가정 · 실제 가게가 아닙니다 · 세금은 뺐습니다');
  }},
  /* ── 영수증 두 장 ── */
  split:{draw(){
    const a=L('p1'),q2=K('p2',0),p3=L('p3'),q3=K('p3',0),q3b=K('p3',1),p4=L('p4');
    text('한 마리 · 영수증 두 장',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    const hideR=p4>=0?1-P(p4,0,.3):1;
    if(hideR>0){receipt46(540,500,.95,'예전 방식',[['후라이드','20,000'],['배달비','3,000',CBL]],[q2>=0?'23,000':'?',q2>=0?'#2b2f3a':'#b8860b'],{alpha:P(a,.2,.3)*hideR});
    receipt46(1380,500,.95,'무료배달',[['후라이드','22,000',CRED],['배달비','0','#14a37f']],[q3>=0?'22,000':'?',q3>=0?'#2b2f3a':'#b8860b'],{alpha:P(a,.4,.3)*hideR,rot:.02});}
    if(q3b>=0&&p4<0)stampBox('한 마리면 무료배달이 1,000원 싸다',960,800,KT('p3',1),{s:44,c:CGRN,bg:'rgba(0,40,20,.95)'});
    if(p4>=0)group(960,500,1,0,P(p4,0,.3),()=>{panel(-640,-130,1280,260,{bg:'rgba(6,13,32,1)',bd:CY});text('그럼 두 마리를 시키면?',0,-40,{f:'D',s:60,max:1200});for(let j=0;j<2;j++)emoji('🍗',-50+j*100,60,70);});
    if(p4<0)srcLine('예시 계산 (python3): 20,000 + 3,000 = 23,000 · 22,000 + 0 = 22,000 · 차이 1,000원');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    const fms=s=>s.replace(/\d+/g,m=>Number(m).toLocaleString('ko-KR'));
    if(done){small='2,000 × 2 − 3,000 =';bigS='1,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fms(parts[parts.length-1]||'0');if(parts.length>1)small=fms(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:80,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('두 마리를 시키면',1320,180,{f:'D',s:48,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const q2=K('c2',0),q3a=K('c3',0),q3b=K('c3',1);
    if(L('c2')>=0&&L('c3')<0){
      rowBox(1320,330,1000,'한 마리에 붙은 값 × 2',q2>=0?'4,000원':'?',q2>=0?CRED:C.gold,{vs:54});
      rowBox(1320,460,1000,'따로 내던 배달비 · 한 번','3,000원',CBL,{vs:50,alpha:P(T,FR('c2',.5),.3)});
      if(T>FR('c2',.75))text('차이 +1,000원',1320,590,{f:'D',s:52,c:CRED,alpha:P(T,FR('c2',.75),.3)});
    }
    if(L('c3')>=0&&L('c4')<0){
      rowBox(1320,330,1000,'예전 방식 · 두 마리','43,000원','#fff',{vs:52});
      rowBox(1320,460,1000,'무료배달 · 두 마리',q3a>=0?'44,000원':'?',q3a>=0?CRED:C.gold,{vs:56});
      if(q3b>=0)stampBox('배달비 0원이 1,000원 더 비싸다',1320,630,KT('c3',1),{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});
    }
    if(L('c4')>=0){const c4=L('c4');
      group(1320,360,1,0,P(c4,0,.3),()=>{panel(-500,-90,1000,180,{bg:'rgba(6,13,32,1)',bd:CBL});text('배달비',-330,0,{f:'D',s:44,c:CBL});text('주문 한 번에 한 번',120,0,{f:'D',s:44,max:560});});
      group(1320,580,1,0,P(T,FR('c4',.3),.3),()=>{panel(-500,-110,1000,220,{bg:'rgba(6,13,32,1)',bd:CRED});text('메뉴에 붙은 값',-280,-40,{f:'D',s:40,c:CRED,max:400});text('시킨 개수만큼 곱해진다',120,-40,{f:'D',s:38,max:560});
        for(let j=0;j<4;j++){const k=P(T,FR('c4',.4)+j*.25,.3);if(k>0)pill('+2,000',-330+j*220,50,{s:30,alpha:k,bg:'rgba(255,77,77,.95)'});}});
    }
    if(L('c2')>=0)text('예시 계산 (python3): 2,000 × 2 = 4,000 · 4,000 − 3,000 = 1,000 · 22,000 × 2 = 44,000 · 20,000 × 2 + 3,000 = 43,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 실제 숫자 ── */
  real:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6'),r7=L('r7');
    if(r3<0){
      text('2,000원은 어디서 왔나',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(r2<0){drawMascot(960,500,.9,'think',{alpha:P(a,0,.3)});srcLine('한국소비자단체협의회 · 한국소비자연맹 조사 (보도 인용)');return;}
      const q=K('r2',0);
      card46(960,470,1300,440,'한국소비자단체협의회 · 치킨 프랜차이즈 이중가격 조사 (2025년)',q>=0?'메뉴당 평균 약 2,000원':'?',q>=0?CY:C.gold,{bs:100,by:10,sub:'배달앱 값이 매장보다 · 일부 메뉴는 5,000원 넘게',ss:34,subc:'#fff',ts:36});
      srcLine('디지털데일리 · 한경 매거진 2026.5.20 — 한국소비자단체협의회 성명 (쿠팡이츠 무료배달 확대 비판) 속 조사 결과');
      return;}
    if(r5<0){
      text('배달앱 입점 음식점 113곳 · 직접 찾아간 45곳',960,160,{f:'D',s:48,c:C.gold,max:1800});
      const q3=K('r3',0),q4=K('r4',0);
      for(let i=0;i<45;i++){const cx=170+(i%9)*84,cy=290+Math.floor(i/9)*84,k=P(r3,i*.02,.25);if(k<=0)continue;
        const red=q3>=0&&(i<20||i<31);ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=red?CRED:'rgba(255,255,255,.2)';rr(cx,cy,70,70,12);ctx.fill();
        if(r4>=0&&i<20){ctx.strokeStyle=CY;ctx.lineWidth=5;rr(cx-3,cy-3,76,76,14);ctx.stroke();}ctx.restore();}
      if(r4>=0){text('프랜차이즈 20곳',170,745,{a:'left',f:'D',s:34,c:CY,alpha:P(r4,0,.3)});text('일반 25곳',590,745,{a:'left',f:'D',s:34,c:'#fff',alpha:P(r4,0,.3)});}
      rowBox(1400,330,820,'배달앱 값이 매장보다 비쌈',q3>=0?'31곳':'?',q3>=0?CRED:C.gold,{vs:56});
      if(q3>=0)text('68.9%',1400,450,{f:'D',s:90,c:CRED,alpha:P(q3,.2,.3)});
      if(r4>=0){rowBox(1400,590,820,'프랜차이즈',q4>=0?'20곳 중 20곳':'?',q4>=0?CY:C.gold,{vs:46,alpha:P(r4,0,.3)});rowBox(1400,710,820,'일반 음식점','25곳 중 11곳 (44%)','#fff',{vs:40,alpha:P(T,FR('r4',.6),.3)});}
      srcLine('한국소비자연맹 2026.11.27 발표 (연합뉴스 · 한민족센터 게재) — 2026.10.23 ~ 11.1 · 배달앱 네 곳 입점 113곳 · 방문 45곳');
      return;}
    text('메뉴 하나에 붙은 차이',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const X0=260,WB=1400,v2x=v=>X0+WB*v/4000,q5=K('r5',0);
    ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,300,WB,70,35);ctx.fill();
    const k=E.out(P(r5,.2,.6));ctx.fillStyle=CORG;rr(v2x(400),300,(v2x(3500)-v2x(400))*k,70,35);ctx.fill();
    text('400원',v2x(400),410,{f:'D',s:36,c:'#fff'});text('3,500원',v2x(3500),410,{f:'D',s:36,c:'#fff',alpha:k});
    if(q5>=0){ctx.fillStyle=CY;ctx.beginPath();ctx.moveTo(v2x(1000),290);ctx.lineTo(v2x(1000)-22,250);ctx.lineTo(v2x(1000)+22,250);ctx.closePath();ctx.fill();text('가장 많은 차이 1,000원',v2x(1000),224,{f:'D',s:38,c:CY,alpha:P(q5,0,.3)});}
    if(r6>=0&&r7<0){group(960,620,1,0,P(r6,0,.3),()=>{panel(-760,-120,1520,240,{bg:'rgba(6,13,32,1)',bd:CRED});text('한 브랜드 순살 메뉴 · 일부 매장 (2025.11 보도)',0,-60,{f:'D',s:36,max:1400});
      text('권장가 23,000',-330,30,{f:'D',s:60,c:'#fff'});arrow46(-60,30,80,30,CRED,1);text('배달앱 25,000',330,30,{f:'D',s:60,c:CRED});});
      if(T>FR('r6',.7))pill('본사 · 가맹점이 정하는 일',960,800,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('r6',.7),.3)});
      else srcLine('디지털데일리 2025.11.18 — 한 브랜드 일부 매장 순살 메뉴 배달앱 값 권장가 23,000 → 25,000원 · 본사 "가맹점 자율"');}
    else if(r7>=0){pill('가격 차이를 모은 공식 통계 · 아직 없음',960,560,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(r7,0,.3)});pill('오늘의 2,000원 = 협의회 평균을 예시로',960,680,{s:36,bg:'rgba(255,255,255,.92)',alpha:P(r7,1,.3)});}
    else srcLine('한국소비자연맹 2026.11.27 — 매장과 배달앱 가격 차이 메뉴 한 개 400 ~ 3,500원 · 1,000원 차이가 가장 많음');
  }},
  /* ── 본전선 ── */
  line:{draw(){
    const a=L('n1'),n2=L('n2'),n3=L('n3'),n4=L('n4'),n5=L('n5');
    if(n4<0){
      text('무료배달이 더 낸 돈 (예시)',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      const Y0=600,SC=.05,xs=[380,760,1140,1520],vals=[-1000,1000,3000,5000];
      ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=4;line(200,Y0,1720,Y0);text('0원',180,Y0,{a:'right',f:'D',s:30,c:'#fff'});
      const q0=K('n3',0),q1=K('n3',1);
      vals.forEach((v,i)=>{const t0=n3>=0?(i===0?CT('n3'):i===1?FR('n3',.3):i===2?KT('n3',0):KT('n3',1)):1e9;
        const k=E.out(P(T,t0,.5)),hh=Math.abs(v)*SC*k,col=v<0?CGRN:CRED;
        if(k>0){ctx.fillStyle=col;if(v<0)rr(xs[i]-80,Y0,160,hh,10);else rr(xs[i]-80,Y0-hh,160,hh,10);ctx.fill();
          text((v<0?'−':'+')+fm(Math.abs(v)),xs[i],v<0?Y0+hh+40:Y0-hh-36,{f:'D',s:44,c:col,alpha:P(T,t0,.3)});}
        text((i+1)+'마리',xs[i],v<0?Y0-40:Y0+50,{f:'D',s:38,c:'#fff',alpha:P(a,.2+i*.1,.3)});
        for(let j=0;j<=i;j++)emoji('🍗',xs[i]-i*17+j*34,v<0?Y0-100:Y0+110,40,{});});
      if(n2>=0){const q=K('n2',0),bx=(xs[0]+xs[1])/2;
        if(q>=0){ctx.save();ctx.setLineDash([14,10]);ctx.strokeStyle=CY;ctx.lineWidth=5;line(bx,260,bx,800);ctx.restore();
          group(bx,260,1,0,P(q,0,.3),()=>{panel(-170,-50,340,100,{bg:'rgba(40,30,0,1)',bd:CY});text('본전 1.5마리',0,4,{f:'D',s:44,c:CY});});}
        else text('3,000 나누기 2,000 = ?',960,260,{f:'D',s:44,c:C.gold});}
      srcLine('예시 계산 (python3): (22,000 × n) − (20,000 × n + 3,000) = 2,000n − 3,000 · n = 1, 2, 3, 4 → −1,000 · +1,000 · +3,000 · +5,000 · 본전 1.5마리');
      return;}
    text('붙는 값이 클수록 본전선은 짧아진다',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const rows=[['한 마리에 1,000원 붙으면','세 마리에서 같아짐',CBL],['2,000원 · 오늘 예시','1.5마리',CY],['3,000원 붙으면','한 마리에서 같아짐',CRED]];
    rows.forEach(([l,v,col],i)=>rowBox(960,300+i*135,1300,l,v,col,{vs:46,alpha:P(n4,i*.6,.3)}));
    const q=K('n4',0);if(q>=0&&n5<0)stampBox('본전선 = 배달비 나누기 붙는 값',960,740,KT('n4',0),{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
    if(n5>=0&&L('n5b')<0){pill('혼자 한 마리 · 무료배달이 쌈',560,760,{s:34,bg:'rgba(53,224,138,.95)',alpha:P(n5,0,.3)});pill('여럿이 두 마리 · 예전 방식이 쌈',1360,760,{s:34,bg:'rgba(255,77,77,.95)',alpha:P(T,FR('n5',.55),.3)});}
    if(L('n5b')>=0)stampBox('주문이 커질수록 손해로 넘어간다',960,740,CT('n5b')+.5,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
    if(n5<0&&q<0)srcLine('예시 계산 (python3): 3,000 나누기 1,000 = 3 · 나누기 2,000 = 1.5 · 나누기 3,000 = 1');
  }},
  /* ── 사이드 ── */
  side:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d5b=L('d5b'),d5c=L('d5c'),d6=L('d6');
    if(d4<0){
      text('값이 붙는 건 치킨만이 아니다',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      const q3=K('d3',0);
      board46(480,500,.9,[['후라이드','20,000'],['치즈볼','5,000'],['콜라 1.25L','2,500']],{alpha:P(a,.2,.3)});
      phone46(1400,500,.75,[['후라이드','22,000',CRED],['치즈볼',d3>=0?'6,000':'?',d3>=0?CRED:'#b8860b'],['콜라 1.25L',d3>=0?'3,000':'?',d3>=0?CRED:'#b8860b']],{fee:'0원',alpha:P(a,.4,.3)});
      if(d2>=0&&d3<0){const q=K('d2',0);if(q>=0)stampBox('메뉴 하나마다',940,760,KT('d2',0),{s:56,c:CY,bg:'rgba(40,30,0,.95)'});}
      if(d3>=0){pill('치즈볼 +1,000 · 콜라 +500 (예시)',940,320,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(d3,.3,.3)});
        group(940,760,1,0,P(d3,.5,.3),()=>{panel(-260,-60,520,120,{bg:'rgba(6,13,32,1)',bd:CRED});text('사이드 둘',-120,4,{f:'D',s:40});text(q3>=0?'+1,500':'?',120,4,{f:'D',s:56,c:q3>=0?CRED:C.gold});});}
      srcLine(d3>=0?'사이드 값과 차이는 예시 · 한국소비자연맹 2026.11.27: 가격 차이는 메뉴 한 개마다 400 ~ 3,500원':'한국소비자연맹 2026.11.27 — 매장과 배달앱 가격 차이는 메뉴 한 개에 400 ~ 3,500원');
      return;}
    text('주문마다 붙은 값 vs 예전 배달비 3,000원',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const X0=560,SC=.19,fx=X0+3000*SC;
    const orders=[[d4,'한 마리 + 사이드 둘',[2000,1000,500],K('d4',0),'+500',CRED],[d5,'두 마리 + 사이드 둘',[2000,2000,1000,500],K('d5',0),'+2,500',CRED],[d5b,'한 마리만',[2000],d5b,'−1,000 이득',CGRN],[d5c,'한 마리 · 5,000원 붙으면',[5000],K('d5c',0),'+2,000',CRED]];
    ctx.save();ctx.setLineDash([14,10]);ctx.strokeStyle=CBL;ctx.lineWidth=5;line(fx,230,fx,770);ctx.restore();text('예전 배달비 3,000',fx,215,{f:'D',s:32,c:CBL});
    orders.forEach(([t0,l,parts,q,res,rc],i)=>{if(t0<0)return;const y=290+i*140,al=P(t0,0,.3);
      text(l,X0-30,y,{a:'right',f:'D',s:38,c:'#fff',alpha:al,max:480});let xx=X0;
      parts.forEach((v,j)=>{const k=E.out(P(t0,.2+j*.25,.4));if(k<=0)return;const ww=v*SC*k;ctx.fillStyle=j===parts.length-1&&v===500?CORG:(v===1000?CORG:(v===5000?'#c0392b':CRED));ctx.globalAlpha*=1;rr(xx+2,y-45,ww-4,90,10);ctx.fill();if(k>.7)text(fm(v),xx+ww/2,y+2,{f:'D',s:30,c:'#14100a',max:ww-8});xx+=v*SC;});
      if(q>=0)text(res,Math.max(xx,fx)+30,y+2,{a:'left',f:'D',s:48,c:rc,alpha:P(q,0,.3),max:1880-Math.max(xx,fx)-40});});
    if(d6>=0)pill('메뉴 수가 늘수록 · 무료배달의 값이 커진다',960,815,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(d6,0,.3)});
    else srcLine('예시 계산 (python3): 2,000 + 1,000 + 500 = 3,500 · 2,000 × 2 + 1,500 = 5,500 (53,000 vs 50,500) · 2,000 − 3,000 = −1,000 · 5,000 − 3,000 = 2,000');
  }},
  /* ── 포장 · 회비 ── */
  hidden:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h4b=L('h4b'),h5=L('h5'),h6=L('h6');
    if(h4<0){
      text('직접 가지러 가면?',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      shop46(340,470,.8,{night:true,alpha:P(a,0,.3)});emoji('🚶',640+40*Math.min(1,Math.max(0,a)*.3),560,110);
      if(h2>=0&&h3<0){const q=K('h2',0);
        for(let i=0;i<31;i++){const cx=900+(i%8)*92,cy=270+Math.floor(i/8)*92,k=P(h2,i*.03,.25);if(k<=0)continue;ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=q>=0&&i<17?CRED:'rgba(255,255,255,.2)';rr(cx,cy,78,78,12);ctx.fill();ctx.restore();}
        text('이중가격 31곳',1220,660,{f:'D',s:36,c:'#fff'});if(q>=0)text('17곳 · 54.8% · 포장도 배달 값',1220,740,{f:'D',s:44,c:CRED,alpha:P(q,0,.3),max:900});
        srcLine('한국소비자연맹 2026.11.27 — 이중가격 31곳 중 17곳(54.8%)은 배달앱에서 포장으로 주문해도 배달 가격과 같음');}
      if(h3>=0){rowBox(1280,330,900,'매장에 들어가 주문',K('h3',0)>=0?'20,000원':'?',K('h3',0)>=0?CGRN:C.gold,{vs:52});
        rowBox(1280,470,900,'앱으로 포장 주문','22,000원',CRED,{vs:52,alpha:P(h3,0,.3)});
        stampBox('내 발로 가도 +2,000',1280,650,CT('h3')+.6,{s:52,c:CRED,bg:'rgba(40,10,10,.95)'});
        srcLine('예시 계산: 포장도 배달 값이면 22,000 − 20,000 = 2,000원');}
      return;}
    if(h5<0){
      text('연맹의 요구 · 그리고 온라인 조사',960,160,{f:'D',s:52,c:C.gold,max:1800});
      pill('포장 가격은 따로 정하게',560,290,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(h4,0,.3)});pill('매장과의 차이를 주문 전에 표시',1360,290,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(h4,.8,.3)});
      if(h4b>=0){const apps=[['A 앱',61,61],['B 앱',46,46],['C 앱',42,44],['D 앱',62,84]];
        apps.forEach(([l,v,t],i)=>{const y=430+i*100,k=P(h4b,.2+i*.25,.4);text(l,440,y,{a:'right',f:'D',s:36,c:'#fff',alpha:k});hbar(480,y,1000,60,v*E.out(k),t,v===t?CGRN:CY,k>.6?`${v} / ${t}곳 같음`:'',{s:36,lmax:330});});}
      srcLine('한국소비자연맹 2026.11.27 — 온라인 조사 · 배달과 포장이 모두 되는 매장의 할인 전 메뉴 값 비교 · 앱 이름은 가렸습니다');
      return;}
    text('회비까지 넣으면',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const q5=K('h5',0),q6=K('h6',0);
    card46(560,450,760,380,'한 쇼핑앱 멤버십 회비 (무료배달 도입 때)',q5>=0?'4,990 → 7,890원':'?',q5>=0?CY:C.gold,{bs:76,by:10,sub:'한 달 +2,900원',ss:40,subc:CRED});
    if(h6>=0)card46(1380,450,720,380,'오른 2,900원 나누기 한 달 4번 주문 (예시)',q6>=0?'한 번에 725원':'?',q6>=0?CRED:C.gold,{bs:80,by:10,sub:'회비엔 다른 혜택도 있다',ss:32,alpha:P(h6,0,.3)});
    if(L('h6b')>=0)pill('한 달 두 번이면 · 한 번에 1,450원',1380,740,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(L('h6b'),.3,.3)});
    srcLine('디지털데일리 2026.5.20 — 무료배달 도입 때 멤버십 4,990 → 7,890원 · 주문 횟수는 예시 (python3: 2,900 나누기 4 = 725 · 나누기 2 = 1,450)');
  }},
  /* ── 가게 쪽 ── */
  shop:{draw(){
    const a=L('g1'),g2=L('g2'),g3=L('g3'),g4=L('g4'),g5=L('g5'),g6=L('g6'),g7=L('g7');
    text('더 낸 2,000원은 사장님 손에 남을까?',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(g2<0){shop46(700,520,.9,{alpha:P(a,0,.3)});text('?',1300,500,{f:'D',s:240,c:C.gold,alpha:P(a,.4,.3)});return;}
    if(g3<0){const rows=[['앱 중개 수수료 7.8%','1,716원'],['결제 수수료 2.4%','528원'],['가게가 내는 배달비','3,400원']];
      rows.forEach(([l,v],i)=>rowBox(960,320+i*130,1200,l,v,CRED,{vs:48,alpha:P(T,FR('g2',.1+i*.2),.3)}));
      srcLine('디지털데일리 2025.2.23 (배달 상생요금제 상위 구간 중개 7.8% · 결제 · 점주 배달비) · LF.06 배달 분식 계산서와 같은 예시');return;}
    const X0=440,WB=1300,px=v=>WB*v/22000;
    const bar=(y,label,keep,cut,col,al,o={})=>{group(0,0,1,0,al,()=>{text(label,X0-30,y,{a:'right',f:'D',s:34,c:'#fff',max:380});
      ctx.fillStyle=CGRN;rr(X0,y-50,px(keep),100,10);ctx.fill();text(o.kl||fm(keep),X0+px(keep)/2,y+2,{f:'D',s:44,c:'#0b2416',max:px(keep)-20});
      if(cut>0){ctx.fillStyle=col;rr(X0+px(keep)+4,y-50,px(cut)-4,100,10);ctx.fill();text(fm(cut),X0+px(keep)+px(cut)/2,y+2,{f:'D',s:36,c:'#fff',max:px(cut)-10});}});};
    bar(300,'매장 20,000',20000,0,CRED,1);
    const q3=K('g3',0);bar(440,'앱 22,000',g4>=0?16356:22000-(q3>=0?5644:0),q3>=0?5644:0,CRED,P(g3,0,.3),{kl:K('g4',0)>=0?'16,356':'?'});
    if(K('g4',1)>=0&&g5<0)stampBox('매장보다 −3,644원',1200,580,KT('g4',1),{s:50,c:CRED,bg:'rgba(40,10,10,.95)'});
    if(g5>=0&&g6<0){const k=P(g5,.3,.4);ctx.save();ctx.globalAlpha*=k;ctx.strokeStyle=CY;ctx.lineWidth=8;rr(X0+px(16356),384,px(2000),112,10);ctx.stroke();ctx.restore();
      text('더 받은 2,000원',X0+px(16356)+px(1000),540,{f:'D',s:40,c:CY,alpha:k});
      const q=K('g5',0);if(q>=0)stampBox('나가는 돈의 3분의 1쯤을 메웠을 뿐',960,700,KT('g5',0),{s:46,c:CY,bg:'rgba(40,30,0,.95)'});}
    if(g6>=0)bar(600,'앱 20,000 (그대로)',14560,5440,CRED,P(g6,0,.3));
    if(g7>=0)pill('비용 구조 공개 요구 · 한국소비자단체협의회',960,790,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(g7,0,.3)});
    else srcLine('예시 계산 (python3): 22,000 × 7.8% = 1,716 · × 2.4% = 528 · + 3,400 = 5,644 → 16,356 · 20,000 이면 2,040 + 3,400 = 5,440 → 14,560 · 2,000 나누기 5,644 = 35%');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('주문 전에 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','한 마리에 붙은 값','앱 값 빼기 매장 메뉴판 값','오늘: 2,000원'],['k3','예전 배달비','같은 거리에서 따로 내던 값','오늘: 3,000원 (예시)'],['k4','본전 마리 수','배달비 나누기 붙은 값','오늘: 1.5마리'],
      ['k5','사이드 메뉴 수','메뉴 하나마다 붙는지','오늘: 사이드 둘 +1,500'],['k6','포장 값','앱 포장 = 매장 값인지','이중가격 31곳 중 17곳은 같음']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('한 마리에 3,000원 붙고 · 예전 배달비 4,000원 (예시)',0,-250,{f:'D',s:44,max:1540});text('몇 마리부터 무료배달이 손해일까?',0,-160,{f:'D',s:44,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('4,000 나누기 3,000 = 약 1.3마리',0,-50,{f:'D',s:44,alpha:P(b,0,.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('두 마리부터',0,110,{f:'D',s:110,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});text('두 마리 · 6,000원 대 4,000원 · +2,000원',0,240,{f:'D',s:38,c:'#fff',alpha:P(T,FR('k8',.6),.3),max:1540});}else text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('무료배달 치킨 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop46(330,520,.6,{alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['한 마리','무료배달이 1,000원 쌈',CGRN,b,.8],['두 마리','1,000원 더',CRED,b,3.2],['네 식구 · 두 마리 + 사이드 둘','2,500원 더',CRED,b,5],['더 낸 2,000원','앱과 배달로 나가는 돈을 메움',CY,b2,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,280+i*130,1180,l,v,col,{alpha:kk,ls:30,vs:36});});
    }else{
      shop46(420,500,.7);drawMascot(1450,450,.6,'happy');
      stampBox('배달비는 메뉴판에 나눠 적혀 있었다',960,740,c,{s:46,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('주문 전에 · 앱 값과 매장 메뉴판 값을 나란히',1100,180,{s:32,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('가격 차이 = 소비자연맹 · 소비자단체협의회 · 수수료 = 보도 · 가게 = 예시 · 📌 설명란',1100,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 동네 치킨, 앱에선 얼마 더?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
