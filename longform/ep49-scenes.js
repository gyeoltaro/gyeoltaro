/* ════════════════════════════════════════════════════════════════════
   장면 (LF.49 가맹 빵집 제빵기사 계산서 — 용역 청구서 650만 · 기사 월급 300만 · 직접 쓰면 약 500만 · 빵집 365일 vs 기사 245일
   원문: 뉴스토마토 2026.8.10 (용역비 600 ~ 700만 · 월급 300만 선 · 3,268곳 중 1,928곳 59% · 회사 해명 30% 지원 · 자회사 2025 영업손실 약 45억)
         뉴스토마토 2026.9.8 (매출이 많아도 10% 남짓) · 근로기준법 [시행 2026.12.10] 제50조 · 제55조 · 제60조
   예시: 매출 5,000만 · 남는 돈 500만 · 청구서 650만 · 대체 일당 15만 · 하루 8시간 · 하루 매출 160만 · 몫 40% · 1년 결원 6일
   중심 그림: 동네 가맹 빵집(상표 없음) · 제빵기사(흰 모자) · 청구서 · 365칸 달력 · 쌓이는 막대(월급 · 보험 · 퇴직금 · 빈 날) · 저울 대신 두 칸 비교.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['6','5','0','0','0','0','0','−','3','0','0','0','0','0','0','='];   // 6,500,000 − 3,000,000 = 3,500,000 (0 세기: 65 + 0 다섯 개 · 3 + 0 여섯 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d', CPUR='#c08bff';

/* 제빵기사 (흰 모자 · 앞치마) */
function baker49(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(0,150,90,14,0,0,7);ctx.fill();
  ctx.fillStyle=o.shirt||'#f4f6fb';rr(-70,10,140,140,34);ctx.fill();
  ctx.fillStyle=o.apron||'#c98b4a';rr(-46,40,92,110,12);ctx.fill();
  ctx.fillStyle='#f2c9a0';ctx.beginPath();ctx.arc(0,-34,46,0,7);ctx.fill();
  ctx.fillStyle='#2b2f3a';ctx.beginPath();ctx.arc(-15,-36,5,0,7);ctx.arc(15,-36,5,0,7);ctx.fill();
  ctx.strokeStyle='#2b2f3a';ctx.lineWidth=4;ctx.beginPath();if(o.sad)ctx.arc(0,-6,12,Math.PI*1.15,Math.PI*1.85);else ctx.arc(0,-22,12,.2*Math.PI,.8*Math.PI);ctx.stroke();
  ctx.fillStyle='#fff';rr(-44,-110,88,40,8);ctx.fill();ctx.beginPath();ctx.arc(-26,-112,24,0,7);ctx.arc(0,-124,28,0,7);ctx.arc(26,-112,24,0,7);ctx.fill();
  if(o.bread){ctx.fillStyle='#d9954a';ctx.beginPath();ctx.ellipse(0,60,58,24,0,0,7);ctx.fill();ctx.strokeStyle='#a8692c';ctx.lineWidth=4;for(let i=-1;i<=1;i++){line(i*22-8,50,i*22+8,70);}}
  if(o.tag)text(o.tag,0,o.ty??200,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:420});
});}
/* 동네 가맹 빵집 (상표 없음) */
function shop49(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,165,260,18,0,0,7);ctx.fill();
  ctx.fillStyle=o.wall||'#f3e6d4';rr(-230,-120,460,285,8);ctx.fill();
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#fff4ea':'#2f6fb0';ctx.beginPath();ctx.moveTo(-250+i*62.5,-120);ctx.lineTo(-187.5+i*62.5,-120);ctx.lineTo(-187.5+i*62.5,-74);ctx.arc(-218.75+i*62.5,-74,31.25,0,Math.PI);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#2b2f3a';rr(-240,-210,480,90,10);ctx.fill();text(o.sign||'동네 빵집',34,-165,{f:'D',s:48,c:'#FFC531',max:320});emoji('🥐',-160,-166,58);
  ctx.fillStyle=o.night?'#ffd77a':'#ffe9b8';rr(-200,-36,250,135,6);ctx.fill();ctx.fillStyle='#cdbfa9';rr(-210,99,270,24,4);ctx.fill();
  for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#d9954a':'#c27a36';ctx.beginPath();ctx.ellipse(-170+i*48,80,22,13,0,0,7);ctx.fill();}
  for(let i=0;i<4;i++){ctx.fillStyle='#e0a95e';ctx.beginPath();ctx.ellipse(-160+i*58,20,24,15,0,0,7);ctx.fill();}
  ctx.fillStyle='#6b4a2f';rr(90,-36,105,200,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(175,70,7,0,7);ctx.fill();
  if(o.closed){ctx.fillStyle='rgba(0,0,0,.55)';rr(-230,-120,460,285,8);ctx.fill();}
  if(o.tag)text(o.tag,0,225,{f:'D',s:o.ts||40,c:o.tc||'#fff',max:560});
});}
/* 청구서 (종이) */
function bill49(x,y,s,title,rows,total,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||600,h=210+rows.length*80;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,8);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,8);ctx.fill();
  ctx.fillStyle=o.hc||'#2f6fb0';rr(-w/2,-h/2,w,20,8);ctx.fill();
  text(title,0,-h/2+60,{f:'D',s:40,c:o.tc||'#2b2f3a',max:w-40});ctx.strokeStyle='rgba(0,0,0,.25)';ctx.setLineDash([10,8]);ctx.lineWidth=3;line(-w/2+24,-h/2+98,w/2-24,-h/2+98);
  rows.forEach(([l,v,col],i)=>{const yy=-h/2+144+i*80;text(l,-w/2+30,yy,{a:'left',f:'D',s:32,c:'#2b2f3a',max:w*.52});text(v,w/2-30,yy,{a:'right',f:'D',s:44,c:col||'#2b2f3a',max:w*.44});});
  const ty=h/2-58;line(-w/2+24,ty-46,w/2-24,ty-46);ctx.setLineDash([]);
  text(o.tl||'청구 금액',-w/2+30,ty,{a:'left',f:'D',s:38,c:'#2b2f3a'});text(total[0],w/2-30,ty,{a:'right',f:'D',s:56,c:total[1]||'#2b2f3a',max:w*.55});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card49(x,y,w,h,t1,big,col,o={}){group(x,y,o.k??1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+56,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:w-40});text(big,0,o.by??20,{f:'D',s:o.bs||90,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-40,{f:'D',s:o.ss||28,c:o.subc||C.dim,max:w-40});});}
