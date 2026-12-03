/* ════════════════════════════════════════════════════════════════════
   장면 (LF.40 동네 중국집 넘겨받는 값 계산서 — 장부에 없는 월급과 월세
   원문: 한국농촌경제연구원 식품외식정보 웹진 2026 제2호 「2025년 외식업체 경영실태조사 주요 결과 및 시사점」 PDF
         참가격 자장면 7,233원 (뉴시스·파이낸셜뉴스 2026.10.19)
   예시: 한 그릇 8,000 × 3,000그릇 = 2,400만 − 재료 960 − 보조 280 − 기타 260 = 900만
         숨은 세 줄 월세 200 · 홀 258 · 주방장 400 → 가게 몫 42만 · 한 그릇 3,000 → 140원
   중심 그림: 자기 건물 1층 중국집 · 한 그릇 8,000원 막대 · 3,000원이 세 칸으로 갈라지는 막대 · 두 장부 · 3×2 손잡이 표.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['3','0','0','0','−','6','6','7','−','8','6','0','−','1','3','3','3','='];   // 3,000 − 667 − 860 − 1,333 = 140 (0 세기: 3000 = 0 세 개)
function sub(a,b,fn){const t0=CT(a)-.15,t1=nextStart(IDX[b]);if(T<t0||T>t1+.3)return;const al=P(T,t0,.3)*(1-P(T,t1,.3));if(al<=0)return;ctx.save();ctx.globalAlpha*=al;fn(T-t0);ctx.restore();}
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function hbar(x,y,w,h,v,max,col,label,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,h/3);ctx.fill();const ww=Math.max(6,w*Math.min(1,Math.max(0,v)/max)*(o.k??1));ctx.fillStyle=col;rr(x,y-h/2,ww,h,h/3);ctx.fill();if(label)text(label,x+ww+16,y+2,{a:'left',f:'D',s:o.s||44,c:o.lc||col});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
function KE1(id,j,f=.75){return T-Math.min(KT(id,j),FR(id,f));}
function fmtExpr(s){return s.replace(/\d+(\.\d+)?/g,m=>m.includes('.')?m:Number(m).toLocaleString('ko-KR'));}

const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CREST='#8c93a3', CORG='#ff8a3d', CPUR='#B18CFF';
/* 숨은 세 줄 (한 그릇 · 한 달) */
const HID40=[['월세','건물',667,200,CBL],['홀','사모님',860,258,CPUR],['주방','사장님',1333,400,CORG]];

/* 자기 건물 1층 중국집 (상표 없음 · '중화요리' 일반 간판) · o.floors 위층 보이기 */
function shop40(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{const w=580,L0=-290;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,232,w*.58,14,0,0,7);ctx.fill();
  if(o.floors){ctx.fillStyle='#c9b8a0';rr(L0+10,-200-o.floors*170,w-20,o.floors*170+20,8);ctx.fill();
    for(let f=0;f<o.floors;f++)for(let i=0;i<3;i++){ctx.fillStyle=o.dark?'#2a2f3a':'#9fc3e0';rr(L0+50+i*175,-185-(f+1)*170+40,130,100,6);ctx.fill();}}
  ctx.fillStyle='#efe6d6';rr(L0,-200,w,430,10);ctx.fill();
  ctx.fillStyle='#b3221c';rr(L0+16,-196,w-32,70,8);ctx.fill();ctx.strokeStyle='#FFC531';ctx.lineWidth=4;rr(L0+24,-188,w-48,54,6);ctx.stroke();
  text('중화요리',0,-160,{f:'D',s:44,c:'#FFC531'});
  [-200,200].forEach(xx=>{ctx.fillStyle='#d8302a';ctx.beginPath();ctx.ellipse(xx,-90,26,32,0,0,7);ctx.fill();ctx.fillStyle='#FFC531';ctx.fillRect(xx-14,-124,28,8);ctx.fillRect(xx-14,-64,28,8);ctx.fillStyle='#d8302a';ctx.fillRect(xx-2,-56,4,22);});
  ctx.fillStyle=o.dark?'#2a2f3a':'#fff3d6';rr(L0+30,-40,300,200,6);ctx.fill();ctx.strokeStyle='#7a2f1e';ctx.lineWidth=7;rr(L0+30,-40,300,200,6);ctx.stroke();
  ctx.lineWidth=3;for(let i=1;i<4;i++)line(L0+30+i*75,-40,L0+30+i*75,160);line(L0+30,60,L0+330,60);
  if(!o.dark&&!o.empty){ctx.fillStyle='#2b2f3a';for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(L0+90+i*95,120,30,12,0,0,7);ctx.fill();}}
  ctx.fillStyle='#7a2f1e';rr(L0+380,-40,170,268,6);ctx.fill();ctx.fillStyle='#FFC531';ctx.beginPath();ctx.arc(L0+525,100,9,0,7);ctx.fill();
  if(o.tag){group(o.tagX??-130,o.tagY??-10,1,-.05,1,()=>{ctx.fillStyle='#fff';rr(-120,-60,240,120,6);ctx.fill();text(o.tag,0,-14,{f:'D',s:44,c:'#c0392b',max:220});text(o.tag2||'',0,34,{f:'D',s:28,c:'#2b2f3a',max:220});});}
});}
/* 사람 (o.hat 요리사 모자 · o.col 옷 · o.hair) */
function person40(x,y,s,o={}){ctx.save();ctx.globalAlpha*=(o.alpha??1);
  ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(x,y-62*s,26*s,0,7);ctx.fill();
  if(o.hat){ctx.fillStyle='#fff';ctx.fillRect(x-24*s,y-100*s,48*s,22*s);ctx.beginPath();ctx.arc(x-12*s,y-104*s,14*s,0,7);ctx.arc(x+12*s,y-104*s,14*s,0,7);ctx.arc(x,y-112*s,15*s,0,7);ctx.fill();}
  else{ctx.fillStyle=o.hair||'#d9d9d9';ctx.beginPath();ctx.arc(x,y-70*s,26*s,Math.PI,0);ctx.fill();if(o.long){ctx.fillRect(x-26*s,y-72*s,10*s,30*s);ctx.fillRect(x+16*s,y-72*s,10*s,30*s);}}
  ctx.fillStyle='#2b2f3a';ctx.fillRect(x-13*s,y-64*s,7*s,4*s);ctx.fillRect(x+6*s,y-64*s,7*s,4*s);
  ctx.strokeStyle='#8a4b3a';ctx.lineWidth=2.5*s;ctx.beginPath();ctx.arc(x,y-54*s,8*s,.2,Math.PI-.2);ctx.stroke();
  ctx.fillStyle=o.col||'#fff';rr(x-32*s,y-32*s,64*s,88*s,20*s);ctx.fill();
  if(o.apron){ctx.fillStyle=o.apron;rr(x-20*s,y-14*s,40*s,62*s,8*s);ctx.fill();}
  if(o.label)text(o.label,x,y+92*s,{f:'D',s:28*s,c:o.lc||'#fff'});ctx.restore();}
