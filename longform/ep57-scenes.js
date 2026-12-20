/* ════════════════════════════════════════════════════════════════════
   장면 (LF.57 필라테스 선결제 계산서 — 통장 +3,000만 · 번 돈 500만 · 수업 빚 6,000만 · 판매가 멈춘 달 · 반값 본전 6명 · 표준약관 환급 · 폐업 피해 838건)
   원문: SBS Biz 2026.9.26 (소비자원 폐업 선불 피해구제 838건 · 필라테스 325 · 처리불능 36.3% · 환급 17.9%) · SBS Biz / 세계일보 2026.7.20 (표준약관 · 9.9% · 25만)
         세계일보 2026.9.24 (2025 피해구제 4,328건) · 세계일보 2026.5.24 (신규 선결제로 임대료 메우는 구조 · 담보 없는 채권자)
   예시: 리포머 6대 · 200타임 · 30회권 75만(한 번 2만 5,000) · 강사료 4만 · 고정비 700만 · 평균 4명
   중심 그림: 리포머 여섯 대(사람 = 출석) · 통장 · 30회권 카드(구멍 = 들은 회차) · 100칸 결과판.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['3','0','0','0','0','0','0','0','−','1','5','0','0','0','0','0','0','='];   // 30000000 − 15000000 = 15,000,000 (0 일곱 개 · 여섯 개)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPK='#ff7eb6';
const fmt=v=>Math.round(v).toLocaleString('ko-KR');

/* 리포머 한 대 (옆모습) · p = 사람 색(없으면 빈 기계) */
function reformer57(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#59617a';ctx.fillRect(-150,22,12,40);ctx.fillRect(138,22,12,40);
  ctx.fillStyle='#c9ced9';rr(-160,6,320,20,8);ctx.fill();
  ctx.fillStyle='#8a5a3c';rr(-120,-14,150,22,6);ctx.fill();ctx.fillStyle='#6e4630';ctx.fillRect(-120,-24,26,12);
  ctx.strokeStyle='#c9ced9';ctx.lineWidth=7;line(130,8,150,-46);line(150,-46,120,-46);
  if(o.p){ctx.fillStyle=o.p;ctx.beginPath();ctx.arc(-98,-40,17,0,7);ctx.fill();rr(-82,-50,120,22,10);ctx.fill();ctx.strokeStyle=o.p;ctx.lineWidth=12;line(36,-40,120,-46);}
  if(o.tag)text(o.tag,0,86,{f:'D',s:26,c:o.p||C.dim});
});}
/* 리포머 여섯 대 (3 × 2) · n = 온 사람 수 · cols = 사람마다 색 */
function class57(x,y,s,n,o={}){const cols=o.cols||[];for(let i=0;i<6;i++){const c=i%3,r=Math.floor(i/3);const kk=o.k===undefined?1:P(o.k*6,i,.6);if(kk<=0)continue;
  reformer57(x+(c-1)*360*s,y+(r-.5)*190*s,s,{p:i<n?(cols[i]||CY):null,alpha:kk,tag:o.tags&&i<n?o.tags[i]:''});}}
/* 통장 */
function bank57(x,y,s,amt,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle='#24427a';rr(-230,-150,460,300,18);ctx.fill();ctx.fillStyle='#f4f0e6';rr(-210,-130,420,260,10);ctx.fill();
  text('통장',-150,-92,{f:'D',s:34,c:'#24427a'});ctx.fillStyle='rgba(0,0,0,.15)';for(let i=0;i<3;i++)ctx.fillRect(-180,-44+i*34,360,3);
  text(o.label||'이번 달 들어온 돈',0,-34,{f:'D',s:26,c:'#59617a',max:380});text(amt,0,60,{f:'D',s:o.s||72,c:o.c||'#1d6b3a',max:390});});}
/* 30회권 카드 · used = 쓴 회차 */
function ticket57(x,y,s,used,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle=o.bg||'#fff3f8';rr(-260,-170,520,340,22);ctx.fill();ctx.strokeStyle=o.bd||CPK;ctx.lineWidth=6;rr(-260,-170,520,340,22);ctx.stroke();
  text(o.title||'필라테스 30회권',-230,-122,{a:'left',f:'D',s:36,c:'#1d2433',max:300});text(o.price||'75만',230,-122,{a:'right',f:'D',s:40,c:o.pc||'#c2185b',max:200});
  const N=o.n||30;for(let i=0;i<N;i++){const c=i%10,r=Math.floor(i/10);const cx=-202+c*45,cy=-50+r*62;ctx.beginPath();ctx.arc(cx,cy,17,0,7);if(i<used){ctx.fillStyle='#1d2433';ctx.fill();}else{ctx.strokeStyle='#c98aa8';ctx.lineWidth=4;ctx.stroke();}}
  if(o.foot)text(o.foot,0,140,{f:'D',s:28,c:'#59617a',max:480});});}
