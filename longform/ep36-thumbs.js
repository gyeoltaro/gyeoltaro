/* ── LF.36 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(하루 400개 · 1,020만 vs 420만 · 오븐 하루 600개)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 · S1 아래 큰 글씨 두 줄 + S6 숫자를 장면 속 물건(장부 딱지)에,
   B안 = 시험 대기 1순위 T1 따옴표 — 예시 대사 딱지 · S4 따옴표 글씨 + S10 줄 선 가게 ↔ 불 꺼진 넓힌 가게 두 장면,
   C안 = T3 질문(답 숨김) · S5 걱정하는 계산이를 가게 앞에 + 장부 '?원'.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();shop36(330,300,.75,{});queue36(620,380,8,8,{gap:78,s:.9});
    oven36(1540,250,.75,{});
    group(1560,470,1,.03,1,()=>{ctx.fillStyle='#fff';rr(-300,-70,600,140,16);ctx.fill();text('하루 600개가 끝',0,4,{f:'D',s:56,c:'#c0392b'});});
    bottomShade(560);grain();
    tagBox('예시 가게 · 매장 수·매출은 보도 인용',50,650,'#FFC531','#1d2433',40);
    bigLine('줄이 두 배인데 매출은 그대로,',50,800,118,'#fff',{max:1820});
    bigLine('오븐 늘린 가게 420만 원',50,970,140,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    ctx.fillStyle='rgba(53,224,138,.10)';ctx.fillRect(0,0,960,580);ctx.fillStyle='rgba(255,77,77,.12)';ctx.fillRect(960,0,960,580);
    shop36(260,300,.65,{});queue36(560,350,5,5,{gap:74,s:.85});
    shop36(1300,300,.65,{dim:true,wide:true,closed:'하루 400개'});
    text('줄 서던 날',480,70,{f:'D',s:60,c:'#35E08A',st:8});text('옆 칸까지 넓힌 뒤',1440,70,{f:'D',s:60,c:'#FF4D4D',st:8});
    bottomShade(580);grain();
    tagBox('예시 대사 · 가게 숫자는 예시',50,660,'#FFC531','#1d2433',40);
    bigLine('"줄 서는 가게였는데요"',50,810,130,'#fff',{max:1820});
    bigLine('넓히고 남는 돈 1,020만 → 420만',50,975,118,'#FFD23F',{max:1820});
  }else{
    nightBG();shop36(380,300,.8,{});queue36(660,370,4,0,{gap:74,s:.85});drawMascot(1120,290,.9,'worry');
    group(1620,270,1,-.04,1,()=>{ctx.fillStyle='#fff';rr(-230,-160,460,320,18);ctx.fill();text('줄 200명 → 400명',0,-90,{f:'D',s:40,c:'#59627c'});text('더 남는 돈',0,-20,{f:'D',s:44,c:'#59627c'});text('?원',0,85,{f:'D',s:110,c:'#b5451b'});});
    bottomShade(560);grain();
    tagBox('도넛 한 개 3,000원 · 오븐 하루 600개 (예시)',50,650,'#e0242c','#fff',40);
    bigLine('도넛 하루 600개 완판,',50,800,130,'#fff',{max:1820});
    bigLine('줄이 두 배면 얼마 더 남을까?',50,970,124,'#FF4D4D',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
