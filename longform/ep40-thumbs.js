/* ── LF.40 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(사장님 장부 900만 · 다음 사장님 42만 · 숨은 세 줄 858만)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 · S2 가게 가득 + S6 숫자를 장면 속 물건(두 장부) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말) · S4 따옴표 글씨 + S2 가게 + 부부,
   C안 = T3 질문(답 숨김) · S5 걱정하는 계산이 + 장부 '?원'.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function ledger40(x,y,s,title,val,head,col,rot){group(x,y,s,rot||0,1,()=>{ctx.fillStyle='rgba(0,0,0,.4)';rr(-200,-120,420,260,14);ctx.fill();ctx.fillStyle='#fff';rr(-210,-130,420,260,14);ctx.fill();ctx.fillStyle=head;rr(-210,-130,420,64,14);ctx.fill();ctx.fillRect(-210,-90,420,24);
  text(title,0,-96,{f:'D',s:34,c:'#fff',max:390});text('한 달 남는 돈',0,-20,{f:'D',s:30,c:'#555'});text(val,0,62,{f:'D',s:84,c:col,max:390});});}
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    shop40(520,360,1.05,{floors:1});
    ledger40(1250,250,1.05,'사장님 장부','900만','#2f6b3f','#1f7a3a',-.05);
    ledger40(1640,400,1.05,'다음 사장님','42만','#7a2f2a','#c0392b',.05);
    bottomShade(560);grain();
    tagBox('농촌경제연구원 외식업 조사 · 예시 계산',50,650,'#FFC531','#1d2433',40);
    bigLine('한 달 900만 원 남는 중국집',50,800,122,'#fff',{max:1820});
    bigLine('넘겨받으면 42만 원(?)',50,970,132,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    shop40(620,330,1.05,{floors:1});boss40(1260,560,2.6,{});wife40(1560,560,2.6,{});
    bottomShade(580);grain();
    tagBox('40년 된 동네 중국집 (예시)',50,660,'#e0242c','#fff',42);
    bigLine('"월세도 인건비도 안 나가요"',50,810,118,'#fff',{max:1820});
    bigLine('넘겨받으면 900만 → 42만',50,975,124,'#FFD23F',{max:1820});
  }else{
    nightBG();shop40(380,330,.85,{floors:1});drawMascot(1000,300,.9,'worry');
    ledger40(1560,300,1.2,'다음 사장님 장부','?원','#7a2f2a','#c0392b',-.05);
    bottomShade(600);grain();
    tagBox('장부에 없는 세 줄 · 월세 · 홀 · 주방',50,650,'#e0242c','#fff',40);
    bigLine('40년 된 중국집 넘겨받으면',50,800,124,'#fff',{max:1820});
    bigLine('얼마나 남을까?',50,970,132,'#FF4D4D',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
