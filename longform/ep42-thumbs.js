/* ── LF.42 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(1인분 1만 8,000원 그대로 · 200g → 150g · 1g 값 +33%)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 · S2 가게 + S6 숫자를 장면 속 물건(메뉴판) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 손님 말) · S4 따옴표 글씨 + 불판(여섯 줄 → 네 줄 반),
   C안 = T3 질문(답 숨김) · S5 걱정하는 계산이 + 메뉴판 두 장.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    shop42(330,320,.95,{});
    menu42(1050,300,1.05,[['삼겹살 1인분','18,000원','#fff'],['무게','200g → 150g','#FF4D4D']],{title:'메뉴',w:660});
    grill42(1650,300,.8,4.5,{cook:true,ghost:6});
    bottomShade(560);grain();
    tagBox('참가격 서울 200g 환산 2만 1,321원 · 예시 계산',50,650,'#FFC531','#1d2433',38);
    bigLine('값은 그대로 1만 8,000원',50,800,124,'#fff',{max:1820});
    bigLine('고기 1g 값은 33% 올랐다(?)',50,970,128,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    grill42(520,330,1.05,4.5,{cook:true,ghost:6});
    menu42(1380,300,1.05,[['1인분','18,000원','#fff'],['무게','150g','#FF4D4D']],{title:'메뉴',w:600});
    bottomShade(580);grain();
    tagBox('삼겹살집 손님 (예시)',50,660,'#e0242c','#fff',42);
    bigLine('"둘이 3인분 시켰는데"',50,810,124,'#fff',{max:1820});
    bigLine('고기가 한 줄 반 줄었다',50,975,128,'#FFD23F',{max:1820});
  }else{
    nightBG();
    menu42(360,300,.9,[['1인분 200g','18,000원','#fff']],{title:'전',w:600,rot:-.04});
    menu42(1000,300,.9,[['1인분 150g','18,000원','#FF4D4D']],{title:'후',w:600,rot:.04});
    drawMascot(1550,320,.85,'worry');
    bottomShade(600);grain();
    tagBox('같은 1만 8,000원 · 무게만 줄였다',50,650,'#e0242c','#fff',40);
    bigLine('삼겹살 1인분 150g',50,800,124,'#fff',{max:1820});
    bigLine('가게는 얼마나 더 남을까?',50,970,128,'#FF4D4D',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