function boss40(x,y,s,o={}){person40(x,y,s,{hat:true,col:'#f4f4f4',apron:'#b3221c',...o});}
function wife40(x,y,s,o={}){person40(x,y,s,{hair:'#7a7f8a',long:true,col:'#5a77b8',apron:'#ffd6a0',...o});}
/* 자장면 그릇 */
function bowl40(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,92,170,18,0,0,7);ctx.fill();
  ctx.fillStyle='#f4f4f4';ctx.beginPath();ctx.moveTo(-180,-10);ctx.quadraticCurveTo(0,190,180,-10);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#b3221c';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-150,30);ctx.quadraticCurveTo(0,150,150,30);ctx.stroke();
  ctx.fillStyle='#e9d9a8';ctx.beginPath();ctx.ellipse(0,-10,180,40,0,0,7);ctx.fill();
  ctx.fillStyle='#3a2414';ctx.beginPath();ctx.ellipse(10,-18,120,28,0,0,7);ctx.fill();
  ctx.fillStyle='#6b8f3a';for(let i=0;i<5;i++){ctx.fillRect(-60+i*28,-26+(i%2)*8,14,6);}
  ctx.strokeStyle='#d9b26a';ctx.lineWidth=6;line(60,-120,150,-20);line(85,-125,165,-25);});}
