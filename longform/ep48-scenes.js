/* ════════════════════════════════════════════════════════════════════
   장면 (LF.48 크리스마스 케이크 계산서 — 3만 8,000원 한 판 · 팔리면 +2만 4,000 / 남으면 −1만 4,000 · 본전선 37% · 다 팔린 날이 덜 번다
   원문: 아시아경제 2026.12.7 (케이크 값 · 케이크류 물가 136.75 vs 가공식품 128.82) · ZDNet 2026.11.21 (사전예약 할인 10 ~ 23% · 예약 73% 이브·당일 · 예약 매출 +13%)
         헤럴드경제 2026.11.30 (aT 딸기 1kg 2만 3,532원 · 올해 평균 경락 5년 최저 · 출하 10일 지연)
   예시: 케이크 3만 8,000 · 재료 1만 4,000(딸기 300g 7,060 + 나머지 6,940) · 예약 없이 오는 이틀 손님 40 ~ 100명(고르게) · 26일 남은 케이크 0원
   중심 그림: 동네 빵집(상표 없음) · 딸기 케이크 · 유리 진열대 · 영수증 · 계산기 38,000 − 14,000 = 24,000 · 26일 달력 · 저울 · 굽는 판 수 언덕 · 돌아가는 손님.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['3','8','0','0','0','−','1','4','0','0','0','='];   // 38,000 − 14,000 = 24,000 (0 세기: 38 + 0 세 개 · 14 + 0 세 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const fm=v=>Math.round(v).toLocaleString('ko-KR');
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d', CPUR='#c08bff';

/* 굽는 판 수별 평균 몫 (예시: 손님 40 ~ 100명 고르게, 값 38,000 · 재료 14,000 · 남으면 0원) */
function ev48(Q,Pr=38000,Co=14000){let p=0,l=0,lo=0;for(let d=40;d<=100;d++){const s=Math.min(d,Q);p+=s*Pr-Q*Co;l+=Q-s;lo+=Math.max(0,d-Q);}return [p/61,l/61,lo/61];}

/* 딸기 생크림 케이크 (옆에서 본 모양) */
function cake48(x,y,s,o={}){group(x,y,s,o.rot??0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(0,92,170,20,0,0,7);ctx.fill();
  ctx.fillStyle='#e9edf3';ctx.beginPath();ctx.ellipse(0,80,165,26,0,0,7);ctx.fill();
  ctx.fillStyle=o.body||'#fff7ef';rr(-130,-40,260,120,14);ctx.fill();
  ctx.fillStyle='#f3d9c4';ctx.fillRect(-130,14,260,14);ctx.fillStyle='#ffb3b8';ctx.fillRect(-130,28,260,8);
  ctx.fillStyle='#fffdf9';ctx.beginPath();ctx.ellipse(0,-40,130,28,0,0,7);ctx.fill();
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2,cx=Math.cos(a)*92,cy=-40+Math.sin(a)*17;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx,cy-6,14,0,7);ctx.fill();}
  const berries=o.berries??7;for(let i=0;i<berries;i++){const a=i/berries*Math.PI*2+.3,cx=Math.cos(a)*60,cy=-46+Math.sin(a)*11;ctx.fillStyle='#e0242c';ctx.beginPath();ctx.moveTo(cx-15,cy-8);ctx.quadraticCurveTo(cx,cy+30,cx+15,cy-8);ctx.closePath();ctx.fill();ctx.fillStyle='#2f9e44';ctx.beginPath();ctx.ellipse(cx,cy-10,12,5,0,0,7);ctx.fill();}
  if(o.santa){ctx.fillStyle='#e0242c';ctx.beginPath();ctx.moveTo(-22,-56);ctx.lineTo(22,-56);ctx.lineTo(4,-112);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';rr(-26,-62,52,12,6);ctx.fill();ctx.beginPath();ctx.arc(4,-114,8,0,7);ctx.fill();}
  if(o.tag)pill(o.tag,0,o.ty??150,{s:o.ts||34,bg:o.tbg||'rgba(255,197,49,.95)'});
});}
/* 유리 진열대 (cakes 개수만큼 작은 케이크, 최대 12) */
function case48(x,y,s,n,o={}){group(x,y,s,0,o.alpha??1,()=>{const w=560,h=340;
  ctx.fillStyle='rgba(0,0,0,.3)';rr(-w/2+12,-h/2+14,w,h,16);ctx.fill();
  ctx.fillStyle='#5b3b24';rr(-w/2,h/2-60,w,60,8);ctx.fill();
  ctx.fillStyle=o.night?'rgba(150,180,220,.16)':'rgba(190,225,255,.22)';rr(-w/2,-h/2,w,h-60,14);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=5;rr(-w/2,-h/2,w,h-60,14);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-w/2+10,-h/2+120,w-20,6);ctx.fillRect(-w/2+10,-h/2+250,w-20,6);
  for(let i=0;i<Math.min(12,n);i++){const r=Math.floor(i/6),c=i%6;cake48(-w/2+58+c*89,-h/2+86+r*130,.27,{santa:o.santa});}
  if(o.label)text(o.label,0,h/2+46,{f:'D',s:o.ls||36,c:o.lc||'#fff',max:w+80});
});}
/* 동네 빵집 (상표 없음) */
function bakery48(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,165,260,18,0,0,7);ctx.fill();
  ctx.fillStyle=o.wall||'#f3e6d4';rr(-230,-120,460,285,8);ctx.fill();
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#fff4ea':'#c62f3a';ctx.beginPath();ctx.moveTo(-250+i*62.5,-120);ctx.lineTo(-187.5+i*62.5,-120);ctx.lineTo(-187.5+i*62.5,-74);ctx.arc(-218.75+i*62.5,-74,31.25,0,Math.PI);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#2b2f3a';rr(-240,-210,480,90,10);ctx.fill();text(o.sign||'동네 빵집',34,-165,{f:'D',s:48,c:'#FFC531',max:320});emoji('🍰',-160,-166,58);
  ctx.fillStyle=o.night?'#ffd77a':'#ffe9b8';rr(-200,-36,250,135,6);ctx.fill();ctx.fillStyle='#cdbfa9';rr(-210,99,270,24,4);ctx.fill();
  if(!o.empty){cake48(-140,40,.3,{});cake48(-10,40,.3,{santa:true});}
  ctx.fillStyle='#6b4a2f';rr(90,-36,105,200,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(175,70,7,0,7);ctx.fill();
  if(o.wreath){ctx.strokeStyle='#2f9e44';ctx.lineWidth=12;ctx.beginPath();ctx.arc(142,20,26,0,7);ctx.stroke();ctx.fillStyle='#e0242c';ctx.beginPath();ctx.arc(142,46,8,0,7);ctx.fill();}
  if(o.tag)text(o.tag,0,225,{f:'D',s:o.ts||40,c:o.tc||'#fff',max:560});
});}
/* 영수증 */
function receipt48(x,y,s,title,rows,total,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||600,h=210+rows.length*80;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,8);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,8);ctx.fill();
  text(title,0,-h/2+54,{f:'D',s:42,c:o.tc||'#2b2f3a',max:w-40});ctx.strokeStyle='rgba(0,0,0,.25)';ctx.setLineDash([10,8]);ctx.lineWidth=3;line(-w/2+24,-h/2+94,w/2-24,-h/2+94);
  rows.forEach(([l,v,col],i)=>{const yy=-h/2+140+i*80;text(l,-w/2+30,yy,{a:'left',f:'D',s:34,c:'#2b2f3a',max:w*.56});text(v,w/2-30,yy,{a:'right',f:'D',s:46,c:col||'#2b2f3a',max:w*.4});});
  const ty=h/2-58;line(-w/2+24,ty-46,w/2-24,ty-46);ctx.setLineDash([]);
  text(o.tl||'남는 돈',-w/2+30,ty,{a:'left',f:'D',s:40,c:'#2b2f3a'});text(total[0],w/2-30,ty,{a:'right',f:'D',s:58,c:total[1]||'#2b2f3a',max:w*.55});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
