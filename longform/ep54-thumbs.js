/* ── LF.54 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(단골 300명 · 열 명 중 셋 · 1,200만 → 525만 · −56%)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + S6 숫자를 장면 속 물건(카센터 셔터 위 장부 판) + 노랑 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시'를 적는다) · S4 따옴표 글씨 + S2 카센터 가득,
   C안 = 시험 대기 8번 S16 왼쪽 세로 글씨 단(빨간 알약 → 흰 숫자 → 노랑) + 오른쪽 단골 판과 걱정하는 계산이, 제목은 T3(답 숨김).
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    shop54(560,380,1.0,{shut:.15});
    ctx.fillStyle='#1d2433';rr(1130,120,700,300,24);ctx.fill();ctx.strokeStyle='#FFC531';ctx.lineWidth=6;rr(1130,120,700,300,24);ctx.stroke();
    text('단골 몫 1년',1480,175,{f:'D',s:48,c:'#c9ced9'});
    ctx.save();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=10;text('1,200만',1480,265,{f:'D',s:80,c:'#c9ced9'});line(1330,265,1630,265);ctx.restore();
    text('525만',1480,365,{f:'D',s:92,c:'#FF4D4D'});
    bottomShade(520);grain();
    tagBox('동네 카센터 · 단골 300명 (예시)',50,630,'#FFC531','#1d2433',36);
    bigLine('단골은 한 명도 안 줄었는데',50,790,112,'#fff',{max:1820});
    bigLine('남는 돈 56% 줄었다(?)',50,960,124,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    shop54(700,370,1.05,{shut:.55,ev:true});
    car54(1480,260,1.1,{ev:true});car54(1480,470,1.0,{ev:false,alpha:.55});
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 열 명 중 셋이 전기차로',50,660,'#e0242c','#fff',40);
    bigLine('"손님은 그대로인데 왜 안 남죠"',50,820,104,'#FFD23F',{max:1820});
    bigLine('오는 횟수 1,200 → 975번',50,985,96,'#fff',{max:1820});
  }else{
    nightBG();
    regs54(1090,150,20,38,300,90,{});
    drawMascot(1640,880,.6,'worry');
    const g=ctx.createLinearGradient(0,0,1000,0);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1000,1080);grain();
    tagBox('새 차 넷 중 하나가 전기차',60,100,'#e0242c','#fff',52);
    bigLine('단골 300명',60,370,150,'#fff',{max:920});
    bigLine('얼마나 남을까',60,560,120,'#FFD23F',{max:920});
    bigLine('엔진오일 손님 열 명 중 셋이',60,740,70,'#6FA8FF',{max:920});
    bigLine('동네 카센터 계산',60,980,64,'#c9ced9',{max:920});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
