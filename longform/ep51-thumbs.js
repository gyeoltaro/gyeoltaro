/* ── LF.51 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(폐점률 0.5% · 같은 해 주인 바뀐 가게 333곳)를 쓴다.
   A안 = T2 모순 한 줄 + 금액 · S6 숫자를 장면 속 물건(가게 앞 안내판) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(본사 홍보 문구 '폐점률 1% 미만' — 보도에 실린 실제 문구) · S4 따옴표 글씨 + S2 가게 거리 장면 가득,
   C안 = 시험 대기 8번 S16 왼쪽 세로 글씨 단(빨간 알약 → 흰 숫자 → 노랑) + 오른쪽 가게 안 사장님이 바뀌는 그림, 제목은 T3(답 숨김).
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    for(let i=0;i<4;i++)shop51(260+i*470,420,1.1,{owner:OWN[i]});
    group(960,110,1,-.02,1,()=>{ctx.fillStyle='#fff';rr(-520,-70,1040,140,16);ctx.fill();ctx.strokeStyle='#2b2f3a';ctx.lineWidth=6;rr(-520,-70,1040,140,16);ctx.stroke();
      text('폐점 14곳 · 주인 바뀜 333곳',0,6,{f:'D',s:72,c:'#2b2f3a',max:980});});
    bottomShade(540);grain();
    tagBox('2023 정보공개서 인용 보도 · 한 저가 커피 본사',50,640,'#FFC531','#1d2433',36);
    bigLine('폐점률 0.5%인데',50,800,124,'#fff',{max:1820});
    bigLine('사장님은 333명 바뀌었다',50,970,120,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    for(let i=0;i<5;i++)shop51(200+i*380,380,1.05,{owner:OWN[(i+2)%6]});
    for(let i=0;i<5;i++){ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(200+i*380,130,34,0,7);ctx.fill();text('?',200+i*380,134,{f:'D',s:48,c:'#1d2433'});}
    bottomShade(560);grain();
    tagBox('같은 해 · 주인 바뀐 가게 333곳',50,660,'#e0242c','#fff',44);
    bigLine('"폐점률 1% 미만"',50,810,130,'#FFD23F',{max:1820});
    bigLine('그 간판 아래 사장님은?',50,975,112,'#fff',{max:1820});
  }else{
    nightBG();
    shop51(1180,420,1.6,{owner:OWN[1]});shop51(1660,420,1.6,{owner:OWN[4]});
    text('→',1420,420,{f:'D',s:120,c:'#FFC531'});
    drawMascot(1420,860,.75,'worry');
    const g=ctx.createLinearGradient(0,0,1000,0);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1000,1080);grain();
    tagBox('폐점률 0.5%라던데',60,100,'#e0242c','#fff',56);
    bigLine('333곳',60,380,190,'#fff',{max:900});
    bigLine('주인이 바뀌었다',60,580,110,'#FFD23F',{max:900});
    bigLine('넘기면 얼마 남을까',60,760,92,'#35E08A',{max:900});
    bigLine('저가 커피 폐점률 계산',60,980,64,'#c9ced9',{max:900});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
