/* ════════════════════════════════════════════════════════════════════
   장면 (LF.64 동네 세탁소 배상 계산서 — 코트 세탁 1만 5,000원(예시) · 산 값 · 산 날을 증명 못 하면 요금의 20배 = 30만
         · 산 값 증명 = 구입가 × 배상비율(내용연수 4년 줄) · 59만 5,000원 코트 2주 95% 56만 5,250 · 665일 50% 29만 7,500(소비자원 사례) · 5년 20% 11만 9,000
         · 예시 가게 1,000벌 × 1만 2,000 = 1,200만 − 재료 300 − 고정 400 = 500만 · 한 벌 평균 5,000 · 한 벌 더 9,000 → 34 / 63 / 14벌
         · 양복 상의 65 · 하의 35 · 인수증 기재대로 · 안 주면 손님이 증명한 내용 · 인수 때 하자 확인 안 하면 세탁소 책임 · 회수 때 이상 없음 확인 → 면책
         · 걸린 옷 300벌 × 30만 = 9,000만 = 매출 7.5배 · 통지 30일 · 완성예정일 다음 날부터 3개월 · 받은 날부터 6개월
         · 소비자원 3년 4,855건 · 4월 401 · 5월 569 · 6월 507 · 외관 21.2 · 색상 17.6 · 얼룩 16.8 · 형태 14.7 · 분실 4.5
         · 사고 한 달 1건 30만 = 6% · 한 벌 300원 · 2건 12% · 0.5건 3% · 3건 18% · 새 코트 11.3% · 몫 7,000원이면 43벌 · 패딩 40만 1년 60% = 24만)
   원문: 생활법령 '세탁소 영업자 및 고객의 의무'(세탁업 표준약관 · 소비자분쟁해결기준 배상비율표 · 소비자원 사례) · 일요시사 2025.5.13 · 한국경제 2026.9.27
   예시: 세탁소 물량 · 요금 · 재료 · 고정비 · 코트 요금 · 걸린 옷 · 사고 빈도
   중심 그림: 세탁소 가게 · 비닐 씌운 코트 · 옷걸이 줄 · 인수증 · 배상비율 계단 그래프 · 양복 상하 · 시계 줄 · 월별 막대.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['1','2','0','0','−','3','0','0','−','4','0','0','='];   // 1,200 − 300 − 400 = 500 (만 원)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPU='#b98cff', CGRY='#8a93a6';
const COATC=['#c9a27a','#3d4a6b','#7a2f3a','#4f6b52','#2b2f3a','#a7b3c9','#8a5a9c','#c56b3d'];

/* 세탁소 가게 */
function shop64(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=o.wall||'#2c3550';rr(-200,-150,400,300,10);ctx.fill();
  ctx.fillStyle=o.sign||'#2f7de1';rr(-210,-215,420,72,10);ctx.fill();text(o.name||'세탁',0,-178,{f:'D',s:46,c:'#fff'});
  ctx.fillStyle='rgba(220,240,255,.9)';rr(-175,-115,220,190,6);ctx.fill();
  ctx.strokeStyle='#59617a';ctx.lineWidth=4;line(-165,-95,35,-95);
  for(let i=0;i<6;i++){const cx=-150+i*32;ctx.fillStyle=COATC[i%COATC.length];ctx.beginPath();ctx.moveTo(cx-12,-88);ctx.lineTo(cx+12,-88);ctx.lineTo(cx+15,-10);ctx.lineTo(cx-15,-10);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(cx-15,-88,30,78);}
  ctx.fillStyle='rgba(255,230,150,.85)';rr(70,-115,110,265,6);ctx.fill();ctx.fillStyle='#1d2433';ctx.fillRect(160,0,8,30);
  if(o.label)text(o.label,0,200,{f:'D',s:40,c:o.lc||'#fff'});});}
/* 옷걸이에 걸린 코트 (비닐 씌움 선택) */
function coat64(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{const col=o.col||'#c9a27a';
  ctx.strokeStyle='#cfd6e4';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,-150,14,Math.PI,Math.PI*2.2);ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,-136);ctx.lineTo(-80,-100);ctx.lineTo(80,-100);ctx.closePath();ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-70,-100);ctx.lineTo(70,-100);ctx.lineTo(100,140);ctx.lineTo(-100,140);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.moveTo(-70,-100);ctx.lineTo(-100,-10);ctx.lineTo(-120,110);ctx.lineTo(-96,120);ctx.lineTo(-80,-20);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(70,-100);ctx.lineTo(100,-10);ctx.lineTo(120,110);ctx.lineTo(96,120);ctx.lineTo(80,-20);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.moveTo(-30,-100);ctx.lineTo(0,-40);ctx.lineTo(30,-100);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1d2433';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(10,-20+i*45,7,0,7);ctx.fill();}
  if(o.stain){ctx.fillStyle='rgba(120,60,200,.6)';ctx.beginPath();ctx.ellipse(-40,60,30,20,.4,0,7);ctx.fill();}
  if(o.bag){ctx.fillStyle='rgba(230,240,255,.28)';ctx.beginPath();ctx.moveTo(-90,-118);ctx.lineTo(90,-118);ctx.lineTo(125,155);ctx.lineTo(-125,155);ctx.closePath();ctx.fill();}
  if(o.tag){ctx.save();ctx.rotate(-.12);ctx.fillStyle='#fffdf6';rr(20,-98,200,64,8);ctx.fill();ctx.restore();text(o.tag,118,-76,{f:'D',s:24,c:C.ink,max:180});}});}
/* 작은 옷 (셔츠 모양) — 판에 깔 때 */
function shirt64(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-14,-20);ctx.lineTo(-30,-10);ctx.lineTo(-24,2);ctx.lineTo(-16,-2);ctx.lineTo(-16,22);ctx.lineTo(16,22);ctx.lineTo(16,-2);ctx.lineTo(24,2);ctx.lineTo(30,-10);ctx.lineTo(14,-20);ctx.lineTo(6,-14);ctx.lineTo(-6,-14);ctx.closePath();ctx.fill();});}
/* 옷걸이 줄 */
function rack64(x,y,w,n,s=1,o={}){group(x,y,1,0,o.alpha??1,()=>{ctx.strokeStyle='#cfd6e4';ctx.lineWidth=8;line(-w/2,0,w/2,0);
  const k=o.k??1;for(let i=0;i<n;i++){if(i/n>k)break;const cx=-w/2+30+i*(w-60)/Math.max(1,n-1);const col=COATC[(i*3+(o.seed||0))%COATC.length];
    ctx.save();ctx.translate(cx,0);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-14,8);ctx.lineTo(14,8);ctx.lineTo(18,100);ctx.lineTo(-18,100);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(-18,8,36,92);ctx.restore();}});}