/* 가로 쌓기 막대: parts = [[값, 색, 라벨, 보이는 정도 0~1]] · 단위 만 원 · px = 만 원당 픽셀 */
function stack49(x,y,h,parts,px,o={}){let cx=x;parts.forEach(([v,col,lab,k])=>{if(k<=0)return;const w=v*px*E.out(Math.min(1,k));ctx.save();ctx.globalAlpha*=Math.min(1,k*2);ctx.fillStyle=col;rr(cx,y,Math.max(4,w-4),h,10);ctx.fill();
  if(lab&&w>60)text(lab,cx+w/2,y+h/2+4,{f:'D',s:o.ls||30,c:o.lc||'#0b1220',max:w-16});ctx.restore();cx+=w;});return cx;}
/* 365칸 달력: 53열 × 7행 · 칸 색은 fnCol(i) */
function year49(x,y,cell,fnCol,k=1){for(let i=0;i<365;i++){const c=Math.floor(i/7),r=i%7;const q=P(k*60,c*.9,.8);if(q<=0)continue;ctx.save();ctx.globalAlpha*=q;ctx.fillStyle=fnCol(i);rr(x+c*cell,y+r*cell,cell-5,cell-5,4);ctx.fill();ctx.restore();}}
function person49(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,-46,26,0,7);ctx.fill();rr(-34,-14,68,74,22);ctx.fill();});}
function xMark49(x,y,s,col=CRED){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=12*s;ctx.lineCap='round';line(x-30*s,y-30*s,x+30*s,y+30*s);line(x+30*s,y-30*s,x-30*s,y+30*s);ctx.restore();}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1'),q=K('o1',0);
      text('가맹 빵집 · 매달 오는 청구서',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      baker49(480,480,1.5,{bread:true,alpha:P(a,0,.3),tag:'새벽에 굽는 제빵기사',ty:230});
      bill49(1300,470,1.05,'제빵기사 용역 청구서',[['기사','1명'],['기간','한 달']],[q>=0?'650만 원':'?',q>=0?'#c0392b':'#b8860b'],{alpha:P(a,.2,.3),w:640});
      srcLine('예시 금액 · 보도 속 용역비 한 달 600만 ~ 700만 원의 가운데 (뉴스토마토 2026.8.10)');
    }else if(T<CT('o3')){
      const a=L('o2'),q=K('o2',0);
      text('청구서 650만 원 · 기사 월급은?',960,160,{f:'D',s:56,c:C.gold,max:1800});
      const X0=260,px=2.1;
      text('청구서',X0,300,{a:'left',f:'D',s:34,c:'#fff'});
      stack49(X0,330,110,[[650,'rgba(255,255,255,.25)','650만 원',P(a,0,.5)]],px,{lc:'#fff',ls:40});
      text('기사 월급',X0,520,{a:'left',f:'D',s:34,c:'#fff'});
      if(q>=0)stack49(X0,550,110,[[300,CBL,'300만 원',P(q,0,.5)],[350,'rgba(255,197,49,.25)','?',P(q,.6,.5)]],px,{ls:44});
      else text('?',X0+140,605,{f:'D',s:90,c:C.gold});
      if(T>FR('o2',.7))pill('나머지 350만 원은 어디로?',960,770,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o2',.7),.3)});
      srcLine('뉴스토마토 2026.8.10 — 제빵기사 월급은 월 300만 원 선 · 용역비 나머지 세부 내역은 점주에게 공개 안 됨');
    }else if(T<CT('o4')){
      const hb=L('o3'),q=K('o3',0);
      text('같은 기사를 직접 쓰면?',960,170,{f:'D',s:62,c:C.gold,alpha:P(hb,0,.3),max:1800});
      baker49(520,470,1.3,{alpha:P(hb,0,.3)});
      card49(1260,450,760,320,'사장님이 직접 쓰면 · 한 달',q>=0?'약 500만 원':'?',q>=0?CRED:C.gold,{bs:110,alpha:P(hb,.2,.3)});
      pill('힌트 · 빵집이 쉬지 않는 날',960,740,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o3',.55),.3)});
      pill('답은 5장에서',960,820,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o3',.8),.3)});
    }else{
      const k9=L('o4'),k10=L('o5'),q=K('o4',0);
      text('계약 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o4',.55)){['청구서 쪼개기','기사의 진짜 값','지원의 위치','사장님이 굽는 날'].forEach((s,i)=>pill(s,330+i*420,320,{s:36,bg:i===1?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.5,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o4',0):FR('o4',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['용역비 · 월급 · 가맹점 수 = 보도','법 기준 = 근로기준법','빵집 숫자 = 예시'].forEach((s,i)=>{const k=P(k10,.4+i*1.4,.3);if(k>0)pill(s,360+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('제빵기사 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('청구서 650만 원, 기사 한 명의 진짜 값은?',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    shop49(560,640,.85,{alpha:P(a,.2,.3)});baker49(1010,640,1,{bread:true,alpha:P(a,.25,.3)});drawMascot(1420,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 빵집 ── */
  setup:{draw(){
    const s2=L('s2'),s3=L('s3'),s4=L('s4'),s4b=L('s4b'),s5=L('s5');
    text('예시 빵집 · 한 제빵 프랜차이즈의 동네 가맹점',960,160,{f:'D',s:48,c:C.gold,max:1800});
    shop49(380,500,.9,{tag:'예시 가게'});
    if(s4<0){
      const q0=K('s2',0),q1=K('s2',1);
      if(s2>=0){rowBox(1290,330,900,'한 달 매출',q0>=0?'5,000만 원':'?',q0>=0?CY:C.gold,{vs:50});
        rowBox(1290,460,900,'사장님께 남는 돈',q1>=0?'500만 원':'?',q1>=0?CGRN:C.gold,{vs:50});}
      if(s3>=0){const k=P(s3,0,.3);card49(1290,650,620,180,'매출의','10%',CGRN,{alpha:k,bs:80,by:30});}
      srcLine(s3>=0?'예시 가정 · 점주들 "매출이 많아도 비용을 빼면 10% 남짓" (뉴스토마토 2026.9.8)':'예시 가정 · 실제 가게가 아닙니다 · 세금은 뺐습니다');
      return;}
    baker49(1060,480,1.25,{bread:true,alpha:P(s4,0,.3)});
    group(1560,440,1,0,P(s4,.5,.3),()=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,120,0,7);ctx.fill();ctx.strokeStyle='#2b2f3a';ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,0,120,0,7);ctx.stroke();
      ctx.lineWidth=10;ctx.lineCap='round';line(0,0,0,-70);line(0,0,Math.cos(-Math.PI/2+5/12*Math.PI*2)*90,Math.sin(-Math.PI/2+5/12*Math.PI*2)*90);text('새벽 5시',0,170,{f:'D',s:40,c:C.gold});});
    if(s4b>=0)pill('하루 8시간 · 생지를 굽는다',1300,720,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(s4b,.3,.3)});
    if(s5>=0)srcLine('예시 가정 · 매출 5,000만 · 남는 돈 500만 · 근무 시간은 예시 · 실제 가게가 아닙니다');
  }},
  /* ── 청구서 쪼개기 ── */
  split:{draw(){
    const a=L('p1'),q0=K('p2',0),p3=L('p3');
    text('제빵기사 용역 청구서 · 한 달',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    baker49(380,480,1.3,{alpha:P(a,0,.3)});
    bill49(1050,480,.95,'제빵기사 용역 청구서',[['보도 속 범위','600 ~ 700만'],['오늘 계산',q0>=0?'650만 원':'?',q0>=0?'#2f6fb0':'#b8860b'],['기사 월급',p3>=0?'300만 원':'?','#2f6fb0']],[p3>=0?'?':'','#b8860b'],{alpha:P(a,.2,.3),w:660,tl:'월급을 빼면'});
    if(p3>=0)pill('월급을 빼면 얼마가 남을까?',1580,700,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(p3,.4,.3)});
    srcLine('뉴스토마토 2026.8.10 — 제빵기사 1명당 매달 600만 ~ 700만 원 · 월급 300만 원 선 · 650만 원은 가운데로 둔 예시');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    const fms=s=>s.replace(/\d+/g,m=>Number(m).toLocaleString('ko-KR'));
    if(done){small='6,500,000 − 3,000,000 =';bigS='3,500,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fms(parts[parts.length-1]||'0');if(parts.length>1)small=fms(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?70:80,f:'D',c:done?'#b0302a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('청구서 − 기사 월급',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const q2=K('c2',0);
    if(L('c2')>=0){
      rowBox(1320,320,1000,'월급 말고 청구서에 남는 돈',q2>=0?'350만 원':'?',q2>=0?CRED:C.gold,{vs:56});
      const X0=870,px=900/650;
      if(T>FR('c2',.5)||L('c3')>=0){const k=P(T,FR('c2',.5),.3);ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=CBL;rr(X0,450,px*300-4,90,10);ctx.fill();text('월급 300만',X0+px*150,497,{f:'D',s:34,c:'#0b1220',max:px*300-20});
        ctx.fillStyle='rgba(255,77,77,.85)';rr(X0+px*300,450,px*350,90,10);ctx.fill();text('? 350만',X0+px*300+px*175,497,{f:'D',s:34,c:'#fff',max:px*350-20});ctx.restore();}
      if(L('c3')>=0){const c3=L('c3');text('46%',X0+px*150,600,{f:'D',s:60,c:CBL,alpha:P(c3,0,.3)});text('54%',X0+px*475,600,{f:'D',s:60,c:CRED,alpha:P(c3,.5,.3)});text('사장님 눈에 안 보이는 몫',X0+px*475,670,{f:'D',s:30,c:'#fff',alpha:P(c3,.9,.3),max:px*350});}
      if(L('c4')>=0)pill('전부 누군가의 이익일까?',1320,780,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(L('c4'),.2,.3)});
      text('예시 계산 (python3): 6,500,000 − 3,000,000 = 3,500,000 · 300 나누기 650 = 46%',1330,872,{s:22,w:700,c:C.dim,max:1060});
    }
  }},
  /* ── 실제 숫자로 보면 ── */
  real:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6'),r7=L('r7');
    if(r5<0){
      text('지난 8월 보도 · 한 제빵 프랜차이즈',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(r2<0){shop49(960,480,1.1,{alpha:P(a,0,.3)});srcLine('뉴스토마토 2026.8.10 · 영상에선 브랜드 이름을 쓰지 않습니다');return;}
      const q=K('r2',0);
      rowBox(960,310,1400,'기사 한 명당 한 달 용역비',q>=0?'600만 ~ 700만 원':'?',q>=0?CRED:C.gold,{vs:48});
      if(r3>=0){rowBox(960,440,1400,'원재료(생지)를 많이 살수록','용역비가 높게',CORG,{vs:44,alpha:P(r3,0,.3)});
        rowBox(960,570,1400,'세부 내역','점주에게 공개 안 됨',CREST,{vs:44,alpha:P(T,FR('r3',.4),.3)});
        if(r4<0&&T>FR('r3',.75))pill('점주들 · "월세에 맞먹는다"',960,700,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('r3',.75),.3)});}
      if(r4>=0){[['2017','고용노동부 · 불법파견 판단',CREST],['2018','사회적 합의 · 자회사가 기사 고용',CBL],['지금','점주들 "두 배 가까이 올랐다"',CRED]].forEach(([y,t,col],i)=>{const k=P(r4,i*1.6,.3);if(k<=0)return;
        group(0,0,1,0,k,()=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(330+i*620,720,16,0,7);ctx.fill();text(y,330+i*620,680,{f:'D',s:34,c:col});text(t,330+i*620,770,{f:'D',s:28,c:'#fff',max:580});});});
        ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(330,718,1240*P(r4,0,4),4);}
      srcLine('뉴스토마토 2026.8.10 — 용역비 산정 · 내역 비공개 · "두 배 가까이"는 점주 주장 · 2017 노동부 불법파견 결론 → 2018 사회적 합의');
      return;}
    if(r6<0){
      text('올해 가맹점 3,268곳',960,160,{f:'D',s:54,c:C.gold,max:1800});
      const q=K('r5',0),X0=260,WB=1400;
      ctx.fillStyle='rgba(255,255,255,.12)';rr(X0,330,WB,150,14);ctx.fill();
      if(q>=0){const k=E.out(P(q,0,.6));ctx.fillStyle=CBL;rr(X0,330,WB*.59*k,150,14);ctx.fill();if(k>.6)text('용역 1,928곳 · 59%',X0+WB*.295,410,{f:'D',s:46,c:'#0b1220'});
        const k2=P(q,.8,.4);ctx.save();ctx.globalAlpha*=k2;ctx.fillStyle=CORG;rr(X0+WB*.59+4,330,WB*.41-4,150,14);ctx.fill();text('자체 점포 1,340곳 · 41%',X0+WB*.795,410,{f:'D',s:40,c:'#0b1220',max:WB*.4-20});ctx.restore();}
      else text('?',960,410,{f:'D',s:100,c:C.gold});
      const b=L('r5b');if(b>=0)for(let i=0;i<5;i++){const k=E.back(P(b,i*.15,.35));if(k<=0)continue;group(660+i*150,650,k,0,1,()=>shop49(0,0,.3,{wall:i<3?'#cfe0f7':'#ffd9b8'}));}
      if(b>=0)text('다섯 곳 중 두 곳은 기사를 따로 구한다',960,800,{f:'D',s:36,c:CORG,alpha:P(b,.8,.3)});
      srcLine('뉴스토마토 2026.8.10 — 올해 기준 전체 가맹점 3,268곳 중 1,928곳(59%) 용역 계약 · 1,340곳(41%) 자체 점포');
      return;}
    text('회사 쪽 설명',960,160,{f:'D',s:54,c:C.gold,max:1800});
    if(r7<0){
      bill49(560,480,.85,'용역비 안에 든 것 (회사 설명)',[['쉬는 날·휴가·결원','지원기사'],['복리후생','식대·휴가비 등'],['퇴직충당금','포함'],['4대보험·노무관리','포함']],['기사 월급 +',CBL],{w:700,tl:'용역비 ='});
      pill('"사실무근 · 정당하게 산정"',1400,400,{s:40,bg:'rgba(255,255,255,.92)',alpha:P(r6,.5,.3)});
      pill('보도와 회사 설명은 다르다',1400,520,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(r6,1.5,.3)});
    }else{
      const q0=K('r7',0),q1=K('r7',1);
      card49(560,440,700,340,'자회사 · 지난해 영업손실',q0>=0?'약 45억 원':'?',q0>=0?CRED:C.gold,{bs:96});
      card49(1360,440,700,340,'본사가 용역비 지원',q1>=0?'약 30%':'?',q1>=0?CGRN:C.gold,{bs:110});
      if(T>FR('r7',.7))stampBox('비싸다 vs 적자다 · 둘 다 맞을 수 있을까?',960,740,FR('r7',.7),{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    }
    srcLine('뉴스토마토 2026.8.10 기사 속 회사 입장 — 지원기사·복리후생·퇴직충당금·4대보험 포함 · 자회사 2025년 약 45억 원 영업손실 · 가맹본부가 용역비의 약 30% 지원');
  }},
  /* ── 월급 300만 원의 진짜 값 ── */
  cost:{draw(){
    const a=L('w1'),w2=L('w2'),w3=L('w3'),w4=L('w4'),w5=L('w5'),w6=L('w6');
    text('월급 300만 원 기사를 직접 쓰면',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=200,px=2.3;
    text('용역 청구서',X0,280,{a:'left',f:'D',s:32,c:'#fff',alpha:P(a,.2,.3)});
    stack49(X0,300,90,[[650,'rgba(255,255,255,.25)','650만',P(a,.2,.5)]],px,{lc:'#fff',ls:36});
    text('직접 고용',X0,470,{a:'left',f:'D',s:32,c:'#fff',alpha:P(a,.4,.3)});
    const q2=K('w2',0),q4=K('w4',0);
    const end=stack49(X0,490,90,[[300,CBL,'월급 300만',P(a,.5,.5)],[25,CORG,'',q2>=0?P(q2,0,.5):0],[25,CPUR,'',q4>=0?P(q4,0,.5):0]],px,{ls:34});
    if(w2>=0&&w5<0)rowBox(1210,700,820,'보험 사업주 몫 (연금 + 건강)',q2>=0?'25만 350원':'?',q2>=0?CORG:C.gold,{vs:40,ls:28});
    if(w3>=0&&w4<0)pill('고용·산재·장기요양 보험은 뺐다 · 실제로는 조금 더',700,780,{s:28,bg:'rgba(255,255,255,.9)',alpha:P(w3,0,.3)});
    if(w4>=0&&w5<0)rowBox(500,700,620,'퇴직금 (12분의 1)',q4>=0?'25만 원':'?',q4>=0?CPUR:C.gold,{vs:40,ls:28});
    if(w5>=0){const q=K('w5',0);text(q>=0?'350만 원':'?',end+30,540,{a:'left',f:'D',s:56,c:q>=0?CY:C.gold});
      if(w6<0)stampBox('청구서보다 300만 원 싸다?',1100,730,FR('w5',.6),{s:48,c:CGRN,bg:'rgba(8,40,24,.95)'});}
    if(w6>=0){baker49(1500,720,.8,{alpha:P(w6,0,.3)});pill('일주일에 며칠 굽지?',1080,740,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(w6,.5,.3)});}
    srcLine(w4>=0?'예시 계산 (python3): 300만 × (4.75% + 3.595%) = 25만 350 · 300만 나누기 12 = 25만 · 합 350만 350':'국민연금 2026 9.5%(사업주 4.75%) · 건강보험 7.19%(사업주 3.595%) · 고용·산재·장기요양 보험은 계산에서 뺐다');
  }},
  /* ── 빵집은 매일 문을 연다 (어두운 장) ── */
  days:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d5b=L('d5b'),d6=L('d6'),d7=L('d7');
    if(d5<0){
      text('빵집 365일 · 기사가 굽는 날은?',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      const vac=new Set([30,31,32,33,34,120,121,122,123,124,200,201,202,203,204]);
      const cell=30,X0=960-53*cell/2,Y0=260;
      const showVac=d2>=0,showEmpty=d4>=0;
      year49(X0,Y0,cell,i=>{const r=i%7;const wk=r>=5;let v=vac.has(i)&&!wk;
        if(wk)return showEmpty?'rgba(255,77,77,.9)':'rgba(140,147,163,.55)';if(v&&showVac)return showEmpty?'rgba(255,77,77,.9)':CORG;return CBL;},Math.max(0,a));
      for(let r=0;r<7;r++)text(['월','화','수','목','금','토','일'][r],X0-34,Y0+r*cell+16,{s:20,w:800,c:C.dim});
      if(d2<0)pill('주 40시간 · 주 1회 이상 유급휴일 → 보통 주 5일',960,560,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(a,1,.3)});
      if(d2>=0&&d3<0){const q=K('d2',0);rowBox(960,600,900,'1년 80% 넘게 출근하면 유급휴가',q>=0?'15일':'?',q>=0?CORG:C.gold,{vs:48});}
      if(d3>=0){const q=K('d3',0);rowBox(560,620,700,'기사가 굽는 날',q>=0?'245일':'?',q>=0?CBL:C.gold,{vs:52});}
      if(d4>=0){const q=K('d4',0);rowBox(1360,620,700,'기사가 없는 날',q>=0?'120일':'?',q>=0?CRED:C.gold,{vs:52});
        if(T>FR('d4',.7))pill('한 달에 열흘',1360,740,{s:38,bg:'rgba(255,77,77,.95)',alpha:P(T,FR('d4',.7),.3)});}
      srcLine(d3>=0?'예시 계산 (python3): 52주 × 5일 − 15일 = 245일 · 365 − 245 = 120일 = 한 달 10일 · 공휴일은 계산에서 뺐다':'근로기준법 [시행 2026.12.10 · 법률 제21784호] 제50조 1주 40시간 · 제55조 주 1회 이상 유급휴일 · 제60조 15일 유급휴가');
      return;}
    text('빈 열흘을 메우면',960,160,{f:'D',s:54,c:C.gold,max:1800});
    const X0=200,px=2.3;
    text('용역 청구서',X0,280,{a:'left',f:'D',s:32,c:'#fff'});
    stack49(X0,300,90,[[650,'rgba(255,255,255,.25)','650만',1]],px,{lc:'#fff',ls:36});
    text('직접 고용',X0,470,{a:'left',f:'D',s:32,c:'#fff'});
    const q5=K('d5',0);
    const end=stack49(X0,490,90,[[300,CBL,'월급 300만',1],[25,CORG,'',1],[25,CPUR,'',1],[150,CRED,'빈 날 150만',q5>=0?P(q5,0,.6):0]],px,{ls:32});
    if(d5b<0)rowBox(1300,700,900,'대체 기사 하루 15만 원 × 열흘',q5>=0?'150만 원':'?',q5>=0?CRED:C.gold,{vs:44,ls:30});
    if(d5b>=0&&d6<0){baker49(1500,720,.7,{sad:true});pill('못 구하면 사장님이 굽거나 · 빵 가짓수를 줄인다',900,730,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(d5b,0,.3)});}
    if(d6>=0){const q=K('d6',0);text(q>=0?'약 500만 원':'?',end+30,540,{a:'left',f:'D',s:56,c:q>=0?CRED:C.gold});
      if(q>=0&&d7<0)stampBox('직접 써도 약 500만 원',1200,730,KT('d6',0),{s:56,c:CRED,bg:'rgba(40,10,10,.95)'});}
    if(d7>=0){const k=P(d7,0,.4);ctx.save();ctx.globalAlpha*=k;
      const parts=[[150,CRED,'빈 날 150만'],[50,CORG,'보험·퇴직금 50만'],[150,'rgba(255,255,255,.3)','나머지 150만']];
      let cx=X0+px*300;parts.forEach(([v,col,l],i)=>{const kk=P(d7,.4+i*1.2,.4);if(kk<=0)return;ctx.save();ctx.globalAlpha*=kk;ctx.fillStyle=col;rr(cx,660,px*v-4,80,10);ctx.fill();text(l,cx+px*v/2,705,{f:'D',s:26,c:i===2?'#fff':'#0b1220',max:px*v-12});ctx.restore();cx+=px*v;});
      text('청구서 − 월급 = 350만 원 쪼개기',X0+px*300,630,{a:'left',f:'D',s:30,c:'#fff'});ctx.restore();
      if(T>FR('d7',.55))pill('나머지 = 빠진 보험 · 관리비 · 이익이 섞인 몫',1180,800,{s:28,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('d7',.55),.3)});}
    srcLine('예시 계산 (python3): 350만 350 + 15만 × 10일 = 500만 350 · 대체 일당 15만 원과 휴일 수는 예시');
  }},
  /* ── 30%는 어디서 빠지나 ── */
  support:{draw(){
    const a=L('u1'),u2=L('u2'),u3=L('u3'),u4=L('u4'),u4b=L('u4b'),u5=L('u5');
    if(u4b<0)text('청구서 vs 직접 고용',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    const Y0=705,HM=360/650;
    if(u2<0){bill49(620,500,.9,'제빵기사 용역 청구서',[['기사 월급','300만'],['나머지','350만','#c0392b']],['650만','#c0392b'],{alpha:P(a,0,.3),w:620});baker49(1350,500,1.2,{alpha:P(a,.3,.3)});text('직접 고용 · 약 500만',1350,740,{f:'D',s:40,c:CBL,alpha:P(a,.5,.3)});}
    function side(cx,bill,lab,t0,q,res,col){if(t0<0)return;const k=P(t0,0,.3);group(0,0,1,0,k,()=>{panel(cx-370,230,740,600,{bg:'rgba(6,13,32,1)',bd:'rgba(255,255,255,.25)'});
      text(lab,cx,280,{f:'D',s:32,c:'#fff',max:700});
      const hb=bill*HM,hd=500*HM;ctx.fillStyle='rgba(255,255,255,.35)';rr(cx-220,Y0-hb,160,hb,10);ctx.fill();text(bill+'만',cx-140,Y0-hb-26,{f:'D',s:38,c:'#fff'});text('용역',cx-140,Y0+34,{f:'D',s:28,c:C.dim});
      ctx.fillStyle=CBL;rr(cx+60,Y0-hd,160,hd,10);ctx.fill();text('500만',cx+140,Y0-hd-26,{f:'D',s:38,c:CBL});text('직접 고용',cx+140,Y0+34,{f:'D',s:28,c:C.dim});
      if(q>=0)pill(res,cx,800,{s:36,bg:col});else text('?',cx,560,{f:'D',s:80,c:C.gold});});}
    side(560,650,'650만 원이 지원 받고 낸 돈이면',u2>=0?u2:-1,K('u2',0),'직접 고용이 150만 원 쌈','rgba(53,224,138,.95)');
    side(1360,455,'30%가 빠져 455만 원을 낸다면',u3>=0?u3:-1,K('u4',0),'직접 고용이 45만 원 비쌈','rgba(255,77,77,.95)');
    if(u4b>=0&&u5<0)stampBox('갈림길 = 650만 원의 30%, 195만 원',960,180,CT('u4b')+.3,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    else if(u5>=0)stampBox('청구서 = 지원 전? 지원 뒤?',960,180,CT('u5')+.3,{s:48,c:CY,bg:'rgba(40,30,0,.95)'});
    if(u2<0)srcLine('뉴스토마토 2026.8.10 — 점주들 용역비 600만 ~ 700만 원 · 회사 설명 "가맹본부가 용역비의 약 30% 지원"');
    else srcLine('예시 계산 (python3): 650 − 500 = 150 · 650 × 0.7 = 455 · 455 − 500 = −45 · 보도만으로는 650만 원이 지원 전 금액인지 알 수 없다');
  }},
  /* ── 사장님이 굽는 열흘 ── */
  owner:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5');
    text('자체 점포 · 빈 열흘은 사장님이',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(m2<0){baker49(700,480,1.3,{bread:true,alpha:P(a,0,.3),tag:'평일 · 기사'});drawMascot(1220,500,.75,'worry',{alpha:P(a,.4,.3)});text('주말 · 휴가 = 사장님',1220,700,{f:'D',s:36,c:CORG,alpha:P(a,.6,.3)});srcLine('자체 점포 41% (뉴스토마토 2026.8.10) · 사장님이 직접 굽는 경우는 예시');return;}
    if(m3<0){const q=K('m2',0),px=2.3,X0=200;text('직접 고용 · 빈 날을 사장님이',X0,300,{a:'left',f:'D',s:32,c:'#fff'});
      stack49(X0,320,90,[[300,CBL,'월급 300만',1],[25,CORG,'',1],[25,CPUR,'',1],[150,'rgba(255,77,77,.35)','빈 날 → 0원',q>=0?1:0]],px,{ls:30,lc:'#fff'});
      rowBox(960,600,900,'사장님이 열흘을 구우면',q>=0?'350만 원':'?',q>=0?CBL:C.gold,{vs:52});srcLine('예시 계산 (python3): 300만 + 25만 350 + 25만 = 350만 350');return;}
    const q3=K('m3',0),q4=K('m4',0);
    card49(420,430,560,320,'650만 원과 비교',q3>=0?'아낀 돈 300만':'?',q3>=0?CGRN:C.gold,{bs:60,sub:'열흘 × 8시간 = 80시간'});
    if(q3>=0)card49(1060,430,560,320,'사장님 시급','3만 7,496원',CGRN,{bs:72,alpha:P(q3,0,.3)});
    if(m4>=0){card49(420,720,560,240,'455만 원과 비교','아낀 돈 105만',CORG,{bs:52,by:30,alpha:P(m4,0,.3)});
      card49(1060,720,560,240,'사장님 시급',q4>=0?'1만 3,121원':'?',q4>=0?CRED:C.gold,{bs:64,by:30});}
    if(m5>=0){group(1590,560,1,0,P(m5,0,.3),()=>{panel(-200,-200,400,400,{bg:'rgba(6,13,32,1)',bd:CY});text('2026 최저시급',0,-130,{f:'D',s:30,c:'#fff'});text('1만 320원',0,-50,{f:'D',s:52,c:CY});text('쉬는 날',0,60,{f:'D',s:32,c:'#fff'});text('0일',0,140,{f:'D',s:70,c:CRED});});}
    srcLine('예시 계산 (python3): 650만 − 350만 350 = 299만 9,650 나누기 80시간 = 3만 7,496 · 455만 − 350만 350 = 104만 9,650 나누기 80 = 1만 3,121');
  }},
  /* ── 기사가 그만두는 날 ── */
  quit:{draw(){
    const a=L('q1'),q2=L('q2'),q3=L('q3'),q4=L('q4'),q4b=L('q4b'),q5=L('q5');
    text('기사가 갑자기 그만두는 날',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(q3<0){shop49(560,480,1,{closed:q2>=0,tag:q2>=0?'빵을 못 굽는 하루':'',tc:CRED});baker49(980,520,.9,{sad:true,alpha:P(a,0,.3)*(1-P(a,1.2,.6))});
      if(q2>=0){const q=K('q2',0);rowBox(1400,330,760,'하루 매출 (예시)','160만 원',CY,{vs:44});rowBox(1400,460,760,'가게 몫 40%',q>=0?'64만 원':'?',q>=0?CRED:C.gold,{vs:48,alpha:P(T,FR('q2',.5),.3)});
        if(q>=0)stampBox('못 굽는 하루 −64만 원',1400,640,KT('q2',0),{s:48,c:CRED,bg:'rgba(40,10,10,.95)'});}
      srcLine('예시 가정 · 하루 매출 160만(한 달 5,000만 나누기 약 30일) · 재료비를 뺀 몫 40% · 실제 가게가 아닙니다');return;}
    if(q4<0){const q=K('q3',0);for(let i=0;i<6;i++){const k=E.back(P(q3,i*.2,.35));if(k<=0)continue;group(300+i*230,400,k,0,1,()=>{panel(-90,-90,180,180,{bg:'rgba(6,13,32,1)',bd:CRED});xMark49(0,-10,1);text('−64만',0,60,{f:'D',s:30,c:CRED});});}
      rowBox(560,650,760,'1년 엿새 = 384만 원',' ',CRED,{vs:40,alpha:P(T,FR('q3',.5),.3)});rowBox(1360,650,760,'한 달로 나누면',q>=0?'32만 원':'?',q>=0?CRED:C.gold,{vs:48});
      srcLine('예시 계산 (python3): 64만 × 6일 = 384만 · 384만 나누기 12 = 32만 · 결원 일수는 예시');return;}
    const Y0=760,HM=420/650;
    const bars=[[455,'용역 (지원 뒤)','rgba(255,255,255,.35)'],[532,'직접 고용 + 결원',CRED],[650,'용역 (그대로)','rgba(255,255,255,.2)']];
    bars.forEach(([v,l,col],i)=>{if(i===2&&q4b<0)return;const t0=i===2?q4b:q4;const k=E.out(P(t0,i===1?.2:0,.5));const x=460+i*500,h=v*HM*k;ctx.fillStyle=col;rr(x-110,Y0-h,220,h,10);ctx.fill();
      if(k>.6){const q=i===1?K('q4',0):1;text(q>=0?v+'만':'?',x,Y0-h-30,{f:'D',s:48,c:i===1?CRED:'#fff'});}text(l,x,Y0+40,{f:'D',s:30,c:C.dim,max:440});});
    if(q4>=0&&q4b<0&&K('q4',0)>=0)pill('차이 77만 원',960,260,{s:40,bg:'rgba(255,77,77,.95)',alpha:P(T,FR('q4',.6),.3)});
    if(q4b>=0&&q5<0)pill('650만 원과 비교하면 118만 원 쌈',960,260,{s:38,bg:'rgba(53,224,138,.95)',alpha:P(q4b,.4,.3)});
    if(q5>=0)stampBox('용역 = 빠진 날을 대신 책임지는 보험',960,250,CT('q5')+.4,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('예시 계산 (python3): 500만 350 + 32만 = 532만 350 · 532 − 455 = 77 · 650 − 532 = 118');
  }},
  /* ── 조건을 바꾸면 ── */
  knob:{draw(){
    const a=L('g1'),g2=L('g2'),g3=L('g3'),g3b=L('g3b'),g4=L('g4');
    text('조건을 바꾸면 · 직접 고용의 한 달 값',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const hdr=['조건','빈 날 값','직접 고용','455만과 비교'],cx=[520,950,1250,1580];
    hdr.forEach((h,i)=>text(h,cx[i],260,{f:'D',s:30,c:C.dim,alpha:P(a,.2,.3)}));
    const q2a=K('g2',0),q2b=K('g2',1),q3=K('g3',0);
    const rows=[[a,'대체 일당 15만 · 열흘','150만','500만','+45만',CY,true],[g2,'대체 일당 12만 · 열흘','120만',q2a>=0?'470만':'?','+15만',CBL],[g2>=0&&q2b>=0?g2:-1,'대체 일당 18만 · 열흘','180만',q2b>=0?'530만':'?','+75만',CRED],
      [g3,'사장님 닷새 + 맡김 닷새','75만',q3>=0?'425만':'?','−30만',CGRN],[g3b,'사장님이 열흘 다','0원','350만','−105만',CGRN]];
    rows.forEach(([t0,l,c1,c2,c3,col,base],i)=>{if(t0<0)return;const y=340+i*100,k=base?P(a,.4,.3):P(t0,0,.3);group(0,0,1,0,k,()=>{panel(200,y-44,1580,88,{bg:'rgba(6,13,32,1)',bd:col,lw:base?2:4});
      text(l,cx[0],y+4,{f:'D',s:30,c:'#fff',max:560});text(c1,cx[1],y+4,{f:'D',s:36,c:col,max:240});text(c2,cx[2],y+4,{f:'D',s:44,c:col,max:260});text(c3,cx[3],y+4,{f:'D',s:36,c:col,max:260});});});
    if(g4>=0)stampBox('열쇠 = 빈 날 수 · 그날의 일당 · 지원의 위치',960,850,CT('g4')+.5,{s:40,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): 350만 350 + 일당 × 10 → 12만 470만 · 18만 530만 · 닷새 425만 · 열흘 350만 (사장님 시간 값은 0원으로 둔 장부 숫자)');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('계약 전에 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','청구서 금액','지원 전? 지원 뒤?','오늘: 650만 또는 455만'],['k3','기사 월급','청구서 중 기사 몫','오늘: 300만 원 (46%)'],['k4','빈 날 수','가게 여는 날 − 기사 일하는 날','오늘: 365 − 245 = 120일'],
      ['k5','대체 일당','빈 날 하루를 맡기는 값','오늘: 15만 원 (예시)'],['k6','결원 때 누가','기사가 빠진 날 굽는 사람','오늘: 못 구우면 하루 −64만']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('월급 250만 원 · 빈 날 한 달 열흘 · 대체 일당 12만 원 (예시)',0,-250,{f:'D',s:38,max:1540});text('직접 쓰는 값은 한 달 얼마?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('보험 20만 8,625 + 퇴직금 20만 8,333 + 빈 날 120만',0,-50,{f:'D',s:38,alpha:P(b,0,.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('약 412만 원',0,110,{f:'D',s:120,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(k,0,.3)});text('청구서가 이보다 크면 · 차이가 무엇인지 묻기',0,240,{f:'D',s:38,c:'#fff',alpha:P(k,.3,.3),max:1540});}else text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('제빵기사 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      baker49(320,500,1.3,{bread:true,alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['청구서 − 월급','350만 원',CRED,b,.5],['직접 고용 (보험 · 퇴직금 · 빈 열흘)','약 500만 원',CBL,b,4.5],['지원이 빠진 455만이면','용역이 45만 쌈',CORG,b2,.3],['사장님이 굽는 열흘의 시급','1만 3,121원',CY,b2,2.6]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:30,vs:40});});
    }else{
      shop49(420,500,.75,{});drawMascot(1450,450,.6,'happy');
      stampBox('용역비 = 빵집이 쉬지 않는 일곱 날의 값',960,740,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('먼저 볼 것 · 빈 날 수와 지원의 위치',1100,180,{s:34,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('용역비 · 월급 · 가맹점 수 = 보도 · 법 = 근로기준법 · 빵집 = 예시 · 📌 설명란',1100,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 동네 빵집, 쉬는 날이 있나요?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
