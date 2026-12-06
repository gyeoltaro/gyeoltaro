/* ── LF.43 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(첫해 한 달 55만 원 · 3년 차 14만 원 · 같은 조건 104만 ~ 2,132만)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 · S10 두 장면 좌우(같은 오토바이 두 대) + S6 숫자를 장면 속 물건(견적서) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 라이더 말) · S4 따옴표 글씨 + 견적서,
   C안 = T3 질문(답 숨김) · S5 걱정하는 계산이 + 견적서 두 장.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    bike43(430,330,.95,{helm:'#ffffff',tag:'첫해',ts:56,tc:'#FF4D4D'});
    bike43(1080,330,.95,{helm:'#35E08A',tag:'3년 차',ts:56,tc:'#35E08A'});
    doc43(1610,290,.85,'보험료 한 달',[['첫해','55만','#c0392b'],['3년 차','14만','#1f7a3a']],{w:520,lh:90,ls:40,rs:52,ts:40});
    bottomShade(560);grain();
    tagBox('손해보험협회 공시 인용 보도 · 9개사 평균 · 예시 계산',50,650,'#FFC531','#1d2433',36);
    bigLine('같은 길을 달리는데',50,800,124,'#fff',{max:1820});
    bigLine('보험료는 4배(?)',50,970,140,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    bike43(560,330,1.05,{helm:'#ffffff'});
    doc43(1380,300,1.05,'유상운송 보험 견적',[['가입','처음','#2b2f3a'],['한 해','666만 원','#c0392b']],{w:640,lh:96,ls:42,rs:54,ts:42});
    bottomShade(580);grain();
    tagBox('배달 첫해 라이더 (예시)',50,660,'#e0242c','#fff',42);
    bigLine('"보험료만 한 달 55만 원"',50,810,120,'#fff',{max:1820});
    bigLine('첫해 라이더는 얼마 남을까',50,975,120,'#FFD23F',{max:1820});
  }else{
    nightBG();
    doc43(380,300,.95,'견적 가',[['한 해','104만 원','#1f7a3a']],{w:560,lh:100,ls:44,rs:56,ts:44,rot:-.04});
    doc43(1000,300,.95,'견적 자',[['한 해','2,132만 원','#c0392b']],{w:560,lh:100,ls:44,rs:56,ts:44,rot:.04});
    drawMascot(1570,320,.85,'worry');
    bottomShade(600);grain();
    tagBox('같은 조건 · 처음 드는 라이더 · 보도',50,650,'#e0242c','#fff',40);
    bigLine('오토바이 보험 견적 20배',50,800,124,'#fff',{max:1820});
    bigLine('어디서 차이가 날까?',50,970,128,'#FF4D4D',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