/* 인수증 */
function receipt64(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{const rows=o.rows||[['품명','여성 코트'],['수량','1'],['요금','15,000원'],['완성 예정일','12월 3일'],['구입가 · 구입일','59.5만 · 2주 전'],['하자','없음']];
  const h=110+rows.length*62;ctx.fillStyle='#fffdf6';rr(-230,-h/2,460,h,12);ctx.fill();
  ctx.fillStyle='#2f7de1';ctx.fillRect(-230,-h/2,460,70);text('인수증',0,-h/2+36,{f:'D',s:36,c:'#fff'});
  rows.forEach(([a,b],i)=>{const yy=-h/2+108+i*62;const hi=o.hi&&o.hi.includes(i);if(hi){ctx.fillStyle='rgba(255,197,49,.45)';rr(-215,yy-26,430,52,6);ctx.fill();}
    text(a,-200,yy,{a:'left',s:26,w:800,c:'#59617a',max:200});text(o.blank&&o.blank.includes(i)?'—':b,200,yy,{a:'right',f:'D',s:28,c:C.ink,max:220});
    ctx.fillStyle='rgba(29,36,51,.12)';ctx.fillRect(-215,yy+28,430,2);});
  if(o.sign){text('이상 없음 · 서명',0,h/2+44,{f:'D',s:34,c:'#ff6b6b'});}
  if(o.cross){ctx.strokeStyle='rgba(255,77,77,.9)';ctx.lineWidth=14;line(-210,-h/2+20,210,h/2-20);line(210,-h/2+20,-210,h/2-20);}});}
/* 양복 상하 */
function suit64(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{const a1=o.top??1,a2=o.bot??1;
  ctx.save();ctx.globalAlpha*=a1;ctx.fillStyle='#5a6c9e';ctx.beginPath();ctx.moveTo(-90,-150);ctx.lineTo(90,-150);ctx.lineTo(120,40);ctx.lineTo(-120,40);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-30,-150);ctx.lineTo(0,-60);ctx.lineTo(30,-150);ctx.closePath();ctx.fill();ctx.restore();
  ctx.save();ctx.globalAlpha*=a2;ctx.fillStyle='#6b7cae';ctx.beginPath();ctx.moveTo(-80,70);ctx.lineTo(80,70);ctx.lineTo(90,330);ctx.lineTo(20,330);ctx.lineTo(0,140);ctx.lineTo(-20,330);ctx.lineTo(-90,330);ctx.closePath();ctx.fill();ctx.restore();});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.56});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.4});});}
function hbar64(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function vbar64(x,yb,w,h,col,k=1){if(k<=0)return;const hh=h*E.out(Math.min(1,k));ctx.fillStyle=col;rr(x-w/2,yb-hh,w,Math.max(4,hh),10);ctx.fill();}
function arr64(x1,y,x2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const d=x2>x1?1:-1;line(x1,y,x2-22*d,y);ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x2-30*d,y-18);ctx.lineTo(x2-30*d,y+18);ctx.closePath();ctx.fill();}
function quote64(x,y,w,lines,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||(60+lines.length*64);ctx.fillStyle='#fff';rr(-w/2,-h/2,w,h,28);ctx.fill();ctx.beginPath();ctx.moveTo(-w/2+120,h/2);ctx.lineTo(-w/2+90,h/2+50);ctx.lineTo(-w/2+190,h/2);ctx.fill();
  lines.forEach((s,i)=>text(s,0,-h/2+62+i*64,{f:'D',s:o.s||40,c:C.ink,max:w-60}));});}
/* 옷 판 (n벌, 줄마다 cols) — 바닥 y 를 넘지 않게 칸 크기를 쓴다 */
function shirtGrid64(x,y,n,cols,cell,k,o={}){for(let i=0;i<n;i++){const kk=P(k,i*(o.d??.025),.2);if(kk<=0)continue;shirt64(x+(i%cols)*cell,y+Math.floor(i/cols)*cell,cell/64,o.col||COATC[i%COATC.length],{alpha:kk});}}
/* 배상비율표 — 내용연수 4년 줄 (사용 일수 상한 · 비율) */
const RATE4=[[57,95],[177,80],[357,70],[537,60],[717,50],[897,45],[1077,40],[1257,35],[1460,30],[2190,20],[2600,10]];
function rate4(d){for(const [u,r] of RATE4)if(d<=u)return r;return 10;}
function rateChart64(X0,Y0,WW,HH,k,o={}){const DMAX=2600,dx=d=>X0+d/DMAX*WW,ry=r=>Y0+HH-r/100*HH;
  ctx.fillStyle='rgba(255,255,255,.06)';rr(X0-20,Y0-20,WW+40,HH+40,14);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=3;line(X0,Y0+HH,X0+WW,Y0+HH);line(X0,Y0,X0,Y0+HH);
  [0,50,100].forEach(r=>text(r+'%',X0-16,ry(r),{a:'right',s:24,w:800,c:C.dim}));
  [[0,'0일'],[365,'1년'],[730,'2년'],[1095,'3년'],[1460,'4년'],[1825,'5년'],[2190,'6년']].forEach(([d,l])=>text(l,dx(d),Y0+HH+30,{s:22,w:800,c:C.dim}));
  const kk=E.out(Math.min(1,Math.max(0,k)));if(kk<=0)return;ctx.save();ctx.beginPath();ctx.rect(X0,Y0-10,WW*kk,HH+20);ctx.clip();
  ctx.strokeStyle=CY;ctx.lineWidth=7;ctx.beginPath();let prev=0;RATE4.forEach(([u,r],i)=>{if(i===0)ctx.moveTo(dx(0),ry(r));else ctx.lineTo(dx(prev),ry(r));ctx.lineTo(dx(Math.min(u,DMAX)),ry(r));prev=u;});ctx.stroke();ctx.restore();
  (o.marks||[]).forEach(([d,col,a,lab])=>{if(a<=0)return;const r=rate4(d);ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=col;ctx.setLineDash([10,8]);ctx.lineWidth=3;line(dx(d),Y0+HH,dx(d),ry(r));ctx.setLineDash([]);
    ctx.fillStyle=col;ctx.beginPath();ctx.arc(dx(d),ry(r),14,0,7);ctx.fill();ctx.restore();text(lab||r+'%',dx(d)+(o.labR&&o.labR.includes(d)?24:0),ry(r)-40,{f:'D',s:36,c:col,alpha:a,a:o.labR&&o.labR.includes(d)?'left':'center'});});}
