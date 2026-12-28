/* ── LF.65 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. A · B 는 같은 숫자(24시간 PC방 여름 한 달 시간대 요금이 31만 원 쌈 — 예시 계산)를 쓴다.
   A안 = T6 역설 + (?) · S1 아래 큰 글씨 두 줄 + 위에 밤의 PC방과 24칸 시간 띠 · 빨간 금액 칩,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + 고지서 두 장,
   C안 = 숫자 없는 썸네일(LF.56 ~ 64 다음 열 번째) — 불 켜진 PC방과 불 꺼진 가게 + 걱정하는 계산이, 제목은 T3(답 숨김).
   상표 · 실존 가게 이름 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    shop65(470,330,1.05,{moon:true});
    dayBar65(900,120,960,70,bNew,1,{ticks:false});
    text('밤 = 가장 싼 10시간',1080,240,{f:'D',s:44,c:'#6FA8FF'});text('저녁 = 가장 비쌈',1640,240,{f:'D',s:44,c:'#FF6B6B'});
    group(1380,420,1,0,1,()=>{ctx.fillStyle='rgba(8,40,24,.95)';rr(-420,-110,840,220,24);ctx.fill();ctx.strokeStyle='#35E08A';ctx.lineWidth=8;rr(-420,-110,840,220,24);ctx.stroke();
      text('여름 한 달',0,-52,{f:'D',s:50,c:'#fff'});text('31만 원 덜 낸다',0,42,{f:'D',s:90,c:'#35E08A'});});
    bottomShade(560);grain();
    tagBox('예시 계산 · 한전 요금표',50,640,'#FFC531','#1d2433',36);
    bigLine('저녁 전기가 비싸졌는데',50,800,110,'#fff',{max:1820});
    bigLine('24시간 PC방이 더 싸다(?)',50,970,120,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    bill65(520,330,1.0,{title:'시간대 요금',rows:[['여름 한 달','279만'],['밤 22 ~ 8시','89.4원']],rot:-.06});
    bill65(1400,330,1.0,{title:'단일요금',rows:[['여름 한 달','310만'],['하루 종일','142.6원']],rot:.06});
    text('31만 원 차이',960,560,{f:'D',s:80,c:'#FF6B6B',st:8});
    bottomShade(600);grain();
    tagBox('예시 사장님 말 · 24시간 PC방',50,680,'#e0242c','#fff',40);
    bigLine('"단일요금 바꿨다가 31만 원 더 냈어요"',50,840,92,'#FFD23F',{max:1820});
    bigLine('싼 새벽 전기를 버린 값',50,990,96,'#fff',{max:1820});
  }else{
    nightBG();
    shop65(1180,330,.95,{moon:true});shop65(1650,360,.8,{name:'밤 10시 마감',sign:'#2f7de1',lit:false});
    drawMascot(360,320,.7,'worry');
    bottomShade(560);grain();
    tagBox('12월부터 직접 고르는 전기요금',50,660,'#2f7de1','#fff',40);
    bigLine('PC방 전기요금, 단일 vs 시간대',50,830,104,'#FFD23F',{max:1820});
    bigLine('우리 가게는 뭐가 쌀까?',50,990,108,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
