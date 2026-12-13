/* ── LF.50 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(km당 105원 → 59원 · 하루 120km면 본전 90개월 · 300km면 28개월)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 + (?) · S6 숫자를 장면 속 물건(주유기·충전기 화면) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 6번 T3 입력 숫자 + '몇 달 만에 본전일까'(답 숨김) · S2 장면 가득(밤 충전소 + 전기 택시),
   C안 = 시험 대기 8번 S16(왼쪽 세로 글씨 단: 빨간 알약 → 흰 숫자 → 노랑 → 초록) + 오른쪽 계기판 크게.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    pump50(200,300,1.3,{price:'105원'});
    taxi50(620,330,.95,{});
    pump50(1180,300,1.3,{ev:true,price:'59원'});
    taxi50(1600,330,.95,{ev:true});
    text('1km',200,90,{f:'D',s:56,c:'#fff'});text('1km',1180,90,{f:'D',s:56,c:'#fff'});
    text('1km 105원',520,500,{f:'D',s:96,c:'#FF4D4D',st:10});text('1km 59원',1460,500,{f:'D',s:96,c:'#35E08A',st:10});
    bottomShade(560);grain();
    tagBox('서울시 택시 현황 · 2026 충전 요금 · 예시 계산',50,650,'#FFC531','#1d2433',36);
    bigLine('연료비는 반값인데',50,800,120,'#fff',{max:1820});
    bigLine('본전은 7년 반(?)',50,970,130,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    ctx.fillStyle='#2b3040';rr(140,120,1640,60,10);ctx.fill();
    for(let i=0;i<3;i++)pump50(260+i*240,420,1.25,{ev:true,price:['295','348.4','393.1'][i]});
    taxi50(1350,470,1.45,{ev:true});
    bottomShade(580);grain();
    tagBox('km당 105원 → 59원 · 차값 차이 1,000만 원',50,660,'#2f6fb0','#fff',42);
    bigLine('전기택시로 바꾸면',50,810,120,'#fff',{max:1820});
    bigLine('몇 달 만에 본전?',50,975,130,'#FFD23F',{max:1820});
  }else{
    nightBG();
    odo50(1400,380,1.75,'216,500',{needle:.9});
    taxi50(1420,860,.9,{ev:true});
    const g=ctx.createLinearGradient(0,0,1100,0);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1100,1080);grain();
    tagBox('연료비 반값이라던데',60,90,'#e0242c','#fff',56);
    bigLine('90개월',60,370,170,'#fff',{max:1000});
    bigLine('하루 120km면',60,570,120,'#FFD23F',{max:1000});
    bigLine('300km면 28개월',60,770,120,'#35E08A',{max:1000});
    bigLine('전기택시 본전 계산',60,980,70,'#c9ced9',{max:1000});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
