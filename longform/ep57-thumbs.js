/* ── LF.57 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(통장 3,000만 → 번 돈 500만 · 예시 센터)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + S6 숫자를 장면 속 물건(통장) + 노랑 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + S10 두 장면 좌우(꽉 찬 리포머 ↔ 폐업 셔터),
   C안 = 12.18 · 12.19 공부 '숫자 없는 썸네일' — 30회권 카드(남은 구멍) ↔ 폐업 종이 두 장면 + 감정 따옴표, 제목은 T3(답 숨김).
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    studio57(480,340,.95,{n:3});
    bank57(1420,300,1.25,'+3,000만',{label:'이번 달 들어온 돈'});
    ctx.fillStyle='#e0242c';rr(1170,440,500,90,20);ctx.fill();text('번 돈 500만',1420,487,{f:'D',s:56,c:'#fff'});
    bottomShade(560);grain();
    tagBox('예시 필라테스 센터 · 30회권 40장 판매',50,640,'#FFC531','#1d2433',36);
    bigLine('통장엔 3,000만 원',50,800,118,'#fff',{max:1820});
    bigLine('번 돈은 500만 원(?)',50,970,124,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    group(500,330,1,0,1,()=>{ctx.fillStyle='#ffe9f2';rr(-400,-230,800,460,20);ctx.fill();class57(0,0,.75,6,{cols:Array(6).fill(CPK)});});
    studio57(1420,360,.92,{shut:true});
    text('VS',960,330,{f:'D',s:120,c:'#FF4D4D',st:10});
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 반값 이벤트 한 달',50,660,'#e0242c','#fff',40);
    bigLine('"이번 달 3,000만 들어왔어요"',50,820,104,'#FFD23F',{max:1820});
    bigLine('실제로 번 돈은 500만 원',50,985,100,'#fff',{max:1820});
  }else{
    nightBG();
    ticket57(520,330,1.25,4,{rot:-.06,foot:''});
    studio57(1420,350,.9,{shut:true});
    bottomShade(560);grain();
    tagBox('필라테스 회원권 · 선결제',50,660,'#e0242c','#fff',40);
    bigLine('"26번이나 남았는데"',50,830,118,'#FFD23F',{max:1820});
    bigLine('반값 회원권의 진짜 값',50,990,96,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
