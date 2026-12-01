/* ════════════════════════════════════════════════════════════════════
   장면 (LF.38 퇴직 후 차린 반찬가게 건강보험료 계산서 — 지역가입자 전환 · 회사가 내 주던 반
   원문: 정책브리핑 2026.9.11(보건복지부) · 데일리안 2025.11.4 · SBS Biz 2026.3.13 · 2025.11.12 · 파이낸셜뉴스 2026.2.21 · KB Think 2026.1.13
   예시: 마지막 월급 500만 · 반찬가게 매출 1,000만 − 450 − 120 − 180 = 몫 250만 · 한 팩 5,000원 · 몫 1,500원
   보험료 = 소득 × 7.19% × 1.1314: 500만 본인 반 20만 3,369 = 250만 지역 20만 3,369 · 150만 12만 2,021 · 400만 32만 5,391
   중심 그림: 월급명세서 · 반찬가게 · 반찬 팩 136개 · 피부양자 우산 · 11월 달력 · 36칸 다리.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['2','5','0','0','0','0','0','×','0','.','0','7','1','9','='];   // 2,500,000 × 0.0719 = 179,750 (0 세기: 2500000 = 0 다섯 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
function KE1(id,j,f=.75){return T-Math.min(KT(id,j),FR(id,f));}
function fmtExpr(s){return s.replace(/\d+(\.\d+)?/g,m=>m.includes('.')?m:Number(m).toLocaleString('ko-KR'));}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#5d6678', CORG='#ff8a3d';
/* 반찬가게 앞모습 (상표 없음) */
function shop38(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{const w=560,L0=-280;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,232,w*.58,14,0,0,7);ctx.fill();
  ctx.fillStyle=o.dim?'#4a4550':'#eef3e6';rr(L0,-200,w,430,10);ctx.fill();
  for(let i=0;i<Math.ceil(w/56);i++){ctx.fillStyle=i%2?(o.dim?'#5a4f58':'#fff'):(o.dim?'#3a5a40':'#2f9e57');ctx.beginPath();const x0=L0+i*56;ctx.moveTo(x0,-150);ctx.lineTo(Math.min(L0+w,x0+56),-150);ctx.lineTo(Math.min(L0+w,x0+56),-110);ctx.quadraticCurveTo(x0+28,-80,x0,-110);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#1f2a22';rr(L0+20,-196,w-40,48,8);ctx.fill();text('반찬',0,-171,{f:'D',s:38,c:o.dim?'#8a7a80':'#FFC531'});
  ctx.fillStyle=o.dim?'#30343e':'#fff6df';rr(L0+25,-60,320,220,6);ctx.fill();ctx.strokeStyle='#4a3a2a';ctx.lineWidth=8;rr(L0+25,-60,320,220,6);ctx.stroke();
  if(!o.dim){for(let r=0;r<2;r++)for(let i=0;i<4;i++)pack38(L0+70+i*76,-5+r*95,.55);}
  ctx.fillStyle='#4a3a2a';rr(L0+370,-60,160,288,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(L0+505,90,9,0,7);ctx.fill();
});}
/* 반찬 팩 하나 (k = 0..5 색 바꿈) */
const PACKC=['#d9361e','#3f8f3a','#c9932b','#7a4a2a','#e8a33a'];
function pack38(x,y,s,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);const w=100*s,h=70*s;
  ctx.fillStyle=o.ghost?'rgba(255,255,255,.08)':'rgba(255,255,255,.92)';rr(x-w/2,y-h/2,w,h,10*s);ctx.fill();
  if(!o.ghost){ctx.fillStyle=o.col||PACKC[(o.k??0)%5];rr(x-w/2+8*s,y-h/2+10*s,w-16*s,h-20*s,8*s);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.35)';rr(x-w/2+12*s,y-h/2+13*s,w*.35,8*s,4*s);ctx.fill();}
  if(o.red){ctx.strokeStyle=CRED;ctx.lineWidth=6*s;rr(x-w/2,y-h/2,w,h,10*s);ctx.stroke();}
  ctx.restore();}
/* 사장님 (흰머리 · 앞치마) */
function boss38(x,y,s,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(x,y-62*s,26*s,0,7);ctx.fill();
  ctx.fillStyle='#d8dbe2';ctx.beginPath();ctx.arc(x,y-70*s,26*s,Math.PI,0);ctx.fill();
  ctx.fillStyle='#2b2f3a';ctx.fillRect(x-14*s,y-66*s,8*s,4*s);ctx.fillRect(x+6*s,y-66*s,8*s,4*s);
  ctx.fillStyle=o.col||'#2f9e57';rr(x-32*s,y-32*s,64*s,88*s,20*s);ctx.fill();ctx.fillStyle='rgba(255,255,255,.85)';rr(x-20*s,y-14*s,40*s,62*s,8*s);ctx.fill();
  if(o.tie){ctx.fillStyle='#c0392b';ctx.beginPath();ctx.moveTo(x,y-30*s);ctx.lineTo(x-7*s,y+10*s);ctx.lineTo(x,y+20*s);ctx.lineTo(x+7*s,y+10*s);ctx.closePath();ctx.fill();}
  if(o.label)text(o.label,x,y+90*s,{f:'D',s:30*s,c:o.lc||'#fff'});ctx.restore();}
