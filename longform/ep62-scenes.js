/* ════════════════════════════════════════════════════════════════════
   장면 (LF.62 동네 빵집 소금빵 직접 반죽 계산서 — 소금빵 3,000원 · 하루 60개 · 냉동생지 800원 vs 직접 재료 350원 = 450원
         · 한 달 70만 2,000원 아낌 vs 새벽 52시간 × 10,320 = 53만 6,640 + 기계 20만 = 73만 6,640 → −3만 4,640
         · 본전 하루 63개 · 30개 −38.6만 · 100개 +43.3만 · 200개 +160.3만 (3시간 133.5만) · 새벽 시급 2,904 / 9,654 / 1만 8,654
         · 손님 +500원이면 본전 30개 · 생지 600 / 1,000 → 113 / 44 · 1 / 3시간 → 40 / 86 · 기계 있음 46 · 남는 반죽 69)
   원문: 아시아경제 2025.6.14 (소금빵 3,000원 안팎 · 4,000원대 후반 · 원조 120엔) · 아시아경제 2025.7.19 (공정위 보고서 인건비 28.7 · 8.1 · +12.1%p · 원재료 50.1 · 74.5)
         머니투데이 2025.9.7 (영업이익률 3.2 · 3.7) · 한국경제 2026.5.10 (1박 2일 · 70 ~ 95% · 9,900억 → 1조 3,000억) · 한국경제 2026.8.29 (40 ~ 50% 회사 설명 · 갓 구운 빵 ≠ 처음부터)
   예시: 하루 60개 · 26일 · 생지 800 · 재료 350 · 새벽 2시간 · 기계 1,200만 ÷ 60달 · 손님 +500원 · 남는 반죽 열흘 × 20개
   중심 그림: 소금빵(말린 반죽 + 소금 알) · 냉동생지 상자(눈송이) · 반죽 덩이 · 새벽 시계 · 반죽기 · 본전 선 그래프.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['8','0','0','−','3','5','0','='];   // 800 − 350 = 450
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPU='#b98cff', CGRY='#8a93a6', CICE='#9fd8ff';
const fmt=v=>Math.round(v).toLocaleString('ko-KR');

/* 소금빵 — 말린 반죽 모양 + 소금 알 */
function bread62(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{
  const g=ctx.createLinearGradient(0,-50,0,50);g.addColorStop(0,o.raw?'#f3e6c8':'#e3a45a');g.addColorStop(1,o.raw?'#d9c59a':'#a8642a');
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,110,52,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=o.raw?'rgba(150,120,70,.55)':'rgba(90,45,10,.55)';ctx.lineWidth=7;ctx.lineCap='round';
  for(const dx of [-55,0,55]){ctx.beginPath();ctx.moveTo(dx-18,-44);ctx.quadraticCurveTo(dx+22,0,dx-18,44);ctx.stroke();}
  if(!o.raw){ctx.fillStyle='rgba(255,255,255,.95)';[[-70,-22],[-30,-34],[10,-26],[48,-36],[78,-14],[-50,-6],[30,-8]].forEach(([sx,sy])=>{ctx.fillRect(sx,sy,7,7);});}
});}
/* 반죽 덩이 */
function dough62(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#f3e6c8';ctx.beginPath();ctx.moveTo(-110,40);ctx.bezierCurveTo(-120,-40,-50,-80,0,-75);ctx.bezierCurveTo(60,-80,120,-40,110,40);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.08)';ctx.fillRect(-110,30,220,12);ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(-35,-40,26,12,-.4,0,7);ctx.fill();});}
/* 냉동생지 상자 */
function frozen62(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#e8f4ff';rr(-120,-90,240,180,16);ctx.fill();ctx.fillStyle=CICE;ctx.fillRect(-120,-90,240,46);
  text('냉동생지',0,-66,{f:'D',s:30,c:'#1d3b66'});text('❄',-70,20,{s:56,c:'#4a8fd6'});bread62(30,26,.42,{raw:true});});}
/* 반죽기 */
function mixer62(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#cfd6e4';rr(-90,60,180,40,10);ctx.fill();rr(40,-110,50,180,14);ctx.fill();rr(-90,-140,180,60,24);ctx.fill();
  ctx.fillStyle='#9aa4b8';ctx.beginPath();ctx.moveTo(-80,-10);ctx.lineTo(60,-10);ctx.lineTo(40,60);ctx.lineTo(-60,60);ctx.closePath();ctx.fill();ctx.fillStyle='#f3e6c8';ctx.beginPath();ctx.ellipse(-10,-12,64,14,0,0,7);ctx.fill();
  ctx.strokeStyle='#59617a';ctx.lineWidth=6;line(-10,-80,-10,20);});}
/* 시계 */
function clock62(x,y,r,hh,mm,o={}){group(x,y,1,0,o.alpha??1,()=>{ctx.fillStyle=o.bg||'#f4f0e6';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle=o.bd||CY;ctx.lineWidth=r*.08;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();
  ctx.fillStyle='#1d2433';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ctx.fillRect(Math.sin(a)*r*.8-3,-Math.cos(a)*r*.8-3,6,6);}
  const ah=(hh%12+mm/60)/12*Math.PI*2,am=mm/60*Math.PI*2;ctx.strokeStyle='#1d2433';ctx.lineCap='round';ctx.lineWidth=r*.09;line(0,0,Math.sin(ah)*r*.5,-Math.cos(ah)*r*.5);ctx.lineWidth=r*.05;line(0,0,Math.sin(am)*r*.75,-Math.cos(am)*r*.75);});}
/* 빵집 사장님 (모자) */
function baker62(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle=o.shirt||'#f4f0e6';rr(-40,0,80,90,26);ctx.fill();ctx.fillStyle='#ffd2a6';ctx.beginPath();ctx.arc(0,-30,30,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-16,-72,18,0,7);ctx.arc(0,-80,20,0,7);ctx.arc(16,-72,18,0,7);ctx.fill();ctx.fillRect(-26,-70,52,16);
  ctx.fillStyle='#1d2433';ctx.beginPath();ctx.arc(-10,-32,3.5,0,7);ctx.arc(10,-32,3.5,0,7);ctx.fill();
  if(o.tired){ctx.strokeStyle='#1d2433';ctx.lineWidth=3;line(-17,-26,-4,-26);line(4,-26,17,-26);}});}
