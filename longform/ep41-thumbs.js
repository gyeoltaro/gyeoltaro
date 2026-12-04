/* ── LF.41 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(고정 60만 · 매출 3% · 로열티 0원 = 재료 마진 88만)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 · S2 가게 + S6 숫자를 장면 속 물건(계약서 세 장) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말) · S4 따옴표 글씨 + 재료 상자,
   C안 = T3 질문(답 숨김) · S5 걱정하는 계산이 + 계약서 두 장 + 나쁜 달 막대.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    shop41(330,330,.95,{});
    contract41(900,300,.9,'A','60만 원','매달 고정',CA,{rot:-.05});
    contract41(1270,290,.9,'B','매출 3%','',CB,{});
    contract41(1650,300,.9,'C','로열티 0원','',CC,{rot:.05,bs:50,bc:'#c0392b',res:'재료값 88만',rc:'#c0392b'});
    bottomShade(560);grain();
    tagBox('공정위 가맹사업 현황 · 예시 계산',50,650,'#FFC531','#1d2433',40);
    bigLine('로열티 0원 본사가',50,800,124,'#fff',{max:1820});
    bigLine('제일 비쌌다(?) 한 달 88만',50,970,128,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    shop41(400,320,.95,{});box41(1300,420,1.2,{open:true,q:'88만',qs:120,qc:'#FF4D4D'});
    bottomShade(580);grain();
    tagBox('토스트 가맹점 (예시)',50,660,'#e0242c','#fff',42);
    bigLine('"로열티 0원이라 골랐는데"',50,810,118,'#fff',{max:1820});
    bigLine('재료값에 숨은 한 달 88만',50,975,124,'#FFD23F',{max:1820});
  }else{
    nightBG();
    contract41(330,300,.85,'A','60만 원','매달 고정',CA,{rot:-.05});
    contract41(700,300,.85,'B','매출 3%','',CB,{rot:.04});
    drawMascot(1120,300,.85,'worry');
    ['좋은 달','보통 달','나쁜 달'].forEach((l,i)=>{const h=[300,220,120][i];ctx.fillStyle=i===2?'#FF4D4D':'#8c93a3';rr(1420+i*150,520-h,110,h,10);ctx.fill();text(l,1475+i*150,560,{f:'D',s:30,c:'#fff'});});
    bottomShade(600);grain();
    tagBox('1년 합계는 똑같은 두 계약서',50,650,'#e0242c','#fff',40);
    bigLine('고정 60만 vs 매출 3%',50,800,124,'#fff',{max:1820});
    bigLine('나쁜 달엔 누가 남을까?',50,970,132,'#FF4D4D',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
