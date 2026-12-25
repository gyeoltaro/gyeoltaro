/* ── LF.62 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. A · B 는 같은 숫자(한 개 +450원 · 한 달 −3만 4,640 · 본전 하루 63개 · 예시 빵집)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + S10 두 장면(냉동생지 상자 ↔ 새벽 반죽 · 시계),
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + 소금빵 판,
   C안 = 숫자 없는 썸네일(LF.56 ~ 61 다음 일곱 번째) — S5 걱정하는 계산이 + 새벽 시계 + 지친 사장님, 제목은 T3(답 숨김).
   상표 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    frozen62(380,330,1.6,{});
    text('냉동생지 800원',380,100,{f:'D',s:76,c:'#9fd8ff',st:8});
    arr62(760,300,920,'#fff',14);
    dough62(1230,350,1.3);clock62(1600,300,120,5,0);
    text('직접 반죽 350원',1350,100,{f:'D',s:76,c:'#35E08A',st:8});
    bottomShade(560);grain();
    tagBox('예시 빵집 · 소금빵 3,000원 · 하루 60개',50,640,'#FFC531','#1d2433',36);
    bigLine('직접 반죽해서 더 남겼더니',50,800,108,'#fff',{max:1820});
    bigLine('한 달 3만 원 손해(?)',50,970,120,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    for(let r=0;r<4;r++)for(let c=0;c<9;c++)bread62(170+c*200,150+r*125,.85,{raw:(r+c)%5===2});
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 동네 빵집',50,660,'#e0242c','#fff',40);
    bigLine('"수제 반죽, 하루 63개 안 팔면 손해"',50,820,96,'#FFD23F',{max:1820});
    bigLine('소금빵 한 개 450원의 함정',50,985,100,'#fff',{max:1820});
  }else{
    nightBG();
    clock62(420,320,190,5,0);text('🌙',650,130,{s:110});
    baker62(1000,370,2.4,{tired:true});dough62(1000,560,.9);
    drawMascot(1520,360,.75,'worry');
    bottomShade(560);grain();
    tagBox('동네 빵집 · 새벽 5시 반죽',50,660,'#e0242c','#fff',40);
    bigLine('새벽 수제 반죽, 정말 남을까',50,830,110,'#FFD23F',{max:1820});
    bigLine('사장님 손의 값은?',50,990,104,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