/* 가격표 */
function tag62(x,y,s,str,col,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{ctx.fillStyle=col||'#f4f0e6';ctx.beginPath();ctx.moveTo(-170,-70);ctx.lineTo(120,-70);ctx.lineTo(170,0);ctx.lineTo(120,70);ctx.lineTo(-170,70);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1d2433';ctx.beginPath();ctx.arc(135,0,12,0,7);ctx.fill();text(o.top||'소금빵 하나',-30,-30,{f:'D',s:26,c:'#59617a',max:230});text(str,-30,22,{f:'D',s:50,c:o.vc||'#1d2433',max:220});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.56});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.4});});}
function hbar62(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function arr62(x1,y,x2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const d=x2>x1?1:-1;line(x1,y,x2-22*d,y);ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x2-30*d,y-18);ctx.lineTo(x2-30*d,y+18);ctx.closePath();ctx.fill();}
function col62(x,YB,bw,v,HM,col,k,label,o={}){text(label,x,o.ly??(YB+40),{f:'D',s:o.ls||30,c:'#fff',max:o.lm||260});if(o.sub)text(o.sub,x,(o.ly??(YB+40))+38,{f:'D',s:24,c:C.dim,max:o.lm||260});
  if(k<=0){text('?',x,YB-70,{f:'D',s:70,c:C.gold});return;}const h=Math.max(6,Math.abs(v)*HM*E.out(Math.min(1,k)));ctx.fillStyle=col;
  rr(x-bw/2,YB-h,bw,h,10);ctx.fill();text(o.vt||fmt(v),x,YB-h-30,{f:'D',s:o.vs||40,c:col,alpha:P(k,.4,.3),max:o.lm||260});}
function quote62(x,y,w,lines,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||(60+lines.length*64);ctx.fillStyle='#fff';rr(-w/2,-h/2,w,h,28);ctx.fill();ctx.beginPath();ctx.moveTo(-w/2+120,h/2);ctx.lineTo(-w/2+90,h/2+50);ctx.lineTo(-w/2+190,h/2);ctx.fill();
  lines.forEach((s,i)=>text(s,0,-h/2+62+i*64,{f:'D',s:o.s||40,c:C.ink,max:w-60}));});}
