/* ── LF.55 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(같은 9,400만 · 몫 400만 vs 월급 215만 · 184만 · 위험 값 50만)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + S6 숫자를 장면 속 물건(치킨집 옆 장부 판) + 노랑 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + S10 두 장면 좌우(불 켜진 치킨집 ↔ 은행),
   C안 = 시험 대기 8번 S16 왼쪽 세로 글씨 단(빨간 알약 → 흰 숫자 → 노랑) + 오른쪽 만 원짜리 400장 판과 걱정하는 계산이, 제목은 T3(답 숨김).
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    shop55(560,380,1.05,{});
    ctx.fillStyle='#1d2433';rr(1130,110,700,330,24);ctx.fill();ctx.strokeStyle='#FFC531';ctx.lineWidth=6;rr(1130,110,700,330,24);ctx.stroke();
    text('월급보다 더 남는 돈',1480,165,{f:'D',s:46,c:'#c9ced9'});
    ctx.save();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=10;text('184만',1480,255,{f:'D',s:84,c:'#c9ced9'});line(1360,255,1600,255);ctx.restore();
    text('50만',1480,365,{f:'D',s:100,c:'#35E08A'});
    bottomShade(520);grain();
    tagBox('같은 9,400만 원 · 치킨집 vs 월급 (예시)',50,630,'#FFC531','#1d2433',36);
    bigLine('월급보다 184만 원 더 남는데',50,790,108,'#fff',{max:1820});
    bigLine('시간으로 재면 50만 원(?)',50,960,124,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    shop55(500,360,.95,{});bank55(1430,380,.95,{});
    text('VS',960,330,{f:'D',s:120,c:'#FF4D4D',st:10});
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 같은 9,400만 원',50,660,'#e0242c','#fff',40);
    bigLine('"차라리 월급 받을걸"',50,820,118,'#FFD23F',{max:1820});
    bigLine('몫 400만 vs 월급 215만',50,985,100,'#fff',{max:1820});
  }else{
    nightBG();
    bills55(1060,140,20,38,38,400,[[322,'#ff8a3d',1],[28,'#6FA8FF',1],[50,'#35E08A',1]],{});
    drawMascot(1640,900,.58,'worry');
    const g=ctx.createLinearGradient(0,0,1000,0);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1000,1080);grain();
    tagBox('퇴직금 9,400만 원으로 치킨집',60,100,'#e0242c','#fff',52);
    bigLine('몫 400만',60,370,150,'#fff',{max:920});
    bigLine('진짜 번 돈은?',60,560,120,'#FFD23F',{max:920});
    bigLine('손 값 · 돈 값 · 위험 값',60,740,70,'#6FA8FF',{max:920});
    bigLine('치킨집 몫 쪼개기',60,980,64,'#c9ced9',{max:920});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
