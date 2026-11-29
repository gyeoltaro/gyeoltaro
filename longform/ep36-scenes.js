/* ════════════════════════════════════════════════════════════════════
   장면 (LF.36 오픈런 도넛 가게 계산서 — 생산 한도 · 피크에 맞춘 증설
   원문: 미주헤럴드경제(헤럴드경제 푸드360) 2026.5.14 · 2026.5.17 — 한 도넛 브랜드 매장 2021년 6곳 → 2024년 45곳 → 현재 30곳(33% 닫음) ·
   매출 2021 399억 → 2023 676억 → 지난해 501억(−20.4%) · 영업손실 86억 · 가맹 정보공개서 자진 취소(직영 효율화 설명). 브랜드 이름은 쓰지 않는다.
   예시 가게: 3,000원 · 재료·포장 900 · 몫 2,100 · 오븐 하루 600개 · 30일 · 고정비 1,500만 → 2,280만 /
   증설 공사·오븐 1억 2,000만 + 매달 600만(직원 2명 431만 3,760 · 옆 칸 월세·전기 168만 6,240) → 1,200개 5,460만 / 400개: 1,020 vs 420
   중심 그림: 도넛 가게 앞모습 · 줄 선 사람 · 오븐 · 백 원 동전 30개 · 막대.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['6','0','0','×','2','1','0','0','×','3','0','='];   // 600 × 2,100 × 30 = 37,800,000 (0 세기: 600 · 2100 · 30)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
function fmtExpr(s){return s.replace(/\d+(\.\d+)?/g,m=>m.includes('.')?m:Number(m).toLocaleString('ko-KR'));}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#5d6678', CPINK='#ff8fb8', CDOUGH='#e3a85a';
/* 도넛 한 개 (위에서 본 모습) */
function donut36(x,y,r,ice=CPINK,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);
  ctx.fillStyle=CDOUGH;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.moveTo(x+r*.36,y);ctx.arc(x,y,r*.36,0,7);ctx.fill('evenodd');
  ctx.fillStyle=ice;ctx.beginPath();for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,rr2=r*(.86+.06*Math.sin(i*2.7));ctx.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);}ctx.closePath();ctx.moveTo(x+r*.44,y);ctx.arc(x,y,r*.44,0,7);ctx.fill('evenodd');
  const sp=['#fff','#6FD3FF','#FFC531','#35E08A'];for(let i=0;i<8;i++){const a=i*.8+.3,d=r*(.58+.16*(i%2));ctx.fillStyle=sp[i%4];ctx.save();ctx.translate(x+Math.cos(a)*d,y+Math.sin(a)*d);ctx.rotate(a*2);ctx.fillRect(-r*.09,-r*.025,r*.18,r*.05);ctx.restore();}
  ctx.restore();}
/* 도넛 가게 앞모습 (상표 없음) · o.dim 불 꺼짐 · o.wide 옆 칸까지 */
function shop36(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{const w=o.wide?760:520,L0=-260;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(L0+w/2,232,w*.58,14,0,0,7);ctx.fill();
  ctx.fillStyle=o.dim?'#4a4550':'#f3e6d6';rr(L0,-200,w,430,10);ctx.fill();
  for(let i=0;i<Math.ceil(w/52);i++){ctx.fillStyle=i%2?(o.dim?'#5a4f58':'#fff'):(o.dim?'#6b3a4a':'#e8578a');ctx.beginPath();const x0=L0+i*52;ctx.moveTo(x0,-150);ctx.lineTo(Math.min(L0+w,x0+52),-150);ctx.lineTo(Math.min(L0+w,x0+52),-110);ctx.quadraticCurveTo(x0+26,-80,x0,-110);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#2a1d24';rr(L0+20,-196,w-40,48,8);ctx.fill();text('DONUT',L0+w/2,-171,{f:'D',s:38,c:o.dim?'#8a7a80':'#FFC531'});
  ctx.fillStyle=o.dim?'#30343e':'#ffe9b8';rr(L0+25,-60,300,220,6);ctx.fill();ctx.strokeStyle='#5a3a2a';ctx.lineWidth=8;rr(L0+25,-60,300,220,6);ctx.stroke();
  if(!o.dim){for(let r=0;r<2;r++)for(let c2=0;c2<4;c2++)donut36(L0+70+c2*70,10+r*90,28,[CPINK,'#8a5a3a','#fff3c4','#9fd8ff'][(r+c2)%4]);}
  ctx.fillStyle='#5a3a2a';rr(L0+350,-60,150,288,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(L0+475,90,9,0,7);ctx.fill();
  if(o.wide){ctx.fillStyle=o.dim?'#30343e':'#ffe9b8';rr(L0+530,-60,200,220,6);ctx.fill();ctx.strokeStyle='#5a3a2a';ctx.lineWidth=8;rr(L0+530,-60,200,220,6);ctx.stroke();oven36(L0+630,60,.42,{dim:o.dim});}
  if(o.closed){ctx.fillStyle='#fff';rr(L0+60,0,230,80,6);ctx.fill();text(o.closed,L0+175,42,{f:'D',s:40,c:'#c0392b'});}
});}
/* 오븐 */
function oven36(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='#8c93a3';rr(-160,-150,320,300,18);ctx.fill();ctx.fillStyle='#5b6273';rr(-160,-150,320,56,18);ctx.fill();
  [-110,-60].forEach(kx=>{ctx.fillStyle='#2b2f3a';ctx.beginPath();ctx.arc(kx,-122,14,0,7);ctx.fill();});
  ctx.fillStyle=o.dim?'#2b2f3a':'#ff9f43';rr(-130,-70,260,180,12);ctx.fill();
  if(!o.dim){ctx.fillStyle='rgba(255,230,150,.55)';rr(-120,-60,240,40,10);ctx.fill();for(let i=0;i<3;i++)donut36(-80+i*80,40,30,'#c98a3a');}
  ctx.fillStyle='#2b2f3a';rr(-100,120,200,14,7);ctx.fill();
});}
/* 줄 선 사람 한 명 (머리 + 몸) */
function person36(x,y,s,col,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y-34*s,15*s,0,7);ctx.fill();rr(x-17*s,y-15*s,34*s,44*s,12*s);ctx.fill();
  if(o.bag){ctx.fillStyle='#fff';rr(x+12*s,y+2*s,18*s,20*s,3*s);ctx.fill();}ctx.restore();}
