'use strict';
(() => {
const K=window.Kotoba={actions:{},views:{},D:null,edition:document.documentElement.dataset.variant};
const $=(s,p=document)=>p.querySelector(s); const $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={full:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',home:'M3 10l9-7 9 7M5 9v11h14V9M9 20v-7h6v7',book:'M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14',list:'M4 6h16M4 12h16M4 18h16',sliders:'M3 6h8m4 0h6M3 12h3m4 0h11M3 18h11m4 0h3M11 3v6M6 9v6m8 0v6',audio:'M3 9h4l5-4v14l-5-4H3zM15 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14',pitch:'M2 16l6-9h8l6 9M7 7h2m6 0h2',arrow:'M4 12h15m-6-6 6 6-6 6',lab:'M8 3h8m-6 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M8 15h8',table:'M3 4h18v16H3zM3 9h18M9 4v16M3 15h18',talk:'M3 4h18v12H9l-5 4v-4H3zM7 8h10m-10 4h6',quiz:'M4 4h15v16H4zM8 9l2 2 4-5m-6 9h7',term:'M5 20V5h14M8 12h9m-5-7v13',wave:'M2 12h3l2-6 4 13 3-15 3 11 2-3h3',compass:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-5-3-2 5-5 2 2-5z',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v6l4 2',moon:'M19 16A8 8 0 0 1 8 5 8.3 8.3 0 1 0 19 16z',search:'M15 15l6 6M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',close:'M5 5l14 14M19 5 5 19',check:'M3 12l6 6L21 5',route:'M3 19h5l3-12h6M6 19h1m10-15 4 3-4 3',layers:'m2 8 10-5 10 5-10 5zM3 12l9 5 9-5M3 16l9 5 9-5',save:'M4 3h13l3 3v15H4zM8 3v6h8V3M8 20v-7h8v7'};
const icon=(name,cls='')=>'<svg class="icon '+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.book)+'"/></svg>';
const termDefs={'体言':'名词、代词一类可以指人、物或概念的词。','用言':'动词和形容词等能变形、能作谓语的词。','連体形':'放在名词前，直接修饰这个名词的活用形式。','连体形':'放在名词前，直接修饰这个名词的活用形式。','未然形':'传统语法里接「ない」等后续成分时用的词干形态。','已然形':'古典语法的活用形式，不等于现代语所有带「ば」的条件。','仮定形':'现代日语里接条件助词「ば」时所用的形态。','格助詞':'跟在名词后面，指明它和谓语是什么关系的小词。','格助词':'跟在名词后面，指明它和谓语是什么关系的小词。','副助词':'给数量、范围或强调程度加一层意思的小词。','副助詞':'给数量、范围或强调程度加一层意思的小词。','連濁':'两个成分组成一个词时，后半开头的清音有时变为浊音。','连浊':'复合词后半的开头有时变浊，但不是逢拼合必变。','平板型':'词内没有下降核，后接助词通常延续高位。','声调核':'东京式词调中，音高从某一拍之后下降，那一拍就是核。','拍':'日语节奏的计时单位；长音、促音和拨音各占一拍。','谓语':'告诉你发生什么、是什么状态的句子核心。','内外圈':'向外人说话时，把自己与所属一方看成一组的表达视角。','熟字训':'整组汉字配一个和语读法，不能总把音一一分给单字。','语域':'同一个意思，因关系和场合不同而选用的说法。'};
const initial=()=>({version:1,prefs:{size:"large",ruby:true,pitch:true,mask:false,night:false,rate:1},tabs:{},done:{},history:[],last:1,placement:0,practice:{items:Object.create(null),terms:Object.create(null)},savedTerms:[]});
let state=initial();
// encodeURIComponent deliberately leaves ! ' ( ) * unescaped. The v3 bookmark payload can be 300 characters before its prefix.
const practiceKey=/^(?:[-\w.%~:]{1,300}|term:(?:words|grammar|kanji):[-\w.%~!*'()]{1,300})$/;
function restoredPractice(o){
 const r={items:Object.create(null),terms:Object.create(null)};
 const safe=(n,max=10000000)=>Number.isInteger(n)&&n>=0?Math.min(n,max):0;
 const source=o.practice?.items;
 for(const [id,old] of Object.entries(source||{})){
  if(!practiceKey.test(id)||!old||!['wrong','correct'].includes(old.status))continue;
  const tries=Math.max(1,safe(old.tries));
  r.items[id]={status:old.status,tries,mistakes:safe(old.mistakes,tries),
    value:Number.isInteger(old.value)?old.value:typeof old.value==='string'?old.value.slice(0,500):'',
    grade:[1,2,3,4].includes(old.grade)&&!(old.status==='wrong'&&old.grade===4)?old.grade:(old.status==='correct'?3:1),
    time:Number.isFinite(old.time)&&old.time>=0?old.time:0};
 }
 const legacy=o.fsrs;
 if(!source){
  const previousWrong=o.wrong ?? o.importedWrong;
  const hasWrongList=previousWrong && typeof previousWrong==='object' && !Array.isArray(previousWrong);
  for(const [id,entry] of Object.entries(legacy?.questions||{})){
   if(!practiceKey.test(id)||!entry||!safe(entry.reps)||![1,2,3,4].includes(entry.lastGrade))continue;
   const grade=entry.lastGrade,tries=safe(entry.reps);
   // V3 lastGrade was editable even after a correct answer. The old objective error list, when present, is the source of truth.
   const isWrong=hasWrongList&&!id.startsWith('term:') ? previousWrong[id]?.stage===0 :
      grade<=(id.startsWith('term:')?2:1);
   r.items[id]={status:isWrong?'wrong':'correct',grade:isWrong&&grade===4?1:grade,
     tries,mistakes:Number(isWrong),value:'',time:0};
  }
  for(const [id,old] of Object.entries(hasWrongList?previousWrong:{})){
   if(!practiceKey.test(id)||!old||!Number.isFinite(old.due)||!Number.isInteger(old.stage))continue;
   const prior=r.items[id],corrected=!!prior&&old.stage>0;
   const grade=prior?.grade ?? (corrected?3:1);
   // A v2 file with only an error list has no per-item answer log: keep its entries available for immediate review.
   r.items[id]={status:corrected?'correct':'wrong',grade:!corrected&&grade===4?1:grade,
     tries:Math.max(corrected?2:1,prior?.tries||0),mistakes:Math.max(1,prior?.mistakes||0),value:'',time:0};
  }
  for(const [id,n] of Object.entries(legacy?.microResponses||{})){
   if(r.items[id]&&Number.isInteger(n)&&n>=0&&n<4)r.items[id].value=n;
  }
 }
 for(const [id,row] of Object.entries(o.practice?.terms||legacy?.bookmarks||{})){
  if(!practiceKey.test(id)||!row||!['words','grammar','kanji'].includes(row.mod)||typeof row.term!=='string'||typeof row.answer!=='string')continue;
  r.terms[id]={id,mod:row.mod,term:row.term.slice(0,85),reading:String(row.reading||'').slice(0,100),
    answer:row.answer.slice(0,700),kind:'term',tag:'收藏词条',ch:safe(row.ch,45),lv:/^N[1-5]$/.test(row.lv)?row.lv:''};
 }
 const c=o.practice?.checkpoint;
 if(c && Array.isArray(c.ids) && c.ids.length>0 && c.ids.length<=12000 &&
    c.ids.every(id=>typeof id==='string'&&practiceKey.test(id)) &&
    Number.isInteger(c.i) && c.i>=0 && c.i<c.ids.length &&
    Array.isArray(c.results) && c.results.length===c.i+Number(c.answered===true) &&
    c.results.every((x,j)=>x&&x.id===c.ids[j]&&typeof x.ok==='boolean')){
   const blocks=Array.isArray(c.blocks)?c.blocks.filter(n=>Number.isInteger(n)&&n>=0&&n<4):[];
   r.checkpoint={ids:c.ids,i:c.i,title:String(c.title||'顺序练习').slice(0,180),scope:String(c.scope||'').slice(0,100),mode:String(c.mode||'').slice(0,30),
     round:typeof c.round==='string'&&/^\d+-\d+$/.test(c.round)?c.round:'',
     answered:c.answered===true,finished:c.finished===true&&c.results.length===c.ids.length,
     blocks:[...new Set(blocks)],typed:typeof c.typed==='string'?c.typed.slice(0,1200):'',
     results:c.results.map(x=>({id:x.id,ok:x.ok,corrected:x.corrected===true,
       value:typeof x.value==='number'?x.value:String(x.value??'').slice(0,1200)}))};
 }
 return r;
}
function normalState(o){
  if(!o||typeof o!=='object'||o.version!==1)throw Error('不是可识别的言の庭学习记录');
  const s=initial(),p=o.prefs||{};for(const k of ['ruby','pitch','mask','night','annotation','dockCollapsed'])if(typeof p[k]==='boolean')s.prefs[k]=p[k];s.prefs.rate=p.rate===.75?.75:1;
  s.prefs.size=['normal','large','larger'].includes(p.size)?p.size:'large';s.last=Math.max(1,Math.min(45,Number(o.last)||1));s.placement=[0,1,4,8,23,24,9,15,17,19].includes(o.placement)?o.placement:0;
  for(let i=1;i<=45;i++){if(o.done?.[i]===true)s.done[i]=true;if([0,1,2,3].includes(o.tabs?.[i]))s.tabs[i]=o.tabs[i]}
  s.history=(Array.isArray(o.history)?o.history:[]).filter(v=>v&&Number.isFinite(v.time)&&Number.isInteger(v.right)&&Number.isInteger(v.total)&&v.total>=v.right&&v.right>=0).slice(-25);
  s.practice=restoredPractice(o);
  s.savedTerms=(Array.isArray(o.savedTerms)?o.savedTerms:[]).filter(x=>x&&typeof x.term==='string'&&x.term.length<=100&&['words','grammar','kanji'].includes(x.mod)).slice(0,300);
  return s
}
const roundClosureKey='kotoba-round-closure-v1';
let hasRoundClosure=false;
function rememberRoundClosure(summary){
 const c=state.practice.checkpoint,last=c?.ids.at(-1),answer=state.practice.items[last];
 if(!last||!answer)return;
 try{localStorage.setItem(roundClosureKey,JSON.stringify({first:c.ids[0],last,total:c.ids.length,answeredAt:answer.time,summary}));hasRoundClosure=true;}catch{}
}
function restoreRoundClosure(){
 const stored=localStorage.getItem(roundClosureKey);
 hasRoundClosure=Boolean(stored);
 const c=state.practice.checkpoint;
 if(!stored||!c||c.finished||!c.answered||c.results.length!==c.ids.length)return;
 const receipt=JSON.parse(stored),last=c.ids.at(-1),answer=state.practice.items[last];
 if(!answer||receipt.last!==last||receipt.first!==c.ids[0]||receipt.total!==c.ids.length||receipt.answeredAt!==answer.time)return;
 const recap=receipt.summary;
 if(!recap||!Number.isFinite(recap.time))return;
 c.finished=true;
 state.history.push({time:recap.time,right:c.results.filter(x=>x.ok).length,total:c.ids.length});
 state.history=state.history.slice(-25);
}
const stepsKey='kotoba-steps-v1', maxStepBatch=24;
let hasStepJournal=false, storedRound='', storedCount=0, roundSerial=0;
let changedItems=Object.create(null);
const makeRoundId=()=>String(Date.now())+'-'+String(++roundSerial);

function restoreSteps(snapshot){
 const raw=localStorage.getItem(stepsKey);
 if(!raw)return;
 hasStepJournal=true;
 const saved=snapshot.practice?.checkpoint;
 if(!saved?.round||saved.finished||!Array.isArray(saved.results)||!Array.isArray(saved.ids))return;
 let patch;
 try{patch=JSON.parse(raw);}catch{return;}
 if(patch?.round!==saved.round||patch.base!==saved.results.length||!Array.isArray(patch.add)||
    patch.add.length>maxStepBatch||!patch.cursor)return;
 const {i,answered,blocks,typed}=patch.cursor, base=patch.base;
 const size=base+patch.add.length;
 if(!Number.isInteger(i)||i<0||i>=saved.ids.length||typeof answered!=='boolean'||
    size!==i+Number(answered)||!patch.add.every((r,j)=>r?.id===saved.ids[base+j]&&typeof r.ok==='boolean'))return;
 const items=Object.assign(Object.create(null),snapshot.practice.items||{});
 for(const [id,value] of Object.entries(patch.items||{})){
  if(practiceKey.test(id)&&value&&['wrong','correct'].includes(value.status))items[id]=value;
 }
 snapshot.practice.items=items;
 saved.results=saved.results.concat(patch.add);
 Object.assign(saved,{i,answered,blocks,typed});
}

try{
 const stored=localStorage.getItem('kotoba-study-v1');
 if(stored){
  const parsed=JSON.parse(stored);
  restoreSteps(parsed);
  state=normalState(parsed);
  if(!hasStepJournal){storedRound=state.practice.checkpoint?.round||'';storedCount=state.practice.checkpoint?.results.length||0;}
  restoreRoundClosure();
 }
}catch{}
let saveTimer;
function saveNow(){
  clearTimeout(saveTimer);
  saveTimer=0;
  try{
    localStorage.setItem('kotoba-study-v1',JSON.stringify(state));
    const saved=state.practice.checkpoint;
    storedRound=saved?.round||'';
    storedCount=saved?.results.length||0;
    changedItems=Object.create(null);
    if(hasStepJournal){localStorage.removeItem(stepsKey);hasStepJournal=false;}
    if(hasRoundClosure){localStorage.removeItem(roundClosureKey);hasRoundClosure=false;}
  }
  catch{if(!K.storageNotice){K.storageNotice=true;toast('当前浏览器不能保存记录，可在阅读设置导出备份。')}}
}
function flushSave(){if(saveTimer)saveNow()}
function save(){
  clearTimeout(saveTimer);
  saveTimer=setTimeout(flushSave,160);
}
function savePracticeStep(id){
 const saved=state.practice.checkpoint;
 if(!saved||saved.finished){saveNow();return;}
 if(!saved.round)saved.round=makeRoundId();
 if(storedRound!==saved.round){saveNow();return;}
 const add=saved.results.slice(storedCount);
 if(id)changedItems[id]=state.practice.items[id];
 if(add.length>maxStepBatch||Object.keys(changedItems).length>maxStepBatch){saveNow();return;}
 // Commit the new answers and cursor immediately without serializing the whole bank on every click or keystroke.
 const {i,answered,blocks,typed}=saved;
 const patch={round:saved.round,base:storedCount,add,items:changedItems,cursor:{i,answered,blocks,typed}};
 try{localStorage.setItem(stepsKey,JSON.stringify(patch));hasStepJournal=true;}
 catch{saveNow();return;}
 save();
}
addEventListener('pagehide',flushSave);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushSave()});
let hintTimer;function toast(t){const el=$('#hint');el.textContent=t;el.classList.add('show');clearTimeout(hintTimer);hintTimer=setTimeout(()=>el.classList.remove('show'),3800)}
const hira=s=>String(s??'').normalize('NFKC').replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const kanji=/[\u3400-\u9fff\uf900-\ufaff々\u{20000}-\u{2ffff}]/u;
function moras(r){const a=[];for(const c of hira(r)){if(a.length&&'ゃゅょぁぃぅぇぉゎ'.includes(c))a[a.length-1]+=c;else a.push(c)}return a}
const pitchNum=n=>n===0?'⓪':n>=1&&n<=20?String.fromCharCode(0x245f+n):'('+n+')';
function pitchSvg(rd,accent){const m=moras(rd),n=Number(accent);if(!m.length||!Number.isInteger(n)||n<0||n>m.length)return '';const pts=m.concat('が').map((_,i)=>[3+i*8,(n===1?i===0:i>0&&(n===0||i<n))?3:13]);return '<span class="tone" title="词典形接助词时的东京式音高示意"><span>'+pitchNum(n)+'</span><svg viewBox="0 0 '+(8*m.length+6)+' 17" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="1.7" points="'+pts.map(p=>p.join(',')).join(' ')+'"/>'+pts.map((p,i)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.7" fill="'+(i===m.length?'var(--surface)':'currentColor')+'" stroke="currentColor" stroke-width="1"/>').join('')+'</svg></span>'}
function ruby(t,r){if(!r||!kanji.test(t))return esc(t);return '<ruby>'+esc(t)+'<rt>'+esc(hira(r))+'</rt></ruby>'}
let forms,known={},sent={};
function split(text){
 text=String(text??'');
 if(sent[text])return sent[text].map(i=>forms[i]);
 const tokens=[];
 let pos=0;
 while(pos<text.length){
  let found=false;
  for(let n=Math.min(K.maxForm,text.length-pos);n>0;n--){
   const key=text.slice(pos,pos+n);
   if(!Object.hasOwn(known,key))continue;
   const i=known[key];
   if(Array.isArray(i))for(const selected of i)tokens.push(forms[selected]);
   else tokens.push(forms[i]);
   pos+=n;found=true;break;
  }
  if(!found){const c=String.fromCodePoint(text.codePointAt(pos));tokens.push([c,'','',-1]);pos+=c.length;}
 }
 return tokens;
}
const chineseOnly=/[这说谁么们吗没语读写书门问个错译则给让词级缀图阶时结课举较两从选请确见视应据怎么变样转简专记别补对开关逻辑频带验习领听误难长为]/;
const chinesePhrases=/谁在|把[「「这那文句]|是什么意思|意思是|应该|不能把|读成|读作|认为|不是说|以为|为了|并不|中文|如果|还是|正在|学校和老师/;
function isJa(t,explicit=false){t=String(t??'').trim();if(!t||chineseOnly.test(t)||chinesePhrases.test(t))return false;if(/[\u3041-\u3096\u30a1-\u30fa]/.test(t))return true;return explicit&&(/^[\u4e00-\u9fff々ヶ〆]+$/.test(t))&&(K.heads?.has(t)||Object.hasOwn(known,t))}
const lexicalPitch=(s,pos,n,r)=>Number.isInteger(n)&&n>=0&&!/^[ぁ-ゖ]$/.test(s)&&!['助词','助动词','前缀','后缀','符号','接续词','助詞','助動詞','補助動詞'].includes(pos)&&!(/^(?:いる|ある|みる|くる|いく|おく|しまう|くださる|いただく|もらう|あげる|くれる)$/.test(s)&&!r);
function jp(t,reading=null,showPitch=false,rubyTargets){
 if(!t)return '';
 t=String(t);
 if(!isJa(t,true))return esc(t);
 if(reading)return '<span class="jpn" lang="ja">'+ruby(t,String(reading))+'</span>';
 const concealed=[];
 for(const word of rubyTargets||[]){
  for(let from=0;from<t.length;){
   const index=t.indexOf(word,from);
   if(index<0)break;
   from=index+word.length;
   concealed.push([index,from]);
  }
 }
 let prev='',start=0;
 return '<span class="jpn" lang="ja">'+split(t).map(([s,r,k,n])=>{
  const end=start+s.length,hide=concealed.some(([a,b])=>a<end&&b>start);
  const attached=/^(?:て|で)$/.test(prev)&&/^(?:い|いる|お|おく|しま|しまう|あり|ある|み|みる|き|くる|いく|もら|くれ|あげ|いただ)/.test(s);
  start=end;prev=s;
  if(hide)return esc(s);
  return ruby(s,r)+(showPitch&&!attached&&lexicalPitch(s,k,n,r)?'<sup class="pitchInline" title="词典形声调">'+pitchNum(n)+'</sup>':'');
 }).join('')+'</span>';
}
function markup(t,quoteRenderer){return String(t??'').split(/(\*\*[^*]+\*\*|【[^】]+】|「[^」]*」|\x60[^\x60]*\x60)/g).map(x=>{if(x.startsWith('**'))return '<strong>'+esc(x.slice(2,-2))+'</strong>';if(x.startsWith('【'))return '<strong>'+esc(x.slice(1,-1))+'</strong>';if(x.startsWith('「')||x.startsWith('\x60')){const v=x.slice(1,-1);if(!v.trim())return '全角空格（␣）';return isJa(v,x.startsWith('\x60'))?'<code class="jpCode">'+(typeof quoteRenderer==='function'?quoteRenderer(v):jp(v))+'</code>':'“'+esc(v)+'”'}return esc(x)}).join('')}
function tokenLine(t){return '<div class="tokens">'+split(t).filter(x=>x[2]!=='符号'&&x[0].trim()).map(([s,r,p,n])=>'<span class="token">'+jp(s,r)+(p?'<small>'+esc(p)+(lexicalPitch(s,p,n,r)?' <span class="pitchInline">'+pitchNum(n)+'</span>':'')+'</small>':'')+'</span>').join('')+'</div>'}
function findAudio(t,r){const a=K.audio||{clips:{},aliases:{}};const key=(r&&a.clips[t+'|'+hira(r)])?t+'|'+hira(r):a.clips[t]?t:!r?a.aliases?.[t]:null;return key?a.clips[key]:null}
function audioLabel(t,r){const a=findAudio(t,r);return a?a[1]==='human'?'真人':'内置合成':'系统语音'}
function playBtn(t,r='',blind=false){const a=findAudio(t,r),kind=a?a[1]:'system';return '<button class="audio" data-id="speak" data-text="'+esc(t)+'" data-reading="'+esc(r)+'" data-kind="'+kind+'" aria-label="'+esc(blind?'播放盲听录音':'朗读 '+t)+'">'+icon('audio')+audioLabel(t,r)+'</button>'}
let activeAudio,activeObject,playingButton;
function waitForAudio(button){
  const player=activeAudio;
  if(!player||!button||button!==playingButton||player.ended)return Promise.resolve();
  return new Promise(resolve=>{
    const events=['ended','pause','error'];
    const done=()=>{for(const event of events)player.removeEventListener(event,done);resolve();};
    for(const event of events)player.addEventListener(event,done);
  });
}
function clearPlaying(){if(playingButton){playingButton.classList.remove('isSpeaking');playingButton.removeAttribute('aria-busy');playingButton=null}}function stopAudio(){clearPlaying();if(activeAudio){activeAudio.pause();activeAudio=null}if(activeObject){URL.revokeObjectURL(activeObject);activeObject=null}try{window.speechSynthesis?.cancel()}catch{}}
function systemSpeak(t){try{if(window.KotobaNative?.speakJa){window.KotobaNative.speakJa(t,state.prefs.rate);return}const synth=window.speechSynthesis;if(!synth){toast('设备没有可用的离线日语语音。');return}const voice=synth.getVoices().find(v=>v.localService&&/^ja(?:-|_|$)/i.test(v.lang));if(!voice){toast('未发现本机离线日语语音包。带“真人”或“内置合成”的条目可直接听。');return}const u=new SpeechSynthesisUtterance(t);u.voice=voice;u.lang=voice.lang;u.rate=state.prefs.rate;u.onend=clearPlaying;u.onerror=e=>{clearPlaying();if(e.error!=='interrupted'&&e.error!=='canceled')toast('系统未能朗读这个条目。')};synth.speak(u)}catch{toast('此设备不能使用系统朗读。')}}
function speak(t,r,button){stopAudio();if(button){playingButton=button;button.classList.add('isSpeaking');button.setAttribute('aria-busy','true')}const c=findAudio(t,r);if(!c){if(!window.KotobaNative?.speakJa&&!window.speechSynthesis?.getVoices().some(v=>v.localService&&/^ja(?:-|_|$)/i.test(v.lang)))clearPlaying();systemSpeak(t);return}let src='assets/audio/'+c[0].split('/').map(encodeURIComponent).join('/');if(window.INLINE_SOUND&&window.INLINE_SOUND[c[0]]){const bytes=Uint8Array.from(atob(window.INLINE_SOUND[c[0]]),b=>b.charCodeAt(0));src=URL.createObjectURL(new Blob([bytes],{type:'audio/ogg; codecs=opus'}));activeObject=src}const player=activeAudio=new Audio(src);player.playbackRate=state.prefs.rate;player.onended=()=>{if(activeAudio===player){K.lastPlayed=t;clearPlaying()}};player.play().catch(e=>{if(e.name!=='AbortError'&&activeAudio===player){toast('此设备未能解码该录音，尝试本机日语语音。');systemSpeak(t)}})}
function dialog(title,body){
 const active=document.activeElement, prior=$('.dialog');
 if(!prior)K.beforeDialog=active;
 const current=prior?.contains(active) ? active.dataset.id : '';
 const size=active?.dataset.size || '';
 closeDialog(false);$('#panels').innerHTML='<div class="dialogBack"><section class="dialog" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="row between"><h2>'+esc(title)+'</h2><button class="close" data-id="dismiss" aria-label="关闭">'+icon('close')+'</button></div>'+body+'</section></div>';const target=current && $$('.dialog [data-id]').find(n=>n.dataset.id===current && (!size||size===n.dataset.size));
 (target||$('.dialog .close'))?.focus({preventScroll:true})
}
function closeDialog(restore=true){const open=!!$('.dialog');$('#panels').replaceChildren();if(open&&restore){if(K.beforeDialog?.isConnected)K.beforeDialog.focus({preventScroll:true});K.beforeDialog=null;}}
function rail(open){if(!open)K.overlayHistory?.leave('rail');document.body.classList.toggle('railOpen',open);const r=$('#rail');r.inert=!open;r.setAttribute('aria-hidden',String(!open));$('.icBtn[data-id=directory]').setAttribute('aria-expanded',String(open));if(open){K.overlayHistory?.enter('rail',()=>rail(false));r.innerHTML='<div class="row between"><h2>章节目录</h2><button class="close" data-id="directory" aria-label="收起目录">'+icon('close')+'</button></div>'+K.courseMenu(true);$('.close',r)?.focus({preventScroll:true})}}
function chapterList(start,end){return '<div class="catalogList">'+K.D.lessons.filter(l=>l.id>=start&&l.id<=end).map(l=>'<button data-go="lesson" data-arg="'+l.id+'" class="'+(K.route?.[0]==='lesson'&&+K.route[1]===l.id?'on':'')+'"><small>'+String(l.id).padStart(2,'0')+'</small><b>'+esc(l.title)+'</b><span class="lv">'+(state.done[l.id]?'已学':esc(l.level))+'</span></button>').join('')+'</div>'}
function prefs(){const p=state.prefs;dialog('阅读设置','<fieldset class="typeOptions"><legend>字号档位</legend>'+['normal','large','larger'].map((v,i)=>'<button class="tagBtn" data-id="fontPick" data-size="'+v+'" aria-pressed="'+(p.size===v)+'">'+['标准','大字','特大'][i]+'</button>').join('')+'</fieldset>'+Object.entries({ruby:'振假名',pitch:'声调标注',mask:'背诵遮罩',night:'护眼夜间模式'}).map(([k,v])=>'<div class="prefRow"><span>'+v+'</span><button class="switch" data-id="'+k+'" aria-pressed="'+p[k]+'">'+(p[k]?'开':'关')+'</button></div>').join('')+'<div class="prefRow"><span>朗读速度</span><button class="tagBtn" data-id="speed">'+(p.rate===.75?'0.75× 慢速':'1.0× 常速')+'</button></div><div class="btnWrap"><button class="tinyBtn" data-id="fullscreen">沉浸全屏</button><button class="tinyBtn" data-id="progress">学习记录与备份</button></div>')}
function syncPrefs(){const h=document.documentElement,p=state.prefs;if(h.dataset.size!==p.size)h.dataset.size=p.size;for(const [c,v] of Object.entries({noRuby:!p.ruby,noPitch:!p.pitch,masked:p.mask,night:p.night}))h.classList.toggle(c,v);$$('.quick,.switch').forEach(b=>{if(b.dataset.id in p)b.setAttribute('aria-pressed',String(!!p[b.dataset.id]))});if(activeAudio)activeAudio.playbackRate=p.rate}
function progress(){dialog('我的学习记录','<p>已标记学完 <b>'+Object.keys(state.done).length+' / 45</b> 章，错题集有 <b>'+(K.practiceCounts?.().wrong||0)+'</b> 道待订正。</p><div class="meter"><i style="width:'+Object.keys(state.done).length/45*100+'%"></i></div><p class="small">记录保存在当前浏览器。换浏览器、文件位置或设备前，可先导出学习记录。</p><div class="btnWrap"><button class="button" data-id="export">导出记录</button><button class="tinyBtn" data-id="import">导入记录</button><button class="tinyBtn" data-go="practice" data-arg="wrong">打开错题集</button></div><input type="file" id="progressFile" accept=".json,application/json" hidden>')}
function go(view,arg=''){
 const hash='#'+view+(arg!==''?'/'+encodeURIComponent(arg):'');
 if(location.hash!==hash){
  // Change the fragment without waiting for hashchange. Back and forward still traverse these entries.
  try{history.pushState(null,'',hash);}
  catch{location.hash=hash;return;}
  stopAudio();
 }
 if(view==='practice'&&K.route?.[0]==='practice'&&!$('.dialog,.lightbox,.railOpen')){
  // The shared navigation and preferences have not changed when switching between the exercise's own tabs.
  if(window.scrollX||window.scrollY)window.scrollTo(0,0);
  K.route=[view,String(arg)];
  K.views.practice(String(arg));
  return;
 }
 render(true);
}
function render(top=false){if(!K.D)return;if(top&&(window.scrollX||window.scrollY))window.scrollTo(0,0);rail(false);closeDialog(false);const bits=location.hash.slice(1).split('/');const route=Object.hasOwn(K.views,bits[0])?bits[0]:'home';let arg=bits[1]||'';try{arg=decodeURIComponent(arg)}catch{arg=''}K.route=[route,arg];$$('.topNav button,.thumbNav [data-go]').forEach(b=>b.classList.toggle('on',b.dataset.go===(route==='lesson'?'catalog':route)));K.views[route](arg);syncPrefs();K.afterRoute?.(route,arg)}
Object.assign(K,{$,$$,esc,icon,isJa,syncPrefs,prefs,termDefs,state,save,saveNow,savePracticeStep,makeRoundId,rememberRoundClosure,toast,hira,moras,pitchNum,pitchSvg,jp,markup,tokenLine,findAudio,playBtn,audioLabel,speak,stopAudio,speakingButton:()=>playingButton,waitForAudio,go,render,dialog,closeDialog,chapterList,rail,progress});
K.listen=(name,fn)=>{K.actions[name]=fn};
Object.assign(K.actions,{directory:()=>rail(!document.body.classList.contains('railOpen')),prefs,dismiss:()=>closeDialog(),progress,speed:()=>{state.prefs.rate=state.prefs.rate===1?.75:1;syncPrefs();save();if($('.dialog'))prefs();else K.render()},speak:b=>speak(b.dataset.text,b.dataset.reading,b),fullscreen:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else if(window.KotobaNative?.fullscreen)window.KotobaNative.fullscreen();else toast('此浏览器没有全屏接口。')}catch{toast('浏览器没有允许全屏。')}},term:b=>dialog(b.dataset.term,'<p>'+esc(termDefs[b.dataset.term]||'')+'</p>'),export:()=>{const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.href=url;a.download='言の庭-学习记录.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},import:()=>$('#progressFile')?.click()});
for(const k of ['ruby','pitch','mask','night'])K.actions[k]=()=>{state.prefs[k]=!state.prefs[k];syncPrefs();save();if($('.dialog[aria-label="阅读设置"]'))prefs();if(k==='mask')toast(state.prefs.mask?'背诵遮罩已开，轻点被遮住的答案可揭晓。':'背诵遮罩已关。')};
document.addEventListener('click',e=>{const el=e.target.closest('button,[data-id]');if(el?.dataset.go){K.go(el.dataset.go,el.dataset.arg??'');return}if(el?.dataset.id&&Object.hasOwn(K.actions,el.dataset.id)){K.actions[el.dataset.id](el,e);return}if(e.target.id==='shade'){rail(false);return}if(e.target.classList.contains('dialogBack')){closeDialog();return}const c=e.target.closest('.cover');if(c&&state.prefs.mask)c.classList.toggle('shown')});
document.addEventListener('change',async e=>{if(e.target.id!=='progressFile'||!e.target.files[0])return;try{const f=e.target.files[0];if(f.size>3e6)throw Error('文件过大');const restored=normalState(JSON.parse(await f.text()));state=restored;K.state=state;saveNow();render();toast('学习记录已导入。')}catch{toast('未导入。请选择本书导出的有效的学习记录，原记录保持不变。')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDialog();rail(false)}if((e.key==='Enter'||e.key===' ')&&e.target.matches('.inlineTerm')){e.preventDefault();K.actions.term(e.target)}if(e.key==='Tab'&&$('.dialog')){const nodes=$$('button:not(:disabled),input:not([hidden]),select,a[href]', $('.dialog'));if(!nodes.length)return;if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus()}}});
addEventListener('hashchange',()=>{stopAudio();render(true)});matchMedia('(orientation: portrait)').addEventListener('change',()=>rail(false));addEventListener('orientationchange',()=>rail(false));
K.start=(d,a)=>{K.D=d;K.audio=a;K.heads=new Set(Object.values(d.lex).flatMap(rows=>rows.map(x=>x.term)));forms=d.forms||[];sent=d.seg||{};known=Object.create(null);K.maxForm=1;forms.forEach((f,i)=>{if(!Object.hasOwn(known,f[0]))known[f[0]]=i;K.maxForm=Math.max(K.maxForm,f[0].length)});for(const [surface,ids] of Object.entries(d.preferredReadings||{})){known[surface]=ids;K.maxForm=Math.max(K.maxForm,surface.length)}$('.mastTools').insertAdjacentHTML('afterbegin','<button class="quick" data-id="ruby" aria-label="振假名开关" title="振假名">あ</button><button class="quick" data-id="pitch" aria-label="声调开关" title="声调">'+icon('pitch')+'</button><button class="quick aux" data-id="mask" title="背诵遮罩" aria-label="背诵遮罩">'+icon('eye')+'</button><button class="quick aux" data-id="night" title="夜间模式" aria-label="夜间模式">'+icon('moon')+'</button><button class="quick aux" data-id="fullscreen" title="沉浸全屏" aria-label="沉浸全屏">'+icon('full')+'</button>');$('.mastTools').insertAdjacentHTML('afterbegin','<button class="quick typeQuick" data-id="fontStep" title="切换字号" aria-label="切换字号">字</button>');document.querySelector('.thumbNav').innerHTML=[['home','home','首页'],['catalog','book','课程'],['tool','layers','工具箱'],['practice','quiz','刷题'],['prefs','sliders','设置']].map(([r,i,t])=>'<button '+(r==='prefs'?'data-id':'data-go')+'="'+r+'">'+icon(i)+'<span>'+t+'</span></button>').join('');syncPrefs();K.ready=true;render(true);try{speechSynthesis?.getVoices()}catch{}};
K.actions.fontPick=b=>{state.prefs.size=b.dataset.size;syncPrefs();save();prefs()};
K.actions.fontStep=()=>{const v=['normal','large','larger'];state.prefs.size=v[(v.indexOf(state.prefs.size)+1)%3];syncPrefs();save();toast('字号已切换为'+({normal:'标准',large:'大字',larger:'特大'}[state.prefs.size]))};
window.KotobaWebView={version:1,exportProgress:()=>JSON.stringify(state),openChapter:id=>go('lesson',Math.max(1,Math.min(45,+id||1))),stopAudio};
})();
