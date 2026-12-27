/* ── LF.64 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. A · B 는 같은 숫자(코트 세탁 1만 5,000원 · 새 코트 56만 원 · 20배 30만 원 — 예시 계산)를 쓴다.
   A안 = T6 역설 + (?) · S1 아래 큰 글씨 두 줄 + 위에 비닐 씌운 코트와 빨간 금액 칩,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + 인수증 두 장,
   C안 = 숫자 없는 썸네일(LF.56 ~ 63 다음 아홉 번째) — 옷이 가득 걸린 세탁소 안 + 걱정하는 계산이, 제목은 T3(답 숨김).
   상표 · 실존 가게 이름 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    rack64(960,70,1900,22,1.1,{seed:3,alpha:.55});
    coat64(560,330,1.35,{col:'#c9a27a',bag:true,tag:'세탁 15,000'});
    group(1360,300,1,0,1,()=>{ctx.fillStyle='rgba(40,10,10,.95)';rr(-380,-120,760,240,24);ctx.fill();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=8;rr(-380,-120,760,240,24);ctx.stroke();
      text('잃어버리면',0,-58,{f:'D',s:52,c:'#fff'});text('56만 5,250원',0,40,{f:'D',s:96,c:'#FF6B6B'});});
    bottomShade(560);grain();
    tagBox('예시 계산 · 세탁업 표준약관',50,640,'#FFC531','#1d2433',36);
    bigLine('1만 5,000원 받고 맡은 코트',50,800,104,'#fff',{max:1820});
    bigLine('잃어버리면 56만 원(?)',50,970,124,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    receipt64(520,330,1.05,{rot:-.08});
    receipt64(1400,330,1.05,{rot:.08,rows:[['품명','여성 코트'],['요금','15,000원'],['구입가','—'],['구입일','—']],cross:false});
    text('← 56만',965,250,{f:'D',s:96,c:'#FF6B6B',st:8});text('30만 →',965,430,{f:'D',s:96,c:'#FFD23F',st:8});
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 동네 세탁소',50,660,'#e0242c','#fff',40);
    bigLine('"만 5천 원 받고 30만 원 물어 줬어요"',50,820,96,'#FFD23F',{max:1820});
    bigLine('인수증 한 장이 바꾸는 액수',50,985,100,'#fff',{max:1820});
  }else{
    nightBG();
    for(let r=0;r<2;r++)rack64(1180,90+r*210,1400,18,1.2,{seed:r*2});
    shop64(1600,470,.6,{});
    drawMascot(300,320,.7,'worry');
    bottomShade(560);grain();
    tagBox('동네 세탁소 · 맡은 옷',50,660,'#2f7de1','#fff',40);
    bigLine('맡은 코트를 잃어버리면',50,830,112,'#FFD23F',{max:1820});
    bigLine('세탁소는 얼마를 물어 줄까?',50,990,104,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