function card48(x,y,w,h,t1,big,col,o={}){group(x,y,o.k??1,0,o.alpha??1,()=>{panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:o.bd||col});text(t1,0,-h/2+56,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:w-40});text(big,0,o.by??20,{f:'D',s:o.bs||90,c:col,max:w-40});if(o.sub)text(o.sub,0,h/2-40,{f:'D',s:o.ss||28,c:o.subc||C.dim,max:w-40});});}
function arrow48(x1,y1,x2,y2,col,k=1){if(k<=0)return;ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=10;const xe=x1+(x2-x1)*k,ye=y1+(y2-y1)*k;line(x1,y1,xe,ye);const a=Math.atan2(y2-y1,x2-x1);ctx.beginPath();ctx.moveTo(xe+Math.cos(a)*26,ye+Math.sin(a)*26);ctx.lineTo(xe+Math.cos(a+2.4)*26,ye+Math.sin(a+2.4)*26);ctx.lineTo(xe+Math.cos(a-2.4)*26,ye+Math.sin(a-2.4)*26);ctx.closePath();ctx.fill();ctx.restore();}
function person48(x,y,s,col,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,-46,26,0,7);ctx.fill();rr(-34,-14,68,74,22);ctx.fill();});}
function vbar48(x,y0,w,hMax,v,max,col,top,bot,k=1){const hh=hMax*v/max*k;ctx.fillStyle=col;rr(x-w/2,y0-hh,w,Math.max(4,hh),10);ctx.fill();if(top&&k>.6)text(top,x,y0-hh-30,{f:'D',s:40,c:col,max:w+120});if(bot)text(bot,x,y0+40,{f:'D',s:30,c:'#fff',max:w+100});}
/* 딸기 상자 */
function berryBox48(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='rgba(0,0,0,.3)';rr(-150,-60,312,150,12);ctx.fill();ctx.fillStyle='#f7f1e6';rr(-160,-70,320,150,12);ctx.fill();
  for(let i=0;i<10;i++){const cx=-118+(i%5)*59,cy=-28+Math.floor(i/5)*58;ctx.fillStyle='#e0242c';ctx.beginPath();ctx.moveTo(cx-22,cy-12);ctx.quadraticCurveTo(cx,cy+42,cx+22,cy-12);ctx.closePath();ctx.fill();ctx.fillStyle='#2f9e44';ctx.beginPath();ctx.ellipse(cx,cy-14,17,7,0,0,7);ctx.fill();}
  if(o.tag)text(o.tag,0,120,{f:'D',s:o.ts||34,c:o.tc||'#fff',max:420});});}
/* 달력 한 장 */
function cal48(x,y,s,day,o={}){group(x,y,s,o.rot??0,o.alpha??1,()=>{ctx.fillStyle='rgba(0,0,0,.3)';rr(-112,-122,236,256,16);ctx.fill();ctx.fillStyle='#fff';rr(-120,-130,240,256,16);ctx.fill();ctx.fillStyle=o.hc||'#e0242c';rr(-120,-130,240,70,16);ctx.fillRect(-120,-90,240,30);ctx.fill();
  text('12월',0,-94,{f:'D',s:38,c:'#fff'});text(day,0,30,{f:'D',s:120,c:'#2b2f3a',max:210});if(o.sub)text(o.sub,0,100,{f:'D',s:28,c:'#5b6070',max:220});});}
