/* ── LF.61 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. A · B 는 같은 숫자(일한 날 +18만 · 쉰 날 −5만 · 쉬는 값 23만 · 예시 기사)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + S10 두 장면(일한 날 탑차 ↔ 쉰 날 주황 용차),
   B안 = 시험 대기 1번 T1 따옴표(예시 기사 말 — 딱지에 '예시') · S4 따옴표 글씨 + 상자 판,
   C안 = 숫자 없는 썸네일(LF.56 ~ 60 다음 여섯 번째) — S5 걱정하는 계산이 + 아픈 기사 + 상자 더미, 제목은 T3(답 숨김).
   상표 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    truck61(330,330,1.25,{});boxGrid61(120,470,5,1,84,72,.95,()=> 'ok');
    text('일한 날 +18만',330,110,{f:'D',s:80,c:'#35E08A',st:8});
    arr61(760,300,920,'#fff',14);
    truck61(1290,330,1.25,{col:'#ffd8a8',cab:'#ff8a3d',label:'용차',ls:56,lc:'#7a3a00'});person61(1680,300,1.6,'#ffd2a6',{sick:true});
    text('쉰 날 −5만',1300,110,{f:'D',s:80,c:'#FF4D4D',st:8});
    bottomShade(560);grain();
    tagBox('예시 택배 기사 · 하루 250개 · 상자 하나 800원',50,640,'#FFC531','#1d2433',36);
    bigLine('감기로 하루 쉬었더니',50,800,112,'#fff',{max:1820});
    bigLine('통장에서 5만 원이 나갔다(?)',50,970,116,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    boxGrid61(160,150,14,4,118,92,1.2,i=>i%14>=8&&i%14<=9?'sub':'ok');
    bottomShade(560);grain();
    tagBox('예시 기사 말 · 열 39도 월요일',50,660,'#e0242c','#fff',40);
    bigLine('"일하는 날보다 쉬는 날이 비싸요"',50,820,100,'#FFD23F',{max:1820});
    bigLine('하루 쉬는 값 23만 원',50,985,100,'#fff',{max:1820});
  }else{
    nightBG();
    boxGrid61(150,170,6,4,96,80,1.15,()=> 'ok');person61(940,330,2.2,'#ffd2a6',{sick:true});text('🤒',1060,180,{s:110});
    drawMascot(1500,360,.75,'worry');
    bottomShade(560);grain();
    tagBox('택배 기사 · 열 39도 월요일 아침',50,660,'#e0242c','#fff',40);
    bigLine('아파도 못 쉬는 이유',50,830,120,'#FFD23F',{max:1820});
    bigLine('쉬는 날에 붙는 값은?',50,990,104,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