/* 날짜 줄 (시계) */
function clock64(x,y,w,a,lab0,lab1,mid,col,k){group(x,y,1,0,a,()=>{ctx.fillStyle='rgba(255,255,255,.1)';rr(-w/2,-14,w,28,14);ctx.fill();hbar64(-w/2,-14,w,28,col,k);
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-w/2,0,18,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(w/2,0,18,0,7);ctx.fill();
  text(lab0,-w/2,-50,{f:'D',s:30,max:420});text(lab1,w/2,-50,{f:'D',s:30,c:col,max:420});text(mid,0,58,{f:'D',s:44,c:col,max:w});});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),o2=L('o2'),q0=K('o2',0),q1=K('o2',1);
      text('1만 5,000원 받고 맡은 코트 한 벌',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      coat64(520,520,1.25,{col:'#c9a27a',bag:true,tag:'세탁 15,000',alpha:P(a,0,.3)});
      if(o2<0){if(T>FR('o1',.55))text('잃어버리면 얼마?',1340,500,{f:'D',s:70,c:'#fff',alpha:P(T,FR('o1',.55),.3)});}
      else{pill('산 지 2주 · 59만 5,000원 코트',1340,300,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(o2,0,.3)});
        group(1340,500,q0>=0?E.back(P(q0,0,.4))+.001:1,0,1,()=>{panel(-330,-100,660,200,{bg:'rgba(40,10,10,1)',bd:CRED});text(q0>=0?'56만 5,250원':'?',0,6,{f:'D',s:q0>=0?84:100,c:q0>=0?CRED:C.gold});});
        if(q1>=0)stampBox('요금의 37배',1340,700,P(q1,0,.1)*2,{s:56,c:C.gold,bg:'rgba(40,30,0,.95)'});}
      srcLine('예시 계산 (python3) — 595,000 × 95% = 565,250 · 나누기 15,000 = 37.7배 · 배상비율표 내용연수 4년 줄 0~57일 95% (생활법령 · 소비자분쟁해결기준) · 코트 요금은 예시');
    }else if(T<CT('o4')){
      const o3=L('o3'),q=K('o3',0);
      text('영수증이 없으면',960,160,{f:'D',s:58,c:C.gold,alpha:P(o3,0,.3)});
      receipt64(480,500,.85,{rows:[['구입가','?'],['구입일','?']],alpha:P(o3,0,.3)});
      if(T>FR('o3',.25)){ctx.save();ctx.globalAlpha*=P(T,FR('o3',.25),.3);ctx.strokeStyle=CRED;ctx.lineWidth=14;line(300,380,660,620);line(660,380,300,620);ctx.restore();}
      group(1300,480,q>=0?E.back(P(q,0,.4))+.001:1,0,1,()=>{panel(-420,-150,840,300,{bg:'rgba(6,13,32,1)',bd:CY});text('세탁 요금 × 20',0,-60,{f:'D',s:56,c:q>=0?CY:'#fff'});text(q>=0?'= 30만 원':'?',0,60,{f:'D',s:80,c:q>=0?'#fff':C.gold});});
      srcLine('세탁업 표준약관 제7조④ — 고객이 품명 · 구입가격 · 구입일을 입증하지 못해 배상액 산정이 불가능하면 세탁요금의 20배 (생활법령 안내) · 15,000 × 20 = 300,000');
    }else if(T<CT('o5')){
      const o4=L('o4'),q0=K('o4',0),q1=K('o4',1);
      text('한 벌 더 남는 돈 9,000원으로 메우면',960,160,{f:'D',s:56,c:C.gold,alpha:P(o4,0,.3)});
      text('요금 20배 · 30만',520,280,{f:'D',s:40,alpha:P(o4,0,.3)});text('새 코트 95% · 56만 5,250',1400,280,{f:'D',s:40,alpha:P(o4,.2,.3)});
      shirtGrid64(330,360,34,8,52,q0,{d:.02});shirtGrid64(1180,360,63,9,52,q1,{d:.012});
      if(q0>=0)text('34벌',520,700,{f:'D',s:80,c:CRED,alpha:P(q0,.6,.3)});if(q1>=0)text('63벌',1400,770,{f:'D',s:80,c:CRED,alpha:P(q1,.8,.3)});
      srcLine('예시 계산 — 300,000 나누기 9,000 = 33.3 → 34벌 · 565,250 나누기 9,000 = 62.8 → 63벌 · 한 벌 더 남는 돈 = 요금 12,000 − 재료 3,000 (예시)');
    }else if(T<CT('o6')){
      const o5=L('o5');
      text('인수증 한 장은 누구 편?',960,170,{f:'D',s:62,c:C.gold,alpha:P(o5,0,.3)});
      receipt64(960,500,.9,{alpha:P(o5,0,.3)});
      text('세탁소 편?',430,480,{f:'D',s:60,c:CBL,alpha:P(o5,.3,.3)});text('손님 편?',1490,480,{f:'D',s:60,c:CORG,alpha:P(o5,.6,.3)});
      if(T>FR('o5',.6))pill('4장에서',960,820,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.6),.3)});
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('옷을 맡기기 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['한 벌의 몫','20배 기준','배상비율표','걸린 남의 옷','숨은 보험료'].forEach((s,i)=>pill(s,260+i*350,320,{s:30,bg:i===1?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['배상 기준 = 생활법령 · 소비자원 사례','가게 숫자 = 예시','창업 권유 아님'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,i===0?470:i===1?1060:1500,790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('동네 세탁소 배상 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('20배 · 95% · 50% · 서른네 벌 · 9,000만 원 · 300원',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    shop64(520,640,.95,{alpha:P(a,.1,.3)});
    [0,1,2].forEach(i=>coat64(960+i*150,640,.6,{col:COATC[i*2],bag:true,alpha:P(a,.2+i*.08,.3)}));
    drawMascot(1640,660,.6,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 예시 세탁소 ── */
  shop:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5');
    if(s2<0){
      text('예시 세탁소 · 부부가 하는 동네 가게',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop64(460,520,1.2,{alpha:P(a,0,.3)});
      const q0=K('s1',0);shirtGrid64(940,300,40,10,72,q0,{d:.015});
      text(q0>=0?'하루 40벌 · 한 달 25일 = 1,000벌':'하루 ?벌',1270,690,{f:'D',s:46,c:q0>=0?'#fff':C.gold,alpha:P(a,0,.3),max:900});
      srcLine('예시 가정 — 하루 40벌 · 한 달 25일 영업 = 1,000벌');
      return;}
    if(s3<0){
      text('서울 평균 세탁료 (신사복 상하 드라이 + 다림질)',960,160,{f:'D',s:50,c:C.gold,alpha:P(s2,0,.3),max:1800});
      const vals=[['2024.7',9538],['2025.7',10077],['2026.7',11692]],q=K('s2',0);
      vals.forEach(([l,v],i)=>{const x=600+i*360,kk=P(s2,i*.4,.6);vbar64(x,760,180,v/11692*420,i===2?CY:CGRY,kk);text(l,x,800,{f:'D',s:32,c:C.dim});
        if(kk>.5)text(fmt64(v)+'원',x,760-v/11692*420-34,{f:'D',s:38,c:i===2?CY:'#fff',alpha:P(s2,i*.4+.3,.3)});});
      if(T>FR('s2',.6))stampBox('2년 +22.6%',1560,330,P(T,FR('s2',.6),.1)*2,{s:48,c:C.gold,bg:'rgba(40,30,0,.95)'});
      srcLine('한국경제 2026.9.27 — 소비자24 개인서비스요금, 서울 평균 세탁료 2024.7 9,538원 · 2025.7 1만 77원 · 2026.7 1만 1,692원 (2년 +2,154원, 22.6%)');
      return;}
    text(s5<0?'예시 가게 · 한 벌과 한 달':'한 달에 남는 돈은?',960,160,{f:'D',s:56,c:C.gold,alpha:P(s3,0,.3)});
    {const X0=260,WW=1400,q=K('s3',0),k0=K('s4',0),k1=K('s4',1);
      text('한 벌',X0-30,330,{a:'right',f:'D',s:38});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,290,WW,90,12);ctx.fill();
      hbar64(X0,290,WW,90,CGRN,q>=0?P(q,0,.6):0);if(q>=0)text('1만 2,000원',X0+WW,262,{a:'right',f:'D',s:40,c:'#fff',alpha:P(q,.3,.3)});
      if(k0>=0){hbar64(X0,290,WW*3000/12000,90,CRED,P(k0,0,.5));text('재료 3,000',X0+20,336,{a:'left',f:'D',s:36,alpha:P(k0,.3,.3)});
        text('용제 · 비닐 · 옷걸이 · 전기 · 가스',X0+WW*.125,430,{f:'D',s:30,c:CRED,alpha:P(k0,.4,.3),max:600});}
      text('한 달',X0-30,580,{a:'right',f:'D',s:38,alpha:P(s3,.3,.3)});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,540,WW,90,12);ctx.fill();
      hbar64(X0,540,WW,90,CGRN,q>=0?P(q,.4,.6):0);if(q>=0)text('매출 1,200만 원',X0+WW,512,{a:'right',f:'D',s:40,c:'#fff',alpha:P(q,.7,.3)});
      if(k0>=0){hbar64(X0,540,WW*.25,90,CRED,P(k0,.3,.5));text('재료 300만',X0+20,586,{a:'left',f:'D',s:34,alpha:P(k0,.6,.3)});}
      if(k1>=0){ctx.fillStyle=CORG;rr(X0+WW*.25,540,WW*(4/12)*E.out(P(k1,0,.5)),90,0);ctx.fill();text('고정비 400만',X0+WW*(.25+1/6),586,{f:'D',s:34,alpha:P(k1,.3,.3)});
        text('월세 · 기계 할부 · 다림질 알바',X0+WW*(.25+1/6),680,{f:'D',s:30,c:CORG,alpha:P(k1,.4,.3),max:700});}
      if(s5>=0)text('?',X0+WW*(7/12)+WW*(5/24),586,{f:'D',s:70,c:C.ink,alpha:P(s5,0,.3)});}
    srcLine('예시 가정 — 한 벌 평균 1만 2,000원(서울 평균 1만 1,692원 근처) · 재료 한 벌 3,000원 · 고정비 한 달 400만 원 · 사장님 부부 인건비는 남는 돈 안에');
  }},
  /* ── 계산기 ── */
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='1,200 − 300 − 400 =';bigS='500만';}
    else if(typed){const parts=typed.split('−');bigS=parts[parts.length-1]||'0';if(parts.length>1)small=parts.slice(0,-1).join(' − ')+' −';}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('매출 − 재료 − 고정비 (만 원)',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4'),c5=L('c5');
    if(c2>=0){const q=K('c2',0);rowBox(1320,310,980,'한 달 남는 돈',q>=0?'500만 원':'?',q>=0?CGRN:C.gold,{vs:54,h:110,alpha:P(c2,0,.3)});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,440,980,'한 벌 평균',q>=0?'5,000원':'?',q>=0?CGRN:C.gold,{vs:50,alpha:P(c3,0,.3)});}
    if(c4>=0){const q=K('c4',0);rowBox(1320,570,980,'한 벌 더 (요금 − 재료)',q>=0?'9,000원':'?',q>=0?CY:C.gold,{vs:54,h:110,alpha:P(c4,0,.3)});}
    if(c5>=0)stampBox('오늘의 자 = 9,000원',1320,740,P(c5,.5,.1)*2,{s:56,c:C.gold,bg:'rgba(40,30,0,.95)'});
    if(c4<0)text('예시 계산 (python3): 12,000,000 − 3,000,000 − 4,000,000 = 5,000,000 · 나누기 1,000벌 = 5,000 · 12,000 − 3,000 = 9,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 코트 한 벌의 값 ── */
  lose:{draw(){
    const a=L('l1'),l2=L('l2'),l3=L('l3'),l4=L('l4'),l5=L('l5'),l6=L('l6');
    if(l3<0){
      text('세탁업 표준약관 · 손해배상은 이렇게',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
      group(960,330,1,0,P(a,0,.3),()=>{panel(-560,-90,1120,180,{bg:'rgba(6,13,32,1)',bd:CGRN});text('구입 가격 × 배상 비율',0,6,{f:'D',s:66,c:K('l1',0)>=0?CGRN:'#fff'});});
      if(l2>=0){ctx.strokeStyle=CRED;ctx.lineWidth=6;line(960,430,960,520);
        group(960,640,1,0,P(l2,0,.3),()=>{panel(-560,-110,1120,220,{bg:'rgba(40,10,10,1)',bd:CRED});text('품명 · 산 값 · 산 날을 증명 못 하면',0,-45,{f:'D',s:40,c:'#fff',max:1060});
          text(K('l2',0)>=0?'세탁 요금 × 20':'?',0,50,{f:'D',s:66,c:K('l2',0)>=0?CRED:C.gold});});}
      srcLine('세탁업 표준약관 제7조① 구입가격 × 배상비율 · 제7조④ 입증 못 하면 세탁요금의 20배 (찾기 쉬운 생활법령정보 \'세탁소 영업자 및 고객의 의무\')');
      return;}
    if(l5<0){
      text(l4<0?'1만 5,000원짜리 코트 세탁':'30만 원을 메우려면',960,160,{f:'D',s:56,c:C.gold,alpha:P(l3,0,.3)});
      coat64(330,500,1.05,{col:'#c9a27a',bag:true,tag:'세탁 15,000'});
      {const q=K('l3',0);group(330,800,1,0,1,()=>text(q>=0?'× 20 = 30만 원':'× 20 = ?',0,0,{f:'D',s:54,c:q>=0?CRED:C.gold}));}
      if(l4>=0){const q=K('l4',0);shirtGrid64(720,280,34,10,82,q>=0?q:-1,{d:.02});
        if(q>=0){text('서른네 벌',1130,640,{f:'D',s:70,c:CRED,alpha:P(q,.7,.3)});
          const X0=720,WW=1000;ctx.fillStyle='rgba(255,255,255,.1)';rr(X0,700,WW,50,10);ctx.fill();hbar64(X0,700,WW*34/40,50,CRED,P(T,FR('l4',.6),.6));
          if(T>FR('l4',.6))text('하루 40벌 중 34벌',X0+WW/2,790,{f:'D',s:36,alpha:P(T,FR('l4',.6),.3)});}}
      srcLine('예시 계산 (python3) — 15,000 × 20 = 300,000 · 나누기 9,000 = 33.3 → 34벌 · 하루 40벌 (예시 가게)');
      return;}
    text('20배는 옷 값이 아니라 요금에',960,160,{f:'D',s:56,c:C.gold,alpha:P(l5,0,.3)});
    coat64(560,470,.95,{col:'#a7b3c9',tag:'5만 원 코트',alpha:P(l5,0,.3)});coat64(1360,470,.95,{col:'#2b2f3a',tag:'200만 원 코트',alpha:P(l5,.3,.3)});
    {const q=K('l5',0);[560,1360].forEach((x,i)=>{if(q>=0)pill('요금 1만 5,000 × 20 = 30만',x,740,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(q,i*.3,.3)});});}
    if(l6>=0){if(T<FR('l6',.55))pill('표준약관 = 권고 기준 · 당사자 계약이 먼저',960,830,{s:30,bg:'rgba(255,255,255,.95)',alpha:P(l6,0,.3)});
      else stampBox('계약에 없을 때 꺼내는 자',960,470,P(T,FR('l6',.55),.1)*2,{s:52,c:C.gold,bg:'rgba(40,30,0,.95)'});}
    if(l6<0)srcLine('제7조④는 품명 · 구입가격 · 구입일을 입증하지 못할 때 · 코트 값 5만 / 200만은 예시 (요금이 같으면 20배도 같다)');
    else srcLine('생활법령 안내 — 표준약관은 권고사항(가이드라인)으로 구속력이 없고, 당사자 간 계약이 우선');
  }},
  /* ── 날짜가 정하는 비율 ── */
  rate:{draw(){
    const a=L('r1'),r2=L('r2'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6'),r7=L('r7'),r8=L('r8');
    if(r7>=0){
      text('양복 상하 = 한 벌',960,160,{f:'D',s:56,c:C.gold,alpha:P(r7,0,.3)});
      const q=K('r7',0);suit64(760,440,1.1,{bot:q>=0?.3+.7*(1-P(q,0,.4)):1});
      group(1300,330,1,0,P(r7,.2,.3),()=>{panel(-300,-70,600,140,{bg:'rgba(6,13,32,1)',bd:CBL});text('상의 65%',0,6,{f:'D',s:56,c:CBL});});
      group(1300,560,1,0,P(r7,.5,.3),()=>{panel(-300,-70,600,140,{bg:'rgba(6,13,32,1)',bd:CRED});text(q>=0?'바지만 = 35%':'하의 35%',0,6,{f:'D',s:56,c:CRED});});
      if(r8>=0){const k=KE('r8',.7);if(k>=0)stampBox('산 값과 산 날이 적힌 종이',1300,770,k,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});}
      srcLine('소비자분쟁해결기준(세탁업) Set 의류 — 상하의 한 세트면 상의 65% · 하의 35% · 1벌 중 일부만 맡겼으면 그 일부만 배상 (생활법령 안내)');
      return;}
    text(r2<0?'배상비율표 · 내용연수 4년인 옷':'59만 5,000원 코트 · 날짜가 비율을 정한다',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=170,Y0=280,WW=920,HH=440;
    const m3=K('r3',0),m5=K('r5',0),m6=K('r6',0);
    rateChart64(X0,Y0,WW,HH,P(a,.3,2),{labR:[14,1825],marks:[[665,CY,m3>=0?P(m3,0,.3):0,'50%'],[14,CRED,m5>=0?P(m5,0,.3):0,'95%'],[1825,CGRN,m6>=0?P(m6,0,.3):0,'20%']]});
    if(r2<0){text('산 날부터 맡긴 날까지',X0+WW/2,Y0+HH+80,{f:'D',s:34,c:C.dim,alpha:P(a,.6,.3)});
      group(1470,500,1,0,P(a,.8,.3),()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:C.gold});text('내용연수 1 ~ 6년',0,-120,{f:'D',s:40});text('사용 일수 칸마다',0,-40,{f:'D',s:40});text('95% → 10%',0,70,{f:'D',s:70,c:CY});});}
    else{if(r3<0)coat64(1300,450,.8,{col:'#c9a27a',alpha:P(r2,0,.3)});
      if(r3<0&&T>FR('r2',.5)){ctx.save();ctx.globalAlpha*=P(T,FR('r2',.5),.3);ctx.strokeStyle=CRED;ctx.lineWidth=6;arr64(1160,450,1210,CRED,6);arr64(1440,450,1390,CRED,6);ctx.restore();text('세탁 뒤 줄어듦',1300,690,{f:'D',s:36,c:CRED,alpha:P(T,FR('r2',.5),.3)});}
      const rows=[['r3',m3,'665일 · 50%','29만 7,500원',CY,'34벌'],['r5',m5,'2주 · 95%','56만 5,250원',CRED,'63벌'],['r6',m6,'5년 · 20%','11만 9,000원',CGRN,'14벌']];
      rows.forEach(([id,q,l,v,col,nn],i)=>{if(L(id)<0)return;const y=300+i*150;group(1500,y,1,0,P(L(id),0,.3),()=>{panel(-360,-62,720,124,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-330,-20,{a:'left',f:'D',s:32,max:340});text(q>=0?v:'?',330,-20,{a:'right',f:'D',s:40,c:col,max:360});
        if(q>=0)text('한 벌 9,000원으로 '+nn,330,32,{a:'right',f:'D',s:28,c:C.dim,alpha:P(q,.5,.3),max:600});});});
      if(r4>=0&&r5<0){const q=K('r4',0);group(1500,620,1,0,P(r4,0,.3),()=>{panel(-360,-90,720,180,{bg:'rgba(40,30,0,1)',bd:CY});text('20배 기준 30만 원',0,-36,{f:'D',s:38});text(q>=0?'둘 다 서른네 벌':'?',0,38,{f:'D',s:50,c:CY});});}
    }
    srcLine(r2<0?'소비자분쟁해결기준 세탁업 배상비율표 — 내용연수 4년: 0~57일 95% · 58~177 80% · … · 538~717 50% · … · 1,461~2,190 20% · 2,191~ 10% (생활법령 안내)'
      :'소비자원 피해구제 사례 — 595,000원 코트 · 내용연수 4년 · 약 665일 → 50% 297,500원 · 예시: 2주(14일) 95% 565,250 · 5년(1,825일) 20% 119,000 (python3)');
  }},
  /* ── 인수증은 누구 편인가 ── */
  receipt:{draw(){
    const a=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5'),p6=L('p6'),p7=L('p7'),p8=L('p8');
    if(p3<0){
      text(p2<0?'인수증 한 장은 누구 편?':'배상액 = 인수증에 적힌 대로',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const q=K('p2',0);receipt64(960,500,1,{hi:q>=0?[0,2,4]:[],alpha:P(a,0,.3)});
      text('세탁소',380,480,{f:'D',s:56,c:CBL,alpha:P(a,.3,.3)});text('손님',1540,480,{f:'D',s:56,c:CORG,alpha:P(a,.3,.3)});
      if(p2>=0&&T>FR('p2',.55))pill('적힌 내용과 다르다는 증명은 세탁소가',960,840,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('p2',.55),.3)});
      srcLine('세탁업 표준약관 제7조② — 손해배상액 산정기준은 인수증에 기재된 바에 따른다 · 세탁소가 품명 · 구입가격 · 구입일이 다름을 증명하면 그에 따른다');
      return;}
    if(p5<0){
      text(p4<0?'인수증을 안 쓰면 세탁소가 유리?':'안 쓰면 · 손님이 증명하는 내용으로',960,160,{f:'D',s:56,c:C.gold,alpha:P(p3,0,.3),max:1800});
      receipt64(500,500,.85,{cross:p4>=0,alpha:P(p3,0,.3)});
      if(p4>=0){const q=K('p4',0);arr64(760,500,1000,CORG,10);
        group(1400,500,1,0,P(p4,.2,.3),()=>{panel(-380,-200,760,400,{bg:'rgba(6,13,32,1)',bd:CORG});text('손님이 증명하는 내용',0,-120,{f:'D',s:44,c:q>=0?CORG:'#fff'});
          [['영수증','🧾'],['카드 내역','💳'],['산 날','📅']].forEach(([l,e],i)=>{emoji(e,-240+i*240,10,80);text(l,-240+i*240,110,{f:'D',s:32});});});}
      else if(T>FR('p3',.6))text('아닙니다',1380,500,{f:'D',s:90,c:CRED,alpha:P(T,FR('p3',.6),.3)});
      srcLine('세탁업 표준약관 제7조③ — 세탁소가 인수증의 기재사항을 누락했거나 인수증을 교부하지 않으면 고객이 입증하는 내용(품명 · 구입가격 · 구입일 등)을 기준으로 한다');
      return;}
    if(p7<0){
      text(p6<0?'맡을 때 흠 확인 = 세탁소 몫':'소비자원 사례 · 물든 바지',960,160,{f:'D',s:56,c:C.gold,alpha:P(p5,0,.3)});
      if(p6<0)coat64(520,500,1.1,{col:'#a7b3c9',stain:true});
      else{suit64(520,180,1.1,{top:0});group(520,180,1.1,0,1,()=>{ctx.fillStyle='rgba(200,80,220,.75)';ctx.beginPath();ctx.ellipse(-45,220,26,40,.2,0,7);ctx.fill();});}
      if(p6<0){group(700,560,1,0,P(p5,.3,.3),()=>{ctx.strokeStyle='#fff';ctx.lineWidth=10;ctx.beginPath();ctx.arc(-110,0,60,0,7);ctx.stroke();line(-68,42,-20,90);});
        const q=K('p5',0);group(1350,480,1,0,P(p5,.2,.3),()=>{panel(-400,-130,800,260,{bg:'rgba(40,10,10,1)',bd:CRED});text('확인을 게을리해 생긴 피해',0,-40,{f:'D',s:42,max:760});text(q>=0?'세탁소 책임':'?',0,55,{f:'D',s:66,c:q>=0?CRED:C.gold});});}
      else{quote64(1350,360,760,['"맡을 때부터','물들어 있었어요"'],{alpha:P(p6,0,.3),s:44});
        if(T>FR('p6',.45)){ctx.save();ctx.globalAlpha*=P(T,FR('p6',.45),.3);ctx.strokeStyle=CRED;ctx.lineWidth=14;line(1030,250,1670,480);ctx.restore();
          pill('인수 때 확인 안 함 → 세탁소가 배상',1350,700,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('p6',.55),.3)});}}
      srcLine('세탁업 표준약관 제3조① — 인수할 때 탈색 · 손상 · 변형 · 수축 · 오점 등 하자를 확인해야 하고, 게을리해 생긴 피해는 세탁소 책임 · 소비자원 사례(이염 바지) (생활법령 안내)');
      return;}
    text(p8<0?'찾을 때 · 이상 없음 서명':'인수증은 누구 편?',960,160,{f:'D',s:56,c:C.gold,alpha:P(p7,0,.3)});
    receipt64(640,500,.95,{sign:true,hi:[5]});
    if(p8<0){group(1350,450,1,0,P(p7,.3,.3),()=>{panel(-380,-150,760,300,{bg:'rgba(6,30,18,1)',bd:CGRN});text('하자 책임 면함',0,-50,{f:'D',s:56,c:CGRN});text('고의 · 과실이 증명되면 예외',0,50,{f:'D',s:38,max:720});});}
    else{const k=KE('p8',.7);text('세탁소 편 + 손님 편',1350,380,{f:'D',s:52,alpha:P(p8,0,.3)});if(k>=0)stampBox('다툴 숫자를 미리 적는 종이',1300,600,k,{s:48,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('세탁업 표준약관 제10조① — 회수 때 이상 없다는 확인서(인수증 날인 · 기명으로 대신)를 주면 하자 책임을 지지 않는다 · 고의 · 과실을 입증하면 면책 안 됨');
  }},
  /* ── 가게에 걸린 남의 옷 ── */
  rack:{draw(){
    const a=L('w1'),w2=L('w2'),w3=L('w3'),w4=L('w4'),w5=L('w5'),w6=L('w6');
    if(w4<0){
      text(w2<0?'가게 안 · 걸린 옷 300벌':'걸린 옷의 산 값',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const q=K('w1',0);for(let r=0;r<3;r++)rack64(620,270+r*170,980,25,1,{k:q>=0?P(q,r*.3,.8):0,seed:r,alpha:P(a,0,.3)});
      if(q>=0)text('× 4 = 300벌',620,800,{f:'D',s:40,c:C.dim,alpha:P(q,.9,.3)});
      if(w2>=0){const q2=K('w2',0);group(1500,380,1,0,P(w2,0,.3),()=>{panel(-300,-110,600,220,{bg:'rgba(40,10,10,1)',bd:CRED});text('300벌 × 30만',0,-50,{f:'D',s:40});text(q2>=0?'9,000만 원':'?',0,40,{f:'D',s:66,c:q2>=0?CRED:C.gold});});
        if(T>FR('w2',.55)){const X0=1220,k=P(T,FR('w2',.55),.6);ctx.fillStyle=CGRY;rr(X0,560,560/7.5*E.out(k),46,8);ctx.fill();text('매출 1,200만',X0,535,{a:'left',f:'D',s:28,c:C.dim});
          ctx.fillStyle=CRED;rr(X0,640,560*E.out(k),46,8);ctx.fill();text('남의 옷 9,000만 = 7.5배',X0,725,{a:'left',f:'D',s:30,c:CRED,max:600});}}
      if(w3>=0){const k=KE('w3',.6);if(k>=0)stampBox('가장 비싼 물건 = 남의 옷',960,470,k,{s:56,c:C.gold,bg:'rgba(40,30,0,1)'});}
      srcLine('예시 가정 — 걸린 옷 300벌 · 한 벌 산 값 평균 30만 원 → 9,000만 원 · 나누기 매출 1,200만 = 7.5배 (python3)');
      return;}
    text('맡은 책임에 붙은 시계',960,160,{f:'D',s:56,c:C.gold,alpha:P(w4,0,.3)});
    rack64(960,250,1500,30,.7,{seed:2,alpha:.5});
    {const k0=K('w4',0),k1=K('w4',1);
      clock64(960,420,1300,P(w4,0,.3),'찾아가라고 알린 날','+ 30일',k0>=0?'30일':'?',CBL,k0>=0?P(k0,0,.8):0);
      clock64(960,600,1300,P(w4,.3,.3),'완성 예정일 다음 날','+ 3개월',k1>=0?'3개월':'?',CORG,k1>=0?P(k1,0,.8):0);
      if(T>FR('w4',.75)&&w5<0)pill('지나도 안 찾아가면 → 하자 · 늦어진 데 대한 배상 책임 없음',960,800,{s:30,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('w4',.75),.3)});}
    if(w5>=0&&w6<0){const q=K('w5',0);clock64(960,760,1300,P(w5,0,.3),'옷을 받은 날','+ 6개월',q>=0?'6개월 안에 말하기':'?',CGRN,q>=0?P(q,0,.8):0);}
    if(w6>=0){const k=KE('w6',.7);if(k>=0)stampBox('그날까지 = 지켜야 할 남의 돈',960,780,k,{s:50,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('세탁업 표준약관 제10조② 회수 통지 도달일부터 30일 · 완성예정일 다음 날부터 3개월 회수 안 하면 하자 · 지체 배상 책임 없음 · 제10조③ 인도받은 날부터 6개월 안에 청구');
  }},
  /* ── 사고는 언제 몰리나 (어두운 장) ── */
  season:{draw(){
    const a=L('m1'),m2=L('m2'),m3=L('m3'),m4=L('m4'),m5=L('m5'),m6=L('m6');
    if(m2<0){
      text('최근 3년 · 소비자원 세탁 피해 구제 신청',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
      const q=K('m1',0);group(960,450,q>=0?E.back(P(q,0,.4))+.001:1,0,1,()=>{text(q>=0?'4,855건':'?',0,0,{f:'D',s:200,c:q>=0?'#fff':C.gold,glow:'rgba(255,197,49,.35)'});});
      if(q>=0)text('한 달 평균 약 135건',960,660,{f:'D',s:44,c:C.dim,alpha:P(q,.6,.3)});
      srcLine('일요시사 2025.5.13 (한국소비자원 발표) — 최근 3년간 세탁 서비스 피해 구제 신청 4,855건 · 나누기 36달 = 134.9건 (python3)');
      return;}
    if(m4<0){
      text('달별 신청 (3년 합계)',960,160,{f:'D',s:56,c:C.gold,alpha:P(m2,0,.3)});
      const bars=[['4월',401,CGRY],['5월',569,CRED],['6월',507,CORG],['평균 달',405,CBL]];
      bars.forEach(([l,v,col],i)=>{const x=480+i*320,kk=P(m2,i*.3,.6),h=v/569*430;vbar64(x,770,200,h,col,kk);text(l,x,810,{f:'D',s:36});
        if(kk>.4)text(fmt64(v)+'건',x,770-h-34,{f:'D',s:42,c:col===CGRY?'#fff':col,alpha:P(m2,i*.3+.3,.3)});
        if(i===1&&m2>=0&&K('m2',0)>=0)coat64(x,770-h/2,.45,{col:'#c9a27a',bag:true,alpha:P(K('m2',0),0,.3)});});
      if(K('m2',0)>=0&&m3<0)pill('한 해로 치면 5월 약 190건 = 평균 달의 1.4배',960,280,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(K('m2',0),0,.3)});
      if(m3>=0){const q=K('m3',0);if(q>=0)stampBox('4월보다 +41.9%',960,280,P(q,0,.1)*2,{s:50,c:C.gold,bg:'rgba(40,30,0,.95)'});}
      srcLine('일요시사 2025.5.13 — 5월 569건(11.7%) · 6월 507건(10.5%) · 4월 401건 · 5월은 4월보다 41.9% 증가 · 평균 달 = 4,855 나누기 12 = 405건(3년 합계, python3)');
      return;}
    text(m5<0&&m6<0?'어떤 피해였나 (4,855건 중)':m6<0?'매출과 위험이 같은 달에':'책임은 누구에게',960,160,{f:'D',s:56,c:C.gold,alpha:P(m4,0,.3)});
    if(m6<0){const rows=[['외관 훼손',21.2],['색상 변화',17.6],['얼룩',16.8],['형태 변화',14.7],['분실',4.5]],q=K('m4',0),X0=520,WW=1000;
      rows.forEach(([l,v],i)=>{const y=270+i*105,kk=P(m4,i*.25,.6);text(l,X0-30,y+30,{a:'right',f:'D',s:38});hbar64(X0,y,WW*v/21.2,60,i===0?CRED:i===4?CORG:CGRY,kk);
        if(kk>.5)text(v+'%',X0+WW*v/21.2+20,y+30,{a:'left',f:'D',s:38,c:i===0?CRED:'#fff',alpha:P(m4,i*.25+.3,.3)});});
      if(T>FR('m4',.7))text('220건',X0+WW*4.5/21.2+160,270+4*105+30,{a:'left',f:'D',s:38,c:CORG,alpha:P(T,FR('m4',.7),.3)});
      if(m5>=0){const k=KE('m5',.7);ctx.fillStyle=`rgba(6,13,32,${.75*P(m5,0,.3)})`;ctx.fillRect(0,200,1920,640);
        [0,1,2,3].forEach(i=>coat64(560+i*270,470,.6,{col:COATC[i*2],bag:true,alpha:P(m5,i*.15,.3)}));if(k>=0)stampBox('바쁜 달 = 비싼 옷이 걸린 달',960,720,k,{s:50,c:C.gold,bg:'rgba(40,30,0,1)'});}}
    else{[['제품 불량',CPU],['옷의 수명',CGRY],['손님 취급 부주의',CBL],['세탁 과실',CRED]].forEach(([l,col],i)=>pill(l,360+i*400,420,{s:38,bg:col,alpha:P(m6,i*.35,.3)}));
      if(T>FR('m6',.6))group(960,620,1,0,P(T,FR('m6',.6),.3),()=>{panel(-520,-70,1040,140,{bg:'rgba(6,13,32,1)',bd:C.gold});text('심의 기구에서 책임을 가린다',0,6,{f:'D',s:50,c:C.gold});});}
    srcLine('일요시사 2025.5.13 — 외관 훼손 21.2%(1,028건) · 색상 변화 17.6% · 얼룩 16.8% · 형태 변화 14.7% · 분실 4.5%(220건) · 원인은 세탁 과실 · 제품 불량 · 수명 · 취급 부주의 (섬유제품심의위원회)');
  }},
  /* ── 한 벌에 숨은 보험료 ── */
  insure:{draw(){
    const a=L('i1'),i2=L('i2'),i3=L('i3'),i4=L('i4'),i5=L('i5'),i6=L('i6');
    if(i3<0){
      text('예시 가게 장부에 넣으면',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const X0=260,WW=1400;text('한 달 남는 돈 500만',X0,300,{a:'left',f:'D',s:40,alpha:P(a,0,.3)});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,340,WW,110,12);ctx.fill();hbar64(X0,340,WW,110,CGRN,P(a,.2,.6));
      const q=K('i1',0);if(q>=0){coat64(1500,650,.55,{col:'#7a2f3a',bag:true,alpha:P(q,0,.3)});text('사고 한 건 · 평균 30만 원',1000,650,{f:'D',s:46,c:CRED,alpha:P(q,.2,.3)});}
      if(i2>=0){const q2=K('i2',0);ctx.fillStyle=CRED;rr(X0+WW*.94,340,WW*.06*E.out(q2>=0?P(q2,0,.5):0),110,0);ctx.fill();if(q2>=0)stampBox('6%',X0+WW*.97,500,P(q2,0,.1)*2,{s:60,c:CRED,bg:'rgba(40,10,10,.95)'});}
      srcLine('예시 가정 — 배상 사고 한 달 1건 · 평균 30만 원 · 300,000 나누기 5,000,000 = 6% (python3)');
      return;}
    if(i5<0){
      text('세탁 요금 한 벌 안에',960,160,{f:'D',s:56,c:C.gold,alpha:P(i3,0,.3)});
      const X0=260,WW=1400,q=K('i3',0);ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,300,WW,120,12);ctx.fill();
      hbar64(X0,300,WW*.25,120,CRED,P(i3,0,.4));text('재료 3,000',X0+WW*.125,362,{f:'D',s:36});
      ctx.fillStyle=CGRN;rr(X0+WW*.25,300,WW*.725,120,0);ctx.fill();text('나머지 8,700',X0+WW*.6,362,{f:'D',s:40,c:C.ink});
      const pw=WW*(i4>=0?.05:.025);ctx.fillStyle=CY;rr(X0+WW-pw,300,pw,120,0);ctx.fill();
      if(q>=0){arr64(X0+WW-120,520,X0+WW-pw/2,CY,6);text(i4>=0?'보험료 600원':'보험료 300원',X0+WW-150,520,{a:'right',f:'D',s:48,c:CY});}
      text('1만 2,000원',X0+WW/2,250,{f:'D',s:40,alpha:P(i3,0,.3)});
      if(i4>=0){const q4=K('i4',0);group(960,720,1,0,P(i4,0,.3),()=>{panel(-460,-80,920,160,{bg:'rgba(40,10,10,1)',bd:CRED});text(q4>=0?'한 달 두 건 = 남는 돈의 12%':'한 달 두 건 = ?',0,6,{f:'D',s:48,c:CRED,max:880});});}
      srcLine('예시 계산 — 300,000 나누기 1,000벌 = 300원 · 두 건 600,000 나누기 1,000 = 600원 · 나누기 5,000,000 = 12% (python3)');
      return;}
    text(i6<0?'세탁료가 오른 이유':'1분의 값',960,160,{f:'D',s:56,c:C.gold,alpha:P(i5,0,.3)});
    if(i6<0){const vals=[['2024.7',9538],['2026.7',11692]];vals.forEach(([l,v],i)=>{const x=560+i*420;vbar64(x,760,200,v/11692*420,i?CY:CGRY,P(i5,i*.3,.5));text(l,x,800,{f:'D',s:32,c:C.dim});text(fmt64(v)+'원',x,760-v/11692*420-34,{f:'D',s:38,c:i?CY:'#fff',alpha:P(i5,i*.3+.3,.3)});});
      pill('용제 값 (보도의 분석)',1460,380,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(i5,.3,.3)});
      const q=K('i5',0);if(q>=0)pill('+ 맡아 두는 값',1460,520,{s:40,bg:'rgba(255,197,49,.95)',alpha:P(q,0,.3)});}
    else{receipt64(560,500,.9,{hi:[0,1,4,5]});const k=KE('i6',.7);text('인수증 + 흠 같이 보기 = 1분',1320,400,{f:'D',s:46,alpha:P(i6,0,.3),max:900});if(k>=0)stampBox('친절 아니라 보험료 줄이기',1320,600,k,{s:50,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('한국경제 2026.9.27 — 서울 세탁료 2024.7 9,538원 → 2026.7 1만 1,692원 (+22.6%) · 국제 유가 급등에 따른 세탁 용제 비용 상승 때문인 것으로 분석');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('n1'),n2=L('n2'),n3=L('n3'),n4=L('n4'),n5=L('n5');
    text('가정을 바꾸면 (기준: 한 달 1건 · 30만 · 6%)',960,160,{f:'D',s:50,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=620,WW=1000,rows=[['기준 · 한 달 1건',6,CY,a,-1,'6%'],['두 달에 1건',3,CGRN,n2,K('n2',0),'3%'],['한 달 3건',18,CRED,n2,K('n2',1),'18%'],['새 코트 한 건 (56만 5,250)',11.3,CORG,n3,K('n3',0),'11.3%']];
    rows.forEach(([l,v,col,t0,q,lab],i)=>{if(t0<0)return;const y=260+i*115;text(l,X0-30,y+32,{a:'right',f:'D',s:34,alpha:P(t0,0,.3),max:560});
      ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,64,10);ctx.fill();const show=i===0||q>=0;hbar64(X0,y,WW*v/18,64,col,show?P(i===0?t0:q,0,.5):0);
      text(show?lab:'?',X0+WW*v/18+24,y+32,{a:'left',f:'D',s:40,c:show?col:C.gold,alpha:P(t0,0,.3)});});
    text('남는 돈 500만 원 중',X0+WW/2,230,{f:'D',s:26,c:C.dim,alpha:P(a,.3,.3)});
    if(n4>=0&&n5<0){const q=K('n4',0);group(960,770,1,0,P(n4,0,.3),()=>{panel(-560,-70,1120,140,{bg:'rgba(6,13,32,1)',bd:CRED});text(q>=0?'한 벌 몫 7,000원이면 30만 = 마흔세 벌':'한 벌 몫 7,000원이면 30만 = ?',0,6,{f:'D',s:44,c:q>=0?CRED:'#fff',max:1080});});}
    if(n5>=0){const k=KE('n5',.7);if(k>=0)stampBox('증명되면 = 옷 값 × 날짜',960,760,k,{s:56,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 (python3) — 150,000 · 900,000 · 565,250 나누기 5,000,000 = 3% · 18% · 11.3% · 300,000 나누기 7,000 = 42.9 → 43벌');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('옷을 맡기기 전에 볼 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','인수증','품명 · 수량 · 요금 · 완성 예정일','없으면 손님이 증명'],['q3','산 값과 산 날','영수증 · 카드 내역','있으면 20배 대신 비율'],['q4','맡을 때의 흠','같이 보고 적어 두기','안 적으면 다툼'],
      ['q5','찾아갈 날','완성 예정일 다음 날부터','3개월 안에'],['q6','6개월','옷을 받은 날부터','그 안에 말하기']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('내용연수 4년 · 40만 원 패딩 · 산 지 1년 (예시)',0,-250,{f:'D',s:40,max:1540});
      text('잃어버리면 얼마를 받을까?',0,-160,{f:'D',s:50,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('365일 → 배상비율표 358 ~ 537일 칸',0,-50,{f:'D',s:44,alpha:P(b,0,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('60%',-380,150,{f:'D',s:100,c:CY,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('24만 원',380,150,{f:'D',s:100,c:CGRN,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('동네 세탁소 배상 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      coat64(320,470,.95,{col:'#c9a27a',bag:true,tag:'세탁 15,000',alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3'),b3=L('e3b');
      const rows=[['산 값을 모르면 · 요금의 20배','30만 원',CY,b,.2],['59만 5,000원 코트 · 2주 / 665일 / 5년','56.5 / 29.8 / 11.9만',CRED,b2,.2],['한 벌 몫 9,000원으로','63 ~ 14벌',CORG,b2,3],['걸린 남의 옷 · 한 벌 보험료','9,000만 · 300원',CGRN,b3,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:30,vs:36});});
    }else{
      shop64(420,430,.9);rack64(1320,300,900,14,1,{seed:1});
      stampBox('세탁이 아니라 · 남의 옷을 맡아 두는 책임',960,770,c,{s:46,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('e5');if(e>=0&&L('e6')<0)pill('배상 기준 = 생활법령 · 소비자원 사례 · 가게 숫자 = 예시 · 권고 기준 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e6');if(f>=0&&L('e7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 세탁소에서 옷을 잃어버린 적 있나요? 인수증은?',0,4,{s:34,w:900,c:C.ink,max:1060});});
      const g=L('e7');if(g>=0){ctx.fillStyle=`rgba(6,13,32,${P(g,0,.3)})`;ctx.fillRect(0,0,W,H);calcLogo(960,420,1.3*E.back(P(g,.1,.4))+.001);text('비밀의 계산기',960,640,{f:'D',s:110,c:C.gold,alpha:P(g,.3,.3)});}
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
function fmt64(v){return Math.round(v).toLocaleString('ko-KR');}
