/* ════════════════════════════════════════════════════════════════════
   장면 (LF.39 문 닫기를 미루는 값 계산서 — 폐업 지연 · 닫는 값 vs 버티는 한 달
   원문: 중소기업중앙회 '2026 폐업 소상공인 경영실태조사'(2026.11.17) — 전자신문 · 데일리안 · 시대일보 · 연합뉴스(koreancenter 게재본)
         희망리턴패키지 철거비: KB Think 2026.6.24 (LF.32 에서 확인)
   예시: 돈가스집 20평 · 잘될 때 1,200 × 60% − 470 = 250 · 지금 650 × 60% − 470 = −80 · 닫는 값 1,386 ÷ 80 = 17.3개월
   중심 그림: 셔터 반쯤 내린 돈가스집 · 닫는 값 네 칸 막대 · 달력 칸(한 칸 = 적자 80만) · 누적 적자 vs 1,386 선 · 3×3 기한 표.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','3','8','6','0','0','0','0','÷','8','0','0','0','0','0','='];   // 13,860,000 ÷ 800,000 = 17.325 (0 세기: 13860000 = 0 네 개 · 800000 = 0 다섯 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
function KE1(id,j,f=.75){return T-Math.min(KT(id,j),FR(id,f));}
function fmtExpr(s){return s.replace(/\d+(\.\d+)?/g,m=>m.includes('.')?m:Number(m).toLocaleString('ko-KR'));}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d';
/* 예시 매출 월 −2% 일 때 달마다 적자(만) · 누적 — python3 와 같은 식 */
const LOSS39=[];{let cum=0;for(let m=0;m<20;m++){const s=650*Math.pow(.98,m),l=470-s*.6;cum+=l;LOSS39.push([l,cum]);}}
/* 돈가스집 앞모습 (상표 없음) · shut 0..1 셔터 · rent 임대 종이 */
function shop39(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{const w=560,L0=-280;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,232,w*.58,14,0,0,7);ctx.fill();
  ctx.fillStyle='#e9e2d6';rr(L0,-200,w,430,10);ctx.fill();
  for(let i=0;i<Math.ceil(w/56);i++){ctx.fillStyle=i%2?'#fff':'#d9622b';ctx.beginPath();const x0=L0+i*56;ctx.moveTo(x0,-150);ctx.lineTo(Math.min(L0+w,x0+56),-150);ctx.lineTo(Math.min(L0+w,x0+56),-110);ctx.quadraticCurveTo(x0+28,-80,x0,-110);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#2a1f1a';rr(L0+20,-196,w-40,48,8);ctx.fill();text('돈가스',0,-171,{f:'D',s:38,c:'#FFC531'});
  ctx.fillStyle=o.dark?'#2a2f3a':'#fff3d6';rr(L0+25,-60,320,220,6);ctx.fill();ctx.strokeStyle='#4a3a2a';ctx.lineWidth=8;rr(L0+25,-60,320,220,6);ctx.stroke();
  if(!o.dark){ctx.fillStyle='#c9833a';for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(L0+95+i*90,60,36,22,-.3,0,7);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(L0+40,-40,120,10);}
  ctx.fillStyle='#4a3a2a';rr(L0+370,-60,160,288,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(L0+505,90,9,0,7);ctx.fill();
  const sh=o.shut||0;if(sh>0){const hh=380*sh;ctx.fillStyle='#8a909c';ctx.fillRect(L0+10,-100,w-20,hh);ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=3;for(let yy=-100+16;yy<-100+hh;yy+=22)line(L0+10,yy,L0+w-10,yy);}
  if(o.rent){group(-90,o.rentY??20,1,-.06,1,()=>{ctx.fillStyle='#fff';rr(-110,-70,220,140,6);ctx.fill();text('임대',0,-18,{f:'D',s:56,c:'#c0392b'});text('문의',0,40,{f:'D',s:34,c:'#2b2f3a'});});}
});}
/* 사장님 (앞치마) */
function boss39(x,y,s,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(x,y-62*s,26*s,0,7);ctx.fill();
  ctx.fillStyle='#2b2f3a';ctx.beginPath();ctx.arc(x,y-70*s,26*s,Math.PI,0);ctx.fill();
  ctx.fillStyle='#2b2f3a';ctx.fillRect(x-14*s,y-66*s,8*s,4*s);ctx.fillRect(x+6*s,y-66*s,8*s,4*s);
  ctx.fillStyle=o.col||'#d9622b';rr(x-32*s,y-32*s,64*s,88*s,20*s);ctx.fill();ctx.fillStyle='rgba(255,255,255,.85)';rr(x-20*s,y-14*s,40*s,62*s,8*s);ctx.fill();
  if(o.label)text(o.label,x,y+90*s,{f:'D',s:30*s,c:o.lc||'#fff'});ctx.restore();}
/* 사람 하나 (조사 응답자) */
function man39(x,y,s,col,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y-62*s,24*s,0,7);ctx.fill();rr(x-30*s,y-32*s,60*s,84*s,20*s);ctx.fill();ctx.restore();}
/* 종이 (장부) */
function doc39(x,y,s,title,lines,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||620,lh=o.lh||64,h=o.h||(130+lines.length*lh);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,10);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,10);ctx.fill();
  ctx.fillStyle=o.head||'#2f3a52';rr(-w/2,-h/2,w,80,10);ctx.fill();ctx.fillRect(-w/2,-h/2+56,w,24);text(title,0,-h/2+42,{f:'D',s:o.ts||38,c:'#fff',max:w-40});
  lines.forEach(([l,r,col,t0,hl],i)=>{if(t0!==undefined&&T<t0)return;const yy=-h/2+120+i*lh,k=t0!==undefined?P(T,t0,.3):1;ctx.save();ctx.globalAlpha*=k;
    if(hl){ctx.fillStyle=hl;rr(-w/2+14,yy-lh/2+6,w-28,lh-12,8);ctx.fill();}
    text(l,-w/2+30,yy,{a:'left',f:'D',s:o.ls||30,c:'#2b2f3a',max:w*.56});if(r)text(r,w/2-30,yy,{a:'right',f:'D',s:o.rs||34,c:col||'#2b2f3a',max:w*.42});
    ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;line(-w/2+26,yy+lh/2,w/2-26,yy+lh/2);ctx.restore();});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
