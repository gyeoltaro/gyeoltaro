/* ── LF.49 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(청구서 650만 · 기사 월급 300만 · 직접 써도 약 500만)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 + (?) · S6 숫자를 장면 속 물건(청구서 · 계산 영수증) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 6번 T3 입력 숫자 + '얼마나 들까'(답 숨김) · S2 가게 장면 가득(새벽 빵집 + 기사),
   C안 = 시험 대기 8번 S16(왼쪽 세로 글씨 단: 빨간 알약 → 흰 숫자 → 노랑 → 초록 결론) + 오른쪽 기사와 365칸 달력 크게.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    baker49(220,300,1.15,{bread:true});
    bill49(800,290,.98,'제빵기사 용역 청구서',[['기사 월급','300만'],['나머지','350만','#c0392b']],['650만','#c0392b'],{w:600});
    bill49(1480,290,.98,'직접 쓰면 (예시)',[['월급 · 보험 · 퇴직금','350만'],['빈 날 120일','150만','#c0392b']],['약 500만','#2f6fb0'],{w:600,rot:.03,hc:'#c0392b',tl:'한 달'});
    bottomShade(560);grain();
    tagBox('가맹 빵집 · 근로기준법 · 예시 계산',50,650,'#FFC531','#1d2433',36);
    bigLine('기사 월급은 300만인데',50,800,116,'#fff',{max:1820});
    bigLine('직접 써도 500만 원(?)',50,970,126,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    shop49(470,330,1.15,{night:true});
    baker49(1130,330,1.6,{bread:true});
    group(1620,300,1,0,1,()=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,130,0,7);ctx.fill();ctx.strokeStyle='#2b2f3a';ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,0,130,0,7);ctx.stroke();ctx.lineWidth=12;ctx.lineCap='round';line(0,0,0,-80);line(0,0,Math.cos(-Math.PI/2+5/12*Math.PI*2)*100,Math.sin(-Math.PI/2+5/12*Math.PI*2)*100);});
    bottomShade(580);grain();
    tagBox('제빵기사 월급 300만 원 · 청구서 650만 원',50,660,'#2f6fb0','#fff',42);
    bigLine('직접 쓰면',50,810,124,'#fff',{max:1820});
    bigLine('얼마나 들까?',50,975,130,'#FFD23F',{max:1820});
  }else{
    nightBG();
    const cell=16;year49(1010,110,cell,i=>{const r=i%7;return r>=5||[30,31,32,33,34,120,121,122,123,124,200,201,202,203,204].includes(i)?'rgba(255,77,77,.95)':'#6FA8FF';},99);
    baker49(1420,640,1.9,{sad:true});
    const g=ctx.createLinearGradient(0,0,1100,0);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1100,1080);grain();
    tagBox('월세만큼 나가는 용역비',60,90,'#e0242c','#fff',56);
    bigLine('650만 원',60,370,150,'#fff',{max:1000});
    bigLine('월급은 300만',60,560,130,'#FFD23F',{max:1000});
    bigLine('빈 날이 120일',60,770,130,'#35E08A',{max:1000});
    bigLine('제빵기사 계산',60,980,70,'#c9ced9',{max:1000});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
