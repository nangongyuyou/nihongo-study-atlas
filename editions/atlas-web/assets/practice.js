'use strict';
(() => {
  const K = window.Kotoba;
  const {$, $$, esc, icon, jp, markup} = K;
  const kinds = {
    choice: '语境辨析', spell: '活用与拼写', star: '★ 星号排序', pitch: '声调听辨',
    read: '短文理解', edit: '定位误用', match: '场景配对', core: '主干理解', term: '收藏词条',
  };
  const pageSize=6,resultPageSize=6,initialRows=1;
  let reviewPage=0,resultPage=0,reviewScope='',reviewFiltersOpen=false,reviewCache;
  const preparedReviews=new WeakMap();
  const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
  const tabs = {start: '顺序练习', wrong: '错题集', correct: '已答对'};
  const filter = {chapter: '', card: '', topic: '', kind: ''};
  let session, restoredOwner, pending, source, sequence, archive, byId, byCard, byTopic, cardTopics, topicNames, reviewOrder, orderedBlocks = [];

  function quiz() {
    if (source === K.D.quiz) {restoreCheckpoint();return sequence;}
    source = K.D.quiz;
    byId = new Map([...(K.D.inlineQuiz || []), ...(K.D.knowledgeChecks || []), ...source].map(q => [q.id, q]));
    topicNames = new Map((K.D.knowledgePoints || []).map(t => [t.key,t]));
    byTopic = new Map();cardTopics = new Map();
    byCard = new Map(Object.entries(K.D.pointPractice || {}).map(([key, ids]) => [
      key, ids.map(id => byId.get(id)),
    ]));
    const route = K.D.course.groups.flat();
    sequence = route.flatMap(ch => pointCards(chapter(ch)).flatMap((_, card) => byCard.get(ch + ':' + card) || []));
    const chapterOrder = new Map(route.map((ch, index) => [ch, index]));
    archive = [...source].sort((a, b) => chapterOrder.get(a.ch) - chapterOrder.get(b.ch) || a.card - b.card);
    const formalIds = new Set(archive.map(q=>q.id));
    const practiceBank = [...archive, ...(K.D.knowledgeChecks||[])];
    reviewOrder = [...sequence.filter(q=>!formalIds.has(q.id)), ...practiceBank];
    for(const q of practiceBank){
      if(!topicNames.has(q.knowledgeKey))continue;
      if(!byTopic.has(q.knowledgeKey))byTopic.set(q.knowledgeKey,[]);
      byTopic.get(q.knowledgeKey).push(q);
      const cardKey=q.ch+':'+q.card;
      if(!cardTopics.has(cardKey))cardTopics.set(cardKey,new Set());
      cardTopics.get(cardKey).add(q.knowledgeKey);
    }
    restoreCheckpoint();
    return sequence;
  }

  const chapter = id => K.D.lessons[id - 1];
  const pointCards = lesson => [...(lesson?.cards || []), ...(lesson?.deepCards || [])];
  const cardTitle = (ch, card) => pointCards(chapter(ch))[card]?.title || '本章综合';
  const learned = () => Object.keys(K.state.done).filter(ch => K.state.done[ch]).map(Number);
  const ledger = () => K.state.practice.items;
  const terms = () => Object.values(K.state.practice.terms);

  function fromId(id) {
    quiz();
    return byId.get(id) || K.state.practice.terms[id];
  }

  function reviewInventory(selected) {
    quiz();
    const items=ledger();
    if(reviewCache?.items!==items){
      const lists={wrong:[],correct:[]};
      for(const questions of [reviewOrder,terms()]){
        for(const q of questions){
          const entry=items[q.id];
          if(!entry)continue;
          lists[entry.status].push(q);
        }
      }
      reviewCache={items,lists,counts:{wrong:lists.wrong.length,correct:lists.correct.length}};
    }
    const {lists,counts}=reviewCache;
    return {counts,current:lists[selected]||[]};
  }

  const collection = status => reviewInventory(status).current;

  function record(q, ok, value, grade = ok ? 3 : 1) {
    const old = ledger()[q.id];
    ledger()[q.id] = {
      status: ok ? 'correct' : 'wrong', grade,
      tries: (old?.tries || 0) + 1,
      mistakes: (old?.mistakes || 0) + Number(!ok),
      value: typeof value === 'number' || typeof value === 'string' ? value : '',
      time: Date.now(),
    };
    reviewCache=null;
    K.savePracticeStep(q.id);
  }

  function nav(label, mode, value = '', cls = 'tagBtn') {
    return '<button class="' + cls + '" data-id="startPractice" data-mode="' + mode +
      '" data-param="' + esc(value) + '">' + esc(label) + '</button>';
  }

  function tabLabel(mode,counts) {
    return tabs[mode] + (mode in counts ? ' '+counts[mode] : '');
  }

  function paintPracticeHome(selected,body,counts=reviewInventory().counts) {
    const main=$('#main');
    let pages=$('.practicePages',main);
    const title=selected==='start'?'练习室':tabs[selected];
    const resumeText=session?.finished?'查看上轮结果':'继续当前练习';
    if (!pages) {
      main.innerHTML='<header class="pageHead"><h1>'+title+
        '</h1><button class="button" data-id="resume"'+(session?'':' hidden')+'>'+resumeText+'</button></header>'+
        '<nav class="practiceTabs" aria-label="练习分区">'+Object.keys(tabs).map(mode=>
          '<button class="tagBtn" data-go="practice" data-arg="'+mode+'" aria-pressed="'+(mode===selected)+'">'+
          tabLabel(mode,counts)+'</button>').join('')+'</nav><div class="practicePages"></div>';
      pages=$('.practicePages',main);
    } else {
      // Preserve the tab buttons and their focus when changing the page below.
      const heading=$('h1',main),resume=$('.pageHead [data-id=resume]',main);
      if(heading.textContent!==title)heading.textContent=title;
      if(resume.textContent!==resumeText)resume.textContent=resumeText;
      const hideResume=!session;
      if (resume.hidden!==hideResume) resume.hidden=hideResume;
      for(const button of $$('.practiceTabs button',main)){
        const mode=button.dataset.arg, label=tabLabel(mode,counts), pressed=String(mode===selected);
        if(button.textContent!==label)button.textContent=label;
        if(button.getAttribute('aria-pressed')!==pressed)button.setAttribute('aria-pressed',pressed);
      }
    }
    if (typeof body==='string') {
      pages.innerHTML='<div class="practicePage">'+body+'</div>';
    } else {
      for (const page of [...pages.children]) if (page!==body) page.remove();
      body.inert=false;
    }
    preparedReviews.delete(pages);
    return pages.firstElementChild;
  }

  function dashboard() {
    quiz();
    const learnedChapters = learned(),firstTopic=topicNames.values().next().value;
    const topicOption=t=>'<option value="'+esc(t.key)+'">'+esc(t.title)+' · '+(byTopic.get(t.key)?.length||0)+' 题</option>';
    const dashboardPage=paintPracticeHome('start',
      '<div class="practiceGrid sequentialPractice"><section class="panel"><h2>按章节练</h2>' +
      '<label for="exChapter">选择章节</label><div class="filters"><select id="exChapter">' +
      K.D.course.groups.flat().map(ch => chapter(ch)).map(l => '<option value="' + l.id + '"' + (l.id === K.state.last ? ' selected' : '') + '>' +
        String(l.id).padStart(2,'0') + ' · ' + esc(l.title) + '</option>').join('') + '</select>' +
      nav('开始这一章','chapter','','button') + '</div></section>' +
      '<section class="panel"><h2>按级别练</h2><div class="btnWrap">' +
      levels.map(lv => nav(lv,'level',lv)).join('') + (learnedChapters.length ? nav('已学章节','learned') : '') +
      '</div></section><section class="panel"><h2>原题库</h2><p>原收录题按课程目录和题型排列，可按题型反复练习。</p><div class="btnWrap">' +
      nav('全题顺序','archive') +
      Object.entries(kinds).filter(([kind]) => kind !== 'term').map(([kind,label]) => nav(label,'kind',kind)).join('') +
      '</div></section>' + (firstTopic?'<section class="panel"><h2>按考点练</h2><label for="archiveTopic">选择专项</label><div class="filters"><select id="archiveTopic">'+
      topicOption(firstTopic)+'</select>'+nav('按顺序开始','topic','','button')+'</div></section>':'') + (terms().length ? '<section class="panel"><h2>收藏词条</h2>' + nav('依次回忆收藏词条','term') + '</section>' : '') +
      '</div>' +
      (K.state.history.length ? '<section class="panel"><h3>最近练习</h3>' +
        K.state.history.slice(-5).reverse().map(h =>
          '<div class="skillRow"><span>' + new Date(h.time).toLocaleDateString('zh-CN') + '</span><b>' +
          h.right + ' / ' + h.total + '</b></div>').join('') + '</section>' : ''));
    const topicInput=$('#archiveTopic');
    if (topicInput) {
      const populate = () => {
        if (topicInput.options.length<=1) topicInput.innerHTML=[...topicNames.values()].map(topicOption).join('');
      };
      // The dropdown is still native, but its full list is only needed when a learner interacts with it.
      topicInput.addEventListener('focus',populate,{once:true});
      topicInput.addEventListener('pointerdown',populate,{once:true});
    }
    prepareReviewPages(dashboardPage);
  }

  function prepareReviewPages(dashboardPage) {
    if (!('inert' in HTMLElement.prototype) || reviewFiltersOpen || Object.values(filter).some(Boolean)) return;
    const cache=reviewCache, pages=dashboardPage.parentElement;
    if (!Object.values(cache.counts).some(Boolean)) return;
    const prepare=()=>{
      if (!dashboardPage.isConnected || cache!==reviewCache) return;
      // Layout the first actual page in idle time. Inactive pages cannot be seen, focused, or clicked.
      const panes={};
      for (const [status,questions] of Object.entries(cache.lists)) {
        if (!questions.length) continue;
        const pane=document.createElement('div');
        pane.className='practicePage';
        pane.inert=true;
        pane.innerHTML=reviewPageContent(status,questions,questions,0,true).body;
        pages.append(pane);
        panes[status]=pane;
      }
      preparedReviews.set(pages,{cache,panes});
    };
    if (window.requestIdleCallback) requestIdleCallback(prepare);
    else setTimeout(prepare,32);
  }

  function matches(q) {
    return (!filter.chapter || q.ch === Number(filter.chapter)) &&
      (!filter.card || (q.kind !== 'term' && q.card === Number(filter.card) - 1)) &&
      (!filter.topic || q.knowledgeKey === filter.topic) &&
      (!filter.kind || q.kind === filter.kind);
  }

  function reviewButton(q, label = '回原章看图解', showIcon = true) {
    if (!q.ch || !q.cardAnchor || q.kind === 'term') return '';
    return '<button class="textLink" data-id="focusQuizChapter" data-qid="' + esc(q.id) + '">' +
      esc(label) + (showIcon?' '+icon('arrow'):'') + '</button>';
  }

  function setOptions(names, selected) {
    return names.map(([value,description]) => '<option value="' + esc(value) + '"' +
      (String(value) === selected ? ' selected' : '') + '>' + esc(description) + '</option>').join('');
  }

  function pageControls(page,count,mode,size=pageSize) {
    const pages=Math.ceil(count/size);
    if(pages<=1)return '';
    const jump=(to,label)=>'<button class="tinyBtn" data-id="pagePracticeList" data-list="'+mode+
      '" data-page="'+to+'"'+(to===page?' disabled':'')+'>'+label+'</button>';
    return '<nav class="reviewPager" aria-label="题目列表翻页">'+jump(0,'首页')+jump(Math.max(0,page-1),'上一页')+
      '<span class="small" tabindex="-1">第 '+(page+1)+' / '+pages+' 页 · '+(page*size+1)+'–'+
      Math.min(count,(page+1)*size)+' / '+count+' 题</span>'+jump(Math.min(pages-1,page+1),'下一页')+jump(pages-1,'末页')+'</nav>';
  }

  function filterChoices(current) {
    const chapters = new Set(), types = new Set(), availableTopics = new Set();
    const chapterFilter = Number(filter.chapter), cardFilter = Number(filter.card) - 1;
    for (const q of current) {
      if (q.ch) chapters.add(q.ch);
      types.add(q.kind);
      if ((!chapterFilter || q.ch === chapterFilter) &&
          (cardFilter < 0 || (q.kind !== 'term' && q.card === cardFilter)) &&
          topicNames.has(q.knowledgeKey)) availableTopics.add(q.knowledgeKey);
    }
    return {chapters:[...chapters].sort((a,b)=>a-b),types,availableTopics};
  }

  function filterControls(current) {
    const {chapters,types,availableTopics} = filterChoices(current);
    const headings = filter.chapter ? pointCards(chapter(Number(filter.chapter))) : [];
    return '<label>按章<select data-review-filter="chapter">' +
      setOptions([['','所有章节'],...chapters.map(id=>[id,chapter(id)?.title || '第 '+id+' 章'])],filter.chapter) +
      '</select></label>' + (headings.length ? '<label>考点<select data-review-filter="card">' +
      setOptions([['','本章全部'],...headings.map((card,index)=>[index+1,card.title])],filter.card) + '</select></label>' : '') +
      (availableTopics.size ? '<label>语法专项<select data-review-filter="topic">' +
      setOptions([['','所有专项'],...[...availableTopics].map(key=>[key,topicNames.get(key).title])],filter.topic) +
      '</select></label>' : '') + '<label>题型<select data-review-filter="kind">' +
      setOptions([['','全部题型'],...[...types].map(type=>[type,kinds[type]])],filter.kind) + '</select></label>';
  }

  function completeVisiblePage(host, rows, renderRow, bottomPager='') {
    if (rows.length<=initialRows) return;
    // Paint real, usable rows first. Lay out the rest of this page after that frame.
    host.setAttribute('aria-busy','true');
    const append=()=>{
      if (!host.isConnected) return;
      host.insertAdjacentHTML('beforeend',rows.slice(initialRows).map((q,i)=>renderRow(q,initialRows+i)).join(''));
      if(bottomPager)host.insertAdjacentHTML('afterend',bottomPager);
      host.removeAttribute('aria-busy');
    };
    requestAnimationFrame(()=>{
      if (window.requestIdleCallback) requestIdleCallback(append,{timeout:90});
      else setTimeout(append,40);
    });
  }

  function renderReviewRow(q) {
    const activity=ledger()[q.id];
    const where=[q.ch?'第 '+q.ch+' 章':'',kinds[q.kind],
      activity.status==='correct' && activity.mistakes?'已改正':''].filter(Boolean).join(' · ');
    const prompt=q.kind==='term'?jp(q.term,q.reading||null):esc(q.prompt);
    return '<article class="practiceListItem"><div><p class="small">'+esc(where)+'</p><h3>'+prompt+'</h3>'+
      '</div><div class="btnWrap">'+nav('重做这道','single',q.id)+reviewButton(q,'回原章看图解',false)+'</div></article>';
  }

  function reviewPageContent(status,current,items,index,eager=false) {
    const pager=pageControls(index,items.length,status);
    const filterId='practiceFilters-'+status;
    const summary='<section class="panel practiceReviewSummary">'+
      (items.length ? '<div class="practiceReviewTop">'+
        nav(status==='wrong'?'专项重做这些错题':'重练这些题',status,'','button')+'</div>' : '')+
      '<div class="practiceFilterBox"><button class="tagBtn" aria-controls="'+filterId+'" aria-expanded="'+
      reviewFiltersOpen+'">筛选练习'+(items!==current?'（已筛为 '+items.length+' 道）':'')+
      '</button><div id="'+filterId+'" class="filters practiceReviewFilters"'+(reviewFiltersOpen?'':' hidden')+
      '></div></div></section>';
    const page=items.slice(index*pageSize,(index+1)*pageSize);
    const body=summary+(items.length ? pager+'<div class="practiceCards">'+
      (eager?page:page.slice(0,initialRows)).map(renderReviewRow).join('')+'</div>'+(eager?pager:'') :
      '<p class="small">'+(current.length ? '当前筛选没有题。' : status==='wrong' ?
        '没有待订正的错题。' : '暂时没有答对记录。')+'</p>');
    return {body,page,pager};
  }

  function reviewList(status) {
    const {counts,current} = reviewInventory(status);
    if (filter.chapter && !current.some(q=>q.ch===Number(filter.chapter))) {filter.chapter='';filter.card='';}
    if (filter.kind && !current.some(q=>q.kind===filter.kind)) filter.kind='';
    if (filter.topic && !current.some(q=>q.knowledgeKey===filter.topic &&
        (!filter.chapter || q.ch===Number(filter.chapter)) &&
        (!filter.card || (q.kind!=='term' && q.card===Number(filter.card)-1)))) filter.topic='';
    const filtered = Boolean(filter.chapter || filter.card || filter.topic || filter.kind);
    const items = filtered ? current.filter(matches) : current;
    const scope = [status,filter.chapter,filter.card,filter.topic,filter.kind].join('|');
    if (scope !== reviewScope) {reviewScope=scope;reviewPage=0;}
    reviewPage = Math.max(0,Math.min(reviewPage,Math.ceil(items.length/pageSize)-1));
    const warm=preparedReviews.get($('.practicePages'));
    let pane;
    if (!filtered && !reviewFiltersOpen && reviewPage===0 && warm?.cache===reviewCache && warm.panes[status]) {
      pane=paintPracticeHome(status,warm.panes[status],counts);
    } else {
      const {body,page,pager}=reviewPageContent(status,current,items,reviewPage);
      pane=paintPracticeHome(status,body,counts);
      completeVisiblePage($('.practiceCards',pane),page,renderReviewRow,pager);
    }
    // The options can be much larger than the visible list. Build them only when filters are opened.
    const filterButton=$('.practiceFilterBox > button',pane),filterBody=$('.practiceReviewFilters',pane);
    const populate = () => {if (!filterBody.firstChild) filterBody.innerHTML=filterControls(current);};
    if (reviewFiltersOpen) populate();
    filterButton.addEventListener('click',()=>{
      reviewFiltersOpen = !reviewFiltersOpen;
      filterButton.setAttribute('aria-expanded',String(reviewFiltersOpen));
      filterBody.hidden = !reviewFiltersOpen;
      if (reviewFiltersOpen) populate();
    });
  }

  function restoreCheckpoint() {
    const owner=K.state.practice;
    if(restoredOwner===owner)return;
    restoredOwner=owner;session=null;orderedBlocks=[];
    const saved=owner.checkpoint;
    if(!saved)return;
    const items=saved.ids.map(id=>byId.get(id)||owner.terms[id]);
    if(items.some(q=>!q)){delete owner.checkpoint;return;}
    session={title:saved.title,scope:saved.scope,mode:saved.mode,items,i:saved.i,results:saved.results,
      answered:saved.answered,finished:saved.finished,typed:saved.typed};
    orderedBlocks=[...saved.blocks];
  }

  function checkpoint() {
    const saved=K.state.practice.checkpoint;
    if(saved && session)Object.assign(saved,{i:session.i,results:session.results,
      answered:session.answered,finished:session.finished,blocks:[...orderedBlocks],typed:session.typed||''});
  }

  function loadSession(title, items, scope, mode=scope) {
    if (!items.length) { K.toast('这里暂时没有可以练的题。'); return; }
    session = {title, items, scope, mode, i: 0, results: [], answered: false, finished: false, typed:''};
    orderedBlocks = [];
    K.state.practice.checkpoint={ids:items.map(q=>q.id),title,scope,mode,round:K.makeRoundId()};checkpoint();K.saveNow();
    draw();
    window.scrollTo(0,0);
  }

  function start(mode, param, exact = false) {
    let items = quiz(), title = '', label = '';
    if (mode === 'point') {
      const [ch, card] = param.split('.').map(Number);
      items = byCard.get(ch + ':' + card) || [];
      title = cardTitle(ch, card);
      label = chapter(ch)?.title || '';
    } else if (mode === 'chapter' || mode === 'exam') {
      const ch = Number(exact ? param : $('#exChapter')?.value || param || K.state.last);
      items = items.filter(q => q.ch === ch);
      title = chapter(ch)?.title || '章节练习';
      label = '本章顺序练习';
    } else if (mode === 'level') {
      items = items.filter(q => q.lv === param);
      title = param + ' 顺序练习';
    } else if (mode === 'topic') {
      const key=param || $('#archiveTopic')?.value;
      items=byTopic.get(key)||[];title=topicNames.get(key)?.title||'考点专项';
      label='本考点固定顺序';
    } else if (mode === 'archive') {
      items = archive;
      title = '原题库 · 全题顺序';
    } else if (mode === 'kind') {
      items = archive.filter(q => q.kind === param);
      title = '原题库 · ' + (kinds[param] || '题型练习');
    } else if (mode === 'learned') {
      const have = new Set(learned());
      items = items.filter(q => have.has(q.ch));
      title = '已学章节顺序练习';
    } else if (mode === 'wrong' || mode === 'correct') {
      items = collection(mode).filter(matches);
      title = mode==='wrong' ? '错题专项' : '重练已答对的题';
    } else if (mode === 'term') {
      items = terms();
      title = '收藏词条';
    } else if (mode === 'single') {
      const q = fromId(param);
      items = q ? [q] : [];
      title = '重做这一道';
    } else return;
    loadSession(title, items, label || mode, mode);
  }

  function questionText(text,rubyTargets,quoted=false) {
    if(!rubyTargets?.length)return quoted?markup(text):K.mixed(text);
    const render=phrase=>jp(phrase,null,false,rubyTargets);
    return !quoted && K.isJa(text,false) ? render(text) : markup(text,render);
  }

  function renderOption(q, value, rubyTargets) {
    if (q.optionLang === 'zh') return esc(value);
    if (q.optionLang === 'ja') return jp(value,null,false,rubyTargets);
    if (q.optionLang === 'mixed') {
      const m = /^(.+?)[（(]([^()（）]+)[）)]$/.exec(value);
      if (m) return jp(m[1],null,false,rubyTargets) + '（' + esc(m[2]) + '）';
    }
    return questionText(String(value ?? ''),rubyTargets);
  }

  function starWord(q,word) {
    const ids=q.blockReadings?.[word];
    if(!ids?.length)return jp(word);
    return '<span class="jpn" lang="ja">'+ids.map(i=>{
      const [surface,reading]=K.D.forms[i];
      return reading ? '<ruby>'+esc(surface)+'<rt>'+esc(reading)+'</rt></ruby>' : esc(surface);
    }).join('')+'</span>';
  }

  function starSolution(q,parts){
    return '★ '+starWord(q,parts[q.star])+'　（'+parts.map(w=>starWord(q,w)).join(' ｜ ')+'）';
  }

  function correctOf(q) {
    if (q.kind === 'spell') return q.expect;
    if (q.kind === 'term') return q.answer;
    if (q.kind === 'star') return '★ ' + q.order[q.star] + '　（' + q.order.join(' ｜ ') + '）';
    return q.options[q.answer];
  }

  function checkAnswer(q, value) {
    if (q.kind === 'spell') {
      const normalized = text => {
        const clean=String(text||'').normalize('NFKC').replace(/[ 　。．.!！?？]/g,'').trim();
        return q.answerScript ? clean : K.hira(clean);
      };
      const entry=normalized(value);
      if(q.answerScript==='hiragana'&&!/^[ぁ-ゖゝゞー]+$/.test(entry))return false;
      if(q.answerScript==='katakana'&&!/^[ァ-ヺヽヾー・]+$/.test(entry))return false;
      return [q.expect,...(q.accept||[])].some(answer=>normalized(answer)===entry);
    }
    if (q.kind === 'term') return value === 'know';
    if (q.kind === 'star') {
      const order = orderedBlocks.map(i => q.blocks[i]);
      if (order.length !== q.blocks.length) return null;
      return [q.order, ...(q.alternates || [])].some(words => words.length === order.length &&
        words.every((word, i) => word === order[i]));
    }
    return value === q.answer;
  }

  const grades=['不会','不熟','记住了','很稳'];
  function gradePicker(q, ok, selected, action='setGrade') {
    return '<fieldset class="selfGrade" data-grade-qid="'+esc(q.id)+'"><legend>熟悉度</legend><div>'+
      grades.map((label,i)=>'<button class="gradeBtn" data-id="'+action+'" data-grade="'+(i+1)+'" aria-pressed="'+
        (selected===i+1)+'"'+(!ok&&i===3?' disabled':'')+'><b>'+(i+1)+'</b> '+label+'</button>').join('')+
      '</div><small>只记录自评，不改变对错或出题顺序。</small></fieldset>';
  }
  function setGrade(button) {
    const box=button.closest('[data-grade-qid]'), item=box&&ledger()[box.dataset.gradeQid], g=Number(button.dataset.grade);
    if(button.disabled||!item||![1,2,3,4].includes(g)||(item.status==='wrong'&&g===4))return;
    item.grade=g;K.savePracticeStep(box.dataset.gradeQid);
    $$('[data-grade-qid="'+CSS.escape(box.dataset.gradeQid)+'"] .gradeBtn').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.grade)===g)));
  }
  K.actions.setGrade=setGrade;
  function feedback(q, last) {
    const label = last.ok ? last.corrected ? '已改正，移出错题集。' : '答对了。' : '已收进错题集。';
    const alternative = q.alternates?.length ? '<details><summary>其他可接受的顺序</summary><ul>' +
      q.alternates.map(parts => '<li>' + parts.map(w=>starWord(q,w)).join('') + '</li>').join('') + '</ul></details>' : '';
    const chosenStar=q.kind==='star'&&last.ok&&typeof last.value==='string' ? last.value.split(' ｜ ') : null;
    return '<div class="feedback ' + (last.ok ? '' : 'warn') + '" role="status"><b>' + label + '</b><p>参考答案　' +
      (q.kind==='star' ? starSolution(q,chosenStar?.length===4 ? chosenStar : q.order) : q.kind === 'term' ? esc(correctOf(q)) : renderOption(q,correctOf(q))) + '</p>' +
      (q.explain ? '<p>' + markup(q.explain,q.kind==='star'?w=>starWord(q,w):undefined) + '</p>' : '')+
      (q.tag && q.kind!=='term' ? '<p class="small topicCue">'+esc(q.tag)+(topicNames.has(q.knowledgeKey)?' · '+esc(topicNames.get(q.knowledgeKey).title):'')+'</p>' : '')+ gradePicker(q,last.ok,ledger()[q.id]?.grade ?? (last.ok?3:1)) + alternative +
      (q.distractorReasons?.length ? '<ol>' + q.distractorReasons.map((t,i) =>
        '<li value="' + (i+1) + '">' + markup(t) + '</li>').join('') + '</ol>' : '') +
      (q.src ? '<p class="source">' + esc(q.src) + '</p>' : '') + '</div>';
  }

  function optionLabel(q,i,rubyTargets) {
    return '<span class="optionIndex">'+(i+1)+'</span>'+renderOption(q,q.options[i],rubyTargets);
  }

  function optionButtons(q,action,rubyTargets) {
    return q.options.map((_,i)=>'<button class="qOption" data-id="'+action+'" data-i="'+i+'">'+
      optionLabel(q,i,rubyTargets)+'</button>').join('');
  }

  function showQuestionReadings(q,root,passageSelector,promptSelector,rubyTargets) {
    if (!q.rubyTargets?.length) return;
    const passage=$(passageSelector,root);
    if (passage) passage.innerHTML=questionText(q.passage,rubyTargets);
    $(promptSelector,root).innerHTML=questionText(q.prompt,rubyTargets,true);
    $$('.qOption',root).forEach((button,i)=>{button.innerHTML=optionLabel(q,i,rubyTargets);});
  }

  function exercise(q) {
    if (q.kind === 'spell') return '<label for="spellAnswer">输入答案</label><div class="filters"><input id="spellAnswer" ' +
      'class="field" type="text" autocomplete="off"><button class="button" data-id="submitSpell">判题</button></div><div class="quickKeys">' +
      (q.keys || ['っ','ん','ゃ','ゅ','ょ','て','た','ます','ない']).map(c =>
        '<button class="tinyBtn" data-id="kanaKey" data-k="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>';
    if (q.kind === 'star') return '<p class="ordinary">' + markup(q.frame) +
      '</p><p class="small">点词块放入，点已放入的一块可撤回。★ 在第 ' + (q.star+1) + ' 格。</p><div class="orderSlots">' +
      q.blocks.map((_,i) => '<button data-id="unorder" data-i="' + i + '" class="' + (i===q.star?'starSlot':'') +
        '"><b aria-hidden="true">' + (i===q.star?'★':i+1) + '</b><span></span></button>').join('') +
      '</div><div class="btnWrap v4OrderBlocks">' + q.blocks.map((word,i) =>
        '<button class="tinyBtn" data-id="order" data-i="' + i + '">' + starWord(q,word) + '</button>').join('') +
      '</div><div class="readActions"><button class="tinyBtn" data-id="clearOrder">清空重排</button>' +
      '<button class="button" data-id="submitOrder">提交 ★</button></div>';
    if (q.kind === 'term') return '<details class="recallTerm"><summary>揭开释义</summary><p>' + esc(q.answer) +
      '</p><div class="btnWrap"><button class="tagBtn" data-id="termResult" data-value="know">想对了</button>' +
      '<button class="tagBtn" data-id="termResult" data-value="miss">没想起来</button></div></details>';
    return '<div class="optionGrid">' + optionButtons(q,'choose',session.answered?null:q.rubyTargets) + '</div>';
  }

  function refreshOrder() {
    const q = session?.items[session.i], host = $('#quizOptions');
    if (!host || q?.kind!=='star') return;
    $$('[data-id=unorder]',host).forEach((button,i) => {
      const word = q.blocks[orderedBlocks[i]];
      button.disabled = session.answered || !word;
      button.setAttribute('aria-label', (i===q.star?'星号，':'') + '第 ' + (i+1) + ' 格 ' + (word || '空'));
      button.querySelector('span').innerHTML = word ? starWord(q,word) : '＿';
    });
    $$('[data-id=order]',host).forEach((button,i) => {
      button.disabled = session.answered || orderedBlocks.includes(i);
      button.setAttribute('aria-pressed', String(orderedBlocks.includes(i)));
    });
    $('[data-id=clearOrder]',host).disabled = session.answered || !orderedBlocks.length;
    $('[data-id=submitOrder]',host).disabled = session.answered || orderedBlocks.length!==q.blocks.length;
  }

  function actions(q,last) {
    if (!last) return q.kind==='term' ? '' :
      '<button class="textLink" data-id="giveUpPractice">不会，先看解析</button>';
    return '<div class="readActions">' + reviewButton(q) + '<button class="button" data-id="nextQ">' +
      (session.i+1===session.items.length ? '本轮结果' : '下一题') + icon('arrow') +
      '</button></div><button class="textLink v4MobileReveal" data-id="scrollQuizAnalysis">看解析</button>';
  }

  function markButtons(root,q,value) {
    $$('.qOption',root).forEach((button,i) => {
      button.disabled = true;
      button.classList.toggle('correct',i===q.answer);
      button.classList.toggle('incorrect',i===value && i!==q.answer);
    });
  }

  // The fixed touch controls must not cover the real footer when a reader scrolls down to export a record.
  let dockFrame=0;
  function keepFooterReachable(){
    dockFrame=0;
    const actions=document.querySelector('.v4QuizReview:has(#quizFeedback:not(:empty)) #quizActions');
    if(!actions||innerWidth>=1440)return;
    const footer=document.querySelector('footer');
    if(footer)actions.style.setProperty('--footer-clearance',Math.max(0,innerHeight-footer.getBoundingClientRect().top+6)+'px');
  }
  function scheduleDock(){if(!dockFrame)dockFrame=requestAnimationFrame(keepFooterReachable);}
  window.addEventListener('scroll',scheduleDock,{passive:true});
  window.addEventListener('resize',scheduleDock,{passive:true});

  function updateAnswer(q) {
    const last = session.answered ? session.results.at(-1) : null;
    const host = $('#quizOptions');
    refreshOrder();
    if (last) {
      markButtons(host,q,last.value);
      $$('button,input',host).forEach(node=>{node.disabled=true;});
      if (q.kind==='spell') $('#spellAnswer').value = last.value;
      showQuestionReadings(q,$('.v4QuizStim'),'.quizPassageText','#quizPrompt');
      $('#quizFeedback').innerHTML = feedback(q,last);
    } else if(q.kind==='spell' && session.typed) {$('#spellAnswer').value=session.typed;}
    $('#quizActions').innerHTML = actions(q,last);
    if (last) {$('#quizActions [data-id=nextQ]')?.focus({preventScroll:true});scheduleDock();}
  }

  function answer(value, skip = false) {
    const q = session?.items[session.i];
    if (!q || session.finished || session.answered) return;
    const ok = skip ? false : checkAnswer(q,value);
    if (ok === null) {K.toast('先放完四个词块再提交。'); return;}
    const corrected = ok && ledger()[q.id]?.status==='wrong';
    const item = {id:q.id,ok,corrected,value};
    session.answered=true;
    session.results.push(item);
    checkpoint();
    record(q,ok,value);
    updateAnswer(q);
  }

  function finish() {
    session.finished=true;resultPage=0;
    const right=session.results.filter(r=>r.ok).length;
    const summary={time:Date.now(),right,total:session.results.length};
    K.state.history.push(summary);
    K.state.history=K.state.history.slice(-25);
    checkpoint();
    // Answers are durable before this click. Store a small closure receipt, then save the full summary after paint.
    K.rememberRoundClosure(summary);K.save();
    const finished=session,route=K.route;
    requestAnimationFrame(()=>{
      if (session!==finished || K.route!==route) return;
      if(window.scrollX||window.scrollY)window.scrollTo(0,0);
      result();
    });
  }

  function result() {
    const correct=session.results.filter(r=>r.ok).length;
    const missed=session.results.filter(r=>!r.ok);
    resultPage=Math.max(0,Math.min(resultPage,Math.ceil(missed.length/resultPageSize)-1));
    const offset=resultPage*resultPageSize,pager=pageControls(resultPage,missed.length,'result',resultPageSize);
    const visible=missed.slice(offset,offset+resultPageSize).map(r=>fromId(r.id));
    $('#main').innerHTML='<div class="examLayout v4Exam"><section class="panel"><h1>本轮练习完成</h1><p>' +
      esc(session.title) + '　答对 ' + correct + ' / ' + session.results.length + ' 道</p><div class="btnWrap">' +
      (missed.length ? '<button class="button" data-id="repeatMistakes">只重做本轮错题（' + missed.length + '）</button>' : '') +
      '<button class="tagBtn" data-id="repeatSequence">从头再做</button><button class="tagBtn" data-go="practice" data-arg="wrong">打开错题集</button>' +
      '<button class="tagBtn" data-go="practice" data-arg="correct">查看已答对</button></div></section>' +
      (missed.length ? '<section class="panel practiceResults"><h2>本轮错题</h2>'+pager +
        '<div class="practiceResultItems">'+visible.slice(0,initialRows).map(renderRow).join('')+'</div></section>':'')+'</div>';
    completeVisiblePage($('.practiceResultItems'),visible,renderRow,pager);

    function renderRow(q,i) {
      return '<article class="compact practiceResultRow"><h3>'+(offset+i+1)+' · '+esc(q.prompt||q.term)+'</h3>'+
        '<div class="practiceResultReason" data-result-question="'+esc(q.id)+'"><button class="tagBtn" data-id="togglePracticeReason" '+
        'aria-expanded="false" aria-controls="result-reason-'+esc(q.id)+'">展开解析</button><div id="result-reason-'+esc(q.id)+'" hidden></div></div>'+
        '<div class="btnWrap">'+nav('重做这道','single',q.id)+reviewButton(q,'回原章看图解',false)+'</div></article>';
    }
  }

  function draw() {
    if (!session) {dashboard();return;}
    if (session.finished) {result();return;}
    const q=session.items[session.i];
    const masked=!session.answered?q.rubyTargets:null;
    const passage=q.passage ? '<div class="readingPassage"><span class="quizPassageText">'+questionText(q.passage,masked)+'</span>'+
      (q.kind==='read' ? '<p>'+K.playBtn(q.passage,'tts')+'</p>':'')+'</div>' : '';
    const art=q.cardAnchor && q.kind!=='term' && (K.D.artByCard?.get(q.ch+':'+q.card)||K.D.art.find(a=>a.ch===q.ch&&a.card===q.card));
    const cue=q.kind==='term' ? jp(q.term,q.reading||null) : questionText(q.prompt,masked,true);
    $('#main').innerHTML='<div class="examLayout v4Exam"><div class="crumb"><button data-go="practice" data-arg="start">练习室</button> / '+
      markup(['topic','point'].includes(session.mode)?'本考点顺序练习':session.title)+'</div><div class="v4QuizGrid" data-question-id="'+esc(q.id)+'"><section class="panel v4QuizStim">'+
      '<div class="cardHead"><span class="eyebrow red">'+esc(kinds[q.kind])+'</span><span class="counter">第 '+(session.i+1)+' / '+session.items.length+
      ' 题</span></div><p class="quizKind"><span class="lv">'+esc(q.lv||'')+'</span></p>'+
      passage+'<h2 class="qPrompt" id="quizPrompt" tabindex="-1">'+cue+'</h2>'+
      (q.sound?'<p>'+K.playBtn(q.sound,q.reading||'',q.blindSound)+'</p>':'')+'<div id="quizOptions">'+exercise(q)+'</div></section>'+
      '<aside class="panel v4QuizReview" aria-label="题目解析和操作"><div class="sequenceProgress"><div class="meter" aria-hidden="true"><i style="width:'+
      (session.i+1)/session.items.length*100+'%"></i></div></div><div id="quizFeedback" aria-live="polite"></div><div id="quizActions"></div>'+
      (art?'<details class="quizMiniArt"><summary>回看本课图解</summary><div class="quizArtBody"></div></details>':'')+
      '<p class="quizHotkeys small">1–4 选项／答后自评 · Enter 提交或继续 · R / 空格播放 · A 图上标注 · Esc 关闭</p></aside></div></div>';
    updateAnswer(q);
    const preview=$('.quizMiniArt');
    if(preview)preview.addEventListener('toggle',()=>{
      const host=$('.quizArtBody',preview);
      if(preview.open&&!host.hasChildNodes()){host.innerHTML=K.scenePlate(art,false);K.v4Scene?.scan(host);}
    });
    K.v4Scene?.scan($('#main'));
  }

  function oneMicro(lesson,card) {
    quiz();
    const tier = byCard.get(lesson.id+':'+card)||[];
    return tier.find(q=>['choice','edit','match'].includes(q.kind)&&q.options?.length===4&&
      !q.blindSound) ||
      tier.find(q=>['choice','edit','match','core'].includes(q.kind)&&q.options?.length===4&&!q.blindSound);
  }

  function microMarkup(q) {
    const known=ledger()[q.id],rubyTargets=known?null:q.rubyTargets;
    return '<div class="cardMicroQuestion" data-micro-id="'+esc(q.id)+'">'+
      (q.passage?'<p class="cardMicroPassage">'+questionText(q.passage,rubyTargets)+'</p>':'')+
      '<p class="cardMicroPrompt">'+questionText(q.prompt,rubyTargets,true)+'</p>'+
      '<div class="cardMicroOptions">'+optionButtons(q,'microChoice',rubyTargets)+'</div><div class="cardMicroFeedback" aria-live="polite">'+
      (known ? feedback(q,{ok:known.status==='correct',corrected:known.status==='correct'&&known.mistakes>0}) : '')+
      '</div></div>';
  }

  function furtherPractice(ch,card){
    const topics=cardTopics.get(ch+':'+card);
    if(!topics?.size)return '';
    return '<details class="pointTopics"><summary>分考点顺序练（'+topics.size+'）</summary><div class="btnWrap">'+
      [...topics].map(key=>nav(topicNames.get(key).title+' · '+byTopic.get(key).length+' 题','topic',key)).join('')+
      '</div></details>';
  }

  K.cardMicro = (lesson,i) => {
    const q=oneMicro(lesson,i), count=byCard.get(lesson.id+':'+i)?.length||0;
    if (!q && !count) return '';
    return '<section class="cardMicro"><h4>即学即测</h4>'+(q?microMarkup(q)+'<button class="textLink" data-id="redoMicro" data-qid="'+
      esc(q.id)+'"'+(ledger()[q.id]?'':' hidden')+'>再答一次</button>':'')+
      nav('按顺序练本考点'+(count?'（'+count+' 道）':''),'point',lesson.id+'.'+i,'button')+furtherPractice(lesson.id,i)+'</section>';
  };

  K.restoreMicroMarks = root => {
    $$('[data-micro-id]',root).forEach(node=>{
      const q=fromId(node.dataset.microId), known=q&&ledger()[q.id];
      if (known) markButtons(node,q,known.value);
    });
  };
  K.actions.microChoice=button=>{
    const node=button.closest('[data-micro-id]'), q=fromId(node.dataset.microId);
    if (!q || button.disabled) return;
    const value=Number(button.dataset.i), ok=checkAnswer(q,value);
    const corrected=ok&&ledger()[q.id]?.status==='wrong';
    record(q,ok,value);
    markButtons(node,q,value);
    showQuestionReadings(q,node,'.cardMicroPassage','.cardMicroPrompt');
    $('.cardMicroFeedback',node).innerHTML=feedback(q,{ok,corrected,value});
    const redo=$('[data-id=redoMicro]',node.closest('.cardMicro'));
    if(redo)redo.hidden=false;
  };
  K.actions.redoMicro=button=>{
    const node=$('[data-micro-id]',button.closest('.cardMicro')), q=fromId(button.dataset.qid);
    if (!q||!node) return;
    $('.cardMicroFeedback',node).replaceChildren();
    showQuestionReadings(q,node,'.cardMicroPassage','.cardMicroPrompt',q.rubyTargets);
    $$('.qOption',node).forEach(o=>{o.disabled=false;o.classList.remove('correct','incorrect');});
    button.hidden=true;
  };

  function findReviewRow(button) {
    const {mod,term}=button.dataset, reading=button.dataset.reading||'';
    const source=K.D.lex[mod];
    if (!Array.isArray(source)) return null;
    const indexed=source[Number(button.dataset.index)];
    const row=indexed?.term===term?indexed:source.find(x=>x.term===term&&(!reading||x.reading===reading));
    if (!row) return null;
    const answer=[row.zh||row.editorialZh||row.meaning||row.exampleZh, mod==='grammar'?row.connection:'',
      reading||row.reading].filter(Boolean).join('　');
    if (!answer) return null;
    const id='term:'+mod+':'+encodeURIComponent(term+'|'+reading+'|'+answer.slice(0,36)).slice(0,220);
    return {id,mod,term,reading,answer,kind:'term',tag:'收藏词条',ch:Number(row.chapter||row.ch||0),lv:row.level||''};
  }

  K.actions.reviewTerm=button=>{
    const item=findReviewRow(button);
    if (!item){K.toast('这个词条暂时没有可保存的简明释义。');return;}
    K.state.practice.terms[item.id]=item;
    reviewCache=null;
    K.saveNow();
    button.textContent='已加入收藏词条';
    button.setAttribute('aria-pressed','true');
  };

  K.practiceCounts=()=>reviewInventory().counts;
  K.actions.startPractice=button=>{
    const {mode,param}=button.dataset;
    if (K.route?.[0]==='practice')start(mode,param);
    else {pending={mode,param};K.go('practice','from-card');}
  };
  K.actions.focusQuizChapter=button=>{
    const q=fromId(button.dataset.qid);
    if (!q?.ch)return;
    const tab=K.route?.[1];
    const returnArg=$('.v4QuizGrid') && session && !session.finished ? 'resume' : (['wrong','correct'].includes(tab) ? tab : 'start');
    K.reviewTarget={chapter:q.ch,anchor:q.cardAnchor,card:q.card??0,questionId:q.id,back:true,returnArg};
    K.state.tabs[q.ch]=0;K.save();K.go('lesson',q.ch);
  };
  K.actions.pagePracticeList=button=>{
    const page=Number(button.dataset.page),kind=button.dataset.list;
    if(!Number.isInteger(page)||page<0)return;
    if(kind==='result'){resultPage=page;result();}
    else if(kind==='wrong'||kind==='correct'){reviewPage=page;reviewList(kind);}
    const at=$('.reviewPager span');if(at){at.focus({preventScroll:true});at.scrollIntoView({block:'nearest'});}
  };
  K.actions.choose=button=>answer(Number(button.dataset.i));
  K.actions.giveUpPractice=()=>answer('',true);
  K.actions.order=button=>{if(session?.answered||orderedBlocks.includes(Number(button.dataset.i)))return;orderedBlocks.push(Number(button.dataset.i));refreshOrder();checkpoint();K.savePracticeStep();};
  K.actions.unorder=button=>{if(!session?.answered){orderedBlocks.splice(Number(button.dataset.i),1);refreshOrder();checkpoint();K.savePracticeStep();}};
  K.actions.clearOrder=()=>{if(!session?.answered){orderedBlocks=[];refreshOrder();checkpoint();K.savePracticeStep();}};
  K.actions.submitOrder=()=>answer(orderedBlocks.map(i=>session.items[session.i].blocks[i]).join(' ｜ '));
  K.actions.submitSpell=()=>{const v=$('#spellAnswer')?.value.trim();if(v)answer(v);else K.toast('先写下答案。');};
  K.actions.kanaKey=button=>{
    const field=$('#spellAnswer');if(!field||field.disabled)return;
    field.setRangeText(button.dataset.k,field.selectionStart,field.selectionEnd,'end');field.dispatchEvent(new Event('input',{bubbles:true}));field.focus();
  };
  K.actions.termResult=button=>answer(button.dataset.value);
  K.actions.nextQ=()=>{
    if(!session?.answered||session.finished)return;
    if(session.i+1===session.items.length){finish();return;}
    session.i+=1;session.answered=false;orderedBlocks=[];session.typed='';checkpoint();K.savePracticeStep();draw();window.scrollTo(0,0);
  };
  K.actions.repeatSequence=()=>{if(session)loadSession(session.title,session.items,session.scope,session.mode);};
  K.actions.repeatMistakes=()=>{
    if(!session)return;
    loadSession('本轮错题专项',session.results.filter(r=>!r.ok).map(r=>fromId(r.id)).filter(Boolean),'wrong');
  };
  K.actions.resume=()=>{K.reviewTarget=null;draw();};
  K.actions.scrollQuizAnalysis=()=>$('#quizFeedback')?.scrollIntoView({block:'start',behavior:
    matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  K.views.practice=arg=>{
    quiz();
    if(arg==='resume'&&session){K.actions.resume();return;}
    if(arg==='from-card'&&pending){
      const desired=pending;pending=null;start(desired.mode,desired.param,true);if(!$('#quizPrompt'))dashboard();return;
    }
    if(arg==='wrong'||arg==='correct')reviewList(arg);
    else dashboard();
  };
  K.actions.togglePracticeReason = button => {
    const host=button.closest('.practiceResultReason'),body=host.lastElementChild,show=body.hidden;
    if (show && !body.hasChildNodes()) body.innerHTML=feedbackForResult(fromId(host.dataset.resultQuestion));
    body.hidden=!show;
    button.textContent=show?'收起解析':'展开解析';
    button.setAttribute('aria-expanded',String(show));
  };

  function feedbackForResult(q) {
    const answer=q.kind==='star' ? starSolution(q,q.order) :
      q.kind==='term' ? esc(correctOf(q)) : renderOption(q,correctOf(q));
    return '<p>参考答案　'+answer+'</p><p>'+
      markup(q.explain||'',q.kind==='star'?w=>starWord(q,w):undefined)+'</p>';
  }

  document.addEventListener('input',event=>{
    if(event.target.id==='spellAnswer'&&session&&!session.answered){
      session.typed=event.target.value;checkpoint();K.savePracticeStep();
    }
  });
  document.addEventListener('change',event=>{
    const type=event.target.dataset.reviewFilter;
    if(!type)return;
    filter[type]=event.target.value;
    if(type==='chapter')filter.card='';
    reviewList(K.route[1]);
    $('select[data-review-filter="'+type+'"]')?.focus({preventScroll:true});
  });
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||
       K.route?.[0]!=='practice'||!$('#quizPrompt')||$('.dialog,.lightbox'))return;
    if(e.target.id==='spellAnswer'&&e.key==='Enter'){e.preventDefault();K.actions.submitSpell();return;}
    if(e.target.closest('input,textarea,select,[contenteditable=true]'))return;
    let selected;
    if(/^[1-4]$/.test(e.key)&&session.answered) selected=$('#quizFeedback [data-id=setGrade][data-grade="'+e.key+'"]');
    else if(/^[1-4]$/.test(e.key)&&!session.answered) selected=$('#quizOptions [data-id=choose][data-i="'+(Number(e.key)-1)+'"],#quizOptions [data-id=order][data-i="'+(Number(e.key)-1)+'"]');
    else if(e.key==='Enter'){
      if(e.target.matches('summary,a,button[data-id=nextQ]'))return;
      selected=$('#quizActions [data-id=nextQ]')||$('#quizOptions [data-id=submitOrder]:not(:disabled)');
    }else if(e.key.toLowerCase()==='r'||e.key===' '&&!e.target.matches('summary'))selected=$('.v4QuizStim [data-id=speak]');
    if(selected&&!selected.disabled){e.preventDefault();selected.click();}
  });
})();