/* 3층 건물 (1층 중국집) */
function building40(x,y,s,o={}){shop40(x,y,s,{floors:2,...o});}
/* 장부 종이 */
function doc40(x,y,s,title,lines,o={}){group(x,y,s,o.rot??-.02,o.alpha??1,()=>{const w=o.w||620,lh=o.lh||64,h=o.h||(130+lines.length*lh);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+12,-h/2+14,w,h,10);ctx.fill();ctx.fillStyle='#fdfbf5';rr(-w/2,-h/2,w,h,10);ctx.fill();
  ctx.fillStyle=o.head||'#2f3a52';rr(-w/2,-h/2,w,80,10);ctx.fill();ctx.fillRect(-w/2,-h/2+56,w,24);text(title,0,-h/2+42,{f:'D',s:o.ts||38,c:'#fff',max:w-40});
  lines.forEach(([l,r,col,t0,hl],i)=>{if(t0!==undefined&&T<t0)return;const yy=-h/2+120+i*lh,k=t0!==undefined?P(T,t0,.3):1;ctx.save();ctx.globalAlpha*=k;
    if(hl){ctx.fillStyle=hl;rr(-w/2+14,yy-lh/2+6,w-28,lh-12,8);ctx.fill();}
    text(l,-w/2+30,yy,{a:'left',f:'D',s:o.ls||30,c:'#2b2f3a',max:w*.56});if(r)text(r,w/2-30,yy,{a:'right',f:'D',s:o.rs||34,c:col||'#2b2f3a',max:w*.42});
    ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;line(-w/2+26,yy+lh/2,w/2-26,yy+lh/2);ctx.restore();});
});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-w/2,-50,w,100,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.55});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.42});});}
/* 가로 쪼개기 막대: segs=[[이름,값,색,보이는 시각]] */
function splitBar(x,y,w,h,total,segs,o={}){ctx.fillStyle='rgba(255,255,255,.07)';rr(x,y-h/2,w,h,14);ctx.fill();let xx=x;
  segs.forEach(([l,v,col,t0,lab])=>{const ww=w*v/total;if(T>=t0){const k=E.out(P(T,t0,.5));ctx.fillStyle=col;rr(xx+2,y-h/2,(ww-4)*k,h,10);ctx.fill();
      if(k>.6){if(ww>150)text(lab||(v.toLocaleString('ko-KR')+'원'),xx+ww/2,y+2,{f:'D',s:o.vs||40,c:'#14100a',max:ww-16});
        text(l,xx+ww/2,y+h/2+40,{f:'D',s:o.ls||32,c:col,max:Math.max(ww-6,150)});}}
    else text('?',xx+ww/2,y,{f:'D',s:44,c:C.gold});xx+=ww;});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o3b')){
      const a=L('o1'),q0=K('o1',0),b=L('o3'),q1=K('o3',0);
      building40(470,570,.66,{});boss40(360,830,.9,{});wife40(500,830,.9,{});
      if(L('o2')>=0&&b<0)group(1350,250,1,0,P(L('o2'),0,.3),()=>{ctx.fillStyle='#fff';rr(-460,-80,920,160,40);ctx.fill();ctx.beginPath();ctx.moveTo(-300,80);ctx.lineTo(-360,140);ctx.lineTo(-220,80);ctx.fill();text('"월세도 안 나가고, 인건비도 거의 없어요"',0,4,{f:'D',s:44,c:C.ink,max:860});});
      doc40(b>=0?1110:1350,560,b>=0?.8:.95,'사장님 장부 (예시)',[['한 달 남는 돈',q0>=0?'900만':'?',q0>=0?'#1f7a3a':'#c08a00',CT('o1')+.2,q0>=0?'rgba(53,224,138,.18)':null],['월세','0원','#2b2f3a',FR('o2',.5)],['사모님 월급','0원','#2b2f3a',FR('o2',.75)]],{w:560,lh:70,ls:32,rs:40,alpha:P(a,.2,.3)});
      if(b>=0)doc40(1590,560,.8,'다음 사장님 장부 (예시)',[['한 달 남는 돈',q1>=0?'42만':'?',q1>=0?'#c0392b':'#c08a00',CT('o3')+.2,q1>=0?'rgba(255,77,77,.2)':null],['같은 매출','2,400만','#2b2f3a',CT('o3')+.6],['같은 가게','그대로','#2b2f3a',CT('o3')+.9]],{w:560,lh:70,ls:32,rs:40,head:'#7a2f2a',alpha:P(b,0,.3),rot:.02});
      srcLine('예시 가게 · 가게 숫자는 모두 예시 가정 · 세금 제외');
    }else if(T<CT('o3c')){
      const c3=L('o3b'),q=K('o3b',0);
      text('900만 원 − ? = 42만 원',960,190,{f:'D',s:72,c:C.gold,alpha:P(c3,0,.3)});
      text('사라진 858만 원은 어디로?',960,290,{f:'D',s:46,c:'#fff',alpha:P(c3,.5,.3)});
      for(let i=0;i<3;i++){const qq=KE('o3b',.55),k=qq>=0?E.back(P(qq,i*.2,.4)):0;group(960,430+i*130,Math.max(.001,k),0,1,()=>{panel(-560,-52,1120,104,{bg:'rgba(6,13,32,1)',bd:CY});text('장부에 없는 줄 '+(i+1),-500,4,{a:'left',f:'D',s:40});text('???',500,4,{a:'right',f:'D',s:50,c:CY});});}
      if(KE('o3b',.55)<0)text('?',960,560,{f:'D',s:130,c:C.gold});
      srcLine('힌트: 장부에 한 번도 적힌 적 없는 세 줄');
    }else{
      const k0=L('o3c'),k9=L('o4'),k10=L('o5');
      if(k9<0){shop40(560,470,.85,{alpha:P(k0,0,.3)});bowl40(1000,700,.7,{alpha:P(k0,.2,.3)});drawMascot(1450,470,.8,'think',{alpha:P(k0,.3,.3)});text('장부에 없는 월급과 월세',960,860,{f:'D',s:48,c:C.gold,alpha:P(k0,.5,.3)});}
      else{
        text('가게를 넘기거나 넘겨받을 때 먼저 적어 볼 숫자',960,230,{f:'D',s:58,c:C.gold,alpha:P(k9,0,.3),max:1800});
        for(let i=0;i<5;i++){const k=E.back(P(k9,.3+i*.15,.35));if(k<=0)continue;group(320+i*320,470,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
        if(k10>=0)['조사 · 한국농촌경제연구원','보도 · 참가격','가게 숫자 · 예시 가정'].forEach((s,i)=>{const k=P(k10,.4+i*1.2,.3);if(k>0)pill(s,360+i*600,750,{s:30,alpha:k,bg:'rgba(255,255,255,.9)'});});}
    }
  }},
  title:{draw(){
    const a=L('o6');
    text('동네 중국집 넘겨받는 값 계산서',960,200,{f:'D',s:92,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('남는 돈 900만 원 · 장부에 없는 세 줄 · 다음 사장님의 장부',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    shop40(700,640,.62,{alpha:P(a,.2,.3)});drawMascot(1450,640,.7,'think',{alpha:P(a,.3,.3)});
  }},
  /* ── 예시 중국집 ── */
  setup:{draw(){
    text('예시 가게 · 자기 건물 1층 · 40년 된 동네 중국집',960,160,{f:'D',s:48,c:C.gold,max:1800});
    const q2=K('s2',0),q3=K('s3',0),q5=K('s5',0),q6=K('s6',0);
    if(L('s2')<0){building40(520,650,.62,{});boss40(1150,700,1.2,{label:'사장님 · 주방',lc:CORG});wife40(1450,700,1.2,{label:'사모님 · 홀',lc:CPUR});srcLine('예시 가정 · 실제 가게가 아닙니다');return;}
    if(L('s4')<0){
      bowl40(520,500,1.1,{});text(q2>=0?'한 그릇 평균 8,000원':'한 그릇 평균 ?',520,780,{f:'D',s:56,c:q2>=0?CY:C.gold});
      group(1340,470,1,0,P(L('s2'),.3,.3),()=>{panel(-470,-260,940,520,{bg:'rgba(6,13,32,1)',bd:CY});
        text('자장면 · 짬뽕 · 탕수육 섞어서',0,-190,{f:'D',s:36,c:C.dim});
        text('8,000원 × 하루 120그릇 × 25일',0,-90,{f:'D',s:44,max:880,alpha:P(T,FR('s2',.55),.3)});
        text(L('s3')>=0?'= 한 달 3,000그릇':'',0,10,{f:'D',s:44,c:'#fff'});
        text(q3>=0?'매출 2,400만 원':'?',0,140,{f:'D',s:q3>=0?86:100,c:q3>=0?CY:C.gold});});
      srcLine('예시 계산 (python3): 8,000 × 120 × 25 = 2,400만 원');return;}
    building40(330,560,.5,{});boss40(240,850,.8,{});wife40(400,850,.8,{});
    doc40(1180,500,.92,'사장님 한 달 장부 (예시)',[
      ['매출','2,400만','#1f6fb0',CT('s4')-.4],
      ['재료비 (40%)','−960만','#c0392b',CT('s4')+.3],['주방 보조 한 명','−280만','#c0392b',FR('s4',.4)],['가스·전기·포장·카드 수수료','−260만','#c0392b',FR('s4',.8)],
      ['월세','0원','#2b2f3a',q5>=0?FR('s5',.55):1e9,'rgba(111,168,255,.18)'],['사모님 월급','0원','#2b2f3a',q5>=0?FR('s5',.8):1e9,'rgba(177,140,255,.18)'],
      ['남는 돈',q5>=0?'900만':'?',q5>=0?'#1f7a3a':'#c08a00',CT('s5'),q5>=0?'rgba(53,224,138,.2)':null]],{w:980,lh:62,ls:30,rs:34});
    if(L('s4b')>=0&&q6<0)pill('조사 식재료비 44.5% (영업비용) = 매출의 약 40.6%',1180,860,{s:28,bg:'rgba(255,255,255,.92)',alpha:P(L('s4b'),0,.3)});
    if(q6>=0)group(1180,860,1,0,P(q6,0,.3),()=>{panel(-560,-42,1120,84,{bg:'rgba(6,13,32,1)',bd:CY});text('참가격 2026년 9월 전국 자장면 평균 7,233원',0,3,{f:'D',s:32,c:CY,max:1080});});
  }},
  /* ── 한 그릇 쪼개기 ── */
  bowl:{draw(){
    const a=L('b1');
    text('8,000원짜리 한 그릇을 쪼개면 (예시)',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    const X0=160,WW=1600,Y=360;
    const q2=K('b2',0),q3=K('b3',0);
    splitBar(X0,Y,WW,130,8000,[['재료비',3200,CRED,q2>=0?KT('b2',0):1e9],['주방 보조',933,CORG,FR('b2',.6)],['나머지',867,CREST,FR('b2',.85)],['남는 돈',3000,CGRN,q3>=0?KT('b3',0):1e9,'3,000원']],{vs:40});
    if(L('b4')<0){bowl40(960,700,.75,{alpha:P(a,.2,.3)});if(q3>=0)text('× 3,000그릇 = 900만 원',1400,700,{f:'D',s:44,c:CGRN,alpha:P(q3,.6,.3)});srcLine('예시 계산 (python3): 2,400만 ÷ 3,000 = 8,000 · 960만 ÷ 3,000 = 3,200 · 280만 ÷ 3,000 = 933 · 260만 ÷ 3,000 = 867');return;}
    /* 남는 3,000원 확대 */
    const gx=X0+WW*5000/8000,gw=WW*3000/8000;ctx.strokeStyle=CGRN;ctx.lineWidth=3;ctx.setLineDash([10,8]);line(gx,Y+125,360,600);line(gx+gw,Y+125,1560,600);ctx.setLineDash([]);
    text('이 3,000원 안에 공짜로 쓰는 것 세 가지',960,560,{f:'D',s:38,c:'#fff',alpha:P(L('b4'),0,.3)});
    const X1=360,W1=1200,Y1=680;
    ctx.save();ctx.fillStyle=CGRN;ctx.globalAlpha*=.25;rr(X1,Y1-55,W1,110,14);ctx.fill();ctx.restore();
    let xx=X1;HID40.forEach(([l,who,v,m,col],i)=>{const ww=W1*v/3000,t0=K('b5',i)>=0?KT('b5',i):1e9;if(T>=t0){const k=E.out(P(T,t0,.5));ctx.fillStyle=col;rr(xx+2,Y1-55,(ww-4)*k,110,10);ctx.fill();
        if(k>.6){text(who+'의 '+l,xx+ww/2,Y1-8,{f:'D',s:34,c:'#14100a',max:ww-12});const b6=L('b6')>=0&&T>FR('b6',.55+i*.14);text(b6?('월 '+m+'만'):(v.toLocaleString('ko-KR')+'원'),xx+ww/2,Y1+34,{f:'D',s:30,c:'#14100a',max:ww-12});}}
      xx+=ww;});
    if(K('b5',2)>=0){const ww=W1*140/3000;text('?',xx+ww/2,Y1,{f:'D',s:40,c:C.gold});}
    if(L('b6')>=0)pill('다음 사장님은 세 가지를 돈 내고 산다 (예시 값)',960,800,{s:32,bg:'rgba(255,197,49,.95)',alpha:P(L('b6'),0,.3)});
    else srcLine('남는 3,000원 = 건물 · 사모님 · 사장님이 공짜로 내놓은 몫이 섞인 돈');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='3,000 − 667 − 860 − 1,333 =';bigS='140';}
    else if(typed){const parts=typed.split(/[×÷−]/);bigS=fmtExpr(parts[parts.length-1]||'0');if(parts.length>1)small=fmtExpr(typed.slice(0,typed.length-(parts[parts.length-1]||'').length));}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:22,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:80,f:'D',c:done?'#c0392b':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('한 그릇 3,000원에서 세 가지 몫을 빼면',1320,180,{f:'D',s:44,c:C.gold,alpha:P(a,.2,.3),max:1000});
    const q2=K('c2',0),q3=K('c3',0),q4=KE('c4',.7);
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    if(L('c2')>=0&&L('c4')<0){
      const rows=[['남는 돈',3000,CGRN,CT('c2')],['− 월세 몫',667,CBL,FR('c2',.2)],['− 홀 몫',860,CPUR,FR('c2',.32)],['− 주방 몫',1333,CORG,FR('c2',.45)]];
      rows.forEach(([l,v,col,t0],i)=>{if(T<t0)return;const y=300+i*92;text(l,1060,y,{a:'right',f:'D',s:34,c:'#c9ced9'});hbar(1080,y,560,64,v*E.out(P(T,t0,.4)),3000,col,v.toLocaleString('ko-KR')+'원',{s:34,lc:col});});
      group(1320,700,1,0,1,()=>{panel(-420,-60,840,120,{bg:'rgba(6,13,32,1)',bd:q2>=0?CRED:'rgba(255,255,255,.3)'});text(q2>=0?'가게 몫 = 140원':'가게 몫 = ?',0,4,{f:'D',s:54,c:q2>=0?CRED:C.gold});});
      if(q3>=0)stampBox('한 그릇 140원짜리 가게',1320,820,q3,{s:44,c:CRED,bg:'rgba(40,10,10,.95)'});
    }
    if(L('c4')>=0){
      rowBox(1320,330,1000,'사장님 장부 · 한 달','900만 원',CGRN,{vs:50});
      rowBox(1320,470,1000,'세 가지 몫 (200 + 258 + 400)','−858만 원',CORG,{vs:50,alpha:P(L('c4'),.4,.3)});
      rowBox(1320,610,1000,'가게 몫',q4>=0?'42만 원':'?',q4>=0?CRED:C.gold,{vs:56,alpha:P(L('c4'),.8,.3)});
    }
    if(L('c2')>=0&&(L('c3')<0||L('c4')>=0))text('예시 계산 (python3): 200만 · 258만 · 400만 ÷ 3,000그릇 = 667 · 860 · 1,333원 · 140 × 3,000 = 42만',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 실제 숫자 ── */
  real:{draw(){
    const a=L('r1');
    if(L('r3')<0){
      text('외식업체 3,138곳 방문 조사 · 2024년 평균',960,170,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3)});
      for(let i=0;i<10;i++){person40(330+i*140,400,1,{col:'#8c93a3',hair:'#3a3f4a',alpha:P(a,.3+i*.05,.3)});}
      if(L('r2')>=0){const q=K('r2',0);
        [['평균 매출','2억 5,526만',CBL,CT('r2')],['영업이익',q>=0?'2,232만':'?',q>=0?CGRN:C.gold,CT('r2')+.5]].forEach(([l,v,col,t0],i)=>{rowBox(560+i*800,610,720,l,v,col,{alpha:P(T,t0,.3),vs:48});});
        if(q>=0)text('= 매출의 8.7%',960,760,{f:'D',s:56,c:CGRN,alpha:P(q,.6,.3)});}
      srcLine('한국농촌경제연구원 「2025년 외식업체 경영실태조사 주요 결과 및 시사점」(식품외식정보 웹진 2026 제2호) · 3,138곳 방문 면접 · 2024년 기준');return;}
    if(L('r5')<0){
      text('영업비용 2억 3,294만 원의 구성 (2024)',960,170,{f:'D',s:52,c:C.gold});
      const q3=K('r3',0),q4=K('r4',0);
      const segs=[['식재료',44.5,CREST],['사장님 인건비',14.6,CRED],['고용인',15.7,'#5a6684'],['가족',3.6,CPUR],['임차료',8.4,CBL],['세금',6.5,'#4a5060'],['기타',6.6,'#3a3f4a']];
      const X0=140,WW=1640,Y=360;let xx=X0;
      segs.forEach(([l,v,col],i)=>{const ww=WW*v/100,hi=(i===1&&q3>=0)||(i===3&&T>FR('r3',.75));ctx.fillStyle=col;ctx.save();ctx.globalAlpha*=hi||q3<0?1:.45;rr(xx+2,Y-70,ww-4,140,10);ctx.fill();ctx.restore();
        text(v+'%',xx+ww/2,Y,{f:'D',s:ww>110?40:26,c:'#fff',max:ww-6});text(l,xx+ww/2,Y+(i%2?140:105),{f:'D',s:28,c:hi?col:'#c9ced9',max:Math.max(ww,120)});
        if(hi){ctx.strokeStyle=CY;ctx.lineWidth=5;rr(xx,Y-74,ww,148,12);ctx.stroke();}xx+=ww;});
      if(q3>=0&&L('r4')<0)stampBox('사장님 손도 비용 칸에',960,650,q3,{s:52,c:CY,bg:'rgba(40,30,0,.95)'});
      if(L('r4')>=0){rowBox(560,650,720,'사장님 몫 · 한 달',q4>=0?'약 283만':'?',q4>=0?CRED:C.gold,{vs:48});rowBox(1360,650,720,'가족 몫 · 한 달','약 70만',CPUR,{vs:48,alpha:P(T,FR('r4',.4),.3)});
        if(T>FR('r4',.7))pill('사장님 손을 빼고 나서야 8.7%가 남는다',960,790,{s:32,bg:'rgba(255,197,49,.95)'});}
      srcLine('같은 웹진 — 2024 영업비용 항목별 비중 · 한 달 몫 = 23,294만 × 14.6% ÷ 12 = 283.4만 · × 3.6% ÷ 12 = 69.9만 (python3, 평균으로 나눈 값)');return;}
    if(L('r6')<0){
      text('사업장 임차 비중 (2024)',960,170,{f:'D',s:54,c:C.gold});
      const q=K('r5',0);
      for(let i=0;i<10;i++){const own=i===9;const k=q>=0?P(q,i*.08,.3):0;group(240+i*160,450,.26,0,1,()=>shop40(0,0,1,{dark:own&&k>0}));
        if(k>0)text(own?'?':'임차',240+i*160,580,{f:'D',s:30,c:own?CY:CBL,alpha:k});}
      text(q>=0?'87.2% 빌려 쓴다':'?',960,690,{f:'D',s:72,c:q>=0?CBL:C.gold});
      if(T>FR('r5',.7))text('열 곳 중 한 곳 남짓은 월세 칸의 사정이 다르다 · 임차료 = 영업비용의 8.4%',960,790,{f:'D',s:34,c:'#fff',max:1700});
      srcLine('같은 웹진 — 임차 비중 87.2% · 임대계약 평균 2.3년 · 임차보증금 평균 3,200만 원 (그림 10칸은 비율을 반올림한 그림)');return;}
    const q6=K('r6',0);
    text('사장님이 외식업을 한 기간 · 일반 음식점 (평균)',960,170,{f:'D',s:50,c:C.gold});
    [['중식',16.7,CRED],['한식',15.4,CREST],['일식',11.1,CREST],['서양식',10.8,CREST],['외식업 전체',13.0,CBL]].forEach(([l,v,col],i)=>{const y=290+i*104;text(l,560,y,{a:'right',f:'D',s:38});
      const t0=i===0?(q6>=0?KT('r6',0):1e9):CT('r6')+.3+i*.2;if(T<t0){text('?',620,y,{f:'D',s:44,c:C.gold});return;}hbar(590,y,900,70,v*E.out(P(T,t0,.5)),20,col,v.toFixed(1)+'년',{s:40,lc:col});});
    if(L('r6b')>=0&&L('r7')<0)pill('중식 · 지금 업종 12.9년 (가장 김) · 사장님 평균 54.9세',960,820,{s:30,bg:'rgba(255,255,255,.92)',alpha:P(L('r6b'),0,.3)});
    if(L('r7')>=0)pill('외식업 전체 평균 · 예시 중국집의 비율과 같지 않다',960,820,{s:30,bg:'rgba(255,197,49,.95)',alpha:P(L('r7'),0,.3)});
    srcLine('같은 웹진 — 사업주 외식사업 평균 종사 기간 (중식 16.7 · 한식 15.4 · 일식 11.1 · 서양식 10.8 · 전체 13.0년) · 현 업종 중식 12.9년',872);
  }},
  /* ── 건물이 내는 월세 ── */
  rent:{draw(){
    const a=L('w1');
    text('첫째 줄 · 건물이 내는 월세',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    if(L('w4')<0){
      building40(480,650,.62,{});
      if(L('w2')>=0){group(480,265,1,0,P(L('w2'),.5,.3),()=>pill('이 1층을 남에게 세 주면?',0,0,{s:34,bg:'rgba(255,255,255,.92)'}));}
      const q3=K('w3',0),q3b=K('w3b',0);
      if(L('w3')>=0&&L('w3b')<0)group(1330,480,1,0,P(L('w3'),0,.3),()=>{panel(-470,-220,940,440,{bg:'rgba(6,13,32,1)',bd:CBL});text('조사 임차료 비율 (영업비용의 8.4%)',0,-150,{f:'D',s:34,c:C.dim,max:880});
        text('우리 매출에 맞추면 약 184만',0,-60,{f:'D',s:44,max:880});text(q3>=0?'예시 월세 200만 원':'?',0,70,{f:'D',s:72,c:q3>=0?CBL:C.gold,max:880});text('받을 수 있었던 돈',0,160,{f:'D',s:32,c:C.dim});});
      if(L('w3b')>=0)group(1330,480,1,0,P(L('w3b'),0,.3),()=>{panel(-470,-220,940,440,{bg:'rgba(6,13,32,1)',bd:CBL});text('빌려 쓰는 가게라면 (조사 평균)',0,-150,{f:'D',s:38,c:'#fff'});
        text(q3b>=0?'보증금 3,200만 원':'보증금 ?',0,-30,{f:'D',s:64,c:q3b>=0?CY:C.gold});text('계약 기간 2.3년',0,80,{f:'D',s:50,c:'#fff',alpha:P(T,FR('w3b',.75),.3)});});
      srcLine('예시 계산 (python3): 2,400만 × 8.4% × (23,294 ÷ 25,526) = 184만 · 예시 월세 200만 · 보증금·계약 기간: 같은 웹진');return;}
    const q4=K('w4',0),q5=K('w5',0);
    if(L('w5')<0){building40(560,650,.62,{});
      stampBox('가게가 아니라 건물이 버는 돈',1330,470,KE('w4',.6),{s:50,c:CBL,bg:'rgba(6,20,50,.95)'});srcLine('예시 · 자기 건물이라 월세 칸이 0원');return;}
    if(L('w6')<0){
      doc40(560,480,.9,'사장님 장부',[['남는 돈','900만','#1f7a3a'],['월세','0원','#2b2f3a',undefined,'rgba(111,168,255,.2)']],{w:640,lh:80,ls:36,rs:42});
      doc40(1360,480,.9,'다음 사장님 장부',[['같은 매출','2,400만','#2b2f3a'],['월세',q5>=0?'−200만':'?',q5>=0?'#c0392b':'#c08a00',undefined,'rgba(255,77,77,.2)']],{w:640,lh:80,ls:36,rs:42,head:'#7a2f2a',rot:.02});
      if(T>FR('w5',.6))group(560,760,1,0,P(T,FR('w5',.6),.3),()=>pill('사장님 → 건물주로 월세 200만을 받는다',0,0,{s:30,bg:'rgba(111,168,255,.95)'}));
      srcLine('예시 · 같은 가게, 같은 매출 · 건물 몫이 장부 밖에서 장부 안으로');return;}
    const X0=160,WW=1600,Y=470;
    splitBar(X0,Y,WW,140,900,[['건물 몫',200,CBL,CT('w6'),'200만'],['나머지 (두 사람 + 가게)',700,CGRN,CT('w6'),'700만']],{vs:50,ls:36});
    stampBox('200만 원은 처음부터 장사로 번 돈이 아니었다',960,740,L('w6')-.2,{s:44,c:CY,bg:'rgba(40,30,0,.95)'});
    srcLine('예시 계산 (python3): 900 − 200 = 700만');
  }},
  /* ── 월급 없는 일손 ── */
  hands:{draw(){
    const a=L('h1');
    text('둘째 줄 · 사모님의 홀',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)});
    if(L('h4')<0){
      wife40(440,640,2.6,{});
      const q3=K('h3',0);
      group(1300,460,1,0,P(L('h2'),0,.3),()=>{panel(-500,-250,1000,500,{bg:'rgba(6,13,32,1)',bd:CPUR});
        text('하루 10시간 × 한 달 25일',0,-180,{f:'D',s:42,max:940});text('= 250시간',0,-100,{f:'D',s:56,c:'#fff'});
        if(L('h3')>=0){text('× 최저시급 10,320원',0,-10,{f:'D',s:42,c:C.dim});text(q3>=0?'258만 원':'?',0,110,{f:'D',s:96,c:q3>=0?CPUR:C.gold});text('주휴수당 · 4대 보험은 뺀 값',0,200,{f:'D',s:30,c:C.dim,alpha:P(T,FR('h3',.6),.3)});}});
      srcLine('2026 최저시급 10,320원 · 예시 계산 (python3): 10,320 × 250 = 2,580,000원');return;}
    if(L('h7')<0){
      const q5=K('h5',0),q6=K('h6',0);
      boss40(240,560,1.1,{});wife40(400,560,1.1,{});text('두 사람 · 한 달 500시간',320,720,{f:'D',s:34,c:'#fff'});
      const X0=880,MX=20000;
      [['900만 ÷ 500시간',18000,'1만 8,000원',CREST,CT('h4')+1],['건물 몫을 빼면 (700만)',14000,q5>=0?'1만 4,000원':'?',CGRN,q5>=0?KT('h5',0):1e9],['2026 최저시급',10320,'1만 320원',CBL,CT('h5')+.3]].forEach(([l,v,lb,col,t0],i)=>{const y=330+i*150;
        text(l,X0-20,y-56,{a:'left',f:'D',s:32,c:'#c9ced9'});if(T<t0){text('?',X0+40,y+4,{f:'D',s:46,c:C.gold});return;}hbar(X0,y+4,700,80,v*E.out(P(T,t0,.5)),MX,col,lb,{s:40,lc:col});});
      if(q6>=0)stampBox('40년 경력 두 사람 = 최저시급 + 3,680원',1220,800,q6,{s:40,c:CY,bg:'rgba(40,30,0,.95)'});
      else srcLine('예시 계산 (python3): 900만 ÷ 500 = 18,000 · 700만 ÷ 500 = 14,000 · 14,000 − 10,320 = 3,680원');
      return;}
    boss40(420,640,2.4,{});
    group(1250,470,1,0,P(L('h7'),0,.3),()=>{panel(-560,-230,1120,460,{bg:'rgba(6,13,32,1)',bd:CORG});text('셋째 줄 · 사장님의 주방',0,-160,{f:'D',s:42,c:CORG});
      text('주방장 월급 400만 원',0,-50,{f:'D',s:66,c:'#fff',max:1060});text('예시 값',0,40,{f:'D',s:44,c:CY});
      text('중식 주방장 월급 공식 통계는 찾지 못했다',0,130,{f:'D',s:32,c:C.dim,max:1060});});
    srcLine('예시 가정 · 40년 손맛을 대신할 사람의 값 · 출처 숫자 아님');
  }},
  /* ── 넘겨받는 사람의 장부 (어두운 장) ── */
  next:{draw(){
    const a=L('n1');
    text('누가 넘겨받느냐에 따라 · 다음 사장님의 한 달 (예시)',960,160,{f:'D',s:48,c:C.gold,alpha:P(a,0,.3),max:1800});
    if(L('n5')<0){
      const cols=[['부부가 넘겨받으면','새로 내는 것: 월세',700,CGRN,'n2'],['요리만 직접 하면','월세 + 홀 직원',442,CY,'n3'],['주방장까지 두면','월세 + 홀 + 주방장',42,CRED,'n4']];
      cols.forEach(([t1,t2,v,col,id],i)=>{const x=380+i*580,q=KE(id,.7),show=L(id)>=0;
        group(x,500,1,0,P(a,.3+i*.15,.3),()=>{panel(-260,-280,520,560,{bg:'rgba(6,13,32,1)',bd:show?col:'rgba(255,255,255,.2)'});
          text(t1,0,-220,{f:'D',s:38,max:480});text(t2,0,-160,{f:'D',s:28,c:C.dim,max:480});
          if(i===0){boss40(-60,0,.9,{});wife40(60,0,.9,{});}else if(i===1){boss40(-60,0,.9,{});person40(60,0,.9,{col:'#5a77b8',hair:'#2b2f3a'});}else{person40(-80,0,.9,{hat:true,col:'#fff',apron:'#2b2f3a'});person40(0,0,.9,{col:'#5a77b8',hair:'#2b2f3a'});person40(80,0,.9,{col:'#8c93a3',hair:'#3a3f4a'});}
          const H0=130;ctx.fillStyle='rgba(255,255,255,.07)';rr(-200,H0-30,400,60,10);ctx.fill();
          if(show){const k=q>=0?E.out(P(q,0,.6)):0;ctx.fillStyle=col;rr(-200,H0-30,400*v/900*k+4,60,10);ctx.fill();text(q>=0?v+'만 원':'?',0,H0+82,{f:'D',s:64,c:q>=0?col:C.gold});}
          else text('?',0,H0+82,{f:'D',s:64,c:C.gold});});});
      srcLine('예시 계산 (python3): 900 − 200 = 700 · 700 − 258 = 442 · 442 − 400 = 42만 (막대 = 사장님 장부 900만 기준)');return;}
    if(L('n6')<0){
      const q5a=K('n5',0),q5b=K('n5',1);
      text(q5a>=0?'권리금 5,000만 원을 되찾는 데 (예시)':'권리금 ? 를 되찾는 데',960,250,{f:'D',s:46,c:'#fff'});
      const X0=560,MW=1180,MAXM=120;
      for(let m=0;m<=MAXM;m+=24){const xx=X0+MW*m/MAXM;ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=2;line(xx,310,xx,720);text(m+'개월',xx,750,{s:24,w:800,c:C.dim});}
      [['부부 · 700만',7.1,'7개월',CGRN,q5a>=0?FR('n5',.55):1e9],['홀 직원 · 442만',11.3,'11개월',CY,FR('n5',.68)],['주방장까지 · 42만',119,q5b>=0?'119개월':'?',CRED,q5b>=0?KT('n5',1):1e9]].forEach(([l,v,lb,col,t0],i)=>{const y=380+i*130;
        text(l,X0-30,y,{a:'right',f:'D',s:36});if(T<t0){text('?',X0+40,y,{f:'D',s:46,c:C.gold});return;}hbar(X0,y,MW,80,v*E.out(P(T,t0,.8)),MAXM,col,i===2?'':lb,{s:40,lc:col});
        if(i===2&&P(T,t0,.8)>.9)text(lb,X0+MW-20,y+2,{a:'right',f:'D',s:44,c:'#1a0606'});});
      if(q5b>=0)text('10년 가까이',1150,820,{f:'D',s:46,c:CRED,alpha:P(q5b,.5,.3)});
      srcLine('예시 계산 (python3): 5,000 ÷ 700 = 7.1 · ÷ 442 = 11.3 · ÷ 42 = 119개월 · 권리금 5,000만은 예시 가정');return;}
    if(L('n6b')<0){
      group(960,470,1,0,P(L('n6'),0,.3),()=>{panel(-780,-230,1560,460,{bg:'rgba(6,13,32,1)',bd:CY});text('900만 원을 보고 낸 권리금 =',0,-140,{f:'D',s:46,max:1500});
        [['가게 몫',CRED],['사모님의 손',CPUR],['사장님의 손',CORG],['건물 값',CBL]].forEach(([l,col],i)=>{const k=P(T,FR('n6',.35+i*.12),.3);if(k>0)pill(l,-570+i*380,10,{s:40,alpha:k,bg:col});});
        text('까지 같이 산 셈',0,140,{f:'D',s:46,c:CY,alpha:P(T,FR('n6',.85),.3)});});
      srcLine('예시 · 권리금을 어느 장부로 셌느냐의 문제');return;}
    building40(500,560,.66,{tag:'넘김',tag2:'가게만',tagY:20});
    group(1340,460,1,0,P(L('n6b'),0,.3),()=>{panel(-470,-230,940,460,{bg:'rgba(6,13,32,1)',bd:CBL});text('넘기는 사장님 쪽에서 보면',0,-160,{f:'D',s:40});
      text('월세 200만 원은 계속 받는다',0,-60,{f:'D',s:46,c:CBL,max:880});text('파는 것 = 가게 몫 42만 + 단골',0,60,{f:'D',s:46,c:CY,max:880,alpha:P(T,FR('n6b',.6),.3)});});
    srcLine('예시 · 건물은 넘기지 않고 가게만 넘기는 경우');
  }},
  /* ── 손잡이 ── */
  knob:{draw(){
    text('손잡이 · 사장님이 바뀌고 매출이 10% 줄면 (예시)',960,160,{f:'D',s:48,c:C.gold,max:1800});
    if(L('k2')<0){boss40(700,620,2.4,{});text('?',960,520,{f:'D',s:160,c:C.gold});person40(1220,620,2.4,{col:'#8c93a3',hair:'#3a3f4a'});text('단골은 누구를 보고 오나',960,820,{f:'D',s:44,c:'#fff'});srcLine('예시 가정 · 단골 감소율 공식 자료 없음');return;}
    const cols=['부부','홀 직원','주방장까지'],rows=[['매출 그대로 · 2,400만',[700,442,42]],['매출 −10% · 2,160만',[556,298,-102]]],X0=760,Y0=380,CW=360,RH=200;
    cols.forEach((t,j)=>text(t,X0+j*CW,Y0-90,{f:'D',s:36,c:'#c9ced9'}));
    rows.forEach(([l,vals],i)=>{text(l,X0-210,Y0+i*RH,{a:'right',f:'D',s:34,max:440});
      vals.forEach((v,j)=>{const show=i===0?1:(j<2?P(T,FR('k3',.62+j*.2),.3):(K('k4',0)>=0?P(K('k4',0),0,.3):0));
        const hi=i===1&&j===2&&K('k4',0)>=0;
        group(X0+j*CW,Y0+i*RH,1,0,1,()=>{panel(-160,-70,320,140,{bg:hi?'rgba(255,77,77,.16)':'rgba(6,13,32,1)',bd:hi?CRED:'rgba(255,255,255,.2)'});
          if(show>0)text((v>0?'':'−')+Math.abs(v)+'만',0,4,{f:'D',s:52,c:v<0?CRED:(v<100?CORG:CGRN),alpha:show});else text('?',0,4,{f:'D',s:52,c:C.gold});});});});
    if(L('k3')>=0&&L('k4')<0)text('남는 돈 900 → 756만 (재료비는 같이 줄어든다)',960,800,{f:'D',s:36,c:'#fff',alpha:P(L('k3'),0,.3)});
    if(L('k5')>=0)stampBox('매출 10%가 흑자와 적자를 가른다',960,800,L('k5')-.2,{s:46,c:CY,bg:'rgba(40,30,0,.95)'});
    else srcLine('예시 계산 (python3): 2,160 − 864 − 280 − 260 = 756 · 756 − 200 = 556 · − 258 = 298 · − 400 = −102');
  }},
  /* ── 체크 ── */
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('넘기거나 넘겨받을 때 먼저 적어 볼 숫자 5가지',960,170,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','건물 몫','세 줬을 때 받을 월세를 비용 칸에','오늘: 200만'],['q3','가족 몫','월급 없는 시간 × 최저시급','오늘: 258만'],['q4','주방 몫','사장님 자리에 들어갈 사람 월급','오늘: 400만 (예시)'],
      ['q5','가게 몫','남는 돈 − 세 가지 · 권리금은 이걸로','오늘: 42만'],['q6','단골 몫','매출을 10% 줄여 다시 계산','오늘: −102만']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:40,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('한 달 600만 원 남는 가게 (예시)',0,-250,{f:'D',s:44,max:1540});text('건물 몫 150만 · 가족 몫 250만 → 가게 몫은?',0,-160,{f:'D',s:46,max:1540,c:C.gold});
      const b=L('q7b');
      if(b>=0)text('600만 − 150만 − 250만',0,-40,{f:'D',s:46,alpha:P(b,0,.3),max:1540});
      const k=KE('q7b',.5);if(k>=0){text('200만 원',0,120,{f:'D',s:130,c:CGRN,glow:'rgba(53,224,138,.4)',alpha:P(k,0,.3)});text('권리금은 이 200만 원으로 나눠 본다',0,240,{f:'D',s:36,c:'#fff',alpha:P(k,.8,.3)});}else text('?',0,120,{f:'D',s:130,c:C.gold});});}
  }},
  /* ── 마무리 ── */
  outro:{draw(){
    const a=L('z1'),c=K('z3',0);
    if(c<0){
      text('동네 중국집 넘겨받는 값 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      building40(330,600,.55,{alpha:P(a,0,.3)});
      const b=L('z2'),b2=L('z2b');
      const rows=[['건물 몫 (월세)','200만',CBL,b,.8],['사모님의 홀','258만',CPUR,b,2.2],['사장님의 주방','400만',CORG,b,3.6],['가게 몫','42만',CRED,b,5],['부부 700만 · 주방장 두면 42만','단골 −10%면 적자',CY,b2,.3]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1230,260+i*120,1180,l,v,col,{alpha:kk,ls:32});});
    }else{
      building40(420,540,.56,{});boss40(330,840,.75,{});wife40(470,840,.75,{});drawMascot(1450,450,.6,'happy');
      stampBox('900만 원 = 두 사람의 손과 건물이 벌던 돈',960,700,c,{s:44,c:C.gold,bg:'rgba(40,30,0,.85)'});
      if(L('z4')>=0&&L('z4b')<0)pill('깎아내리는 게 아니라 · 40년을 버틴 힘이 장부 밖에',1250,180,{s:30,alpha:P(L('z4'),0,.3),bg:'rgba(255,255,255,.92)'});
      const e=L('z4b');if(e>=0&&L('z5')<0)pill('조사 = 농촌경제연구원·보도 · 가게 = 예시 가정 · 📌 출처는 설명란',1060,180,{s:28,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z5');if(f>=0&&L('z6')<0)group(1200,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-540,-70,1080,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 넘겨받은 뒤 단골은 얼마나?',0,4,{s:40,w:900,c:C.ink,max:1020});});
      const g=L('z6');if(g>=0){ctx.fillStyle=`rgba(6,13,32,${P(g,0,.3)})`;ctx.fillRect(0,0,W,H);calcLogo(960,420,1.3*E.back(P(g,.1,.4))+.001);text('비밀의 계산기',960,640,{f:'D',s:110,c:C.gold,alpha:P(g,.3,.3)});}
    }
  }},
  chap:{draw(s){
    const n=s.n,ch=s.ch,lt=T-s.t;
    ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,0,W,H);
    text('PART '+n,960,340,{f:'D',s:70,c:'rgba(255,255,255,.55)',alpha:P(lt,0,.3)});
    group(960,480,lerp(1.15,1,E.out(P(lt,0,.5))),0,P(lt,.1,.3),()=>text(ch,0,0,{f:'D',s:110,c:C.gold,glow:'rgba(255,197,49,.45)',max:1700}));
    ctx.fillStyle=C.gold;ctx.fillRect(960-400*E.out(P(lt,.2,.6)),570,800*E.out(P(lt,.2,.6)),6);
    drawMascot(960,790,.6,'happy',{alpha:P(lt,.3,.3)});
  }},
  end:{draw(){
    const lt=T-TL.voiceEnd;
    drawMascot(420,470,1.1,'wave');
    text('다음 계산서도',420,780,{f:'D',s:70,c:C.gold,alpha:P(lt,.3,.3)});text('같이 두드려요',420,870,{f:'D',s:70,c:'#fff',alpha:P(lt,.5,.3)});
    ctx.save();ctx.setLineDash([18,12]);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=4;rr(900,170,880,495,24);ctx.stroke();ctx.beginPath();ctx.arc(1340,860,110,0,7);ctx.stroke();ctx.restore();
    text('다음 영상',1340,417,{s:44,w:900,c:'rgba(255,255,255,.35)'});text('구독',1340,862,{s:40,w:900,c:'rgba(255,255,255,.35)'});
  }},
};
