/* ── LF.39 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(닫는 값 1,386만 · 한 달 적자 80만 · 17개월 · 지연 추가 비용 평균 1,524만)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 · S6 숫자를 장면 속 물건(셔터 내린 가게 + 계산기 화면) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말) · S4 따옴표 글씨 + S2 가게 가득,
   C안 = T3 질문(답 숨김) · S5 걱정하는 계산이 + 달력 '?원'.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function calcScreen39(x,y,s,small,big,col){group(x,y,s,-.05,1,()=>{ctx.fillStyle='#1d2230';rr(-230,-150,460,300,40);ctx.fill();ctx.fillStyle='#c9e6bf';rr(-200,-120,400,170,22);ctx.fill();
  text(small,180,-80,{a:'right',s:26,w:800,c:'#4a5a44',max:370});text(big,180,0,{a:'right',f:'D',s:80,c:col||'#c0392b',max:370});
  for(let i=0;i<4;i++){ctx.fillStyle=i===3?'#ff4d4d':'#323a50';rr(-200+i*102,72,86,56,14);ctx.fill();}});}
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    shop39(560,330,1.0,{shut:.6,rent:true,rentY:-40});
    calcScreen39(1380,300,1.3,'1,386만 나누기 80만','17개월','#c0392b');
    bottomShade(540);grain();
    tagBox('중기중앙회 조사 2026 · 폐업 1,749명',50,650,'#FFC531','#1d2433',40);
    bigLine('닫는 값 1,386만 원 아끼려다',50,800,122,'#fff',{max:1820});
    bigLine('1,524만 원 더 나갔다(?)',50,970,132,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    shop39(700,320,1.1,{shut:.3,rent:true,rentY:-40});boss39(1300,560,2.5,{});
    group(1560,210,1,.04,1,()=>{ctx.fillStyle='#fff';rr(-230,-70,460,140,14);ctx.fill();ctx.fillStyle='#c0392b';rr(-230,-70,460,50,14);ctx.fill();ctx.fillRect(-230,-36,460,16);text('한 달 장부 (예시)',0,-44,{f:'D',s:30,c:'#fff'});text('−80만 원',0,30,{f:'D',s:64,c:'#c0392b'});});
    bottomShade(580);grain();
    tagBox('예시 가게 · 한 달 적자 80만 원',50,660,'#e0242c','#fff',42);
    bigLine('"조금만 더 버텨 보자"',50,810,128,'#fff',{max:1820});
    bigLine('17개월이면 폐업 비용 두 번',50,975,124,'#FFD23F',{max:1820});
  }else{
    nightBG();shop39(380,310,.8,{shut:.5});drawMascot(1000,300,.9,'worry');
    group(1560,300,1.25,-.05,1,()=>{ctx.fillStyle='#fff';rr(-200,-160,400,320,14);ctx.fill();ctx.fillStyle='#c0392b';rr(-200,-160,400,70,14);ctx.fill();ctx.fillRect(-200,-110,400,20);
      text('버티는 한 달',0,-122,{f:'D',s:36,c:'#fff'});for(let i=0;i<8;i++){ctx.fillStyle=i<5?'#ff4d4d':'#e6e6e6';rr(-170+(i%4)*86,-60+Math.floor(i/4)*60,74,50,6);ctx.fill();}text('?원',0,110,{f:'D',s:90,c:'#c0392b'});});
    bottomShade(600);grain();
    tagBox('폐업 결심 → 실제 폐업 평균 16.7개월',50,650,'#e0242c','#fff',40);
    bigLine('문 닫기를 미루는 한 달,',50,800,124,'#fff',{max:1820});
    bigLine('진짜 값은 얼마일까?',50,970,132,'#FF4D4D',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
