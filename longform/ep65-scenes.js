/* ════════════════════════════════════════════════════════════════════
   장면 (LF.65 PC방 전기요금제 계산서 — 2026.6.1 일반용(갑)Ⅱ 시간대 개편(18~21시 최대 · 11~12 · 13~15시 중간) · 단일요금(= (갑)Ⅰ 단가) 선택 · 12월부터 직접 선택
         · 요금표(한전 누리집 2023.11.9 표) (갑)Ⅰ 고압A 선택Ⅰ 142.6 / 98.6 / 130.3 · (갑)Ⅱ 경 89.4 / 89.4 / 98.1 · 중 140.6 / 96.8 / 128.5 · 최 163.1 / 108.1 / 143.3
         · 예시 PC방 100석 24시간 하루 725kWh (밤 281 · 낮 203 · 저녁 241) · 여름 한 달 단일 310만 vs 시간대 279만 = 31만 2,441
         · 개편 전 시간표 275만 → +3만 8,475 (1.4%) · 봄가을 +1만 9,323 · 밤 할인 44만 8,476 − 저녁 웃돈 14만 8,215 + 낮 1만 2,180
         · 닫는 시각 1년: 22시 단일 −61만 · 24시 시간대 26만 · 02시 105만 · 24시간 190만 · 자정 마감 6개월 1,250 / 1,255 / 1,271만 · 겨울 21만 8,000 (15~21 최대면 18만 8,000))
   원문: 한전 사이버지점 한글 전기요금표(일반용) · 매일신문 · 뉴시스 2026.3.13 · ZDNet · 세계일보 · 아주경제 2026.5.26 · 뉴시스 2026.5.25
   예시: PC방 크기 · 고압 수전 · 하루 사용 곡선 · 닫은 뒤 3kW · 계절마다 같은 양
   중심 그림: PC방 가게 · 24칸 시간 띠(파랑 경부하 · 노랑 중간 · 빨강 최대) · 시간별 사용 막대 · 고지서 두 줄 · 문 닫는 시각 막대.
   ════════════════════════════════════════════════════════════════════ */
const SEQ=['3','1','0','−','2','7','9','='];   // 310 − 279 = 31 (만 원)
function srcLine(s,y=872,x=960){text(s,x,y,{s:22,w:700,c:C.dim,max:1840});}
function KE(id,f=.75){return T-Math.min(KT(id,0),FR(id,f));}
const CRED='#FF4D4D', CGRN='#35E08A', CY='#FFC531', CBL='#6FA8FF', CORG='#ff8a3d', CPU='#b98cff', CGRY='#8a93a6';
const BCOL={off:'#4f8dff',mid:'#ffc531',peak:'#ff4d4d'};
const BNAME={off:'경부하',mid:'중간',peak:'최대'};
/* 시간표: 개편 뒤(봄·여름·가을) · 개편 전(봄·여름·가을) · 누리집 겨울 */
function bNew(h){if(h>=22||h<8)return 'off';if(h>=15&&h<21)return 'peak';return 'mid';}
function bOld(h){if(h>=22||h<8)return 'off';if(h===11||(h>=13&&h<18))return 'peak';return 'mid';}
function bWin(h){if(h>=22||h<8)return 'off';if((h>=9&&h<12)||(h>=16&&h<19))return 'peak';return 'mid';}
const PCK=[45,40,25,18,15,15,15,15,15,18,20,22,25,27,30,32,35,38,42,46,48,46,45,48];   // 예시 PC방 시간별 kW (합 725)
function fmt65(v){return Math.round(v).toLocaleString('ko-KR');}

/* PC방 가게 */
function shop65(x,y,s,o={}){group(x,y,s,0,o.alpha??1,()=>{ctx.fillStyle='#262e48';rr(-230,-160,460,320,10);ctx.fill();
  ctx.fillStyle=o.sign||'#7b4dff';rr(-240,-232,480,80,12);ctx.fill();text(o.name||'PC방 24',0,-190,{f:'D',s:50,c:'#fff'});
  ctx.fillStyle=o.lit===false?'rgba(40,48,70,1)':'rgba(120,200,255,.22)';rr(-205,-125,410,200,6);ctx.fill();
  for(let r=0;r<2;r++)for(let i=0;i<5;i++){const mx=-170+i*82,my=-100+r*92;ctx.fillStyle='#10162a';rr(mx-30,my,60,42,4);ctx.fill();
    ctx.fillStyle=o.lit===false?'#2a3250':(i+r)%3===0?'#6fe3ff':'#8ab4ff';rr(mx-25,my+5,50,32,3);ctx.fill();ctx.fillStyle='#10162a';ctx.fillRect(mx-4,my+42,8,10);}
  ctx.fillStyle='rgba(255,230,150,.85)';rr(150,-60,0,0,0);ctx.fill();
  ctx.fillStyle='#1d2433';rr(-60,90,120,70,4);ctx.fill();ctx.fillStyle=o.lit===false?'#3a4058':'rgba(255,230,150,.9)';rr(-54,96,108,64,4);ctx.fill();
  if(o.moon){ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.arc(200,-300,40,0,7);ctx.fill();ctx.fillStyle='#0b1222';ctx.beginPath();ctx.arc(218,-312,36,0,7);ctx.fill();}
  if(o.label)text(o.label,0,210,{f:'D',s:40,c:o.lc||'#fff'});});}
/* 모니터 하나 */
function mon65(x,y,s,col='#8ab4ff',a=1){group(x,y,s,0,a,()=>{ctx.fillStyle='#10162a';rr(-40,-30,80,56,5);ctx.fill();ctx.fillStyle=col;rr(-34,-24,68,44,3);ctx.fill();ctx.fillStyle='#10162a';ctx.fillRect(-5,26,10,12);rr(-22,36,44,6,3);ctx.fill();});}
/* 24칸 시간 띠 */
function dayBar65(x,y,w,h,bf,k=1,o={}){const cw=w/24;for(let i=0;i<24;i++){const kk=P(k,i*.02,.25);if(kk<=0)continue;const b=bf(i);ctx.save();ctx.globalAlpha*=kk*(o.dim&&o.dim(i)?.25:1);ctx.fillStyle=BCOL[b];rr(x+i*cw+2,y,cw-4,h,6);ctx.fill();ctx.restore();}
  if(o.ticks!==false)[0,6,12,18,24].forEach(t=>text(t+'시',x+t*cw,y+h+28,{s:22,w:800,c:C.dim}));
  if(o.label)text(o.label,x-24,y+h/2,{a:'right',f:'D',s:o.ls||32,max:o.lmax||300});}
/* 시간별 사용 막대 */
function usage65(X0,Yb,WW,HH,kw,bf,k=1,o={}){const cw=WW/24,mx=o.max||50;for(let i=0;i<24;i++){const kk=P(k,i*.025,.3);if(kk<=0)continue;const hh=kw[i]/mx*HH*E.out(Math.min(1,kk));
    ctx.save();ctx.globalAlpha*=(o.dim&&o.dim(i)?.22:1);ctx.fillStyle=BCOL[bf(i)];rr(X0+i*cw+3,Yb-hh,cw-6,Math.max(3,hh),6);ctx.fill();ctx.restore();}
  ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=3;line(X0,Yb,X0+WW,Yb);
  [0,6,12,18,24].forEach(t=>text(t+'시',X0+t*cw,Yb+28,{s:22,w:800,c:C.dim}));}
