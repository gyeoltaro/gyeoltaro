/* ── LF.46 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(매장 2만 · 앱 2만 2,000 · 두 마리 +1,000원)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 + (?) · S6 숫자를 장면 속 물건(영수증 두 장) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 5번 T9 손님 쪽 본전 질문(답 숨김) · S2 가게 장면 가득 + 메뉴판 ↔ 앱 화면,
   C안 = 시험 대기 8번 S16 왼쪽 세로 글씨 단(빨간 알약 들은 말 → 노랑 숫자 → 흰 업종) + 오른쪽 치킨 상자 크게.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    box46(330,360,1.3,{});box46(560,420,1.3,{rot:.05});
    receipt46(1060,300,.82,'예전 · 두 마리',[['치킨 2마리','40,000'],['배달비','3,000']],['43,000'],{w:560});
    receipt46(1580,300,.82,'무료배달 · 두 마리',[['치킨 2마리','44,000','#c0392b'],['배달비','0원','#14a37f']],['44,000','#c0392b'],{w:560,rot:.03});
    bottomShade(560);grain();
    tagBox('소비자단체 조사 · 메뉴당 평균 약 2,000원',50,650,'#FFC531','#1d2433',36);
    bigLine('배달비 0원 치킨 두 마리',50,800,124,'#fff',{max:1820});
    bigLine('1,000원 더 냈다(?)',50,970,140,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    shop46(330,330,1.05,{});
    board46(900,300,.85,[['후라이드','20,000']],{});
    phone46(1500,330,.72,[['후라이드','22,000','#c0392b']],{fee:'0원'});
    bottomShade(580);grain();
    tagBox('매장 2만 원 · 앱 2만 2,000원 (예시)',50,660,'#e0242c','#fff',42);
    bigLine('무료배달 치킨,',50,810,120,'#fff',{max:1820});
    bigLine('몇 마리부터 손해일까?',50,975,130,'#FFD23F',{max:1820});
  }else{
    nightBG();
    box46(1430,560,2.6,{});emoji('🍗',1700,300,200);
    const g=ctx.createLinearGradient(0,0,1100,0);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1100,1080);grain();
    tagBox('"배달비 0원"',60,90,'#e0242c','#fff',64);
    bigLine('메뉴마다',60,370,130,'#fff',{max:1000});
    bigLine('+2,000원',60,590,200,'#FFD23F',{max:1000});
    bigLine('무료배달 치킨',60,860,112,'#fff',{max:1000});
    bigLine('두 마리면 손해',60,1000,90,'#c9ced9',{max:1000});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