function breadGrid62(x0,y0,cols,n,dx,dy,s,k,o={}){for(let i=0;i<n;i++){const c=i%cols,r=Math.floor(i/cols);const kk=P(k,i*(o.step??.02),.2);if(kk<=0)continue;bread62(x0+c*dx,y0+r*dy,s,{alpha:kk*(o.alpha??1),raw:o.raw});}}
/* 직접 반죽이 더 남는 돈 (한 달) — n개/하루 */
const MG=n=>n*26*450-736640;

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3')){
      const a=L('o1'),q0=K('o1',0),o2=L('o2'),q2=K('o2',0);
      text('동네 빵집 소금빵 하나',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      if(o2<0){bread62(960,460,2.6,{alpha:P(a,0,.4)});tag62(1500,700,.9,q0>=0?'3,000원':'?','#f4f0e6',{alpha:P(a,.3,.3),vc:q0>=0?'#1d2433':'#c88a00'});
        if(T>FR('o1',.5)){text('직접 반죽하면 더 남을까?',960,780,{f:'D',s:56,c:'#fff',alpha:P(T,FR('o1',.5),.3)});}}
      else{
        const show=T>FR('o2',.55);
        group(480,470,1,0,P(o2,0,.3),()=>{frozen62(0,-40,1.5);text('냉동생지',0,130,{f:'D',s:44});text(show?'800원':'?',0,205,{f:'D',s:66,c:show?CORG:C.gold});});
        group(1440,470,1,0,P(o2,.3,.3),()=>{dough62(0,-40,1.4);text('직접 반죽 재료',0,130,{f:'D',s:44});text(show?'350원':'?',0,205,{f:'D',s:66,c:show?CGRN:C.gold});});
        if(q2>=0)group(960,420,E.back(P(q2,0,.4))+.001,0,1,()=>{panel(-190,-80,380,160,{bg:'rgba(6,30,18,1)',bd:CGRN});text('+450원',0,4,{f:'D',s:72,c:CGRN});});
      }
      srcLine('예시 빵집 — 소금빵 3,000원 (아시아경제 2025.6.14 \'대형 베이커리 대체로 3,000원 안팎\') · 냉동생지 800원 · 직접 반죽 재료 350원은 예시');
    }else if(T<CT('o5')){
      const o3=L('o3'),q3=K('o3',0),o4=L('o4'),q4=K('o4',0);
      text('하루 60개 파는 빵집 · 한 달',960,160,{f:'D',s:56,c:C.gold,alpha:P(o3,0,.3)});
      rowBox(960,300,1300,'직접 반죽이 더 남기는 돈',q3>=0?'−3만 4,640':'?',q3>=0?CRED:C.gold,{vs:60,h:130,alpha:P(o3,0,.3)});
      if(o4>=0){group(560,580,1,0,P(o4,0,.3),()=>{clock62(-110,0,90,4,0);text('새벽 두 시간',-110,150,{f:'D',s:38});mixer62(160,0,.9);text('반죽 기계',160,150,{f:'D',s:38});});
        group(1380,580,1,0,q4>=0?E.back(P(q4,0,.4))+.001:0,()=>{panel(-330,-120,660,240,{bg:'rgba(40,30,0,1)',bd:CY});text('본전',0,-50,{f:'D',s:40,c:C.dim});text('하루 63개',0,40,{f:'D',s:90,c:CY});});}
      srcLine('예시 계산 (python3) — 60 × 26 × 450 = 702,000 · 새벽 52시간 × 10,320 = 536,640 + 기계 200,000 = 736,640 · 차이 −34,640');
    }else if(T<CT('o6')){
      const o5=L('o5');
      text('하루 30개만 팔아도 본전을 넘는 빵집',960,170,{f:'D',s:60,c:C.gold,alpha:P(o5,0,.3),max:1800});
      breadGrid62(240,360,6,30,130,80,.48,o5,{step:.03});
      text('?',1380,520,{f:'D',s:300,c:CRED,st:10,alpha:P(o5,.3,.3)});
      if(T>FR('o5',.5))pill('6장에서',1380,800,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o5',.5),.3)});
    }else{
      const k9=L('o6'),k10=L('o7'),q=K('o6',0);
      text('반죽을 바꾸기 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o6',.55)){['한 개 차이','새벽의 값','본전 개수','새벽 시급','손님이 더 내면'].forEach((s,i)=>pill(s,260+i*350,320,{s:30,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o6',0):FR('o6',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['빵값 · 업계 = 보도','인건비 비중 = 정부 연구 보고서','빵집 장부 = 예시'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,i===0?430:i===1?1010:1560,790,{s:27,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o8');
    text('동네 빵집 소금빵 직접 반죽 계산서',960,200,{f:'D',s:96,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('450원 · 새벽 두 시간 · 하루 63개 · 9,654원 · 28.7% · 500원',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    breadGrid62(380,520,4,8,170,110,.62,a,{step:.05});frozen62(1150,600,1,{alpha:P(a,.3,.3)});drawMascot(1550,650,.65,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 예시 빵집 ── */
  shop:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5'),s6=L('s6');
    if(s4<0){
      text(s3<0?'예시 빵집 · 사장님 혼자':'만드는 길은 두 가지',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      if(s3<0){
        const q0=K('s1',0);
        breadGrid62(130,300,10,60,92,62,.36,q0>=0?q0:-1,{step:.015});
        text(q0>=0?'하루 60개':'하루 ?개',540,740,{f:'D',s:44,c:q0>=0?'#fff':C.gold,alpha:P(a,0,.3)});
        baker62(1080,560,1.6,{alpha:P(a,.2,.3)});
        if(s2>=0){tag62(1500,330,.8,'3,000원','#f4f0e6',{alpha:P(s2,0,.3)});const q=K('s2',0);
          if(q>=0)pill('대형 베이커리 · 대체로 3,000원 안팎',1460,560,{s:30,bg:'rgba(255,255,255,.95)',alpha:P(q,0,.3)});
          if(T>FR('s2',.75))pill('입소문 난 가게 · 4,000원대 후반까지',1460,650,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('s2',.75),.3)});}
        srcLine('예시 가정 — 하루 60개 · 3,000원 · 보도: 아시아경제 2025.6.14 (대형 베이커리 대체로 3,000원 안팎 · 개인 매장 4,000원대 후반 ~ 5,000원대 초반)');
        return;}
      const q=K('s3',0);
      group(520,470,1,0,P(s3,0,.3),()=>{frozen62(0,-40,1.6);text('사다 굽기',0,150,{f:'D',s:46,c:CICE});text('반죽 · 성형 = 공장',0,215,{f:'D',s:32,c:C.dim});});
      group(1400,470,1,0,P(T,FR('s3',.65),.3),()=>{dough62(-70,-40,1.1);clock62(130,-60,64,4,0);text('새벽에 직접',0,150,{f:'D',s:46,c:CY});text('반죽 · 발효 · 성형 = 가게',0,215,{f:'D',s:32,c:C.dim});});
      text('또는',960,440,{f:'D',s:50,c:C.dim,alpha:P(T,FR('s3',.6),.3)});
      srcLine('냉동생지 = 공장에서 반죽 · 성형 · 발효까지 마치고 얼린 반죽, 매장은 해동 · 굽기 (한국경제 2026.8.29)');
      return;}
    text('소금빵 한 개 · 재료 (예시)',960,160,{f:'D',s:56,c:C.gold,alpha:P(s4,0,.3)});
    {const q=K('s4',0);group(520,430,1,0,P(s4,0,.3),()=>{panel(-360,-220,720,440,{bg:'rgba(6,13,32,1)',bd:CICE});frozen62(0,-70,1.1);text('냉동생지 한 개',0,90,{f:'D',s:40});text(q>=0?'800원':'?',0,170,{f:'D',s:74,c:q>=0?CORG:C.gold});});}
    if(s5>=0){const q=K('s5',0);group(1400,430,1,0,P(s5,0,.3),()=>{panel(-360,-220,720,440,{bg:'rgba(6,13,32,1)',bd:CY});dough62(0,-80,.9);text('밀가루 · 버터 · 소금 · 이스트',0,90,{f:'D',s:34,max:660});text(q>=0?'350원':'?',0,170,{f:'D',s:74,c:q>=0?CGRN:C.gold});});}
    if(s6>=0){pill('구울 때 얹는 버터 · 오븐 전기 = 두 길이 같아서 뺌',960,720,{s:30,bg:'rgba(255,255,255,.95)',alpha:P(s6,0,.3)});if(T>FR('s6',.6))text('한 개 차이는?',960,810,{f:'D',s:50,c:C.gold,alpha:P(T,FR('s6',.6),.3)});}
    srcLine('예시 가정 — 냉동생지 800원 · 직접 반죽 재료 350원 (파는 곳 · 크기마다 값이 달라 공식 단가 없음)',872);
  }},
  /* ── 계산기 ── */
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='800 − 350 =';bigS='450';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=parts[parts.length-1]||'0';if(parts.length>1)small=parts[0]+' −';}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('냉동생지 800원 − 직접 재료 350원',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4');
    if(c2>=0){const q=K('c2',0);rowBox(1320,320,980,'한 개 차이',q>=0?'+450원':'?',q>=0?CGRN:C.gold,{vs:56,h:120,alpha:P(c2,0,.3)});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,460,980,'하루 60개','+2만 7,000',CGRN,{vs:46,alpha:P(c3,0,.3)});rowBox(1320,580,980,'한 달 26일',q>=0?'+70만 2,000':'?',q>=0?CGRN:C.gold,{vs:52,h:110,alpha:P(c3,.6,.3)});}
    if(c4>=0)stampBox('빠진 줄이 있다',1320,750,P(c4,.2,.1)*2,{s:56,c:C.gold,bg:'rgba(40,30,0,.95)'});
    if(c2<0)text('예시 계산 (python3): 800 − 350 = 450 · 450 × 60 × 26 = 702,000',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 새벽 두 시간의 값 (어두운 장) ── */
  dawn:{draw(){
    const a=L('d1'),d2=L('d2'),d2b=L('d2b'),d3=L('d3'),d4=L('d4'),d5=L('d5'),d6=L('d6'),d7=L('d7');
    if(d3<0){
      text(d2<0?'문 열기 두 시간 전':'반죽 → 발효 → 성형',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      if(d2<0){const k=P(a,.3,2.5);clock62(560,500,190,lerp(5,7,k),0,{alpha:P(a,0,.3)});text('🌙',820,280,{s:80,alpha:P(a,0,.3)});
        baker62(1260,520,2.1,{tired:true,alpha:P(a,.3,.3)});text('새벽 5시 → 아침 7시 문 열기',960,800,{f:'D',s:40,c:'#fff',alpha:P(a,.6,.3)});}
      else{
        const q=K('d2',0),steps=[['반죽',0],['발효',.4],['성형 · 말기',-1]];
        steps.forEach(([l,d],i)=>{const x=380+i*580,k=d<0?(q>=0?P(q,0,.4):0):P(d2,d,.4);if(k<=0){if(i===2)text('?',x,430,{f:'D',s:90,c:C.gold});return;}
          group(x,430,E.back(k)+.001,0,1,()=>{panel(-230,-190,460,380,{bg:'rgba(6,13,32,1)',bd:i===1?CPU:CY});
            if(i===0){mixer62(0,-30,.95);}else if(i===1){dough62(-20,0,.8);dough62(60,-50,.45);text('⏳',140,-110,{s:54});}else{bread62(0,-30,1.2,{raw:true});}
            text(l,0,140,{f:'D',s:44,c:i===1?CPU:CY});});
          if(i<2&&k>0)arr62(x+250,430,x+330,'rgba(255,255,255,.6)',6);});
        if(d2b>=0){const qq=K('d2b',0);group(960,760,1,0,P(d2b,0,.3),()=>{clock62(-330,0,56,5,40,{bd:CPU});text(qq>=0?'발효가 끝나는 시각에 · 옆에 있어야':'발효가 끝나는 시각에',60,4,{f:'D',s:40,c:'#fff',max:760});});}
      }
      srcLine('예시 빵집 — 새벽 반죽 2시간 (반죽 · 1차 발효 · 분할 · 성형) · 실제 시간은 가게 · 반죽 양마다 다르다');
      return;}
    if(d4<0){
      text('한 식자재 회사 관계자의 말',960,160,{f:'D',s:54,c:C.gold,alpha:P(d3,0,.3)});
      const q=K('d3',0);quote62(960,380,1500,['"기술자가 직접 빵을 만들려면',q>=0?'대기 시간 포함 1박 2일"':'대기 시간 포함 ?"'],{s:48,alpha:P(d3,0,.3)});
      if(T>FR('d3',.6)){const k=P(T,FR('d3',.6),.8);text('냉동생지 = 공정의 70 ~ 95%를 미리',960,640,{f:'D',s:46,c:CICE,alpha:P(k,0,.3)});
        ctx.fillStyle='rgba(255,255,255,.12)';rr(360,700,1200,60,12);ctx.fill();hbar62(360,700,1200*.7,60,'rgba(159,216,255,.9)',k);hbar62(360+840,700,1200*.25,60,'rgba(159,216,255,.45)',P(k,.5,.5));
        text('70%',360+840,800,{f:'D',s:32,c:CICE,alpha:P(k,.4,.3)});text('95%',360+1140,800,{f:'D',s:32,c:CICE,alpha:P(k,.8,.3)});}
      srcLine('한국경제 2026.5.10 — 한 식자재 회사 냉동생지 공장 르포 (회사 관계자의 말)');
      return;}
    text('한 달 · 직접 반죽에 드는 돈 (예시)',960,160,{f:'D',s:54,c:C.gold,alpha:P(d4,0,.3)});
    {const q=K('d4',0);rowBox(960,290,1500,'새벽 2시간 × 26일 = 52시간 × 1만 320원',q>=0?'53만 6,640':'?',q>=0?CRED:C.gold,{vs:48,ls:32,alpha:P(d4,0,.3)});}
    if(d5>=0){const q=K('d5',0);group(250,410,1,0,P(d5,0,.3),()=>mixer62(0,0,.42));rowBox(1010,410,1400,'반죽기 · 발효기 1,200만 나누기 60달',q>=0?'20만':'?',q>=0?CRED:C.gold,{vs:48,ls:32,alpha:P(d5,0,.3)});}
    if(d6>=0){const q0=K('d6',0),q1=K('d6',1);
      rowBox(960,540,1500,'합계 · 새벽 값 + 기계 값',q0>=0?'73만 6,640':'?',q0>=0?CRED:C.gold,{vs:52,h:110,alpha:P(d6,0,.3)});
      rowBox(960,670,1500,'직접 반죽이 아낀 돈 (450원 × 60개 × 26일)','70만 2,000',CGRN,{vs:48,ls:32,alpha:P(T,FR('d6',.45),.3)});
      if(q1>=0)group(620,795,E.back(P(q1,0,.4))+.001,0,1,()=>{panel(-330,-55,660,110,{bg:'rgba(40,10,10,1)',bd:CRED});text('한 달 −3만 4,640',0,4,{f:'D',s:54,c:CRED});});}
    if(d7>=0){const q=T-KE('d7',.8);if(q>=0)stampBox('재료로는 남고 · 장부로는 밑진다',1380,795,q-.05,{s:42,c:CRED,bg:'rgba(40,10,10,1)'});}
    if(d6<0)srcLine('최저시급 2026 = 1만 320원 · 새벽 시간 · 기계값은 예시 (python3: 52 × 10,320 = 536,640 · 12,000,000 나누기 60 = 200,000)');
  }},
  /* ── 본전은 하루 몇 개 ── */
  be:{draw(){
    const a=L('b1'),b2=L('b2'),b2b=L('b2b'),b3=L('b3'),b4=L('b4'),b5=L('b5'),b6=L('b6');
    text('하루 개수에 따라 · 직접 반죽이 더 남기는 돈 (한 달)',960,160,{f:'D',s:48,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=300,XS=6.6,YZ=600,HM=.0002,xa=n=>X0+n*XS,ya=v=>YZ-v*HM;
    ctx.save();ctx.globalAlpha*=P(a,0,.3);
    ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=3;line(X0,YZ,X0+200*XS+30,YZ);line(X0,ya(-800000),X0,ya(1700000));
    text('0원',X0-20,YZ,{a:'right',f:'D',s:26,c:C.dim});
    [0,50,100,150,200].forEach(n=>{ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(xa(n)-2,YZ-8,4,16);text(n+'개',xa(n),800,{f:'D',s:26,c:C.dim});});text('하루 개수',X0+200*XS+30,836,{a:'right',f:'D',s:24,c:C.dim});
    /* 선 */
    const k=P(a,.4,1.6);if(k>0){ctx.strokeStyle=CY;ctx.lineWidth=7;ctx.beginPath();const nn=200*E.out(k);ctx.moveTo(xa(0),ya(MG(0)));ctx.lineTo(xa(nn),ya(MG(nn)));ctx.stroke();}
    ctx.restore();
    if(b2>=0){const q=K('b2',0);if(q>=0){const x=xa(63);ctx.save();ctx.setLineDash([12,10]);ctx.strokeStyle=CGRN;ctx.lineWidth=4;line(x,250,x,780);ctx.restore();
      group(x,250,E.back(P(q,0,.4))+.001,0,1,()=>{panel(-130,-40,260,80,{bg:'rgba(6,30,18,1)',bd:CGRN});text('본전 63개',0,3,{f:'D',s:38,c:CGRN});});}
      else text('?',xa(63),300,{f:'D',s:80,c:C.gold});
      if(T>FR('b2',.2)&&b6<0)text('73만 6,640 나누기 450원 = 1,637개',1330,700,{f:'D',s:30,c:'#fff',alpha:P(T,FR('b2',.2),.3)});}
    const pt=(n,v,col,lab,t0,dx,dy,al)=>{if(t0<0)return;const kk=P(t0,0,.4);if(kk<=0)return;ctx.fillStyle=col;ctx.beginPath();ctx.arc(xa(n),ya(v),14*E.back(kk),0,7);ctx.fill();text(lab,xa(n)+dx,ya(v)+dy,{a:al,f:'D',s:34,c:col,alpha:kk,max:420});};
    if(b2b>=0){const q=K('b2b',0);pt(60,MG(60),CORG,'60개 · −3만 4,640',q>=0?q:-1,-24,-40,'right');}
    if(b3>=0){const q=K('b3',0);pt(30,MG(30),CRED,'30개 · −38만 5,640',q>=0?q:-1,-24,-40,'right');}
    if(b4>=0){pt(100,MG(100),CGRN,'100개 · +43만 3,360',K('b4',0),24,48,'left');pt(200,MG(200),CGRN,'200개 · +160만 3,360',K('b4',1),-24,-40,'right');}
    if(b5>=0){const q=K('b5',0);if(q>=0){const v=200*26*450-1004960;ctx.fillStyle=CBL;ctx.beginPath();ctx.arc(xa(200),ya(v),12,0,7);ctx.fill();text('새벽 3시간이면 133만 5,040',xa(200)-20,ya(v)+100,{a:'right',f:'D',s:30,c:CBL,alpha:P(q,0,.3)});}}
    if(b6>=0){const q=T-KE('b6',.8);if(q>=0)stampBox('많이 팔수록 직접 반죽',1500,660,q-.05,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});
      if(T>FR('b6',.15))pill('직접 = 매달 같은 돈 · 생지 = 한 개마다',1460,740,{s:28,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('b6',.15),.3)});}
    if(b6<0)srcLine('예시 계산 (python3) — 하루 n개 × 26일 × 450원 − 736,640 · 본전 736,640 나누기 450 나누기 26 = 62.96개 · 3시간이면 고정 1,004,960');
  }},
  /* ── 사장님 손이 공짜라면 ── */
  free:{draw(){
    const a=L('f1'),f2=L('f2'),f3=L('f3'),f4=L('f4'),f4b=L('f4b'),f5=L('f5'),f6=L('f6');
    if(f3<0){
      text(f2<0?'사장님 시간은 공짜?':'거꾸로 재기',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      baker62(480,520,2.2,{alpha:P(a,0,.3)});if(f2<0){text('월급 0원 = 공짜?',1260,480,{f:'D',s:70,c:'#fff',alpha:P(a,.5,.3)});text('?',1260,650,{f:'D',s:120,c:C.gold,alpha:P(a,.8,.3)});}
      else{group(1240,480,1,0,P(f2,0,.3),()=>{panel(-560,-200,1120,400,{bg:'rgba(6,13,32,1)',bd:CY});text('(아낀 돈 − 기계 20만)',0,-110,{f:'D',s:48});text('나누기 새벽 52시간',0,-20,{f:'D',s:48});
        const q=K('f2',0);text(q>=0?'= 사장님 새벽 시급':'= ?',0,100,{f:'D',s:62,c:q>=0?CY:C.gold});});}
      srcLine('예시 계산 — 사장님이 새벽 두 시간을 들여 아낀 돈을 그 시간으로 나눈 값 (세금 · 보험 · 감가 외 비용은 뺐다)');
      return;}
    if(f5<0){
      text('사장님 새벽 시급 (예시)',960,160,{f:'D',s:56,c:C.gold,alpha:P(f3,0,.3)});
      const X0=520,WW=1100,MX=20000,rows=[['하루 30개',2904,CRED,f4>=0?K('f4',0):-1,'2,904원'],['하루 60개',9654,CORG,K('f3',0),'9,654원'],['하루 63개 (본전)',10320,CY,f4b>=0?K('f4b',0):-1,'1만 320원'],['하루 100개',18654,CGRN,f4>=0?K('f4',1):-1,'1만 8,654원']];
      const mx=X0+WW*10320/MX;ctx.save();ctx.setLineDash([12,10]);ctx.strokeStyle='rgba(255,197,49,.7)';ctx.lineWidth=3;line(mx,250,mx,760);ctx.restore();text('최저시급 1만 320원',mx,236,{f:'D',s:28,c:CY,alpha:P(f3,.2,.3)});
      rows.forEach(([l,v,col,q,vt],i)=>{const y=290+i*115;text(l,X0-30,y+30,{a:'right',f:'D',s:34,alpha:P(f3,0,.3),max:440});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,60,10);ctx.fill();
        const k=q>=0?P(q,0,.5):0;hbar62(X0,y,WW*v/MX,60,col,k);if(k>0)text(vt,X0+WW*v/MX+20,y+32,{a:'left',f:'D',s:40,c:col,alpha:P(k,.4,.3)});});
      if(f3>=0&&T>FR('f3',.25)&&f4<0)text('70만 2,000 − 20만 = 50만 2,000 · 나누기 52시간',960,800,{f:'D',s:32,c:'#fff',alpha:P(T,FR('f3',.25),.3)});
      srcLine('예시 계산 (python3) — 30개 151,000 · 60개 502,000 · 100개 970,000 나누기 52 = 2,904 · 9,654 · 18,654원 · 63개면 10,320원');
      return;}
    text('그 두 시간의 값',960,160,{f:'D',s:56,c:C.gold,alpha:P(f5,0,.3)});
    group(560,450,1,0,P(f5,0,.3),()=>{panel(-330,-220,660,440,{bg:'rgba(6,13,32,1)',bd:CPU});text('💤',0,-60,{s:130});text('두 시간 더 자기',0,120,{f:'D',s:44,c:CPU});});
    group(1360,450,1,0,P(f5,.4,.3),()=>{panel(-330,-220,660,440,{bg:'rgba(6,13,32,1)',bd:CY});bread62(-70,-60,.8);bread62(90,-40,.6,{raw:true});text('다른 빵 하나 더',0,120,{f:'D',s:44,c:CY});});
    if(f6>=0){const q=T-KE('f6',.8);if(q>=0)stampBox('공짜 손 = 계산서에서 안 보이는 줄',960,770,q-.05,{s:46,c:CRED,bg:'rgba(40,10,10,1)'});}
  }},
  /* ── 빵값의 28.7% ── */
  ind:{draw(){
    const a=L('i1'),i2=L('i2'),i3=L('i3'),i3b=L('i3b'),i4=L('i4'),i5=L('i5'),i6=L('i6'),i7=L('i7');
    if(i4<0){
      text('제조 비용 중 비중 (2022)',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      const X0=640,WW=1000,rows=[['빵 · 인건비',28.7,CRED,i2>=0?K('i2',0):-1,290],['식품제조업 · 인건비',8.1,CGRY,i3>=0?L('i3'):-1,390]];
      if(i2<0){bread62(960,480,2.2,{alpha:P(a,0,.3)});text('빵값은 어디로?',960,720,{f:'D',s:50,alpha:P(a,.3,.3)});}
      if(i2>=0&&K('i2',0)<0){text('빵 · 인건비',X0-30,320,{a:'right',f:'D',s:34,max:560});text('?',X0+120,320,{f:'D',s:70,c:C.gold});}
      rows.forEach(([l,v,col,q,y])=>{if(q<0)return;text(l,X0-30,y+30,{a:'right',f:'D',s:34,max:560});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,60,10);ctx.fill();const k=P(q,0,.5);hbar62(X0,y,WW*v/100,60,col,k);if(k>0)text(v+'%',X0+WW*v/100+20,y+32,{a:'left',f:'D',s:44,c:col,alpha:P(k,.4,.3)});});
      if(i3>=0){const q=K('i3',0);if(q>=0)pill('세 배가 넘는다',1480,300,{s:36,bg:'rgba(255,197,49,.95)',alpha:P(q,0,.3)});if(T>FR('i3',.6))pill('2018 → 2022 · +12.1%p',1480,400,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('i3',.6),.3)});}
      if(i3b>=0){const q=K('i3b',0);[['빵 · 원재료비',50.1,CORG,q>=0?P(q,0,.5):0,540],['식품제조업 · 원재료비',74.5,CGRY,P(T,FR('i3b',.4),.5),640]].forEach(([l,v,col,k,y])=>{text(l,X0-30,y+30,{a:'right',f:'D',s:34,alpha:P(i3b,0,.3),max:560});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,60,10);ctx.fill();hbar62(X0,y,WW*v/100,60,col,k);if(k>0)text(v+'%',X0+WW*v/100+20,y+32,{a:'left',f:'D',s:44,c:col,alpha:P(k,.4,.3)});});}
      srcLine('공정위 \'제빵산업 시장분석 및 주요 규제 경쟁영향평가\' 보고서 (국립공주대 산학협력단) — 아시아경제 2025.7.19 인용 · 2022년 기준');
      return;}
    if(i7<0){
      text(i5<0?'빵 만드는 회사의 몫':'국내 냉동생지 시장 (업계 추산)',960,160,{f:'D',s:56,c:C.gold,alpha:P(i4,0,.3)});
      if(i5<0){const q=K('i4',0);group(560,470,1,0,P(i4,0,.3),()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:CRED});text('빵류 제조업',0,-110,{f:'D',s:42,c:C.dim});text(q>=0?'3.2%':'?',0,30,{f:'D',s:120,c:q>=0?CRED:C.gold});text('영업이익률',0,140,{f:'D',s:36});});
        group(1360,470,1,0,P(i4,.6,.3),()=>{panel(-330,-200,660,400,{bg:'rgba(6,13,32,1)',bd:CGRY});text('식료품제조업 전체',0,-110,{f:'D',s:42,c:C.dim});text('3.7%',0,30,{f:'D',s:120,c:'#fff'});text('영업이익률',0,140,{f:'D',s:36});});
        srcLine('같은 보고서 — 빵류제조업 영업이익률 2022년 3.2% (머니투데이 2025.9.7 인용)');return;}
      const YB=700,HM=.032,q=K('i5',0);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(200,YB,1100,YB);
      col62(420,YB,220,9900,HM,CICE,q>=0?P(q,0,.5):0,'지금',{vt:'약 9,900억',lm:300});
      col62(860,YB,220,13000,HM,'rgba(159,216,255,.55)',P(T,FR('i5',.65),.5),'5년 안 (예상)',{vt:'1조 3,000억',lm:300});
      frozen62(1460,360,1.1,{alpha:P(i5,0,.3)});
      if(i6>=0){const qq=K('i6',0);pill('공정 비용 40 ~ 50% 절감 = 회사 설명',1460,600,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(i6,0,.3)});if(T>FR('i6',.6))pill('이 편 계산엔 안 씀',1460,700,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('i6',.6),.3)});}
      srcLine('한국경제 2026.5.10 (시장 9,900억 → 5년 내 1조 3,000억, 업계 예상) · 한국경제 2026.8.29 (공정 비용 40 ~ 50% · 회사 설명)');
      return;}
    text('손이 비싼 음식일수록',960,160,{f:'D',s:56,c:C.gold,alpha:P(i7,0,.3)});
    group(500,460,1,0,P(i7,0,.3),()=>{baker62(0,0,1.8);text('가게의 손',0,200,{f:'D',s:44});});arr62(780,460,1140,CY,12);
    group(1420,460,1,0,P(i7,.3,.3),()=>{ctx.fillStyle='#cfd6e4';rr(-220,-160,440,260,14);ctx.fill();ctx.fillStyle='#9aa4b8';[-150,-50,50,150].forEach(x=>ctx.fillRect(x-25,-220,50,60));frozen62(0,-30,.8);text('공장',0,200,{f:'D',s:44});});
    {const q=T-KE('i7',.8);if(q>=0)stampBox('돈이 공장 쪽으로 흐른다',960,760,q-.05,{s:50,c:C.gold,bg:'rgba(40,30,0,1)'});}
  }},
  /* ── 손님이 500원 더 내면 ── */
  prem:{draw(){
    const a=L('p1'),p2=L('p2'),p3=L('p3'),p4=L('p4'),p5=L('p5'),p6=L('p6'),p7=L('p7');
    if(p3<0){
      text(p2<0?'하루 30개 파는 빵집은?':'같은 말, 다른 뜻',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      if(p2<0){breadGrid62(260,330,6,30,130,85,.5,a,{step:.03});text('그만둬야 할까?',1400,480,{f:'D',s:66,alpha:P(a,.5,.3)});text('?',1400,650,{f:'D',s:140,c:C.gold,alpha:P(a,.8,.3)});return;}
      group(520,460,1,0,P(p2,0,.3),()=>{panel(-360,-230,720,460,{bg:'rgba(6,13,32,1)',bd:CORG});bread62(0,-60,1.3);text('🔥',150,-140,{s:60});text('매장에서 막 구운 빵',0,110,{f:'D',s:42,c:CORG});});
      {const q=K('p2',0);group(1400,460,1,0,P(T,FR('p2',.3),.3),()=>{panel(-360,-230,720,460,{bg:'rgba(6,13,32,1)',bd:CY});dough62(-80,-60,.8);bread62(110,-50,.7);text('반죽부터 매장에서',0,110,{f:'D',s:42,c:CY});});
        if(q>=0)stampBox('같은 뜻이 아닐 수 있다',960,770,q-.05,{s:46,c:C.gold,bg:'rgba(40,30,0,1)'});}
      srcLine('한국경제 2026.8.29 — \'갓 구운 빵\'과 \'처음부터 만든 빵\'은 다르다 (매장에서 막 구웠다는 설명이 반죽부터 만들었다는 뜻은 아닐 수 있다)');
      return;}
    if(p7<0){
      text('손님이 처음부터 만든 빵에 500원 더 내면 (예시)',960,160,{f:'D',s:48,c:C.gold,alpha:P(p3,0,.3),max:1800});
      {const q=K('p3',0);tag62(400,330,.75,'3,000원','#f4f0e6',{alpha:P(p3,0,.3)});arr62(600,330,760,CY,8);tag62(980,330,.75,q>=0?'3,500원':'?','#fff3c4',{alpha:P(p3,.3,.3),top:'처음부터 만든',vc:q>=0?'#1d6b3a':'#c88a00'});}
      if(p4>=0){/* 숫자줄 0 ~ 120 */const X0=260,XS=11,Y=560;ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=4;line(X0,Y,X0+120*XS,Y);[0,30,60,90,120].forEach(n=>{line(X0+n*XS,Y-12,X0+n*XS,Y+12);text(n+'개',X0+n*XS,Y+44,{f:'D',s:26,c:C.dim});});
        text('본전 · 하루',X0-10,Y-70,{a:'left',f:'D',s:32,c:C.dim});const q=K('p4',0),k=q>=0?E.out(P(q,0,.8)):0,n=lerp(63,30,k);
        ctx.save();ctx.globalAlpha*=.4;ctx.fillStyle=CY;ctx.beginPath();ctx.arc(X0+63*XS,Y,16,0,7);ctx.fill();ctx.restore();
        ctx.fillStyle=k>0?CGRN:CY;ctx.beginPath();ctx.arc(X0+n*XS,Y,22,0,7);ctx.fill();text(k>0?'30개':'63개',X0+n*XS,Y-50,{f:'D',s:44,c:k>0?CGRN:CY});
        if(T>FR('p4',.1))text('차이 450 → 950원',1240,330,{a:'left',f:'D',s:44,c:CGRN,alpha:P(T,FR('p4',.1),.3)});}
      if(p5>=0){const q=K('p5',0);rowBox(960,700,1300,'하루 30개 · 30 × 26 × 950 − 73만 6,640',q>=0?'+4,360원':'?',q>=0?CGRN:C.gold,{vs:52,ls:32,h:110,alpha:P(p5,0,.3)});}
      if(p6>=0){const q=K('p6',0);if(q>=0){ctx.fillStyle=`rgba(6,13,32,${P(q,0,.2)})`;ctx.fillRect(200,640,1520,130);}if(q>=0)stampBox('손님이 모르면 · 사장님 혼자 내는 비용',960,705,q-.05,{s:46,c:CRED,bg:'rgba(40,10,10,1)'});}
      srcLine('예시 계산 (python3) — 736,640 나누기 950 나누기 26 = 29.8개 · 30 × 26 × 950 = 741,000 − 736,640 = 4,360 · 손님이 더 내는 500원은 예시');
      return;}
    text('같은 이름의 빵, 다른 값',960,160,{f:'D',s:56,c:C.gold,alpha:P(p7,0,.3)});
    group(560,450,1,0,P(p7,0,.3),()=>{bread62(0,-80,1.2);text('원조로 알려진 일본의 한 빵집',0,70,{f:'D',s:36,c:C.dim,max:640});text('120엔 · 약 1,150원',0,150,{f:'D',s:56});});
    group(1360,450,1,0,P(p7,.5,.3),()=>{bread62(0,-80,1.4);text('국내 대형 베이커리',0,70,{f:'D',s:36,c:C.dim,max:640});text('3,000원 안팎',0,150,{f:'D',s:56,c:CY});});
    {const q=K('p7',0);if(q>=0)pill('무엇이 들어갔는지 · 크기 · 토핑에 따라',960,760,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(q,0,.3)});}
    srcLine('아시아경제 2025.6.14 — 원조로 알려진 일본 빵집 120엔(약 1,150원) · 국내 대형 베이커리 대체로 3,000원 안팎 (환율 · 크기 · 재료가 달라 단순 비교 아님)');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5'),k6=L('k6'),k7=L('k7');
    text('가정이 다르면 · 본전 하루 개수',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    if(k5>=0&&k6<0){
      group(560,480,1,0,P(k5,0,.3),()=>{panel(-340,-220,680,440,{bg:'rgba(6,13,32,1)',bd:CICE});frozen62(0,-60,1.1);text('필요한 만큼 꺼내 굽기',0,120,{f:'D',s:40,c:CICE});});
      group(1360,480,1,0,P(T,FR('k5',.5),.3),()=>{panel(-340,-220,680,440,{bg:'rgba(6,13,32,1)',bd:CRED});dough62(-60,-60,.9);text('🗑',120,-60,{s:80});text('그날 다 굽거나 버리기',0,120,{f:'D',s:40,c:CRED});});
      srcLine('한국경제 2026.8.29 — 냉동생지는 필요한 수량만 구워 폐기도 줄일 수 있다 (업계 설명)');return;}
    const X0=600,WW=1000,MX=130,rows=[['기준 (생지 800 · 2시간)',63,CY,a,0,.5],['생지 600원',113,CRED,k2,K('k2',0)],['생지 1,000원',44,CGRN,k2,K('k2',1)],['새벽 1시간',40,CGRN,k3,K('k3',0)],['새벽 3시간',86,CRED,k3,K('k3',1)],['기계가 이미 있으면',46,CGRN,k4,K('k4',0)],['남는 반죽 한 달 7만',69,CORG,k6,K('k6',0)]];
    const lx=X0+WW*63/MX;ctx.save();ctx.setLineDash([12,10]);ctx.strokeStyle='rgba(255,197,49,.6)';ctx.lineWidth=3;line(lx,240,lx,800);ctx.restore();
    rows.forEach(([l,v,col,t0,q],i)=>{if(t0<0)return;const y=250+i*78;text(l,X0-30,y+26,{a:'right',f:'D',s:30,alpha:P(t0,0,.3),max:520});
      const k=i===0?P(a,.5,.5):(q>=0?P(q,0,.5):0);hbar62(X0,y,WW*v/MX,50,col,k);if(k>0)text(v+'개',X0+WW*v/MX+18,y+27,{a:'left',f:'D',s:36,c:col,alpha:P(k,.4,.3)});});
    if(k7>=0){ctx.fillStyle=`rgba(6,13,32,${P(k7,0,.3)})`;ctx.fillRect(460,770,1000,90);stampBox('생지 · 재료 · 새벽 · 기계 = 예시',960,815,P(k7,0,.2)*2,{s:40,c:C.gold,bg:'rgba(40,30,0,1)'});}
    else srcLine('예시 계산 (python3) — 본전 = (새벽 시간 × 26일 × 10,320 + 기계 20만) 나누기 (생지 − 재료 350) 나누기 26 · 남는 반죽 = 10일 × 20개 × 350원');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('바꾸기 전에 볼 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','한 개 차이','생지 값 − 직접 재료값','오늘: 800 − 350 = 450원'],['q3','새벽 시간','하루 몇 시간 × 얼마로 재나','오늘: 2시간 · 53만 6,640'],['q4','기계 값','반죽기 · 발효기 나누기 몇 년','오늘: 한 달 20만'],
      ['q5','하루 개수','본전보다 많이? · 남는 반죽','오늘: 60개 (본전 63)'],['q6','손님이 더 내는 값','처음부터 만든 빵의 값','오늘: +500원이면 본전 30']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:38,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('생지 900원 · 재료 400원 · 새벽 하루 1시간 반 × 최저시급 · 기계는 이미 있음 (예시)',0,-250,{f:'D',s:32,max:1540});
      text('본전은 하루 몇 개?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('새벽 값: 1.5시간 × 26일 × 1만 320원',0,-60,{f:'D',s:40,alpha:P(b,0,.3),max:1540});text('한 개 차이: 900 − 400 = 500원',0,10,{f:'D',s:40,alpha:P(b,1.2,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('40만 2,480',-380,150,{f:'D',s:76,c:CRED,alpha:P(k,0,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('하루 31개',380,150,{f:'D',s:80,c:CGRN,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('e1'),c=KE('e4',.8);
    if(c<0){
      text('동네 빵집 소금빵 직접 반죽 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      breadGrid62(170,330,3,9,150,110,.55,a,{step:.05});frozen62(320,720,.8,{alpha:P(a,.2,.3)});
      const b=L('e2'),b2=L('e3'),b3=L('e3b');
      const rows=[['한 개 차이 (생지 800 − 재료 350)','+450원',CGRN,b,.2],['새벽 두 시간 + 기계 · 한 달','73만 6,640',CRED,b2,.2],['본전 · 하루 60개면','63개 · −3만 4,640',CY,b2,2.5],['새벽 시급 · 손님 +500원','2,904 ~ 1만 8,654 · 30개',CY,b3,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,280+i*130,1240,l,v,col,{alpha:kk,ls:30,vs:38});});
    }else{
      breadGrid62(380,300,9,27,135,90,.55,1,{step:0});mixer62(1640,420,.7);
      stampBox('고급의 표시가 아니라 · 많이 파는 가게의 방식',960,770,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('e5');if(e>=0&&L('e6')<0)pill('빵값 · 업계 = 보도 · 정부 연구 보고서 · 장부 = 예시 · 권유 아님 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('e6');if(f>=0&&L('e7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 동네 소금빵은 얼마일까요?',0,4,{s:36,w:900,c:C.ink,max:1060});});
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
