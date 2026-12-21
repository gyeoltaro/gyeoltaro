/* ── LF.58 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. A · B 는 같은 숫자(회원 300명 · 몫 300만 → −60만 · 공공 4만 9,500 · 예시 헬스장)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + S6 숫자를 장면 속 가격표에 + S10 두 건물 좌우,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + S10 두 장면,
   C안 = 12.18 ~ 12.21 공부 '숫자 없는 썸네일' — S5 걱정하는 계산이가 헬스장 안 + 오른쪽 구민체육센터, 한 줄 감정 + 제목은 T3(답 숨김).
   상표 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    gym58(480,330,.95,{n:3,price:'6만'});
    civic58(1440,340,.9,{price:'4만 9,500'});
    ctx.strokeStyle='#fff';ctx.fillStyle='#fff';arr58(820,250,1080,'#fff',8);text('걸어서 5분',950,205,{f:'D',s:40});
    bottomShade(560);grain();
    tagBox('예시 동네 헬스장 · 회원 300명',50,640,'#FFC531','#1d2433',36);
    bigLine('회원 20% 옮겼을 뿐인데',50,800,112,'#fff',{max:1820});
    bigLine('몫 300만 → −60만 원(?)',50,970,122,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    gym58(480,330,.95,{n:1,price:'4만 9,500',pcol:'#FF4D4D'});
    civic58(1440,340,.9,{price:'4만 9,500'});
    text('VS',960,320,{f:'D',s:120,c:'#FF4D4D',st:10});
    bottomShade(560);grain();
    tagBox('예시 사장님 말 · 구민 헬스장 옆',50,660,'#e0242c','#fff',40);
    bigLine('"똑같이 내렸는데도 적자예요"',50,820,100,'#FFD23F',{max:1820});
    bigLine('회원 300명 다 지켜도 −15만 원',50,985,96,'#fff',{max:1820});
  }else{
    nightBG();
    group(560,330,1,0,1,()=>{gym58(0,0,1.0,{n:0});});
    drawMascot(560,360,.55,'worry');
    civic58(1440,340,.9,{});
    bottomShade(560);grain();
    tagBox('동네 헬스장 vs 구민체육센터',50,660,'#e0242c','#fff',40);
    bigLine('적자가 나도 안 닫는 상대',50,830,118,'#FFD23F',{max:1820});
    bigLine('값으로는 못 이긴다',50,990,100,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
