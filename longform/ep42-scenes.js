/* ════════════════════════════════════════════════════════════════════
   장면 (LF.42 삼겹살 1인분 계산서 — 값은 그대로, 200g → 150g
   원문: 세계일보 2026.8.1 (참가격 서울 200g 환산 2만 1,321원 · 1년 전 2만 447원 · 1인분 100~250g 제각각)
         조선비즈 2024.1.14 (종로 20곳 160g 11 · 150g 7 · 200g 2 · 200g 두 곳 2만 1,000원 · 서울 200g 2021 1만 6,866 → 2023 1만 9,211원)
         뉴스와 2026.8.10 (축평원 삼겹살 소비자가 100g 2,596원 · 7월 돼지 도매 kg 6,236원 전년보다 약 2% 낮음 · 삼겹살 수입 +46.2%)
         정부 생활법령정보 (식품위생법 시행규칙 별표 17 — 식육 100g당 가격, 1인분 값을 쓰면 무게도 함께)
   예시: 1인분 200g 1만 8,000원 · 고기 1g 20원 · 둘이 600g · 한 달 500상 · 가게 비용 1,700만
         한 상 54,000 − 12,000 = 42,000 → 150g 4인분 60,000 / 3인분 45,000
   중심 그림: 고깃집 · 불판 위 고기 줄 · 메뉴판 · 계산서 · 500상 점판.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','8','0','0','0','÷','1','5','0','='];   // 18,000 ÷ 150 = 120 (0 세기: 18000 = 0 세 개, 150 = 0 하나)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
function fmtExpr(s){return s.replace(/\d+(\.\d+)?/g,m=>m.includes('.')?m:Number(m).toLocaleString('ko-KR'));}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d', CPINK='#ff9aa8';

/* 고깃집 (상표 없음 · '삼겹살' 일반 간판) */
function shop42(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{const w=560,L0=-280;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,232,w*.58,14,0,0,7);ctx.fill();
  ctx.fillStyle='#3a2a24';rr(L0,-200,w,430,10);ctx.fill();
  ctx.fillStyle='#b3261e';rr(L0+16,-196,w-32,72,8);ctx.fill();text('삼겹살 · 생고기',0,-158,{f:'D',s:44,c:'#fff3d6'});
  ctx.fillStyle='#ffd23f';for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(L0+40+i*60,-108,9,0,7);ctx.fill();}
  ctx.fillStyle='#ffb35a';rr(L0+30,-70,300,210,6);ctx.fill();
  ctx.fillStyle='rgba(120,40,10,.55)';for(let i=0;i<2;i++){ctx.beginPath();ctx.ellipse(L0+105+i*150,90,52,16,0,0,7);ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(L0+90+i*90,10-((T*40+i*30)%60),10,18,0,0,7);ctx.fill();}
  ctx.strokeStyle='#2a1a14';ctx.lineWidth=7;rr(L0+30,-70,300,210,6);ctx.stroke();
  ctx.fillStyle='#6b3a22';rr(L0+370,-60,170,288,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(L0+515,90,9,0,7);ctx.fill();
  ctx.fillStyle='#2a1a14';rr(L0+20,160,340,70,6);ctx.fill();
});}
/* 삼겹살 한 줄 (100g = 한 줄) · k = 남은 길이 비율 */
function strip42(x,y,s,k=1,o={}){group(x,y,s,o.rot??0,o.alpha??1,()=>{const w=300*k,h=58;
  ctx.fillStyle='#f2a6a0';rr(-150,-h/2,w,h,14);ctx.fill();
  ctx.fillStyle='#fff1e6';ctx.fillRect(-150+8,-h/2+12,Math.max(0,w-16),8);ctx.fillRect(-150+8,-h/2+32,Math.max(0,w-16),6);
  ctx.fillStyle='#d9776f';ctx.fillRect(-150+8,-h/2+22,Math.max(0,w-16),6);
  if(o.cook){ctx.fillStyle='rgba(150,70,20,.45)';for(let i=0;i<Math.floor(w/40);i++)ctx.fillRect(-150+14+i*40,-h/2,6,h);}
});}
/* 둥근 불판 + 고기 줄 n개(소수 = 반 줄) */
function grill42(x,y,s,n,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,230,330,30,0,0,7);ctx.fill();
  ctx.fillStyle='#2b2b2f';ctx.beginPath();ctx.arc(0,0,250,0,7);ctx.fill();ctx.strokeStyle='#55565c';ctx.lineWidth=14;ctx.beginPath();ctx.arc(0,0,250,0,7);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.08)';ctx.lineWidth=4;for(let i=-4;i<=4;i++)line(-230,i*50,230,i*50);
  const full=Math.floor(n),half=n-full,tot=Math.ceil(n),y0=-(tot-1)*36;
  for(let i=0;i<tot;i++){const k=i<full?1:half;strip42(0,y0+i*72,.72,k,{cook:o.cook});}
  if(o.ghost){for(let i=tot;i<o.ghost;i++){const yy=-(o.ghost-1)*36+i*72;ctx.save();ctx.setLineDash([10,8]);ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=4;rr(-108,yy-21,216,42,10);ctx.stroke();ctx.restore();}}
  if(o.label)text(o.label,0,300,{f:'D',s:o.ls||40,c:o.lc||'#fff',max:600});
});}
/* 메뉴판 (나무판) · rows = [[이름, 값, 색]] */
function menu42(x,y,s,rows,o={}){group(x,y,s,o.rot??0,o.alpha??1,()=>{const w=o.w||560,lh=o.lh||86,h=120+rows.length*lh;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,14);ctx.fill();
  ctx.fillStyle='#6b4423';rr(-w/2,-h/2,w,h,14);ctx.fill();ctx.fillStyle='#835632';rr(-w/2+14,-h/2+14,w-28,h-28,10);ctx.fill();
  text(o.title||'메뉴',0,-h/2+60,{f:'D',s:44,c:'#ffe9b0'});
  rows.forEach(([l,v,col],i)=>{const yy=-h/2+130+i*lh;text(l,-w/2+40,yy,{a:'left',f:'D',s:o.ls||38,c:'#fff3d6',max:w*.55});text(v,w/2-40,yy,{a:'right',f:'D',s:o.vs||44,c:col||'#fff',max:w*.45});});
});}
/* 계산서 종이 */
function doc42(x,y,s,title,lines,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||620,lh=o.lh||64,h=o.h||(130+lines.length*lh);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,10);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,10);ctx.fill();
  ctx.fillStyle=o.head||'#5a2a22';rr(-w/2,-h/2,w,80,10);ctx.fill();ctx.fillRect(-w/2,-h/2+56,w,24);text(title,0,-h/2+42,{f:'D',s:o.ts||36,c:'#fff',max:w-40});
  lines.forEach(([l,r,col,t0,hl],i)=>{if(t0!==undefined&&T<t0)return;const yy=-h/2+120+i*lh,k=t0!==undefined?P(T,t0,.3):1;ctx.save();ctx.globalAlpha*=k;
    if(hl){ctx.fillStyle=hl;rr(-w/2+14,yy-lh/2+6,w-28,lh-12,8);ctx.fill();}
    text(l,-w/2+30,yy,{a:'left',f:'D',s:o.ls||30,c:'#2b2f3a',max:w*.56});if(r)text(r,w/2-30,yy,{a:'right',f:'D',s:o.rs||34,c:col||'#2b2f3a',max:w*.42});
    ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;line(-w/2+26,yy+lh/2,w/2-26,yy+lh/2);ctx.restore();});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card42(x,y,w,h,t1,big,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+60,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:w-40});text(big,0,o.by??30,{f:'D',s:o.bs||96,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-44,{f:'D',s:o.ss||28,c:C.dim,max:w-40});});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o4')){
      const a=L('o1'),q1=K('o1',0),b=L('o2'),c3=L('o3'),hb=L('o3b');
      if(hb<0){
        const n=b<0?6:6-1.5*E.out(P(b,.2,.8));
        grill42(560,500,1,n,{cook:true,ghost:b>=0?6:0,alpha:P(a,0,.3),label:b>=0?'같은 3인분 · 여섯 줄 → 네 줄 반':'둘이 3인분 · 고기 여섯 줄',lc:b>=0?CRED:'#fff'});
        menu42(1350,420,1,[['삼겹살 1인분',q1>=0?'18,000원':'?',q1>=0?'#fff':C.gold],['무게',b>=0?'150g':'200g',b>=0?CRED:'#ffe9b0'],['3인분',q1>=0?'54,000원':'?',CY]],{title:'메뉴 (예시)',alpha:P(a,.3,.3)});
        if(c3>=0)group(1350,780,1,0,P(c3,0,.3),()=>{panel(-470,-70,940,140,{bg:'rgba(6,13,32,1)',bd:CY});text(T>FR('o3',.55)?'무게는 −25% · 값은 몇 % 올랐을까?':'값은 그대로 · 200g → 150g',0,4,{f:'D',s:40,c:T>FR('o3',.55)?C.gold:'#fff',max:900});});
        else srcLine('예시 가게 · 1인분 무게와 값은 예시 가정 · 세금 제외');
      }else{
        const q0=K('o3b',0);
        text('답은 고기 50g이 아니라 · 손님의 다음 주문',960,180,{f:'D',s:52,c:C.gold,alpha:P(hb,0,.3),max:1800});
        group(560,520,1,0,P(hb,.2,.3),()=>{panel(-380,-260,760,520,{bg:'rgba(6,13,32,1)',bd:q0>=0?CY:'rgba(255,255,255,.25)'});text('힌트 · 둘이 먹는 무게',0,-190,{f:'D',s:38,c:'#fff'});
          grill42(0,40,.55,6,{cook:true});text('600g 그대로',0,210,{f:'D',s:40,c:CY,alpha:P(T,FR('o3b',.6),.3)});});
        group(1360,520,1,0,P(T,FR('o3b',.3),.3),()=>{panel(-380,-260,760,520,{bg:'rgba(6,13,32,1)',bd:q0>=0?CRED:'rgba(255,255,255,.25)'});text('다음 주문',0,-190,{f:'D',s:38,c:'#fff'});
          text('한 접시 더?',0,-40,{f:'D',s:80,c:q0>=0?CRED:C.gold});text('그대로 3인분?',0,90,{f:'D',s:60,c:'#c9ced9'});});
        srcLine('힌트 · 답은 영상 안에서');
      }
    }else{
      const k9=L('o4'),k10=L('o5');
      text('고깃집 메뉴판에서 먼저 볼 숫자',960,230,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      for(let i=0;i<5;i++){const k=E.back(P(k9,.3+i*.15,.35));if(k<=0)continue;group(320+i*320,470,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['가격 통계 · 한국소비자원 참가격','보도 · 세계일보 · 조선비즈 · 뉴스와','가게 숫자 · 예시 가정'].forEach((s,i)=>{const k=P(k10,.4+i*1.2,.3);if(k>0)pill(s,360+i*600,750,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('삼겹살 1인분 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('값은 1만 8,000원 그대로 · 200g → 150g',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    shop42(620,640,.6,{alpha:P(a,.2,.3)});drawMascot(1350,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 가게 ── */
  setup:{draw(){
    text('예시 가게 · 동네 골목 삼겹살집',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const q2=K('s2',0),q4=K('s4',0),q6=K('s6',0);
    if(L('s3')<0){
      shop42(480,560,.85,{});
      if(L('s2')>=0)group(1340,500,1,0,P(L('s2'),0,.3),()=>{panel(-470,-240,940,480,{bg:'rgba(6,13,32,1)',bd:CY});
        text('1인분 200g · 1만 8,000원',0,-160,{f:'D',s:44,max:880});
        text('둘이 3인분 = 고기 600g',0,-70,{f:'D',s:44,c:'#c9ced9',max:880});
        text(q2>=0?'한 상 5만 4,000원':'한 상 ?',0,90,{f:'D',s:q2>=0?80:96,c:q2>=0?CY:C.gold,max:880});});
      srcLine(L('s2')>=0?'예시 계산 (python3): 18,000 × 3 = 54,000원 · 술 · 밥은 따로 두고 고기만':'예시 가정 · 실제 가게가 아닙니다');return;}
    doc42(560,480,.95,'한 상 (둘이 3인분 · 예시)',[
      ['고기 매출 3인분','54,000원','#1f6fb0',CT('s3')-.4],
      ['고기 600g × 1g 20원','−12,000원','#c0392b',FR('s3',.55),'rgba(255,154,168,.25)'],
      ['한 상 몫',q4>=0?'42,000원':'?',q4>=0?'#1f7a3a':'#c08a00',CT('s4'),q4>=0?'rgba(53,224,138,.25)':null]],{w:760,lh:74,ls:32,rs:38});
    if(L('s5')>=0)doc42(1380,500,.95,'한 달 500상 (하루 20상 × 25일)',[
      ['고기 매출','2,700만','#1f6fb0',CT('s5')],['한 상 몫 × 500','2,100만','#1f7a3a',FR('s5',.6)],
      ['인건비 · 월세 · 반찬 · 숯 · 공과금','−1,700만','#c0392b',CT('s6'),'rgba(255,77,77,.12)'],
      ['사장님 손에 남는 돈',q6>=0?'400만':'?',q6>=0?'#1f7a3a':'#c08a00',FR('s6',.5),q6>=0?'rgba(53,224,138,.25)':null]],{w:820,lh:70,ls:28,rs:36,rot:.02});
    srcLine('예시 계산 (python3): 600 × 20 = 12,000 · 54,000 − 12,000 = 42,000 · 42,000 × 500 = 2,100만 − 1,700만 = 400만 · 고기 1g 20원은 예시 (마트 소비자가 1g 26원보다 낮게)');
  }},
  /* ── 1인분 쪼개기 ── */
  split:{draw(){
    const a=L('p1');
    text('1인분 1만 8,000원을 쪼개면 (예시)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=160,WW=1600,Y=420,HH=170,q2=K('p2',0),q3=K('p3',0);
    const parts=[['고기 200g',4000,CPINK,q2>=0?KT('p2',0):1e9,'4,000원'],['가게 비용 몫',11333,CREST,FR('p3',.35),'1만 1,333원'],['남는 돈',2667,CGRN,q3>=0?KT('p3',0):1e9,'2,667원']];
    let xx=X0;
    ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,Y-HH/2,WW,HH,20);ctx.fill();
    parts.forEach(([l,v,col,t0,lb],i)=>{const ww=WW*v/18000;
      if(T>=t0){const k=E.out(P(T,t0,.5));ctx.fillStyle=col;rr(xx+3,Y-HH/2,(ww-6)*k,HH,16);ctx.fill();if(k>.6){text(lb,xx+ww/2,Y,{f:'D',s:i===2?44:56,c:'#14100a',max:ww-16});text(l,xx+ww/2,Y+130,{f:'D',s:36,c:col,max:Math.max(ww,260)});}}
      else text('?',xx+ww/2,Y,{f:'D',s:60,c:C.gold});xx+=ww;});
    if(q2>=0)stampBox('고기 = 1인분 값의 22%',600,680,q2+.3,{s:46,c:CPINK,bg:'rgba(40,10,20,.95)'});
    if(L('p4')>=0)pill('1인분 값의 대부분 = 불을 켜 두고 사람을 쓰는 값',1250,700,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(L('p4'),0,.3)});
    srcLine('예시 계산 (python3): 200 × 20 = 4,000 · 1,700만 나누기 1,500인분 = 11,333 · 18,000 − 4,000 − 11,333 = 2,667원');
  }},
  /* ── 200g → 150g ── */
  shrink:{draw(){
    const a=L('x1');
    text('고기값 · 인건비가 오르면 · 사장님의 두 갈래',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const q=K('x2',0),pick=q>=0?P(q,0,.4):0;
    group(560,500,1,0,P(a,.2,.3)*(1-.6*pick),()=>{panel(-370,-250,740,500,{bg:'rgba(6,13,32,1)',bd:CBL});text('값을 올린다',0,-180,{f:'D',s:46,c:CBL});
      menu42(0,40,.8,[['1인분 200g','2만 원 넘게',CRED]],{title:'메뉴',w:620});});
    group(1360,500,1+.06*pick,0,P(a,.4,.3),()=>{panel(-370,-250,740,500,{bg:'rgba(6,13,32,1)',bd:pick>0?CY:CGRN,lw:pick>0?8:4});text('값은 두고 무게를 줄인다',0,-180,{f:'D',s:44,c:CGRN,max:760});
      menu42(0,40,.8,[['1인분 '+(q>=0?'150g':'200g'),'18,000원',q>=0?CRED:'#fff']],{title:'메뉴',w:620});});
    if(q>=0)stampBox('값은 그대로 · 1인분 150g',1360,800,q+.2,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 가게 · 두 갈래 모두 예시 가정');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='18,000 ÷ 150 =';bigS='120원';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fmtExpr(parts[parts.length-1]||'0');if(parts.length>1)small=fmtExpr(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:80,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('1g에 얼마일까 · 값 나누기 무게',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    const q2=KE('c2',.6),q3=K('c3',0);
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    if(L('c2')>=0){
      rowBox(1320,330,1000,'200g · 1만 8,000원','1g 90원',CBL,{vs:48});
      rowBox(1320,460,1000,'150g · 1만 8,000원',q2>=0?'1g 120원':'?',q2>=0?CRED:C.gold,{vs:52});
      if(q3>=0&&L('c4')<0)stampBox('무게 −25% · 1g 값 +33%',1320,640,q3,{s:52,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(L('c4')>=0)rowBox(1320,640,1000,'200g으로 환산하면','2만 4,000원',CY,{vs:52,alpha:P(L('c4'),0,.3)});
      text('예시 계산 (python3): 18,000 나누기 200 = 90 · 나누기 150 = 120 · 120 나누기 90 = 1.333 · 120 × 200 = 24,000원',1330,872,{s:22,w:700,c:C.dim,max:1060});
    }
  }},
  /* ── 실제 숫자 ── */
  real:{draw(){
    const a=L('r0');
    if(L('r1')<0){
      text('한 손님의 이야기 (2024년 1월 보도)',960,170,{f:'D',s:48,c:C.gold,alpha:P(a,0,.3),max:1800});
      grill42(520,500,.9,T>FR('r0',.45)?2:3,{cook:true,ghost:3,label:T>FR('r0',.45)?'2인분 · 세 줄 → 두 줄':'2인분 · 세 줄',lc:T>FR('r0',.45)?CRED:'#fff'});
      group(1330,480,1,0,P(T,FR('r0',.55),.3),()=>{ctx.fillStyle='#fff';rr(-470,-120,940,240,30);ctx.fill();ctx.beginPath();ctx.moveTo(-300,120);ctx.lineTo(-340,180);ctx.lineTo(-240,120);ctx.fill();
        text('"올해부터 1인분이',0,-40,{f:'D',s:48,c:C.ink});text('200g에서 150g으로"',0,40,{f:'D',s:48,c:'#c0392b'});});
      srcLine('조선비즈 2024.1.14 — 서울 서대문구 한 손님이 항의하자 가게가 한 답');return;}
    if(L('r3')<0){
      text('서울 종로 식당 20곳 · 삼겹살 1인분 무게 (2024년 1월 보도)',960,170,{f:'D',s:46,c:C.gold,alpha:P(a,0,.3),max:1800});
      const q=K('r2',0);
      [['160g',11,CORG,FR('r2',.05)],['150g',7,CRED,FR('r2',.15)],['200g',2,CGRN,q>=0?KT('r2',0):1e9]].forEach(([l,v,col,t0],i)=>{const y=320+i*130;text(l,400,y,{a:'right',f:'D',s:50,c:col});
        if(T<t0||L('r2')<0){text('?',460,y,{f:'D',s:50,c:C.gold});return;}
        const k=P(T,t0,.25);for(let j=0;j<v;j++){if(j>=Math.ceil(v*k))break;strip42(520+j*100,y,.3,1);}text(v+'곳',520+v*100+10,y,{a:'left',f:'D',s:48,c:col});});
      if(T>FR('r2',.7))pill('200g 두 곳의 1인분 = 2만 1,000원',960,740,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('r2',.7),.3)});
      srcLine('조선비즈 2024.1.14 — 서울 종로구 식당 20곳 삼겹살 1인분 중량 비교 (한 줄 = 한 곳)');return;}
    if(L('r4')<0){
      text('같은 기사 · 서울의 한 고깃집 사장님',960,170,{f:'D',s:48,c:C.gold,max:1800});
      if(L('r3b')>=0){const q=K('r3b',0),X0=560,MW=1000;text('서울 삼겹살 200g 값 (통계청 인용 · 같은 기사)',960,270,{f:'D',s:40,c:'#fff'});
        [['2021년',16866,'1만 6,866원',CBL,CT('r3b')+.3],['2023년',19211,'1만 9,211원',CORG,FR('r3b',.4)]].forEach(([l,v,lb,col,t0],i)=>{const y=420+i*150;text(l,X0-30,y,{a:'right',f:'D',s:44});if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,MW,90,v*E.out(P(T,t0,.6)),22000,col,lb,{s:44,lc:col});});
        ctx.strokeStyle='rgba(255,77,77,.8)';ctx.setLineDash([12,8]);ctx.lineWidth=4;line(X0+MW*20000/22000,330,X0+MW*20000/22000,680);ctx.setLineDash([]);text('2만 원',X0+MW*20000/22000,705,{f:'D',s:30,c:CRED});
        if(q>=0)stampBox('2년 새 +14%',1500,780,q,{s:46,c:CORG,bg:'rgba(40,20,0,.95)'});
        srcLine('조선비즈 2024.1.14 — 통계청 자료 인용 서울 삼겹살 200g 평균 가격 (2021 · 2023)');return;}
      group(960,450,1,0,P(L('r3'),0,.3),()=>{ctx.fillStyle='#fff';rr(-800,-160,1600,320,36);ctx.fill();
        text('"200g으로 유지하려면 2만 원을 넘게 받아야 하는데',0,-50,{f:'D',s:46,c:C.ink,max:1520});text('손님들의 저항 심리가 너무 커서 어쩔 수 없다"',0,40,{f:'D',s:46,c:'#c0392b',max:1520});});
      drawMascot(1650,700,.45,'worry');
      srcLine('조선비즈 2024.1.14 — 서울 마포구 고깃집 사장님 인터뷰 · 같은 기사: 서울 삼겹살 200g 2021 1만 6,866원 → 2023 1만 9,211원 (통계청 인용)');return;}
    text('한국소비자원 참가격 · 서울 삼겹살 외식비',960,170,{f:'D',s:50,c:C.gold,max:1800});
    const q4=K('r4',0),q5=K('r5',0);
    group(560,480,1,0,P(L('r4'),0,.3),()=>{panel(-400,-250,800,500,{bg:'rgba(6,13,32,1)',bd:q4>=0?CY:'rgba(255,255,255,.25)'});text('가게마다 1인분 무게',0,-180,{f:'D',s:38,c:'#c9ced9'});
      text('100g ~ 250g',0,-90,{f:'D',s:64});text('↓',0,0,{f:'D',s:60,c:C.dim});text(q4>=0?'200g으로 맞춘다':'?',0,100,{f:'D',s:q4>=0?60:80,c:q4>=0?CY:C.gold});});
    if(L('r5')>=0)group(1360,480,1,0,P(L('r5'),0,.3),()=>{panel(-400,-250,800,500,{bg:'rgba(6,13,32,1)',bd:q5>=0?CRED:'rgba(255,255,255,.25)'});text('2026년 6월 · 200g 환산',0,-180,{f:'D',s:38,c:'#c9ced9'});
      text(q5>=0?'2만 1,321원':'?',0,-50,{f:'D',s:q5>=0?92:110,c:q5>=0?CRED:C.gold});text('1년 전 2만 447원 · +4.3%',0,80,{f:'D',s:40,c:'#fff',alpha:P(T,FR('r5',.5),.3)});text('메뉴판 평균이 아니라 무게를 맞춘 값',0,170,{f:'D',s:30,c:C.dim,alpha:P(T,FR('r5',.7),.3)});});
    const q6=K('r6',0);
    if(q6>=0)stampBox('무게를 줄여도 통계엔 오른 값',960,800,q6,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('세계일보 2026.8.1 — 한국소비자원 가격정보종합포털 참가격 서울 삼겹살 외식비 (200g 환산)');
  }},
  /* ── 값 vs 무게 ── */
  why:{draw(){
    const a=L('w1');
    text('같은 1g 120원 · 받는 방법 두 가지',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const q2=K('w2',0),q5=K('w5',0);
    group(560,440,1,0,P(L('w2'),0,.3),()=>{text('값을 올리면',0,-160,{f:'D',s:44,c:CBL});menu42(0,-20,.9,[['1인분 200g',q2>=0?'24,000원':'?',q2>=0?CRED:C.gold]],{title:'메뉴',w:620});});
    if(L('w3')>=0)group(1360,440,1,0,P(L('w3'),0,.3),()=>{text('무게를 줄이면',0,-160,{f:'D',s:44,c:CGRN});menu42(0,-20,.9,[['1인분 150g','18,000원','#fff']],{title:'메뉴',w:620});});
    if(L('w4')>=0){[560,1360].forEach((x,i)=>rowBox(x,610,700,'둘이 600g',i===0?'24,000 × 3':'18,000 × 4',CY,{vs:40,alpha:P(L('w4'),.2+i*.2,.3)}));
      text('어느 쪽이든 7만 2,000원',960,705,{f:'D',s:46,c:CY,alpha:P(T,FR('w4',.45),.3)});}
    if(L('w4b')>=0&&L('w5')<0)pill('무게를 줄이면 손님이 메뉴판 앞에서 돌아서지 않는다',960,790,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(L('w4b'),0,.3)});
    if(q5>=0){text('메뉴판에서 안다',560,790,{f:'D',s:40,c:CBL,alpha:P(T,FR('w5',.1),.3)});text('불판에서 안다',1360,790,{f:'D',s:40,c:CRED,alpha:P(q5,0,.3)});}
    else srcLine('예시 계산 (python3): 24,000 × 3 = 18,000 × 4 = 72,000원 · 1g 120원 = 24,000 나누기 200 = 18,000 나누기 150');
  }},
  /* ── 한 접시 더 ── */
  more:{draw(){
    const a=L('m1');
    text('손님 1 · 늘 먹던 만큼 먹는다 (예시)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('m5')<0){
      grill42(420,500,.85,6,{cook:true,label:'600g = 150g × 4인분',lc:CY});
      const q2=K('m2',0),q4=K('m4',0);
      if(L('m2')>=0)doc42(1260,430,.95,'계산서 (둘이 · 예시)',[
        ['3인분 200g (전)','54,000원','#2b2f3a'],['4인분 150g (후)',q2>=0?'72,000원':'?',q2>=0?'#c0392b':'#c08a00',undefined,q2>=0?'rgba(255,77,77,.15)':null],
        ['가게가 쓴 고기','600g · 12,000원','#2b2f3a',CT('m3'),'rgba(255,197,49,.25)']],{w:880,lh:76,ls:32,rs:38});
      if(L('m3')>=0&&L('m4')<0)pill('고기를 한 점도 덜 주지 않았다',1260,720,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('m3',.5),.3)});
      if(L('m4')>=0){rowBox(1260,720,880,'한 상 몫 42,000원 →',q4>=0?'60,000원':'?',q4>=0?CGRN:C.gold,{vs:48});
        if(T>FR('m4',.6))text('한 달 500상이면 +900만 원',1260,820,{f:'D',s:40,c:CGRN,alpha:P(T,FR('m4',.6),.3)});}
      srcLine('예시 계산 (python3): 18,000 × 4 = 72,000 − 12,000 = 60,000 · (60,000 − 42,000) × 500 = 900만');return;}
    const q=K('m5',0);
    text('손님이 줄어도 본전이 되는 선',960,260,{f:'D',s:44,c:'#fff'});
    const X0=260,WW=1400,Y=430;
    ctx.fillStyle=CGRN;rr(X0,Y-60,WW,120,20);ctx.fill();text('500상 × 60,000원 = 3,000만',X0+WW*.35,Y,{f:'D',s:46,c:'#14100a'});
    if(q>=0){const k=E.out(P(q,0,.6));ctx.fillStyle=CRED;rr(X0+WW*(1-.3*k),Y-60,WW*.3*k,120,20);ctx.fill();if(k>.7)text('−30% (150상)',X0+WW*.85,Y,{f:'D',s:40,c:'#fff'});
      ctx.fillStyle=CBL;rr(X0,Y+110,WW*.7,90,16);ctx.fill();text('350상 × 60,000원 = 2,100만 = 전과 같다',X0+WW*.35,Y+156,{f:'D',s:36,c:'#14100a',max:WW*.68});}
    else text('?',X0+WW*.85,Y+150,{f:'D',s:70,c:C.gold});
    if(T>FR('m5',.55))stampBox('버는 돈 = 아낀 고기가 아니라 더 시킨 한 접시',960,780,FR('m5',.55),{s:42,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): 1 − 42,000 나누기 60,000 = 0.3 · 350 × 60,000 = 2,100만');
  }},
  /* ── 그대로 3인분 (어두운 장) ── */
  same:{draw(){
    const a=L('n1');
    text('손님 2 · 3인분만 시키고 덜 먹고 간다 (예시)',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('n4')<0){
      grill42(420,500,.85,4.5,{cook:true,ghost:6,label:'450g = 150g × 3인분',lc:CRED});
      const q2=K('n2',0);
      if(L('n2')>=0)doc42(1260,430,.95,'계산서 (둘이 · 예시)',[
        ['3인분 150g','54,000원','#2b2f3a'],['가게가 쓴 고기','450g · 9,000원','#2b2f3a'],['아낀 고기 150g',q2>=0?'3,000원':'?',q2>=0?'#1f7a3a':'#c08a00',undefined,q2>=0?'rgba(53,224,138,.2)':null]],{w:880,lh:76,ls:32,rs:38});
      if(L('n3')>=0){rowBox(1260,720,880,'한 상 몫 42,000원 →','45,000원',CGRN,{vs:48,alpha:P(L('n3'),0,.3)});
        if(T>FR('n3',.5))text('한 달 +150만 원',1260,820,{f:'D',s:40,c:CGRN,alpha:P(T,FR('n3',.5),.3)});}
      srcLine('예시 계산 (python3): 450 × 20 = 9,000 · 54,000 − 9,000 = 45,000 · 3,000 × 500 = 150만');return;}
    if(L('n5')<0){
      const q=K('n4',0),COLS=25,ROWS=20,CS=24,X0=960-COLS*CS/2,Y0=250;
      text('한 달 500상 · 한 점 = 한 상',X0+COLS*CS/2,Y0-40,{f:'D',s:30,c:'#c9ced9'});
      for(let r=0;r<ROWS;r++)for(let c2=0;c2<COLS;c2++){const i=r*COLS+c2,lost=q>=0&&i>=500-33&&P(T,KT('n4',0)+(i-467)*.02,.2)>0;ctx.fillStyle=lost?CRED:'rgba(53,224,138,.75)';ctx.beginPath();ctx.arc(X0+c2*CS+CS/2,Y0+r*CS+CS/2,8,0,7);ctx.fill();}
      group(1640,470,1,0,1,()=>{panel(-230,-150,460,300,{bg:'rgba(6,13,32,1)',bd:q>=0?CRED:'rgba(255,255,255,.25)'});text('본전이 되는 손님',0,-90,{f:'D',s:32,c:'#c9ced9'});text(q>=0?'33상':'?',0,10,{f:'D',s:96,c:q>=0?CRED:C.gold});text('하루 한두 상',0,100,{f:'D',s:32,c:'#fff',alpha:q>=0?P(q,.5,.3):0});});
      if(L('n4b')>=0){const qb=K('n4b',0);card42(330,560,560,520,'반은 한 접시 더 · 반은 그대로',qb>=0?'본전 20%':'?',qb>=0?CY:C.gold,{ts:28,bs:80,by:40,sub:'한 상 평균 52,500 · 한 달 +525만',ss:24,alpha:P(L('n4b'),0,.3)});}
      srcLine('예시 계산 (python3): 1 − 42,000 나누기 45,000 = 0.0667 · 500 × 0.0667 = 33.3상 · 나누기 25일 = 하루 1.3상 · 섞이면 (60,000 + 45,000) 나누기 2 = 52,500 → 1 − 42,000 나누기 52,500 = 20%');return;}
    card42(560,480,720,440,'손님이 한 접시 더 시키면','+900만',CGRN,{sub:'한 달 · 30% 떠나도 본전'});
    card42(1360,480,720,440,'그대로 먹고 떠나면','33상',CRED,{sub:'하루 한두 상에 +150만이 0원',alpha:P(T,FR('n5',.35),.3)});
    pill('같은 50g · 손님의 다음 행동이 값을 정한다',960,800,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('n5',.6),.3)});
  }},
  /* ── 고기값이 내려도 ── */
  meat:{draw(){
    const a=L('g1');
    text('고기값이 내리면 1인분도 내려갈까',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('g4')<0){
      const X0=560,MW=1000,q=K('g2',0);
      [['마트 · 200g',5192,'5,192원',CPINK,FR('g2',.35)],['식당 · 200g 환산',21321,'2만 1,321원',CRED,FR('g2',.6)]].forEach(([l,v,lb,col,t0],i)=>{const y=330+i*150;text(l,X0-30,y,{a:'right',f:'D',s:40});
        if(T<t0||L('g2')<0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,MW,90,v*E.out(P(T,t0,.6)),24000,col,lb,{s:44,lc:col});});
      if(q>=0&&L('g3')<0)stampBox('마트 값 = 식당의 약 4분의 1',960,640,q,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
      if(L('g3')>=0){card42(620,690,640,280,'7월 돼지 도매가격','약 −2%',CBL,{bs:72,by:10,ts:30,sub:'1년 전보다'});card42(1300,690,640,280,'올해 삼겹살 수입량',K('g3',0)>=0?'+46.2%':'?',K('g3',0)>=0?CORG:C.gold,{bs:72,by:10,ts:30,sub:'1~7월 · 1년 전보다',alpha:P(T,FR('g3',.45),.3)});}
      srcLine('뉴스와 2026.8.10 — 축산물품질평가원 국내산 삼겹살 소비자가격 100g 2,596원 · 돼지 도매 1kg 6,236원 · 식당 값은 참가격 서울 2026.6');return;}
    const X0=160,WW=1600,Y=380,HH=150,q4=K('g4',0);
    text('우리 가게 1인분 150g · 1만 8,000원',960,250,{f:'D',s:40,c:'#fff'});
    ctx.fillStyle=CPINK;rr(X0,Y-HH/2,WW*3000/18000,HH,16);ctx.fill();text('고기 3,000',X0+WW*3000/36000,Y,{f:'D',s:40,c:'#14100a'});
    ctx.fillStyle=CREST;rr(X0+WW*3000/18000+6,Y-HH/2,WW*15000/18000-6,HH,16);ctx.fill();text('가게를 여는 값 · 남는 돈 1만 5,000',X0+WW*(3000+7500)/18000,Y,{f:'D',s:44,c:'#14100a'});
    if(q4>=0){const k=P(q4,0,.4);ctx.fillStyle=`rgba(255,197,49,${k})`;rr(X0+WW*2700/18000,Y-HH/2-20,WW*300/18000,HH+40,6);ctx.fill();text('고기값 −10% = 300원',X0+WW*2850/18000,Y+150,{a:'left',f:'D',s:44,c:CY,alpha:k});text('1인분 값의 1.7%',X0+WW*2850/18000,Y+215,{a:'left',f:'D',s:36,c:'#fff',alpha:P(q4,.5,.3)});}
    else text('?',X0+WW*2850/18000,Y+160,{f:'D',s:60,c:C.gold});
    if(L('g5')>=0)pill('1인분 값은 고기값을 따라 움직이지 않는다',960,760,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(L('g5'),0,.3)});
    else srcLine('예시 계산 (python3): 150 × 20 = 3,000 · 3,000 × 10% = 300 · 300 나누기 18,000 = 1.7%');
  }},
  /* ── 메뉴판 읽는 법 ── */
  menu:{draw(){
    const a=L('l1');
    text('고깃집 가격표 · 정부 생활법령 안내',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const q1=K('l1',0),q3=K('l3',0);
    menu42(620,470,1,[['삼겹살 100g',q1>=0?'○○원':'?',q1>=0?CY:C.gold],['(1인분 150g',L('l2')>=0?'△△원)':'',CORG]],{title:'가격표 (예시)',w:760,lh:100,ls:44,vs:46});
    if(q1>=0&&L('l3')<0)pill('식육은 100g당 가격 · 1인분 값을 쓰면 무게도 함께',620,770,{s:30,bg:'rgba(255,255,255,.92)'});
    if(L('l2b')>=0&&L('l3')<0)group(1430,480,1,0,P(L('l2b'),0,.3),()=>{panel(-420,-230,840,460,{bg:'rgba(6,13,32,1)',bd:CY});text('100g 값으로 줄 세우면',0,-160,{f:'D',s:38,c:'#c9ced9'});
      text('200g 2만 4,000원',0,-70,{f:'D',s:46,c:CBL});text('150g 1만 8,000원',0,10,{f:'D',s:46,c:CGRN});text('= 100g 1만 2,000원',0,120,{f:'D',s:56,c:CY,alpha:P(T,FR('l2b',.6),.3)});});
    if(L('l3')>=0){rowBox(1430,360,700,'200g 1인분 · 100g',L('l3')>=0?'9,000원':'',CBL,{vs:46});rowBox(1430,490,700,'150g 1인분 · 100g',q3>=0?'1만 2,000원':'?',q3>=0?CRED:C.gold,{vs:46});
      if(T>FR('l3',.6))pill('1인분 값보다 100g 값이 먼저',1430,640,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('l3',.6),.3)});}
    srcLine('정부 생활법령정보 — 「식품위생법 시행규칙」 별표 17 제7호 터목 (예: 갈비 100그램 ○○원 (1인분 150그램 △△원)) · 우리 가게 값은 예시');
  }},
  /* ── 체크 ── */
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('고깃집 메뉴판에서 먼저 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','1인분 무게','200g인지 150g인지','오늘: 200g → 150g'],['k3','100g 값','1인분 값 나누기 무게 × 100','오늘: 9,000 → 1만 2,000원'],['k4','200g 환산','참가격 서울 평균과 견준다','서울 2026.6: 2만 1,321원'],
      ['k5','우리가 먹는 무게','둘이면 보통 몇 그램?','오늘: 둘이 600g'],['k6','한 상 계산서','먹는 무게 × 1g 값','오늘: 600g × 120원 = 7만 2,000원']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('1인분 160g · 1만 7,000원 (예시)',0,-250,{f:'D',s:46,max:1540});text('200g으로 환산하면?',0,-160,{f:'D',s:50,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0)text('1만 7,000 나누기 160 × 200',0,-40,{f:'D',s:46,alpha:P(b,0,.3),max:1540});
      const k=K('k8',0);if(k>=0){text('2만 1,250원',0,120,{f:'D',s:140,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});text('서울 평균 2만 1,321원과 거의 같다',0,240,{f:'D',s:36,c:'#fff',alpha:P(k,.8,.3)});}else text('?',0,120,{f:'D',s:130,c:C.gold});});}
  }},
  /* ── 마무리 ── */
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('삼겹살 1인분 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      grill42(330,520,.7,4.5,{cook:true,ghost:6,alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['1인분 1만 8,000원 · 200g → 150g','메뉴판 그대로',CBL,b,.4],['1g 값 90원 → 120원','+33%',CRED,b,2.5],['손님이 한 접시 더 시키면','한 달 +900만',CGRN,b2,.3],['그대로 먹고 떠나면','하루 한두 상에 0원',CY,b2,2.6]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,280+i*130,1180,l,v,col,{alpha:kk,ls:32,vs:38});});
    }else{
      shop42(420,500,.6,{});drawMascot(1450,450,.6,'happy');
      stampBox('1인분은 값이 아니라 무게로 오르고 있었다',960,720,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('줄인 가게가 나쁘다는 이야기가 아니다 · 가게를 여는 값이 더 올랐다면',1100,180,{s:28,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('통계 = 참가격·보도 · 가게 숫자 = 예시 가정 · 📌 출처는 설명란',1100,180,{s:28,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 동네 삼겹살 1인분은 몇 g?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
