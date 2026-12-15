/* ── LF.52 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(상한 −60원 · 바로 내리면 −240만 원 · 탱크 속 4만 리터)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S6 숫자를 장면 속 물건(주유소 가격판) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(보도 제목에 실린 말 '오를 땐 빨리 내릴 땐 찔끔?') · S4 따옴표 글씨 + S2 주유소 장면 가득 + 땅 밑 탱크,
   C안 = 시험 대기 8번 S16 왼쪽 세로 글씨 단(빨간 알약 → 흰 숫자 → 노랑) + 오른쪽 탱크 단면과 걱정하는 계산이, 제목은 T3(답 숨김).
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    station52(700,330,.95,{price:'1,792'});
    sign52(1550,300,1.25,'−60',{pc:'#35E08A'});
    group(1550,40,1,0,1,()=>{});
    bottomShade(520);grain();
    tagBox('2026.12.12 석유 최고가격 −60원 · 예시 주유소',50,630,'#FFC531','#1d2433',36);
    bigLine('기름값 60원 내린 날',50,790,120,'#fff',{max:1820});
    bigLine('주유소는 240만 원 잃는다(?)',50,960,112,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    station52(960,300,.85,{price:'1,852'});
    ctx.fillStyle='#3b2f25';ctx.fillRect(0,420,W,200);tank52(960,520,1300,150,.92,1,{});
    text('탱크 속 4만 리터 · 비싸게 산 기름',960,520,{f:'D',s:56,c:'#1d2433',max:1200});
    bottomShade(600);grain();
    tagBox('상한 −60원 · 가격판은?',50,680,'#e0242c','#fff',44);
    bigLine('"오를 땐 빨리, 내릴 땐 찔끔?"',50,830,108,'#FFD23F',{max:1820});
    bigLine('땅 밑을 계산해 봤다',50,985,104,'#fff',{max:1820});
  }else{
    nightBG();
    ctx.fillStyle='#3b2f25';ctx.fillRect(1000,380,920,380);
    tank52(1460,560,820,220,.9,1,{});text('4만 리터',1460,560,{f:'D',s:80,c:'#1d2433'});
    sign52(1460,180,.8,'1,852',{});
    drawMascot(1700,880,.6,'worry');
    const g=ctx.createLinearGradient(0,0,1000,0);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1000,1080);grain();
    tagBox('기름값 60원 내렸다던데',60,100,'#e0242c','#fff',56);
    bigLine('240만 원',60,380,180,'#fff',{max:900});
    bigLine('누가 낼까',60,570,120,'#FFD23F',{max:900});
    bigLine('탱크 속 열흘치 기름',60,750,84,'#35E08A',{max:900});
    bigLine('주유소 시간차 계산',60,980,64,'#c9ced9',{max:900});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