/* 저울 (왼쪽 팔리면 · 오른쪽 남으면) */
function scale48(x,y,s,tilt,lt,rt,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#9aa4b8';rr(-14,-20,28,250,8);ctx.fill();rr(-120,220,240,30,10);ctx.fill();
  ctx.save();ctx.rotate(tilt);ctx.fillStyle='#c9ced9';rr(-420,-34,840,22,10);ctx.fill();ctx.beginPath();ctx.arc(0,-24,22,0,7);ctx.fill();
  [[-380,lt,CGRN],[380,rt,CRED]].forEach(([px,t,col])=>{ctx.save();ctx.translate(px,-24);ctx.rotate(-tilt);ctx.strokeStyle='#c9ced9';ctx.lineWidth=5;line(0,0,-90,110);line(0,0,90,110);ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,118,130,26,0,0,7);ctx.fill();text(t,0,196,{f:'D',s:44,c:col,max:340});ctx.restore();});
  ctx.restore();});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1'),q=K('o1',0);
      text('크리스마스 다음 날 아침 · 동네 빵집',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      case48(560,480,1.25,q>=0?12:0,{santa:true,alpha:P(a,0,.3)});if(q<0)text('?',560,430,{f:'D',s:140,c:C.gold,alpha:P(a,.2,.3)});
      cal48(1110,420,.9,'26',{alpha:P(a,.3,.3),rot:.05});
      rowBox(1500,330,600,'남은 케이크',q>=0?'열두 판':'?',q>=0?CRED:C.gold,{vs:52,alpha:P(a,.4,.3)});
      if(T>FR('o1',.6))rowBox(1500,460,600,'한 판 재료비','1만 4,000원',CRED,{vs:46,alpha:P(T,FR('o1',.6),.3)});
      if(T>FR('o1',.8))stampBox('버려지는 재료 16만 8,000원',1330,700,FR('o1',.8),{s:50,c:CRED,bg:'rgba(40,10,10,.95)'});
      srcLine('예시 가정 · 남은 케이크는 26일에 0원으로 계산 (python3: 12 × 14,000 = 168,000)');
    }else if(T<CT('o3')){
      const a=L('o2'),q=K('o2',0);
      text('이틀 동안 · 평균 몫',960,160,{f:'D',s:56,c:C.gold,max:1800});
      case48(500,400,.9,0,{label:'60판 · 오후 3시 다 팔림',lc:CBL,alpha:P(a,0,.3)});
      case48(1420,400,.9,12,{santa:true,label:'78판 · 열두 판 남음',lc:CRED,alpha:P(a,.3,.3)});
      rowBox(500,700,620,'평균 몫','130만 9,000원',CBL,{vs:48,alpha:P(a,.5,.3)});
      rowBox(1420,700,620,'평균 몫',q>=0?'141만 원':'?',q>=0?CGRN:C.gold,{vs:48,alpha:P(a,.8,.3)});
      if(q>=0)stampBox('남긴 쪽이 +10만 원',960,330,KT('o2',0),{s:70,c:CGRN,bg:'rgba(8,40,24,.95)'});
      srcLine('예시 계산 (python3): 예약 없이 오는 손님 40 ~ 100명(고르게) · 값 38,000 · 재료 14,000 · 남으면 0원 → 60판 1,309,180 · 78판 1,410,393 · 차이 101,213');
    }else if(T<CT('o4')){
      const hb=L('o3');
      text('다 팔린 가게가 왜 덜 벌었을까?',960,170,{f:'D',s:62,c:C.gold,alpha:P(hb,0,.3),max:1800});
      case48(620,450,1,0,{alpha:P(hb,.2,.3),label:'진열대가 빈 오후 3시',lc:'#fff'});
      for(let i=0;i<5;i++){const k=E.back(P(hb,.6+i*.12,.35));if(k<=0)continue;person48(1160+i*130,470,1.4*k,'rgba(160,170,190,.9)');}
      arrow48(1150,600,1800,600,CREST,E.out(P(hb,1.3,.5)));text('그냥 돌아간 손님',1480,660,{f:'D',s:36,c:CREST,alpha:P(hb,1.5,.3)});
      pill('힌트 · 진열대가 빈 뒤에 온 손님',960,760,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o3',.4),.3)});
      pill('답은 6장에서',960,830,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('o3',.75),.3)});
    }else{
      const k9=L('o4'),k10=L('o5'),q=K('o4',0);
      text('사장님이 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o4',.55)){['한 판의 몫','올해 딸기 값','몇 판 구울까','예약 할인의 값'].forEach((s,i)=>pill(s,330+i*420,320,{s:36,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.5,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o4',0):FR('o4',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['케이크 값 · 딸기 도매가 = 보도','예약 통계 = 보도','빵집 숫자 = 예시'].forEach((s,i)=>{const k=P(k10,.4+i*1.4,.3);if(k>0)pill(s,360+i*600,790,{s:26,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('크리스마스 케이크 계산서',960,200,{f:'D',s:96,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('몇 판 구워야 가장 남을까?',960,320,{s:44,w:900,alpha:P(a,.3,.3),max:1780});
    bakery48(560,640,.85,{wreath:true,alpha:P(a,.2,.3)});cake48(1010,660,.9,{santa:true,alpha:P(a,.25,.3)});drawMascot(1420,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 빵집 ── */
  setup:{draw(){
    const s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6');
    text('예시 빵집 · 동네 개인 빵집',960,160,{f:'D',s:50,c:C.gold,max:1800});
    bakery48(320,480,.82,{wreath:true,tag:'예시 가게'});
    if(s3<0){
      const q=K('s2',0);
      cake48(1000,470,1.1,{santa:true,alpha:P(L('s1'),.4,.3)});
      if(s2>=0)rowBox(1480,400,640,'케이크 한 판',q>=0?'3만 8,000원':'?',q>=0?CY:C.gold,{vs:52});
      if(T>FR('s2',.55))pill('큰 브랜드 정가와 비슷하게',1480,540,{s:32,bg:'rgba(255,255,255,.92)',alpha:P(T,FR('s2',.55),.3)});
      srcLine(s2>=0?'예시 가격 · 큰 브랜드 딸기 케이크 정가 3만 8,000 ~ 4만 5,000원 (아시아경제 2026.12.7)':'예시 가정 · 실제 가게가 아닙니다 · 세금은 뺐습니다');
      return;}
    const X0=760,WB=1040,dx=d=>X0+WB*(d-30)/80,q0=K('s3',0),q1=K('s3',1);
    text('예약 없이 들르는 손님 · 이브와 성탄절 이틀',1280,260,{f:'D',s:38,c:'#fff',max:1080});
    ctx.fillStyle='rgba(255,255,255,.12)';rr(X0,600,WB,14,7);ctx.fill();
    for(let d=30;d<=110;d+=10)text(d+'',dx(d),650,{f:'D',s:26,c:C.dim});
    if(q0>=0&&q1>=0){const k=E.out(P(q1,0,.5));ctx.fillStyle='rgba(111,168,255,.35)';rr(dx(40),588,(dx(100)-dx(40))*k,38,10);ctx.fill();}
    if(s4>=0){for(let d=40;d<=100;d+=2){const k=E.out(P(s4,(d-40)*.012,.3));if(k<=0)continue;ctx.fillStyle=CBL;rr(dx(d)-7,580-150*k,14,150*k,5);ctx.fill();}
      text('어느 숫자든 비슷하게',1280,360,{f:'D',s:40,c:CBL,alpha:P(s4,.6,.3)});}
    [[40,q0,'적으면 40명'],[100,q1,'많으면 100명']].forEach(([d,q,l])=>{if(q<0)return;const k=E.back(P(q,0,.35));group(dx(d),520,k,0,1,()=>{person48(0,-10,1.3,CY);});text(l,dx(d),720,{f:'D',s:38,c:CY,alpha:P(q,0,.3)});});
    if(s5>=0&&s6<0)pill('몇 명이 올지는 문을 닫아야 안다',1280,800,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(s5,0,.3)});
    if(s6>=0)srcLine('예시 가정 · 손님 수 40 ~ 100명은 같은 가능성(고르게)으로 둔 예시 · 실제 가게가 아닙니다');
    else if(s5<0)srcLine('예시 가정 · 예약 손님 몫은 따로 구운 것으로 두고 계산에서 뺐습니다');
  }},
  /* ── 한 판 쪼개기 ── */
  split:{draw(){
    const a=L('p1'),q0=K('p2',0),q1=K('p2',1),p3=L('p3');
    text('케이크 한 판 · 재료를 빼면',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    cake48(380,480,1,{santa:true,alpha:P(a,0,.3)});
    receipt48(1010,500,.9,'딸기 생크림 케이크',[['한 판 값','38,000'],['딸기 300g',q0>=0?'−7,060':'?',q0>=0?'#c0392b':'#b8860b'],['생크림·시트·상자·초',q1>=0?'−6,940':'?',q1>=0?'#c0392b':'#b8860b']],[p3>=0?'?':'','#b8860b'],{alpha:P(a,.2,.3),w:640});
    if(q0>=0)berryBox48(1600,420,.85,{tag:'딸기 1kg 2만 3,532원',alpha:P(q0,0,.3)});
    if(T>FR('p2',.75))pill('재료비 1만 4,000원',1600,640,{s:38,bg:'rgba(255,77,77,.95)',alpha:P(T,FR('p2',.75),.3)});
    if(p3>=0)pill('팔리면 얼마가 남을까?',960,830,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(p3,.2,.3)});
    else srcLine('헤럴드경제 2026.11.30 (aT) — 11.28 전국 도매시장 딸기 1kg 2만 3,532원 · 300g 은 예시 (python3: 23,532.67 × 0.3 = 7,060) · 나머지 재료 6,940원은 예시');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    const fms=s=>s.replace(/\d+/g,m=>Number(m).toLocaleString('ko-KR'));
    if(done){small='38,000 − 14,000 =';bigS='24,000';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fms(parts[parts.length-1]||'0');if(parts.length>1)small=fms(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:80,f:'D',c:done?'#14804a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('케이크 한 판 · 팔리면 남는 돈',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const q2=K('c2',0);
    if(L('c2')>=0&&L('c3')<0){
      rowBox(1320,330,1000,'팔린 한 판에 남는 돈',q2>=0?'2만 4,000원':'?',q2>=0?CGRN:C.gold,{vs:56});
      const X0=870,WB=900,px=v=>WB*v/38000;
      if(T>FR('c2',.5)){const k=P(T,FR('c2',.5),.3);ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=CGRN;rr(X0,470,px(24000),90,10);ctx.fill();text('2만 4,000 · 63%',X0+px(12000),517,{f:'D',s:38,c:'#0b2416',max:px(24000)-20});
        ctx.fillStyle='rgba(255,255,255,.25)';rr(X0+px(24000)+4,470,px(14000)-4,90,10);ctx.fill();text('재료 1만 4,000',X0+px(24000)+px(7000),517,{f:'D',s:28,c:'#fff',max:px(14000)-14});ctx.restore();}
    }
    if(L('c3')>=0&&L('c4')<0){const c3=L('c3');
      group(1100,450,1,0,P(c3,0,.3),()=>{emoji('🔥',0,-40,120);text('오븐 · 사람',0,80,{f:'D',s:36});text('이틀 내내 그대로',0,130,{f:'D',s:28,c:C.dim});});
      group(1520,450,1,0,P(c3,.6,.3),()=>{cake48(0,-40,.6,{});text('한 판 더 = +2만 4,000',0,110,{f:'D',s:40,c:CGRN,max:520});});
    }
    if(L('c4')>=0){const c4=L('c4');cake48(1320,440,1,{santa:true,alpha:P(c4,0,.3)});
      pill('팔리지 않으면?',1320,690,{s:40,bg:'rgba(255,77,77,.95)',alpha:P(c4,.6,.3)});}
    if(L('c2')>=0)text('예시 계산 (python3): 38,000 − 14,000 = 24,000 · 24,000 나누기 38,000 = 63%',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 올해 케이크 값 ── */
  real:{draw(){
    const a=L('r1'),r2=L('r2'),r2b=L('r2b'),r3=L('r3'),r4=L('r4'),r5=L('r5'),r6=L('r6');
    if(r3<0){
      text('올해 크리스마스 케이크 값',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      if(r2<0){cake48(960,470,1.3,{santa:true,alpha:P(a,0,.3)});srcLine('아시아경제 2026.12.7 · 영상에선 브랜드 이름을 쓰지 않습니다');return;}
      const q=K('r2',0);
      rowBox(960,320,1400,'한 브랜드 대표 딸기 케이크',q>=0?'3만 9,000 → 4만 3,000원':'3만 9,000 → ?',q>=0?CRED:C.gold,{vs:48});
      rowBox(960,450,1400,'다른 브랜드','4,000원 올라 3만 8,000원',CORG,{vs:46,alpha:P(T,FR('r2',.65),.3)});
      if(r2b>=0)rowBox(960,580,1400,'대전 한 유명 빵집 · 2.3kg','4만 9,000원 · 3년 동결',CBL,{vs:44,alpha:P(r2b,0,.3)});
      srcLine('아시아경제 2026.12.7 [기자수첩] — 한 브랜드 3만 9,000 → 4만 3,000 · 다른 브랜드 +4,000원 3만 8,000 · 2.3kg 4만 9,000원 2024년부터 동결');
      return;}
    if(r4<0){
      text('소비자물가지수 · 지난달',960,160,{f:'D',s:54,c:C.gold,max:1800});
      const Y0=740,q=K('r3',0),hp=v=>(v-100)*11;
      ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(420,Y0,1080,4);text('기준 100 (2020년)',420,Y0+40,{a:'left',f:'D',s:28,c:C.dim});
      const k1=E.out(P(T,q>=0?KT('r3',0):1e9,.5)),k2=E.out(P(T,FR('r3',.55),.5));
      ctx.fillStyle=CRED;rr(620,Y0-hp(136.75)*k1,260,Math.max(4,hp(136.75)*k1),10);ctx.fill();if(k1>.6)text('136.75',750,Y0-hp(136.75)-36,{f:'D',s:52,c:CRED});else if(q<0)text('?',750,Y0-140,{f:'D',s:100,c:C.gold});text('케이크류',750,Y0+90,{f:'D',s:36});
      ctx.fillStyle=CREST;rr(1040,Y0-hp(128.82)*k2,260,Math.max(4,hp(128.82)*k2),10);ctx.fill();if(k2>.6)text('128.82',1170,Y0-hp(128.82)-36,{f:'D',s:52,c:CREST});text('가공식품 전체',1170,Y0+90,{f:'D',s:36});
      srcLine('아시아경제 2026.12.7 — 국가데이터처 소비자물가지수 케이크류 지난달 136.75 · 가공식품 128.82 (막대는 100 위의 높이)');
      return;}
    if(r6<0){
      text('딸기는 쌌다',960,160,{f:'D',s:54,c:C.gold,max:1800});
      berryBox48(420,450,1.2,{alpha:P(r4,0,.3)});
      const q=K('r4',0);
      rowBox(1240,330,1000,'11월 28일 · 딸기 1kg 도매',q>=0?'2만 3,532원':'?',q>=0?CGRN:C.gold,{vs:50});
      if(T>FR('r4',.6))rowBox(1240,460,1000,'올해 평균 경락가','최근 5년 최저',CGRN,{vs:44,alpha:P(T,FR('r4',.6),.3)});
      if(r5>=0){rowBox(1240,600,1000,'출하','열흘 넘게 늦어짐',CORG,{vs:44,alpha:P(r5,0,.3)});pill('연말 수요 몰리면 강세 · 업계 말',1240,730,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(r5,.6,.3)});}
      srcLine('헤럴드경제 2026.11.30 (aT) — 11.28 딸기 1kg 2만 3,532원 · 올해 평균 1kg 8,806원 최근 5년 최저 · 출하 전년보다 10일 넘게 지연');
      return;}
    text('케이크 값은 오르고 · 딸기는 내린 해',960,160,{f:'D',s:54,c:C.gold,max:1800});
    cake48(620,470,1.1,{santa:true,alpha:P(r6,0,.3)});
    card48(1300,450,700,330,'한 판 몫','2만 4,000원',CGRN,{alpha:P(r6,.3,.3),bs:80});
    if(T>FR('r6',.6))stampBox('다 팔렸을 때의 이야기',1300,720,FR('r6',.6),{s:50,c:CY,bg:'rgba(40,30,0,.95)'});
  }},
  /* ── 26일 아침 (어두운 장) ── */
  morning:{draw(){
    const a=L('n1'),n2=L('n2'),n3=L('n3'),n4=L('n4'),n5=L('n5'),n6=L('n6');
    if(n4<0){
      text('12월 26일 아침',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3),max:1800});
      cal48(380,440,1,'26',{alpha:P(a,0,.3),rot:-.04});
      cake48(960,470,1.2,{santa:true,alpha:P(a,.3,.3)});
      if(n2>=0)pill('크리스마스 지난 케이크 · 0원으로 계산',960,700,{s:34,bg:'rgba(255,255,255,.92)',alpha:P(n2,.3,.3)});
      const q=K('n3',0);
      if(n3>=0)group(1520,440,1,0,P(n3,0,.3),()=>{panel(-260,-150,520,300,{bg:'rgba(6,13,32,1)',bd:CRED});text('잃은 재료비',0,-60,{f:'D',s:40});text(q>=0?'−1만 4,000원':'?',0,40,{f:'D',s:72,c:q>=0?CRED:C.gold,max:480});});
      srcLine('예시 가정 · 26일엔 사 가는 사람이 거의 없다고 보고 0원으로 둠 (반값에라도 팔리면 계산이 달라짐)');
      return;}
    text('한 판 더 구울까?',960,160,{f:'D',s:56,c:C.gold,max:1800});
    const tilt=n5>=0?-.08*E.out(P(n5,0,.6)):0;
    scale48(960,420,.95,tilt,'팔리면 +2만 4,000','남으면 −1만 4,000',{alpha:P(n4,0,.3)});
    const q=K('n5',0);
    if(n5>=0){text('1만 4,000 나누기 3만 8,000',960,720,{f:'D',s:40,c:'#fff',alpha:P(n5,0,.3)});
      if(q>=0)stampBox('본전선 약 37%',960,800,KT('n5',0),{s:60,c:CY,bg:'rgba(40,30,0,.95)'});else text('?',960,800,{f:'D',s:80,c:C.gold});}
    if(n6>=0)pill('세 번 중 한 번 넘게 팔리면 굽는다',960,240,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(n6,0,.3)});
    if(n5<0)srcLine('예시 계산 (python3): 팔리면 38,000 − 14,000 = +24,000 · 남으면 −14,000');
  }},
  /* ── 몇 판 구울까 ── */
  howmany:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h5=L('h5'),h5b=L('h5b'),h6=L('h6'),h7=L('h7');
    text('굽는 판 수 · 이틀 평균 몫',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=360,WB=1320,Y0=760,HB=380,dx=q=>X0+WB*(q-36)/68,hy=v=>Y0-HB*v/1500000;
    ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(X0,Y0,WB,4);
    for(let q=40;q<=100;q+=10)text(q+'판',dx(q),Y0+40,{f:'D',s:26,c:C.dim});
    if(h2<0){drawMascot(960,480,.8,'think',{alpha:P(a,0,.3)});srcLine('예시: 예약 없이 오는 손님 40 ~ 100명 고르게 · 값 38,000 · 재료 14,000 · 남으면 0원');return;}
    if(h5b>=0){const k=E.out(P(h5b,0,1.2));ctx.save();ctx.strokeStyle='rgba(255,197,49,.85)';ctx.lineWidth=6;ctx.beginPath();for(let q=40;q<=40+60*k;q++){const v=ev48(q)[0];q===40?ctx.moveTo(dx(q),hy(v)):ctx.lineTo(dx(q),hy(v));}ctx.stroke();ctx.restore();}
    const pts=[[40,h2,'96만',CBL,K('h2',0),0],[60,h3,'130만 9,000',CBL,K('h3',0),0],[78,h4,'141만',CGRN,K('h4',1),12],[100,h5,'126만',CORG,h5,30]];
    pts.forEach(([q,t0,lab,col,qq,left])=>{if(t0<0)return;const v=ev48(q)[0],k=E.out(P(t0,0,.5));ctx.fillStyle=col;rr(dx(q)-36,hy(v*k),72,Y0-hy(v*k),10);ctx.fill();
      if(k>.6)text(qq>=0?lab:'?',dx(q),hy(v)-34,{f:'D',s:38,c:qq>=0?col:C.gold,max:260});
      if(left>0&&k>.6)text('평균 '+left+'판 남음',dx(q),Y0+80,{f:'D',s:26,c:CRED,max:240});});
    if(h4>=0&&h5<0){const q=K('h4',0);if(q>=0)pill('평균 열두 판 남음 · 그래도 몫은 가장 큼',1260,240,{s:32,bg:'rgba(255,77,77,.95)',alpha:P(q,0,.3)});}
    if(h3>=0&&h4<0)pill('세 번 중 두 번 다 팔림',dx(60),240,{s:30,bg:'rgba(111,168,255,.95)',alpha:P(h3,.4,.3)});
    if(h5b>=0&&h6<0)pill('78판까지 오르고 그 뒤로 내려가는 언덕',960,240,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(h5b,.3,.3)});
    if(h6>=0&&h7<0)group(1330,262,1,0,P(h6,0,.3),()=>{panel(-330,-80,660,160,{bg:'rgba(6,13,32,1)',bd:CY});text('78번째가 팔릴 가능성 약 38%',0,-22,{f:'D',s:34,c:'#fff',max:620});text('본전선 37%를 겨우 넘는다',0,36,{f:'D',s:32,c:CY,max:620});});
    if(h7>=0)stampBox('남은 열두 판 = 원래 생기는 재고',960,250,CT('h7')+.5,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('예시 계산 (python3): 40판 960,000 · 60판 1,309,180 · 78판 1,410,393 (남는 12.15판) · 100판 1,260,000 · 78번째 팔릴 가능성 23 나누기 61 = 37.7%');
  }},
  /* ── 다 팔린 날 ── */
  soldout:{draw(){
    const a=L('d1'),d2=L('d2'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d6=L('d6');
    text('다 팔린 빵집 vs 열두 판 남긴 빵집',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(d5<0){
      group(0,0,1,0,P(a,0,.3),()=>{panel(80,220,860,600,{bd:CBL,bg:'rgba(111,168,255,.05)'});panel(980,220,860,600,{bd:CRED,bg:'rgba(255,77,77,.05)'});});
      text('60판 · 오후 3시 다 팔림',510,270,{f:'D',s:38,c:CBL,alpha:P(a,.2,.3)});text('78판 · 평균 열두 판 남음',1410,270,{f:'D',s:38,c:CRED,alpha:P(a,.2,.3)});
      case48(330,440,.58,0,{alpha:P(a,.3,.3)});case48(1230,440,.58,12,{santa:true,alpha:P(a,.3,.3)});
      const q2=K('d2',0),q3=K('d3',0),q4=K('d4',0);
      if(d2>=0){for(let i=0;i<13;i++){const k=E.back(P(T,(q2>=0?KT('d2',0):FR('d2',.7))+i*.05,.3));if(k<=0)continue;person48(600+(i%5)*62,380+Math.floor(i/5)*82,.85*k,'rgba(160,170,190,.9)');}
        text(q2>=0?'돌아간 손님 평균 13명':'돌아간 손님 ?',510,640,{f:'D',s:36,c:q2>=0?'#fff':C.gold,max:800});}
      if(d3>=0)text(q3>=0?'받지 못한 돈 −32만 원':'받지 못한 돈 ?',510,730,{f:'D',s:46,c:q3>=0?CRED:C.gold,max:800});
      if(d4>=0){text(q4>=0?'버린 재료값 −17만 원':'버린 재료값 ?',1410,640,{f:'D',s:42,c:q4>=0?CRED:C.gold,max:800});
        for(let i=0;i<4;i++){const k=E.back(P(T,FR('d4',.6)+i*.08,.3));if(k<=0)continue;person48(1500+i*62,420,.85*k,'rgba(160,170,190,.9)');}
        if(T>FR('d4',.6))text('돌아간 손님 4명 · −10만 원',1410,730,{f:'D',s:38,c:CORG,alpha:P(T,FR('d4',.6),.3),max:800});}
      srcLine('예시 계산 (python3): 60판 — 남는 3.44판 × 14,000 = 48,197 · 못 판 13.44명 × 24,000 = 322,623 / 78판 — 12.15판 × 14,000 = 170,066 · 4.15명 × 24,000 = 99,541');
      return;}
    const X0=640,WB=1000,px=v=>WB*v/400000;
    [[360,'60판 · 다 팔림',48197,322623,'37만 원'],[560,'78판 · 열두 판 남음',170066,99541,'27만 원']].forEach(([y,l,w,lo,tot],i)=>{const k=E.out(P(d5,i*.5,.6));
      text(l,X0-30,y,{a:'right',f:'D',s:36,c:'#fff',max:520});ctx.fillStyle=CRED;rr(X0,y-45,px(w)*k,90,10);ctx.fill();ctx.fillStyle=CORG;rr(X0+px(w)*k,y-45,px(lo)*k,90,10);ctx.fill();
      if(k>.8){if(px(w)>120)text('버림',X0+px(w)/2,y+2,{f:'D',s:30,c:'#fff'});text('돌아간 손님',X0+px(w)+px(lo)/2,y+2,{f:'D',s:30,c:'#2b1000',max:px(lo)-10});text(tot,X0+px(w+lo)+20,y+2,{a:'left',f:'D',s:44,c:CRED,max:300});}});
    const q=K('d5',0);
    if(q>=0&&d6<0)stampBox('차이 = 10만 원',960,760,KT('d5',0),{s:60,c:CGRN,bg:'rgba(8,40,24,.95)'});
    if(d6>=0)stampBox('다 팔린 날이 가장 잘한 날은 아니다',960,760,CT('d6')+1.2,{s:52,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('예시 계산 (python3): 48,197 + 322,623 = 370,820 · 170,066 + 99,541 = 269,607 · 차이 101,213');
  }},
  /* ── 예약 할인 ── */
  reserve:{draw(){
    const a=L('v1'),v2=L('v2'),v2b=L('v2b'),v3=L('v3'),v4=L('v4'),v5=L('v5'),v6=L('v6');
    if(v2<0){
      text('올해 사전 예약 할인 · 여섯 브랜드',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      const vals=[10,10,15,20,20,23],X0=420,WB=1150,q=K('v1',0);
      vals.forEach((v,i)=>{const y=280+i*90,k=E.out(P(a,.3+i*.15,.5));text('브랜드 '+(i+1),X0-30,y+2,{a:'right',f:'D',s:30,c:'#fff'});ctx.fillStyle=i===5?CRED:CY;rr(X0,y-30,WB*v/25*k,60,14);ctx.fill();
        if(k>.8)text(i===5&&q<0?'?':v+'%',X0+WB*v/25+20,y+2,{a:'left',f:'D',s:38,c:i===5?CRED:CY});});
      srcLine('ZDNet Korea 2026.11.21 — 주요 브랜드 사전예약 할인 10 · 10 · 15 · 20 · 20 · 23% (멤버십 쿠폰까지 최대 약 27%) · 영상에선 브랜드 이름을 쓰지 않습니다');
      return;}
    if(v3<0){
      text('예약 고객이 받는 날',960,160,{f:'D',s:52,c:C.gold,max:1800});
      cal48(380,430,.85,'24',{sub:'이브',rot:-.05,alpha:P(v2,0,.3)});cal48(640,450,.85,'25',{sub:'성탄절',rot:.04,alpha:P(v2,.2,.3)});
      const q=K('v2',0),k=E.out(P(T,q>=0?KT('v2',0):1e9,.8));
      group(1240,440,1,0,P(v2,.3,.3),()=>{ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.arc(0,0,190,0,7);ctx.fill();ctx.fillStyle=CRED;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,190,-Math.PI/2,-Math.PI/2+Math.PI*2*.73*k);ctx.closePath();ctx.fill();
        ctx.fillStyle='rgba(6,13,32,1)';ctx.beginPath();ctx.arc(0,0,110,0,7);ctx.fill();text(q>=0?'73%':'?',0,4,{f:'D',s:80,c:q>=0?CRED:C.gold});});
      text('이브 · 당일 수령',1240,690,{f:'D',s:36,c:'#fff',alpha:P(v2,.6,.3)});
      if(v2b>=0)pill('작년 12월 예약 판매 매출 약 +13%',960,800,{s:34,bg:'rgba(255,197,49,.95)',alpha:P(v2b,0,.3)});
      srcLine('ZDNet Korea 2026.11.21 — 한 브랜드: 작년 예약 고객의 73%가 크리스마스이브·당일 수령 · 작년 12월 예약 판매 매출 전년 대비 약 13% 증가');
      return;}
    if(v5<0){
      text('예약 한 판 vs 예약 없는 손님 한 명',960,160,{f:'D',s:50,c:C.gold,max:1800});
      const q=K('v3',0);
      receipt48(560,470,.85,'예약 · 20% 할인',[['한 판 값','30,400'],['재료비','−14,000','#c0392b']],[q>=0?'16,400':'?',q>=0?'#14a37f':'#b8860b'],{alpha:P(v3,0,.3)});
      if(T>FR('v3',.75))pill('남을 걱정 없음',560,790,{s:32,bg:'rgba(53,224,138,.95)',alpha:P(T,FR('v3',.75),.3)});
      if(v4>=0){const q4=K('v4',0);
        rowBox(1360,320,860,'다 맞혔을 때 · 한 명당','2만 4,000원',CREST,{vs:44,alpha:P(v4,0,.3)});
        rowBox(1360,450,860,'예약 없이 · 한 명당 평균',q4>=0?'2만 148원':'?',q4>=0?CY:C.gold,{vs:48,alpha:P(v4,.3,.3)});
        if(T>FR('v4',.7))stampBox('모르는 수요의 값 3,852원',1360,640,FR('v4',.7),{s:46,c:CRED,bg:'rgba(40,10,10,.95)'});}
      srcLine('예시 계산 (python3): 38,000 × 0.8 = 30,400 · − 14,000 = 16,400 · 다 맞히면 24,000 × 70 = 1,680,000 · 78판 평균 1,410,393 나누기 70 = 20,148 · 차이 3,852');
      return;}
    text('모르는 수요의 값 vs 예약 할인',960,160,{f:'D',s:50,c:C.gold,max:1800});
    const Y0=720,xs=[560,960,1360],q=K('v5',0);
    vbar48(xs[0],Y0,240,380,3852,7600,CRED,'3,852원','모르는 수요의 값',E.out(P(v5,0,.5)));
    vbar48(xs[1],Y0,240,380,3800,7600,CY,'3,800원','할인 10%',E.out(P(v5,.5,.5)));
    vbar48(xs[2],Y0,240,380,7600,7600,CORG,q>=0?'7,600원':'','할인 20%',E.out(P(T,q>=0?KT('v5',0):FR('v5',.8),.5)));
    if(v6>=0)stampBox('20%는 걱정을 없애는 값보다 비싸다',960,260,CT('v6')+.6,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): 38,000 × 10% = 3,800 · × 20% = 7,600 · 7,600 나누기 3,852 = 2.0');
  }},
  /* ── 딸기 값 손잡이 ── */
  knob:{draw(){
    const a=L('g1'),g2=L('g2'),g3=L('g3'),g4=L('g4'),g5=L('g5');
    text('딸기 값 · 케이크 값을 바꾸면',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(g2<0){berryBox48(960,460,1.4,{alpha:P(a,0,.3),tag:'지난달 1kg 2만 3,532원 → 78판'});srcLine('예시: 딸기 300g · 나머지 재료 6,940원 그대로');return;}
    const hdr=['조건','재료비','본전선','가장 남는 판 수'],cx=[470,920,1230,1560];
    hdr.forEach((h,i)=>text(h,cx[i],260,{f:'D',s:30,c:C.dim}));
    const q2a=K('g2',0),q2b=K('g2',1),q3=K('g3',0);
    const rows=[[g2,'딸기 1kg 3만 5,000원',q2a>=0?'1만 7,440원':'?','46%',q2b>=0?'73판':'?',CRED],[g2,'지난달 2만 3,532원','1만 4,000원','37%','78판',CY,true],[g3,'딸기 1kg 1만 5,000원','1만 1,440원','30%',q3>=0?'82판':'?',CGRN],[g4,'케이크 값 4만 3,000원','1만 4,000원','33%','81판',CBL]];
    rows.forEach(([t0,l,c1,c2,c3,col,base],i)=>{if(t0<0)return;const y=350+i*120,k=base?1:P(t0,0,.3);group(0,0,1,0,k,()=>{panel(180,y-50,1560,100,{bg:'rgba(6,13,32,1)',bd:col,lw:base?2:4});
      text(l,cx[0],y+4,{f:'D',s:32,c:'#fff',max:440});text(c1,cx[1],y+4,{f:'D',s:38,c:col,max:300});text(c2,cx[2],y+4,{f:'D',s:38,c:col,max:220});text(c3,cx[3],y+4,{f:'D',s:46,c:col,max:300});});});
    if(g5>=0)stampBox('굽는 숫자 = 원가와 값의 비율',960,820,CT('g5')+.8,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): 35,000 × 0.3 + 6,940 = 17,440 · 17,440 나누기 38,000 = 45.9% · 15,000 × 0.3 + 6,940 = 11,440 · 14,000 나누기 43,000 = 32.6% · 판 수 = 평균 몫이 가장 큰 곳');
  }},
  check:{draw(){
    const a=L('k1'),ov=L('k7');
    text('사장님이 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['k2','한 판 원가','딸기 · 크림 · 상자까지','오늘: 1만 4,000원'],['k3','남는 날의 값','26일에 반값? 0원?','오늘: 0원 (예시)'],['k4','본전선','원가 나누기 값','오늘: 37%'],
      ['k5','작년 손님 범위','가장 적은 해 · 많은 해','오늘: 40 ~ 100명 (예시)'],['k6','예약 비율','미리 정해진 판 수','이브 · 당일 수령 73% (한 브랜드)']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('케이크 5만 원 · 재료비 2만 원 · 남으면 0원 (예시)',0,-250,{f:'D',s:40,max:1540});text('팔릴 가능성이 몇 %만 넘으면 한 판 더?',0,-160,{f:'D',s:44,max:1540,c:C.gold});
      const b=L('k8');
      if(b>=0){text('남으면 −2만 원 · 팔리면 +3만 원',0,-50,{f:'D',s:40,alpha:P(b,0,.3),max:1540});}
      const k=K('k8',0);if(k>=0){text('40%',0,110,{f:'D',s:130,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(k,0,.3)});text('2만 나누기 5만 · 열 번 중 네 번 넘게 팔리면',0,240,{f:'D',s:38,c:'#fff',alpha:P(k,.3,.3),max:1540});}else text('?',0,110,{f:'D',s:120,c:C.gold});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('크리스마스 케이크 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      cake48(320,500,1,{santa:true,alpha:P(a,0,.3)});
      const b=L('e2'),b2=L('e3');
      const rows=[['팔린 한 판','+2만 4,000원',CGRN,b,.5],['남은 한 판','−1만 4,000원',CRED,b,2.2],['본전선','37%',CY,b,4.2],['40판 · 늘 다 팔림','96만 원',CBL,b2,.3],['78판 · 열두 판 남음','141만 원',CGRN,b2,2.4]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,250+i*120,1240,l,v,col,{alpha:kk,ls:32,vs:40});});
    }else{
      bakery48(420,500,.75,{wreath:true});drawMascot(1450,450,.6,'happy');
      stampBox('남은 열두 판 = 돌아가는 손님을 막는 값',960,740,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('e5')>=0&&L('e6')<0)pill('진열대가 빈 뒤 · 몇 명이 돌아갔을까?',1100,180,{s:34,alpha:P(L('e5'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('e6');if(e>=0&&L('e7')<0)pill('케이크 값 · 딸기 도매가 · 예약 통계 = 보도 · 빵집 = 예시 · 📌 설명란',1100,180,{s:26,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e7');if(f>=0&&L('e8')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 동네 빵집, 몇 시에 다 팔리나요?',0,4,{s:40,w:900,c:C.ink,max:1020});});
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
