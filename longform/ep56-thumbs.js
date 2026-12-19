/* ── LF.56 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(처음 걸리면 7일 · 7일 치 몫 117만 → 실제 420만 · 25일 치)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + S6 숫자를 장면 속 물건(셔터 옆 달력 판) + 노랑 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + S10 두 장면 좌우(불 켜진 호프 ↔ 영업정지 셔터),
   C안 = 12.18 · 12.19 공부 '숫자 없는 썸네일' — CCTV 화면 속 신분증 확인 ↔ 영업정지 종이 두 장면 + 감정 따옴표, 제목은 T3(답 숨김).
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    hof56(520,360,1.0,{shut:true,days:'7일'});
    ctx.fillStyle='#1d2433';rr(1080,100,760,380,24);ctx.fill();ctx.strokeStyle='#FFC531';ctx.lineWidth=6;rr(1080,100,760,380,24);ctx.stroke();
    text('7일 닫으면 사라지는 돈',1460,155,{f:'D',s:44,c:'#c9ced9'});
    ctx.save();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=10;text('117만',1460,250,{f:'D',s:84,c:'#c9ced9'});line(1340,250,1580,250);ctx.restore();
    text('420만',1460,370,{f:'D',s:110,c:'#FF4D4D'});
    bottomShade(520);grain();
    tagBox('청소년 주류 1차 영업정지 7일 · 예시 호프집',50,630,'#FFC531','#1d2433',36);
    bigLine('영업정지 7일인데',50,790,112,'#fff',{max:1820});
    bigLine('사라지는 돈은 25일 치(?)',50,960,118,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    hof56(500,360,.92,{});hof56(1420,360,.92,{shut:true,days:'7일'});
    text('VS',960,330,{f:'D',s:120,c:'#FF4D4D',st:10});
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 한 달 500만 남는 호프집',50,660,'#e0242c','#fff',40);
    bigLine('"일주일만 쉬면 되죠"',50,820,118,'#FFD23F',{max:1820});
    bigLine('7일에 420만 원 나간다',50,985,104,'#fff',{max:1820});
  }else{
    nightBG();
    cctv56(520,330,1.0,0.1,{k:1});
    doc56(1440,330,.95,'행정처분',['영업정지'],{rot:.05});
    bottomShade(560);grain();
    tagBox('호프집 · 청소년 주류 제공',50,660,'#e0242c','#fff',40);
    bigLine('"그 3초만 찍혀 있었어도"',50,830,112,'#FFD23F',{max:1820});
    bigLine('영업정지의 진짜 값',50,990,96,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
