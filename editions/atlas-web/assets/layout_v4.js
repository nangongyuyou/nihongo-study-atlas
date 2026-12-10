'use strict';
(() => {
  const K = window.Kotoba;
  const {$, $$, esc, jp, markup} = K;
  const desktop = matchMedia('(min-width: 1440px)');
  const wide = matchMedia('(min-width: 2200px)');
  const levels = ['N5', 'N4', 'N3', 'N2', 'N1', '跨级专题'];
  let currentIndex, scanFrame = 0;

  function dockNode() {
    let dock = $('#v4Dock');
    if (!dock) {
      dock = document.createElement('aside');
      dock.id = 'v4Dock';
      dock.className = 'v4Dock';
      dock.setAttribute('aria-label', '常驻章节导航');
      $('#main').before(dock);
    }
    return dock;
  }

  function docket(route) {
    if (!desktop.matches) return;
    const dock = dockNode(), active = route === 'lesson' ? K.current : null;
    const collapse = K.state.prefs.dockCollapsed === true;
    const doneMarks=Object.keys(K.state.done).filter(id=>K.state.done[id]).join(',');
    const signature=[active?.id ?? 0,collapse,doneMarks].join('|');
    if(dock.dataset.signature===signature)return;
    dock.dataset.signature=signature;
    const groups = K.D.course.groups;
    const headings = active ? '<nav class="v4Outline" aria-label="本章大纲">' + active.cards.map((c, i) =>
      '<button data-id="v4CardJump" data-card="' + i + '">' + esc(c.title.replaceAll(String.fromCharCode(96), '')) + '</button>').join('') +
      '<button data-id="v4LabJump" data-tab="1">动手实验室</button><button data-id="v4LabJump" data-tab="2">速查与避坑</button></nav>' : '';
    const scroll = dock.querySelector('.v4DockBody')?.scrollTop || 0;
    dock.innerHTML = '<div class="v4DockHead"><button data-id="v4FoldDock" class="tagBtn" aria-expanded="' + !collapse +
      '">' + K.icon('book') + '<span>' + (collapse ? '展开' : '收起目录') + '</span></button></div><div class="v4DockBody">' + headings +
      groups.map((ids, i) => '<details' + ((!active && i === 0 || active && ids.includes(active.id)) ? ' open' : '') +
        '><summary>' + levels[i] + '</summary>' + ids.map(id => {
          const lesson = K.D.lessons[id - 1], done = K.state.done[id] === true;
          return '<button data-go="lesson" data-arg="' + id + '"' + (active?.id === id ? ' aria-current="page"' : '') +
            '><span>' + esc(lesson.title) + '</span>' + K.icon(done ? 'check' : 'arrow') + '</button>';
        }).join('') + '</details>').join('') + '</div>';
    if(scroll)$('.v4DockBody',dock).scrollTop=scroll;
    document.documentElement.classList.toggle('v4DockCollapsed', collapse);
  }

  function companionArt(index) {
    const c = K.current, holder = $('.v4Companion');
    if (!holder || !c || !wide.matches) {
      if (holder) holder.hidden = true;
      return;
    }
    holder.hidden = false;
    if (holder.dataset.activeCard === String(index)) return;
    holder.dataset.activeCard = index;
    const art = K.D.artByCard?.get(c.id + ':' + index) || K.D.art.find(a => a.ch === c.id && a.card === index);
    const card = c.cards[index];
    const side = art?.anchors?.length || art?.frames?.length ? K.v4Scene.render(art, 'companion') : art ? K.sceneFigure(art, true) : '';
    holder.innerHTML = '<div class="v4CompanionBody">' + side +
      '<div class="v4CompanionExample"><h4>这张卡的例句</h4><p>' + jp(card.jp, null, true) +
      ' ' + K.playBtn(card.jp) + '</p><p>' + esc(card.zh) + '</p></div></div>';
    K.v4Scene.scan(holder);
  }

  function readingPosition() {
    scanFrame = 0;
    if (K.route?.[0] !== 'lesson') return;
    const cards = $$('.v4CoreCard');
    if (!cards.length) return;
    const aim = Math.min(330, innerHeight * 0.3);
    let index = 0;
    for (const card of cards) if (card.getBoundingClientRect().top <= aim) index = Number(card.dataset.card);
    if (currentIndex !== index) {
      currentIndex = index;
      for (const button of $$('.v4Outline [data-card]')) {
        if (Number(button.dataset.card) === index) button.setAttribute('aria-current', 'location');
        else button.removeAttribute('aria-current');
      }
    }
    companionArt(index);
  }

  K.afterRoute = route => {
    if(document.documentElement.dataset.v4Route!==route)document.documentElement.dataset.v4Route=route;
    if (!K.D.artByCard) K.D.artByCard = new Map(K.D.art.filter(art => art.card >= 0).map(art => [art.ch + ':' + art.card, art]));
    currentIndex = -1;
    docket(route);
    readingPosition();
    // The exercise renderer already initializes a scene when it inserts the exercise or its preview.
    if(route!=='practice')K.v4Scene.scan(document.body);
  };
  K.actions.v4FoldDock = () => {
    K.state.prefs.dockCollapsed = K.state.prefs.dockCollapsed !== true;
    docket(K.route?.[0]); K.save();
    $('#v4Dock [data-id=v4FoldDock]')?.focus({preventScroll: true});
  };
  const drawer = K.actions.directory;
  K.actions.directory = () => desktop.matches ? K.actions.v4FoldDock() : drawer();
  K.actions.v4CardJump = button => {
    const card = $('.v4CoreCard[data-card="' + Number(button.dataset.card) + '"]');
    if (card) card.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    else if (K.current) K.actions.subtab?.({dataset: {n: '0'}});
  };
  K.actions.v4LabJump = button => K.actions.subtab?.({dataset: {n: button.dataset.tab}});
  const subtab = K.actions.subtab;
  K.actions.subtab = (...args) => {
    subtab(...args);
    K.afterRoute('lesson', K.current?.id);
  };
  function schedulePosition() {
    if (!scanFrame) scanFrame = requestAnimationFrame(readingPosition);
  }
  window.addEventListener('scroll', schedulePosition, {passive: true});
  window.addEventListener('resize', schedulePosition, {passive: true});
  desktop.addEventListener('change', () => { if (K.ready) K.afterRoute(K.route?.[0], K.route?.[1]); });
  wide.addEventListener('change', () => { if (K.ready) K.afterRoute(K.route?.[0], K.route?.[1]); });

  const patterns = {
    14: {labels:['自动词／变化后留下的状态','他动词／有人有意留下结果'],
      key:['が','を・が'], notes:['ドアが開いている','ドアが開けてある']},
    15: {labels:['从给的人看','从得到的人看'], key:['あげる・くれる','もらう'], notes:['友達が手伝ってくれた','友達に手伝ってもらった']},
    16: {labels:['主语承受别人的动作','主语让别人做或被迫做'], key:['受身','使役・使役受身'],
      notes:['先生にほめられた','先生に発表させられた']},
    17: {labels:['抬高动作主体','压低己方朝向对方的动作'], key:['尊敬','謙譲'], notes:['先生がご覧になる','私が拝見する']},
    18: {labels:['对方自己填写','己方提出代为填写'], key:['ご～ください','お／ご～します'], notes:['ご記入ください','私が記入いたします']},
    19: {labels:['后项随条件稳定出现','听到前提后作建议'], key:['と','なら'], notes:['押すと開きます','行くなら、切符を買っておこう']},
    21: {labels:['整个时段的动作','时段内的一次动作'], key:['間','間に'], notes:['待っている間、読んでいた','待っている間に、雨がやんだ']},
    23: {labels:['只否定这个推论','完全排除可能性'], key:['わけではない','わけがない'], notes:['嫌いなわけではない','間に合うわけがない']},
    28: {labels:['完成量达到终点','途中吃力但仍坚持到最后'], key:['切る','抜く'], notes:['読み切る','走り抜く']},
    40: {labels:['自己去敬意对象处','尊长来自己这边'], key:['伺う','お越しになる'], notes:['先生のお宅に伺う','先生がお越しになる']},
  };
  K.deepPattern = (card, lesson, index) => {
    const d = patterns[lesson.id];
    if (!d || index !== 0) return '';
    const uid = 'deep-v4-' + lesson.id;
    return '<section class="v4DeepPattern" data-pattern="' + uid + '"><svg viewBox="0 0 430 92" role="img" aria-label="' +
      esc(d.labels.join('与')) + '"><path d="M58 42 H173 M257 42 H372"/>' +
      ['57','174','256','373'].map((x,i) => '<circle data-node="' + Math.floor(i / 2) +
        '" cx="' + x + '" cy="42" r="18"/>').join('') + '<path class="v4GuideHead" d="M150 31l23 11-23 11M349 31l23 11-23 11"/>' +
      '</svg><div class="v4FrameControls">' + d.key.map((key,i) => '<button class="tagBtn" data-id="v4Pattern" data-case="' +
        i + '" aria-pressed="' + (i === 0) + '">' + jp(key) + '</button>').join('') + '</div>' +
      '<p class="v4PatternText">' + esc(d.labels[0]) + '　' + jp(d.notes[0]) + '</p></section>';
  };
  K.actions.v4Pattern = b => {
    const container = b.closest('[data-pattern]'), d = patterns[Number(container.dataset.pattern.split('-').at(-1))];
    const index = Number(b.dataset.case);
    for (const button of $$('button', container)) button.setAttribute('aria-pressed', String(button === b));
    for (const node of $$('[data-node]', container)) node.classList.toggle('active', Number(node.dataset.node) === index);
    $('.v4PatternText', container).innerHTML = markup(d.labels[index]) + '　' + jp(d.notes[index]);
  };
})();
