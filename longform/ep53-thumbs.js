/* ── LF.53 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(원가 4,500원 · 3,900원 · +291만 원 · 재료 1,080만 원)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S6 숫자를 장면 속 물건(카페 메뉴판 가격) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시'를 적는다) · S4 따옴표 글씨 + S2 쿠키와 버리는 상자,
   C안 = 시험 대기 8번 S16 왼쪽 세로 글씨 단(빨간 알약 → 흰 숫자 → 노랑) + 오른쪽 재료 상자와 걱정하는 계산이, 제목은 T3(답 숨김).
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    cafe53(620,330,1.0,{price:'3,900원',pc:'#35E08A'});
    ctx.save();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=10;text('7,500원',1090,170,{f:'D',s:70,c:'#c9ced9'});line(960,170,1220,170);text('→',1090,270,{f:'D',s:70,c:'#35E08A'});ctx.restore();
    cookie53(1480,300,230,{});
    bottomShade(520);grain();
    tagBox('두바이 쫀득 쿠키 · 예시 카페 한 달',50,630,'#FFC531','#1d2433',36);
    bigLine('원가보다 600원 싸게 팔았더니',50,790,112,'#fff',{max:1820});
    bigLine('291만 원 더 남았다(?)',50,960,124,'#35E08A',{max:1820});
  }else if(v===1){
    nightBG();
    cookie53(560,300,220,{});
    trash53(1250,330,1.2,{});crates53(1420,170,3,110,14,6,0,6,{});
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 유행 끝난 두쫀쿠 재료',50,660,'#e0242c','#fff',40);
    bigLine('"원가 밑으로는 못 팔아요"',50,820,112,'#FFD23F',{max:1820});
    bigLine('그래서 742만 원어치를 버렸다',50,985,96,'#fff',{max:1820});
  }else{
    nightBG();
    crates53(1060,120,6,128,16,24,0,0,{});
    drawMascot(1640,860,.62,'worry');
    const g=ctx.createLinearGradient(0,0,1000,0);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1000,1080);grain();
    tagBox('두쫀쿠 줄이 사라졌다',60,100,'#e0242c','#fff',56);
    bigLine('재료 1,080만 원',60,370,150,'#fff',{max:920});
    bigLine('얼마에 팔까',60,560,120,'#FFD23F',{max:920});
    bigLine('원가 4,500원 · 남은 30일',60,740,76,'#35E08A',{max:920});
    bigLine('유행 디저트 재고 계산',60,980,64,'#c9ced9',{max:920});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
