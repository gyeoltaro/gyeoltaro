/* ── LF.69 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(따로 9,500 · 세트 7,500 · 한 개 +1,900원 — 예시 계산)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + 위에 쟁반 세트 · 영수증 칩(S6),
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + 두 손님,
   C안 = T9 손님 쪽 질문(답 숨김) + 걱정하는 계산이 · 메뉴판 장면 — 숫자는 메뉴판 속 값만.
   상표 · 실존 가게 이름 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    tray69(560,330,1.35,{});
    receipt69(1420,310,1,[['따로','9,500원'],['세트','7,500원','#c0242c'],['한 개 더 남김','+1,900원','#1c8a4a']],{title:'예시 계산',rot:.04});
    bottomShade(560);grain();
    tagBox('예시 동네 버거 가게 · 재료비 포함 계산',50,650,'#FFC531','#1d2433',36);
    bigLine('2,000원 깎아 준 세트가',50,800,116,'#fff',{max:1820});
    bigLine('1,900원 더 남긴다(?)',50,970,126,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    guest69(440,400,1.15,'#8a5a3a',['🍔','🍟','🥤'],{});
    guest69(1000,400,1.15,'#2f7de1',['🍔'],{});
    group(1520,300,1,0,1,()=>{ctx.fillStyle='rgba(6,13,32,.95)';rr(-330,-200,660,400,24);ctx.fill();ctx.strokeStyle='#FFC531';ctx.lineWidth=6;rr(-330,-200,660,400,24);ctx.stroke();
      text('같은 세트 7,500원',0,-120,{f:'D',s:50,c:'#fff'});text('−2,000원',0,-10,{f:'D',s:84,c:'#FF6B6B'});text('+1,900원',0,110,{f:'D',s:84,c:'#35E08A'});});
    bottomShade(600);grain();
    tagBox('예시 사장님 말 · 동네 버거 가게',50,690,'#e0242c','#fff',40);
    bigLine('"세트는 팔수록 손해 같아요"',50,850,112,'#FFD23F',{max:1820});
    bigLine('손님 절반이면 본전인 계산',50,1000,100,'#fff',{max:1820});
  }else{
    nightBG();
    group(620,320,1,0,1,()=>{ctx.fillStyle='#1b2030';rr(-470,-260,940,520,26);ctx.fill();ctx.strokeStyle='#FFC531';ctx.lineWidth=8;rr(-470,-260,940,520,26);ctx.stroke();
      text('MENU',0,-205,{f:'D',s:56,c:'#FFC531'});
      [['🍔','버거','5,000'],['🍟','감자','2,500'],['🥤','콜라','2,000']].forEach(([e,n,p],i)=>{emoji(e,-360,-110+i*100,70);text(n,-290,-108+i*100,{a:'left',f:'D',s:52,c:'#fff'});text(p,400,-108+i*100,{a:'right',f:'D',s:56,c:'#fff'});});
      ctx.fillStyle='rgba(255,197,49,.2)';rr(-440,170,880,80,16);ctx.fill();text('세트',-290,210,{a:'left',f:'D',s:56,c:'#FFC531'});text('7,500',400,210,{a:'right',f:'D',s:64,c:'#FFC531'});});
    drawMascot(1450,360,.95,'worry');
    bottomShade(600);grain();
    tagBox('예시 가격 · 감자와 콜라의 재료비',50,690,'#2f7de1','#fff',40);
    bigLine('버거 세트 7,500원',50,850,112,'#fff',{max:1820});
    bigLine('정말 2,000원 싼 걸까?',50,1000,120,'#FFD23F',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
