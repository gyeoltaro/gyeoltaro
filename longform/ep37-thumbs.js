/* ── LF.37 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(매달 500만 · 3년 뒤 그달 −457만 · 956만)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 · S1 아래 큰 글씨 두 줄 + S6 숫자를 장면 속 물건(장부·36칸 달력),
   B안 = 시험 대기 1순위 T1 따옴표 — 예시 대사 딱지 · S4 따옴표 글씨 + S10 '3년 흑자' 가게 ↔ 불 꺼진 '그달' 가게,
   C안 = T3 질문(답 숨김) · S5 걱정하는 계산이 + 13번째 월급봉투 '?원'.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();shop37(330,290,.72,{});person37(690,470,1.3,CBL);person37(870,470,1.3,CORG);
    cal37(1000,70,76,36,{redLast:true});
    group(1660,330,.8,.04,1,()=>{ctx.fillStyle='#fff';rr(-320,-60,640,120,16);ctx.fill();text('36번째 달 −457만',0,4,{f:'D',s:56,c:'#c0392b'});});
    bottomShade(560);grain();
    tagBox('예시 가게 · 법 조문은 원문',50,650,'#FFC531','#1d2433',40);
    bigLine('매달 500만 남는 분식집,',50,800,124,'#fff',{max:1820});
    bigLine('3년 뒤 한 달 −457만 원',50,970,140,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    ctx.fillStyle='rgba(53,224,138,.10)';ctx.fillRect(0,0,960,580);ctx.fillStyle='rgba(255,77,77,.12)';ctx.fillRect(960,0,960,580);
    shop37(300,320,.62,{});person37(640,440,1.1,CBL);person37(800,440,1.1,CORG);
    shop37(1450,320,.62,{dim:true});
    group(1450,330,1,-.05,1,()=>{ctx.fillStyle='#fff';rr(-200,-55,400,110,12);ctx.fill();text('그달 −457만',0,4,{f:'D',s:50,c:'#c0392b'});});
    text('3년 내내 흑자',480,70,{f:'D',s:60,c:'#35E08A',st:8});text('두 사람이 그만둔 달',1440,70,{f:'D',s:60,c:'#FF4D4D',st:8});
    bottomShade(580);grain();
    tagBox('예시 대사 · 가게 숫자는 예시',50,660,'#FFC531','#1d2433',40);
    bigLine('"월급은 다 줬는데요"',50,810,134,'#fff',{max:1820});
    bigLine('3년 뒤 한 번에 956만 원',50,975,124,'#FFD23F',{max:1820});
  }else{
    nightBG();shop37(380,300,.8,{});drawMascot(1060,290,.9,'worry');
    for(let i=0;i<4;i++)env37(1420+(i%2)*150,150+Math.floor(i/2)*110,.9,{t:(i+1)+'월'});
    group(1600,420,1.6,-.04,1,()=>{env37(0,0,1,{ghost:true,t:'13번째',ts:28});});
    group(1600,560,1,0,1,()=>{ctx.fillStyle='#fff';rr(-170,-50,340,100,14);ctx.fill();text('?원',0,4,{f:'D',s:80,c:'#b5451b'});});
    bottomShade(600);grain();
    tagBox('직원 1명 · 알바 1명 (예시)',50,650,'#e0242c','#fff',40);
    bigLine('알바 두 명 쓰는 분식집,',50,800,128,'#fff',{max:1820});
    bigLine('매달 안 보이는 돈은 얼마?',50,970,124,'#FF4D4D',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
