/* ── LF.44 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(안내서 월 4,000만 ~ 8,000만 · 6개월 넘은 13곳 평균 3,300만)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 + (?) · S6 숫자를 장면 속 물건(안내서 종이) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(안내서 문구) · S4 따옴표 글씨 + 가게 장면,
   C안 = T3 질문(답 숨김) · S5 걱정하는 계산이 + 안내서.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    doc44(470,300,.95,'가맹 안내서',[['예상 월 매출','4,000만 ~ 8,000만','#c0392b']],{w:720,lh:100,ls:44,rs:52,ts:48,h:260});
    group(1340,300,1,0,1,()=>{panel(-420,-150,840,300,{bg:'rgba(6,13,32,1)',bd:'#FF4D4D',lw:6});text('6개월 넘은 13곳 평균',0,-70,{f:'D',s:52,c:'#fff',max:780});text('3,300만',0,50,{f:'D',s:130,c:'#FF4D4D'});});
    bottomShade(560);grain();
    tagBox('공정위 제재 보도 · 한 수제버거 본사 · 본사 이름 생략',50,650,'#FFC531','#1d2433',36);
    bigLine('월 매출 8,000만이라더니',50,800,124,'#fff',{max:1820});
    bigLine('평균은 3,300만(?)',50,970,140,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    store44(560,330,1.15,{});
    doc44(1380,300,1.05,'가맹 안내서 · 수익분석',[['월 매출','8,000만까지','#c0392b'],['근거','한 점포 하루','#2b2f3a']],{w:660,lh:96,ls:42,rs:52,ts:42,h:340});
    bottomShade(580);grain();
    tagBox('공정위가 허위 · 과장으로 본 안내서',50,660,'#e0242c','#fff',42);
    bigLine('"월 매출 4,000만 ~ 8,000만"',50,810,116,'#fff',{max:1820});
    bigLine('그 숫자는 어디서 왔을까',50,975,120,'#FFD23F',{max:1820});
  }else{
    nightBG();
    doc44(420,300,.95,'산정서 (예시)',[['최저','3,000만','#2b2f3a'],['최고','5,100만','#c0392b']],{w:620,lh:96,ls:44,rs:52,ts:44,h:330,head:'#24406e',rot:-.04});
    doc44(1010,300,.95,'강남 = 춘천',[['범위','같은 숫자','#c0392b']],{w:520,lh:100,ls:44,rs:52,ts:44,h:240,head:'#24406e',rot:.04});
    drawMascot(1570,320,.85,'worry');
    bottomShade(600);grain();
    tagBox('가맹사업법 시행령 · 공정위 제재 보도',50,650,'#e0242c','#fff',40);
    bigLine('가맹 예상 매출 1.7배',50,800,124,'#fff',{max:1820});
    bigLine('어느 끝을 믿어야 할까?',50,970,128,'#FF4D4D',{max:1820});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
