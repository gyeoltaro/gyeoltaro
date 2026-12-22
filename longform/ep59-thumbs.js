/* ── LF.59 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. A · B 는 같은 숫자(환급 800만 · 문 닫는 날 500만 · 예시 카페)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + S6 숫자를 장면 속 물건(통장 · 봉투)에 + S10 열린 카페 ↔ 셔터 내린 카페,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + S10 두 장면,
   C안 = 12.18 ~ 12.22 공부 '숫자 없는 썸네일' — S5 걱정하는 계산이가 셔터 내린 카페 앞, 한 줄 감정 + 제목은 T3(답 숨김).
   상표 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    cafe59(300,360,.68,{});
    env59(720,300,1.15,'+ 800만',CGRN,{top:'환급'});
    arr59(915,300,1005,'#fff',12);
    env59(1200,300,1.15,'− 500만',CRED,{top:'문 닫는 날'});
    cafe59(1620,360,.68,{shut:true});
    bottomShade(560);grain();
    tagBox('예시 동네 카페 · 시설 1억',50,640,'#FFC531','#1d2433',36);
    bigLine('부가세 800만 돌려받았는데',50,800,108,'#fff',{max:1820});
    bigLine('문 닫는 날 500만 원 다시(?)',50,970,120,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    cafe59(480,330,.9,{});
    cafe59(1440,330,.9,{shut:true});
    text('1년 뒤',960,330,{f:'D',s:80,c:'#FF4D4D',st:10});
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 폐업 신고 날',50,660,'#e0242c','#fff',40);
    bigLine('"돌려받은 부가세, 또 내래요"',50,820,104,'#FFD23F',{max:1820});
    bigLine('팔지도 않은 시설에 500만 원',50,985,96,'#fff',{max:1820});
  }else{
    nightBG();
    cafe59(640,330,1.0,{shut:true});
    drawMascot(1420,360,.75,'worry');
    bottomShade(560);grain();
    tagBox('동네 카페 · 폐업 신고 날',50,660,'#e0242c','#fff',40);
    bigLine('팔지도 않았는데 세금이?',50,830,118,'#FFD23F',{max:1820});
    bigLine('문 닫는 날 오는 고지서',50,990,100,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
