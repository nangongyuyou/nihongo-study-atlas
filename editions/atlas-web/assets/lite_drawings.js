'use strict';
(() => {
  const K = window.Kotoba;
  const { svg, path, circ, rect, line } = K.vector;
  const I = '#283d3b', M = '#527b75', R = '#ac4b39', F = '#eee3ce';
  const P = '#fbf7eb', S = '#f4c9a2', G = '#c79a53', B = '#b5ceca', D = '#dac6aa';
  const stroke = (d, col = I, w = 2.5, fill = 'none') => path(d, col, w, fill);
  const solid = (d, fill, col = I, w = 2.5) => stroke(d, col, w, fill);
  const dot = (x, y, r = 2.2, col = I) => circ(x, y, r, col, col, 0);
  const oval = (x, y, rx, ry, col, edge = I, w = 2) => '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+col+'" stroke="'+edge+'" stroke-width="'+w+'"/>';
  const g = (transform, content) => '<g transform="'+transform+'">'+content+'</g>';
  const place = (x, y, s, content, flip = false) => g('translate('+x+' '+y+') scale('+((flip?-1:1)*s)+' '+s+')', content);
  const seq = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
  const paper = rect(0,0,288,248,P,'none',0);
  const floor = (y=205) => stroke('M15 '+y+'q29 2 49 0m9 0h124m12 0h60',D,2);
  const hand = (d) => stroke(d,I,7.5)+stroke(d,S,4.4);
  const shine = (x,y,s=1) => place(x,y,s,solid('M0 -10Q1 -2 9 0Q1 2 0 10Q-2 1 -9 0Q-2 -2 0 -10Z',G,'none'));
  const wind = (x,y,s=1) => place(x,y,s,stroke('M0 0q15-8 28-3t27 1q12-4 8-10q-4-5-8 0M10 9q12-3 25 0t20 1',M,2));
  const steam = (x,y,s=1) => place(x,y,s,stroke('M0 1q-6-8 0-14q4-5 0-9m10 20q-3-6 2-11q4-4 1-8',M,1.9));
  const roundClock = (x,y,r=21) => circ(x,y,r,P,I,2.7)+seq(4,i=>g('rotate('+i*90+' '+x+' '+y+')',line(x,y-r+3,x,y-r+6,M,1.8)))+stroke('M'+(x-6)+' '+(y-1)+'l6 2 3-'+Math.round(r*.61),I,2.6)+dot(x,y,2,R);
  const windowPane = (x,y,w,h) => rect(x,y,w,h,B,I,3)+rect(x+5,y+5,w-10,h-10,'#eaf0e5',M,1)+line(x+w*.5,y+5,x+w*.5,y+h-5,M,2)+line(x-2,y+h+3,x+w+3,y+h+3,I,3);
  const cup = (x,y,s=1,col=P) => place(x,y,s,solid('M-10 -10Q0 -13 10 -10L8 0Q0 7 -8 0Z',col)+stroke('M10 -8q9-3 7 3q-1 4-8 4',I,1.8)+oval(0,-10,9,2.3,M,I,1.3)+stroke('M-13 5q13 4 25 0',M,1.3));
  const bowl = (x,y,s=1,col=B) => place(x,y,s,solid('M-19 -6Q-17 6 -5 10l1 3h8l2-3Q17 7 19-6Z',col)+oval(0,-6,19,4,F,I,1.8)+stroke('M-13-1q13 5 25 0',P,1.8));
  const box = (x,y,s=1,col=R) => place(x,y,s,rect(-17,-14,34,25,col,I,3)+rect(-19,-16,38,6,F,I,2)+solid('M-2-16l-1 27h6l-1-27',G,I,1.3)+stroke('M0-16q-13-2-10-8q6-4 10 8q7-12 12-7q2 5-12 7',I,2.2));
  const bag = (x,y,s=1,col=M) => place(x,y,s,stroke('M-7-16q0-10 6-10q6 0 6 10',I,2)+solid('M-13-17q14-8 25 1l4 27q-12 6-30 1Z',col)+rect(-10,0,18,8,P,I,2)+stroke('M-14-8l-4 18m30-14l5 14',I,2));
  const envelope = (x,y,s=1,col=B) => place(x,y,s,rect(-23,-14,46,29,col,I,2)+stroke('M-22-12 0 4 22-12m-45 25 14-12m31 12L9 1',I,1.7));
  const book = (x,y,s=1,col=R) => place(x,y,s,solid('M-23-13q12-4 23 3q11-7 23-3v25q-13-4-23 1q-11-5-23-1Z',col)+stroke('M0-10v23m-17-19 10 2m14 0 10-2',P,1.8));
  const chair = (x,y,s=1,col=B) => place(x,y,s,stroke('M-12-25l3 27m22-3 3 18m-23-18-2 18',I,3)+rect(-16,-28,25,15,col,I,2)+solid('M-10-4H13l7 7H-7Z',col));
  const umbrella = (x,y,s=1,col=B) => place(x,y,s,stroke('M0-29v50q0 10-7 10q-6-1-5-7',I,3)+solid('M-27-6Q-23-24 0-27Q20-25 27-6q-8-5-13 1q-8-5-14 1q-6-6-13-1q-7-5-14-1Z',col)+stroke('M0-25q-9 7-13 20m13-20q10 8 14 20',M,1.6));
  const cloud = (x,y,s=1,col=B) => place(x,y,s,solid('M-25 4q-3-10 9-13q3-15 18-11q9 1 11 10q12-3 15 6q10 1 8 8q-3 8-16 6h-34q-9-1-11-6Z',col,I,2.2));
  const desk = (x,y,w) => solid('M'+x+' '+y+'h'+w+'l-7 8H'+(x+3)+'Z',D)+line(x+8,y+8,x+6,y+25,I,3)+line(x+w-10,y+8,x+w-9,y+25,I,3);
  function face(hair, mood) {
    let f=solid('M-16-9q1-15 16-15q17 0 18 15l-1 12q-1 10-12 15q-8 3-15-4q-7-6-6-15Z',S);
    f+=oval(-15,0,3,4,S,I,1.4);
    if(hair==='bun') f+=circ(-15,-20,7,I,I,2)+solid('M-16-6q-5-21 13-21q20-1 22 17q-12 1-17-9q-6 10-18 13Z',I);
    else if(hair==='cap') f+=solid('M-18-9q0-19 15-19q14 0 18 14l10 3q-13 6-29 1l-15 4Z',M)+stroke('M-13-14q12-4 23 0',P,1.5);
    else if(hair==='elder') f+=solid('M-16-2q-7-19 5-20q1 6 6 4q13-5 21 4l1 7q-7-4-13-5q-8 6-18 3Z','#d5d2be')+stroke('M-11 6l4 1m14-1 5-1',M,1.2);
    else if(hair==='bob') f+=solid('M-17 7q-5-16-1-22q4-12 18-12q17-1 20 16l-1 18-5-3 1-15q-11 1-18-7q-3 5-9 9l1 17Z',I);
    else f+=solid('M-17-5q-4-11 2-17l3 4 3-8 4 4q14-7 22 3l3 8q-9 3-13-1l-2 4-7-5q-6 7-15 8Z',I);
    if(mood==='glad') f+=stroke('M-8-1q3-4 6-1m5 0q3-4 6-1m-11 9q4 5 9 0',I,1.7);
    else if(mood==='cross') f+=stroke('M-10-5l8 3m5 0 8-4m-11 16q4-5 9-1',I,2.1)+dot(-5,1,1.7)+dot(7,1,1.7);
    else if(mood==='oops') f+=dot(-5,-1,2)+dot(7,-1,2)+oval(2,9,3.3,3.8,R,I,1.4)+stroke('M-11-6l6-3m10 0 5 2',I,1.4);
    else if(mood==='low') f+=stroke('M-10-2l7 3m6-1 7-3m-10 13q4-3 8 0',I,1.7);
    else f+=dot(-5,-1,1.7)+dot(7,-1,1.7)+stroke('M0 8q4 2 8-1',I,1.5);
    return f;
  }
  function person(x,y,s,o={}) {
    const {hair='short',mood='calm',coat=M,flip=false,tilt=0,head=0,sit=false,left='M-10-49l-8 17 5 12',right='M12-49l8 15-3 14',lower='normal'}=o;
    const legs=sit?stroke('M-7-22l-12 7-4 14m32-21 18 10 3 12',I,7)+stroke('M-24 0h-7m60 0h8',I,4):
      lower==='step'?stroke('M-6-25l-6 13-15 11m33-24 11 8 10 15',I,6)+stroke('M-27 0h-7m60-1 8 2',I,4):stroke('M-6-23l-2 21m15-21 4 21',I,6)+stroke('M-8 0h-8m27 0 8 1',I,4);
    const upper=solid('M-8-52q8-4 17 0l8 9-4 22q-14 4-26 0l-2-22Z',coat)+solid('M-5-52l5 7 5-7',P,I,1.5)+stroke('M-9-24l13 0',P,1.3)+hand(left)+hand(right)+g('translate(0 -69) rotate('+head+')',face(hair,mood));
    return place(x,y,s,legs+g('rotate('+tilt+' 0 -24)',upper),flip);
  }
  const paws = (x,y,s=1,fl=false,col='#c6a47b') => place(x,y,s,solid('M-15 1q-4-8-9-7q-1 5 8 10q0 11 12 13h10l7-11q7 1 11-2l3-6-5-2-8 1q-2-13-10-10l-4 7q-8-2-15 7Z',col)+stroke('M-9 15l-3 8m16-9 4 9m9-23q-1 5-6 7',I,2.4)+dot(18,-1,1.5),fl);
  function tableCup(x,y,s=1){return cup(x,y,s,'#d4ba80')+steam(x-1,y-17*s,s*.7);}
  function market(){return rect(15,43,260,9,D,I,1)+seq(9,i=>solid('M'+(15+i*29)+' 50h29l4 18q-14 8-29 0Z',i%2?F:R,I,1.3))+line(21,68,21,157,M,2)+line(269,68,269,159,M,2);}
  const scenes = {
    '01':()=>market()+person(45,164,.77,{hair:'cap',mood:'glad',coat:G,right:'M10-48l10-7 3-15'})+person(99,175,.85,{hair:'elder',mood:'glad',coat:B,right:'M10-47l10-8 3-10'})+person(242,167,.82,{hair:'bob',coat:R,left:'M-11-47l-11-8-4-10'})+person(165,209,1.25,{hair:'bun',mood:'glad',left:'M-10-48l-15-9-7-18',right:'M12-48l16-4 12-10'})+desk(126,190,84)+cup(177,185,.75)+floor(216),
    '02':()=>stroke('M13 174q113-28 259-16m-254 30q121-33 255-20',M,2)+seq(7,i=>line(40+i*34,171-i%3,30+i*34,177-i%3,D,2))+solid('M182 139l35-24 42 1 12 11v12Z',B)+rect(225,119,27,8,P,I,1)+person(101,197,1.32,{hair:'bob',mood:'glad',tilt:10,head:-5,left:'M-11-49l-14-7-2-5',right:'M12-50l13-13 9-2'})+solid('M71 143l-15-19 12 4 5-11 6 12 9-3-12 19Z',R)+stroke('M59 204l17-5m27-3 10-5',G,2.2)+floor(211),
    '03':()=>market()+person(94,198,1.28,{hair:'bun',mood:'oops',coat:R,left:'M-11-47l-17 3-16-12',right:'M12-49l18 6 18-15'})+stroke('M37 133l12 8m72-3 23-18',I,3)+oval(36,132,6,4,M)+oval(146,118,7,5,M)+solid('M188 168q-1-19 13-27l-4-20 13 11 8-10 6 15q16 9 12 29Z',G)+dot(206,144,2)+dot(220,145,2)+stroke('M205 151q7 5 13 0m-19 5-16-8-11 2',I,2.4)+solid('M164 146l18-3 8 15-18 3Z',P)+desk(18,175,250)+seq(3,i=>rect(42+i*24,166-i*3,28,7,B,I,2)),
    '04':()=>person(76,194,1.32,{hair:'bob',mood:'oops',coat:G,right:'M12-49l15-12 6-7'})+person(223,196,1.2,{hair:'elder',coat:M,left:'M-12-49l-18-2-21-11'})+solid('M116 128l16-18 15 5 24-27-5 25 19 5-28 7-13 13Z',P,I,2.5)+stroke('M132 110l12 28 4-23m-4 23 20-25',M,1.7)+shine(110,89,.8)+desk(34,195,220),
    '05':()=>floor()+person(132,176,1.13,{hair:'cap',mood:'oops',coat:B,tilt:-9,left:'M-11-49l-15 13-11-2',right:'M12-49l15 14 7-2'})+stroke('M101 132q-20 34-48 39m50-36q-9 38-1 53m66-56q26 14 57 7m-60-2q3 33 42 56',R,1.8)+paws(50,167,.78,true)+paws(103,187,.75,true,G)+paws(226,141,.8,false,B)+paws(210,192,.9)+wind(184,116,.55),
    '06':()=>rect(29,59,63,55,F,I,3)+seq(3,i=>solid('M'+(36+i*15)+' 99q-2-17 8-24q7-2 6 7l-9 19Z',G,I,1.2))+person(224,184,.9,{hair:'cap',coat:B,flip:true})+person(113,201,1.23,{hair:'bun',mood:'cross',coat:R,right:'M12-49l9 12-8 12'})+person(171,188,1.02,{hair:'short',lower:'step',tilt:-9,coat:G,flip:true})+solid('M74 163h33l-5 17H80Z',G)+stroke('M78 163q11-22 25 0',I,2)+stroke('M163 199l-11 0m18 6-10 1',M,2)+floor(208),
    '07':()=>roundClock(195,62,27)+stroke('M232 43v136m-11-134h28',M,2)+person(98,200,1.3,{hair:'short',mood:'low',head:15,tilt:7,coat:B,left:'M-10-49l-8 12 5 10',right:'M12-48l12-11-3-13'})+person(202,187,1.04,{hair:'bob',mood:'calm',coat:G,left:'M-11-49l-11-14 10-23'})+stroke('M84 201l-10 6 5 2m10-6 3 5 5-3',R,1.5)+floor(212),
    '08':()=>windowPane(194,48,63,84)+person(223,124,.48,{hair:'short',coat:B})+person(96,199,1.22,{hair:'bob',mood:'calm',right:'M12-49l16 8 17-6',left:'M-12-47l4 12 15-3'})+person(175,199,1.2,{hair:'bun',mood:'calm',coat:R,left:'M-10-47l-7-5 12-14',right:'M12-48l8 15-7 6'})+box(136,150,.66,G)+floor(208),
    '09':()=>solid('M21 165l112-21 124 14-98 41Z',F,M,2)+solid('M32 135l53-8 15 36-50 9Z',R)+stroke('M36 137l39 11 9-19m-26 26 25-4',P,1.9)+seq(3,i=>oval(105+i*13,179+i%2*4,6,3,G,I,1.3))+solid('M150 138h91l-15 42h-61Z',B)+stroke('M161 141q12-39 41-39q20 0 28 36m-64 12 61-1m-58 10 52 0',I,2)+solid('M168 136l2-26q8-9 14 0l2 28',G)+solid('M190 136l15-26 14 5-9 25',R)+solid('M216 137l4-19 11 1 2 18',M)+stroke('M70 111q-2-7 1-13m8 15 10-8',G,2.3),
    '10':()=>windowPane(22,41,65,46)+person(77,188,1.17,{hair:'elder',mood:'glad',coat:M,sit:true,right:'M12-49l18 4 11-7'})+person(209,190,1.19,{hair:'bun',mood:'glad',coat:R,sit:true,flip:true,right:'M12-49l14 0 8-7'})+desk(103,179,81)+tableCup(124,169,.65)+cup(159,173,.6)+oval(144,168,10,4,G,I,1.2)+floor(204),
    '11':()=>desk(163,133,89)+bowl(205,119,1.2,G)+g('translate(228 123)',solid('M-4 2l-4 13 7-3 5 5 1-14',R)+circ(0,0,6,G,I,1.5))+person(100,204,1.32,{hair:'short',mood:'low',head:17,tilt:10,coat:B,left:'M-12-47l-2 18 4 8',right:'M12-48l13 12-3 11'})+bowl(141,182,.8,M)+stroke('M40 211h196',D,2),
    '12':()=>person(88,196,1.22,{hair:'cap',mood:'glad',coat:G,left:'M-11-49l-14 3-8-11',right:'M12-49l15 5 15-12'})+person(223,186,1.03,{hair:'bun',mood:'low',coat:M,left:'M-12-48l-9 12-14-2'})+desk(16,182,157)+seq(4,i=>bowl(47,176-i*5,.65,B))+stroke('M181 149h69q-4 4-10 5h-51Z',I,2)+bowl(210,142,.6,G)+shine(138,113,.58)+floor(210),
    '13':()=>rect(20,143,135,49,B,I,9)+rect(28,126,115,29,'#d7dfd0',M,7)+person(91,188,1.08,{hair:'bob',mood:'low',coat:G,sit:true,tilt:-13,head:12,left:'M-12-49l-7 15 11 7'})+bag(164,186,1.12,R)+stroke('M155 160q10 5 20 0',P,2)+rect(213,66,46,96,F,M,2)+person(238,155,.79,{hair:'cap',coat:M,right:'M12-49l12-8 3-13'})+solid('M187 190l9-2 3 8 10 0 3 6h-26Z',I)+floor(209),
    '14':()=>person(90,192,1.35,{hair:'bob',mood:'calm',coat:M,tilt:9,right:'M12-49l18 10 20-3'})+desk(42,190,202)+solid('M123 117l49-14 25 57-58 13Z',P)+solid('M131 114l54-9 15 59-56 11Z',F)+stroke('M142 128l35-6m-31 16 29-5m-26 15 30-7',M,1.6)+stroke('M181 94q12 5 17 16',G,2)+tableCup(219,177,.72)+floor(214),
    '15':()=>person(86,198,1.3,{hair:'short',mood:'low',coat:B,tilt:20,head:9,right:'M12-48l15 6 14 0'})+person(210,194,1.22,{hair:'elder',mood:'glad',coat:R,left:'M-12-49l-15 6-10-4'})+g('rotate(12 155 157)',stroke('M153 119v62q0 8 7 5',I,3)+solid('M153 121l-10 47 19 0Z',M)+stroke('M152 137l-3 26',P,1.5))+floor(211),
    '16':()=>rect(26,63,236,13,D,M,2)+seq(12,i=>rect(34+i*18,42-(i%3)*3,10,20+(i%3)*3,[B,G,F][i%3],M,1))+person(70,202,1.12,{hair:'cap',mood:'glad',coat:M,right:'M12-49l21-3 16-6'})+person(219,200,1.12,{hair:'bob',mood:'glad',coat:R,flip:true,right:'M12-49l21-3 16-6'})+book(144,144,1.04,R)+desk(99,178,99)+shine(145,109,.74)+floor(211),
    '17':()=>person(88,198,1.25,{hair:'short',mood:'oops',coat:R,right:'M12-48l4-11-11-7'})+person(217,200,1.07,{hair:'bob',mood:'oops',coat:B,left:'M-12-48l-10-7 0-7'})+solid('M117 65q7-13 28-13q34 0 38 17q3 18-25 20l-24 0-16 8 4-13q-10-8-5-19Z',F,M,1.8)+solid('M132 73h32v8h-32Z',R,I,1.4)+seq(3,i=>line(137+i*9,73,137+i*9,66,G,2))+box(28,173,.68,B)+floor(211),
    '18':()=>person(145,201,1.23,{hair:'bun',mood:'oops',coat:M,left:'M-12-48l-13-4-3-13',right:'M12-49l20 4 12-10'})+rect(97,96,10,23,R,I,3)+desk(22,184,244)+solid('M46 173q1-14 13-14q14 0 16 14Z',G)+line(45,174,75,174,I,2)+bag(222,169,.85,R)+rect(88,161,34,14,P,M,2)+wind(23,98,.55)+roundClock(215,62,17),
    '19':()=>person(92,198,1.32,{hair:'bob',mood:'glad',coat:G,right:'M12-49l-1 10-11-5',left:'M-12-49l-9 11-3 2'})+person(215,189,1.02,{hair:'cap',mood:'calm',coat:M,left:'M-12-49l-18 5-20-6'})+bag(155,147,.69,R)+stroke('M56 115q-7-4-13 0m10 6-11 3',M,1.8)+shine(155,115,.7)+floor(210),
    '20':()=>person(97,199,1.28,{hair:'bun',mood:'calm',coat:B,tilt:8,right:'M12-48l18 16 20-7',left:'M-12-48l12 17 16 2'})+oval(155,170,41,9,D)+solid('M136 165q-5-8 2-17q5-8 0-16q15-6 30 0q-5 8 0 16q7 10-2 17Z',R)+oval(153,132,15,3,F,I,1.5)+stroke('M132 180q26 7 49-1',M,2)+desk(120,186,92)+bowl(234,156,.55,B)+floor(214),
    '21':()=>person(80,203,1.25,{hair:'cap',mood:'glad',coat:M,right:'M12-49l18 8 13-4',left:'M-12-49l8 13 22 1'})+person(214,202,1.21,{hair:'bob',mood:'glad',coat:R,flip:true,right:'M12-49l14 11 19-5',left:'M-12-47l7 16 18-1'})+box(146,154,.96,G)+floor(212),
  };
  function gardenDoor(push) {
    const setting=rect(27,57,234,153,'#e8edde',M,5)+solid('M22 209l71-37h111l63 37Z',F,M,1.6)+rect(86,57,108,149,D,I,2)+rect(93,64,92,135,'#6e8f85',I,1)
      +stroke('M98 180q26-17 63-8m-55 17q39-10 71-4',B,1.8)+solid('M94 64l66 15v111l-66 11Z','#d6ac75',I,3)
      +stroke('M101 75l49 11v92l-49 11Zm8 5v105m31-98v88',M,1.5)+dot(148,137,3.4,R)
      +stroke('M27 125h56m114 3h64m-218-4v78m20-78v76m153-71v74m25-73v69',M,2)
      +solid('M213 78q16-12 28-5q-9 15-28 5Z',B,M,1.6)+floor(216);
    if(push)return setting+person(190,207,1.17,{hair:'bun',mood:'calm',coat:R,flip:true,tilt:8,right:'M12-49l14-8 13-7',left:'M-12-49l0 16 7 6'})+stroke('M145 128l-6-4m7 8-7-1',G,1.8);
    return setting+wind(40,119,.99)+wind(108,149,.68)+solid('M166 119q9-9 16-5q-2 9-16 5Z',G,M,1.4)+solid('M65 152q5-11 12-11q2 8-12 11Z',G,M,1.3);
  }
  const finalScenes = {
    '22':()=>gardenDoor(false),
    '23':()=>gardenDoor(true),
    '24':()=>solid('M12 68l53-26 21 10-54 26Z',R)+stroke('M21 77v108',M,2)+seq(17,i=>{const x=68+(i*49)%194,y=49+(i*31)%100;return line(x,y,x-5,y+12,B,1.8);})+person(160,192,1.16,{hair:'short',mood:'oops',coat:M,tilt:-12,left:'M-12-49l-8 9-15 0',right:'M13-49l5 13-15 5'})+solid('M113 150l31-4 15 28-39 3Z',G,I,2)+solid('M107 155q6-20 34-22l18 19-6 5-13-6-21 9Z',R)+circ(77,184,26,'none',I,2.7)+circ(198,184,26,'none',I,2.7)+stroke('M78 184l28-39 38 38H79m65 0 31-50 22 51m-28-54h17m-90 12h18',M,3)+oval(129,217,33,3,B,'none'),
    '25':()=>solid('M24 155q43-29 78-17q58 15 77 4q50-15 82 4v31H24Z','#dae2cb','none')+stroke('M46 102v47m-12-50q-13-20 7-29q17-16 29 3q15 19-7 26Z',M,2.5)+rect(55,132,101,13,R,I,3)+rect(50,153,109,10,R,I,2)+stroke('M61 163l-3 24m87-25 4 25',I,3)+person(101,181,.93,{hair:'elder',mood:'glad',sit:true,coat:G})+person(203,198,.9,{hair:'bob',coat:M,sit:true,right:'M12-49l15 12 4 3'})+book(220,177,.59,B)+line(223,171,232,157,I,2)+floor(211),
    '26':()=>rect(29,57,68,107,F,I,2)+dot(84,111,3,M)+windowPane(197,44,57,49)+circ(234,60,7,G,G,1)+bag(149,160,1.52,M)+rect(89,178,46,16,P,I,1)+stroke('M95 184l18 0m2-4v10',R,1.4)+rect(187,123,16,49,B,I,4)+rect(190,117,10,8,M,I,1)+solid('M44 191q2-17 12-16l7 9 13 1q9 4 2 9l-34 1Z',R)+solid('M73 202q1-13 12-14l8 6 11 1q9 5 2 8l-33 1Z',G)+roundClock(56,81,13)+floor(212),
    '27':()=>windowPane(35,42,89,68)+solid('M80 47l31 9v43l-31 7Z',P,M,1.8)+stroke('M84 55l20 5v31l-20 6Z',M,1.4)+seq(3,i=>chair(89+i*51,132,.65,B))+solid('M64 144l127-13 51 33-147 20Z',D,I,2.7)+stroke('M84 167l-1 36m136-36 4 24m-34-56 1 17',I,3)+seq(3,i=>cup(96+i*43,147-i*3,.44,M))+seq(2,i=>chair(130+i*60,190,.65,B))+floor(215),
    '28':()=>solid('M24 160h112l12 39H14Z','#d8c19a')+rect(187,48,61,112,F,M,1)+rect(194,54,47,99,P,M,1)+dot(230,108,2.3,R)+person(93,194,1.14,{hair:'bun',mood:'calm',coat:M,tilt:25,head:7,right:'M10-49l17 8 17-6',left:'M-11-49l8 16 12 1'})+person(203,201,1.32,{hair:'bob',mood:'calm',coat:R,left:'M-12-47l-7 17 3 10'})+bag(170,188,.69,G)+floor(212),
    '29':()=>rect(193,69,50,119,R,I,4)+rect(190,64,56,12,R,I,2)+rect(201,87,32,8,I,I,1)+stroke('M216 190v17m-10 0h20',I,3)+g('rotate(-10 109 157)',envelope(112,160,1.55,B))+solid('M68 144l-4-39 59-7 8 39-28 16Z',P)+solid('M88 126q-11-8-6-15q7-5 12 3q3-9 10-6q9 4 2 13l-11 9Z',R,M,1.4)+hand('M43 177l15-18 14-7')+stroke('M68 103l-4-8m12 7v-9',G,2)+floor(212),
    '30':()=>stroke('M20 92l38-25 37 25m-69 0v46h57V92m-35 45v-23h14v23',M,2)+person(112,202,1.46,{hair:'bun',mood:'glad',coat:M,right:'M12-49l14 13 11 12'})+person(179,203,.95,{hair:'bob',mood:'glad',coat:R,left:'M-12-48l-17-8-5-8',right:'M12-50l13-9 8-5'})+bag(165,164,.46,G)+solid('M195 135q0-9 7-10q0-8 6-8q5 0 7 5l8 3-8 2q-3 10-14 8l-7 1Z',B,I,1.8)+dot(211,122,1)+floor(214),
    '31':()=>windowPane(30,48,55,51)+solid('M38 56h17q-8 11-4 23q-16-4-13-23Z','#879f9e','none')+person(151,190,1.32,{hair:'short',mood:'calm',coat:M,tilt:8,head:8,right:'M12-48l17 15 14-3',left:'M-12-48l-4 17 11 5'})+desk(61,180,177)+book(146,169,.96,F)+stroke('M173 163l12-16',I,2)+solid('M202 145l8-18h19l12 18Z',G)+stroke('M220 146v24m-11 2h23',I,2.7)+stroke('M206 147l-8 9m34-7 7 9',G,1.5)+floor(211),
    '32':()=>g('rotate(-7 139 146)',rect(45,101,199,93,P,I,3)+line(146,111,146,185,B,1.6)+stroke('M60 174q30-31 66 0m-52-6 20-17 10 7 9-10 12 15',M,2)+seq(3,i=>line(157,148+i*8,211-i*4,148+i*8,D,1.5)))+g('rotate(7 204 108)',rect(187,86,36,43,R,I,1)+seq(6,i=>circ(188+i*7,86,2,P,P,0))+seq(6,i=>circ(188+i*7,129,2,P,P,0))+seq(5,i=>circ(187,91+i*8,2,P,P,0))+seq(5,i=>circ(223,91+i*8,2,P,P,0))+seq(5,i=>g('rotate('+i*72+' 205 107)',oval(205,101,4,6,F,'none',0)))+dot(205,107,2,G))+hand('M256 61q-11 10-22 21l-19 10')+shine(179,77,.52)+floor(211),
    '33':()=>solid('M24 75l83-23 80 13-75 20Z',F,M,2)+line(29,75,28,192,M,2)+seq(8,i=>{let x=160+(i*23)%112;let y=51+(i*19)%58;return line(x,y,x-4,y+9,B,1.6);})+umbrella(71,103,.93,M)+person(92,202,1.09,{hair:'bob',mood:'glad',coat:R,right:'M12-49l20-1 16-2',left:'M-10-49l-12-7-2-21'})+person(211,202,1.08,{hair:'cap',mood:'calm',coat:M,flip:true,right:'M12-48l17-4 17 4'})+umbrella(152,130,.82,'#dfebe4')+floor(213),
    '34':()=>windowPane(23,44,130,101)+cloud(85,90,1.09,'#93a8aa')+seq(4,i=>line(56+i*19,105,51+i*19,116,M,1.7))+person(92,207,1.08,{hair:'bun',mood:'calm',coat:B,flip:true,right:'M12-49l13-16 2-10'})+person(195,194,1.09,{hair:'bob',mood:'calm',coat:G,right:'M12-48l14-8-6-14'})+rect(207,143,49,32,R,I,3)+line(212,143,233,116,I,2)+circ(240,160,8,F,I,1.4)+seq(3,i=>line(213,154+i*4,224,154+i*4,F,1.4))+stroke('M202 139q-10-3-12-11m16 5q-10-5-10-14',M,1.7)+desk(190,178,76)+floor(213),
    '35':()=>person(122,178,1.34,{hair:'short',mood:'oops',coat:R,tilt:7,right:'M12-49l22 5 9-10',left:'M-12-49l-7 12 10 8'})+stroke('M170 136q23 17 15 40',G,1.8,'none','4 5')+solid('M122 198l3-14 10 5 5-7 5 15-11 8Z',B)+solid('M162 195l8-11 7 6 12-6q3 18-12 21Z',B)+stroke('M186 188q10-6 12 0q0 6-13 10',I,2)+solid('M151 210l5-6 5 5Z',F)+stroke('M110 193l-8-5m85 16 10 1',G,1.7)+floor(216),
    '36':()=>windowPane(168,42,90,67)+seq(6,i=>dot(178+(i*29)%71,54+(i*19)%42,2,P))+roundClock(58,71,20)+person(90,197,1.2,{hair:'cap',mood:'glad',coat:M,sit:true,right:'M12-49l12 5 11-8'})+person(212,203,1.07,{hair:'bob',mood:'calm',coat:R,sit:true,tilt:-6})+desk(94,181,109)+bowl(148,166,1.09,R)+steam(143,153,1.2)+line(115,148,140,159,I,1.7)+line(117,145,142,156,I,1.7)+floor(212)
  };
  const paintings=Object.assign(scenes,finalScenes);
  K.liteScene = function liteScene(a) {
    const raw=a && String(a.id), found=raw && raw.match(/(\d{1,2})$/);
    if(!found) return '';
    const id=found[1].padStart(2,'0'), draw=paintings[id];
    if(!draw) return '';
    const title=[a.title,a.term].filter(Boolean).join(' · ')||'语义情境线稿';
    return svg('lite-'+raw,title,paper+draw());
  };
})();