/* 사람 (가족 그림용) */
function kid38(x,y,s,col,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(x,y-62*s,24*s,0,7);ctx.fill();
  ctx.fillStyle='#2b2f3a';ctx.beginPath();ctx.arc(x,y-70*s,24*s,Math.PI,0);ctx.fill();ctx.fillStyle=col;rr(x-30*s,y-32*s,60*s,84*s,20*s);ctx.fill();
  if(o.label)text(o.label,x,y+80*s,{f:'D',s:30*s,c:o.lc||'#fff'});ctx.restore();}
/* 종이 (명세서 · 장부 · 고지서) */
function doc38(x,y,s,title,lines,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||620,lh=o.lh||64,h=o.h||(130+lines.length*lh);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,10);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,10);ctx.fill();
  ctx.fillStyle=o.head||'#2f3a52';rr(-w/2,-h/2,w,80,10);ctx.fill();ctx.fillRect(-w/2,-h/2+56,w,24);text(title,0,-h/2+42,{f:'D',s:o.ts||38,c:'#fff',max:w-40});
  lines.forEach(([l,r,col,t0,hl],i)=>{if(t0!==undefined&&T<t0)return;const yy=-h/2+120+i*lh,k=t0!==undefined?P(T,t0,.3):1;ctx.save();ctx.globalAlpha*=k;
    if(hl){ctx.fillStyle=hl;rr(-w/2+14,yy-lh/2+6,w-28,lh-12,8);ctx.fill();}
    text(l,-w/2+30,yy,{a:'left',f:'D',s:o.ls||30,c:'#2b2f3a',max:w*.56});if(r)text(r,w/2-30,yy,{a:'right',f:'D',s:o.rs||34,c:col||'#2b2f3a',max:w*.42});
    ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;line(-w/2+26,yy+lh/2,w/2-26,yy+lh/2);ctx.restore();});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
/* 반씩 막대: total(만) · 회사 반 파랑 + 내 반 노랑, gone = 회사 칸이 사라짐(0..1) */
function halfBar38(x,y,w,h,label,o={}){const k=o.k??1,g=o.gone??0;
  ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y,w,h,14);ctx.fill();
  ctx.save();ctx.globalAlpha*=(1-g);ctx.fillStyle=CBL;rr(x,y,w/2*k,h,14);ctx.fill();if(k>.9)text('회사',x+w/4,y+h/2+2,{f:'D',s:36,c:'#0b1a33'});ctx.restore();
  if(g>0){ctx.save();ctx.setLineDash([10,8]);ctx.strokeStyle='rgba(255,197,49,.8)';ctx.lineWidth=4;rr(x+3,y+3,w/2-6,h-6,12);ctx.stroke();ctx.restore();ctx.save();ctx.globalAlpha*=g;ctx.fillStyle=CY;rr(x,y,w/2*g,h,14);ctx.fill();text('나',x+w/4,y+h/2+2,{f:'D',s:36,c:'#2a1d00'});ctx.restore();}
  ctx.fillStyle=CY;rr(x+w/2,y,w/2*k,h,14);ctx.fill();if(k>.9)text('나',x+w*3/4,y+h/2+2,{f:'D',s:36,c:'#2a1d00'});
  if(label)text(label,x+w/2,y-34,{f:'D',s:36,c:'#fff'});}
/* 우산 (피부양자) */
function umbrella38(x,y,s,col,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-200,0);ctx.quadraticCurveTo(-190,-160,0,-170);ctx.quadraticCurveTo(190,-160,200,0);
  for(let i=0;i<4;i++){const x0=200-i*100;ctx.quadraticCurveTo(x0-50,-40,x0-100,0);}ctx.closePath();ctx.fill();
  ctx.strokeStyle='#ccc';ctx.lineWidth=8;line(0,-170,0,170);ctx.beginPath();ctx.arc(-20,170,20,0,Math.PI);ctx.stroke();});}
/* 달력 줄 (11월 → 다음 해 10월 · 12칸) */
const MON=['11월','12월','1월','2월','3월','4월','5월','6월','7월','8월','9월','10월'];
function bills38(x,y,cw,n,col,lab){for(let i=0;i<12;i++){const k=i<n?1:0;ctx.fillStyle=k?col:'rgba(255,255,255,.08)';rr(x+i*cw,y,cw-8,70,8);ctx.fill();text(MON[i],x+i*cw+(cw-8)/2,y+35,{s:22,w:900,c:k?'#1a1200':C.dim});}
  if(lab)text(lab,x-20,y+35,{a:'right',f:'D',s:32,c:'#fff'});}
/* 다리 (36칸) · k 진행 */
function bridge38(x,y,w,k,o={}){const n=36,pw=w/n,cy=t=>(1-t)*(1-t)*(y-130)+2*(1-t)*t*(y+20)+t*t*(y-130);
  ctx.fillStyle='#4a5468';ctx.fillRect(x-30,y-150,30,210);ctx.fillRect(x+w,y-150,30,210);
  ctx.strokeStyle='#8c93a3';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,y-130);ctx.quadraticCurveTo(x+w/2,y+20,x+w,y-130);ctx.stroke();
  for(let i=0;i<n;i++){const t=(i+.5)/n,xx=x+i*pw+pw/2;ctx.strokeStyle='rgba(140,147,163,.6)';ctx.lineWidth=2;line(xx,y,xx,cy(t));
    const on=i<Math.floor(n*k);ctx.fillStyle=on?(o.col||CY):'rgba(255,255,255,.12)';rr(x+i*pw+2,y,pw-4,30,4);ctx.fill();}}