/* 백 원 동전 (은색, 무리 색이면 물들인다) */
function won100(x,y,r,col,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);const g=ctx.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);
  if(!col){g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#c9ced9');g.addColorStop(1,'#8f96a6');}else{g.addColorStop(0,'#ffffff');g.addColorStop(.35,col);g.addColorStop(1,col);}
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r*.82,0,7);ctx.stroke();
  text('100',x,y+2,{f:'D',s:r*.62,c:col?'#1d2433':'#4a5160'});ctx.restore();}
/* 종이 장부 (제목 + 줄들) */
function doc36(x,y,s,title,lines,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||620,h=o.h||(150+lines.length*74);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,10);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,10);ctx.fill();
  ctx.fillStyle=o.head||'#2f3a52';rr(-w/2,-h/2,w,84,10);ctx.fill();ctx.fillRect(-w/2,-h/2+60,w,24);text(title,0,-h/2+44,{f:'D',s:o.ts||40,c:'#fff',max:w-40});
  lines.forEach(([l,r,col,t0],i)=>{if(t0!==undefined&&T<t0)return;const yy=-h/2+130+i*74,k=t0!==undefined?P(T,t0,.3):1;ctx.save();ctx.globalAlpha*=k;
    text(l,-w/2+34,yy,{a:'left',f:'D',s:o.ls||32,c:'#2b2f3a',max:w*.58});if(r)text(r,w/2-34,yy,{a:'right',f:'D',s:o.rs||36,c:col||'#2b2f3a',max:w*.4});
    ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;line(-w/2+30,yy+34,w/2-30,yy+34);ctx.restore();});
});}
/* 결과 상자 */
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
/* 화살표 */
function arrow36(x0,y0,x1,y1,col,k=1,o={}){if(k<=0)return;ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=o.lw||10;
  ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+(x1-x0)*k,y0+(y1-y0)*k);ctx.stroke();
  if(k>.95){const ang=Math.atan2(y1-y0,x1-x0);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x1-30*Math.cos(ang-.45),y1-30*Math.sin(ang-.45));ctx.lineTo(x1-30*Math.cos(ang+.45),y1-30*Math.sin(ang+.45));ctx.closePath();ctx.fill();}
  ctx.restore();}
