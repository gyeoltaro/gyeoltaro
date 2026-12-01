/* ── LF.38 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(월급 500만 · 몫 250만 · 보험료 20만 3,369원)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 · S6 숫자를 장면 속 물건(월급명세서 ↔ 가게 장부) + S1 아래 큰 글씨 두 줄,
   B안 = 시험 대기 7번 T11 '퇴직 + 1년 해보니'(결과 숨김) · S2 가게 장면 가득 + 빨강 딱지(나이 · 예시 인물),
   C안 = T3 질문(답 숨김) · S5 걱정하는 계산이 + 고지서 '?원'.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    doc38(470,300,.95,'월급명세서',[['월급','500만','#1f6fb0'],['보험료 (본인 반)','−20만 3,369','#c0392b',undefined,'rgba(255,197,49,.35)']],{w:760,lh:84,ls:36,rs:42,rot:-.04});
    doc38(1420,300,.95,'반찬가게 장부',[['남는 돈','250만','#1f7a3a'],['보험료 (전부 내가)','−20만 3,369','#c0392b',undefined,'rgba(255,197,49,.35)']],{w:760,lh:84,ls:36,rs:42,head:'#2f6b3f',rot:.04});
    text('=',945,330,{f:'D',s:160,c:'#FFC531',st:10});
    bottomShade(540);grain();
    tagBox('예시 계산 · 2026 보험료율 7.19%',50,650,'#FFC531','#1d2433',40);
    bigLine('번 돈은 반토막,',50,800,130,'#fff',{max:1820});
    bigLine('건보료는 20만 원 그대로',50,970,132,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    shop38(700,330,1.05,{});boss38(1250,560,2.4,{});
    group(1600,240,1,.05,1,()=>{ctx.fillStyle='#fff';rr(-200,-110,400,220,14);ctx.fill();ctx.fillStyle='#c0392b';rr(-200,-110,400,60,14);ctx.fill();ctx.fillRect(-200,-70,400,20);text('건보료 고지서',0,-80,{f:'D',s:36,c:'#fff'});text('?원',0,30,{f:'D',s:90,c:'#c0392b'});});
    bottomShade(580);grain();
    tagBox('58세 퇴직 · 예시 인물',50,660,'#e0242c','#fff',42);
    bigLine('퇴직하고 반찬가게 1년,',50,810,128,'#fff',{max:1820});
    bigLine('건보료 고지서 열어 보니',50,975,128,'#FFD23F',{max:1820});
  }else{
    nightBG();shop38(380,300,.8,{});drawMascot(1040,290,.9,'worry');
    group(1560,300,1.3,-.05,1,()=>{ctx.fillStyle='rgba(0,0,0,.35)';rr(-190,-140,390,290,14);ctx.fill();ctx.fillStyle='#fff';rr(-200,-150,400,290,14);ctx.fill();ctx.fillStyle='#2f3a52';rr(-200,-150,400,64,14);ctx.fill();ctx.fillRect(-200,-106,400,20);
      text('지역가입자 고지서',0,-118,{f:'D',s:32,c:'#fff'});text('?원',0,10,{f:'D',s:110,c:'#c0392b'});text('회사 몫 0원',0,100,{f:'D',s:34,c:'#1f6fb0'});});
    bottomShade(600);grain();
    tagBox('회사가 내 주던 반이 사라지면',50,650,'#e0242c','#fff',40);
    bigLine('가게 몫 250만 원,',50,800,128,'#fff',{max:1820});
    bigLine('건보료는 얼마일까?',50,970,132,'#FF4D4D',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