/* 집 아이콘 */
function house38(x,y,s,col='#e8e2d4'){group(x,y,s,0,1,()=>{ctx.fillStyle='#c0392b';ctx.beginPath();ctx.moveTo(-120,-20);ctx.lineTo(0,-120);ctx.lineTo(120,-20);ctx.closePath();ctx.fill();
  ctx.fillStyle=col;ctx.fillRect(-95,-20,190,140);ctx.fillStyle='#5a3a2a';ctx.fillRect(-25,40,50,80);ctx.fillStyle='#8fc1ff';ctx.fillRect(-80,5,40,40);ctx.fillRect(40,5,40,40);});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3b')){
      const a=L('o1'),q0=K('o1',0),q1=K('o1',1),b=L('o2'),q2=K('o2',0),q3=K('o3',0);
      text('회사 다닐 때',480,170,{f:'D',s:46,c:'#fff',alpha:P(a,0,.3)});
      doc38(480,450,.9,'월급명세서 (예시)',[['월급',q0>=0?'500만':'?',q0>=0?'#1f6fb0':'#c08a00',CT('o1')+.2],['건강·장기요양 (본인 반)',q1>=0?'−20만 3,369':'?',q1>=0?'#c0392b':'#c08a00',CT('o1')+.6]],{w:720,lh:80});
      if(b>=0){text('퇴직 후 반찬가게',1440,170,{f:'D',s:46,c:'#fff',alpha:P(b,0,.3)});
        doc38(1440,450,.9,'가게 장부 (예시)',[['한 달 남는 돈',q2>=0?'250만':'?',q2>=0?'#1f7a3a':'#c08a00',CT('o2')+.2],['건강·장기요양 (전부 본인)',q3>=0?'−20만 3,369':'?',q3>=0?'#c0392b':'#c08a00',CT('o3')+.3]],{w:720,lh:80,head:'#2f6b3f'});}
      if(q3>=0)stampBox('버는 돈은 절반, 보험료는 그대로',960,760,q3,{s:52,c:CRED,bg:'rgba(40,10,10,.95)'});
      else srcLine('예시 가정 · 2026 건강보험료율 7.19% · 장기요양 = 건강보험료의 13.14% (보건복지부 발표 · 보도) · python3');
    }else if(T<CT('o3c')){
      const c3=L('o3b'),q=K('o3b',0);
      group(520,450,1,0,P(c3,0,.3),()=>{panel(-400,-260,800,520,{bg:'rgba(6,13,32,1)',bd:CGRN});text('피부양자였다면',0,-190,{f:'D',s:44,c:'#fff'});text('0원',0,-60,{f:'D',s:140,c:CGRN});
        const k=P(c3,2.2,.5);if(k>0){text('가게 문을 연 날부터',0,70,{f:'D',s:40,c:CY,alpha:k});text('20만 3,369원',0,170,{f:'D',s:72,c:CRED,alpha:k});}});
      group(1400,450,1,0,P(c3,3.2,.3),()=>{panel(-400,-260,800,520,{bg:'rgba(6,13,32,1)',bd:CRED});text('장사가 꺾인 해의 고지서',0,-190,{f:'D',s:44,c:'#fff',max:740});
        text(q>=0?'작년 숫자로':'?',0,-30,{f:'D',s:q>=0?96:140,c:q>=0?CY:C.gold});if(q>=0)text('11월부터 1년 동안',0,110,{f:'D',s:44,c:'#fff'});});
      srcLine('지역가입자 = 전년도 소득 기준 · 11월분부터 1년 (SBS Biz 2025.11.12) · 피부양자 요건 (SBS Biz 2026.3.13)');
    }else{
      const k0=L('o3c'),k9=L('o4'),k10=L('o5');
      if(k9<0){shop38(560,460,.9,{alpha:P(k0,0,.3)});boss38(940,700,1.2,{alpha:P(k0,.2,.3)});drawMascot(1450,480,.8,'think',{alpha:P(k0,.3,.3)});text('퇴직 후 가게, 건강보험료는 얼마?',960,820,{f:'D',s:46,c:C.gold,alpha:P(k0,.5,.3)});}
      else{
        text('가게를 열기 전에 확인할 숫자',960,230,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
        for(let i=0;i<5;i++){const k=E.back(P(k9,.3+i*.15,.35));if(k<=0)continue;group(320+i*320,470,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
        if(k10>=0)['보험료율 · 정부 발표','제도 · 보도','사장님·가게 · 예시 가정'].forEach((s,i)=>{const k=P(k10,.4+i*.9,.3);if(k>0)pill(s,360+i*600,750,{s:30,alpha:k,bg:'rgba(255,255,255,.9)'});});}
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('퇴직 후 가게 건강보험료 계산서',960,200,{f:'D',s:92,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('월급 500만 원 때도, 몫 250만 원 가게에서도 20만 3,369원',960,325,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    shop38(700,640,.62,{alpha:P(a,.2,.3)});drawMascot(1450,640,.7,'worry',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 반찬가게 ── */
  setup:{draw(){
    text('예시 사장님 · 반찬가게 한 달 장부',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const q1=K('s1',0),q2=K('s2',0),q4=K('s4',0),q4b=K('s4',1);
    if(L('s2')<0){boss38(420,620,2.2,{col:'#3a4a6a',tie:true,alpha:P(L('s1'),0,.3)});
      group(1240,460,1,0,P(L('s1'),.5,.3),()=>{panel(-460,-200,920,400,{bg:'rgba(6,13,32,1)',bd:C.gold});text('30년 회사 · 쉰여덟에 퇴직',0,-110,{f:'D',s:46});text('마지막 월급',0,-10,{f:'D',s:40,c:C.dim});text(q1>=0?'500만 원':'?',0,90,{f:'D',s:96,c:q1>=0?CBL:C.gold});});
      srcLine('가상의 인물 · 예시 가정');}
    else{
      shop38(380,430,.7,{});boss38(380,760,1,{});
      doc38(1290,470,.95,'한 달 장부 (예시)',[
        ['매출 (한 팩 6,000원)',q2>=0?'1,000만':'?',q2>=0?'#1f6fb0':'#c08a00',CT('s2')+.6],
        ['재료비','−450만','#c0392b',CT('s3')+.2],['월세','−120만','#c0392b',FR('s3',.35)],['포장·공과금·카드 수수료','−180만','#c0392b',FR('s3',.7)],
        ['남는 돈 (사장님 몫)',q4>=0?'250만':'?',q4>=0?'#1f7a3a':'#c08a00',CT('s4'),q4>=0?'rgba(53,224,138,.18)':null],
        ['한 팩의 몫',q4b>=0?'1,500원':'?',q4b>=0?'#1f7a3a':'#c08a00',FR('s4',.5)]],{w:900,lh:68,ls:30,rs:34});
      if(L('s5')>=0)group(1290,830,1,0,P(L('s5'),1.5,.3),()=>{pill('장부에 적히지 않는 줄이 하나 있다',0,0,{s:32,bg:'rgba(255,197,49,.95)'});});
      else srcLine('예시 가정 · 1,000만 − 450 − 120 − 180 = 250만 (매출의 25%) · 한 팩 6,000원 × 약 1,667팩 · 한 팩 몫 = 6,000 × 25% = 1,500원 (python3)');
    }
  }},
  /* ── 회사가 내 주던 반 ── */
  half:{draw(){
    text('회사 다닐 때 · 월급 500만 원',960,160,{f:'D',s:52,c:C.gold});
    const q2=K('h2',0),q3=K('h3',0),q4=K('h4',0),q5=K('h5',0),q6=K('h6',0);
    doc38(470,490,.92,'월급명세서 (예시)',[
      ['월급','500만','#1f6fb0',CT('h1')+.3],
      ['건강보험료 (본인)',q3>=0?'−17만 9,750':'?',q3>=0?'#c0392b':'#c08a00',CT('h2')],
      ['장기요양 (본인)',q4>=0?'−2만 3,619':'?',q4>=0?'#c0392b':'#c08a00',CT('h4')],
      ['보험료 합 (본인)',q5>=0?'−20만 3,369':'?',q5>=0?'#c0392b':'#c08a00',CT('h5'),q5>=0?'rgba(255,197,49,.25)':null]],{w:760,lh:78});
    if(L('h2')>=0){const X=1000,WW=820;
      text(q2>=0?'7.19% · 한 달 35만 9,500원':'건강보험료율 ?',X+WW/2,300,{f:'D',s:44,c:q2>=0?'#fff':C.gold,max:WW});
      halfBar38(X,350,WW,90,'',{k:q3>=0?E.out(P(q3,0,.5)):0,gone:q6>=0?E.out(P(q6,0,.8)):0});
      if(q3>=0&&q6<0)text('반씩 · 17만 9,750원',X+WW/2,490,{f:'D',s:38,c:CY});
      if(q4>=0){text(q4>=0?'+ 장기요양 13.14% · 4만 7,238원':'',X+WW/2,580,{f:'D',s:38,c:'#fff',max:WW,alpha:P(q4,0,.3)});
        ctx.save();ctx.globalAlpha*=P(q4,0,.3)*(q6>=0?1-P(q6,0,.8):1);ctx.fillStyle=CBL;rr(X,620,WW*.1314/2,50,10);ctx.fill();ctx.restore();
        ctx.save();ctx.globalAlpha*=P(q4,0,.3);ctx.fillStyle=CY;rr(X+WW*.1314/2,620,WW*.1314/2,50,10);ctx.fill();if(q6>=0){ctx.globalAlpha*=P(q6,0,.8);rr(X,620,WW*.1314/2,50,10);ctx.fill();}ctx.restore();}
      if(q6>=0)stampBox('퇴직 → 지역가입자 · 전부 내가',X+WW/2,760,q6,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});
      else if(q5>=0)text('월급의 4% 남짓',X+WW/2,760,{f:'D',s:40,c:CY});}
    if(q6<0)srcLine('정책브리핑 2026.9.11(보건복지부) 7.19% · 데일리안 2025.11.4 장기요양 13.14% · SBS Biz 2026.3.13 회사와 절반씩 · 예시 계산 python3 (실제 고지는 끝자리 처리로 몇 원 다를 수 있음)');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='2,500,000 × 0.0719 =';bigS='179,750';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fmtExpr(parts[parts.length-1]||'0');if(parts.length>1)small=fmtExpr(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:done?70:72,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('가게 몫 250만 원 × 7.19%',1320,180,{f:'D',s:48,c:C.gold,alpha:P(a,.2,.3),max:1000});
    const q2=K('c2',0),q3=K('c3',0),q4=K('c4',0),q5=K('c5',0);
    if(L('c5')<0){
      if(L('c2')>=0)rowBox(1320,310,880,'건강보험료',q2>=0?'17만 9,750원':'?',q2>=0?CRED:C.gold);
      if(L('c3')>=0){rowBox(1320,430,880,'장기요양 13.14%','2만 3,619원',CRED,{alpha:P(L('c3'),.2,.3)});
        rowBox(1320,550,880,'합계 · 전부 본인',q3>=0?'20만 3,369원':'?',q3>=0?CRED:C.gold,{vs:46});}
      if(q4>=0){rowBox(1320,670,880,'회사 다닐 때 본인 몫','20만 3,369원',CBL,{alpha:P(q4,0,.3)});stampBox('1원도 다르지 않다',1320,790,q4,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});}
      if(dt>=0&&L('c2')<0)group(1300,650,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    }else{
      text('버는 돈 대비 보험료',1320,300,{f:'D',s:44,c:'#fff'});
      const X0=1020,MX=10;
      [['회사 · 월급의',4.07,'4.07%',CBL,CT('c5')+.5],['가게 · 몫의',8.13,q5>=0?'8.13%':'?',CRED,q5>=0?KT('c5',0):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=420+i*150;text(l,X0,y-60,{a:'left',f:'D',s:32,c:'#c9ced9'});if(T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,640,90,v*E.out(P(T,t0,.5)),MX,col,lb,{s:44,lc:col});});
      if(q5>=0&&T>FR('c5',.85))stampBox('두 배',1320,780,KE('c5',.85),{s:60,c:CRED,bg:'rgba(40,10,10,.95)'});
    }
    if(L('c2')>=0&&L('c4')<0)text('예시 계산 (python3): 250만 × 0.0719 = 179,750 · × 0.1314 = 23,619 · 몫 = 신고상 사업소득으로 본다',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 반찬 몇 팩어치 ── */
  pack:{draw(){
    const q2a=K('p2',0),q2b=K('p2',1),q3=K('p3',0);
    text(q2a>=0?'20만 3,369원 나누기 1,500원 = 136팩':'한 팩 몫 1,500원으로 세면',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const X0=330,GX=74,Y0=260,GY=62,a=L('p1');
    for(let i=0;i<136;i++){const r=Math.floor(i/17),c2=i%17;const t0=q2a>=0?KT('p2',0)-1.2+i*.008:1e9;const on=T>=t0;
      pack38(X0+c2*GX,Y0+r*GY,.62,{ghost:!on,k:i,alpha:P(a,0,.3),red:q2b>=0&&i>=136-6&&i<136});}
    if(L('p1')>=0&&q2a<0)pill('한 팩 팔면 사장님 몫 1,500원',960,780,{s:34,bg:'rgba(255,255,255,.94)'});
    if(q2b>=0&&q3<0)group(960,790,1,0,P(q2b,0,.3),()=>{panel(-620,-55,1240,110,{bg:'rgba(6,13,32,1)',bd:CY});text('25일 영업 → 하루 다섯 팩 반 (5.4팩)',0,4,{f:'D',s:42,c:CY,max:1180});});
    if(q3>=0&&L('p4')<0)stampBox('1년이면 244만 원',960,790,q3,{s:52,c:CRED,bg:'rgba(40,10,10,.95)'});
    if(L('p4')>=0)group(960,790,1,0,P(L('p4'),0,.3),()=>{panel(-700,-55,1400,110,{bg:'rgba(6,13,32,1)',bd:CRED});text('계산표에 월세 · 재료비는 있어도, 보험료는?',0,4,{f:'D',s:40,max:1340});});
    if(q2a<0)srcLine('예시 가정 · 한 팩 6,000원 · 사장님 몫 1,500원');
    else srcLine('예시 계산 (python3): 203,369 ÷ 1,500 = 135.6 → 136팩 · ÷ 25일 = 5.4팩 · × 12 = 2,440,430원',872);
  }},
  /* ── 0원이었을 수도 ── */
  dep:{draw(){
    text(L('d6')>=0?'건강보험 가입자 10명 중 (2024년 말 · 보도)':'피부양자 · 보험료 0원의 길',960,160,{f:'D',s:50,c:C.gold,max:1800});
    if(L('d6')>=0){const q=K('d6',0);
      for(let i=0;i<10;i++){const red=i>=7,k=P(L('d6'),i*.08,.3);const x=420+i*120;kid38(x,520,1.3,red&&q>=0?CRED:(i<4?CBL:'#8c93a3'),{alpha:k});}
      text('직장가입자 39%',660,700,{f:'D',s:36,c:CBL});text('피부양자 31%',1080,700,{f:'D',s:36,c:'#c9ced9'});if(q>=0)text('지역가입자 30%',1500,700,{f:'D',s:36,c:CRED});
      srcLine('파이낸셜뉴스 2026.2.21 — 국민건강보험공단 · NH투자증권 100세시대연구소 인용, 2024년 말 적용인구 5,143만 9,000명');return;}
    const a=L('d1'),q1=K('d1',0),q4=K('d4',0),q5=K('d5',0);
    const open=q4>=0?E.out(P(q4,0,.8)):0;
    kid38(400,560,1.4,CBL,{label:'자녀 · 직장가입자'});
    umbrella38(780,420-open*60,1.1,CBL,{alpha:1-open*.6,rot:open*.5});
    boss38(780,640+open*0,1.3,{label:'퇴직한 아버지'});
    group(1450,330,1,0,P(a,.3,.3),()=>{panel(-330,-90,660,180,{bg:'rgba(6,13,32,1)',bd:q5>=0?CRED:CGRN});text('보험료',0,-40,{f:'D',s:36,c:C.dim});
      text(q5>=0?'20만 3,369원':(q1>=0?'0원':'?'),0,30,{f:'D',s:q5>=0?62:76,c:q5>=0?CRED:CGRN});});
    if(L('d3')>=0&&q4<0)doc38(1450,620,.78,'피부양자 조건 (보도)',[['연 소득','2,000만 이하','#1f7a3a',CT('d3')+.3],['재산세 과표','5억 4,000만 이하','#1f7a3a',FR('d3',.35)],['과표 9억 이하면','소득 1,000만 이하','#c08a00',FR('d3',.7)]],{w:780,lh:62,ls:28,rs:30});
    if(q4>=0&&q5<0)stampBox('사업자등록 + 사업소득 → 원칙적으로 어렵다',1300,640,q4,{s:40,c:CRED,bg:'rgba(40,10,10,.95)'});
    if(q5>=0&&L('d5b')<0)group(1450,640,1,0,P(q5,0,.3),()=>{panel(-330,-100,660,200,{bg:'rgba(40,10,10,1)',bd:CRED});text('한 해 244만 원',0,-30,{f:'D',s:52,c:CRED});text('벌 돈에서 먼저 뺀다',0,45,{f:'D',s:36,c:'#fff'});});
    if(L('d5b')>=0){const q=K('d5b',0);group(1450,640,1,0,P(L('d5b'),0,.3),()=>{panel(-380,-110,760,220,{bg:'rgba(6,13,32,1)',bd:CY});text('해마다 다시 심사',0,-40,{f:'D',s:46,c:CY});text(q>=0?'기준을 넘으면 → 지역가입자':'기준을 넘으면 → ?',0,40,{f:'D',s:36,c:'#fff',max:720});});}
    srcLine('SBS Biz 2026.3.13 — 피부양자 연 소득 2천만 이하 · 재산세 과세표준 5억 4천만 이하(5억 4천만 초과 9억 이하면 1천만 이하) · 사업자등록·사업소득이면 원칙적으로 인정 어려움 · 해마다 재심사: 파이낸셜뉴스 2026.2.21');
  }},
  /* ── 작년 장사로 오는 고지서 ── */
  lag:{draw(){
    const q2a=K('l2',0),q2b=K('l2',1),q3=K('l3',0),q4=K('l4',0),q5=K('l5',0),q6=K('l6',0);
    if(L('l3')<0){
      text('직장인 = 이번 달 월급 · 지역가입자 = 작년 소득',960,170,{f:'D',s:48,c:C.gold,max:1800});
      const steps=[['5월','종합소득 신고',CT('l2')+1.5],['10월','공단이 넘겨받음',FR('l2',.6)],['11월분부터','1년 동안 적용',q2b>=0?KT('l2',1):1e9]];
      steps.forEach(([m,d,t0],i)=>{const x=380+i*580,k=P(T,t0,.4);if(k<=0){text('?',x,450,{f:'D',s:80,c:C.gold,alpha:L('l2')>=0?1:0});return;}
        group(x,450,lerp(.9,1,E.back(k)),0,k,()=>{panel(-240,-140,480,280,{bg:'rgba(6,13,32,1)',bd:i===2?CRED:CBL});text(m,0,-50,{f:'D',s:i===2?56:64,c:i===2?CRED:'#fff'});text(d,0,50,{f:'D',s:36,c:C.dim});});
        if(i<2&&k>=1){ctx.fillStyle=CY;ctx.beginPath();ctx.moveTo(x+310,450);ctx.lineTo(x+270,425);ctx.lineTo(x+270,475);ctx.closePath();ctx.fill();}});
      if(q2a>=0)pill('기준은 전년도 소득',960,700,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(q2a,0,.3)});
      srcLine('SBS Biz 2025.11.12 — 건강보험공단: 지역가입자는 전년도 소득 · 당해 재산 기준, 5월 신고 → 10월 공단 → 11월분 보험료부터');
      return;}
    text('첫해 몫 250만 → 그다음 해 150만 (예시)',960,160,{f:'D',s:48,c:C.gold,max:1800});
    // 몫 막대 두 개
    const BASE=520,SC=1.1;
    [['첫해 몫',250,CGRN,CT('l3')+.2],['그다음 해 몫',150,q3>=0?CY:'rgba(255,255,255,.2)',q3>=0?KT('l3',0):1e9]].forEach(([l,v,col,t0],i)=>{const x=330+i*300;text(l,x,BASE+36,{f:'D',s:32,c:'#c9ced9'});if(T<t0){text('?',x,BASE-80,{f:'D',s:60,c:C.gold});return;}const h=v*SC*E.out(P(T,t0,.5));ctx.fillStyle=col;rr(x-90,BASE-h,180,h,10);ctx.fill();text(v+'만',x,BASE-h-30,{f:'D',s:40,c:col});});
    ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(180,BASE,620,3);
    // 고지서 12칸
    if(L('l4')>=0){text('그다음 해 11월부터 1년 고지서',1340,250,{f:'D',s:38,c:'#fff'});
      const n=Math.floor(12*P(L('l4'),.3,2.5));bills38(920,300,72,n,CRED,'');
      text('매달 20만 3,369원 (첫해 숫자)',1340,420,{f:'D',s:38,c:CRED,alpha:P(L('l4'),1,.3)});
      if(q4>=0)text('줄어든 몫의 13.6%',1340,490,{f:'D',s:50,c:CY,alpha:P(q4,0,.3)});}
    if(L('l5')>=0&&L('l6')<0){rowBox(1340,610,820,'지금 몫으로 계산하면','12만 2,021원',CGRN,{alpha:P(L('l5'),0,.3)});
      if(q5>=0)stampBox('열두 달이면 97만 6,171원 더',1340,740,q5,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});}
    if(L('l6')>=0&&L('l7')<0)group(960,710,1,0,P(L('l6'),0,.3),()=>{panel(-820,-110,1640,220,{bg:'rgba(6,13,32,1)',bd:CBL});
      text(q6>=0?'폐업·휴업·퇴직처럼 크게 줄면 → 조정 신청':'?',0,-40,{f:'D',s:42,c:'#fff',max:1560});text('나중에 국세청 확정 소득으로 다시 정산 (더 내거나 돌려받음)',0,40,{f:'D',s:34,c:C.dim,max:1560});});
    if(L('l7')>=0)group(960,710,1,0,P(L('l7'),0,.3),()=>{panel(-820,-80,1640,160,{bg:'rgba(40,30,0,1)',bd:CY});text('잘된 해의 보험료는 1년 늦게 따라온다',0,4,{f:'D',s:46,c:CY,max:1560});});
    srcLine('예시 계산 (python3): 203,369 ÷ 1,500,000 = 13.6% · 150만 × 8.13% = 122,021 · 12 × 81,348 = 976,171 · 조정·정산: SBS Biz 2025.11.12');
  }},
  /* ── 36개월 다리 ── */
  bridge:{draw(){
    const q2=K('b2',0),q3=K('b3',0),q4=K('b4',0),q5=K('b5',0);
    if(L('b3')<0){
      text('집이 있으면 · 재산에도 보험료',960,170,{f:'D',s:52,c:C.gold});
      house38(520,520,1.6);
      if(L('b2')>=0)group(1300,480,1,0,P(L('b2'),1.2,.3),()=>{panel(-500,-200,1000,400,{bg:'rgba(6,13,32,1)',bd:CRED});
        text('한 보도의 계산 예시',0,-130,{f:'D',s:36,c:C.dim});text('다른 소득 없이 시세 15억 아파트 한 채',0,-50,{f:'D',s:40,max:940});text('한 달 18만~23만 원',0,60,{f:'D',s:72,c:CRED});text('보도 예시 · 사람마다 다르다',0,150,{f:'D',s:30,c:C.dim});});
      srcLine('파이낸셜뉴스 2026.2.21 — 기자가 가정한 계산 예시(공시가 10억 · 재산세 과표 약 6억 · 기본공제 1억) · 우리 예시 사장님은 재산 보험료를 계산에서 뺀다');
      return;}
    text(q3>=0?'임의계속가입 · 퇴직자를 위한 다리':'퇴직자를 위한 다리 · ?',960,160,{f:'D',s:52,c:C.gold});
    const k=q4>=0?P(q4,0,2.5):0;bridge38(360,520,1200,k);
    text('퇴직',330,620,{f:'D',s:36,c:CBL});text('지역가입자',1600,620,{f:'D',s:36,c:CRED});
    if(q4>=0)text(Math.floor(36*k)+' / 36개월 · 직장 다닐 때 수준',960,330,{f:'D',s:44,c:CY});
    if(L('b4')>=0&&L('b5')<0)pill('조건: 퇴직 전 직장 보험료가 지역 보험료보다 적을 때',960,700,{s:32,bg:'rgba(255,255,255,.94)'});
    if(L('b5')>=0&&L('b6')<0){group(960,720,1,0,P(L('b5'),0,.3),()=>{panel(-760,-70,1520,140,{bg:'rgba(40,10,10,1)',bd:CRED});text(q5>=0?'신청: 첫 지역 고지서 납부기한에서 2개월 안':'신청 기한 ?',0,4,{f:'D',s:44,c:'#fff',max:1460});});}
    if(L('b6')>=0){group(960,720,1,0,P(L('b6'),0,.3),()=>{panel(-760,-80,1520,160,{bg:'rgba(6,13,32,1)',bd:CY});text('36개월 뒤엔 다시 지역가입자',0,-28,{f:'D',s:42,c:CY});text('우리 예시(집 없음 · 소득만): 두 보험료가 같아 아낄 돈 0원',0,40,{f:'D',s:32,c:'#fff',max:1460});});}
    srcLine('SBS Biz 2026.3.13 — 임의계속가입: 지역보험료보다 직장 보험료가 낮을 때 최대 36개월 · 처음 고지된 지역보험료 납부기한에서 2개월 지나기 전 신청');
  }},
  /* ── 손잡이 ── */
  knob:{draw(){
    if(L('k4')<0){
      text('손잡이 · 가게 몫이 바뀌면 (예시)',960,160,{f:'D',s:50,c:C.gold,max:1800});
      const X0=560,q2=K('k2',0);
      [['몫 150만',122021,'12만 2,021원',CY,FR('k2',.15)],['몫 250만',203369,'20만 3,369원',CORG,FR('k2',.3)],['몫 400만',325391,q2>=0?'32만 5,391원':'?',CRED,q2>=0?KT('k2',0):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=310+i*130;text(l,X0-24,y,{a:'right',f:'D',s:38});if(L('k2')<0||T<t0){text('?',X0+40,y,{f:'D',s:50,c:C.gold});return;}hbar(X0,y,860,86,v*E.out(P(T,t0,.5)),400000,col,lb,{s:42,lc:col,k:.95});});
      if(q2>=0&&T>FR('k2',.7)&&L('k3')<0)pill('비율은 늘 8.13%',960,690,{s:38,bg:'rgba(255,197,49,.95)'});
      if(L('k3')>=0){const q3=K('k3',0);if(q3>=0)stampBox('고정비가 아니라 몫의 8% 남짓',960,670,q3,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
        if(T>FR('k3',.7)&&L('k3b')<0)pill('하한 · 한 달 2만 160원 (건강보험료)',960,810,{s:30,bg:'rgba(255,255,255,.94)'});}
      if(L('k3b')>=0)pill(K('k3b',0)>=0?'몫이 늘면 늘어난 돈의 8.13%가 1년 뒤 고지서에':'몫이 늘면 ?',960,810,{s:30,bg:'rgba(255,255,255,.94)'});
      srcLine('예시 계산 (python3): 몫 × 7.19% × 1.1314 · 하한 20,160원: KB Think 2026.1.13(보건복지부 자료 인용)');
    }else{
      text('내년 건강보험료율',960,170,{f:'D',s:52,c:C.gold});
      const q=K('k4',0);
      [['2026년','7.19%'],['2027년',q>=0?'7.19%':'?']].forEach(([y,v],i)=>group(620+i*680,460,1,0,P(L('k4'),i*.6,.3),()=>{panel(-260,-160,520,320,{bg:'rgba(6,13,32,1)',bd:i?CY:CBL});text(y,0,-80,{f:'D',s:48,c:'#fff'});text(v,0,40,{f:'D',s:96,c:i?CY:CBL});}));
      if(q>=0)stampBox('동결',960,460,q,{s:64,c:CY,bg:'rgba(40,30,0,.95)'});
      srcLine('정책브리핑 2026.9.11 (보건복지부) — 건강보험료율 7.19%(2026년) = 7.19%(2027년) · 지역 재산보험료부과점수당 211.5원 동결');
    }
  }},
  /* ── 체크 ── */
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('가게를 열기 전에 확인할 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','7.19%','이제 전부 내가 낸다','오늘: 250만 → 17만 9,750'],['q3','13.14%','건강보험료 위 장기요양','오늘: 2만 3,619원'],['q4','피부양자 조건','사업자등록·사업소득이면 어렵다','오늘: 0원 → 20만 3,369'],
      ['q5','11월','작년 소득으로 1년','오늘: 꺾인 해 13.6%'],['q6','36개월','집이 있으면 임의계속가입','오늘: 첫 고지서 2개월 안']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('가게 몫 한 달 300만 원 (예시)',0,-250,{f:'D',s:44,max:1540});text('재산 보험료는 빼고',0,-185,{f:'D',s:34,max:1540,c:'#ffd0a3'});text('건강 + 장기요양 = ?',0,-115,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q7b');
      if(b>=0)text('300만 × 7.19% = 21만 5,700 · 그 13.14% = 2만 8,343',0,-10,{f:'D',s:40,alpha:P(b,0,.3),max:1540});
      const k=KE('q7b',.7);if(k>=0)text('24만 4,043원',0,150,{f:'D',s:120,c:CRED,glow:'rgba(255,77,77,.4)',alpha:P(k,0,.3)});else text('?',0,150,{f:'D',s:120,c:C.gold});});}
  }},
  /* ── 마무리 ── */
  outro:{draw(){
    const a=L('z1'),c=K('z3',0);
    if(c<0){
      text('퇴직 후 가게 건강보험료 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop38(330,520,.7,{alpha:P(a,0,.3)});
      const b=L('z2'),b2=L('z2b');
      const rows=[['월급 500만 원 · 본인 반','20만 3,369원',CBL,b,.2],['몫 250만 원 가게 · 전부 본인','20만 3,369원',CRED,b,3.5],['회사가 내 주던 반','사라짐',CRED,b2,.2],['피부양자 0원의 길','닫힘',CRED,b2,2.2],['고지서','작년 장사로',CY,b2,4.2]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,260+i*120,1180,l,v,col,{alpha:kk,ls:30});});
    }else{
      shop38(560,450,.8,{});drawMascot(1450,450,.6,'happy');
      stampBox('건강보험료 = 회사가 반을 대신 내 주던 돈',960,780,c,{s:42,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('z4')>=0&&L('z4b')<0)pill('계산표에 한 줄 먼저 · 몫의 8.13%',1250,180,{s:32,alpha:P(L('z4'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('z4b');if(e>=0&&L('z5')<0)pill('보험료율·제도는 발표·보도 · 가게는 예시 · 실제는 공단 모의계산 · 📌 출처는 설명란',1060,180,{s:27,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z5');if(f>=0&&L('z6')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 첫 고지서, 어떠셨나요?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