/* 줄: n명 (한 사람 그림 = 20명), 앞 nBuy 는 산 사람 */
function queue36(x0,y,n,nBuy,o={}){const gap=o.gap||74;for(let i=0;i<n;i++){const k=o.t0!==undefined?P(T,o.t0+i*.06,.25):1;if(k<=0)continue;const buy=i<nBuy;person36(x0+i*gap,y,o.s||1,buy?CGRN:(o.miss?CRED:'#c9ced9'),{alpha:k,bag:buy});}}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1'),q0=K('o1',0),q1=K('o1',1);
      [[520,'가게 A',q0,'1,020만 원',CGRN,false],[1400,'가게 B',q1,'420만 원',CRED,true]].forEach(([x,l,q,v,col,wide],i)=>{
        shop36(x-(wide?120:0),430,.75,{alpha:P(a,i*.3,.3),wide});
        text(l+' · 하루 400개 · 한 개 3,000원',x,640,{f:'D',s:34,c:'#fff',alpha:P(a,.4+i*.3,.3)});
        group(x,750,q>=0?lerp(1.4,1,E.out(P(q,0,.3))):1,0,P(a,.6,.3),()=>{panel(-260,-55,520,110,{bg:'rgba(6,13,32,1)',bd:q>=0?col:'rgba(255,255,255,.3)'});text(q>=0?'한 달 '+v:'?',0,4,{f:'D',s:46,c:q>=0?col:C.gold});});});
      srcLine('예시 가정 · 두 가게는 값·재료·판매량이 같다 · 차이는 뒤에서 (python3)');
    }else if(T<CT('o3c')){
      const b=L('o2'),q=K('o2',0),c3=L('o3');
      shop36(330,470,.7,{});queue36(620,520,14,0,{t0:CT('o2')+.2,gap:84});
      text('줄이 가장 길던 날',1180,300,{f:'D',s:56,c:'#fff',alpha:P(b,.3,.3)});
      if(q>=0)stampBox('그날 내린 결정 하나',1180,420,q,{s:60,c:CY,bg:'rgba(40,30,0,.92)'});
      if(c3>=0){group(960,720,1,0,P(c3,0,.3),()=>{panel(-700,-70,1400,140,{bg:'rgba(6,13,32,1)',bd:C.gold});text(K('o3',0)>=0?'힌트 · 줄이 두 배가 돼도 매출은 그대로':'힌트 · ?',0,4,{f:'D',s:46,c:C.gold,max:1340});});}
      srcLine('한 사람 그림 = 손님 20명 (예시)');
    }else{
      const k0=L('o3c'),k9=L('o4'),k10=L('o5');
      if(k9<0){shop36(560,460,.9,{alpha:P(k0,0,.3)});drawMascot(1400,480,.8,'think',{alpha:P(k0,.3,.3)});text('줄 서는 가게의 돈은 어디서 정해질까?',960,820,{f:'D',s:44,c:C.gold,alpha:P(k0,.5,.3)});}
      else{
        text('가게를 늘리기 전에 확인할 숫자',960,230,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
        for(let i=0;i<5;i++){const k=E.back(P(k9,.3+i*.15,.35));if(k<=0)continue;group(320+i*320,470,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
        if(k10>=0)['매장 수 · 매출 · 보도','가게 숫자 · 예시 가정','세금 제외'].forEach((s,i)=>{const k=P(k10,.4+i*.9,.3);if(k>0)pill(s,360+i*600,750,{s:30,alpha:k,bg:'rgba(255,255,255,.9)'});});}
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('오픈런 도넛 가게 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('한 개 몫 2,100원 · 오븐 하루 600개 · 1,020만 vs 420만',960,325,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    shop36(700,640,.62,{alpha:P(a,.2,.3)});drawMascot(1450,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 줄은 매출이 아니다 ── */
  line:{draw(){
    text('줄은 매출이 아니다',960,160,{f:'D',s:52,c:C.gold});
    const l1=L('l1'),q1=K('l1',0),q2=KE('l2',.6),q3=K('l3',0),q4=K('l4',0),q5=K('l5',0);
    shop36(250,470,.52,{});
    oven36(1700,330,.7,{});text('오븐 · 하루 600개',1700,470,{f:'D',s:34,c:CY});
    const X0=520,G=84;
    text(q1>=0?'줄 200명 (한 사람 그림 = 20명)':'줄 ?명',X0,265,{a:'left',f:'D',s:34,c:'#fff',alpha:P(l1,.3,.3)});
    queue36(X0+30,380,10,q2>=0?10:0,{t0:CT('l1')+.3,gap:G});
    if(q2>=0&&K('l3',0)<0)stampBox('200명 × 3개 = 600개 · 완판',960,600,q2,{s:52,c:CGRN,bg:'rgba(0,40,20,.92)'});
    if(q3>=0){text('다음 주 · 줄 400명',X0,470,{a:'left',f:'D',s:34,c:'#fff'});queue36(X0+30,580,10,0,{t0:KT('l3',0),gap:G,miss:q4>=0});
      if(q4>=0)text('빈손 200명',X0+30+9*G/2,660,{f:'D',s:38,c:CRED,alpha:P(q4,0,.3)});}
    if(L('l3')>=0&&q4<0&&T>FR('l3',.6))text('매출 두 배?',1500,640,{f:'D',s:56,c:C.gold});
    if(L('l5')>=0){group(0,0,1,0,P(L('l5'),0,.3),()=>{panel(160,700,1600,110,{bg:'rgba(6,13,32,1)',bd:CY});text('줄 200명 · 하루 180만',560,755,{f:'D',s:40});text('줄 400명 · 하루 180만',1360,755,{f:'D',s:40,c:q5>=0?CY:'#fff'});});
      if(T>FR('l5',.6))pill('매출을 정하는 건 줄이 아니라 오븐',1500,620,{s:34,bg:'rgba(255,197,49,.95)'});}
    srcLine('예시 가정 · 한 사람 평균 3개 · 600개 × 3,000원 = 180만 원 (python3)');
  }},
  /* ── 예시 도넛 가게 ── */
  setup:{draw(){
    text('예시 도넛 가게 · 한 달 장부',960,160,{f:'D',s:50,c:C.gold,max:1800});
    shop36(400,480,.85,{});
    const q1=K('s1',0),q2=K('s2',0);
    doc36(1300,470,.95,'한 달 장부 (예시)',[['도넛 한 개','3,000원','#2b2f3a',CT('s1')+1],['하루 600개 × 30일','1만 8,000개','#59627c',FR('s1',.5)],['한 달 매출',q1>=0?'5,400만':'?',q1>=0?'#1f6fb0':'#c08a00',FR('s1',.7)],['월세·직원·전기·할부',q2>=0?'−1,500만':'?',q2>=0?'#c0392b':'#c08a00',CT('s2')+.2]],{w:860,ls:32,rs:38});
    if(L('s3')>=0)pill('가게 숫자는 모두 예시 · 직원 시급 = 2026 최저임금 1만 320원',1300,800,{s:28,alpha:P(L('s3'),0,.3),bg:'rgba(255,255,255,.94)'});
    srcLine('예시 가정 · 600 × 30 = 18,000개 · 18,000 × 3,000 = 5,400만 원 (python3) · 최저임금위원회 2026년 시급 10,320원');
  }},
  /* ── 3,000원 쪼개기 (동전 30개) ── */
  cut:{draw(){
    text('도넛 한 개 3,000원 = 백 원 동전 30개',960,160,{f:'D',s:52,c:C.gold,max:1800});
    const k1=L('t1'),q2=K('t2',0),q3=K('t3',0);
    donut36(260,450,130,CPINK,{alpha:P(k1,0,.3)});text('3,000원',260,640,{f:'D',s:48,alpha:P(k1,.2,.3)});
    const R0=46,GX=104,X0=560,Y0=320;
    for(let i=0;i<30;i++){const r=Math.floor(i/10),c2=i%10,k=E.back(P(k1,.2+i*.03,.3));if(k<=0)continue;
      let col=null;if(i<9&&q2>=0&&T>=KT('t2',0)+i*.05)col=CRED;if(i>=9&&q3>=0&&T>=KT('t3',0)+(i-9)*.03)col=CGRN;
      group(X0+c2*GX,Y0+r*GX,k,0,1,()=>won100(0,0,R0,col));}
    if(q2>=0)text('재료·포장 9개 = 900원',X0,Y0+3*GX+10,{a:'left',f:'D',s:38,c:CRED,alpha:P(q2,0,.3)});
    if(q3>=0)text('가게 몫 21개 = 2,100원',X0+9*GX+R0,Y0+3*GX+10,{a:'right',f:'D',s:38,c:CGRN,alpha:P(q3,0,.3)});
    if(L('t2')>=0&&q2<0)text('?',X0+4.5*GX,Y0+3*GX+10,{f:'D',s:50,c:C.gold});
    if(L('t4')>=0)group(960,760,1,0,P(L('t4'),0,.3),()=>{panel(-700,-55,1400,110,{bg:'rgba(6,13,32,1)',bd:CGRN});text('월세·직원 월급은 이 2,100원을 모아서 낸다',0,4,{f:'D',s:40,max:1340});});
    srcLine('예시 가정 · 재료(밀가루·설탕·기름·크림)·상자 900원 · 3,000 − 900 = 2,100원');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='600 × 2,100 × 30 =';bigS='37,800,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fmtExpr(parts[parts.length-1]||'0');if(parts.length>1)small=fmtExpr(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?64:72,f:'D',c:done?'#1f7a3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('600개 × 2,100원 × 30일',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1000});
    const q2=K('c2',0);
    if(L('c2')>=0){rowBox(1320,320,860,'한 달 몫',q2>=0?'3,780만 원':'?',q2>=0?CGRN:C.gold);
      if(T>FR('c2',.55))rowBox(1320,450,860,'− 매달 나가는 돈 1,500만','2,280만 원',CY,{alpha:P(T,FR('c2',.55),.3)});}
    if(dt>=0&&L('c2')<0)group(1300,650,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    if(L('c3')>=0)group(1320,680,1,0,P(L('c3'),0,.3),()=>{panel(-470,-110,940,220,{bg:'rgba(6,13,32,1)',bd:CRED});text('줄에서 돌려보낸 200명의 몫',0,-40,{f:'D',s:38,c:C.dim,max:900});text('한 달에 얼마?',0,30,{f:'D',s:50,c:'#fff',max:900});text('?',0,90,{f:'D',s:40,c:C.gold});});
  }},
  /* ── 옆 칸을 넓히던 날 ── */
  expand:{draw(){
    sub('e1','e1',()=>{
      text('돌려보낸 200명 몫 · 한 달',960,170,{f:'D',s:52,c:C.gold});
      queue36(560,380,10,0,{gap:84,miss:true});
      text('200명 × 3개 = 하루 600개 더',960,480,{f:'D',s:40,c:'#fff'});
      const q=K('e1',0);text(q>=0?'600개 × 2,100원 × 30일 = 3,780만 원':'?',960,620,{f:'D',s:q>=0?60:100,c:q>=0?CRED:C.gold,max:1700});
      if(T>FR('e1',.55))pill('오븐이 하나 더 있었다면 벌 수 있었던 돈',960,760,{s:32,bg:'rgba(255,197,49,.95)'});
      srcLine('예시 계산 (python3): 600 × 2,100 × 30 = 37,800,000원');});
    sub('e2','e3',()=>{
      text('옆 칸을 빌려 오븐을 하나 더 (예시)',960,160,{f:'D',s:50,c:C.gold,max:1800});
      shop36(380,470,.7,{wide:true});
      const q2=K('e2',0),q3=K('e3',0);
      doc36(1340,330,.9,'한 번에 드는 돈',[['공사·오븐',q2>=0?'1억 2,000만':'?',q2>=0?'#c0392b':'#c08a00']],{w:760,h:220,head:'#8a2b2b',alpha:P(L('e2'),0,.3)});
      if(L('e3')>=0)doc36(1340,630,.9,'매달 더 나가는 돈',[['직원 2명 × 209시간','431만','#59627c',CT('e3')+.6],['옆 칸 월세·전기','169만','#59627c',FR('e3',.6)],['모두',q3>=0?'+600만':'?',q3>=0?'#c0392b':'#c08a00',FR('e3',.8)]],{w:760,h:370,head:'#2f3a52',alpha:P(L('e3'),0,.3),rot:.01});
      srcLine('예시 가정 · 직원 2 × 209시간 × 10,320원 = 431만 3,760원 · 옆 칸 월세·전기 168만 6,240원 · 합계 600만 (python3)');});
    sub('e4','e5b',()=>{
      text('줄이 있는 동안 · 한 달 남는 돈',960,160,{f:'D',s:50,c:C.gold});
      const q4=K('e4',0),q5=K('e5',0),X0=560,MX=5460;
      [['안 늘림 · 하루 600개',2280,'2,280만',CY,CT('e4')+.3],['늘림 · 하루 1,200개',5460,'5,460만',CGRN,q4>=0?KT('e4',0):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=320+i*150;text(l,X0-24,y,{a:'right',f:'D',s:36});if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,1000,90,v*E.out(P(T,t0,.5)),MX,col,lb,{s:44,lc:col,k:.92});});
      if(L('e5')>=0)group(960,620,1,0,P(L('e5'),0,.3),()=>{panel(-760,-55,1520,110,{bg:'rgba(6,13,32,1)',bd:CGRN});text('한 달 +3,180만 · 공사비 1억 2,000만 나누기 3,180만 = 3.8달',0,4,{f:'D',s:38,max:1460});});
      if(q5>=0&&L('e5b')<0)stampBox('넉 달이면 공사비가 돌아온다',960,770,q5,{s:50,c:CGRN,bg:'rgba(0,40,20,.92)'});
      if(L('e5b')>=0)group(960,770,1,0,P(L('e5b'),0,.3),()=>{panel(-600,-60,1200,120,{bg:'rgba(40,10,10,1)',bd:CRED});text(KE('e5b',.5)>=0?'빠진 칸 · 줄은 언제 끝날까?':'빠진 칸 · ?',0,4,{f:'D',s:46,c:'#fff'});});
      srcLine('예시 계산 (python3): 1,200 × 2,100 × 30 − 2,100만 = 5,460만 · 5,460 − 2,280 = 3,180 · 12,000 나누기 3,180 = 3.77 · 줄 선 400명 × 3개 = 1,200개');});
  }},
  /* ── 한 도넛 브랜드의 5년 (보도) ── */
  brand:{draw(){
    sub('b1','b3',()=>{
      text('한 도넛 브랜드 · 매장 수 (보도)',960,160,{f:'D',s:50,c:C.gold});
      const BASE=760,SC=9.6,q2=K('b2',0),q3=K('b3',0);
      ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(300,BASE,1320,3);
      [['2021년',6,CREST,CT('b2')+.3,'6곳'],['2024년',45,CY,q2>=0?KT('b2',0):1e9,'45곳'],['2026년 5월',30,CRED,q3>=0?KT('b3',0):1e9,'30곳']].forEach(([l,v,col,t0,lb],i)=>{const x=520+i*440;text(l,x,BASE+40,{f:'D',s:34,c:'#c9ced9'});
        if(T<t0){if(L('b2')>=0)text('?',x,BASE-60,{f:'D',s:60,c:C.gold});return;}const h=v*SC*E.out(P(T,t0,.5));ctx.fillStyle=col;rr(x-110,BASE-h,220,h,12);ctx.fill();text(lb,x,BASE-h-36,{f:'D',s:46,c:col});});
      if(q2>=0&&L('b3')<0)pill('3년 사이 일곱 배 반',1640,330,{s:32,bg:'rgba(255,197,49,.95)'});
      if(q3>=0)stampBox('2년여 만에 33% 닫음',1560,330,q3,{s:44,c:CRED,bg:'rgba(40,10,10,.92)'});
      if(L('b1')>=0&&L('b2')<0)group(960,460,1,0,P(L('b1'),0,.3),()=>{panel(-600,-70,1200,140,{bg:'rgba(6,13,32,1)',bd:C.gold});text('줄 서는 도넛으로 이름난 한 브랜드',0,4,{f:'D',s:44,max:1140});});
      srcLine('미주헤럴드경제(헤럴드경제 푸드360) 2026.5.14 · 5.17 — 매장 2021년 6곳 → 2024년 45곳 → 현재 30곳 · 직영점 45곳 → 30곳 · 브랜드 이름은 쓰지 않음');});
    sub('b4','b6',()=>{
      text('같은 브랜드 · 매출 (보도)',960,160,{f:'D',s:50,c:C.gold});
      const BASE=680,SC=.6,q4=K('b4',0);
      ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(300,BASE,1320,3);
      const pts=[['2021년',399,CT('b4')+.3,CREST],['2023년',676,FR('b4',.45),CY],['지난해 (2025)',501,q4>=0?KT('b4',0):1e9,CRED]];
      pts.forEach(([l,v,t0,col],i)=>{const x=520+i*440;text(l,x,BASE+40,{f:'D',s:34,c:'#c9ced9'});if(T<t0){if(i===2&&L('b4')>=0)text('?',x,BASE-120,{f:'D',s:60,c:C.gold});return;}
        const h=v*SC*E.out(P(T,t0,.5));ctx.fillStyle=col;rr(x-110,BASE-h,220,h,12);ctx.fill();text(v+'억',x,BASE-h-36,{f:'D',s:46,c:col});});
      if(q4>=0)pill('2년째 감소 · −20.4% (지난해)',1500,215,{s:30,alpha:P(q4,.3,.3),bg:'rgba(255,255,255,.94)'});
      if(L('b5')>=0&&L('b6')<0)group(960,800,1,0,P(L('b5'),0,.3),()=>{panel(-820,-48,1640,96,{bg:'rgba(6,13,32,1)',bd:CRED});text(L('b5b')>=0?'순손실 156억 (그 전 해 11억 · +145억)':'영업손실 86억 · 가맹사업 접음 · 회사 설명: 직영점을 더 효율적으로',0,4,{f:'D',s:34,max:1580,c:L('b5b')>=0?CRED:'#fff'});});
      if(KE('b6',.6)>=0)stampBox('줄 서 있는 동안엔 어느 쪽인지 모른다',960,800,KE('b6',.6),{s:46,c:CY,bg:'rgba(40,30,0,.92)'});
      srcLine('미주헤럴드경제 2026.5.14 · 5.17 — 순손실 156억 · 매출 2021 399억 · 2023 676억 · 지난해 501억 · 영업손실 86억 · 사이 해(2022·2024)는 그리지 않음 · 닫은 이유를 오븐으로 단정하지 않음');});
  }},
  /* ── 줄이 사라진 뒤 ── */
  fade:{draw(){
    sub('f1','f4b',()=>{
      text('유행이 식은 뒤 · 하루 400개 (예시)',960,160,{f:'D',s:50,c:C.gold,max:1800});
      const q1=K('f1',0),q2=K('f2',0),q3=K('f3',0);
      [[500,'안 늘린 가게',false,'−1,500만',q2,'1,020만 원',CGRN,CT('f2')+.3],[1420,'늘린 가게',true,'−2,100만',q3,'420만 원',CRED,CT('f3')+.3]].forEach(([x,l,wide,fx,q,v,col,t0])=>{
        shop36(x-(wide?110:0),330,.42,{dim:true,wide});text(l,x,460,{f:'D',s:40,c:'#fff'});
        if(T<t0)return;group(x,640,1,0,P(T,t0,.3),()=>{panel(-380,-130,760,260,{bg:'rgba(6,13,32,1)',bd:q>=0?col:'rgba(255,255,255,.3)'});
          text('몫 400 × 2,100 × 30',-340,-80,{a:'left',f:'D',s:30,c:C.dim});text('2,520만',340,-80,{a:'right',f:'D',s:34});
          text('매달 나가는 돈',-340,-20,{a:'left',f:'D',s:30,c:C.dim});text(fx,340,-20,{a:'right',f:'D',s:34,c:'#ffb3b3'});
          text(q>=0?v:'?',0,70,{f:'D',s:70,c:q>=0?col:C.gold});});});
      if(L('f1')>=0&&L('f2')<0)text(q1>=0?'줄이 사라지고 하루 400개':'하루 ?개',960,640,{f:'D',s:60,c:'#fff'});
      if(L('f4b')>=0)pill('줄이 길 때 남는 돈을 늘려 주던 600만 → 줄이 사라지자 깎는 600만',960,830,{s:30,alpha:P(L('f4b'),0,.3),bg:'rgba(255,197,49,.95)'});
      else if(K('f4',0)>=0)stampBox('줄이 길던 날 늘린 600만이 매달 남는다',960,820,K('f4',0),{s:42,c:CY,bg:'rgba(40,30,0,.95)'});
      else srcLine('예시 계산 (python3): 400 × 2,100 × 30 = 2,520만 · − 1,500 = 1,020 · − 2,100 = 420 (만 원)');});
    sub('f5','f6',()=>{
      text('본전 개수 · 하루 몇 개를 팔아야 0원?',960,160,{f:'D',s:50,c:C.gold,max:1800});
      const X0=260,WW=1400,MX=1200,q5=K('f5',0),xa=n=>X0+WW*n/MX;
      ctx.fillStyle='rgba(255,255,255,.15)';rr(X0,300,WW,40,20);ctx.fill();
      [0,300,600,900,1200].forEach(n=>text(n+'개',xa(n),370,{s:24,w:800,c:'#9aa3b8'}));
      [[239,'안 늘린 가게 239개',CGRN,CT('f5')+.6,250],[334,q5>=0?'늘린 가게 334개':'늘린 가게 ?',CRED,q5>=0?KT('f5',0):FR('f5',.5),440]].forEach(([n,l,col,t0,ly])=>{if(T<t0)return;const k=P(T,t0,.4);ctx.fillStyle=col;ctx.fillRect(xa(n)-3,290,6,60*k);text(l,xa(n),ly,{f:'D',s:34,c:col,alpha:k});});
      if(L('f6')>=0){const q6=KE('f6',.7);ctx.save();ctx.strokeStyle=CY;ctx.lineWidth=4;ctx.setLineDash([10,8]);line(xa(300),280,xa(300),360);ctx.restore();text('하루 300개',xa(300),510,{f:'D',s:30,c:CY});
        rowBox(560,660,700,'안 늘린 가게','+390만 원',CGRN,{alpha:P(L('f6'),.3,.3)});rowBox(1360,660,700,'늘린 가게',q6>=0?'−210만 원':'?',q6>=0?CRED:C.gold,{alpha:P(L('f6'),.3,.3)});}
      srcLine('예시 계산 (python3): 1,500만 나누기 (2,100 × 30) = 238.1 → 239개 · 2,100만 나누기 63,000 = 333.3 → 334개 · 300개: 1,890 − 1,500 = 390 · 1,890 − 2,100 = −210');});
  }},
  /* ── 손잡이 ── */
  knob:{draw(){
    if(L('k3')<0){
      text('손잡이 ① · 늘린 뒤 줄이 몇 달 가나',960,160,{f:'D',s:50,c:C.gold,max:1800});
      const CX=960,SC=.05,rows=[['두 달',-5640,'−5,640만',CRED,KT('k1',0)],['넉 달',720,'+720만',CY,CT('k2')+.3],['여섯 달',7080,'+7,080만',CGRN,KT('k2',0)]];
      ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(CX-2,250,4,420);
      rows.forEach(([l,v,lb,col,t0],i)=>{const y=310+i*130;text(l,330,y,{f:'D',s:40});if(T<t0-.05){text('?',CX+(i?60:-60),y,{f:'D',s:44,c:C.gold,alpha:.7});return;}const k=E.out(P(T,t0,.5)),w=Math.abs(v)*SC*k;
        ctx.fillStyle=col;if(v<0)rr(CX-w,y-40,w,80,14);else rr(CX,y-40,Math.max(6,w),80,14);ctx.fill();text(lb,v<0?CX-w-20:CX+w+20,y+2,{a:v<0?'right':'left',f:'D',s:40,c:col,alpha:k});});
      text('공사비를 못 채움',CX-200,700,{f:'D',s:30,c:CRED,alpha:P(L('k1'),.5,.3)});text('공사비를 넘김',CX+200,700,{f:'D',s:30,c:CGRN,alpha:P(L('k1'),.5,.3)});
      if(L('k2')>=0&&T>FR('k2',.55))pill('맞았는지는 줄이 끝난 뒤에야 안다',960,790,{s:32,bg:'rgba(255,197,49,.95)'});
      srcLine('예시 계산 (python3): 3,180만 × 달 수 − 1억 2,000만 · 2달 −5,640 · 4달 +720 · 6달 +7,080 · 줄이 끝난 뒤 매달 덜 남는 돈은 빼고 친 숫자');
    }else{
      text('손잡이 ② · 줄이 끝나자 직원 두 명을 내보내면 (하루 400개)',960,160,{f:'D',s:46,c:C.gold,max:1800});
      const X0=700,MX=1100,q3=K('k3',0);
      [['안 늘린 가게',1020,'1,020만',CGRN,CT('k3')+.3],['늘린 가게 · 그대로',420,'420만',CRED,CT('k3')+.6],['늘린 가게 · 직원 내보냄',851,q3>=0?'851만':'?',CY,q3>=0?KT('k3',0):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=310+i*130;text(l,X0-24,y,{a:'right',f:'D',s:36});if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,900,84,v*E.out(P(T,t0,.5)),MX,col,lb,{s:42,lc:col,k:.92});});
      if(L('k4')>=0)group(960,700,1,0,P(L('k4'),0,.3),()=>{panel(-720,-50,1440,100,{bg:'rgba(6,13,32,1)',bd:CY});text('그래도 한 달 169만 원 적다 · 1,020 − 851',0,4,{f:'D',s:38,max:1380});});
      if(K('k4',0)>=0)stampBox('옆 칸 월세·전기는 계약 끝까지',960,800,K('k4',0),{s:42,c:CY,bg:'rgba(40,30,0,.92)'});
      else srcLine('예시 계산 (python3): 2,520 − (2,100 − 431.4) = 851.4만 · 1,020 − 851.4 = 168.6만 (옆 칸 월세·전기)');
    }
  }},
  /* ── 되돌릴 수 있는 늘리기 ── */
  shift:{draw(){
    text('굽는 시간을 늘리면 (예시 · 오븐은 그대로)',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const q2=K('h2',0),q3=K('h3',0),q4=K('h4',0),q5=K('h5',0);
    if(L('h3')<0){
      oven36(520,470,.9,{});
      [['오전 굽기','600개',CY,CT('h1')+.4],['오후 한 번 더','+300개',CGRN,KT('h1',0)]].forEach(([l,v,col,t0],i)=>{if(T<t0)return;group(1250,330+i*170,1,0,P(T,t0,.3),()=>{panel(-380,-65,760,130,{bg:'rgba(6,13,32,1)',bd:col});text(l,-340,4,{a:'left',f:'D',s:40});text(v,340,4,{a:'right',f:'D',s:48,c:col});});});
      if(L('h2')>=0)group(1250,700,1,0,P(L('h2'),0,.3),()=>{panel(-380,-75,760,150,{bg:'rgba(6,13,32,1)',bd:CRED});text('직원 1명 216만 + 전기·가스 34만',0,-28,{f:'D',s:32,c:C.dim,max:720});text(q2>=0?'매달 +250만 원':'?',0,34,{f:'D',s:46,c:q2>=0?CRED:C.gold});});
      srcLine('예시 가정 · 직원 1 × 209시간 × 10,320원 = 215만 6,880원 · 전기·가스 34만 3,120원 · 합계 250만 · 하루 900개 (python3)');
    }else{
      const X0=640,MX=5460,peak=L('h4')<0;
      text(peak?'줄이 있는 동안 · 한 달 남는 돈':'줄이 사라진 뒤 · 하루 400개',960,250,{f:'D',s:40,c:'#fff'});
      const rows=peak?[['안 늘림 (600개)',2280,'2,280만',CREST,CT('h3')+.2],['시간 늘림 (900개)',3920,q3>=0?'3,920만':'?',CGRN,q3>=0?KT('h3',0):1e9],['옆 칸 넓힘 (1,200개)',5460,'5,460만',CY,FR('h3',.6)]]
        :[['안 늘림',1020,'1,020만',CREST,CT('h4')],['시간 늘림 → 오후 굽기 멈춤',1020,q4>=0?'1,020만':'?',CGRN,q4>=0?KT('h4',0):1e9],['옆 칸 넓힘',420,'420만',CRED,CT('h4')]];
      rows.forEach(([l,v,lb,col,t0],i)=>{const y=360+i*120;text(l,X0-24,y,{a:'right',f:'D',s:34,max:560});if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,980,80,v*(peak?E.out(P(T,t0,.5)):1),MX,col,lb,{s:40,lc:col===CREST?'#c9ced9':col,k:.9});});
      if(L('h5')>=0&&q5<0)text('옆 칸이 더 버는 1,540만으로 공사비 1억 2,000만을 채우려면?',960,740,{f:'D',s:36,c:'#fff',max:1700});
      if(q5>=0&&KE('h6',.4)<0)stampBox('줄이 여덟 달 가까이 가야 (7.8달)',960,750,q5,{s:48,c:CY,bg:'rgba(40,30,0,.92)'});
      if(KE('h6',.4)>=0)stampBox('더 버느냐보다 되돌릴 수 있느냐',960,750,KE('h6',.4),{s:50,c:CGRN,bg:'rgba(0,40,20,.92)'});
      srcLine('예시 계산 (python3): 900 × 2,100 × 30 − 1,750만 = 3,920만 · 5,460 − 3,920 = 1,540 · 12,000 나누기 1,540 = 7.8 · 근무 시간 조정은 근로계약에 따라야 함');
    }
  }},
  /* ── 체크 ── */
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('늘리기 전에 확인할 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','한 개의 몫','값 − 재료·포장','오늘: 3,000 − 900 = 2,100원'],['q3','하루 한도','오븐·손이 만드는 개수 = 매출의 천장','오늘: 하루 600개'],['q4','늘어나는 고정비','직원·월세·할부 · 줄이 사라져도 남는다','오늘: 옆 칸 +600만 · 시간 +250만'],
      ['q5','새 본전 개수','고정비 나누기 (몫 × 영업일)','오늘: 239 → 334개'],['q6','돌아오는 달 수','공사비 나누기 늘어난 몫','오늘: 1억 2,000만 → 3.8달']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:34,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('한 개 4,000원 · 재료와 포장 1,500원',0,-250,{f:'D',s:40,max:1540});text('늘리면 하루 +500개 · 고정비 한 달 +750만 · 공사비 9,000만 (30일)',0,-185,{f:'D',s:36,max:1540,c:'#ffd0a3'});text('줄이 몇 달 가야 할까?',0,-115,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q7b');
      if(b>=0)text('500 × 2,500 × 30 = 3,750만 − 750만 = 3,000만',0,-10,{f:'D',s:42,alpha:P(b,0,.3),max:1540});
      const k=KE('q7b',.7);if(k>=0)text('석 달',0,150,{f:'D',s:140,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(k,0,.3)});else text('?',0,150,{f:'D',s:120,c:C.gold});
      if(k>=0&&T>FR('q7b',.6))text('9,000만 나누기 3,000만 = 3달 · 새 본전 +100개',0,265,{f:'D',s:34,c:'#fff',max:1540});});}
  }},
  /* ── 마무리 ── */
  outro:{draw(){
    const a=L('z1'),c=K('z3',0);
    if(c<0){
      text('오픈런 도넛 가게 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop36(330,520,.7,{alpha:P(a,0,.3)});
      const b=L('z2'),b2=L('z2b');
      const rows=[['도넛 한 개 3,000원 중 몫','2,100원',CGRN,b,.2],['오븐 하루 600개 · 줄 200명이든 400명이든','하루 180만',CY,b,4],['줄에 맞춰 늘리면 (줄 있는 동안)','5,460만',CGRN,b2,.2],['줄이 사라지면 · 하루 400개','1,020 → 420만',CRED,b2,4],['굽는 시간만 늘렸다면','다시 1,020만',CGRN,L('z2c'),.2]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,270+i*122,1180,l,v,col,{alpha:kk,ls:30});});
    }else{
      shop36(560,450,.8,{});drawMascot(1450,450,.6,'happy');
      stampBox('긴 줄 = 늘어날 매출이 아니라 오븐이 못 구운 도넛',960,780,c,{s:40,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('z4')>=0&&L('z4b')<0)pill('늘리기 전에 줄이 사라진 날의 장부부터',1250,180,{s:32,alpha:P(L('z4'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('z4b');if(e>=0&&L('z5')<0)pill('매장 수·매출은 보도 · 가게는 예시 · 창업 권유 아님 · 📌 출처는 설명란',1100,180,{s:28,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z5');if(f>=0&&L('z6')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 줄 서던 때, 무엇을 늘리셨나요?',0,4,{s:40,w:900,c:C.ink,max:1020});});
      const g=L('z6');if(g>=0){ctx.fillStyle=`rgba(6,13,32,${P(g,0,.3)})`;ctx.fillRect(0,0,W,H);calcLogo(960,420,1.3*E.back(P(g,.1,.4))+.001);text('비밀의 계산기',960,640,{f:'D',s:110,c:C.gold,alpha:P(g,.3,.3)});}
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
