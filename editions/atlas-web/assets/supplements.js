'use strict';
(()=>{
const K=window.Kotoba,{$,esc,jp,markup}=K;
const previous=K.views.lesson;
function fileLabel(s){return String(s).replace(/\.pdf$/i,'')}
function compoundPanel(items){
 return '<details class="panel"><summary>词的来历 · 30 张拆词卡</summary><p>先读整个词，再看构词线索。括号里的拆法来自《複合語起源》，整词读音另用 JMdict 核对。</p><div class="originCards">'+items.map(r=>'<article><h3>'+jp(r.term,r.reading)+'</h3><p>'+esc(r.analysis)+'</p><p>'+markup(r.note)+'</p></article>').join('')+'</div></details>'
}
function readingCard(r){return '<article><h3>'+esc(r.tag)+'</h3><p class="jpExample">'+jp(r.cue)+'</p><p>'+markup(r.core)+'</p><p class="reason">'+markup(r.trap)+'</p><small>'+esc(fileLabel(r.source)+' · 第 '+r.page+(r.endPage!==r.page?'–'+r.endPage:'')+' 页')+'</small></article>'}
function readingPanel(rows){
 return '<details class="panel"><summary>读原书的开段 · '+rows.length+' 则</summary><p>先找日文路标，再判断它连接哪两部分。这些是原页开段观察，不是原题答案。</p><label>选择篇目 <select id="readingCorpusChoice">'+rows.map((r,i)=>'<option value="'+i+'">'+r.sourceUnit+' · '+esc(r.sourceTitle)+'</option>').join('')+'</select></label><div id="readingCorpusPreview">'+readingCard(rows[0])+'</div></details>'
}
document.addEventListener('change',e=>{if(e.target.id==='readingCorpusChoice'){const rows=K.D.references.readingCorpus.filter(x=>x.chapter===K.current.id);$('#readingCorpusPreview').innerHTML=readingCard(rows[Number(e.target.value)])}});
K.views.lesson=arg=>{previous(arg);const l=K.current,mount=$('#afterDeep');if(!mount)return;const corpus=K.D.references.readingCorpus.filter(r=>r.chapter===l.id);if(corpus.length)mount.insertAdjacentHTML('beforebegin',readingPanel(corpus));if(l.id===28&&K.D.references.compounds.length)mount.insertAdjacentHTML('beforebegin',compoundPanel(K.D.references.compounds))};
})();