/* 상표 없는 센터 앞 (불 켜짐 ↔ 셔터 + 종이) */
function studio57(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#2a3142';ctx.fillRect(-320,-200,640,380);
  ctx.fillStyle='#1d2433';ctx.fillRect(-340,-275,680,82);ctx.strokeStyle=CPK;ctx.lineWidth=5;ctx.strokeRect(-336,-271,672,74);
  text('필라테스',0,-233,{f:'D',s:50,c:o.shut?'#8a6a7a':CPK});
  ctx.fillStyle=o.shut?'#3a4152':'#ffe9f2';rr(-290,-165,580,300,10);ctx.fill();
  if(!o.shut){for(let i=0;i<3;i++)reformer57(-190+i*190,40,.5,{p:i<(o.n??2)?CPK:null});}
  if(o.shut){ctx.fillStyle='#8a93a6';ctx.fillRect(-320,-190,640,370);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;for(let i=1;i<10;i++)line(-320,-190+i*37,320,-190+i*37);
    ctx.fillStyle='#fff';rr(-150,-110,300,190,8);ctx.fill();text(o.paper||'폐업',0,-50,{f:'D',s:56,c:'#c22'});text(o.sub||'환불 문의 연락 두절',0,25,{f:'D',s:26,c:'#1d2433',max:270});}
  ctx.fillStyle='#3b4252';ctx.fillRect(-360,180,720,10);
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
/* 세로 막대 (아래에서 위) */
function col57(x,YB,bw,v,HM,col,k,label,o={}){text(label,x,YB+40,{f:'D',s:o.ls||32,c:'#fff',max:o.lm||300});if(o.sub)text(o.sub,x,YB+80,{f:'D',s:26,c:C.dim,max:o.lm||300});
  if(k<=0){text('?',x,YB-90,{f:'D',s:80,c:C.gold});return;}const h=Math.max(6,v*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;rr(x-bw/2,YB-h,bw,h,10);ctx.fill();
  text(o.vt||(fmt(v)+'만'),x,YB-h-34,{f:'D',s:o.vs||42,c:col,alpha:P(k,.4,.3),max:o.lm||300});}
/* 위아래 막대 (기준선 YB · 양수는 위, 음수는 아래) */
function pm57(x,YB,bw,v,HM,col,k,label,vt){text(label,x,YB-(v>=0?0:0)+(v>=0?44:-24),{f:'D',s:30,c:'#fff',max:340});if(k<=0){text('?',x,YB-(v>=0?90:-110),{f:'D',s:80,c:C.gold});return;}
  const h=Math.max(6,Math.abs(v)*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;if(v>=0)rr(x-bw/2,YB-h,bw,h,10);else rr(x-bw/2,YB,bw,h,10);ctx.fill();
  text(vt,x,v>=0?YB-h-34:YB+h+40,{f:'D',s:46,c:col,alpha:P(k,.4,.3),max:340});}
/* 100칸 판 (10 × 10) · parts = [[개수, 색], …] */
function grid57(x,y,cs,parts,k=1){let i=0;const tot=parts.reduce((a,b)=>a+b[0],0);parts.forEach(([n,col])=>{for(let j=0;j<n;j++,i++){const kk=P(k*tot,i,.8);if(kk<=0)continue;const c=i%10,r=Math.floor(i/10);ctx.globalAlpha*=kk;ctx.fillStyle=col;rr(x+c*cs,y+r*cs,cs-6,cs-6,6);ctx.fill();ctx.globalAlpha/=kk;}});
  for(;i<100;i++){const c=i%10,r=Math.floor(i/10);ctx.strokeStyle='rgba(255,255,255,.15)';ctx.lineWidth=2;rr(x+c*cs,y+r*cs,cs-6,cs-6,6);ctx.stroke();}}
/* 사람 하나 (회원) */
function man57(x,y,s,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y-14*s,9*s,0,7);ctx.fill();rr(x-11*s,y-3*s,22*s,20*s,7*s);ctx.fill();}
/* 오른쪽 화살표 */
function arr57(x1,y,x2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;line(x1,y,x2-22,y);ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x2-30,y-18);ctx.lineTo(x2-30,y+18);ctx.closePath();ctx.fill();}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),o2=L('o2'),q1=K('o2',0);
      text('필라테스 센터 · 이번 달',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      bank57(520,480,1.15,q0>=0?'+3,000만':'?',{alpha:P(a,0,.3),c:q0>=0?'#1d6b3a':'#b08a2a'});
      const YB=780,HM=.16;
      col57(1200,YB,230,3000,HM,CGRN,q0>=0?P(q0,0,.5):0,'통장에 들어온 돈',{vt:'3,000만',lm:360});
      if(o2>=0)col57(1580,YB,230,500,HM,CY,q1>=0?P(q1,0,.5):0,'실제로 번 돈',{vt:'500만',lm:360});
      srcLine('예시 계산 (python3) · 30회권 75만 × 40장 = 3,000만 · 이번 달 수업 800번 × 2만 5,000 − 강사료 800만 − 고정비 700만 = 500만');
    }else if(T<CT('o6')){
      const o3=L('o3'),q3=K('o3',0),o4=L('o4'),q4=K('o4',0),o5=L('o5');
      if(o5<0){
        text('나머지 2,500만은 어디로?',960,160,{f:'D',s:56,c:C.gold,alpha:P(o3,0,.3)});
        ticket57(520,470,1.0,8,{alpha:P(o3,0,.3),foot:'들은 8회 · 남은 22회'});
        if(q3>=0)stampBox('아직 안 한 수업 = 빚',520,720,q3-.05,{s:50,c:CRED,bg:'rgba(40,10,10,.95)'});
        if(o4>=0){for(let i=0;i<150;i++){const c=i%15,r=Math.floor(i/15);const kk=P(o4*150,i*1.2,6);if(kk<=0)continue;ctx.globalAlpha*=kk;man57(1020+c*56,250+r*46,.75,CPK);ctx.globalAlpha/=kk;}
          text('회원 150명에게 남은 수업',1410,720,{f:'D',s:38,alpha:P(o4,.3,.3)});text(q4>=0?'6,000만':'?',1410,800,{f:'D',s:64,c:q4>=0?CRED:C.gold});}
        srcLine('예시 가정 — 회원 150명 × 평균 16회 남음 = 2,400번 × 2만 5,000원 = 6,000만 원');
      }else{
        text('통장을 가장 빨리 채우는 버튼',960,160,{f:'D',s:56,c:C.gold,alpha:P(o5,0,.3)});
        group(960,440,E.back(P(o5,0,.5))+.001,0,1,()=>{ctx.fillStyle='#e0242c';rr(-380,-120,760,240,120);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=8;rr(-380,-120,760,240,120);ctx.stroke();text('반값 이벤트',0,8,{f:'D',s:110,c:'#fff'});});
        if(T>FR('o5',.35))pill('숨은 조건 하나',960,660,{s:44,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('o5',.35),.3)});
        if(T>FR('o5',.7))pill('5장에서',960,760,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.7),.3)});
      }
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('선결제를 재는 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['통장과 장부','수업 빚','판매가 멈추는 달','반값 이벤트','환급'].forEach((s,i)=>pill(s,260+i*350,320,{s:32,bg:i===3?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['피해 통계 · 약관 = 보도 · 공정위','센터 장부 = 예시','세금 따로 계산 안 함'].forEach((s,i)=>{const k=P(k10,.4+i*1.4,.3);if(k>0)pill(s,360+i*600,790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('필라테스 선결제 계산서',960,200,{f:'D',s:104,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('통장 3,000만 · 번 돈 500만 · 수업 빚 6,000만 · 반값 이벤트 · 환급',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    studio57(760,650,.62,{alpha:P(a,.2,.3),n:3});drawMascot(1450,650,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 센터 ── */
  shop:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h5=L('h5'),h6=L('h6');
    if(h6<0){
      text('예시 센터 · 리포머 여섯 대',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const nOn=h5>=0&&K('h5',0)>=0?4:0;
      class57(440,480,.72,nOn,{k:P(a,0,1.2),cols:[CPK,CPK,CPK,CPK]});
      if(nOn)text('한 타임 평균 4명',440,690,{f:'D',s:40,c:CPK,alpha:P(K('h5',0),0,.3)});
      const q=K('h1',0);rowBox(1380,260,880,'리포머 · 정원',q>=0?'6대 · 6명':'?',q>=0?'#fff':C.gold,{vs:44});
      if(h2>=0){const q=K('h2',0);rowBox(1380,380,880,'하루 8타임 × 25일',q>=0?'200타임':'?',q>=0?'#fff':C.gold,{vs:44,alpha:P(h2,0,.3)});}
      if(h3>=0){const q=K('h3',0);rowBox(1380,500,880,'30회권 75만 → 한 번',q>=0?'2만 5,000':'?',q>=0?CPK:C.gold,{vs:44,ls:32,alpha:P(h3,0,.3)});}
      if(h4>=0){const q=K('h4',0),q2=K('h4',1);rowBox(1380,620,880,'강사료 한 타임',q>=0?'4만':'?',q>=0?CORG:C.gold,{vs:44,alpha:P(h4,0,.3)});
        rowBox(1380,740,880,'월세 · 할부 · 관리비',q2>=0?'700만 / 월':'?',q2>=0?CRED:C.gold,{vs:44,ls:32,alpha:P(h4,.5,.3)});}
      srcLine(h5>=0?'예시 가정 — 가격 · 강사료 · 고정비 · 출석은 이 편의 예시 (회차 차감 그룹 수업 · 세금 · 사장님 손 값 따로 계산 안 함)':'예시 센터 — 상표 없는 그림');
      return;}
    text('이번 달 · 30회권 40장 판매',960,160,{f:'D',s:56,c:C.gold});
    for(let i=0;i<40;i++){const c=i%10,r=Math.floor(i/10);const kk=P(h6*40,i*1.5,4);if(kk<=0)continue;group(250+c*62,300+r*82,1,(c-5)*.01,kk,()=>{ctx.fillStyle='#fff3f8';rr(-26,-34,52,68,8);ctx.fill();ctx.strokeStyle=CPK;ctx.lineWidth=3;rr(-26,-34,52,68,8);ctx.stroke();text('30',0,2,{f:'D',s:24,c:'#c2185b'});});}
    text('75만 × 40장 = 3,000만',530,700,{f:'D',s:46,c:CGRN,alpha:P(h6,.6,.3)});
    rowBox(1380,380,820,'통장에 남는 돈','?',C.gold,{vs:70,h:130,alpha:P(h6,1.2,.3)});rowBox(1380,560,820,'사장님이 번 돈','?',C.gold,{vs:70,h:130,alpha:P(h6,1.8,.3)});
  }},
  /* ── 계산기 ── */
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='30000000 − 15000000 =';bigS='15,000,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=typed.slice(0,typed.length-(parts[parts.length-1]||'').length).replace('−',' − ');}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?72:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('3,000만 − 강사료 800만 − 고정비 700만',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3');
    if(c2>=0){const q=K('c2',0);rowBox(1320,320,1000,'통장에 남는 돈',q>=0?'1,500만':'?',q>=0?CGRN:C.gold,{vs:60,ls:34});}
    if(c3>=0){rowBox(1320,460,1000,'이번 달 번 돈','500만',CY,{vs:54,alpha:P(c3,0,.3)});
      if(T>FR('c3',.4))stampBox('통장 = 번 돈의 3배',1320,640,P(T,FR('c3',.4),.1)*2,{s:56,c:C.gold,bg:'rgba(40,30,0,.92)'});}
    if(c2<0)text('예시 계산 (python3): 30,000,000 − 15,000,000 = 15,000,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 통장과 장부 ── */
  ledger:{draw(){
    const a=L('l1'),l2=L('l2'),l3=L('l3'),l4=L('l4'),l5=L('l5'),l6=L('l6');
    if(l6<0){
      text('세는 날이 다르다',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      group(500,500,1,0,P(a,.2,.3),()=>{panel(-400,-280,800,560,{bg:'rgba(6,13,32,1)',bd:CGRN});text('통장 = 돈이 들어온 날',0,-220,{f:'D',s:42,c:CGRN});});
      group(1420,500,1,0,P(a,.5,.3),()=>{panel(-420,-280,840,560,{bg:'rgba(6,13,32,1)',bd:CY});text('장부 = 수업을 한 날',0,-220,{f:'D',s:42,c:CY});});
      if(l2>=0){const q=K('l2',0);bank57(500,520,1.0,q>=0?'+3,000만':'?',{alpha:P(l2,0,.3),label:'30회권 40장'});}
      if(l3>=0){const q=K('l3',0);class57(1420,390,.55,4,{k:P(l3,0,.8),cols:[CY,CY,CY,CY]});text(q>=0?'200타임 × 4명 = 800번':'200타임 × 4명 = ?',1420,540,{f:'D',s:38,c:'#fff',alpha:P(l3,.3,.3)});}
      if(l4>=0){const q=K('l4',0);text(q>=0?'800번 × 2만 5,000 = 2,000만':'800번 × 2만 5,000 = ?',1420,615,{f:'D',s:38,c:CGRN,alpha:P(l4,0,.3),max:800});}
      if(l5>=0){const q=K('l5',0);text('− 강사료 800 − 고정비 700',1420,680,{f:'D',s:34,c:CRED,alpha:P(l5,0,.3),max:800});text(q>=0?'몫 500만':'?',1420,750,{f:'D',s:58,c:q>=0?CY:C.gold});}
      srcLine('예시 계산 — 통장은 결제일 기준, 장부는 수업한 회차 기준 (회차 차감 회원권)');
      return;}
    text('3,000만 원을 쪼개면',960,160,{f:'D',s:56,c:C.gold});
    const X0=200,WW=1520,y=330,k=P(l6,0,.8),q=K('l6',0);
    ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,140,14);ctx.fill();
    hbar57(X0,y,WW*2/3,140,CGRN,k);hbar57(X0+WW*2/3,y,WW/3,140,CRED,P(l6,.8,.6));
    text('수업한 800번 · 2,000만',X0+WW/3,y+72,{f:'D',s:42,c:C.ink,alpha:P(l6,.4,.3)});
    if(P(l6,.8,.6)>0)text(q>=0?'안 한 400번 · 1,000만':'안 한 ? 번',X0+WW*5/6,y+72,{f:'D',s:38,c:'#fff',alpha:P(l6,1.1,.3),max:480});
    text('이번 달 번 돈',X0+WW/3,y+190,{f:'D',s:34,c:CGRN,alpha:P(l6,.4,.3)});text('회원에게 빚진 수업',X0+WW*5/6,y+190,{f:'D',s:34,c:CRED,alpha:P(l6,1.1,.3)});
    const l6b=L('l6b');if(l6b>=0){pill('받은 건 돈 · 판 건 앞으로의 시간',960,640,{s:38,bg:'rgba(255,255,255,.95)',alpha:P(l6b,0,.3)});}
    const l7=L('l7'),q7=K('l7',0);if(q7>=0)stampBox('통장 1,500 · 장부 500 = 세 배',960,770,q7-.05,{s:50,c:C.gold,bg:'rgba(40,30,0,.92)'});
    srcLine('예시 계산 — 판매 1,200회(40장 × 30) − 수업 800회 = 아직 안 한 400회 × 2만 5,000원 = 1,000만 원');
  }},
  /* ── 수업 빚 ── */
  debt:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d6=L('d6'),d7=L('d7');
    if(d4<0){
      text('달마다 쌓이는 수업',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const n=d2>=0?150:12;for(let i=0;i<n;i++){const c=i%15,r=Math.floor(i/15);const kk=d2>=0?P(d2*150,i*1.2,6):P(a,0,.3);if(kk<=0)continue;ctx.globalAlpha*=kk;man57(160+c*66,270+r*52,.85,CPK);ctx.globalAlpha/=kk;}
      if(d2<0)text('지난달 남은 수업 + 이번 달 400번',600,500,{f:'D',s:40,c:'#fff',alpha:P(a,.5,.3)});
      else text('회원 150명 · 평균 16회 남음',620,800,{f:'D',s:36,c:CPK,alpha:P(d2,.5,.3)});
      if(d2>=0){const q=K('d2',0);rowBox(1490,360,700,'남은 수업',q>=0?'2,400번':'?',q>=0?'#fff':C.gold,{vs:56,h:120});}
      if(d3>=0){const q=K('d3',0);rowBox(1490,520,700,'× 2만 5,000',q>=0?'6,000만':'?',q>=0?CRED:C.gold,{vs:64,h:130});
        if(q>=0)pill('회원에게 빚진 수업',1490,670,{s:36,bg:'rgba(255,77,77,.95)',c:'#fff',alpha:P(q,.2,.3)});}
      srcLine('예시 가정 — 회원 150명 × 평균 16회 = 2,400번 × 2만 5,000원 = 6,000만 원');
      return;}
    if(d6<0){
      text('돈이 아니라 수업으로 갚는다',960,160,{f:'D',s:56,c:C.gold,alpha:P(d4,0,.3)});
      const q4=K('d4',0),q5=K('d5',0);
      for(let m=0;m<3;m++){const kk=E.back(P(d4,.3+m*.4,.4));if(kk<=0)continue;group(400+m*560,440,kk,0,1,()=>{panel(-240,-180,480,360,{bg:'rgba(6,13,32,1)',bd:CPK});text((m+1)+'달째',0,-125,{f:'D',s:40,c:CPK});
        text('수업 800번',0,-40,{f:'D',s:46});text('남은 '+fmt(2400-800*(m+1))+'번',0,30,{f:'D',s:32,c:C.dim});
        if(q5>=0)text('− 1,500만',0,115,{f:'D',s:52,c:CRED,alpha:P(q5,m*.25,.3)});});}
      if(q4>=0)stampBox('석 달',1680,640,q4-.05,{s:56,c:C.gold,bg:'rgba(40,30,0,.92)'});
      if(q5>=0)rowBox(960,740,1000,'석 달 강사료 + 고정비','4,500만',CRED,{vs:60,h:120,alpha:P(q5,.6,.3)});
      srcLine('예시 계산 — 2,400번 ÷ 한 달 800번 = 3달 · (강사료 800만 + 고정비 700만) × 3 = 4,500만 원');
      return;}
    text('회원권 = 센터에 빌려준 돈',960,160,{f:'D',s:56,c:C.gold});
    ticket57(500,470,.95,4,{foot:'산 사람 → 빌려준 사람'});
    if(d7<0){pill('"담보 없이 돈을 빌려준 채권자와 비슷한 처지"',1300,400,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(d6,0,.3)});
      text('— 보도 (세계일보 2026.5.24)',1300,480,{f:'D',s:28,c:C.dim,alpha:P(d6,.4,.3)});}
    else{bank57(1320,420,.9,'?',{label:'통장에 4,500만 있나',c:'#b08a2a'});const q=K('d7',0);if(q>=0)stampBox('갚을 돈 모자람',1320,720,q-.05,{s:56,c:CRED,bg:'rgba(40,10,10,.95)'});}
    srcLine('세계일보 2026.5.24 — "소비자는 사실상 담보 없이 돈을 빌려준 채권자와 비슷한 처지에 놓인다"');
  }},
  /* ── 판매가 멈추는 달 ── */
  stop:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6'),s7=L('s7');
    if(s5<0){
      text('새 회원권 0장인 달',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      group(330,450,1,0,P(a,0,.3),()=>{ticket57(0,0,.6,0,{title:'이번 달 판매',price:'0장',pc:CRED,n:30});});
      class57(330,720,.42,4,{cols:[CY,CY,CY,CY],k:P(a,.4,.8)});
      const YB=470,HM=.18;
      ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(820,YB,1800,YB);
      if(s2>=0){const q=K('s2',0);pm57(1080,YB,240,500,HM,CY,q>=0?P(q,0,.5):0,'장부','+500만');}
      if(s3>=0){const q=K('s3',0);pm57(1520,YB,240,-1500,HM,CRED,q>=0?P(q,0,.5):0,'통장','−1,500만');}
      if(s4>=0)stampBox('장부 흑자 · 통장 적자',1300,250,P(s4,0,.2)*2,{s:48,c:C.gold,bg:'rgba(40,30,0,.92)'});
      srcLine('예시 계산 — 수업 800번 × 2만 5,000 − 1,500만 = +500만 (장부) · 들어온 돈 0 − 1,500만 = −1,500만 (통장)');
      return;}
    text(s7<0?'다음 달 판매로 이번 달 수업을':'가장 쉬운 버튼',960,160,{f:'D',s:56,c:C.gold,max:1800});
    if(s6<0){pill('"신규 회원의 선결제 자금으로 기존 임대료와 고정비를 메우는 구조"',960,420,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(s5,0,.3)});
      text('— 보도 (세계일보 2026.5.24) · 새 판매가 멈추면 버티기 어렵다',960,510,{f:'D',s:30,c:C.dim,alpha:P(s5,.4,.3),max:1700});}
    else if(s7<0){const k=P(s6,0,.6);
      group(560,480,1,0,k,()=>{panel(-260,-130,520,260,{bg:'rgba(6,13,32,1)',bd:CGRN});text('다음 달 판매',0,-30,{f:'D',s:48,c:CGRN});text('새 회원권 돈',0,40,{f:'D',s:32,c:C.dim});});
      group(1360,480,1,0,P(s6,.4,.6),()=>{panel(-260,-130,520,260,{bg:'rgba(6,13,32,1)',bd:CY});text('이번 달 수업',0,-30,{f:'D',s:48,c:CY});text('강사료 · 월세',0,40,{f:'D',s:32,c:C.dim});});
      if(P(s6,.8,.4)>0){ctx.globalAlpha*=P(s6,.8,.4);arr57(840,480,1080,'#fff');ctx.globalAlpha/=P(s6,.8,.4)||1;}
      text('멈출 수 없는 바퀴',960,720,{f:'D',s:50,c:'#fff',alpha:P(s6,1.4,.3)});}
    else{group(960,480,E.back(P(s7,0,.5))+.001,0,1,()=>{ctx.fillStyle='#e0242c';rr(-380,-120,760,240,120);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=8;rr(-380,-120,760,240,120);ctx.stroke();text('이벤트',0,8,{f:'D',s:110,c:'#fff'});});
      drawMascot(1600,600,.6,'worry',{alpha:P(s7,.4,.3)});}
    srcLine('세계일보 2026.5.24 — 할인 이벤트로 선결제 → 신규 유입이 멈추면 연쇄 폐업으로 이어진다는 지적 (보도 속 업계 분석)');
  }},
  /* ── 반값 이벤트 ── */
  half:{draw(){
    const a=L('v1'),v2=L('v2'),v3=L('v3'),v4=L('v4'),v5=L('v5'),v6=L('v6'),v7=L('v7');
    if(v4<0){
      text('30회권 반값 · 37만 5,000원',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const q1=K('v1',0);
      ticket57(420,450,.95,0,{price:q1>=0?'37만 5,000':'75만',pc:q1>=0?CRED:'#c2185b',foot:q1>=0?'한 번 1만 2,500원':'한 번 2만 5,000원'});
      if(q1>=0)group(420,450,1,0,P(q1,0,.3),()=>{ctx.save();ctx.translate(-150,-215);ctx.rotate(-.12);ctx.fillStyle='#e0242c';rr(-90,-40,180,80,14);ctx.fill();text('반값',0,4,{f:'D',s:48,c:'#fff'});ctx.restore();});
      if(v2>=0){const q=K('v2',0);rowBox(1340,300,880,'반값 80장 · 통장',q>=0?'3,000만':'?',q>=0?CGRN:C.gold,{vs:52});rowBox(1340,420,880,'평소 40장 · 통장','3,000만',CGRN,{vs:52,alpha:P(v2,.6,.3)});}
      if(v3>=0){const q=K('v3',0);const YB=820,HM=.1;text('빚진 수업',1340,540,{f:'D',s:36,c:'#fff'});
        hbar57(960,600,300,60,CY,P(v3,0,.4));text('평소 1,200번',960+300+20,630,{a:'left',f:'D',s:32,c:CY});
        hbar57(960,690,600,60,CRED,q>=0?P(q,0,.5):0);text(q>=0?'반값 2,400번':'?',960+600+20,720,{a:'left',f:'D',s:32,c:q>=0?CRED:C.gold});}
      srcLine('예시 계산 — 37만 5,000 × 80장 = 3,000만 · 80장 × 30회 = 2,400번 (평소 40장 × 30회 = 1,200번)');
      return;}
    if(v5<0){
      text('수업 하나에 드는 돈',960,160,{f:'D',s:56,c:C.gold});
      const q=K('v4',0),X0=300,y=360,S=12;
      hbar57(X0,y,40*S,130,CORG,P(v4,0,.5));text('강사료 4만',X0+20*S,y+66,{f:'D',s:40,c:C.ink,alpha:P(v4,.3,.3)});
      hbar57(X0+40*S,y,35*S,130,CRED,P(T,FR('v4',.45),.5));if(T>FR('v4',.45))text('고정비 3만 5,000',X0+57.5*S,y+66,{f:'D',s:36,c:'#fff',alpha:P(T,FR('v4',.5),.3),max:400});
      text('700만 나누기 200타임',X0+57.5*S,y+180,{f:'D',s:28,c:C.dim,alpha:P(T,FR('v4',.5),.3)});
      if(q>=0)text('한 타임 7만 5,000원',X0+75*S+40,y+66,{a:'left',f:'D',s:46,c:C.gold,alpha:P(q,0,.3),max:520});
      srcLine('예시 계산 — 강사료 4만 + 고정비 700만 ÷ 200타임 3만 5,000 = 한 타임 7만 5,000원');
      return;}
    if(v6<0){
      text('본전 인원',960,160,{f:'D',s:56,c:C.gold});
      group(0,0,1,0,P(v5,0,.3),()=>{text('정가 2만 5,000',480,260,{f:'D',s:40,c:CY});class57(480,470,.6,3,{cols:[CY,CY,CY]});text('3명 × 2만 5,000 = 7만 5,000',480,680,{f:'D',s:34,c:'#fff',max:700});});
      const q=K('v5',0);text('반값 1만 2,500',1440,260,{f:'D',s:40,c:CORG,alpha:P(v5,.6,.3)});
      if(q>=0){class57(1440,470,.6,6,{cols:Array(6).fill(CORG),k:P(q,0,.8)});text('6명 × 1만 2,500 = 7만 5,000',1440,680,{f:'D',s:34,c:'#fff',max:700,alpha:P(q,.5,.3)});stampBox('정원 꽉',1440,790,q-.6,{s:50,c:CRED,bg:'rgba(40,10,10,.95)'});}
      else if(T>CT('v5')+.5)text('?',1440,470,{f:'D',s:120,c:C.gold});
      srcLine('예시 계산 — 본전 인원 = 7만 5,000 ÷ 한 번 값 → 정가 3명 · 반값 6명');
      return;}
    text(v7<0?'평소처럼 네 명이 오면':'오늘의 현금 · 석 달 뒤의 적자',960,160,{f:'D',s:56,c:C.gold});
    if(v7<0){class57(520,440,.6,4,{cols:Array(4).fill(CORG)});text('4명 × 1만 2,500 = 5만',520,640,{f:'D',s:38,c:'#fff'});
      const q=K('v6',0),q2=K('v6',1);rowBox(1380,360,820,'한 타임에 드는 돈','7만 5,000',CRED,{vs:48});
      rowBox(1380,490,820,'한 타임 손익',q>=0?'− 2만 5,000':'?',q>=0?CRED:C.gold,{vs:52});
      if(q2>=0)rowBox(1380,650,820,'반값만으로 한 달 장부','− 500만',CRED,{vs:60,h:130,alpha:P(q2,0,.3)});
      srcLine('예시 계산 — 800번 × 1만 2,500 = 1,000만 − 강사료 800만 − 고정비 700만 = −500만');}
    else{bank57(560,470,.95,'+3,000만',{label:'오늘 들어온 돈'});arr57(860,470,1060,'#fff');
      group(1400,470,1,0,1,()=>{panel(-300,-170,600,340,{bg:'rgba(40,10,10,1)',bd:CRED});text('석 달 뒤',0,-100,{f:'D',s:44,c:CRED});text('한 타임 − 2만 5,000',0,0,{f:'D',s:46});text('× 600타임',0,80,{f:'D',s:36,c:C.dim});});
      const q=K('v7',0);if(q>=0)stampBox('적자를 미리 판다',960,760,q-.05,{s:58,c:C.gold,bg:'rgba(40,30,0,.92)'});
      srcLine('예시 계산 — 반값 2,400번 ÷ 4명 = 600타임 × −2만 5,000 = −1,500만 (석 달)');}
  }},
  /* ── 회원 쪽 계산 ── */
  refund:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6');
    text('30회권 75만 · 열 번 듣고 그만두면',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    ticket57(430,470,.95,10,{foot:'들은 10회 · 남은 20회',alpha:P(a,0,.3)});
    const X=1340,WW=900;
    if(r2>=0){rowBox(X,290,WW,'결제한 돈 (실제 결제 금액)','75만',CGRN,{vs:46,ls:30,alpha:P(r2,0,.3)});}
    if(r3>=0){const q=K('r3',0);rowBox(X,410,WW,'들은 10번 × 2만 5,000','− 25만',CORG,{vs:46,ls:30,alpha:P(r3,0,.3)});rowBox(X,530,WW,'위약금 10%',q>=0?'− 7만 5,000':'?',q>=0?CORG:C.gold,{vs:46,alpha:P(r3,.3,.3)});}
    if(r4>=0){const q=K('r4',0);rowBox(X,670,WW,'돌려받는 돈 (표준약관)',q>=0?'42만 5,000':'?',q>=0?CGRN:C.gold,{vs:56,h:120,ls:30,alpha:P(r4,0,.3)});}
    if(r5>=0){const q=K('r5',0);group(430,760,1,0,P(r5,0,.3),()=>{panel(-380,-70,760,140,{bg:'rgba(40,10,10,1)',bd:CRED});text('정가 4만 기준이면',-340,4,{a:'left',f:'D',s:32,max:340});text(q>=0?'27만 5,000':'?',340,4,{a:'right',f:'D',s:46,c:q>=0?CRED:C.gold});});}
    if(r6>=0)pill('표준약관 = 권장 · 강제 아님 → 내 계약서 환급 줄 확인',X,800,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(r6,0,.3)});
    srcLine(r3>=0?'공정위 요가·필라테스 표준약관 (2026.7.20 · SBS Biz · 세계일보) — 환급 = 실제 결제금액 기준 · 위약금 이용료의 10% · 계산은 예시 (위약금 = 결제 금액의 10%로 둠)':'공정위 요가·필라테스 표준약관 제정 (2026.7.20) — 할인 전 금액이 아닌 실제 결제금액 기준 환급');
  }},
  /* ── 문을 닫으면 (어두운 장) ── */
  close:{draw(){
    const a=L('x1'),x2=L('x2'),x3=L('x3'),x4=L('x4'),x5=L('x5'),x6=L('x6'),x7=L('x7');
    if(x2<0){text('센터가 문을 닫으면',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});studio57(960,520,.95,{shut:true,alpha:P(a,0,.3)});srcLine('상표 없는 그림');return;}
    if(x4<0){
      text('폐업 관련 선불 피해구제 (2021 ~ 2026.7)',960,160,{f:'D',s:52,c:C.gold,max:1800});
      const q=K('x2',0);text(q>=0?'838건':'?',420,460,{f:'D',s:150,c:q>=0?'#fff':C.gold,alpha:P(x2,0,.3)});text('한국소비자원 · 국회 제출 자료',420,580,{f:'D',s:30,c:C.dim,alpha:P(x2,.3,.3)});
      const X0=880,MX=900/325;if(x3>=0){const q3=K('x3',0);
        [['필라테스',325,CPK,q3],['헬스장',291,'#c9ced9',0],['요가',54,'#8a93a6',0],['그 밖',168,'#59617a',0]].forEach(([l,v,col,qq],i)=>{const y=300+i*120,kk=i===0?(qq>=0?P(qq,0,.5):0):P(x3,.6+i*.3,.5);
          text(l,X0-20,y+36,{a:'right',f:'D',s:34,max:220,alpha:kk>0?1:.4});if(kk>0){hbar57(X0+10,y,v*MX*.9,72,col,kk);text(v+'건',X0+30+v*MX*.9,y+38,{a:'left',f:'D',s:34,c:col,alpha:P(kk,.5,.5)});}});}
      srcLine('SBS Biz 2026.9.26 — 838건 중 필라테스 325(38.8%) · 헬스장 291(34.7%) · 요가 54 · 그 밖(강습 · 상조 · 미용 · 골프 등) 168');
      return;}
    if(x6<0&&x5<0){
      text('838건은 어떻게 끝났나',960,160,{f:'D',s:56,c:C.gold});
      const q1=K('x4',0),q2=K('x4',1);
      grid57(260,240,60,[[q1>=0?36:0,CRED],[q2>=0?18:0,CGRN]],P(x4,0,1.5));
      if(q1>=0)rowBox(1350,330,860,'처리불능 (연락 두절 · 돈 없음)','36.3%',CRED,{vs:56,ls:28,alpha:P(q1,0,.3)});
      if(q2>=0)rowBox(1350,470,860,'실제로 돌려받음 (환급)','17.9%',CGRN,{vs:56,ls:28,alpha:P(q2,0,.3)});
      if(q2>=0)rowBox(1350,610,860,'계약 이행','4.8%','#c9ced9',{vs:46,ls:28,alpha:P(q2,.6,.3)});
      srcLine('SBS Biz 2026.9.26 — 처리불능 304건(36.3%) · 환급 150건(17.9%) · 계약 이행 40건(4.8%) · 칸 하나 = 1%');
      return;}
    if(x6<0){
      text('2025 소비자원 실태조사 · 필라테스',960,160,{f:'D',s:56,c:C.gold,max:1800});
      const q=K('x5',0);for(let i=0;i<100;i++){const c=i%20,r=Math.floor(i/20);const red=q>=0&&i<10;man57(330+c*64,330+r*80,1.7,red?CRED:'rgba(255,255,255,.3)');}
      if(q>=0){rowBox(960,770,1100,'폐업으로 이용료 못 돌려받음','9.9% · 평균 25만',CRED,{vs:46,ls:32,alpha:P(q,0,.3)});}
      srcLine('SBS Biz · 세계일보 2026.7.20 — 2025 한국소비자원 실태조사: 필라테스 9.9% · 요가 11.5% · 미환급 평균 25만 원 (사람 하나 = 1%)');
      return;}
    if(x7<0){
      text('지금 있는 안전장치',960,160,{f:'D',s:56,c:C.gold});
      [['문 닫기 14일 전 회원에게 알림','표준약관',CGRN],['보증보험 들었으면 내용 미리 알림','표준약관',CGRN],['보증보험 의무화','법안 계류 중',CRED]].forEach(([l,v,col],i)=>{if(T<FR('x6',i*.3))return;rowBox(960,330+i*150,1300,l,v,col,{vs:40,ls:34,alpha:P(T,FR('x6',i*.3),.3)});});
      srcLine('세계일보 2026.7.20 (표준약관 · 사용은 강제 아님) · SBS Biz 2026.9.26 (선납 체육시설 보증보험 의무화 개정안 국회 계류)');
      return;}
    text('남은 회차 × 한 번 값',960,160,{f:'D',s:56,c:C.gold});
    ticket57(560,480,.95,4,{foot:'들은 4회 · 남은 26회'});
    text('26회 × 2만 5,000',1360,380,{f:'D',s:50,c:'#fff'});text('65만',1360,500,{f:'D',s:110,c:CRED});
    const q=K('x7',0);if(q>=0)stampBox('담보 없이 빌려준 돈',1300,720,q-.05,{s:54,c:C.gold,bg:'rgba(40,30,0,.92)'});
    srcLine('예시 계산 — 30회권 산 지 2주 · 4회 들음 → 26회 × 2만 5,000원 = 65만 원');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1'),k5=L('k5'),k6=L('k6');
    text('가정을 하나씩 바꾸면 · 한 달 몫',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
    if(k5>=0&&k6<0){ticket57(560,480,.85,10,{title:'석 달에 다 듣는 회원',foot:'빚이 짧다'});ticket57(1360,480,.85,3,{title:'1년에 걸쳐 듣는 회원',foot:'빚이 길다',bd:CRED});
      srcLine('같은 30회권이라도 남은 수업이 장부에 머무는 기간이 다르다 (예시)');return;}
    const YB=720,HM=.3;
    col57(330,YB,220,500,HM,'#c9ced9',P(a,.3,.5),'기준 4명',{vt:'500만'});
    const bars=[['k2',760,0,CRED,'3명','0원'],['k3',1180,1000,CGRN,'5명','1,000만'],['k4',1600,0,CRED,'절반 반값 · 4명','0원']];
    bars.forEach(([id,x,v,col,l,vt])=>{const t0=L(id);if(t0<0)return;const q=K(id,0);
      if(v===0){text(l,x,YB+40,{f:'D',s:32,max:380});if(q>=0){ctx.fillStyle=col;rr(x-110,YB-6,220,6,3);ctx.fill();text(vt,x,YB-60,{f:'D',s:60,c:col,alpha:P(q,0,.3)});}else text('?',x,YB-90,{f:'D',s:80,c:C.gold});}
      else col57(x,YB,220,v,HM,col,q>=0?P(q,0,.5):0,l,{vt});});
    if(k6>=0)stampBox('가격 · 출석 · 고정비 = 예시',960,260,P(k6,0,.2)*2,{s:46,c:C.gold,bg:'rgba(40,30,0,.92)'});
    srcLine('예시 계산 — 몫 = 200타임 × 출석 × 한 번 값 − 강사료 800만 − 고정비 700만 · 절반 반값이면 한 번 평균 1만 8,750원');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('선결제를 재는 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','한 번 값','결제 금액 나누기 회차','오늘: 2만 5,000원'],['q3','남은 회차','× 한 번 값 = 받지 못한 수업','오늘: 16회 · 40만'],['q4','한 타임에 드는 돈','강사료 + 고정비 나누기 타임','오늘: 7만 5,000원'],
      ['q5','본전 인원','한 타임 돈 나누기 한 번 값','오늘: 정가 3명 · 반값 6명'],['q6','환급 줄 · 보증보험','실제 결제 기준 · 위약금 몇 %','오늘: 10% (보도)']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('20회권 60만 · 20% 할인 · 강사료 3만 · 한 타임 고정비 3만 (예시)',0,-250,{f:'D',s:36,max:1540});
      text('한 타임에 몇 명이 와야 본전?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('한 번 값 · 48만 나누기 20',0,-60,{f:'D',s:38,alpha:P(b,0,.3),max:1540});text('본전 · 6만 나누기 한 번 값',0,10,{f:'D',s:38,alpha:P(b,1.6,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('2만 4,000',-320,150,{f:'D',s:100,c:CY,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('2.5명 → 3명',360,150,{f:'D',s:96,c:CRED,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('필라테스 선결제 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      studio57(330,520,.55,{alpha:P(a,0,.3),n:3});
      const b=L('e2'),b2=L('e3');
      const rows=[['이번 달 통장에 들어온 돈','3,000만',CGRN,b,.2],['이번 달 번 돈 (예시)','500만',CY,b,1.8],['회원 150명에게 빚진 수업','6,000만',CRED,b2,.3],['반값 회원 한 타임','− 2만 5,000',CRED,b2,3.0]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:32,vs:44});});
    }else{
      bank57(960,470,1.1,'+3,000만',{label:'통장 잔고'});
      stampBox('번 돈이 아니라 · 아직 안 한 수업의 빚',960,760,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('회원에게는 = 담보 없이 빌려준 돈',1000,180,{s:34,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('피해 통계 · 약관 = 보도 · 공정위 · 장부 = 예시 · 창업 · 계약 권유 아님 · 📌 설명란',1000,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 회원권 한 번 값, 얼마였나요?',0,4,{s:40,w:900,c:C.ink,max:1060});});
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
function hbar57(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
