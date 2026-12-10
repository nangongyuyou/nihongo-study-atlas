'use strict';
(()=>{
const K=window.Kotoba,{$,$$,esc,markup,jp,icon,playBtn,dialog}=K;
const titles=['入门筑基','初级进阶','中级枢纽','实用高阶','巅峰精通','全能力跨级专题馆'];
const summaries=['从音拍、助词和句尾开始。','把变化、条件和人物关系说清楚。','分清消息来源、语气和敬意。','读准复句关系、新闻数字与书面语。','推断作者立场，辨认公文的界限。','汉字、词义、拟态和惯用说法。'];
const sub=[['book','核心精读'],['lab','动手实验室'],['table','速查与避坑'],['talk','双语例句']];
const labs={1:1,9:2,4:3,5:4,14:5,10:6,15:7,16:8,17:9,19:10,35:11,25:12,30:13,33:14,41:15,13:16};
const artChapter=[31,31,31,31,31,31,31,31,31,31,31,31,31,31,31,31,31,31,31,31,15,14,14,16,5,13,13,17,27,27,27,27,15,22,13,21];
const artPage={},labState={},bluePage={};const lvl=i=>i<5?'N'+(5-i):'跨级';
const part=id=>K.D.course.groups.findIndex(g=>g.includes(id)),L=id=>K.D.lessons[id-1];
const ordered=()=>K.D.course.groups.flat();
function chapterButton(id){const l=L(id);return '<button data-go="lesson" data-arg="'+id+'" class="chapterChoice '+(K.state.done[id]?'finished':'')+'"><span>'+esc(l.title)+'</span>'+icon(K.state.done[id]?'check':'arrow')+'</button>'}
K.courseMenu=rail=>K.D.course.groups.map((g,i)=>'<section class="'+(rail?'railGroup':'levelBlock')+'"><header><span class="lv">'+lvl(i)+'</span><h'+(rail?'3':'2')+'>'+titles[i]+'</h'+(rail?'3':'2')+'></header>'+(rail?'':'<p>'+summaries[i]+'</p>')+'<div class="chapterLinks">'+g.map(chapterButton).join('')+'</div></section>').join('');
const plate=(html,alt)=>'<button type="button" class="plate" data-id="zoomPlate" aria-label="放大图解：'+esc(alt)+'">'+html+'<span class="plateZoom" aria-hidden="true">＋</span></button>';
const row=x=>'<p class="jpExample">'+jp(x.jp,null,true)+'</p><p class="translation cover">'+esc(x.zh)+'</p>';
function coreScenes(l,i){return K.D.art.filter(a=>a.ch===l.id&&a.card===i)}
function moreScenes(l){const rows=K.D.art.filter(a=>a.ch===l.id&&a.card<0);return rows.length?'<details class="panel extraScenes"><summary>本章情景图鉴 · '+rows.length+' 幅</summary>'+rows.map(a=>K.sceneFigure(a,true)).join('')+'</details>':''}
function reviewBar(l){const to=K.reviewTarget;return to?.chapter===l.id&&to.back?'<div class="revisitBar"><button class="tagBtn" data-go="practice" data-arg="'+(to.returnArg||'resume')+'">返回'+(to.returnArg==='wrong'?'错题集':to.returnArg==='correct'?'已答对':'刚才的练习')+'</button></div>':''}
function glossary(l){const xs=l.terms||[];return xs.length?'<section><h3>本章术语</h3><div class="glossaryPills">'+xs.map(t=>'<button type="button" data-id="term" data-term="'+esc(t)+'">'+esc(t)+'</button>').join('')+'</div></section>':''}
K.views.home=()=>{const last=K.state.last||1,p=K.D.art.find(x=>x.id==='21');$('#main').innerHTML='<section class="atlasHero"><div class="heroCopy"><div class="eyebrow"><i></i> N5 — N1　日语自学手册</div><h1>言の庭<span>日语全维学习大典</span></h1><p>从第一句自然日语，到读懂字里行间。</p><div class="btnWrap"><button class="button" data-go="lesson" data-arg="'+last+'">'+(K.state.done[last]||last!==1?'继续学习':'从第一课开始')+icon('arrow')+'</button><button class="textLink" data-go="catalog">看课程目录</button></div></div><figure class="coverArt">'+K.scenePlate(p,true)+'<figcaption><span>本期图解</span><button data-go="lesson" data-arg="15">一份礼物，三种视角 '+icon('arrow')+'</button></figcaption></figure></section><section class="levelRoute" aria-label="分级学习路线">'+titles.slice(0,5).map((t,i)=>'<button data-go="catalog" data-arg="'+lvl(i)+'"><b>'+lvl(i)+'</b><span>'+t+'</span></button>').join('')+'</section><div class="homeGrid"><section id="snow" class="deckCard">'+K.legacyLesson.snow()+'</section><section class="place">'+K.legacyLesson.placeCard()+'</section></div><div class="homeLinks"><button data-go="gallery">'+icon('eye')+'情景图册</button><button data-go="contrasts">'+icon('layers')+'近义辨析图鉴</button><button data-go="tool">'+icon('search')+'离线工具箱</button><button data-go="practice">'+icon('quiz')+'分级练习</button></div>'};
K.views.catalog=arg=>{const selected=['N5','N4','N3','N2','N1','跨级'].indexOf(arg);$('#main').innerHTML='<header class="pageHead"><div><div class="eyebrow">学习路线</div><h1>分级课程</h1><p>38 章语法主线，另设 7 章跨级专题。每章都可以单独开始。</p></div><button class="button" data-go="lesson" data-arg="'+K.state.last+'">继续学习 '+icon('arrow')+'</button></header><nav class="filterPills">'+['全部','N5','N4','N3','N2','N1','跨级'].map((v,i)=>'<button data-go="catalog" data-arg="'+(i?v:'')+'" aria-pressed="'+(selected===i-1)+'">'+v+'</button>').join('')+'</nav><div id="catalogBlocks" class="catalogV2">'+K.courseMenu(false)+'</div>';if(selected!==-1)$$('.levelBlock').forEach((el,i)=>el.hidden=i!==selected)};
function bodyOfCard(c){
 return '<p class="motto">'+markup(c.motto)+'</p><ul class="pointList">'+c.points.map(x=>'<li>'+K.legacyLesson.point(x)+'</li>').join('')+
  '</ul><div class="microCompare">'+row(c)+(c.badJp||c.badNote?'<div class="counterExample"><b>换一种说法</b>'+
  (c.badJp?'<p>'+jp(c.badJp)+'</p>':'')+(c.badNote?'<p>'+markup(c.badNote)+'</p>':'')+'</div>':'')+
  '<p class="reason cover">'+markup(c.why)+'</p></div>';
}
function coreCard(l,c,i,id){
 const scenes=coreScenes(l,i);
 const pane=scenes.map(a=>a.anchors?.length||a.frames?.length?K.v4Scene.render(a,'lean'):K.sceneFigure(a)).join('');
 const details=scenes.map(a=>a.anchors?.length||a.frames?.length?K.v4Scene.separateNotes(a):'').join('');
 return '<article class="workcard v4CoreCard" data-card="'+i+'" id="'+id+'">'+
  '<h3 class="v4CardTitle">'+markup(c.title)+'</h3><div class="v4CardVisual">'+pane+'</div><div class="v4CardText">'+
  (details?'<div class="v4CardAside">'+details+'</div>':'')+bodyOfCard(c)+K.cardMicro(l,i)+'</div></article>';
}
function deepCard(c,l,i){
 const route=l.id===14||[15,16,17,18,19,21,23,28,40].includes(l.id);
 const panels=route?K.deepPattern?.(c,l,i)||'':'';
 const id='deep-ch'+String(l.id).padStart(2,'0')+'-'+(i+1);
 return '<article class="workcard v4DeepCard" id="'+id+'"><h3>'+markup(c.title)+'</h3>'+panels+bodyOfCard(c)+
  K.cardMicro(l,l.cards.length+i)+'</article>';
}
function contrast(c){return '<article class="pairSheet"><h3>'+esc(c.title)+'</h3>'+plate(K.contrastFig(c),c.title)+'<div class="pairNotes">'+c.panels.map(p=>'<div><b>'+markup(p.label)+'</b>'+row(p)+'</div>').join('')+'</div><p>'+markup(c.decision)+'</p><small>'+esc(c.source+' · '+c.locator)+'</small></article>'}
function attached(l){const list=K.D.references.contrasts.filter(r=>r.chapter===l.id);return list.length?'<details class="panel"><summary>图解近义辨析 · '+list.length+' 组</summary>'+list.map(contrast).join('')+'</details>':''}
function credited(l){const refs=K.D.references.chapters.filter(r=>+r.chapter===l.id);return refs.length?'<details class="panel"><summary>原资料精读笔记 · '+refs.length+' 则</summary>'+refs.map(r=>'<article><h3>'+esc(r.title)+'</h3><p>'+markup(r.tip)+'</p><ul>'+r.points.map(t=>'<li>'+markup(t)+'</li>').join('')+'</ul>'+row({jp:r.example,zh:r.translation})+'<small>'+esc(r.source+' · '+r.locator)+'</small></article>').join('')+'</details>':''}
function blue(l){const i=part(l.id);if(i===5)return '';const lv=lvl(i),list=K.D.blueIndex.filter(r=>r[0]===lv);return '<details class="panel"><summary>'+lv+' 蓝宝书原卷 · '+list.length+' 组</summary><p>选编号对读词头、教学用例和原书页。</p><select id="chapterBlue" aria-label="原卷文型编号">'+list.map((r,k)=>'<option value="'+k+'" '+(k===(bluePage[l.id]||0)?'selected':'')+'>'+r[1]+' · '+esc(r[3])+'</option>').join('')+'</select><div id="bluePreview">'+blueRow(list[bluePage[l.id]||0])+'</div></details>'}
function blueRow(r){return '<p>'+markup(r[6][0])+'</p>'+row({jp:r[6][1],zh:r[6][2]})+playBtn(r[6][1])+'<p class="source">蓝宝书大全集 · '+r[0]+' 第 '+r[1]+' 组 · 第 '+r[2]+' 页</p>'}
document.addEventListener('change',e=>{if(e.target.id==='chapterBlue'){const l=K.current,ix=+e.target.value;bluePage[l.id]=ix;$('#bluePreview').innerHTML=blueRow(K.D.blueIndex.filter(r=>r[0]===lvl(part(l.id)))[ix])}});
function rule(l){const r=K.D.course.rows[l.id-1];return '<section class="rulePanel" id="ruleStudy"><div class="ruleCopy"><div class="eyebrow">规则图解</div><h2>'+esc(r.figure)+'</h2><p>'+markup(r.tip)+'</p></div>'+plate(K.ruleFig(l.id),r.figure)+'</section>'}
function coaching(l){return l.coaching?.length?'<details class="panel coaching"><summary>换题实练</summary>'+l.coaching.map(c=>'<article><h3>'+esc(c.title)+'</h3><p>'+markup(c.diagnosis)+'</p><p><strong>复核</strong>　'+markup(c.check)+'</p></article>').join('')+'</details>':''}
function notes(l){
 const base='card-ch'+String(l.id).padStart(2,'0')+'-';
 return reviewBar(l)+'<div class="v4LessonStage"><div class="v4Reading"><div class="v3Core">'+
 l.cards.map((c,i)=>coreCard(l,c,i,base+(i+1))).join('')+'</div>'+rule(l)+
 '<details class="panel deepBlock" id="deepStudy"><summary>进阶细则与特例</summary><div class="lessonGrid">'+
 l.deepCards.map((c,i)=>deepCard(c,l,i)).join('')+'</div></details><div id="afterDeep"></div>'+
 attached(l)+credited(l)+coaching(l)+blue(l)+moreScenes(l)+glossary(l)+
 '<section class="panel v4ChapterExam" id="chapterExam"><h2>本章通关综合测试</h2>'+
 '<button class="button" data-id="startPractice" data-mode="exam" data-param="'+l.id+'">按顺序做本章练习</button>'+
 '<details><summary>本章示例题对读</summary>'+l.micro.map(q=>'<article class="compact"><h3>'+markup(q.prompt)+'</h3><ol>'+
 q.options.map(o=>'<li>'+K.mixed(o)+'</li>').join('')+'</ol><p><b>答案</b>　'+K.mixed(q.options[q.answer])+'</p><p>'+markup(q.explain)+'</p></article>').join('')+'</details></section></div>'+
 '<aside class="v4Companion" aria-label="本卡视觉伴读" hidden></aside></div>';
}
function tables(l){return l.tables.map(t=>'<section class="panel"><div class="cardHead"><h2>'+esc(t.title)+'</h2><button class="tagBtn" data-id="mask">背诵遮罩</button></div><table class="studyTable v2Table"><thead><tr><th>辨识项目</th><th>判断方法</th><th>日语用例</th></tr></thead><tbody>'+t.rows.map(([a,b,c])=>'<tr><th scope="row">'+markup(a)+'</th><td class="cover" data-label="判断">'+markup(b)+'</td><td class="cover" data-label="例">'+jp(c)+'</td></tr>').join('')+'</tbody></table></section>').join('')+'<section class="panel"><h2>易错诊所</h2>'+l.pitfalls.map(v=>'<article class="pit"><div class="counterExample"><b>易混写法</b>'+(v.badJp?'<p>'+jp(v.badJp)+'</p>':'')+'<p>'+markup(v.badNote)+'</p></div><div class="goodExample"><b>这个场景下</b>'+row(v)+'</div><p>'+markup(v.why)+'</p></article>').join('')+'</section>'}
function branch(l){const r=K.D.course.rows[l.id-1],s=labState[l.id]||(labState[l.id]={mode:0,pred:null}),m=s.mode,x=l.id;const jpLine=m?r.jb:r.ja,zh=m?r.zb:r.za;return '<section class="panel chapterLab" data-lab-mode="'+x+'" data-lab-preset="'+esc(l.lab)+'"><div class="eyebrow">本章实验</div><h2>'+esc(r.figure)+'</h2><p>切换情境，选出传达这一视角的表达。</p><div class="labTools" role="group" aria-label="切换情境">'+[r.a,r.b].map((t,i)=>'<button data-id="chLabMode" data-n="'+i+'" aria-pressed="'+(m===i)+'">'+esc(t)+'</button>').join('')+'</div><div class="labCanvas">'+plate(K.ruleFig(x),r.figure)+'<div><p class="labPrompt">'+esc(zh)+'</p><div class="labOptions">'+[r.ja,r.jb].map((s,i)=>'<button data-id="chLabCheck" data-n="'+i+'">'+jp(s)+'</button>').join('')+'</div></div></div>'+(s.pred===null?'':'<div class="feedback '+(m===s.pred?'':'warn')+'" role="status"><b>'+(m===s.pred?'选对了。':'比较另一句。')+'</b> '+markup(r.tip)+'<p>'+jp(jpLine)+' '+playBtn(jpLine)+'</p></div>')+'</section>'}
K.actions.chLabMode=b=>{labState[K.current.id]={mode:+b.dataset.n,pred:null};$('.chapterLab').outerHTML=branch(K.current)};
K.actions.chLabCheck=b=>{labState[K.current.id].pred=+b.dataset.n;$('.chapterLab').outerHTML=branch(K.current)};
function labMount(l){if(!labs[l.id])return;const host=$('#labStage'),ctx={lex:K.D.lex,jp,esc,speak:K.speak,audioLabel:K.audioLabel,openChapter:id=>K.go('lesson',id)};window.KotobaLabs.mount(host,labs[l.id],ctx);K.adaptLabs?.(host)}
K.views.lesson=arg=>{const l=L(+arg)||L(1),i=part(l.id),t=K.state.tabs[l.id]||0,next=ordered()[ordered().indexOf(l.id)+1];K.current=l;K.state.last=l.id;K.save();$('#main').innerHTML='<div class="crumb"><button data-go="catalog" data-arg="'+lvl(i)+'">分级课程</button><span>／ '+lvl(i)+' · '+titles[i]+'</span></div><header class="lessonHead"><div class="eyebrow">'+lvl(i)+'　'+(i===5?'跨级专题':'精读课')+'</div><h1>'+esc(l.title)+'</h1><p>'+markup(l.lead)+'</p>'+(l.intro?'<p class="chapterRibbon">'+markup(l.intro)+'</p>':'')+'</header><nav class="tabs" role="tablist" aria-label="本章栏目">'+sub.map(([k,n],j)=>'<button role="tab" aria-selected="'+(j===t)+'" class="'+(j===t?'on':'')+'" data-id="subtab" data-n="'+j+'">'+icon(k)+n+'</button>').join('')+'</nav><div id="lessonBody" role="tabpanel">'+[()=>notes(l),()=>K.v3Lab(l,()=>branch(l))+(labs[l.id]?'<section id="labStage" class="panel"></section>':''),()=>tables(l),()=>K.legacyLesson.exampleList(l)][t]()+'</div>'+(l.outro?'<p class="nextLinkNote">'+markup(l.outro)+'</p>':'')+'<div class="readActions"><button class="tinyBtn" data-id="master">'+icon('check')+(K.state.done[l.id]?'已学完本章':'标记已学完')+'</button><button class="button" data-go="'+(next?'lesson':'practice')+'" data-arg="'+(next||'')+'">'+(next?'下一章':'去练习')+icon('arrow')+'</button></div>';if(t===1)labMount(l);if(t===0)K.restoreMicroMarks?.($('#lessonBody'));if(t===0&&K.reviewTarget?.chapter===l.id){const hit=document.getElementById(K.reviewTarget.anchor)||document.getElementById('card-ch'+String(l.id).padStart(2,'0')+'-'+(1+K.reviewTarget.card));if(hit){hit.closest('.extraScenes,.deepBlock')?.setAttribute('open','');hit.classList.add('lessonRevisit');requestAnimationFrame(()=>requestAnimationFrame(()=>hit.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})))}}};
K.views.contrasts=()=>{$('#main').innerHTML='<header class="pageHead"><div><div class="eyebrow">学习工具箱</div><h1>近义辨析图鉴</h1><p>认清两幅图变了哪一个条件，再比较对应的例句。</p></div></header><div class="galleryGrid">'+K.D.references.contrasts.map(contrast).join('')+'</div>'};
const toolsView=K.views.tool;K.views.tool=arg=>{toolsView(arg);$('.pageHead').insertAdjacentHTML('afterend','<div class="homeLinks toolGalleryLinks"><button data-go="gallery">'+icon('eye')+'情景图册</button><button data-go="contrasts">'+icon('layers')+'近义辨析图鉴</button></div>')};
Object.assign(K,{plate,contrast,blueRow});
})();