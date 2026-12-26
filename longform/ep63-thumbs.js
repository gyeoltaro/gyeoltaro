/* ── LF.63 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. A · B 는 같은 숫자(1등 확률 1배 · 13년 vs 20주 · 예시 동네 가게)를 쓴다.
   A안 = T6 역설 + (?) · S1 아래 큰 글씨 두 줄 + S10 두 장면(현수막 줄줄이 명당 ↔ 골목 가게),
   B안 = 시험 대기 1번 T1 따옴표(예시 손님 말 — 딱지에 '예시') · S4 따옴표 글씨 + 추첨 공 판,
   C안 = 숫자 없는 썸네일(LF.56 ~ 62 다음 여덟 번째) — 명당 앞 긴 줄 + 걱정하는 계산이, 제목은 T3(답 숨김).
   상표 · 실존 가게 이름 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    shop63(450,430,1.15,{banners:4,name:'복권 명당'});
    text('20주에 한 번',450,62,{f:'D',s:60,c:'#35E08A',st:8});
    shop63(1420,430,1.15,{sign:'#59617a'});
    text('13년에 한 번',1420,62,{f:'D',s:60,c:'#FF6B6B',st:8});
    bottomShade(560);grain();
    tagBox('예시 계산 · 로또 한 게임',50,640,'#FFC531','#1d2433',36);
    bigLine('1등 다섯 번 나온 가게에서 샀더니',50,800,100,'#fff',{max:1820});
    bigLine('내 확률은 딱 1배(?)',50,970,124,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    [3,11,19,24,33,42,7,15,28,36,41,9].forEach((n,i)=>ball63(170+(i%6)*310,170+Math.floor(i/6)*230,100,n));
    bottomShade(560);grain();
    tagBox('예시 손님 말 · 동네 복권방',50,660,'#e0242c','#fff',40);
    bigLine('"1등 나온 집에서 사야 맞죠"',50,820,104,'#FFD23F',{max:1820});
    bigLine('13년 vs 20주, 명당의 진짜 비밀',50,985,96,'#fff',{max:1820});
  }else{
    nightBG();
    shop63(1500,400,1.25,{banners:4,name:'명당'});
    for(let i=0;i<12;i++)man63(1250-i*85,470,1.5,['#6FA8FF','#35E08A','#ff8a3d','#b98cff'][i%4]);
    drawMascot(330,330,.7,'worry');
    bottomShade(560);grain();
    tagBox('동네 복권방 · 명당 앞 줄',50,660,'#e0242c','#fff',40);
    bigLine('1등 나온 가게 앞 긴 줄',50,830,112,'#FFD23F',{max:1820});
    bigLine('확률은 몇 배일까?',50,990,104,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
