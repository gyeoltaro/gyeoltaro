/* ── LF.66 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. A · B 는 같은 숫자(13개월째 한 달 60만 원이 사라진다 · 2년 −87만 — 예시 계산)를 쓴다.
   A안 = T6 역설 + (?) · S1 아래 큰 글씨 두 줄 + 위에 카페 · 새 직원 · 24칸 달력(12칸 초록 → 12칸 빨강) · 빨간 금액 칩,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + 장부 두 줄(163만 → 223만),
   C안 = 숫자 없는 썸네일(LF.56 ~ 65 다음 열한 번째) — 카페와 새 직원 + 걱정하는 계산이, 제목은 T3(답 숨김).
   상표 · 실존 가게 이름 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    cafe66(380,330,.95,{});person66(720,400,1.3,'#ff6b9a',{apron:true,star:true});
    for(let i=0;i<24;i++){ctx.fillStyle=i<12?'#35E08A':'#FF4D4D';rr(900+i*40,120,34,60,6);ctx.fill();}
    text('지원 12개월',900+6*40,215,{f:'D',s:40,c:'#35E08A'});text('13개월째부터',900+18*40,215,{f:'D',s:40,c:'#FF6B6B'});
    group(1380,410,1,0,1,()=>{ctx.fillStyle='rgba(40,10,10,.95)';rr(-420,-110,840,220,24);ctx.fill();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=8;rr(-420,-110,840,220,24);ctx.stroke();
      text('13개월째 한 달',0,-52,{f:'D',s:50,c:'#fff'});text('60만 원 사라짐',0,42,{f:'D',s:90,c:'#FF6B6B'});});
    bottomShade(560);grain();
    tagBox('예시 계산 · 2026 안내문',50,640,'#FFC531','#1d2433',36);
    bigLine('나라가 월 60만 원 보태 줬는데',50,800,106,'#fff',{max:1820});
    bigLine('2년 뒤 87만 원 손해(?)',50,970,124,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    group(560,320,1,-.05,1,()=>{ctx.fillStyle='#fffdf6';rr(-330,-190,660,380,16);ctx.fill();ctx.fillStyle='#2f9e62';ctx.fillRect(-330,-190,660,80);text('1년째 장부',0,-150,{f:'D',s:44,c:'#fff'});
      text('월급',-290,-40,{a:'left',f:'D',s:44,c:'#3a4256'});text('223만',290,-40,{a:'right',f:'D',s:52,c:C.ink});text('지원금',-290,40,{a:'left',f:'D',s:44,c:'#3a4256'});text('−60만',290,40,{a:'right',f:'D',s:52,c:'#1d9d5a'});
      text('가게 몫',-290,125,{a:'left',f:'D',s:44,c:'#3a4256'});text('163만',290,125,{a:'right',f:'D',s:56,c:'#1d9d5a'});});
    group(1360,320,1,.05,1,()=>{ctx.fillStyle='#fffdf6';rr(-330,-190,660,380,16);ctx.fill();ctx.fillStyle='#d23a3a';ctx.fillRect(-330,-190,660,80);text('13개월째 장부',0,-150,{f:'D',s:44,c:'#fff'});
      text('월급',-290,-40,{a:'left',f:'D',s:44,c:'#3a4256'});text('223만',290,-40,{a:'right',f:'D',s:52,c:C.ink});text('지원금',-290,40,{a:'left',f:'D',s:44,c:'#3a4256'});text('0원',290,40,{a:'right',f:'D',s:52,c:'#d23a3a'});
      text('가게 몫',-290,125,{a:'left',f:'D',s:44,c:'#3a4256'});text('223만',290,125,{a:'right',f:'D',s:56,c:'#d23a3a'});});
    bottomShade(600);grain();
    tagBox('예시 사장님 말 · 직원 다섯 명 카페',50,680,'#e0242c','#fff',40);
    bigLine('"지원금 끝나니 매달 33만 원이 비어요"',50,840,90,'#FFD23F',{max:1820});
    bigLine('13개월째 사라진 60만 원',50,990,100,'#fff',{max:1820});
  }else{
    nightBG();
    cafe66(1180,340,.95,{});person66(1560,420,1.5,'#ff6b9a',{apron:true,star:true});
    drawMascot(360,320,.7,'worry');
    bottomShade(560);grain();
    tagBox('2027 청년 16만 명 채용 지원',50,660,'#2f7de1','#fff',40);
    bigLine('청년 채용 지원금 월 60만 원',50,830,108,'#FFD23F',{max:1820});
    bigLine('받고 뽑으면 이득일까?',50,990,112,'#fff',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
