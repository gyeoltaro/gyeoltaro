/* ── LF.47 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(4,500원 · 카드 18원 · 쿠폰 630원 · 35배)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 + (?) · S6 숫자를 장면 속 물건(영수증 두 장) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 6번 T3 입력 숫자 + '얼마나 남을까'(답 숨김) · S2 가게 장면 가득 + 선물 쿠폰 휴대폰,
   C안 = 시험 대기 8번 S16 세 번째 시험(왼쪽 세로 글씨 단: 빨간 알약 들은 말 → 노랑 숫자 → 흰 업종) + 오른쪽 커피 잔과 쿠폰 크게.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    cup47(260,330,1.25,{});gift47(560,330,.62,{});
    receipt47(1060,290,.72,'카드로 온 한 잔',[['아메리카노','4,500'],['수수료','−18','#c0392b']],['3,182','#14a37f'],{w:560});
    receipt47(1580,290,.72,'쿠폰으로 온 한 잔',[['아메리카노','4,500'],['수수료 14%','−630','#c0392b']],['2,570','#c0392b'],{w:560,rot:.03});
    bottomShade(560);grain();
    tagBox('상생안 전 최대 14% · 점주가 다 낼 때 (예시)',50,650,'#FFC531','#1d2433',36);
    bigLine('같은 4,500원 커피',50,800,124,'#fff',{max:1820});
    bigLine('쿠폰이면 630원 빠진다(?)',50,970,128,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    cafe47(380,330,1.05,{});
    gift47(1000,330,.62,{fee:'수수료 8%'});cup47(1480,350,1.1,{});
    bottomShade(580);grain();
    tagBox('아메리카노 4,500원 · 쿠폰 수수료 8%',50,660,'#e0242c','#fff',42);
    bigLine('선물로 온 커피 한 잔,',50,810,120,'#fff',{max:1820});
    bigLine('가게엔 얼마나 남을까?',50,975,130,'#FFD23F',{max:1820});
  }else{
    nightBG();
    cup47(1330,560,2.1,{});gift47(1690,420,.9,{rot:.08});
    const g=ctx.createLinearGradient(0,0,1100,0);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1100,1080);grain();
    tagBox('"선물 들어왔어요"',60,90,'#e0242c','#fff',60);
    bigLine('카드보다',60,370,120,'#fff',{max:1000});
    bigLine('35배',60,590,220,'#FFD23F',{max:1000});
    bigLine('모바일 상품권',60,860,112,'#fff',{max:1000});
    bigLine('수수료 18원 대 630원',60,1000,80,'#c9ced9',{max:1000});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
