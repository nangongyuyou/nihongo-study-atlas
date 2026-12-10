'use strict';
(() => {
const K=window.Kotoba,{$,esc,jp,markup,icon,playBtn}=K;
const mods={words:['核心词典','词条'],grammar:['文法文型','义项'],kanji:['常用汉字','字'],verbs:['动词活用','动词'],topics:['专题表达','条'],expressions:['会话与新闻','条']};
const state={mod:'words',q:'',level:'',pitchSource:'',category:'',connection:'',radical:'',strokes:'',limit:32},cache=new Map();
const romMap={};const groups=[['あいうえお','a i u e o'],['かきくけこ','ka ki ku ke ko'],['がぎぐげご','ga gi gu ge go'],['さしすせそ','sa shi su se so'],['ざじずぜぞ','za ji zu ze zo'],['たちつてと','ta chi tsu te to'],['だぢづでど','da ji zu de do'],['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi fu he ho'],['ばびぶべぼ','ba bi bu be bo'],['ぱぴぷぺぽ','pa pi pu pe po'],['まみむめも','ma mi mu me mo'],['やゆよ','ya yu yo'],['らりるれろ','ra ri ru re ro'],['わゐゑをん','wa i e wo n'],['ぁぃぅぇぉゔ','a i u e o vu'],['ゃゅょ','ya yu yo']];
for(const [ks,rs] of groups)Array.from(ks).forEach((s,i)=>romMap[s]=rs.split(' ')[i]);
const pairs={'しゃ':'sha','しゅ':'shu','しょ':'sho','じゃ':'ja','じゅ':'ju','じょ':'jo','ちゃ':'cha','ちゅ':'chu','ちょ':'cho','てぃ':'ti','でぃ':'di','ふぁ':'fa','ふぃ':'fi','ふぇ':'fe','ふぉ':'fo','うぃ':'wi','うぇ':'we','うぉ':'wo','つぁ':'tsa','つぃ':'tsi','つぇ':'tse','つぉ':'tso','しぇ':'she','じぇ':'je','ちぇ':'che','てゅ':'tyu','でゅ':'dyu','とぅ':'tu','どぅ':'du','ゔぁ':'va','ゔぃ':'vi','ゔぇ':'ve','ゔぉ':'vo'};
for(const [c,p] of [['き','k'],['ぎ','g'],['に','n'],['ひ','h'],['び','b'],['ぴ','p'],['み','m'],['り','r']])for(const [v,s] of [['ゃ','ya'],['ゅ','yu'],['ょ','yo']])pairs[c+v]=p+s;
function rom(s){const h=K.hira(s);let out='',dbl=false;for(let i=0;i<h.length;i++){const c=h[i];if(c==='っ'){dbl=true;continue}if(c==='ー'){const vowel=out.match(/[aeiou]$/);if(vowel)out+=vowel[0];continue}let a=pairs[h.slice(i,i+2)];if(a)i++;else a=romMap[c]||c;if(dbl){out+=a.startsWith('ch')?'t':a.match(/^[bcdfghjklmnpqrstvwxyz]/)?.[0]||'';dbl=false}out+=a}return out}
const norm=s=>K.hira(s).toLowerCase().replace(/[āīūēō]/g,c=>({ā:'aa',ī:'ii',ū:'uu',ē:'ee',ō:'ou'}[c])).replace(/[～〜~・･\s\.\-（）()「」]/g,'');
const val=x=>Array.isArray(x)?x.join(' '):x||'';
function data(m){return m==='expressions'?K.D.expressions:K.D.lex[m]}
function index(m){if(cache.has(m))return cache.get(m);const ad=data(m).map((it,i)=>{const reading=it.reading||'',rr=norm(rom(reading));return {it,i,r: norm(reading),w: norm(it.term),rr,key:[it.term,reading,rr,rr.replace(/ou|oo/g,'o').replace(/uu/g,'u'),it.zh,it.ja,it.en,it.label,it.displayTerm,it.lookupTerm,it.form,val(it.aliases),it.connection,it.category,it.body,it.radical,it.simplified,it.pair,val(it.on),val(it.kun),val(it.parts),...((it.on||[]).concat(it.kun||[]).map(rom))].filter(Boolean).map(norm).join('|')}});cache.set(m,ad);return ad}
function opt(label,key,values){return '<label><span class="small">'+label+' </span><select data-tfilter="'+key+'" aria-label="'+label+'"><option value="">不限</option>'+values.map(v=>'<option value="'+esc(v)+'" '+(String(state[key])===String(v)?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'}
const unique=(arr)=>[...new Set(arr.filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),'ja'));
function gradeButtons(){return '<div class="levelPills" aria-label="文法五级">'+['','N5','N4','N3','N2','N1'].map(l=>'<button data-id="grammarGrade" data-lv="'+l+'" aria-pressed="'+(state.level===l)+'">'+(l||'全部')+'</button>').join('')+'</div>'}K.actions.grammarGrade=b=>{state.level=b.dataset.lv;state.limit=32;K.views.tool('grammar')};function filters(){const m=state.mod,d=data(m),x=[];if(['words','verbs','topics','kanji','expressions'].includes(m))x.push(opt(m==='kanji'?'学习层级':'级别','level',['N5','N4','N3','N2','N1']));if(m==='words')x.push(opt('声调来源','pitchSource',['NHK 原条','其他东京辞书']));if(['grammar','topics','expressions','verbs'].includes(m))x.push(opt(m==='verbs'?'类别':m==='grammar'?'语义功能':'场景／类别','category',unique(d.map(it=>it.category||it.type))));if(m==='grammar')x.push(opt('接续','connection',['名词','辞书形','普通形','ない形','た形','て形','ます形']));if(m==='kanji'){x.push(opt('部首','radical',unique(d.map(it=>it.radical))));x.push(opt('笔画','strokes',unique(d.map(it=>it.strokes)).map(Number).sort((a,b)=>a-b)))}return (m==='grammar'?gradeButtons():'')+x.join('')}
function connections(it,v){return !v||({'名词':/名[詞词]|[ＮN](?:[のに＋+・（(]|$)/,'辞书形':/辞[書书]形|る形|Vる|Ｖる/,'普通形':/普通[形体]|普[通]形/,'ない形':/ない形|Vない|Ｖない|未然/,'た形':/た形|Vた|Ｖた/,'て形':/て形|Vて|Ｖて/,'ます形':/ます形|連用形/}[v]||/./).test(it.connection||'')}
function effectiveLevel(it,m){if(it.level)return it.level;if(m==='kanji')return it.studyLevel||'';return ''}
function getResults(){const m=state.mod,qs=(state.q.trim()?state.q.split(/[/／]/):[]).map(norm).filter(Boolean);const res=[];for(const r of index(m)){const it=r.it;if(state.pitchSource&&((state.pitchSource==='NHK 原条')!==String(it.pitchSource||'').includes('NHK'))||state.level&&effectiveLevel(it,m)!==state.level||state.category&&(it.category||it.type)!==state.category||state.radical&&it.radical!==state.radical||state.strokes&&Number(it.strokes)!==+state.strokes||!connections(it,state.connection))continue;if(!qs.length){res.push([r.i,0]);continue}let rank=20;for(const q of qs){if(r.w===q||norm(r.it.displayTerm)===q||(r.it.aliases||[]).some(s=>norm(s)===q))rank=Math.min(0,rank);else if(r.r===q||r.rr===q)rank=Math.min(1,rank);else if(r.w.startsWith(q)||r.r.startsWith(q)||r.rr.startsWith(q))rank=Math.min(2,rank);else if(r.key.includes(q))rank=Math.min(3,rank)}if(rank<20)res.push([r.i,rank])}if(qs.length)res.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);return res}
function dd(k,v){return v?'<dt>'+esc(k)+'</dt><dd>'+v+'</dd>':''}
function toolLink(m,term,label=term){return '<button class="textLink" data-id="lookup" data-mod="'+m+'" data-term="'+esc(term)+'">'+esc(label)+'</button>'}
function chLink(c){return '<button class="tinyBtn" data-go="lesson" data-arg="'+esc(c)+'">第 '+esc(c)+' 章 '+icon('arrow')+'</button>'}
function jpExample(t,zh=''){return t?'<p>'+jp(t,null,true)+' '+playBtn(t)+(zh?'<br><span class="small">'+esc(zh)+'</span>':'')+'</p>':''}
function pitchComparisons(it) {
  if (!it.pitchComparisons?.length) return '';
  const lines=it.pitchComparisons.map(v=>'<p>'+K.pitchSvg(it.reading,v.type)+' '+playBtn(v.text,it.reading)+' '+esc(v.source)+'</p>');
  return dd('同一表记、同一读音的其他原声',lines.join('')+'<p class="small">词头与读音相同，原声索引没有逐条标注词义。这些录音不能证明同一个义项可以随意换调。听力练习按当题播放的那一轨判分。</p>');
}
function entry(it,m,index){const l=effectiveLevel(it,m),rd=it.reading||'',pitch=it.pitch||[];let d='';
 if(m==='words'){d=dd('中文',esc(it.zh))+dd('日语释义',jp(it.ja))+dd('英语',esc(it.en))+dd('东京声调',pitch.map(n=>K.pitchSvg(rd,n)).join(' ')+' '+esc(it.pitchSource))+pitchComparisons(it)+dd('频度（序位越小越常见）','BCCWJ '+esc(it.bccwj||'未收录')+' · JPDB '+esc(it.jpdb||'未收录'))+dd('学习分级与依据',esc(l+' · '+(it.levelSource||'')))+dd('搭配',markup(it.connection))+dd('用例',jpExample(it.example,it.exampleZh))+dd('辨义',esc(it.warning))+dd('出处',esc([it.source,it.lesson,it.corePage,it.jaSource,it.enSource].filter(Boolean).join(' · ')))+dd('朗读',playBtn(it.term,rd))+(it.type?toolLink('verbs',it.term,'查看活用'):'')+chLink(it.warning?27:26)}
 if(m==='kanji'){d=dd('部首／笔画',esc(it.radical)+' · '+esc(it.strokes)+' 画')+dd('音读',jp(val(it.on)))+dd('训读',jp(val(it.kun)))+dd('常用汉字表内读音',jp(val(it.officialReadings)))+dd('构字部件',it.parts?.length?it.parts.map(p=>toolLink('kanji',p)).join(' · '):'该字不再拆分。')+dd('字义',esc(it.zh||it.en))+dd('中日字形',it.simplified&&it.simplified!==it.term?'日 '+esc(it.term)+' ／ 简中 '+esc(it.simplified):'本条未列单独简体对照。')+dd('代表词',(it.examples||[]).map(x=>jp(x.term,x.reading)+' '+(x.pitch||[]).map(n=>K.pitchSvg(x.reading,n)).join(' ')+playBtn(x.term,x.reading)).join('<br>')||jp(val(it.officialExamples)))+dd('学习分级',esc(it.studyLevel||'未估级')+'（本书建议；与官方常用字表不同）')+dd('出处',esc([it.source,it.partsSource,it.zhSource].filter(Boolean).join(' · ')))+chLink(25)}
 if(m==='grammar'){d=dd('接续公式',markup(it.connection))+dd('核心义',it.zh?esc(it.zh):jp(it.ja))+dd('辞书说明',jp(it.ja))+(it.secondarySource?dd('图解辞典对读',esc(it.secondarySource.name)+' · '+jp(it.secondarySource.title)+' · '+esc(it.secondarySource.level)+'<p>'+markup(it.secondarySource.connection)+'</p>'):'')+dd('英语对照',esc(it.en))+dd('辨析／关联',it.compare?markup(it.compare):'结合下面的语境和接续辨认本义项。')+dd('本书教学例',jpExample(it.teachingExample,it.teachingExampleZh))+dd('辞书或来源用例',jpExample(it.example,it.exampleZh)+(it.example2Zh?jpExample(it.example2,it.example2Zh):''))+dd('本例依据',esc(it.exampleSource))+dd('级别',esc((l||'未标级')+' · '+(it.levelSource||'')))+dd('出处',esc([it.source,it.sourcePage,it.teachingSource].filter(Boolean).join(' · ')))+chLink(it.chapter||24)}
 if(m==='verbs'){const forms=window.KotobaLabs?.conjugate(it.term,it.type,rd)||{};d=dd('类别',esc([it.type,it.transitivity,it.exception?'易错五段':''].filter(Boolean).join(' · ')))+dd('意义',esc(it.zh))+dd('十二态','<div class="tableWrap"><table class="studyTable"><tbody>'+Object.entries(forms).map(([k,v])=>'<tr><td>'+esc(k)+'</td><td class="cover">'+jp(v)+'</td></tr>').join('')+'</tbody></table></div>')+dd('自他配对',it.pair?toolLink('verbs',it.pair,it.pair+'（'+it.pairReading+'）'):'未收录固定配对')+dd('出处',esc(it.source))+playBtn(it.term,rd)+chLink(11)}
 if(m==='topics'||m==='expressions'){d=dd('分类',esc([it.category,it.body].filter(Boolean).join(' · ')))+dd('中文',esc(it.zh||it.note))+dd('日语说明',jp(it.ja))+dd('用例',jpExample(it.example))+dd('尊敬语／尊称',jp(it.respect))+dd('谦让语／自称',markup(it.humble))+dd('礼貌语',jp(it.polite))+dd('使用界限',markup(it.compare))+dd('出处',esc([it.source||it.src,it.zhSource].filter(Boolean).join(' · ')))+playBtn(it.term,rd)+chLink(it.chapter||33)}
 const save=['words','grammar','kanji'].includes(m)?'<button type="button" class="tagBtn reviewTerm" data-id="reviewTerm" data-mod="'+m+'" data-index="'+index+'" data-term="'+esc(it.term)+'" data-reading="'+esc(rd)+'">加入收藏词条</button>':'';
 return '<dl>'+d+'</dl>'+save
}

function row(it,i,m){const t=it.displayTerm||it.label||it.term,r=it.reading||'',l=effectiveLevel(it,m);let gloss=it.zh||it.en||it.ja||val(it.officialExamples)||it.category||'';gloss=Array.from(gloss).slice(0,53).join('');return '<details class="toolRow" data-i="'+i+'"><summary><span class="toolTerm">'+jp(t,t===it.term&&!['expressions','grammar'].includes(m)?r:null)+'</span>'+(l?'<span class="lv">'+esc(l)+'</span>':'')+(m==='words'&&it.pitch?.length?K.pitchSvg(r,it.pitch[0]):'')+'<span class="toolGloss">'+esc(gloss)+'</span><span class="plus" aria-hidden="true">＋</span></summary><div class="toolBody"></div></details>'}
function sourceMatches(){
 const q=norm(state.q.trim()),mount=$('#sourceMatches'),m=state.mod;if(!mount)return 0;
 if(q.length<1||!['words','grammar'].includes(m)){mount.innerHTML='';return 0}
 let matches=[];
 if(m==='grammar'){
  matches=(K.D.blueIndex||[]).map(r=>{const t=norm(r[3]),parts=(r[3]||'').split(/[／/]/).map(norm),study=r[6],given=r[4]&&r[5]!=null?K.D.lex[r[4]][r[5]]:null;
   const rd=given?.reading||'',strong=parts.includes(q)||t===q;
   const hit=strong||t.includes(q)||rd&&[norm(rd),rom(rd)].includes(q)||study&&[study[0],study[2]].some(x=>norm(x).includes(q));
   return {r,hit,rank:strong?0:1}}).filter(x=>x.hit&&(!state.level||x.r[0]===state.level)&&!state.category&&!state.connection).sort((a,b)=>a.rank-b.rank).map(x=>[x.r[0],x.r[1],x.r[3],x.r[2]])
 } else if(K.D.redIndex&&!state.pitchSource){
  matches=redRows().filter(([lv,pg,t,r,z,en,i])=>i<0&&(!state.level||lv===state.level)&&([t,r,z,en].some(x=>x&&norm(x).includes(q))||/^[a-z]+$/.test(q)&&rom(r).includes(q))).map(([lv,pg,t,r,z,en])=>[lv,pg,t,pg,r,z||en])
 }
 mount.innerHTML=matches.length?'<div class="sourceHits"><b>'+(m==='grammar'?'蓝宝书原卷':'红宝书扩展词头')+'</b><span class="small">　'+matches.length+' 个来源位置</span><div>'+matches.slice(0,6).map(([lv,n,t,pg,r,z])=>'<button class="tinyBtn" data-id="openBookMatch" data-lv="'+lv+'" data-n="'+n+'" data-mod="'+m+'" data-word="'+esc(t)+'">'+lv+' · '+(m==='grammar'?'#'+n+' ':'第'+pg+'页 ')+jp(t,r||null)+'</button>').join('')+'</div></div>':'';
 return matches.length
}
K.actions.openBookMatch=b=>{
 const grammar=b.dataset.mod==='grammar',pre=grammar?'blue':'red',st=grammar?blueState:redState;
 st.level=b.dataset.lv;st.query=grammar?b.dataset.n:b.dataset.word;const d=$('#'+pre+'Directory');if(!d)return;
 $('#'+pre+'Level').value=st.level;$('#'+pre+'Query').value=st.query;d.open=true;
 if(grammar){updateBlue();const el=$('.blueLesson',d);if(el){el.open=true;fillBlue(el)}}else{st.limit=32;updateRed()}
 d.scrollIntoView({block:'start',behavior:'smooth'})
};
function update(){const m=state.mod,r=getResults(),extra=sourceMatches();$('#toolCount').textContent=r.length.toLocaleString('zh-CN')+' '+mods[m][1];$('#toolResults').innerHTML=r.length?r.slice(0,state.limit).map(([i])=>row(data(m)[i],i,m)).join('')+(r.length>state.limit?'<button class="tinyBtn" data-id="moreTools">再看 32 条</button>':''):extra?'<p class="small">主库没有此筛选下的条目，可打开上方原卷结果。</p>':'<p class="empty">没有匹配项。可以只输入词的一部分，或清除一个筛选条件。</p>';$('#clearSearch').hidden=!state.q}
const blueState={level:'N5',query:''};
function blueDirectory(){
 if(!K.D.blueIndex?.length)return '';
 return '<details class="panel blueDirectory" id="blueDirectory"><summary><strong>蓝宝书 · 按原卷编号找文型</strong></summary><p class="small">按卷别、编号或题名查原书位置。点开一项即可看教学例或相应辞书卡。</p><div class="toolbarLine"><label>卷别 <select id="blueLevel">'+['N5','N4','N3','N2','N1'].map(l=>'<option '+(l===blueState.level?'selected':'')+'>'+l+'</option>').join('')+'</select></label><input class="search" type="search" id="blueQuery" aria-label="按蓝宝书编号或已核文型查找" placeholder="编号或已核实的词形" value="'+esc(blueState.query)+'"></div><p class="small" id="blueCount"></p><div class="blueEntries" id="blueEntries"></div></details>';
}
function updateBlue(){
 const target=$('#blueEntries');if(!target)return;
 const q=norm(blueState.query.trim()),rows=K.D.blueIndex.filter(([lv,n,p,t])=>lv===blueState.level&&(!q||(/^[0-9]+$/.test(q)?Number(q)===n:t&&norm(t).includes(q))));
 $('#blueCount').textContent=blueState.level+' 卷 · '+rows.length+' 项';
 target.innerHTML=rows.map(([lv,n,p,t,mod,id,study])=>'<details class="blueLesson" data-blue="'+lv+'-'+n+'"><summary class="blueEntry"><span class="small">#'+n+'</span><span>'+(t?jp(t):'词形待校')+'</span><span class="small">'+(p?'PDF '+esc(p)+' 页':'物理页待校')+'</span><span aria-hidden="true">＋</span></summary><div class="blueNote"></div></details>').join('')||'<p class="small">本卷没有匹配编号或已核实词形。</p>';
}
function fillBlue(el){
 const [lv,n]=el.dataset.blue.split('-');const r=K.D.blueIndex.find(x=>x[0]===lv&&x[1]===+n);if(!r)return;
 const [,,pg,term,mod,id,study]=r,body=el.querySelector('.blueNote');
 let content=study?'<p><b>怎么用</b>　'+markup(study[0])+'</p>'+jpExample(study[1],study[2])+'<p class="small">本书据此组用法编写的教学例句与译文。</p>':'';
 if(mod&&Number.isInteger(id)){const it=K.D.lex[mod][id];if(it)content+='<details><summary class="textLink">相关词形的辞书卡（可能另有义项）</summary>'+entry(it,mod)+'</details>'}
 body.innerHTML=content+'<p class="small">《蓝宝书大全集》'+esc(lv)+' 卷第 '+n+' 项，PDF 物理第 '+esc(pg)+' 页。</p>';
}
document.addEventListener('toggle',e=>{if(e.target.open&&e.target.matches?.('.blueLesson')&&!e.target.querySelector('.blueNote').childElementCount)fillBlue(e.target)},true);

document.addEventListener('change',e=>{if(e.target.id==='blueLevel'){blueState.level=e.target.value;updateBlue()}});
document.addEventListener('input',e=>{if(e.target.id==='blueQuery'){blueState.query=e.target.value;updateBlue()}});
document.addEventListener('toggle',e=>{if(e.target.id==='blueDirectory'&&e.target.open&&!$('#blueEntries').childElementCount)updateBlue()},true);
const redState={level:'N5',query:'',limit:32};let redCache;
function redDirectory(){
 if(!K.D.redIndex)return '';
 return '<details class="panel blueDirectory" id="redDirectory"><summary><strong>红宝书 · 按词头或原页反查</strong></summary><p class="small">收录可与本地辞书核对的词形和读音。页码是 PDF 物理页；仅在扩展索引中的词，释义按证据保留中文或英文。</p><div class="toolbarLine"><label>卷别 <select id="redLevel">'+['N5','N4','N3','N2','N1'].map(l=>'<option '+(l===redState.level?'selected':'')+'>'+l+'</option>').join('')+'</select></label><input class="search" type="search" id="redQuery" aria-label="按红宝书词头、读音或物理页查找" placeholder="物理页、词头或读音" value="'+esc(redState.query)+'"></div><p class="small" id="redCount"></p><div class="blueEntries" id="redEntries"></div></details>';
}
function redRows(){
 if(redCache)return redCache;const [refs,extra]=K.D.redIndex;
 redCache=refs.map(([lv,pg,i,sourceTerm])=>{const w=K.D.lex.words[i];return [lv,pg,sourceTerm||w.term,w.reading,w.zh,w.en,i]}).concat(extra.map(([lv,pg,t,r,z,en])=>[lv,pg,t,r,z,en,-1])).sort((a,b)=>a[1]-b[1]||a[2].localeCompare(b[2],'ja'));return redCache;
}
function updateRed(){
 const target=$('#redEntries');if(!target)return;
 const q=norm(redState.query.trim()),numeric=/^[0-9]+$/.test(q),rows=redRows().filter(([lv,pg,t,r,z,en])=>lv===redState.level&&(!q||(numeric?Number(q)===pg:[t,r,rom(r),z,en].some(v=>v&&norm(v).includes(q)))));
 $('#redCount').textContent=redState.level+' 卷 · '+rows.length.toLocaleString('zh-CN')+' 个来源位置';
 target.innerHTML=rows.slice(0,redState.limit).map(([lv,pg,t,r,z,en,i])=>'<div class="redEntry"><span class="small">PDF '+pg+'</span><span>'+jp(t,r)+'</span><span class="small">'+esc(z||en||'')+'</span>'+(i<0?'':toolLink('words',K.D.lex.words[i].term,'查核心词'))+'</div>').join('')+(rows.length>redState.limit?'<button class="tinyBtn" data-id="redMore">再看 32 项</button>':'')||'<p class="small">这个卷别没有符合条件的已核词头。</p>';
}
K.actions.redMore=()=>{redState.limit+=32;updateRed()};
document.addEventListener('change',e=>{if(e.target.id==='redLevel'){redState.level=e.target.value;redState.limit=32;updateRed()}});
document.addEventListener('input',e=>{if(e.target.id==='redQuery'){redState.query=e.target.value;redState.limit=32;updateRed()}});
document.addEventListener('toggle',e=>{if(e.target.id==='redDirectory'&&e.target.open&&!$('#redEntries').childElementCount)updateRed()},true);
function reset(m){Object.assign(state,{mod:m,q:'',category:'',pitchSource:'',level:'',connection:'',radical:'',strokes:'',limit:32})}
K.views.tool=arg=>{if(arg&&mods[arg]&&state.mod!==arg)reset(arg);const m=state.mod;$('#main').innerHTML='<header class="pageHead"><div><div class="eyebrow red">离线总查</div><h1>学习工具箱</h1><p>可用汉字、假名、罗马音或中文释义，从词条回到课文。</p></div></header><section class="panel"><div class="toolTabs" role="tablist" aria-label="检索类别">'+Object.entries(mods).map(([k,[n]])=>'<button role="tab" class="'+(m===k?'on':'')+'" data-id="toolTab" data-mod="'+k+'" aria-selected="'+(m===k)+'">'+n+'</button>').join('')+'</div><div class="toolbarLine">'+icon('search')+'<input id="searchBox" class="search" type="search" autocomplete="off" aria-label="搜索工具箱" placeholder="'+({words:'词条、读音或释义，如 手紙、hashi、学习',grammar:'文型或意思，如 ざるを得ない',kanji:'字、部件或读音，如 駅、木、はし',verbs:'动词或配对，如 開く、開ける',topics:'场景或词形，如 顔が広い',expressions:'日语、中文或场景，如 结算'}[m])+'" value="'+esc(state.q)+'"><button id="clearSearch" class="tinyBtn" data-id="clearSearch">清空</button></div><div class="filters">'+filters()+'</div><div class="cardHead"><h3>'+mods[m][0]+'</h3><span class="counter" id="toolCount"></span></div><div id="sourceMatches"></div><div id="toolResults"></div></section>' +(m==='grammar'?blueDirectory():m==='words'?redDirectory():'');update()};
K.actions.toolTab=b=>{reset(b.dataset.mod);goTool(b.dataset.mod)};function goTool(m){K.go('tool',m)}K.actions.moreTools=()=>{state.limit+=32;update()};K.actions.clearSearch=()=>{state.q='';$('#searchBox').value='';update();$('#searchBox').focus()};K.actions.lookup=b=>{reset(b.dataset.mod);state.q=b.dataset.term;goTool(state.mod)};
document.addEventListener('input',e=>{if(e.target.id==='searchBox'){state.q=e.target.value;state.limit=32;update()}});document.addEventListener('change',e=>{const k=e.target.dataset.tfilter;if(k){state[k]=e.target.value;state.limit=32;update()}});document.addEventListener('toggle',e=>{const el=e.target;if(el.open&&el.matches?.('.toolRow')&&!el.querySelector('.toolBody').childElementCount){el.querySelector('.toolBody').innerHTML=entry(data(state.mod)[+el.dataset.i],state.mod,+el.dataset.i)}},true);
document.addEventListener('click',e=>{const el=e.target.closest('.toolRow > summary')?.parentElement;if(el&&!el.open&&!el.querySelector('.toolBody').childElementCount)el.querySelector('.toolBody').innerHTML=entry(data(state.mod)[+el.dataset.i],state.mod,+el.dataset.i)},true);
K.rom=rom;
})();
