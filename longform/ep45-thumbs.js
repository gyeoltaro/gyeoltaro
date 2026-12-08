/* ── LF.45 썸네일 3안 (1280×720) ──
   docs/title-thumbnail-playbook.md 로 짰다. 세 안 모두 같은 숫자(시급 3.7% · 몫 300만 → 276만 · −8%)를 쓴다.
   A안 = 우리 채널 1위 꼴 T6 역설 + 금액 + (?) · S6 숫자를 장면 속 물건(영수증) + S1 아래 큰 글씨 두 줄 + S7 근거 딱지,
   B안 = 시험 대기 1번 T1 따옴표(예시 사장님 말) · S2 가게 + 알바 셋,
   C안 = 시험 대기 8번 S16 왼쪽 세로 글씨 단(빨간 알약 들은 말 → 노랑 숫자 → 흰 업종) + 오른쪽 일하는 사람 크게.
   상표·실존 인물은 그리지 않는다. 핵심 그림은 위 55%. 부등호·나눗셈 기호는 쓰지 않는다. */
function receipt45(x,y,s,rows,o={}){group(x,y,s,o.rot??-.03,1,()=>{const w=o.w||560,h=120+rows.length*86;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,8);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,8);ctx.fill();
  text(o.title||'사장님 몫 계산서',0,-h/2+52,{f:'D',s:40,c:'#2b2f3a',max:w-40});ctx.strokeStyle='rgba(0,0,0,.25)';ctx.setLineDash([10,8]);ctx.lineWidth=3;line(-w/2+24,-h/2+90,w/2-24,-h/2+90);ctx.setLineDash([]);
  rows.forEach(([l,v,col],i)=>{const yy=-h/2+140+i*86;text(l,-w/2+30,yy,{a:'left',f:'D',s:38,c:'#2b2f3a',max:w*.45});text(v,w/2-30,yy,{a:'right',f:'D',s:52,c:col||'#2b2f3a',max:w*.5});});});}
function drawThumb(v=0){
  const tc=document.createElement('canvas');tc.width=1920;tc.height=1080;const keep=ctx;ctx=tc.getContext('2d');R=1.3;
  const T0=T;T=0;
  if(v===0){
    nightBG();
    cafe45(380,330,1.05,{});
    receipt45(1180,300,1,[['2026 시급','10,320원'],['2027 시급','10,700원','#c0392b'],['사장님 몫','300만 → 276만','#c0392b']],{w:820});
    bottomShade(560);grain();
    tagBox('2027 최저임금 고시 · 예시 커피 가게 계산',50,650,'#FFC531','#1d2433',36);
    bigLine('시급은 3.7% 올랐는데',50,800,124,'#fff',{max:1820});
    bigLine('사장님 몫은 8% 준다(?)',50,970,136,'#FF4D4D',{max:1820});
  }else if(v===1){
    nightBG();
    cafe45(560,330,1.15,{});
    [0,1,2].forEach(i=>worker45(1180+i*230,380,1.25,'#6FA8FF',{cap:true}));
    bottomShade(580);grain();
    tagBox('예시 사장님 말 · 알바 셋 커피 가게',50,660,'#e0242c','#fff',42);
    bigLine('"시급 380원 올랐을 뿐인데"',50,810,112,'#fff',{max:1820});
    bigLine('몫 300만 → 276만 원',50,975,128,'#FFD23F',{max:1820});
  }else{
    nightBG();
    worker45(1340,560,3.4,'#6FA8FF',{cap:true});
    group(1560,520,1,0,1,()=>{emoji('☕',0,0,220);});
    const g=ctx.createLinearGradient(0,0,1100,0);g.addColorStop(0,'rgba(0,0,0,.88)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1100,1080);grain();
    tagBox('"380원 올랐을 뿐"',60,90,'#e0242c','#fff',64);
    bigLine('시급 +3.7%',60,380,130,'#fff',{max:1000});
    bigLine('몫 −8%',60,600,210,'#FFD23F',{max:1000});
    bigLine('커피 가게 2027',60,860,112,'#fff',{max:1000});
    bigLine('최저임금 계산서',60,1000,90,'#c9ced9',{max:1000});
  }
  T=T0;
  const out=document.createElement('canvas');out.width=1280;out.height=720;const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(tc,0,0,1280,720);
  ctx=keep;return out.toDataURL('image/png');
}