/* 달력 칸: n 칸 중 on 칸이 빨강 (한 칸 = 한 달) */
function months39(x,y,n,on,cols,cw,chh,o={}){for(let i=0;i<n;i++){const r=Math.floor(i/cols),c2=i%cols,xx=x+c2*cw,yy=y+r*chh,k=Math.max(0,Math.min(1,on-i));
  ctx.fillStyle='rgba(255,255,255,.08)';rr(xx,yy,cw-10,chh-10,8);ctx.fill();
  if(k>0){ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=o.col||CRED;rr(xx,yy,cw-10,chh-10,8);ctx.fill();ctx.restore();}
  text((i+1)+'',xx+(cw-10)/2,yy+(chh-10)/2-(o.sub?12:0),{f:'D',s:o.fs||28,c:k>.5?'#1a0606':C.dim});
  if(o.sub&&k>.5)text(o.sub,xx+(cw-10)/2,yy+(chh-10)/2+20,{s:18,w:900,c:'#1a0606'});}}
/* 닫는 값 네 칸 막대 */
const COST39=[['퇴직금',446,CRED],['철거비',382,CORG],['원상복구',333,CY],['그 밖',225,CREST]];

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3b')){
      const a=L('o1'),q0=K('o1',0),b=L('o3'),q1=K('o3',0);
      shop39(480,420,.82,{shut:q0>=0?.55*E.out(P(q0,0,1)):0,rent:q0>=0&&P(q0,.8,.3)>0});
      group(480,750,1,0,P(a,.2,.3),()=>{text('문 닫는 값 · 평균',0,-50,{f:'D',s:38,c:'#fff'});text(q0>=0?'1,386만 원':'?',0,20,{f:'D',s:72,c:q0>=0?CY:C.gold});});
      if(L('o2')>=0)group(1380,300,1,0,P(L('o2'),0,.3),()=>{ctx.fillStyle='#fff';rr(-420,-80,840,160,40);ctx.fill();ctx.beginPath();ctx.moveTo(-260,80);ctx.lineTo(-320,140);ctx.lineTo(-180,80);ctx.fill();text('"조금만 더 버텨 보자"',0,4,{f:'D',s:52,c:C.ink,max:780});});
      if(b>=0)group(1380,600,1,0,P(b,0,.3),()=>{panel(-420,-170,840,340,{bg:'rgba(6,13,32,1)',bd:CRED});text('폐업이 늦어진 사장님들',0,-100,{f:'D',s:40,c:'#fff'});text('추가 비용 · 손실 평균',0,-35,{f:'D',s:34,c:C.dim});
        text(q1>=0?'+1,524만 원':'?',0,70,{f:'D',s:q1>=0?92:110,c:q1>=0?CRED:C.gold});});
      srcLine('중소기업중앙회 「2026 폐업 소상공인 경영실태조사」(2026.11.17) · 노란우산 폐업공제금 수령 1,749명 · 1,524만 = 구간 응답 환산 추정 · 전자신문 · 데일리안 2026.11.17');
    }else if(T<CT('o3c')){
      const c3=L('o3b'),q=K('o3b',0);
      text('결심한 날 → 사업자등록을 지운 날',960,190,{f:'D',s:54,c:C.gold,max:1800,alpha:P(c3,0,.3)});
      const on=q>=0?16.7*E.out(P(q,0,1.6)):Math.min(16.7,P(c3,.2,3)*12);
      months39(330,300,18,on,9,140,120,{});
      text(q>=0?'평균 16.7개월':'?',960,640,{f:'D',s:110,c:q>=0?CRED:C.gold});
      if(q>=0)text('1년 반 가까이 · 중위값 12개월',960,760,{f:'D',s:40,c:'#fff',alpha:P(q,.8,.3)});
      srcLine('전자신문 2026.11.17 — 폐업 결심 → 사업자등록 말소 평균 16.7개월 · 중위값 12개월 (중소기업중앙회 조사)');
    }else{
      const k0=L('o3c'),k9=L('o4'),k10=L('o5');
      if(k9<0){shop39(560,450,.85,{alpha:P(k0,0,.3),shut:.35});boss39(940,700,1.2,{alpha:P(k0,.2,.3)});drawMascot(1450,470,.8,'think',{alpha:P(k0,.3,.3)});text('문 닫기를 미루는 한 달, 얼마일까?',960,830,{f:'D',s:48,c:C.gold,alpha:P(k0,.5,.3)});}
      else{
        text('폐업을 고민할 때 먼저 적어 볼 숫자',960,230,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
        for(let i=0;i<5;i++){const k=E.back(P(k9,.3+i*.15,.35));if(k<=0)continue;group(320+i*320,470,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
        if(k10>=0)['조사 · 중기중앙회 발표','보도 · 6곳','가게 숫자 · 예시 가정'].forEach((s,i)=>{const k=P(k10,.4+i*.9,.3);if(k>0)pill(s,360+i*600,750,{s:30,alpha:k,bg:'rgba(255,255,255,.9)'});});}
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('문 닫기를 미루는 값 계산서',960,200,{f:'D',s:96,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('닫는 값 1,386만 원 · 버티는 한 달 · 인수자를 기다리는 기한',960,325,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    shop39(700,640,.62,{alpha:P(a,.2,.3),shut:.5,rent:true});drawMascot(1450,640,.7,'worry',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 돈가스집 ── */
  setup:{draw(){
    text('예시 가게 · 스무 평 동네 돈가스집',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const q1=K('s1',0),q3=K('s3',0),q4=K('s4',0),q5=K('s5',0),q6=K('s6',0),now=q4>=0;
    shop39(390,450,.72,{shut:now?.25*E.out(P(q4,0,.8)):0});boss39(390,790,1,{});
    const sales=now?'650만':(q1>=0?'1,200만':'?'),varC=now?'−260만':'−480만';
    doc39(1270,470,.95,now?'한 달 장부 · 지금 (예시)':'한 달 장부 · 잘될 때 (예시)',[
      ['매출',sales,now?'#c0392b':(q1>=0?'#1f6fb0':'#c08a00'),CT('s1')+.6,now?'rgba(255,77,77,.15)':null],
      ['재료비 · 카드 수수료 (40%)',varC,'#c0392b',CT('s2')+.2],
      ['월세','−200만','#c0392b',FR('s2',.3)],['알바 한 명','−130만','#c0392b',FR('s2',.5)],['관리비 · 공과금','−100만','#c0392b',FR('s2',.7)],['대출 이자','−40만','#c0392b',FR('s2',.85)],
      ['남는 돈',now?(q5>=0?'−80만':'?'):(q3>=0?'250만':'?'),now?(q5>=0?'#c0392b':'#c08a00'):(q3>=0?'#1f7a3a':'#c08a00'),CT('s3'),now?(q5>=0?'rgba(255,77,77,.22)':null):(q3>=0?'rgba(53,224,138,.18)':null)]],{w:900,lh:64,ls:30,rs:34,head:now?'#7a2f2a':'#2f3a52'});
    if(q6>=0)group(1270,835,1,0,P(q6,0,.3),()=>{panel(-560,-45,1120,90,{bg:'rgba(6,13,32,1)',bd:CY});text('조사: 결심할 때 매출 40~60% 감소 = 36.8% (가장 많음)',0,3,{f:'D',s:32,c:CY,max:1080});});
    else if(L('s6')>=0)group(1270,835,1,0,P(L('s6'),0,.3),()=>pill('사장님 몫 0원 · 통장에서 매달 −80만',0,0,{s:32,bg:'rgba(255,197,49,.95)'}));
    else srcLine(now?'예시 계산 (python3): 650 × 60% = 390 − 고정 470 = −80만':'예시 가정 · 1,200 × 60% = 720 − 고정 470 (월세 200 + 알바 130 + 관리·공과금 100 + 이자 40) = 250만');
  }},
  /* ── 문 닫는 값 ── */
  cost:{draw(){
    const a=L('d1');
    text(L('d2')>=0?'폐업 비용 평균 1,386만 원 (조사)':'지금 닫으면, 얼마?',960,165,{f:'D',s:56,c:C.gold,max:1800,alpha:P(a,0,.3)});
    if(L('d2')<0){shop39(960,520,.95,{shut:E.out(P(a,.3,1.2))*.9,rent:P(a,1.2,.3)>0});srcLine('예시 가게 · 스무 평 돈가스집');return;}
    const X0=210,WW=1500,SC=WW/1386,Y=380;
    const t0s=[KT('d2',0),KT('d3',0),KT('d3',1),KT('d4',0)];
    ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,Y-70,WW,140,16);ctx.fill();
    let x=X0;COST39.forEach(([l,v,col],i)=>{const t0=t0s[i];const w=v*SC;if(T>=t0){const k=E.out(P(T,t0,.5));ctx.fillStyle=col;rr(x+3,Y-70,(w-6)*k,140,12);ctx.fill();
        if(k>.6){text(v+'만',x+w/2,Y,{f:'D',s:48,c:'#1a0a00'});text(l,x+w/2,Y+120,{f:'D',s:38,c:col});}}
      else text('?',x+w/2,Y,{f:'D',s:50,c:C.gold});
      x+=w;});
    if(L('d4')>=0){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=3;const xe=X0+1161*SC;line(X0,Y+180,xe,Y+180);line(X0,Y+165,X0,Y+195);line(xe,Y+165,xe,Y+195);text('세 가지 = 1,161만',X0+1161*SC/2,Y+220,{f:'D',s:34,c:'#fff',alpha:P(L('d4'),0,.3)});}
    if(L('d5')>=0&&L('d6')<0)group(960,720,1,0,P(L('d5'),0,.3),()=>{panel(-800,-80,1600,160,{bg:'rgba(6,13,32,1)',bd:CBL});text('퇴직금 = 고용 여부를 가리지 않고 응답자가 적은 금액의 평균',0,-25,{f:'D',s:34,max:1540});text('우리 예시 가게는 평균 그대로 씁니다',0,40,{f:'D',s:32,c:CY,max:1540});});
    const q6=K('d6',0);
    if(q6>=0){stampBox('지금 닫으면 −1,386만',600,740,q6,{s:52,c:CRED,bg:'rgba(40,10,10,.95)'});
      if(T>FR('d6',.5))group(1380,740,1,0,P(T,FR('d6',.5),.3),()=>{ctx.fillStyle='#fff';rr(-380,-70,760,140,36);ctx.fill();text('버티면 아낄 수 있을까?',0,4,{f:'D',s:44,c:C.ink,max:720});});}
    srcLine('데일리안 2026.11.17 — 폐업 비용 평균 1,386만 · 종업원 퇴직금 446 · 철거비 382 · 원상복구비 333 · 그 밖 225 = 1,386 − 1,161 (python3) · 퇴직금 집계 방식: 시대일보 2026.11.17');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='13,860,000 ÷ 800,000 =';bigS='17.325';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fmtExpr(parts[parts.length-1]||'0');if(parts.length>1)small=fmtExpr(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:72,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('닫는 값 1,386만 나누기 한 달 적자 80만',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1000});
    const q2=K('c2',0),q3=K('c3',0),q4a=K('c4',0),q4b=K('c4',1);
    if(L('c5')<0){
      if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
      if(L('c2')>=0){
        const on=q2>=0?17.3*E.out(P(q2,0,2)):0;
        months39(900,250,18,on,6,140,110,{sub:'−80만'});
        text(q2>=0?'17.3개월':'?',1320,620,{f:'D',s:90,c:q2>=0?CRED:C.gold});
        if(q3>=0&&q4a<0)stampBox('폐업 비용을 적자로 한 번 더',1320,760,q3,{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});
        if(q4a>=0)group(1320,760,1,0,P(q4a,0,.3),()=>{panel(-470,-60,940,120,{bg:'rgba(6,13,32,1)',bd:CY});text(q4b>=0?'평균 16.7개월 × 80만 = 1,336만':'조사 평균 16.7개월 × 80만 = ?',0,4,{f:'D',s:40,c:q4b>=0?CY:'#fff',max:900});});
      }
    }else{
      text('결심 → 폐업까지 걸린 기간 (조사)',1320,290,{f:'D',s:42,c:'#fff',max:1000});
      [['중위값',12,'12개월',CBL,CT('c5')+.2],['평균',16.7,'16.7개월',CRED,CT('c5')+.2]].forEach(([l,v,lb,col,t0],i)=>{const y=420+i*150;text(l,900,y,{a:'left',f:'D',s:36,c:'#c9ced9'});hbar(1060,y,600,90,v*E.out(P(T,t0,.5)),20,col,lb,{s:42,lc:col});});
      if(T>FR('c5',.55))pill('오래 끈 사람들이 평균을 끌어올린다',1320,720,{s:34,bg:'rgba(255,197,49,.95)'});
    }
    if(L('c2')>=0)text('예시 계산 (python3): 1,386 ÷ 80 = 17.3 · 16.7 × 80 = 1,336 · 기간: 전자신문 2026.11.17',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 버틴 사장님들의 숫자 ── */
  real:{draw(){
    const a=L('r1');
    if(L('r3')<0){
      text('폐업 소상공인 10명 중 (조사)',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
      const q=K('r2',0);
      for(let i=0;i<10;i++){const red=i<3&&q>=0;man39(330+i*140,560,1.7,red?CRED:'#8c93a3',{alpha:P(a,.2+i*.06,.3)});}
      if(q>=0){text('28.5% · 계획보다 폐업이 늦어졌다',960,720,{f:'D',s:50,c:CRED,alpha:P(q,0,.3)});}
      srcLine('전자신문 2026.11.17 — 일반 폐업자 1,116명 중 28.5% 지연 (지연 경험 318명: 시대일보 2026.11.17)');return;}
    if(L('r4')<0){
      text('늦어진 이유 (지연 경험자)',960,170,{f:'D',s:54,c:C.gold});
      const q=K('r3',0);
      [['새 인수자 탐색',34.9,CRED,q>=0?KT('r3',0):1e9],['대출금 상환 부담',21.7,CORG,FR('r3',.55)],['폐업 이후 대안 부재',20.8,CY,FR('r3',.8)]].forEach(([l,v,col,t0],i)=>{const y=330+i*150;text(l,640,y,{a:'right',f:'D',s:40});if(T<t0){text('?',700,y,{f:'D',s:50,c:C.gold});return;}hbar(680,y,1000,90,v*E.out(P(T,t0,.5)),40,col,v+'%',{s:46,lc:col});});
      srcLine('전자신문 · 데일리안 2026.11.17 — 지연 이유 인수자 탐색 34.9% · 대출금 상환 21.7% · 대안 부재 20.8%');return;}
    if(L('r6')<0){
      text('늦어진 동안 생긴 추가 비용 · 손실',960,170,{f:'D',s:54,c:C.gold});
      const q4=K('r4',0),q5=K('r5',0);
      if(L('r5')<0){
        [['1,000만 ~ 3,000만 원',28.9,CORG,CT('r4')+1.5],['3,000만 원 이상',24.8,CRED,q4>=0?KT('r4',0):1e9]].forEach(([l,v,col,t0],i)=>{const y=380+i*170;text(l,700,y,{a:'right',f:'D',s:42});if(T<t0){text('?',760,y,{f:'D',s:50,c:C.gold});return;}hbar(740,y,900,100,v*E.out(P(T,t0,.5)),40,col,v+'%',{s:50,lc:col});});
        pill('응답 비율 · 지연 경험자',960,740,{s:32,bg:'rgba(255,255,255,.92)'});
      }else{
        rowBox(960,360,1300,'추가 비용 · 손실 (구간 환산 평균)','1,524만 원',CRED,{alpha:P(L('r5'),0,.3),vs:52});
        rowBox(960,520,1300,'다른 일을 못 한 기회비용 (따로)',q5>=0?'905만 원':'?',q5>=0?CORG:C.gold,{alpha:P(L('r5'),.6,.3),vs:52});
        if(q5>=0)text('두 숫자는 같은 방식으로 따로 추정한 평균',960,680,{f:'D',s:36,c:C.dim,alpha:P(q5,.6,.3)});
      }
      srcLine('연합뉴스 2026.11.17 (koreancenter 게재본) — 금액 구간별 대푯값을 적용한 평균 추정 1,524만 · 기회비용 905만 · 1,000~3,000만 28.9% · 3,000만 이상 24.8% (데일리안)');return;}
    const q6=K('r6',0);
    group(960,430,1,0,P(L('r6'),0,.3),()=>{panel(-760,-190,1520,380,{bg:'rgba(6,13,32,1)',bd:CY});text('“',-680,-110,{f:'D',s:120,c:CY});
      text('폐업을 미루는 동안에도',0,-60,{f:'D',s:56,max:1400});text(q6>=0?'임대료와 이자는 계속 쌓인다':'? 는 계속 쌓인다',0,40,{f:'D',s:60,c:q6>=0?CRED:C.gold,max:1400});text('김희중 중기중앙회 경제정책본부장 (보도)',0,130,{f:'D',s:30,c:C.dim});});
    if(L('r7')>=0)pill('조사 대상: 노란우산 폐업공제금 받은 1,749명 · 모든 자영업자 대표 아님',960,760,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(L('r7'),0,.3)});
    srcLine('전자신문 · 데일리안 2026.11.17 · 조사 기간 6.4~8.12 · 일반폐업 1,116 + 재창업 633 = 1,749명');
  }},
  /* ── 인수자를 기다리는 값 ── */
  wait:{draw(){
    const a=L('w1'),q2=K('w2',0),q3=K('w3',0);
    if(L('w4')<0){
      text('음식점 · 인수자를 기다린다',960,165,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
      shop39(470,500,.85,{shut:.35,rent:true,rentY:-20});
      if(L('w2')>=0&&L('w3')<0)group(1320,460,1,0,P(L('w2'),0,.3),()=>{panel(-460,-210,920,420,{bg:'rgba(6,13,32,1)',bd:CRED});text('음식점업 지연 경험률',0,-140,{f:'D',s:40,c:'#fff'});
        text(q2>=0?'39.9%':'?',0,-20,{f:'D',s:110,c:q2>=0?CRED:C.gold});text('전체 28.5%보다 높다',0,85,{f:'D',s:34,c:C.dim});text('그중 50.0%가 인수자 문제',0,150,{f:'D',s:38,c:CY,alpha:P(T,FR('w2',.7),.3)});});
      if(L('w3')>=0)group(1320,460,1,0,P(L('w3'),0,.3),()=>{panel(-460,-210,920,420,{bg:'rgba(6,13,32,1)',bd:CGRN});text('인수자가 오면 (예시)',0,-140,{f:'D',s:40});
        text('철거 382 + 원상복구 333',0,-50,{f:'D',s:44,c:'#fff',max:860});text(q3>=0?'715만 원 안 든다':'?',0,60,{f:'D',s:72,c:q3>=0?CGRN:C.gold});text('주방·인테리어를 그대로 넘긴다면',0,150,{f:'D',s:32,c:C.dim});});
      srcLine(L('w3')>=0?'예시 가정: 인수자가 시설을 그대로 쓰면 철거·원상복구 0원 (퇴직금 446만은 그대로)':'연합뉴스 2026.11.17 (koreancenter 게재본) — 음식점업 지연 경험률 39.9% · 그중 50.0% 새 인수자 문제');return;}
    if(L('w7')<0){
      text('기다려도 되는 기한 = 아끼는 돈 나누기 적자 80만',960,165,{f:'D',s:46,c:C.gold,max:1800});
      const X0=520,MW=1240,MAXM=24,q5a=K('w5',0),q5b=K('w5',1),q6=K('w6',0);
      // 눈금
      for(let m=0;m<=MAXM;m+=6){const xx=X0+MW*m/MAXM;ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=2;line(xx,250,xx,690);text(m+'개월',xx,720,{s:24,w:800,c:C.dim});}
      [['권리금 0원',715,8.9,'9개월',q5a>=0?KT('w5',0):1e9],['권리금 500만',1215,15.2,'15개월',FR('w5',.72)],['권리금 1,000만',1715,21.4,'21개월',q5b>=0?KT('w5',1):1e9]].forEach(([l,v,mo,lb,t0],i)=>{const y=320+i*140;
        text(l,X0-30,y-18,{a:'right',f:'D',s:36});text((v).toLocaleString('ko-KR')+'만',X0-30,y+26,{a:'right',f:'D',s:28,c:CGRN});
        ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,y-40,MW,80,14);ctx.fill();
        if(L('w5')<0||T<t0){text('?',X0+40,y,{f:'D',s:46,c:C.gold});return;}
        const k=E.out(P(T,t0,.6)),gw=MW*mo/MAXM*k;ctx.fillStyle=CGRN;rr(X0,y-40,gw,80,14);ctx.fill();text(lb,X0+gw-14,y+2,{a:'right',f:'D',s:38,c:'#06210f'});
        if(q6>=0){const rk=E.out(P(q6,0,.7));ctx.fillStyle=CRED;rr(X0+gw,y-40,(MW-gw)*rk,80,14);ctx.fill();}});
      if(q6>=0)text('기한을 넘기면 인수자가 와도 손해',960,790,{f:'D',s:42,c:CRED,alpha:P(q6,.3,.3)});
      else if(L('w4')>=0&&L('w5')<0)text('아끼는 돈 = 철거·원상복구 715만 + 권리금 (예시 세 가지)',960,790,{f:'D',s:36,c:'#fff',max:1700});
      srcLine('예시 계산 (python3): (715 + 0 / 500 / 1,000) ÷ 80 = 8.9 / 15.2 / 21.4개월 · 권리금은 예시 가정');return;}
    const q7=K('w7',0);
    text('끝내 아무도 오지 않으면',960,165,{f:'D',s:56,c:C.gold});
    group(960,450,1,0,P(L('w7'),0,.3),()=>{panel(-760,-200,1520,400,{bg:'rgba(40,10,10,1)',bd:CRED});
      text('버틴 달 × 적자 80만',-380,-80,{f:'D',s:44});text('+',0,-80,{f:'D',s:60,c:CY});text('폐업 비용 1,386만',380,-80,{f:'D',s:44});
      text('예: 17개월 → 1,386만 + 1,386만',0,30,{f:'D',s:46,c:'#fff',max:1400});
      if(q7>=0)text('= 2,772만 원',0,130,{f:'D',s:70,c:CRED,alpha:P(q7,0,.3)});});
    if(q7>=0)stampBox('폐업 비용을 두 번',960,770,q7,{s:56,c:CRED,bg:'rgba(40,10,10,.95)'});
    srcLine('예시 계산 (python3): 17.3개월 × 80만 = 1,386만 · + 1,386만 = 2,772만');
  }},
  /* ── 비싸지는 한 달 (어두운 장) ── */
  slide:{draw(){
    const a=L('v1'),q2=K('v2',0),q3a=K('v3',0),q3b=K('v3',1),q4=K('v4',0);
    text(q2>=0?'매출이 한 달 2%씩 더 줄면 (예시)':'적자 80만 원, 매달 그대로일까?',960,160,{f:'D',s:52,c:C.gold,max:1800,alpha:P(a,0,.3)});
    const X0=200,Y0=730,BW=80,GAP=10,SC=330/1600;
    // 1,386 선
    const yl=Y0-1386*SC;ctx.save();ctx.setLineDash([16,10]);ctx.strokeStyle=CY;ctx.lineWidth=4;line(X0-20,yl,X0+18*(BW+GAP),yl);ctx.restore();text('폐업 비용 1,386만',X0,yl-28,{a:'left',f:'D',s:30,c:CY});
    const grow=L('v1')>=0?P(a,.3,2.5):0;
    for(let m=0;m<18;m++){const x=X0+m*(BW+GAP);const flat=80*(m+1),dec=LOSS39[m][1];
      const kf=Math.max(0,Math.min(1,grow*18-m));
      if(kf>0){ctx.fillStyle='rgba(140,147,163,.55)';const h=Math.min(flat,1600)*SC*kf;rr(x,Y0-h,BW*.45,h,6);ctx.fill();}
      const kd=q2>=0?Math.max(0,Math.min(1,P(q2,.5,3)*18-m)):0;
      if(kd>0){const h=Math.min(dec,1600)*SC*kd;ctx.fillStyle=dec>=1386?CRED:CORG;rr(x+BW*.5,Y0-h,BW*.45,h,6);ctx.fill();}
      text((m+1)+'',x+BW/2,Y0+28,{s:22,w:800,c:C.dim});}
    text('개월',X0+18*(BW+GAP)+10,Y0+28,{a:'left',s:22,w:800,c:C.dim});
    // 범례
    ctx.fillStyle='rgba(140,147,163,.8)';rr(300,240,30,30,6);ctx.fill();text('적자 그대로 (80만씩)',345,256,{a:'left',f:'D',s:28,c:'#c9ced9'});
    if(q2>=0){ctx.fillStyle=CORG;rr(760,240,30,30,6);ctx.fill();text('매출 −2%씩 · 쌓인 적자',805,256,{a:'left',f:'D',s:28,c:CORG});}
    if(q3a>=0&&L('v4')<0)group(1460,300,1,0,P(q3a,0,.3),()=>{panel(-300,-70,600,140,{bg:'rgba(6,13,32,1)',bd:CORG});text('한 달 적자',0,-30,{f:'D',s:30,c:C.dim});text(q3b>=0?'6개월째 118만 → 12개월째 158만':'6개월째 118만',0,25,{f:'D',s:q3b>=0?34:42,c:CORG,max:560});});
    if(q4>=0){const x=X0+11*(BW+GAP)+BW*.72;ctx.strokeStyle=CRED;ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,yl,30,0,7);ctx.stroke();stampBox('12개월째에 넘는다',1460,260,q4,{s:48,c:CRED,bg:'rgba(40,10,10,.95)'});}
    if(L('v5')>=0)pill('버틸수록 한 달이 더 비싸진다',960,820,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(L('v5'),0,.3)});
    srcLine('예시 계산 (python3): 매출 650 × 0.98^(달−1) · 적자 = 470 − 매출 × 60% · 6개월째 117.5 · 12개월째 157.7 · 누적 12개월 1,442 (그대로면 17.3개월)',872);
  }},
  /* ── 내 시간의 값 ── */
  time:{draw(){
    const a=L('t1'),q3=K('t3',0),q4a=K('t4',0),q4b=K('t4',1),q5=K('t5',0);
    text('계산표에 없는 줄 · 사장님의 시간',960,165,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    if(L('t4')<0){
      shop39(460,520,.8,{});boss39(460,790,1.1,{});
      if(L('t2')>=0){ctx.save();ctx.globalAlpha*=P(L('t2'),0,.4);emoji('🔒',700,560,110);ctx.restore();}
      if(L('t3')>=0)group(1300,470,1,0,P(L('t3'),0,.3),()=>{panel(-470,-230,940,460,{bg:'rgba(6,13,32,1)',bd:CGRN});text('가게를 닫고 일한다면 (예시)',0,-160,{f:'D',s:40});
        text('최저시급 10,320원 × 4시간 × 22일',0,-70,{f:'D',s:40,c:'#fff',max:880});text(q3>=0?'90만 8,160원':'?',0,50,{f:'D',s:92,c:q3>=0?CGRN:C.gold});text('한 달',0,150,{f:'D',s:34,c:C.dim});});
      srcLine('2026 최저시급 10,320원 · 예시 계산 (python3): 10,320 × 4 × 22 = 908,160원');return;}
    if(L('t5')<0){
      const X0=330,WW=1260,MX=180;
      text('버티는 한 달의 진짜 값',960,280,{f:'D',s:44,c:'#fff'});
      ctx.fillStyle='rgba(255,255,255,.07)';rr(X0,330,WW,110,16);ctx.fill();
      ctx.fillStyle=CRED;rr(X0,330,WW*80/MX,110,16);ctx.fill();text('적자 80만',X0+WW*80/MX/2,388,{f:'D',s:40,c:'#1a0606'});
      if(q4a>=0){const k=E.out(P(q4a,0,.6));ctx.fillStyle=CORG;rr(X0+WW*80/MX,330,WW*90.8/MX*k,110,16);ctx.fill();if(k>.8)text('내 시간 90.8만',X0+WW*(80+45.4)/MX,388,{f:'D',s:40,c:'#1a0a00'});
        text('= 170.8만',X0+WW*170.8/MX+16,388,{a:'left',f:'D',s:40,c:CY,alpha:k});}
      else text('+ ?',X0+WW*80/MX+60,388,{f:'D',s:50,c:C.gold});
      [['적자만',17.3,'17.3개월',CREST,CT('t4')+.5],['적자 + 내 시간',8.1,q4b>=0?'8.1개월':'?',CRED,q4b>=0?KT('t4',1):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=560+i*120;text(l,X0+300,y,{a:'right',f:'D',s:36});if(T<t0){text('?',X0+360,y,{f:'D',s:46,c:C.gold});return;}hbar(X0+330,y,900,80,v*E.out(P(T,t0,.5)),20,col,lb,{s:42,lc:col});});
      text('1,386만 원과 같아지는 달',960,480,{f:'D',s:32,c:C.dim});
      srcLine('예시 계산 (python3): 80 + 90.8 = 170.8만 · 1,386 ÷ 170.8 = 8.1개월 · 1,386 ÷ 80 = 17.3개월');return;}
    group(960,450,1,0,P(L('t5'),0,.3),()=>{panel(-760,-200,1520,400,{bg:'rgba(6,13,32,1)',bd:CBL});text('일하거나 취업을 준비하는 폐업자 중',0,-110,{f:'D',s:40});
      text(q5>=0?'58.4%':'?',0,10,{f:'D',s:110,c:q5>=0?CBL:C.gold});text('"나이 등으로 들어가기 어렵다"',0,120,{f:'D',s:40,c:'#fff'});});
    if(L('t6')>=0)stampBox('그래도 0원은 아니다',960,770,L('t6')-.4,{s:52,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('연합뉴스 2026.11.17 (koreancenter 게재본) — 취업 준비·근로 중 543명 중 58.4% 연령 등 진입 어려움 · 폐업 뒤 근로자 30.8% · 쉬는 중 27.7% (전자신문)');
  }},
  /* ── 손잡이 ── */
  knob:{draw(){
    text('손잡이 · 인수자를 기다려도 되는 기한 (예시)',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const rows=[40,80,120],cols=[0,500,1000],X0=620,Y0=300,CW=380,RH=150;
    cols.forEach((k,j)=>text('권리금 '+(k?k.toLocaleString('ko-KR')+'만':'0원'),X0+j*CW,Y0-60,{f:'D',s:36,c:'#c9ced9'}));
    rows.forEach((d,i)=>{text('적자 '+d+'만',X0-230,Y0+i*RH+20,{a:'right',f:'D',s:40});
      cols.forEach((k,j)=>{const m=(715+k)/d,y=Y0+i*RH;
        const show=(j===1)?(L('k1')>=0?P(L('k1'),2+i*.3,.3):0):(j===0?(L('k2')>=0?P(L('k2'),.8+i*.5,.3):0):(L('k3')>=0?P(L('k3'),.8+i*.5,.3):0));
        const hi=(j===0&&L('k2')>=0&&L('k3')<0)||(j===2&&L('k3')>=0&&L('k4')<0);
        group(X0+j*CW,y+20,1,0,1,()=>{panel(-170,-60,340,120,{bg:hi?'rgba(255,197,49,.14)':'rgba(6,13,32,1)',bd:hi?CY:'rgba(255,255,255,.2)'});
          if(show>0)text(Math.round(m)+'개월',0,4,{f:'D',s:52,c:m<10?CRED:(m<20?CORG:CGRN),alpha:show});else text('?',0,4,{f:'D',s:52,c:C.gold});});});});
    const q4=K('k4',0);if(q4>=0)stampBox('적자 두 배 → 기한은 절반',960,800,q4,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): (철거·원상복구 715만 + 권리금) ÷ 한 달 적자 · 40만: 17.9 / 30.4 / 42.9 · 80만: 8.9 / 15.2 / 21.4 · 120만: 6.0 / 10.1 / 14.3');
  }},
  /* ── 닫는 길에도 돈이 있다 ── */
  help:{draw(){
    const a=L('h1'),q2=K('h2',0);
    text('닫기로 했다면 · 챙길 수 있는 돈',960,165,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    if(L('h4')<0){
      shop39(420,520,.75,{shut:.95});
      if(L('h2')>=0)doc39(1260,470,.95,'폐업 점포 철거비 지원 (올해 6월 안내)',[
        ['한 평 (3.3㎡)','20만 원','#1f7a3a',CT('h2')+.3],['최대',q2>=0?'600만 원':'?',q2>=0?'#1f7a3a':'#c08a00',CT('h2')+.6],
        ['스무 평 가게','400만 원','#1f7a3a',CT('h3')+.2,'rgba(53,224,138,.18)'],['조사 평균 철거비','382만 원','#c0392b',FR('h3',.25)],
        ['철거 전에 신청','필수','#c0392b',FR('h3',.55)],['먼저 혼자 철거하면','제외','#c0392b',FR('h3',.8)]],{w:900,lh:64,ls:30,rs:34,head:'#2f6b3f'});
      if(L('h3b')>=0)pill('사업자등록 업체 철거 · 빌려 쓰던 점포 원칙 · 조건은 신청 전 확인',960,830,{s:28,bg:'rgba(255,255,255,.94)',alpha:P(L('h3b'),0,.3)});
      else srcLine('KB Think 2026.6.24 — 희망리턴패키지 점포 철거비 전용면적 3.3㎡당 20만 원 · 2025.7.11 이후 폐업 최대 600만 원 · 철거 전 신청 · 자력 철거 먼저 하면 제외');return;}
    const q4=K('h4',0),q5=K('h5',0);
    [['정부 폐업 지원을 썼다',26.9,q4>=0?'26.9%':'?',CRED,q4>=0?KT('h4',0):1e9],['안 쓴 이유: 몰라서',53.7,'53.7%',CORG,FR('h4',.75)],['노란우산 공제금이 도움됐다',66.8,q5>=0?'66.8%':'?',CGRN,q5>=0?KT('h5',0):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=330+i*160;
      if(i===2&&L('h5')<0)return;text(l,720,y,{a:'right',f:'D',s:40,max:560});if(T<t0){text('?',780,y,{f:'D',s:50,c:C.gold});return;}hbar(760,y,860,96,v*E.out(P(T,t0,.5)),100,col,lb,{s:46,lc:col});});
    srcLine('전자신문 2026.11.17 — 정부 폐업 지원 이용 26.9% · 미이용 이유 몰라서 53.7% · 노란우산 공제금 도움 66.8% (생계비 57.3% · 대출 상환 20.7% · 폐업 비용 14.5%)');
  }},
  /* ── 체크 ── */
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('폐업을 고민할 때 먼저 적어 볼 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','한 달 적자','몫 0원일 때 통장에서 빠지는 돈','오늘: 80만'],['q3','닫는 값','퇴직금 + 철거 + 원상복구','오늘: 1,386만'],['q4','본전 개월','닫는 값 ÷ 한 달 적자','오늘: 17.3개월'],
      ['q5','인수자 기한','아끼는 돈 ÷ 한 달 적자','오늘: 9 / 15 / 21개월'],['q6','내 시간 값','닫으면 벌 돈을 적자에 더한다','오늘: +90.8만 → 8.1개월']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('한 달 적자 60만 원 · 닫는 값 1,200만 원 (예시)',0,-250,{f:'D',s:44,max:1540});text('몇 달을 버티면 폐업 비용을 한 번 더?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q7b');
      if(b>=0)text('1,200만 나누기 60만',0,-40,{f:'D',s:46,alpha:P(b,0,.3),max:1540});
      const k=KE('q7b',.5);if(k>=0){text('20개월',0,120,{f:'D',s:130,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});text('내 시간 값을 더하면 더 짧아진다',0,240,{f:'D',s:36,c:'#fff',alpha:P(k,.8,.3)});}else text('?',0,120,{f:'D',s:130,c:C.gold});});}
  }},
  /* ── 마무리 ── */
  outro:{draw(){
    const a=L('z1'),c=K('z3',0);
    if(c<0){
      text('문 닫기를 미루는 값 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop39(330,520,.7,{alpha:P(a,0,.3),shut:.5,rent:true});
      const b=L('z2'),b2=L('z2b'),b3=L('z2c');
      const rows=[['닫는 값','1,386만 원',CY,b,.2],['적자 80만으로 같아지는 달','17개월',CRED,b,3.2],['매출이 더 줄면','12개월',CRED,b2,.2],['내 시간 값을 넣으면','8개월',CRED,b2,1.8],['인수자 기한','달력에 먼저',CGRN,b3,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,260+i*120,1180,l,v,col,{alpha:kk,ls:32});});
    }else{
      shop39(560,450,.8,{shut:.5});drawMascot(1450,450,.6,'happy');
      stampBox('버틴 시간 = 한 번 더 낸 폐업 비용',960,780,c,{s:46,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('z4')>=0&&L('z4b')<0)pill('빨리 닫자가 아니라 · 버틸 기한을 숫자로',1250,180,{s:32,alpha:P(L('z4'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('z4b');if(e>=0&&L('z5')<0)pill('조사 = 중기중앙회 발표·보도 · 가게 = 예시 가정 · 📌 출처는 설명란',1060,180,{s:28,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z5');if(f>=0&&L('z6')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 결심부터 닫기까지 몇 달?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
