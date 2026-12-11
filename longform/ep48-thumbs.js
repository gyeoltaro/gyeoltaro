/* ── LF.48 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(케이크 3만 8,000원 · 60판 다 팔림 130만 9천 · 78판 열두 판 남음 141만 · +10만 원)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 + (?) · S6 숫자를 장면 속 물건(영수증 두 장) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 6번 T3 입력 숫자 + '몇 판 / 얼마나 남을까'(답 숨김) · S2 가게 장면 가득(밤 빵집 + 진열대),
   C안 = 시험 대기 8번 S16(왼쪽 세로 글씨 단: 빨간 알약 들은 말 → 노랑 숫자 → 흰 결론) + 오른쪽 열두 판 남은 진열대 크게.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    case48(330,300,.95,12,{santa:true});
    receipt48(1000,290,.72,'60판 · 오후 3시 완판',[['평균 몫','130만 9천'],['돌아간 손님','13명','#c0392b']],['130만','#2b2f3a'],{w:560,tl:'이틀 몫'});
    receipt48(1560,290,.72,'78판 · 열두 판 남음',[['평균 몫','141만'],['버린 케이크','12판','#c0392b']],['141만','#14a37f'],{w:560,rot:.03,tl:'이틀 몫'});
    bottomShade(560);grain();
    tagBox('케이크 3만 8,000원 · 예시 계산',50,650,'#FFC531','#1d2433',36);
    bigLine('케이크 다 판 빵집이',50,800,124,'#fff',{max:1820});
    bigLine('10만 원 덜 벌었다(?)',50,970,128,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    bakery48(430,330,1.1,{wreath:true,night:true});
    case48(1180,300,.95,8,{santa:true,night:true});cake48(1650,330,1.05,{santa:true});
    bottomShade(580);grain();
    tagBox('크리스마스 케이크 한 판 3만 8,000원',50,660,'#e0242c','#fff',42);
    bigLine('몇 판 구워야',50,810,124,'#fff',{max:1820});
    bigLine('가장 많이 남을까?',50,975,130,'#FFD23F',{max:1820});
  }else{
    nightBG();
    case48(1380,470,1.55,12,{santa:true,night:true});
    const g=ctx.createLinearGradient(0,0,1100,0);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1100,1080);grain();
    tagBox('"오늘 케이크 다 팔렸어요"',60,90,'#e0242c','#fff',56);
    bigLine('열두 판',60,370,150,'#fff',{max:1000});
    bigLine('남긴 쪽이',60,560,150,'#FFD23F',{max:1000});
    bigLine('10만 원 더',60,780,150,'#35E08A',{max:1000});
    bigLine('크리스마스 케이크 계산',60,980,70,'#c9ced9',{max:1000});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