function legend65(x,y,a=1,o={}){['off','mid','peak'].forEach((b,i)=>{const xx=x+i*(o.gap||220);ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=BCOL[b];rr(xx,y-14,28,28,6);ctx.fill();ctx.restore();text(BNAME[b]+(o.v?' '+o.v[i]:''),xx+40,y,{a:'left',f:'D',s:o.s||28,alpha:a,max:o.max||170});});}
function rowBox(x,y,w,l,v,col,o={}){group(x,y,1,0,o.alpha??1,()=>{const h=o.h||100;panel(-w/2,-h/2,w,h,{bg:'rgba(6,13,32,1)',bd:col,lw:4});text(l,-w/2+36,4,{a:'left',f:'D',s:o.ls||34,max:w*.56});text(v,w/2-36,4,{a:'right',f:'D',s:o.vs||42,c:col,max:w*.4});});}
function hbar65(x,y,w,h,col,k=1){if(k<=0)return;ctx.fillStyle=col;rr(x,y,Math.max(6,w*E.out(Math.min(1,k))),h,10);ctx.fill();}
function vbar65(x,yb,w,h,col,k=1){if(k<=0)return;const hh=h*E.out(Math.min(1,k));ctx.fillStyle=col;rr(x-w/2,yb-hh,w,Math.max(4,hh),10);ctx.fill();}
/* 고지서 (두 줄) */
function bill65(x,y,s,o={}){group(x,y,s,o.rot||0,o.alpha??1,()=>{const rows=o.rows||[['시간대 요금','279만'],['단일요금','310만']];const h=150+rows.length*74;
  ctx.fillStyle='#fffdf6';rr(-260,-h/2,520,h,12);ctx.fill();ctx.fillStyle='#e85d2a';ctx.fillRect(-260,-h/2,520,70);text(o.title||'전기요금 고지서',0,-h/2+36,{f:'D',s:34,c:'#fff',max:480});
  if(o.month)text(o.month,0,-h/2+104,{f:'D',s:28,c:'#59617a'});
  rows.forEach(([a,b],i)=>{const yy=-h/2+(o.month?160:120)+i*74;const hi=o.hi===i;if(hi){ctx.fillStyle='rgba(53,224,138,.35)';rr(-240,yy-30,480,60,8);ctx.fill();}
    text(a,-225,yy,{a:'left',s:30,w:800,c:'#3a4256',max:250});text(b,225,yy,{a:'right',f:'D',s:36,c:C.ink,max:200});});
  if(o.check!==undefined){const yy=-h/2+(o.month?160:120)+o.check*74;checkMark(-250,yy,26,'#1d9d5a',1);}});}
function month65(x,y,m,win,o={}){group(x,y,1,0,o.alpha??1,()=>{panel(-115,-110,230,220,{bg:'rgba(255,253,246,1)',bd:'#e85d2a',lw:3});ctx.fillStyle='#e85d2a';rr(-115,-110,230,56,10);ctx.fill();text(m+'분',0,-80,{f:'D',s:32,c:'#fff'});
  [['시간대',0],['단일',1]].forEach(([l,i])=>{const yy=-14+i*66;const hi=win===i;if(hi){ctx.fillStyle='rgba(53,224,138,.45)';rr(-100,yy-26,200,52,8);ctx.fill();}text(l,-84,yy,{a:'left',f:'D',s:30,c:C.ink});if(hi)checkMark(66,yy,20,'#1d9d5a',1);});});}
function arr65(x1,y,x2,col,lw=8){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;const d=x2>x1?1:-1;line(x1,y,x2-22*d,y);ctx.beginPath();ctx.moveTo(x2,y);ctx.lineTo(x2-30*d,y-18);ctx.lineTo(x2-30*d,y+18);ctx.closePath();ctx.fill();}
/* 플러그 */
function plug65(x,y,s,a=1){group(x,y,s,0,a,()=>{ctx.fillStyle='#e8ecf4';rr(-40,-50,80,90,14);ctx.fill();ctx.fillStyle='#9aa4b8';ctx.fillRect(-22,-90,10,42);ctx.fillRect(12,-90,10,42);ctx.strokeStyle='#e8ecf4';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,40);ctx.quadraticCurveTo(0,110,-80,120);ctx.stroke();});}

