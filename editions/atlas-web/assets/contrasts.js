'use strict';
(()=>{
const K=window.Kotoba,{svg,text,path,line,circ,rect,dot,arrow,person,marker,book,page,ink,red,green,gold,cream,pale}=K.vector;
const arrowLine=(y,a,b,col)=>arrow(a,y,b,y,col);
const gate=(x,y)=>path('M'+(x-5)+' '+(y-26)+'h9v48h-9z',green,2,pale);
const clock=(x,y,r=17)=>circ(x,y,r,cream,green)+path('M'+x+' '+(y-r+5)+'v'+(r-5)+'l9 4',green,2);
const eye=(x,y)=>path('M'+(x-22)+' '+y+'q22-26 44 0-22 25-44 0z',green,2,cream)+circ(x,y,6,green);
const speech=(x,y)=>path('M'+x+' '+y+'h37v23h-20l-9 8v-8h-8z',gold,2,cream);
const check=(x,y)=>path('m'+x+' '+y+' 8 9 19-21',green,4);
const cross=(x,y)=>path('m'+x+' '+y+' 17 17m-17 0 17-17',red,3);
const chart=(x,y,heights,cl)=>heights.map((h,i)=>rect(x+i*14,y-h,9,h,cl,'none',2)).join('');
const sparkle=(x,y)=>path('m'+x+' '+(y-12)+' 3 9 9 3-9 3-3 9-3-9-9-3 9-3z',gold,2,'#f2d192');
const note=(x,y,str,col)=>text(x,y,str,'middle',col,16);
const sketches=[
 [y=>person(35,y)+arrowLine(y,58,100,red)+page(113,y-22,26,38)+clock(206,y),'行动在先',y=>page(51,y-20,31,38)+arrowLine(y,100,159,green)+eye(209,y),'留下的安排'],
 [y=>rect(26,y-8,186,17,'#d2dbc5')+gate(211,y)+arrowLine(y,46,177,red),'状态未变',y=>line(27,y,225,y)+gate(40,y)+gate(221,y)+dot(148,y),'时段内一点'],
 [y=>clock(54,y)+arrowLine(y,90,167,red)+gate(200,y),'主动抓机会',y=>chart(45,y+17,[7,12,20,27,34],green)+clock(203,y),'渐渐改变'],
 [y=>page(39,y-20,31,39)+arrowLine(y,81,141,gold)+clock(187,y),'先有根据',y=>eye(53,y)+arrowLine(y,85,142,green)+check(183,y),'原来如此'],
 [y=>eye(57,y)+path('M126 '+y+'q19-33 46-12 18-10 28 9',green),'眼前征兆',y=>speech(32,y-10)+arrowLine(y,87,145,gold)+person(194,y),'听来的话'],
 [y=>eye(52,y)+dot(118,y)+arrowLine(y,135,202,green),'观察后推断',y=>speech(35,y-14)+path('M93 '+y+'q19-18 38 0t38 0',gold)+person(206,y),'线索或传言'],
 [y=>person(64,y)+sparkle(107,y-10)+check(171,y),'符合特质',y=>person(62,y)+speech(124,y-17)+path('M177 '+y+'h32',gold,2,'none','4 5'),'据线索推测'],
 [y=>circ(52,y,18,cream,green)+path('M109 '+(y-6)+'h26m-26 12h26',gold,3)+circ(187,y,18,pale,green),'形象相仿',y=>eye(61,y)+arrowLine(y,100,148,red)+dot(180,y),'据迹象推想'],
 [y=>rect(64,y-20,37,43,pale,green)+path('m65 '+(y-19)+' 23 7v28l-23 6z',gold)+path('M23 '+y+'q13-9 26 0',green),'拍物的变化',y=>person(46,y)+arrowLine(y,70,127,red)+rect(149,y-22,34,45,cream,green),'拍人的动作'],
 [y=>clock(48,y)+line(94,y,209,y,green,7),'正在或持续',y=>page(45,y-19,27,37)+arrowLine(y,94,147,gold)+eye(198,y),'安排已落实'],
 [y=>rect(48,y-10,59,18,pale,green)+path('m51 '+(y-7)+' 13 13 12-11 12 10 15-12',red)+gate(178,y),'客观上难做',y=>person(54,y,red)+path('M108 '+y+'q16-30 31 0t30 0',gold),'身体或心里难受'],
 [y=>person(42,y)+arrowLine(y,69,138,green)+check(175,y),'动作容易',y=>path('M46 '+(y-18)+'h41l15 15-15 18H46z',green,2,pale)+dot(80,y)+arrow(145,y-17,187,y+9,red),'价格便宜'],
 [y=>dot(52,y)+arrowLine(y,72,145,red)+cross(174,y-9),'不利结果',y=>dot(52,y)+arrowLine(y,72,145,green)+check(174,y),'有利结果'],
 [y=>person(44,y)+arrowLine(y,70,140,gold)+check(171,y),'具体帮助',y=>person(49,y)+speech(90,y-18)+person(183,y),'寒暄致谢'],
 [y=>[46,82,116,148,185].map((x,i)=>circ(x,y,8,i===2?cream:red,i===2?green:red)).join(''),'反复倾向',y=>chart(60,y+17,[8,9,10,12,16,19,22,26],gold),'略有征兆'],
 [y=>rect(45,y-20,132,40,cream,green)+[57,84,103,123,159].map((x,i)=>cross(x,y-9+i%2*3)).join(''),'遍布不悦之物',y=>rect(45,y-20,132,40,cream,green)+[51,70,92,115,137,154,170].map((x,i)=>circ(x,y+i%2*7-4,7,gold,gold)).join(''),'附在表面的物质'],
 [y=>chart(41,y+18,[5,9,15,21,30],green)+arrowLine(y,127,175,green)+check(189,y),'能力发生变化',y=>clock(52,y)+path('M98 '+y+'q12-19 24 0t24 0 24 0',gold)+person(208,y),'刻意养成习惯'],
 [y=>person(49,y)+arrowLine(y,77,137,red)+check(174,y),'本人决定',y=>person(44,y)+person(83,y)+page(139,y-20,34,39)+check(192,y),'集体或既定安排'],
 [y=>clock(49,y)+arrowLine(y,82,160,red)+dot(186,y),'决定今后做',y=>dot(48,y)+arrow(171,y,87,y,gold)+speech(176,y-15),'当作已经做过'],
 [y=>rect(40,y-10,134,22,pale)+rect(40,y-10,39,22,red)+cross(174,y-11),'除这项外全否定',y=>rect(40,y-10,134,22,pale)+rect(40,y-10,39,22,green)+gate(80,y),'单纯限定'],
 [y=>circ(65,y,21,pale,green)+dot(65,y)+gate(114,y),'仅限某项',y=>chart(42,y+19,[10,17,23,30,36,40],green)+gate(157,y),'达到能力极限'],
 [y=>line(37,y,183,y,green,7)+gate(186,y),'持续到终点',y=>line(37,y,183,y,gold,2)+dot(123,y)+gate(186,y),'截止前完成'],
 [y=>arrowLine(y,44,173,green)+gate(183,y),'时间或空间终点',y=>[42,76,109,143,180].map((x,i)=>circ(x,y,8,i===4?red:pale,green)).join(''),'连极端项也包括'],
 [y=>dot(52,y)+arrowLine(y,80,152,red)+cross(177,y-8),'追溯为何发生',y=>person(45,y)+arrowLine(y,74,140,green)+circ(180,y,18,cream,red)+dot(180,y),'行动指向目标'],
 [y=>person(49,y)+arrowLine(y,76,154,red)+dot(186,y),'实现有意动作',y=>gate(53,y)+arrowLine(y,75,149,green)+sparkle(184,y),'让状态能够实现'],
 [y=>person(47,y)+arrow(80,y,204,y-14,green)+dot(206,y-14),'离开立足点',y=>person(47,y)+arrow(205,y+11,80,y,red)+dot(207,y+11),'接近立足点'],
 [y=>gate(53,y)+cross(108,y-9)+cross(158,y-9),'断定不可能',y=>rect(42,y-20,151,40,cream,green)+circ(87,y,10,pale,green)+cross(144,y-8),'否定一种解释'],
 [y=>path('M35 '+(y+12)+'l51-23 52 23 52-24',green,3)+clock(211,y),'客观的反差',y=>person(48,y,red)+speech(88,y-18)+cross(166,y-8),'带有指责'],
 [y=>person(51,y)+eye(104,y)+page(168,y-18,27,35),'从某人角度评价',y=>person(49,y)+arrowLine(y,78,146,red)+person(180,y),'态度所向的对象'],
 [y=>gate(62,y)+arrow(100,y,177,y-18,red)+dot(179,y-18),'相对身份超出预期',y=>chart(41,y+17,[24,24,24,24,24],gold)+dot(166,y-17),'与比例或基准不称'],
 [y=>clock(52,y)+arrowLine(y,82,153,gold)+dot(184,y),'动作即将开始',y=>eye(56,y)+sparkle(130,y)+check(185,y),'外表显出性质'],
 [y=>book(36,y-16)+path('M101 '+(y-5)+'h30m-30 11h30',gold)+book(160,y-16),'相似的事物',y=>person(46,y)+path('M91 '+y+'q33-25 66 0',green)+arrowLine(y,159,207,red),'用相似方式行动'],
 [y=>person(46,y)+arrowLine(y,74,131,red)+gate(139,y)+gate(152,y),'想做却受阻',y=>person(46,y)+cross(105,y-8)+dot(172,y),'只陈述做不到'],
 [y=>rect(43,y-22,119,43,pale,green)+dot(100,y)+text(198,y+5,'に'),'静止的落点',y=>rect(43,y-22,119,43,pale,green)+person(79,y)+arrowLine(y,104,143,red)+text(198,y+5,'で'),'动作的舞台']
];
K.contrastFig=c=>{const n=Number(String(c.id).split('-').pop())-1,a=sketches[n];if(n===34){const frame=(y,inside,label,col)=>rect(8,y,272,72,cream,col,10)+rect(22,y+11,67,46,pale,col,3)+line(56,y+12,56,y+56,col,2)+inside+text(178,y+43,label,'middle',col,16);const y1=11,y2=88,y3=165;return svg(c.id,c.title,frame(y1,path('M27 44q4-14 13-8 6-15 18-5 11-6 19 9z',green,2,pale),'外观：眼看要下雨',green)+frame(y2,path('M38 105q-14 19-3 19 10 0 3-19zm28 12q-14 17-3 17 10 0 3-17z',green,2,pale),'痕迹：窗台已经湿了',gold)+frame(y3,person(43,203)+speech(61,179),'传闻：邻居刚说过',red))}if(!a)return '';return svg(c.id,c.title,rect(8,9,272,107,cream,green,12)+rect(8,131,272,107,cream,gold,12)+a[0](52)+note(145,99,a[1],green)+a[2](174)+note(145,222,a[3],red))};
})();