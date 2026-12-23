/* ── LF.60 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. A · B 는 같은 숫자(만석 하룻밤 180만 · 특보 취소 0원 · 예시 캠핑장)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + S6 숫자를 장면 속 물건(특보 알림) + S10 불 켜진 텐트 ↔ 비 맞는 빈 자리,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + 텐트 판,
   C안 = 12.18 ~ 12.23 공부 '숫자 없는 썸네일' — S5 걱정하는 계산이 + 비 오는 캠핑장, 한 줄 감정 + 제목은 T3(답 숨김).
   상표 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    grid60(110,170,4,3,130,120,1.0,()=> 'on');
    text('180만',305,90,{f:'D',s:84,c:'#35E08A',st:8});
    arr60(700,290,880,'#fff',14);
    grid60(1000,170,4,3,130,120,1.0,()=> 'rain');rain60(930,90,560,420,1);
    alert60(1530,420,.62,'호우 경보','토요일 아침');
    text('0원',1200,90,{f:'D',s:84,c:'#FF4D4D',st:8});
    bottomShade(560);grain();
    tagBox('예시 캠핑장 · 사이트 30 · 1박 6만',50,640,'#FFC531','#1d2433',36);
    bigLine('주말 예약 꽉 찼는데',50,800,112,'#fff',{max:1820});
    bigLine('비 오면 받는 돈 0원(?)',50,970,124,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    grid60(220,160,10,3,160,125,1.05,i=>i>=13&&i<=16||i>=23&&i<=26?'rain':'on');rain60(640,90,680,420,1);
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 장마철 토요일',50,660,'#e0242c','#fff',40);
    bigLine('"주말엔 자리가 없어요"',50,820,112,'#FFD23F',{max:1820});
    bigLine('그래서 비 오면 162만 원이 0원',50,985,92,'#fff',{max:1820});
  }else{
    nightBG();
    grid60(170,170,5,3,135,125,1.05,()=> 'rain');cloud60(450,110,1.2,'#59617a');rain60(100,150,760,380,1);
    drawMascot(1400,360,.75,'worry');
    bottomShade(560);grain();
    tagBox('캠핑장 · 장마철 토요일 아침',50,660,'#e0242c','#fff',40);
    bigLine('예약은 꽉 찼는데 비 예보',50,830,116,'#FFD23F',{max:1820});
    bigLine('사장님 통장에 남는 것은?',50,990,100,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
