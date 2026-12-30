/* ── LF.67 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(광어 1kg 2만 5,300 · +17% · 광어 집 한 달 380만 → 102만 — 예시 계산)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + 위에 횟집 · 광어 · 빨간 가격 칩(S6),
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + 메뉴판 · 가격표 두 장(광어 ↑ · 방어 ↓),
   C안 = S10 두 장면 좌우(광어만 접시 ↔ 반반 접시) + 걱정하는 계산이, 제목은 T3(답 숨김) — 숫자는 접시 위 가격만.
   상표 · 실존 가게 이름 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    shop67(420,330,.95,{});flounder67(980,300,1.3,{});
    group(1500,300,1,0,1,()=>{ctx.fillStyle='rgba(40,10,10,.95)';rr(-360,-150,720,300,24);ctx.fill();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=8;rr(-360,-150,720,300,24);ctx.stroke();
      text('광어 1kg',0,-80,{f:'D',s:56,c:'#fff'});text('2만 5,300원',0,20,{f:'D',s:96,c:'#FF6B6B'});text('1년 전보다 +17%',0,110,{f:'D',s:44,c:'#ffd0d0'});});
    bottomShade(560);grain();
    tagBox('예시 계산 · 노량진 경락가',50,640,'#FFC531','#1d2433',36);
    bigLine('광어값 17% 올랐을 뿐인데',50,800,110,'#fff',{max:1820});
    bigLine('남는 돈 380만 → 102만(?)',50,970,124,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    menu67(480,300,1.05,[['광어회 한 접시','5만 원'],['방어회','시가']],{title:'메뉴판',rot:-.04});
    tag67(1080,300,.95,'광어 1kg','2만 5,300','1년 전 2만 1,600',CRED,{rot:.03});
    tag67(1600,300,.95,'방어 1kg','1만 5,100','1년 전 2만 6,600',CGRN,{rot:-.03});
    bottomShade(600);grain();
    tagBox('예시 사장님 말 · 광어회만 파는 횟집',50,680,'#e0242c','#fff',40);
    bigLine('"광어값만 올랐는데 남는 돈이 3분의 1도 안 돼요"',50,840,84,'#FFD23F',{max:1820});
    bigLine('한 달 380만 → 102만',50,990,104,'#fff',{max:1820});
  }else{
    nightBG();
    group(500,330,1,0,1,()=>{ctx.fillStyle='rgba(40,10,10,.9)';rr(-400,-260,800,520,28);ctx.fill();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=8;rr(-400,-260,800,520,28);ctx.stroke();plate67(0,-20,1.35,0);text('광어만',0,-200,{f:'D',s:64,c:'#fff'});text('5만 원',0,200,{f:'D',s:56,c:'#FFD23F'});});
    group(1420,330,1,0,1,()=>{ctx.fillStyle='rgba(8,40,24,.9)';rr(-400,-260,800,520,28);ctx.fill();ctx.strokeStyle='#35E08A';ctx.lineWidth=8;rr(-400,-260,800,520,28);ctx.stroke();plate67(0,-20,1.35,.5);text('광어 · 방어 반반',0,-200,{f:'D',s:64,c:'#fff',max:720});text('5만 원',0,200,{f:'D',s:56,c:'#FFD23F'});});
    text('VS',960,330,{f:'D',s:110,c:'#FFD23F',st:14});
    drawMascot(960,560,.5,'worry');
    bottomShade(600);grain();
    tagBox('같은 골목 · 같은 값 · 같은 손님 수',50,690,'#2f7de1','#fff',40);
    bigLine('같은 겨울, 어느 횟집이',50,850,108,'#fff',{max:1820});
    bigLine('더 남길까?',50,1000,120,'#FFD23F',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
