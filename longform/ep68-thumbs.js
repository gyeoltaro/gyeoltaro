/* ── LF.68 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(한 달 −120만 · 닫으면 4,500만 · 열면 1,800만 — 예시 계산)를 쓴다.
   A안 = T6 역설 + 금액 + (?) · S1 아래 큰 글씨 두 줄 + 위에 불 켜진 옷가게 · 빨간 장부 칩(S6),
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말 — 딱지에 '예시') · S4 따옴표 글씨 + 계약서 · 15칸 달력,
   C안 = S10 두 장면 좌우(불 켜진 가게 ↔ 셔터 내린 가게) + 걱정하는 계산이, 제목은 T3(답 숨김) — 숫자는 칸 위 작은 질문만.
   상표 · 실존 가게 이름 · 실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호 · 나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0.37;
  if(v===0){
    nightBG();
    shop68(560,340,1.15,{});
    group(1400,300,1,0,1,()=>{ctx.fillStyle='rgba(40,10,10,.95)';rr(-400,-170,800,340,24);ctx.fill();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=8;rr(-400,-170,800,340,24);ctx.stroke();
      text('문 열면 한 달',0,-95,{f:'D',s:56,c:'#fff'});text('−120만 원',0,10,{f:'D',s:110,c:'#FF6B6B'});text('그래도 안 닫는다',0,115,{f:'D',s:46,c:'#ffd0d0'});});
    bottomShade(560);grain();
    tagBox('예시 계산 · 남은 계약 15개월',50,650,'#FFC531','#1d2433',36);
    bigLine('적자인데 문을 여는 이유',50,800,116,'#fff',{max:1820});
    bigLine('닫으면 4,500만 원 잃는다(?)',50,970,120,'#FFD23F',{max:1820});
  }else if(v===1){
    nightBG();
    contract68(430,330,.95,{rot:-.05});
    group(1240,300,1,0,1,()=>{ctx.fillStyle='rgba(6,13,32,.95)';rr(-560,-190,1120,450,24);ctx.fill();ctx.strokeStyle='#FFC531';ctx.lineWidth=6;rr(-560,-190,1120,450,24);ctx.stroke();
      text('남은 계약 15개월 · 월세 300만',0,-130,{f:'D',s:50,c:'#fff'});
      for(let i=0;i<15;i++){const x=-500+(i%8)*126,y=-50+Math.floor(i/8)*110;ctx.fillStyle='#FF4D4D';rr(x,y,112,92,10);ctx.fill();text('−300',x+56,y+48,{f:'D',s:32,c:'#fff'});}
      text('닫아도 15번 × 300만 = 4,500만',0,205,{f:'D',s:50,c:'#FFD23F'});});
    bottomShade(600);grain();
    tagBox('예시 사장님 말 · 이대 앞 옷가게',50,690,'#e0242c','#fff',40);
    bigLine('"닫으면 더 망해요"',50,850,124,'#FFD23F',{max:1820});
    bigLine('적자 120만 가게가 불 켜 두는 계산',50,1000,92,'#fff',{max:1820});
  }else{
    nightBG();
    group(500,320,1,0,1,()=>{ctx.fillStyle='rgba(40,26,6,.9)';rr(-400,-270,800,540,28);ctx.fill();ctx.strokeStyle='#ffb86b';ctx.lineWidth=8;rr(-400,-270,800,540,28);ctx.stroke();shop68(0,40,.78,{});text('열어 둔다',0,-215,{f:'D',s:64,c:'#fff'});});
    group(1420,320,1,0,1,()=>{ctx.fillStyle='rgba(40,10,10,.9)';rr(-400,-270,800,540,28);ctx.fill();ctx.strokeStyle='#FF4D4D';ctx.lineWidth=8;rr(-400,-270,800,540,28);ctx.stroke();shop68(0,40,.78,{dark:true});text('닫는다',0,-215,{f:'D',s:64,c:'#fff'});});
    text('VS',960,320,{f:'D',s:110,c:'#FFD23F',st:14});
    drawMascot(960,560,.5,'worry');
    bottomShade(600);grain();
    tagBox('같은 가게 · 같은 월세 · 남은 계약 15개월',50,690,'#2f7de1','#fff',40);
    bigLine('적자 가게, 열어 둘까 닫을까',50,850,104,'#fff',{max:1820});
    bigLine('어느 쪽이 덜 잃을까?',50,1000,120,'#FFD23F',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
