/* ════════════════════════════════════════════════════════════════════
   장면 (LF.44 가맹 예상 매출 계산서 — 안내서의 숫자는 어느 가게의 어느 날에서 왔나
   원문: 데일리안 2025.11.2 (한 수제버거 본사 제재: 한 점포 · 평일 1일 판매량 → 월 4,000~8,000만 · 6개월 이상 13곳 평균 약 3,300만 · 배달비 매출 포함 · 비용 제외 · 과징금 1억 7,500만)
         데일리안 2025.7.27 (한 차돌박이 본사: 251명 · 116건 전국 평균 · 강남 = 춘천 508만 6,000 ~ 847만 7,000원 · 회생 · 과징금 면제)
         가맹사업법 시행령 제9조 ①③④⑤ (law.go.kr [시행 2026.12.1] 대통령령 제36900호 · ④ 2026.8.4 개정 · 시행 2028.1.1)
   예시: 변동비 45% · 고정비 1,300만 · 창업비 1억 5,000만
   중심 그림: 가맹 안내서 종이 · 가게 아이콘 33개 · 쌓은 막대 · 매출 수직선 · 강남/춘천 두 칸 · 지도 위 다섯 가게.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','8','1','5','0','0','0','0','−','1','3','0','0','0','0','0','0','='];   // 18,150,000 − 13,000,000 = 5,150,000 (0 세기: 1815 + 0 네 개 · 13 + 0 여섯 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col,max:o.lmax||400});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
function KV(id,j){return K(id,j);}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d', CPINK='#ff9aa8';

/* 가맹 안내서 · 산정서 종이 (lines: [왼쪽, 오른쪽, 색, 시작 시각, 강조 배경]) */
function doc44(x,y,s,title,lines,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||620,lh=o.lh||64,h=o.h||(130+lines.length*lh);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,10);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,10);ctx.fill();
  ctx.fillStyle=o.head||'#7a2b1d';rr(-w/2,-h/2,w,80,10);ctx.fill();ctx.fillRect(-w/2,-h/2+56,w,24);text(title,0,-h/2+42,{f:'D',s:o.ts||36,c:'#fff',max:w-40});
  lines.forEach(([l,r,col,t0,hl],i)=>{if(t0!==undefined&&T<t0)return;const yy=-h/2+120+i*lh,k=t0!==undefined?P(T,t0,.3):1;ctx.save();ctx.globalAlpha*=k;
    if(hl){ctx.fillStyle=hl;rr(-w/2+14,yy-lh/2+6,w-28,lh-12,8);ctx.fill();}
    text(l,-w/2+30,yy,{a:'left',f:'D',s:o.ls||30,c:'#2b2f3a',max:w*.5});if(r)text(r,w/2-30,yy,{a:'right',f:'D',s:o.rs||34,c:col||'#2b2f3a',max:w*.46});
    ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;line(-w/2+26,yy+lh/2,w/2-26,yy+lh/2);ctx.restore();});
  if(o.chart){ctx.strokeStyle='#c0392b';ctx.lineWidth=6;ctx.beginPath();const bx=-w/2+60,by=h/2-40;[[0,0],[80,-30],[160,-20],[240,-70],[320,-110]].forEach(([dx,dy],i)=>i?ctx.lineTo(bx+dx,by+dy):ctx.moveTo(bx+dx,by+dy));ctx.stroke();}
});}
/* 버거 가게 (상표 없음) · o.lit = 불빛 색 · o.closed = 셔터 */
function store44(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,150,230,16,0,0,7);ctx.fill();
  ctx.fillStyle=o.wall||'#e9e2d3';rr(-200,-120,400,270,8);ctx.fill();
  const aw=o.aw||'#d9332b';for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#fff':aw;ctx.beginPath();ctx.moveTo(-220+i*55,-120);ctx.lineTo(-165+i*55,-120);ctx.lineTo(-165+i*55,-70);ctx.arc(-192.5+i*55,-70,27.5,0,Math.PI);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#2b2f3a';rr(-210,-200,420,80,10);ctx.fill();text(o.sign||'수제버거',0,-160,{f:'D',s:44,c:o.signc||'#FFC531',max:390});
  if(o.closed){ctx.fillStyle='#6b7080';rr(-170,-40,340,180,6);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=3;for(let i=1;i<9;i++)line(-170,-40+i*20,170,-40+i*20);text('폐점',0,50,{f:'D',s:56,c:'#fff'});}
  else{ctx.fillStyle=o.lit||'#ffe9a8';rr(-170,-40,200,150,6);ctx.fill();ctx.fillStyle='#8a5a2b';rr(60,-40,110,190,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(150,60,7,0,7);ctx.fill();emoji('🍔',-70,35,90);}
  if(o.tag)text(o.tag,0,215,{f:'D',s:o.ts||40,c:o.tc||'#fff',max:520});
});}
/* 작은 가게 아이콘 (격자용) */
function mini44(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=col;rr(-30,-18,60,48,5);ctx.fill();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.moveTo(-36,-18);ctx.lineTo(0,-42);ctx.lineTo(36,-18);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';rr(-18,-4,16,16,3);ctx.fill();rr(6,0,14,30,3);ctx.fill();});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card44(x,y,w,h,t1,big,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+60,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:w-40});text(big,0,o.by??30,{f:'D',s:o.bs||96,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-44,{f:'D',s:o.ss||28,c:C.dim,max:w-40});});}
/* 33곳 격자 · lit(i) = 색 */
function grid44(x,y,s,n,colf,o={}){group(x,y,s,0,o.alpha??1,()=>{const cols=o.cols||11,G=o.g||96;for(let i=0;i<n;i++){const r=Math.floor(i/cols),c2=i%cols;mini44(-(cols-1)*G/2+c2*G,r*(G*.95),1,colf(i));}});}
const fmM=v=>v.toLocaleString('ko-KR')+'만';

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3b')){
      const a=L('o1'),q1=K('o1',0),b=L('o2'),q2=K('o2',0),c3=L('o3'),q3=K('o3',0);
      text('한 수제버거 본사의 가맹 안내서',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      doc44(520,500,1,'가맹 안내서 · 수익분석',[['예상 월 매출',q1>=0?'4,000만 ~ 8,000만':'?',q1>=0?'#c0392b':'#2b2f3a',undefined,q1>=0?'rgba(255,197,49,.35)':null],['배달 매출','포함'],['이익률','높게']],{w:660,lh:78,chart:true,h:470,alpha:P(a,.1,.3)});
      if(b>=0){grid44(1330,330,.95,13,i=>CBL,{cols:5,g:110,alpha:P(b,0,.3)});
        text('6개월 넘게 장사한 가맹점 13곳',1330,250,{f:'D',s:36,c:'#fff',alpha:P(b,0,.3),max:760});
        text(q2>=0?'평균 한 달 3,300만 원':'평균 한 달 ?',1330,690,{f:'D',s:q2>=0?70:80,c:q2>=0?CRED:C.gold,alpha:P(b,.2,.3),max:780});}
      else srcLine('데일리안 2025.11.2 — 공정위 제재 보도 (본사 이름은 쓰지 않습니다)');
      if(q3>=0)pill('범위 맨 아래보다도 700만 원 적다',1330,790,{s:34,bg:'rgba(255,77,77,.95)',c:'#fff',alpha:P(q3,0,.3)});
      if(c3>=0&&T>FR('o3',.55))stampBox('공정위 · 허위 · 과장 정보',560,790,FR('o3',.55),{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});
    }else if(T<CT('o4')){
      const hb=L('o3b');
      text('그 숫자는 어디서 왔을까?',960,180,{f:'D',s:64,c:C.gold,alpha:P(hb,0,.3),max:1800});
      text('?',960,470,{f:'D',s:300,c:C.gold,alpha:P(hb,.2,.3),glow:'rgba(255,197,49,.4)'});
      const h1=P(T,FR('o3b',.3),.3),h2=P(T,FR('o3b',.45),.3);
      if(h1>0){store44(430,520,.8,{tag:'힌트 ① 한 가게',tc:C.gold,alpha:h1});}
      if(h2>0){group(1490,500,1,0,h2,()=>{panel(-230,-200,460,400,{bg:'rgba(6,13,32,1)',bd:C.gold});text('하루',0,-110,{f:'D',s:60,c:'#fff'});text('× 30',0,30,{f:'D',s:110,c:C.gold});});text('힌트 ② 하루',1490,750,{f:'D',s:40,c:C.gold,alpha:h2});}
      pill('답은 3장에서',960,800,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o3b',.75),.3)});
    }else{
      const k9=L('o4'),k10=L('o5'),q=K('o4',0);
      text('가맹 계약 전에 먼저 볼 숫자',960,200,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(q>=0&&T<FR('o4',.5))pill('예상 매출 범위 · 최고액은 최저액의 1.7배까지',960,320,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(q,0,.3)});
      else if(T>=FR('o4',.5)&&k10<0)pill('강남과 춘천이 같은 숫자를 받은 이유',960,320,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o4',.5),.3)});
      for(let i=0;i<5;i++){const k=E.back(P(T,FR('o4',.7)+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['본사 사례 · 공정위 제재 보도','법 조문 · 국가법령정보센터 원문','가게 숫자 · 예시 가정'].forEach((s,i)=>{const k=P(k10,.4+i*1.2,.3);if(k>0)pill(s,360+i*600,790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('가맹 예상 매출 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('안내서 4,000만 ~ 8,000만 · 열세 곳 평균 3,300만',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    store44(660,640,.85,{alpha:P(a,.2,.3)});drawMascot(1340,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 가게 ── */
  setup:{draw(){
    text('예시 가게 · 가맹 수제버거',960,160,{f:'D',s:50,c:C.gold,max:1800});
    store44(430,500,.95,{tag:'예시 가맹점'});
    const q2=K('s2',0),q3=K('s3',0),q4=K('s4',0),s5=L('s5');
    const rows=[[L('s2'),'계획 · 안내서 가운데',q2>=0?'월 6,000만':'?',q2>=0?CY:C.gold],[L('s3'),'팔수록 나가는 돈',q3>=0?'매출의 45%':'?',q3>=0?CORG:C.gold],[L('s4'),'고정비 (한 달)',q4>=0?'1,300만':'?',q4>=0?CREST:C.gold],[s5,'창업비','1억 5,000만',CBL]];
    rows.forEach(([t0,l,v,col],i)=>{if(t0<0)return;rowBox(1270,290+i*135,1040,l,v,col,{alpha:P(t0,0,.3),vs:46});});
    if(L('s3')>=0&&L('s4')<0)pill('재료 · 포장 · 카드 수수료 · 배달 대행비',1270,830,{s:28,bg:'rgba(255,255,255,.9)',alpha:P(L('s3'),.4,.3)});
    else if(L('s4')>=0&&s5<0)pill('월세 · 관리비 300 + 직원 · 알바 800 + 전기 · 가스 · 그 밖 200',1270,830,{s:28,bg:'rgba(255,255,255,.9)',alpha:P(L('s4'),.4,.3)});
    else srcLine('예시 가정 · 실제 가게가 아닙니다 · 월 매출 범위 4,000만 ~ 8,000만은 공정위 제재 보도 속 안내서 숫자 (데일리안 2025.11.2)');
  }},
  /* ── 6,000만 원 쪼개기 ── */
  split:{draw(){
    const a=L('p1');
    text('월 6,000만 원을 쪼개면 (예시)',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=160,WW=1600,Y=340,HH=150,q2=K('p2',0),p4=L('p4');
    const parts=[['팔수록 나가는 돈',2700,CORG,CT('p2')+.2,'2,700만'],['고정비',1300,CREST,FR('p2',.35),'1,300만'],['남는 돈',2000,CGRN,q2>=0?KT('p2',0):1e9,'2,000만']];
    let xx=X0;ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,Y-HH/2,WW,HH,20);ctx.fill();
    parts.forEach(([l,v,col,t0,lb],i)=>{const ww=WW*v/6000;
      if(T>=t0){const k=E.out(P(T,t0,.5));ctx.fillStyle=col;rr(xx+2,Y-HH/2,Math.max(2,(ww-4)*k),HH,10);ctx.fill();if(k>.6){text(lb,xx+ww/2,Y-10,{f:'D',s:52,c:'#14100a',max:ww-10});text(l,xx+ww/2,Y+44,{f:'D',s:26,c:'rgba(20,16,10,.8)',max:ww-10});}}
      else if(i===2)text('?',xx+ww/2,Y,{f:'D',s:70,c:C.gold});xx+=ww;});
    text('6,000만',X0+WW,Y-HH/2-30,{a:'right',f:'D',s:34,c:'#fff'});
    const q3=K('p3',0);
    if(L('p3')>=0&&p4<0){group(960,640,1,0,P(L('p3'),0,.3),()=>{panel(-760,-140,1520,280,{bg:'rgba(6,13,32,1)',bd:CGRN});text('창업비 1억 5,000만 나누기 남는 돈 2,000만',0,-80,{f:'D',s:40,max:1400});
      for(let i=0;i<8;i++){const x=-595+i*170,f=Math.max(0,Math.min(1,(q3>=0?7.5*E.out(P(q3,0,.8)):0)-i));ctx.fillStyle='rgba(255,255,255,.1)';rr(x-60,-20,120,90,10);ctx.fill();if(f>0){ctx.fillStyle=CGRN;rr(x-60,-20,120*f,90,10);ctx.fill();}text((i+1)+'달',x,25,{f:'D',s:30,c:'#fff'});}
      text(q3>=0?'일곱 달 반':'?',0,105,{f:'D',s:40,c:q3>=0?CGRN:C.gold});});}
    if(p4>=0){
      const Y2=600;ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,Y2-HH/2,WW,HH,20);ctx.fill();
      const k=E.out(P(p4,.3,.8)),w2=WW*3300/6000*k;ctx.fillStyle=CBL;rr(X0,Y2-HH/2,w2,HH,12);ctx.fill();
      if(k>.6)text('열세 곳 평균 3,300만',X0+w2/2,Y2,{f:'D',s:48,c:'#0b1530',max:w2-20});
      text('남는 돈 ?',X0+WW*3300/6000+40,Y2,{a:'left',f:'D',s:56,c:C.gold,alpha:P(p4,1,.3)});
      text('같은 가게 · 같은 고정비',960,Y2+130,{f:'D',s:36,c:'#fff',alpha:P(p4,1.2,.3)});
    }
    srcLine('예시 계산 (python3): 6,000 × 0.45 = 2,700 · 6,000 − 2,700 − 1,300 = 2,000만 · 15,000 나누기 2,000 = 7.5달 · 3,300만은 보도 속 13곳 월평균');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    const fm=s=>s.replace(/\d+/g,m=>Number(m).toLocaleString('ko-KR'));
    if(done){small='18,150,000 − 13,000,000 =';bigS='5,150,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fm(parts[parts.length-1]||'0');if(parts.length>1)small=fm(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:80,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('열세 곳 평균 3,300만을 넣으면',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const q2=K('c2',0),q3=K('c3',0),q4=K('c4',0);
    if(L('c2')>=0&&L('c3')<0){
      rowBox(1320,320,1000,'3,300만의 55%','1,815만',CBL,{vs:48});
      rowBox(1320,450,1000,'고정비','− 1,300만',CREST,{vs:48,alpha:P(T,FR('c2',.4),.3)});
      rowBox(1320,580,1000,'남는 돈',q2>=0?'515만 원':'?',q2>=0?CRED:C.gold,{vs:54});
    }
    if(L('c3')>=0&&L('c4')<0){
      const X=900,WB=760;
      text('6,000만일 때를 100으로',1320,280,{f:'D',s:34,c:'#fff'});
      text('매출',X,370,{a:'left',f:'D',s:36,c:'#fff'});hbar(X,430,WB,56,100,100,'rgba(255,255,255,.3)','');hbar(X,500,WB,56,55,100,CBL,'−45%',{s:44,lc:CBL});
      text('남는 돈',X,590,{a:'left',f:'D',s:36,c:'#fff'});hbar(X,650,WB,56,100,100,'rgba(53,224,138,.4)','');
      if(q3>=0)hbar(X,720,WB,56,25.75,100,CRED,'−74%',{s:54,lc:CRED,k:E.out(P(q3,0,.6))});else text('?',X+60,720,{f:'D',s:60,c:C.gold});
    }
    if(L('c4')>=0){
      rowBox(1320,330,1000,'창업비를 찾는 데 (6,000만)','7.5달',CGRN,{vs:48});
      rowBox(1320,460,1000,'열세 곳 평균 3,300만',q4>=0?'29개월':'?',q4>=0?CRED:C.gold,{vs:54});
      rowBox(1320,590,1000,'범위 맨 아래 4,000만','900만 · 17개월',CY,{vs:44,alpha:P(T,FR('c4',.6),.3)});
    }
    if(L('c2')>=0)text('예시 계산 (python3): 3,300 × 0.55 = 1,815 − 1,300 = 515만 · 515 나누기 2,000 = 26% · 15,000 나누기 515 = 29.1달 · 4,000 → 900만 · 16.7달',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 숫자는 어디서 왔나 ── */
  source:{draw(){
    const a=L('q1');
    if(L('q4')<0){
      text('4,000만 ~ 8,000만은 어디서 왔나',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(L('q2')<0){doc44(960,500,1.05,'가맹 안내서 · 수익분석',[['예상 월 매출','4,000만 ~ 8,000만','#c0392b'],['근거','?','#2b2f3a']],{w:720,lh:90,h:360,alpha:P(a,0,.3)});srcLine('데일리안 2025.11.2 — 공정위 제재 보도');return;}
      const q2=K('q2',0),q3=K('q3',0);
      store44(560,500,1,{tag:q2>=0?'한 점포':'?',tc:C.gold,lit:'#fff3c4'});
      if(q2>=0)group(560,500,1,0,P(q2,0,.3),()=>{ctx.strokeStyle=C.gold;ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,-20,260,0,7);ctx.stroke();});
      if(L('q3')>=0){const days=['월','화','수','목','금','토','일'];days.forEach((d,i)=>{const x=1060+i*112,wk=i<5,hl=wk&&q3>=0;ctx.fillStyle=hl?C.gold:'rgba(255,255,255,.12)';rr(x-48,360,96,110,14);ctx.fill();text(d,x,415,{f:'D',s:44,c:hl?C.ink:'rgba(255,255,255,.6)'});});
        text(q3>=0?'평일 하루 판매량 → 한 달 매출':'?',1396,560,{f:'D',s:46,c:q3>=0?C.gold:'#fff',max:820});
        if(q3>=0&&T>FR('q3',.6))stampBox('한 점포 × 평일 하루',1396,690,FR('q3',.6),{s:50,c:CRED,bg:'rgba(40,10,10,.95)'});}
      else text('짧은 기간 자료만',1396,480,{f:'D',s:56,c:C.gold,alpha:P(L('q2'),.6,.3)});
      srcLine('데일리안 2025.11.2 — 공정위: 한 개 점포의 짧은 기간 자료 · 그 점포의 평일 1일 판매량을 기초로 월 4,000만 ~ 8,000만 원 수익분석표');
      return;}
    if(L('q5')<0){
      const b=L('q4');
      text('당시 가맹점 33곳 · 6개월 넘게 영업한 곳 13곳',960,160,{f:'D',s:48,c:C.gold,max:1800});
      grid44(960,300,1,33,i=>i<13&&T>FR('q4',.25)?CBL:'rgba(255,255,255,.25)',{cols:11,g:150});
      if(T>FR('q4',.55))group(960,700,1,0,P(T,FR('q4',.55),.3),()=>{panel(-700,-80,1400,160,{bg:'rgba(6,13,32,1)',bd:CRED});text('열세 곳 평균 약 3,300만 · 범위 맨 아래 4,000만에도 못 미침',0,4,{f:'D',s:42,c:'#fff',max:1340});});
      srcLine('데일리안 2025.11.2 — 전체 33개 가맹점 중 6개월 이상 영업한 13개 매장 월평균 매출 약 3,300만 원');return;}
    const q5=K('q5',0),q6=K('q6',0),c6=L('q6'),c7=L('q7');
    text('하루 숫자 × 30 (예시)',960,160,{f:'D',s:52,c:C.gold,max:1800});
    group(960,330,1,0,1,()=>{panel(-760,-100,1520,200,{bg:'rgba(6,13,32,1)',bd:CY});text('잘 팔리는 한 가게 하루 '+(q5>=0?'200만':'?')+' × 30',-30,-30,{f:'D',s:48,max:1300});text(q5>=0?'= 6,000만 원':'',0,50,{f:'D',s:54,c:CY});});
    if(c6>=0){group(960,600,1,0,P(c6,0,.3),()=>{panel(-760,-120,1520,240,{bg:'rgba(6,13,32,1)',bd:CRED});text('열세 곳 평균 3,300만 나누기 30',0,-60,{f:'D',s:46,max:1300});text(q6>=0?'하루 110만 원':'?',0,40,{f:'D',s:80,c:q6>=0?CRED:C.gold});});
      if(T>FR('q6',.6)&&c7<0)pill('덜 팔리는 날 · 쉬는 날 · 다른 동네 가게는 곱셈 밖',960,790,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('q6',.6),.3)});}
    if(c7>=0)pill('안내서: 그 점포 = 직영점 · 실제: 가맹점 (공정위)',960,790,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(c7,0,.3)});
    if(c6<0)srcLine('200만 원 · 30일은 예시 숫자 · 안내서의 실제 하루 판매량은 보도에 나오지 않습니다');
  }},
  /* ── 배달비 한 줄 ── */
  delivery:{draw(){
    const a=L('d1'),q2=K('d2',0),d3=L('d3'),q4=K('d4',0),d5=L('d5');
    text('배달비 한 줄 (예시 가게 · 월 6,000만)',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const cut=d3>=0&&T>FR('d3',.75);
    doc44(520,480,1,'매출',[['버거 · 음료','5,700만'],['손님이 낸 배달비','300만','#1f7a3a',undefined,q2>=0?'rgba(53,224,138,.3)':null],['합계','6,000만','#2b2f3a']],{w:640,lh:80,h:400,head:'#1f5f3a',rot:-.02});
    doc44(1400,480,1,'비용',[['재료 · 포장 · 카드','2,400만'],['라이더 배달비','300만','#c0392b',undefined,q2>=0?'rgba(255,77,77,.25)':null],['고정비','1,300만']],{w:640,lh:80,h:400,head:'#7a2b1d',rot:.02});
    if(cut){const k=P(T,FR('d3',.75),.4);ctx.save();ctx.strokeStyle=CRED;ctx.lineWidth=10;line(1110,520,1110+580*k,500);ctx.restore();}
    if(q2>=0&&d3<0)pill('공정위: 배달비를 매출에는 넣고 · 비용에서는 뺐다',960,790,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(q2,0,.3)});
    if(L('d4')>=0&&d5<0){rowBox(560,780,760,'남는 돈','2,000 → 2,300만',CY,{vs:40,ls:30});rowBox(1360,780,760,'이익률',q4>=0?'33% → 38%':'?',q4>=0?CRED:C.gold,{vs:46,ls:30});}
    if(d5>=0){if(T>FR('d5',.55))stampBox('공정위 과징금 1억 7,500만 원',960,780,FR('d5',.55),{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});else pill('장사는 그대로 · 종이 위 이익만 커진다',960,780,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(d5,0,.3)});}
    if(!(d5>=0||L('d4')>=0||(q2>=0&&d3<0)))srcLine('예시 가게 숫자 (python3): 6,000 − 2,400 − 300 − 1,300 = 2,000만 · 라이더 배달비를 지우면 2,300만 · 2,300 나누기 6,000 = 38.3%');
    else if(L('d4')>=0)text('예시 계산 · 배달비 300만은 가정 · 공정위 판단은 데일리안 2025.11.2',960,872,{s:22,w:700,c:C.dim});
  }},
  /* ── 1.7배 ── */
  range:{draw(){
    const a=L('r1'),r2=L('r2'),q3=K('r3',0),q4=K('r4',0),r5=L('r5'),r6=L('r6');
    text('예상매출액 산정서 · 법이 정한 범위',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('r4')<0){
      doc44(560,500,1,'예상매출액 산정서',[['기간','문 연 날부터 1년',undefined,r2>=0?CT('r2')+.5:1e9],['범위','최저 ~ 최고',undefined,r2>=0?FR('r2',.7):1e9],['최고액',q3>=0?'최저의 1.7배까지':'?',q3>=0?'#c0392b':'#2b2f3a',r2>=0?FR('r2',.9):1e9,q3>=0?'rgba(255,197,49,.35)':null]],{w:720,lh:90,h:420,head:'#24406e',alpha:P(a,0,.3)});
      if(r2>=0)card44(1400,450,700,420,'가맹점 100곳 이상인 본사 등',q3>=0?'1.7배':'1년 범위',q3>=0?CRED:CY,{bs:130,sub:'가맹사업법 시행령 제9조 ③⑤',alpha:P(r2,0,.3)});
      srcLine('가맹사업법 시행령 제9조 ③ 최고액은 최저액의 1.7배를 넘으면 안 된다 · ⑤ 100개 (law.go.kr 원문 [시행 2026.12.1] 대통령령 제36900호)');return;}
    const X0=180,X1=1740,Y=380,mx=8000,xs=v=>X0+(X1-X0)*v/mx;
    ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=4;line(X0,Y,X1,Y);
    [0,2000,4000,6000,8000].forEach(v=>{line(xs(v),Y-12,xs(v),Y+12);text(v===0?'0':fmM(v),xs(v),Y+44,{f:'D',s:28,c:'rgba(255,255,255,.6)'});});
    text('한 달 매출 (예시)',X0,Y-70,{a:'left',f:'D',s:32,c:'#fff'});
    const k=q4>=0?E.out(P(q4,0,.6)):0;
    ctx.fillStyle='rgba(255,197,49,.85)';rr(xs(3000),Y-34,(xs(5100)-xs(3000))*k,68,12);ctx.fill();
    text('3,000만',xs(3000),Y-70,{f:'D',s:40,c:CY});if(q4>=0)text('5,100만',xs(5100),Y-70,{f:'D',s:40,c:CY,alpha:k});else text('?',xs(5100),Y-70,{f:'D',s:50,c:C.gold});
    if(r5>=0){const q5a=K('r5',0),q5b=K('r5',1);
      const HB=1300/1600;
      text('남는 돈',X0,560,{a:'left',f:'D',s:34,c:'#fff',alpha:P(r5,0,.3)});
      if(q5a>=0)hbar(X0+180,640,1300,64,350,1600,CRED,'350만 (3,000만일 때)',{s:40,k:E.out(P(q5a,0,.5))});
      if(q5b>=0)hbar(X0+180,730,1300,64,1505,1600,CGRN,'',{k:E.out(P(q5b,0,.5))});
      if(q5b>=0)text('1,505만 (5,100만일 때)',X0+200,730,{a:'left',f:'D',s:40,c:'#0b1a10',alpha:P(q5b,.4,.3)});
    }
    if(r6>=0&&L('r7')<0&&T>KT('r6',0)){stampBox('매출 1.7배 · 남는 돈 4.3배',960,825,KT('r6',0),{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});return;}
    if(L('r7')>=0){pill('시행령 범위 = 1년 매출 · 오늘 예시는 한 달 · 산정서 숫자는 12로 나눠 견주기',960,825,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(L('r7'),0,.3)});return;}
    srcLine('예시 계산 (python3): 3,000 × 1.7 = 5,100 · 3,000 × 0.55 − 1,300 = 350 · 5,100 × 0.55 − 1,300 = 1,505 · 1,505 나누기 350 = 4.3배');
  }},
  /* ── 강남과 춘천 (어두운 장) ── */
  same:{draw(){
    const a=L('g1'),g2=L('g2'),q3=K('g3',0),g4=L('g4'),q4=K('g4',0),g5=L('g5'),g6=L('g6');
    text('한 차돌박이 본사의 예상 매출',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('g3')<0){
      if(g2>=0){rowBox(960,330,1200,'2019 ~ 2022 · 가맹 희망자와 계약','251명',CY,{alpha:P(g2,0,.3),vs:52});
        rowBox(960,470,1200,'전국 가맹점 평균 매출로 셈한 계약',T>FR('g2',.7)?'116건':'?',T>FR('g2',.7)?CRED:C.gold,{alpha:P(T,FR('g2',.45),.3),vs:52});
        if(T>FR('g2',.85))pill('2018년 6개월 넘게 운영한 전국 가맹점의 평균',960,620,{s:32,bg:'rgba(255,255,255,.9)',alpha:P(T,FR('g2',.85),.3)});}
      srcLine('데일리안 2025.7.27 — 공정위 제재 보도 (본사 이름은 쓰지 않습니다)');return;}
    [['서울 강남',520],['강원 춘천',1400]].forEach(([nm,x],i)=>{
      group(x,470,1,0,P(L('g3'),i*.3,.3),()=>{panel(-400,-260,800,520,{bg:'rgba(6,13,32,1)',bd:'rgba(255,255,255,.35)'});text(nm,0,-200,{f:'D',s:56,c:'#fff'});
        mini44(-250,-195,1.1,i?'#6FA8FF':'#ff9aa8');
        doc44(0,40,.95,'예상 매출 범위',[['최저',q3>=0?'508만 6,000원':'?','#c0392b'],['최고',q3>=0?'847만 7,000원':'?','#c0392b']],{w:640,lh:80,h:290,head:'#24406e',rot:0});});});
    if(q3>=0&&g4<0)group(960,470,E.back(P(q3,0,.4))+.001,0,1,()=>{ctx.fillStyle=CRED;ctx.beginPath();ctx.arc(0,0,70,0,7);ctx.fill();text('=',0,4,{f:'D',s:110,c:'#fff'});});
    if(g4>=0&&g5<0){pill('847.7 나누기 508.6 = 1.67배 · 1.7배 규칙은 지켰다',960,800,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(g4,0,.3)});if(q4>=0)stampBox('그래도 허위 · 과장 정보',960,470,KT('g4',0),{s:54,c:CRED,bg:'rgba(40,10,10,.95)'});}
    if(g5>=0&&g6<0){if(T>KT('g5',0))stampBox('전국 평균 = 어느 자리의 숫자도 아니다',960,470,KT('g5',0),{s:46,c:C.gold,bg:'rgba(40,30,0,.92)'});pill('법의 취지 · 점포 예정지마다 그 자리의 상권을 보고',960,800,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(g5,0,.3)});}
    if(g6>=0)pill('회생 절차 중 · 과징금 면제 · 시정명령',960,800,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(g6,0,.3)});
    if(g4<0)srcLine('데일리안 2025.7.27 — 강남 · 춘천 가맹점 모두 예상매출액 범위 508만 6,000원 ~ 847만 7,000원 (기사 숫자 그대로)');
  }},
  /* ── 가장 가까운 다섯 곳 ── */
  near:{draw(){
    const a=L('n1'),n2=L('n2'),n3=L('n3'),q4=K('n4',0),n5=L('n5'),n6=L('n6'),q6=K('n6',0),n7=L('n7'),q7=K('n7',0);
    text('가장 가까운 다섯 곳 (시행령 제9조 ④ · 예시 지도)',960,160,{f:'D',s:46,c:C.gold,alpha:P(a,0,.3),max:1800});
    const CX=860,CY0=470;
    const st=[[2600,600,300],[3000,1130,290],[3300,1180,640],[3900,520,660],[7200,1400,560]];
    const closedIn=q6>=0;const F=[2200,880,290];
    const gone=closedIn?P(q6,.3,.4):0;
    // 선
    ctx.save();ctx.setLineDash([12,10]);ctx.lineWidth=3;st.forEach(([v,x,y],i)=>{if(n2<0)return;ctx.strokeStyle=`rgba(255,255,255,${(i===4?1-gone:1)*.4*P(n2,i*.1,.3)})`;line(CX,CY0,x,y);});ctx.restore();
    // 예정지 핀
    group(CX,CY0,1,0,P(a,0,.3),()=>{ctx.fillStyle=CY;ctx.beginPath();ctx.arc(0,-40,34,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-26,-24);ctx.lineTo(0,20);ctx.lineTo(26,-24);ctx.fill();ctx.fillStyle=C.ink;ctx.beginPath();ctx.arc(0,-40,12,0,7);ctx.fill();text('점포 예정지',0,60,{f:'D',s:32,c:CY});});
    const minMax=closedIn&&gone>.5?[2200,3900]:[2600,7200];
    const cross=v=>(n3>=0&&!closedIn&&(v===2600||v===7200)&&T>FR('n3',.5))||(closedIn&&gone>.9&&n7>=0&&(v===2200||v===3900));
    const drawSt=(v,x,y,al,closed)=>{if(al<=0)return;group(x,y,1,0,al,()=>{store44(0,-30,.32,{closed});
      panel(-95,40,190,56,{bg:'rgba(6,13,32,1)',bd:closed?'#8c93a3':CBL,lw:3,r:14});text(fmM(v),0,70,{f:'D',s:34,c:closed?'#c9ced9':'#fff'});
      if(cross(v)){ctx.strokeStyle=CRED;ctx.lineWidth=10;line(-110,-100,110,110);line(110,-100,-110,110);}});};
    st.forEach(([v,x,y],i)=>{const al=n2<0?0:P(n2,.3+i*.15,.3)*(i===4?1-gone*.85:1);drawSt(v,x,y,al,false);});
    if(closedIn)drawSt(F[0],F[1],F[2],P(q6,0,.3),true);
    // 오른쪽 결과
    const RX=1650;
    if(q4>=0&&!closedIn){group(RX,330,1,0,P(q4,0,.3),()=>{panel(-230,-110,460,220,{bg:'rgba(6,13,32,1)',bd:CY});text('범위',0,-60,{f:'D',s:32,c:'#fff'});text('3,000만 ~',0,0,{f:'D',s:48,c:CY});text('3,900만',0,60,{f:'D',s:48,c:CY});});}
    if(n5>=0&&!closedIn&&T>KT('n5',0))stampBox('혼자 튀는 가게는 빠진다',1500,800,KT('n5',0),{s:40,c:CRED,bg:'rgba(40,10,10,.95)'});
    if(closedIn&&n7<0)pill('2026.8 개정 · 2028.1 시행 · 지난해 말 계약 중이던 곳은 닫았어도 넣는다',960,830,{s:28,bg:'rgba(255,255,255,.92)',alpha:P(q6,0,.3)});
    if(n7>=0){group(RX,330,1,0,P(n7,0,.3),()=>{panel(-230,-110,460,220,{bg:'rgba(6,13,32,1)',bd:CRED});text('범위',0,-60,{f:'D',s:32,c:'#fff'});text('2,600만 ~',0,0,{f:'D',s:48,c:CRED});text('3,300만',0,60,{f:'D',s:48,c:CRED});});
      group(RX,620,1,0,P(T,FR('n7',.6),.3),()=>{panel(-230,-90,460,180,{bg:'rgba(6,13,32,1)',bd:CRED});text('예시 가게 남는 돈',0,-40,{f:'D',s:30,c:'#fff'});text(q7>=0?'130만 ~ 515만':'?',0,30,{f:'D',s:46,c:q7>=0?CRED:C.gold,max:420});});}
    if(n3>=0&&q4<0)pill('가장 적은 곳 · 가장 많은 곳을 빼고 남은 세 곳',960,830,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(n3,0,.3)});
    if(n2<0||(q4>=0&&!closedIn&&n5<0)||(n7>=0))srcLine('가맹사업법 시행령 제9조 ④ (law.go.kr 원문) · 지도 · 매출 숫자는 예시 · 예시 계산 (python3): 2,600 × 0.55 − 1,300 = 130');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('가맹 계약 전에 먼저 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','근거 점포 수','몇 곳의 숫자 · 전체 가운데 몇 곳','오늘: 33곳 중 한 점포'],['k3','기간과 요일','몇 달 · 어떤 날의 숫자인지','오늘: 평일 하루 판매량'],['k4','같은 수준 가맹점 비율','시행령이 근거 자료로 적게 한 숫자','오늘: 13곳 평균 3,300만'],
      ['k5','범위의 아래쪽','최저액으로 남는 돈부터','오늘: 3,000만이면 350만'],['k6','빠진 비용','매출에만 있고 비용에 없는 줄','오늘: 배달비 300만']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('산정서 범위 한 달 2,800만 ~ 4,500만 (예시)',0,-250,{f:'D',s:44,max:1540});text('팔수록 나가는 돈 45% · 고정비 1,300만 · 아래쪽에서 남는 돈은?',0,-160,{f:'D',s:42,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('2,800만의 55% = 1,540만',0,-50,{f:'D',s:44,alpha:P(b,0,.3),max:1540});text('1,540만 − 고정비 1,300만',0,30,{f:'D',s:44,alpha:P(T,FR('k8',.25),.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('240만 원',0,150,{f:'D',s:110,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});text('위쪽 4,500만이면 1,175만 원',0,260,{f:'D',s:36,c:'#fff',alpha:P(k,.8,.3)});}else text('?',0,150,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('가맹 예상 매출 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      store44(330,520,.6,{alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['안내서 · 한 점포 평일 하루에서','4,000만 ~ 8,000만',CY,b,.4],['6개월 넘은 열세 곳 평균','3,300만',CRED,b,3.5],['예시 가게 남는 돈','2,000만 → 515만',CRED,b2,.3],['매출 −45%','남는 돈 −74%',CBL,b2,2.4]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,280+i*130,1180,l,v,col,{alpha:kk,ls:32,vs:40});});
    }else{
      store44(420,500,.7);drawMascot(1450,450,.6,'happy');
      stampBox('예상 매출은 누군가 고른 가게의 과거였다',960,740,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('숫자보다 먼저 · 어느 가게의 어느 날에서 왔는지 묻기',1100,180,{s:30,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('본사 사례 = 공정위 제재 보도 · 법 = 법령 원문 · 가게 = 예시 · 📌 출처는 설명란',1100,180,{s:28,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 받아 본 예상 매출 · 실제 매출은?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