const SCENES={
  /* ── 오프닝 ── */
  open:{draw(){
    if(T<CT('o2')){
      const a=L('o1');
      text('올해 6월부터 · 상가 전기요금 시간표',960,160,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3)});
      dayBar65(300,330,1320,90,bNew,P(a,0,1.2),{label:''});
      if(T>FR('o1',.25)){const k=P(T,FR('o1',.25),.3);ctx.save();ctx.globalAlpha*=k;ctx.strokeStyle='#fff';ctx.lineWidth=6;rr(300+18*55-4,316,3*55+8,118,10);ctx.stroke();ctx.restore();
        text('저녁 6 ~ 9시 = 가장 비싼 시간',300+19.5*55,500,{f:'D',s:46,c:CRED,alpha:k,max:900});}
      legend65(560,600,P(a,.4,.3));
      shop65(500,760,.55,{alpha:P(T,FR('o1',.6),.3)});
      if(T>FR('o1',.6))pill('저녁에 손님이 몰리는 PC방엔?',1200,770,{s:38,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('o1',.6),.3)});
      srcLine('매일신문 · 뉴시스 2026.3.13 — 봄 · 여름 · 가을 평일 11 ~ 12시 · 13 ~ 15시 최대 → 중간, 18 ~ 21시 중간 → 최대 · 일반용(갑)Ⅱ 등은 2026.6.1 적용');
    }else if(T<CT('o4')){
      const o2=L('o2'),o3=L('o3'),q0=K('o2',0),q1=K('o3',0);
      text('단일요금으로 갈아타면?',960,160,{f:'D',s:58,c:C.gold,alpha:P(o2,0,.3)});
      group(520,480,1,0,P(o2,0,.3),()=>{shop65(0,-20,.75,{name:'PC방 24',moon:true});text('24시간 PC방',0,230,{f:'D',s:44});});
      group(520,800,1,0,1,()=>{panel(-330,-60,660,120,{bg:'rgba(40,10,10,1)',bd:CRED});text(q0>=0?'여름 한 달 +31만 원':'여름 한 달 ?',0,6,{f:'D',s:50,c:q0>=0?CRED:C.gold});});
      if(o3>=0){group(1400,480,1,0,P(o3,0,.3),()=>{shop65(0,-20,.75,{name:'밤 10시 마감',sign:'#2f7de1',lit:false});text('밤 10시에 닫는 가게',0,230,{f:'D',s:44});});
        group(1400,800,1,0,1,()=>{panel(-330,-60,660,120,{bg:'rgba(8,40,24,1)',bd:CGRN});text(q1>=0?'1년 −61만 원':'1년 ?',0,6,{f:'D',s:50,c:q1>=0?CGRN:C.gold});});}
      srcLine('예시 계산 (python3) — 한전 누리집 전기요금표 (갑)Ⅰ · (갑)Ⅱ 고압A 선택Ⅰ 단가 · 예시 PC방 하루 725kWh · 부가세 · 전력기금 제외');
    }else if(T<CT('o5')){
      const o4=L('o4');
      text('저녁이 비싸졌는데 · 답이 둘로?',960,170,{f:'D',s:62,c:C.gold,alpha:P(o4,0,.3)});
      shop65(560,520,.8,{moon:true,alpha:P(o4,0,.3)});shop65(1360,520,.8,{name:'밤 10시 마감',sign:'#2f7de1',lit:false,alpha:P(o4,.2,.3)});
      text('?',960,500,{f:'D',s:160,c:C.gold,alpha:P(o4,.4,.3)});
      if(T>FR('o4',.6))pill('4장에서',960,820,{s:44,bg:'rgba(255,197,49,.95)',alpha:P(T,FR('o4',.6),.3)});
    }else{
      const k9=L('o5'),k10=L('o6'),q=K('o5',0);
      text('요금제를 고르기 전에 볼 숫자',960,170,{f:'D',s:60,c:C.gold,alpha:P(k9,0,.3),max:1800});
      if(T<FR('o5',.55)){['바뀐 시간표','저녁 웃돈','밤 할인','문 닫는 시각','고지서 여섯 장'].forEach((s,i)=>pill(s,260+i*350,320,{s:30,bg:i===2?'rgba(255,197,49,.95)':'rgba(255,255,255,.92)',alpha:P(k9,i*.4,.3)}));}
      for(let i=0;i<5;i++){const k=E.back(P(T,(q>=0?KT('o5',0):FR('o5',.6))+i*.15,.35));if(k<=0)continue;group(320+i*320,540,k,0,1,()=>{panel(-130,-150,260,300,{bd:C.gold,bg:'rgba(255,197,49,.1)'});text((i+1)+'',0,-80,{f:'D',s:60,c:C.gold});text('?',0,40,{f:'D',s:110});});}
      if(k10>=0)['요금표 = 한전 누리집','제도 = 정부 발표 보도','가게 숫자 = 예시 · 창업 권유 아님'].forEach((s,i)=>{const k=P(k10,.4+i*1.6,.3);if(k>0)pill(s,i===0?420:i===1?960:1500,790,{s:28,alpha:k,bg:'rgba(255,255,255,.9)'});});
    }
  }},
  title:{draw(){
    const a=L('o7');
    text('PC방 전기요금제 계산서',960,200,{f:'D',s:100,c:C.gold,glow:'rgba(255,197,49,.45)',alpha:P(a,0,.3),max:1780});
    text('3만 8,000 · 44만 8,000 · 31만 · 61만 · 고지서 여섯 장',960,320,{s:42,w:900,alpha:P(a,.3,.3),max:1780});
    shop65(560,660,.9,{alpha:P(a,.1,.3)});
    plug65(1060,640,1,P(a,.2,.3));
    drawMascot(1560,660,.6,'think',{alpha:P(a,.4,.3)});
  }},
  /* ── 무엇이 바뀌었나 ── */
  change:{draw(){
    const a=L('g1'),g2=L('g2'),g3=L('g3'),g4=L('g4'),g5=L('g5'),g6=L('g6'),g7=L('g7');
    if(g4<0){
      text('상가 전기 = 일반용 · 300kW 미만 = 일반용 갑',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      const X0=260,WW=1400,y=330,q2=K('g2',0),q3=K('g3',0);
      ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,140,14);ctx.fill();
      if(g2>=0){hbar65(X0,y,WW*.91,140,'#5d6b8c',P(g2,0,.6));if(q2>=0||T>FR('g2',.3))text('갑 1 · 단일요금 91%',X0+WW*.455,y+72,{f:'D',s:50,alpha:P(g2,.3,.3)});}
      if(g3>=0){ctx.fillStyle=CORG;rr(X0+WW*.91+4,y,WW*.09-4,140,10);ctx.fill();text(q3>=0?'갑 2 · 9% · 약 29만 호':'갑 2 · ?',X0+WW*.955,y+200,{a:'right',f:'D',s:46,c:CORG,alpha:P(g3,0,.3),max:900});
        text('시간대마다 값이 다르다 · 쓰는 전기는 일반용의 약 10%',X0+WW,y+262,{a:'right',s:28,w:800,c:C.dim,alpha:P(g3,.5,.3),max:1100});}
      if(g2>=0)text('하루 종일 같은 값 → 이번 개편과 무관',X0,y+200,{a:'left',s:30,w:800,c:'rgba(255,255,255,.75)',alpha:P(g2,1,.3),max:700});
      shop65(560,720,.42,{alpha:P(a,.2,.3)});shop65(1000,720,.42,{name:'카페',sign:'#2f7de1',alpha:P(a,.3,.3)});shop65(1440,720,.42,{name:'호프',sign:'#c0392b',alpha:P(a,.4,.3)});
      srcLine('세계일보 2026.5.26 — 일반용 전력(갑) = 계약전력 300kW 미만, 대부분 자영업자 · ZDNet 2026.5.26 — 91% 이상 단일요금 · 아주경제 2026.5.26 — (갑)Ⅱ 약 29만 호, 약 13TWh(일반용의 약 10%)');
      return;}
    if(g6<0){
      text('갑 2 시간표 · 봄 · 여름 · 가을 평일',960,160,{f:'D',s:54,c:C.gold,alpha:P(g4,0,.3)});
      dayBar65(380,290,1320,80,bOld,P(g4,0,1),{label:'개편 전',ls:34});
      const k=P(g4,.8,.6);dayBar65(380,470,1320,80,i=>{const nb=bNew(i),ob=bOld(i);if(g5<0&&(i>=18&&i<21))return ob;return nb;},k,{label:'6월부터',ls:34});
      const cw=55;if(g4>=0&&K('g4',0)>=0){ctx.save();ctx.globalAlpha*=P(K('g4',0),0,.3);ctx.strokeStyle=CGRN;ctx.lineWidth=6;rr(380+11*cw-4,458,4*cw+8,104,10);ctx.stroke();ctx.restore();text('11 ~ 15시 최대 → 중간',380+13*cw,640,{f:'D',s:40,c:CGRN,alpha:P(K('g4',0),.2,.3),max:600});}
      if(g5>=0&&K('g5',0)>=0){ctx.save();ctx.globalAlpha*=P(K('g5',0),0,.3);ctx.strokeStyle=CRED;ctx.lineWidth=6;rr(380+18*cw-4,458,3*cw+8,104,10);ctx.stroke();ctx.restore();text('18 ~ 21시 중간 → 최대',380+19.5*cw,700,{f:'D',s:40,c:CRED,alpha:P(K('g5',0),.2,.3),max:600});}
      if(g5>=0&&T>FR('g5',.6))text('밤 22 ~ 아침 8시 경부하 그대로',380+5*cw,700,{f:'D',s:36,c:CBL,alpha:P(T,FR('g5',.6),.3),max:560});
      legend65(1180,790,P(g4,.3,.3),{s:26,gap:180});
      srcLine('개편 전 = 한전 누리집 계절별 시간대 구분표(여름 · 봄가을: 최대 11 ~ 12 · 13 ~ 18시) · 6월부터 = 매일신문 · 뉴시스 2026.3.13 개편 문구를 그 표에 적용 (그림의 15 ~ 21시 최대는 이렇게 맞춘 것)');
      return;}
    text(g7<0?'갑 2 = 시간대 요금 또는 단일요금':'12월부터 = 사장님이 직접 고른다',960,160,{f:'D',s:56,c:C.gold,alpha:P(g6,0,.3),max:1800});
    group(560,470,1,0,P(g6,0,.3),()=>{panel(-330,-170,660,340,{bd:CORG});text('시간대 요금',0,-110,{f:'D',s:48,c:CORG});dayBar65(-280,-40,560,60,bNew,1,{ticks:false});text('밤 싸고 · 저녁 비싸고',0,90,{f:'D',s:36});});
    group(1360,470,1,0,P(g6,.3,.3),()=>{panel(-330,-170,660,340,{bd:CBL});text('단일요금',0,-110,{f:'D',s:48,c:CBL});ctx.fillStyle='#8a93a6';rr(-280,-40,560,60,8);ctx.fill();text('= 갑 1과 같은 단가',0,90,{f:'D',s:36});});
    if(g7>=0){bill65(560,760,.62,{title:'6 ~ 11월분 고지서',rows:[['시간대 요금','○○원'],['단일요금','○○원']],alpha:P(g7,0,.3)});
      text('더 싼 쪽 자동 적용',960,760,{f:'D',s:40,c:CGRN,alpha:P(g7,.3,.3)});
      const q=K('g7',0);if(q>=0)stampBox('12월부터 직접 선택',1400,760,P(q,0,.1)*2,{s:52,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('ZDNet · 세계일보 · 아주경제 2026.5.26 — (갑)Ⅱ 단일요금 선택 · 단일요금 = (갑)Ⅰ 단가 · 6 ~ 11월분 두 금액 표시 · 더 유리한 요금 자동 적용 · 12월부터 이용자가 선택');
  }},
  /* ── 예시 PC방 ── */
  shop:{draw(){
    const a=L('s1'),s2=L('s2'),s3=L('s3'),s4=L('s4'),s5=L('s5');
    if(s2<0){
      text('예시 PC방 · 100석 · 24시간',960,160,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop65(460,560,1.1,{alpha:P(a,0,.3)});
      const q=K('s1',0);for(let i=0;i<100;i++){const kk=P(q,i*.012,.2);if(kk<=0)continue;mon65(880+(i%10)*95,270+Math.floor(i/10)*54,.55,(i%3===0)?'#6fe3ff':'#8ab4ff',kk);}
      if(q>=0)pill('고압으로 받는 갑 2 · 고압A 선택Ⅰ (예시)',1310,840-40,{s:30,bg:'rgba(255,255,255,.95)',alpha:P(q,1,.3)});
      srcLine('예시 가정 — 100석 · 24시간 영업 · 건물에서 고압으로 받아 (갑)Ⅱ 고압A 선택Ⅰ (한전 요금표에서 (갑)Ⅱ 는 고압 A · B 만 있다)');
      return;}
    if(s3<0){
      text('올해 보도 속 PC방 한 곳',960,160,{f:'D',s:56,c:C.gold,alpha:P(s2,0,.3)});
      shop65(520,520,.9,{alpha:P(s2,0,.3)});
      group(1300,480,1,0,P(s2,.2,.3),()=>{panel(-420,-190,840,380,{bd:C.gold});text('70평 · 컴퓨터 100대',0,-110,{f:'D',s:44});text('여름 전기요금 한 달',0,-20,{f:'D',s:40,c:C.dim});const q=K('s2',0);text(q>=0?'300만 원 가까이':'?',0,90,{f:'D',s:72,c:q>=0?CRED:C.gold});});
      srcLine('뉴시스 2026.5.25 — 서울 강서구 PC방 사장님 말: 231㎡(약 70평) 컴퓨터 100대 · 에어컨, 여름 전기요금 월 300만 원 육박 · 오후 6시 이후 본격 장사 (그 가게는 (갑)Ⅰ)');
      return;}
    text(s5<0?'예시 PC방 · 하루 전기 (시간별 kW)':'여름 한 달 · 두 요금제로 얼마?',960,160,{f:'D',s:54,c:C.gold,alpha:P(s3,0,.3),max:1800});
    const X0=300,Yb=700,WW=1320,HH=380;
    usage65(X0,Yb,WW,HH,PCK,s4>=0?bNew:()=>'mid',P(s3,0,1.2));
    if(s3>=0){const q=K('s3',0);text(q>=0?'하루 725kWh · 한 달 2만 1,750kWh':'하루 ?kWh',X0+WW,270,{a:'right',f:'D',s:40,c:q>=0?'#fff':C.gold,alpha:P(s3,0,.3),max:900});}
    if(s4>=0){const q0=K('s4',0),q1=K('s4',1);
      text(q0>=0?'밤 281':'밤 ?',X0+3*55,Yb+80,{f:'D',s:38,c:CBL,alpha:P(s4,0,.3)});text('낮 203',X0+11.5*55,Yb+80,{f:'D',s:38,c:CY,alpha:P(s4,.4,.3)});
      text(q1>=0?'저녁 241':'저녁 ?',X0+18*55,Yb+80,{f:'D',s:38,c:CRED,alpha:P(s4,.4,.3)});text('밤',X0+23*55,Yb+80,{f:'D',s:38,c:CBL,alpha:P(s4,.4,.3)});
      if(s5>=0)text('?',X0+WW/2,430,{f:'D',s:140,c:C.gold,alpha:P(s5,0,.3)});}
    srcLine('예시 가정 — 시간별 kW: 0시 45 · 2 ~ 8시 15 ~ 25 · 낮 15 ~ 30 · 15 ~ 21시 32 ~ 48 · 22 ~ 24시 45 ~ 48 (합 725kWh) · 밤 = 22 ~ 8시 · 저녁 = 15 ~ 21시(최대부하) · 계절마다 같은 양으로 둔다');
  }},
  calc:{draw(){
    const a=L('c1'),ding=KT('c1',0),dt=T-ding;
    const KEYS=[['C','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','00','.','=']];
    const s1=CT('c1'),kd=(ding-.15-s1)/SEQ.length,n=SEQ.filter((k,j)=>T>=s1+.1+j*kd).length,typed=SEQ.slice(0,n).join(''),done=typed.endsWith('=');
    let small='',bigS='0';
    if(done){small='310 − 279 =';bigS='31만';}
    else if(typed){const parts=typed.split('−');bigS=parts[parts.length-1]||'0';if(parts.length>1)small=parts.slice(0,-1).join(' − ')+' −';}
    if(dt>=0)for(let i=0;i<3;i++){const q=P(dt,i*.12,.9);if(q<=0||q>=1)continue;ctx.save();ctx.strokeStyle=`rgba(255,197,49,${1-q})`;ctx.lineWidth=14*(1-q)+2;ctx.beginPath();ctx.arc(480,520,120+q*700,0,7);ctx.stroke();ctx.restore();}
    group(480,520,.82*lerp(.85,1,E.back(P(a,0,.4))),dt>=0?Math.sin(dt*40)*.03*(1-P(dt,0,.6)):0,P(a,0,.15),()=>{
      ctx.fillStyle='#1d2230';rr(-290,-500,580,1000,58);ctx.fill();ctx.strokeStyle='#3a4560';ctx.lineWidth=5;rr(-290,-500,580,1000,58);ctx.stroke();
      ctx.fillStyle=dt>=0&&dt<.5&&Math.sin(dt*50)>0?'#ffd6d6':'#c9e6bf';rr(-250,-455,500,215,26);ctx.fill();
      text(small,225,-405,{a:'right',s:24,w:700,c:'#4a5a44',max:470});text(bigS,225,-310,{a:'right',s:84,f:'D',c:done?'#1d6b3a':'#1f2b1c',max:460});
      KEYS.forEach((row,ri)=>row.forEach((k,ci)=>{const x=-250+ci*130,y=-200+ri*130,pressed=SEQ.some((q,j)=>q===k&&T>=s1+.1+j*kd&&T<s1+.17+j*kd);
        ctx.fillStyle=k==='='?(pressed?'#ff8a8a':'#ff4d4d'):ci===3?(pressed?'#ffd27a':'#ff9f1a'):(pressed?'#5a6684':'#323a50');rr(x,y+(pressed?6:0),110,110,26);ctx.fill();text(k,x+55,y+57+(pressed?6:0),{s:k.length>1?40:54,w:900});}));
    });
    text('여름 한 달 · 단일 − 시간대 (만 원)',1320,180,{f:'D',s:46,c:C.gold,alpha:P(a,.2,.3),max:1040});
    if(dt>=0&&L('c2')<0)group(1300,520,E.back(P(dt,0,.3)),.12,1,()=>text('띵—!',0,0,{f:'D',s:96,c:C.gold,st:12}));
    const c2=L('c2'),c3=L('c3'),c4=L('c4'),c5=L('c5');
    if(c2>=0){const q=K('c2',0);rowBox(1320,310,980,'단일요금 · 142.6원',q>=0?'310만 원':'?',q>=0?CRED:C.gold,{vs:54,h:110,alpha:P(c2,0,.3)});}
    if(c3>=0){const q=K('c3',0);rowBox(1320,440,980,'시간대 · 밤 · 낮 · 저녁 따로',q>=0?'279만 원':'?',q>=0?CGRN:C.gold,{vs:54,h:110,alpha:P(c3,0,.3)});}
    if(c4>=0){const q=K('c4',0);rowBox(1320,570,980,'24시간 PC방 · 시간대가',q>=0?'31만 원 쌈':'?',q>=0?CY:C.gold,{vs:54,h:110,alpha:P(c4,0,.3)});}
    if(c5>=0)stampBox('기본요금 7,170원/kW = 같다',1320,740,P(c5,.5,.1)*2,{s:50,c:C.gold,bg:'rgba(40,30,0,.95)'});
    text('예시 계산 (python3): 21,750 × 142.6 = 3,101,550 · 30 × (281 × 89.4 + 203 × 140.6 + 241 × 163.1) = 2,789,109 · 차이 312,441',1330,872,{s:22,w:700,c:C.dim,max:1060});
  }},
  /* ── 저녁 웃돈은 얼마 ── */
  evening:{draw(){
    const a=L('e1'),e2=L('e2'),e3=L('e3'),e4=L('e4'),e5=L('e5'),e6=L('e6');
    if(e5<0){
      text('같은 PC방 · 같은 사용량 · 시간표만 바꾸면',960,160,{f:'D',s:52,c:C.gold,alpha:P(a,0,.3),max:1800});
      const X0=300,Yb=560,WW=1320,HH=260;
      usage65(X0,Yb,WW,HH,PCK,(e2>=0&&T>FR('e2',.1))?bNew:bOld,P(a,0,1));
      text((e2>=0&&T>FR('e2',.1))?'6월부터 시간표':'개편 전 시간표',X0,250,{a:'left',f:'D',s:40,c:'#fff',alpha:P(a,0,.3)});
      const q1=K('e1',0);
      const Y=690;rowBox(560,Y,620,'여름 · 개편 전',q1>=0?'275만':'?',CGRY,{vs:46,alpha:P(a,.5,.3)});
      if(e2>=0){rowBox(1360,Y,620,'여름 · 개편 뒤','279만',CRED,{vs:46,alpha:P(e2,0,.3)});const q=K('e2',0);if(q>=0)stampBox('+3만 8,000원 · 1.4%',960,800,P(q,0,.1)*2,{s:48,c:CRED,bg:'rgba(40,10,10,1)'});}
      if(e3>=0&&e4<0){const q=K('e3',0);ctx.save();ctx.globalAlpha*=P(e3,0,.3);ctx.strokeStyle=CGRN;ctx.lineWidth=5;rr(X0+11*55,Yb-HH-10,4*55,HH+14,10);ctx.stroke();ctx.strokeStyle=CRED;rr(X0+18*55,Yb-HH-10,3*55,HH+14,10);ctx.stroke();ctx.restore();
        text(L('e3b')>=0&&K('e3b',0)>=0?'싸진 낮 −5만 3,300':'싸진 낮',X0+13*55,Yb-HH-36,{f:'D',s:32,c:CGRN,alpha:P(e3,.2,.3)});text(q>=0?'비싸진 저녁 +9만 1,800':'비싸진 저녁 (하루 136kWh)',X0+19.5*55,Yb-HH-36,{f:'D',s:32,c:CRED,alpha:P(e3,0,.3)});}
      if(e4>=0){const q=K('e4',0);pill(q>=0?'봄 · 가을 한 달 +1만 9,000원':'봄 · 가을 한 달 ?',1500,250,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(e4,0,.3)});}
      srcLine('예시 계산 (python3) — 같은 사용량을 개편 전 시간표에 넣으면 여름 2,750,634원 · 개편 뒤 2,789,109원 (+38,475 · 1.4%) = 18 ~ 21시 136kWh × 30 × 22.5 = 91,800 − 11시 · 13 ~ 15시 79kWh × 30 × 22.5 = 53,325 · 봄가을 2,105,394 → 2,124,717원 (+19,323) · 단가는 같은 표');
      return;}
    text(e6<0?'정부 시뮬레이션 · 갑 2 전체 평균':'웃돈 vs 요금제 차이',960,160,{f:'D',s:54,c:C.gold,alpha:P(e5,0,.3)});
    if(e6<0){const q=K('e5',0);group(960,450,1,0,P(e5,0,.3),()=>{panel(-560,-170,1120,340,{bd:CGRN});text('갑 2 평균 요금',0,-90,{f:'D',s:44,c:C.dim});text(q>=0?'0.1% 인하':'?',0,40,{f:'D',s:110,c:q>=0?CGRN:C.gold});});
      if(T>FR('e5',.55))pill('업종 · 패턴마다 달라 일률적으로 말하기 어렵다 (정부)',960,760,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(T,FR('e5',.55),.3)});
      srcLine('아주경제 2026.5.26 — 지난해 소비 패턴 시뮬레이션, 일반용(갑)Ⅱ 평균 약 0.1% 인하 · 절감 규모는 업종 · 사용 패턴에 따라 달라 일률 제시 어렵다');
      return;}
    {const X0=520,WW=1200,mx=312441;const rows=[['개편이 더 물린 돈',38475,CRED,'3만 8,000'],['단일요금과의 차이',312441,CY,'31만 2,000']];
      rows.forEach(([l,v,col,lab],i)=>{const y=330+i*190;text(l,X0-30,y+45,{a:'right',f:'D',s:38,alpha:P(e6,i*.4,.3),max:440});ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,90,12);ctx.fill();hbar65(X0,y,WW*v/mx,90,col,P(e6,i*.4,.6));text(lab,i===0?X0+WW*v/mx+24:X0+WW-300,y+45,{a:'left',f:'D',s:44,c:i===1?C.ink:col,alpha:P(e6,i*.4+.3,.3)});});
      const q=K('e6',0);if(q>=0)stampBox('8분의 1',960,760,P(q,0,.1)*2,{s:64,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 — 312,441 나누기 38,475 = 8.1 · 여름 한 달 기준');
  }},
  /* ── 밤 10시간의 할인 ── */
  night:{draw(){
    const a=L('n1'),n2=L('n2'),n3=L('n3'),n4=L('n4'),n5=L('n5'),n6=L('n6'),n7=L('n7');
    if(n2<0){
      text('저녁이 가장 비싼데 · 왜 시간대가 쌀까?',960,170,{f:'D',s:58,c:C.gold,alpha:P(a,0,.3),max:1800});
      shop65(960,560,1.05,{moon:true,alpha:P(a,0,.3)});text('?',1400,460,{f:'D',s:170,c:C.gold,alpha:P(a,.4,.3)});
      return;}
    text(n6<0?'여름 한 달 · 단일요금 142.6원과 비교':'24시간 PC방을 지켜 준 것',960,160,{f:'D',s:52,c:C.gold,alpha:P(n2,0,.3),max:1800});
    const X0=300,Yb=520,WW=1320,HH=240;
    usage65(X0,Yb,WW,HH,PCK,bNew,1,{dim:i=>n4<0?bNew(i)!=='off':n5<0?bNew(i)!=='peak':false});
    // 단가 줄
    if(n6<0){const items=[['off','밤 22 ~ 8시','89.4원','−53.2원',CBL,n2,n3,K('n3',0),'−44만 8,000'],['peak','저녁 15 ~ 21시','163.1원','+20.5원',CRED,n4,n4,K('n4',0),'+14만 8,000'],['mid','낮','140.6원','−2원',CY,n5,n5,n5>=0?KT('n5',0)-T+.0001:-1,'−1만 2,000']];
      items.forEach(([b,l,r,d,col,t0,t1,q,res],i)=>{if(t0<0)return;const y=610+i*80;const k=P(t0,0,.3);
        text(l,360,y,{a:'left',f:'D',s:34,c:col,alpha:k,max:300});text(r,780,y,{a:'right',f:'D',s:36,alpha:k});text(d,960,y,{a:'right',f:'D',s:36,c:col,alpha:k});
        if(t1>=0){const kk=i===2?P(n5,.3,.3):(q>=0?P(q,0,.3):0);text('× 한 달 '+(b==='off'?'8,430':b==='peak'?'7,230':'6,090')+'kWh',1000,y,{a:'left',s:28,w:800,c:C.dim,alpha:k,max:330});if(kk>0)text(res,1700,y,{a:'right',f:'D',s:40,c:col,alpha:kk});}});
      if(n5>=0){const q=K('n5',0);if(q>=0)stampBox('시간대가 31만 2,000원 쌈',1320,320,P(q,0,.1)*2,{s:46,c:CGRN,bg:'rgba(8,40,24,1)'});}}
    else{group(960,700,1,0,1,()=>{const k=KE('n6',.6);if(k>=0)stampBox('새벽의 싼 전기',0,-30,k,{s:70,c:CBL,bg:'rgba(10,20,50,1)'});
        if(L('n6b')>=0&&n7<0){const q=K('n6b',0);pill(q>=0?'겨울 · 밤 98.1원 · 단일보다 32.2원 싸다 · 한 달 할인 27만':'겨울 · 밤 98.1원 · 단일보다 32.2원 싸다',0,120,{s:34,bg:'rgba(255,255,255,.95)',alpha:P(L('n6b'),0,.3)});}
        if(n7>=0){text('저녁 웃돈 14만 8,000 아끼려고',-420,110,{f:'D',s:36,c:CRED,alpha:P(n7,0,.3),max:700});text('밤 할인 44만 8,000 버리기',420,110,{f:'D',s:36,c:CBL,alpha:P(n7,.6,.3),max:700});}});}
    srcLine('예시 계산 (python3) — 밤 281 × 30 = 8,430kWh × 53.2 = 448,476 · 저녁 241 × 30 = 7,230 × 20.5 = 148,215 · 낮 203 × 30 = 6,090 × 2 = 12,180 · 448,476 − 148,215 + 12,180 = 312,441 · 겨울 밤 (130.3 − 98.1) × 8,430 = 271,446 · 한전 요금표 단가');
  }},
  /* ── 몇 시에 닫느냐 ── */
  close:{draw(){
    const a=L('h1'),h2=L('h2'),h3=L('h3'),h4=L('h4'),h5=L('h5'),h6=L('h6');
    text('문 닫는 시각만 바꾸면 · 1년 차이',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=960,SC=600/1907376;
    const rows=[['24시간',1907376,h2,K('h2',0),'시간대 190만 쌈',.388],['새벽 2시 마감',1054656,h3,K('h3',0),'시간대 105만 쌈',.306],['자정 마감',262128,h3,K('h3',1),'시간대 26만 쌈',.209],['밤 10시 마감',-610656,h4,K('h4',0),'단일 61만 쌈',.063]];
    ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;line(X0,250,X0,760);
    text('← 단일요금이 쌈',X0-30,250,{a:'right',f:'D',s:28,c:CBL,alpha:P(a,.3,.3)});text('시간대 요금이 쌈 →',X0+30,250,{a:'left',f:'D',s:28,c:CGRN,alpha:P(a,.3,.3)});
    rows.forEach(([l,v,t0,q,lab,ns],i)=>{const y=310+i*115;text(l,330,y+38,{a:'left',f:'D',s:36,alpha:P(a,.2+i*.1,.3),max:330});
      if(t0>=0&&q>=0){const w=Math.abs(v)*SC,col=v>0?CGRN:CBL,k=P(q,0,.5);if(v>0)hbar65(X0,y,w,76,col,k);else{const ww=w*E.out(Math.min(1,k));ctx.fillStyle=col;rr(X0-ww,y,Math.max(6,ww),76,10);ctx.fill();}
        text(lab,v>0?X0+w+20:X0-w-20,y+38,{a:v>0?'left':'right',f:'D',s:36,c:col,alpha:P(q,.3,.3),max:v>0?1880-X0-w-30:X0-w-40-120});}
      if(h5>=0)text('밤 '+Math.round(ns*100)+'%',330,y+80,{a:'left',s:26,w:800,c:CBL,alpha:P(h5,.2+i*.2,.3)});});
    if(h2<0)text('닫은 뒤엔 3kW만 켜 둔다 (예시)',X0,820-20,{f:'D',s:34,c:C.dim,alpha:P(a,.6,.3)});
    if(L('h4b')>=0&&h5<0)pill('저녁에 붐비다 밤 10시에 닫는 가게 → 고지서 갑 2 칸 · 두 금액 확인',X0,800,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(L('h4b'),0,.3)});
    if(h5>=0&&h6<0){ctx.save();ctx.globalAlpha*=P(K('h5',0)>=0?K('h5',0):-1,0,.3);ctx.strokeStyle=C.gold;ctx.setLineDash([12,10]);ctx.lineWidth=4;line(300,710,1700,710);ctx.setLineDash([]);ctx.restore();
      if(K('h5',0)>=0)text('이 예시에선 밤 10시와 자정 사이에서 갈린다',X0,800,{f:'D',s:38,c:C.gold,alpha:P(K('h5',0),.2,.3),max:1500});}
    if(h6>=0){const k=KE('h6',.6);if(k>=0)stampBox('저녁 장사가 아니라 · 문 닫는 시각',X0,790,k,{s:50,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 (python3) — 같은 PC방 곡선, 닫은 뒤 ~ 아침 8시 3kW · 1년 = 여름 3달 + 봄가을 5달 + 겨울 4달(누리집 겨울 시간표) · 22시 −610,656 · 24시 262,128 · 2시 1,054,656 · 24시간 1,907,376원');
  }},
  /* ── 고지서 여섯 장 ── */
  bills:{draw(){
    const a=L('b1'),b2=L('b2'),b3=L('b3'),b4=L('b4'),b5=L('b5'),b6=L('b6'),b7=L('b7');
    if(b5<0){
      text(b2<0?'6 ~ 11월 고지서 여섯 장 · 함정 둘':'함정 1 · 달마다 더 싼 쪽만 담았다',960,160,{f:'D',s:54,c:C.gold,alpha:P(a,0,.3),max:1800});
      const months=['6월','7월','8월','9월','10월','11월'];
      // 자정 마감 가게: 여름 시간대 우세(5만), 봄가을 단일 우세(2만 5,000), 11월 겨울 시간대 우세
      const win=[0,0,0,1,1,0];
      months.forEach((m,i)=>{const k=P(a,i*.15,.3);if(k<=0)return;const x=310+i*260;
        month65(x,b3>=0?420:460,m,b2>=0?win[i]:-1,{alpha:k});});
      if(b3>=0){pill('자정에 닫는 가게 (예시)',960,250,{s:32,bg:'rgba(255,255,255,.95)',alpha:P(b3,0,.3)});
        text('여름 → 시간대 5만 원 쌈',560,620,{f:'D',s:34,c:CGRN,alpha:P(b3,.2,.3)});text('봄 · 가을 → 단일 2만 5,000원 쌈',1300,620,{f:'D',s:34,c:CBL,alpha:P(b3,.5,.3)});
        const q=K('b3',0);if(q>=0)rowBox(560,730,700,'여섯 달 고지서 (싼 쪽만)','1,250만',CGRN,{vs:44,alpha:P(q,0,.3)});}
      if(b4>=0){rowBox(1360,700,700,'시간대 하나로','1,255만',CORG,{vs:44,alpha:P(b4,0,.3)});rowBox(1360,800,700,'단일 하나로','1,271만',CBL,{vs:44,alpha:P(b4,.3,.3)});
        const q=K('b4',0);if(q>=0)stampBox('최소 +5만 원',560,820,P(q,0,.1)*2,{s:46,c:CRED,bg:'rgba(40,10,10,1)'});}
      srcLine('예시 계산 (python3) — 자정 마감 가게 6 ~ 11월: 달마다 싼 쪽 12,500,310 · 시간대만 12,551,172 · 단일만 12,711,699 · 차이 50,862원 (11월은 누리집 겨울 시간표)');
      return;}
    text(b7<0?'함정 2 · 겨울은 11월 한 장뿐':'고지서 여섯 장 = 여섯 달의 힌트',960,160,{f:'D',s:54,c:C.gold,alpha:P(b5,0,.3),max:1800});
    const months=['1','2','3','4','5','6','7','8','9','10','11','12'],sea=m=>(m>=6&&m<=8)?'S':(m===11||m===12||m<=2)?'W':'F';
    const col={S:CORG,F:CGRN,W:CBL},diff={S:312441,F:19833,W:217722};
    months.forEach((m,i)=>{const mm=i+1,s=sea(mm),x=300+i*110,inSix=mm>=6&&mm<=11;const k=P(b5,i*.05,.3);
      ctx.save();ctx.globalAlpha*=k*(b6>=0||inSix?1:.35);ctx.fillStyle=col[s];rr(x-46,300,92,70,10);ctx.fill();ctx.restore();text(m+'월',x,335,{f:'D',s:28,c:C.ink,alpha:k});
      if(inSix){ctx.save();ctx.globalAlpha*=k;ctx.strokeStyle='#fff';ctx.lineWidth=3;rr(x-50,294,100,82,12);ctx.stroke();ctx.restore();}
      if(b6>=0){const h=diff[s]/312441*300;vbar65(x,720,70,h,col[s],P(b6,i*.04,.5));}});
    text('여름',300+6*110,250,{f:'D',s:30,c:CORG,alpha:P(b5,.4,.3)});text('봄 · 가을',300+3*110,250,{f:'D',s:30,c:CGRN,alpha:P(b5,.4,.3)});text('겨울 (11 ~ 2월)',300+.5*110,250,{f:'D',s:30,c:CBL,alpha:P(b5,.4,.3)});
    text('↑ 받은 고지서 6 ~ 11월',300+8.5*110,410,{f:'D',s:28,c:'#fff',alpha:P(b5,.6,.3)});
    if(b6>=0){const q=K('b6',0);text(q>=0?'겨울 한 달 21만 8,000':'겨울 ?',300+1*110,390+30,{a:'left',f:'D',s:30,c:CBL,alpha:P(b6,0,.3)});text('봄 · 가을 2만 원도 안 됨',300+3*110,670,{f:'D',s:28,c:CGRN,alpha:P(b6,.6,.3)});
      text('24시간 PC방 · 한 달 시간대가 싼 만큼',1640,450,{f:'D',s:26,c:C.dim,alpha:P(b6,.3,.3),max:400});}
    if(b7>=0){const k=KE('b7',.6);if(k>=0)stampBox('답이 아니라 힌트',960,800,k,{s:56,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('한전 누리집 요금표 — 여름 6 ~ 8월 · 봄가을 3 ~ 5, 9 ~ 10월 · 겨울 11 ~ 2월 · 예시 PC방 한 달 차이: 여름 312,441 · 봄가을 19,833 · 겨울 217,722원 (겨울은 누리집 겨울 시간표 09 ~ 12 · 16 ~ 19시 최대)');
  }},
  /* ── 가정을 바꾸면 ── */
  knob:{draw(){
    const a=L('k1'),k2=L('k2'),k3=L('k3'),k4=L('k4'),k5=L('k5');
    text('가정을 바꾸면 (기준: 24시간 · 여름 한 달 31만 원)',960,160,{f:'D',s:48,c:C.gold,alpha:P(a,0,.3),max:1800});
    const X0=640,WW=1000,MX=312441,rows=[['기준 · 예시 PC방 여름',312441,CY,a,1,'31만 2,000'],['갑 2 평균 크기 (3,736kWh)',53663,CORG,k2,K('k2',0),'5만 4,000'],['겨울 · 누리집 시간표',217722,CBL,k3,k3>=0?1:-1,'21만 8,000'],['겨울 · 15 ~ 21시 최대라면',188418,CPU,k3,K('k3',0),'18만 8,000'],['여름 저녁 사용 +20%',282798,CGRN,L('k3b'),L('k3b')>=0?K('k3b',0):-1,'28만 3,000']];
    rows.forEach(([l,v,col,t0,q,lab],i)=>{if(t0<0)return;const y=250+i*98;text(l,X0-30,y+32,{a:'right',f:'D',s:32,alpha:P(t0,0,.3),max:560});
      ctx.fillStyle='rgba(255,255,255,.08)';rr(X0,y,WW,64,10);ctx.fill();const show=q>=0;hbar65(X0,y,WW*v/MX,64,col,show?P(i===0?t0:(i===2?k3:q),0,.5):0);
      const lx=X0+WW*v/MX+20;text(show?lab:'?',Math.min(lx,1660),y+32,{a:'left',f:'D',s:38,c:show?(lx>1660?C.ink:col):C.gold,alpha:P(t0,0,.3)});});
    text('한 달 시간대 요금이 싼 만큼',X0+WW/2,230,{f:'D',s:26,c:C.dim,alpha:P(a,.3,.3)});
    if(k4>=0&&k5<0)group(960,795,1,0,P(k4,0,.3),()=>{panel(-700,-48,1400,96,{bg:'rgba(6,13,32,1)',bd:C.dim});text('단가 = 한전 누리집 표 (2023.11.9 적용일 표) · 개편 때 단가가 바뀌었다면 금액이 달라진다',0,6,{f:'D',s:32,max:1340});});
    if(k5>=0){const k=KE('k5',.7);if(k>=0)stampBox('밤 전기가 많을수록 = 시간대',960,792,k,{s:54,c:C.gold,bg:'rgba(40,30,0,1)'});}
    srcLine('예시 계산 (python3) — 13TWh 나누기 29만 호 나누기 12 = 3,736kWh (예시의 5.8분의 1) · 312,441 × 3,736 나누기 21,750 = 53,663 · 겨울을 15 ~ 21시 최대로 두면 188,418원 · 여름 15 ~ 21시 +20%: 312,441 − 241 × 30 × 20% × 20.5 = 282,798원');
  }},
  check:{draw(){
    const a=L('q1'),ov=L('q7');
    text('요금제를 고르기 전에 볼 숫자 5가지',960,170,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)*(ov>=0?1-P(ov,0,.3):1),max:1800});
    const cards=[['q2','계약 종별','고지서의 갑 1 · 갑 2','갑 1이면 상관없음'],['q3','밤 22 ~ 8시 비율','가장 싼 열 시간','많을수록 시간대'],['q4','오후 3 ~ 저녁 9시 비율','가장 비싼 여섯 시간','많을수록 단일'],
      ['q5','문 닫는 시각','닫은 뒤 켜 두는 기계까지','예시: 22 ~ 24시 사이'],['q6','두 금액의 합','6 ~ 11월 두 줄을 따로','싼 쪽만 본 금액 아님']];
    cards.forEach(([id,t1,f,e],i)=>{const k=E.back(P(L(id),0,.4));if(k<=0)return;const x=i<3?340+i*620:650+(i-3)*620,y=i<3?380:690;
      if(ov>=0&&P(ov,0,.3)>=1)return;
      group(x,y,k,0,ov>=0?1-P(ov,0,.3):1,()=>{panel(-290,-130,580,260,{bd:'rgba(255,197,49,.6)'});ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-230,-80,34,0,7);ctx.fill();text((i+1)+'',-230,-77,{f:'D',s:44,c:C.ink});
        text(t1,-180,-80,{a:'left',f:'D',s:36,max:450});text(f,-250,0,{a:'left',s:28,w:800,c:'rgba(255,255,255,.8)',max:520});
        const q=P(L(id),1.5,.3);if(q>0)text(e,-250,72,{a:'left',s:28,w:900,c:C.gold,alpha:q,max:520});});});
    if(ov>=0){group(960,500,1,0,P(ov,0,.3),()=>{panel(-820,-330,1640,640,{bg:'rgba(6,13,32,1)',bd:C.gold});text('여름 한 달 · 밤 · 낮 · 저녁 1,000kWh씩 (예시)',0,-250,{f:'D',s:40,max:1540});
      text('어느 쪽이 얼마나 쌀까?',0,-160,{f:'D',s:50,max:1540,c:C.gold});
      const b=L('q8');
      if(b>=0){text('89,400 + 140,600 + 163,100',0,-50,{f:'D',s:46,alpha:P(b,0,.3),max:1540});}
      const k=K('q8',0),k2=K('q8',1);if(k>=0){text('시간대 39만 3,100',-380,90,{f:'D',s:52,c:CY,alpha:P(k,0,.3)});text('단일 42만 7,800',380,90,{f:'D',s:52,c:CBL,alpha:P(k,.4,.3)});}else if(b<0)text('?',0,110,{f:'D',s:120,c:C.gold});
      if(k2>=0)text('시간대가 3만 4,700원 쌈',0,210,{f:'D',s:64,c:CGRN,alpha:P(k2,0,.3)});});}
  }},
  outro:{draw(){
    const a=L('z1'),c=KE('z4',.8);
    if(c<0){
      text('PC방 전기요금제 계산서',960,150,{f:'D',s:56,c:C.gold,alpha:P(a,0,.3)});
      shop65(330,500,.75,{moon:true,alpha:P(a,0,.3)});
      const b=L('z2'),b2=L('z3');
      const rows=[['개편이 더 물린 돈 · 여름 한 달','+3만 8,000',CRED,b,.2],['24시간 · 시간대가 싼 만큼','한 달 31만 · 1년 190만',CGRN,b2,.2],['밤 10시 마감 · 단일이 싼 만큼','1년 61만',CBL,b2,3.5]];
      rows.forEach(([l,v,col,t0,d],i)=>{if(t0<0)return;const kk=P(t0,d,.3);if(kk<=0)return;rowBox(1180,300+i*140,1240,l,v,col,{alpha:kk,ls:32,vs:38});});
    }else{
      shop65(960,460,.9,{});
      stampBox('저녁 손님이 아니라 · 새벽까지 켜 둔 불',960,770,c,{s:46,c:C.gold,bg:'rgba(40,30,0,.85)'});
      const e=L('z5');if(e>=0&&L('z6')<0)pill('요금표 = 한전 누리집 · 제도 = 정부 발표 보도 · 가게 = 예시 · 부가세 · 전력기금 제외 · 📌 설명란',1000,140,{s:25,alpha:P(e,0,.3),bg:'rgba(255,255,255,.92)'});
      const f=L('z6');if(f>=0&&L('z7')<0)group(1100,180,E.back(P(f,0,.4))+.001,0,1,()=>{ctx.fillStyle='#fff';rr(-560,-70,1120,140,30);ctx.fill();ctx.beginPath();ctx.moveTo(-120,70);ctx.lineTo(-150,120);ctx.lineTo(-70,70);ctx.fill();text('💬 우리 가게는 몇 시에 닫나요? 고지서 두 금액은?',0,4,{s:34,w:900,c:C.ink,max:1060});});
      const g=L('z7');if(g>=0){ctx.fillStyle=`rgba(6,13,32,${P(g,0,.3)})`;ctx.fillRect(0,0,W,H);calcLogo(960,420,1.3*E.back(P(g,.1,.4))+.001);text('비밀의 계산기',960,640,{f:'D',s:110,c:C.gold,alpha:P(g,.3,.3)});}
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
