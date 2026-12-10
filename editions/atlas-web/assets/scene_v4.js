'use strict';
(() => {
  const K = window.Kotoba;
  const {$, $$, esc, jp, markup, playBtn} = K;
  const controls = new Map(), decoded = new Map();
  const nums = ['①', '②', '③', '④'];
  let serial = 0;
  let watcher, playingScene;

  function artFor(id) {
    if (!K.D.artById) K.D.artById = new Map(K.D.art.map(art => [art.id, art]));
    return K.D.artById.get(String(id));
  }

  function controller(art) {
    if (!controls.has(art.id)) controls.set(art.id, {frame: 0, focus: 0, hover: 0, pending: 0, timer: 0});
    return controls.get(art.id);
  }

  function frames(art) {
    return art.frames?.length > 1 ? art.frames : (art.annotationViews || [art]);
  }

  function frameId(art, frame) {
    return frame.image || art.id;
  }

  function src(id) {
    const bytes = window.KotoArt?.[id];
    return bytes ? 'data:image/' + (window.KotoArtFormat || 'webp') + ';base64,' + bytes : 'assets/illustrations/' + encodeURIComponent(id) + '.webp';
  }

  function drawing(art, frame, eager) {
    const id = frameId(art, frame), title = frame.label || art.title;
    const vector = window.KotoSceneVectors?.[id];
    if (vector && !window.KotoArt?.[id]) {
      return '<svg class="v4Drawing" data-artwork="' + esc(id) + '" viewBox="0 0 195 130" preserveAspectRatio="none" role="img" aria-label="' +
        esc(title) + '"><title>' + esc(title) + '</title>' + vector + '</svg>';
    }
    return '<img class="v4Drawing" data-artwork="' + esc(id) + '" src="' + src(id) + '" width="1024" height="683" loading="' +
      (eager ? 'eager' : 'lazy') + '" decoding="async" alt="' + esc(title) + '">';
  }

  function preload(art, index) {
    const id = frameId(art, frames(art)[index]);
    if (window.KotoSceneVectors?.[id] && !window.KotoArt?.[id]) return Promise.resolve();
    if (!decoded.has(id)) {
      const image = new Image();
      image.src = src(id);
      const promise = image.decode().catch(error => { decoded.delete(id); throw error; });
      decoded.set(id, promise);
    }
    return decoded.get(id);
  }

  function accentLine(d) {
    const h = d.accentHint;
    return h ? '<small class="source">辞书形 ' + jp(h.term, h.reading) + ' ' + K.pitchSvg(h.reading, h.accent) + '</small>' : '';
  }

  function dialogue(d) {
    return '<div class="v4Dialogue">' + (d.role ? '<b class="speaker">' + esc(d.role) + '</b>' : '') +
      '<p class="jpExample">' + jp(d.jp, null, true) + '</p><p class="translation cover">' + esc(d.zh) +
      '</p>' + accentLine(d) + playBtn(d.jp, 'tts') + '</div>';
  }

  function chart(frame, textOnly) {
    const c = frame.chart;
    if (!c) return '';
    const {x, baselineY, currentY, step, cellWidth, cellHeight, units, base, remaining} = c;
    if (textOnly) {
      return [0, 3, 7, 10].map(i => '<text class="v4ChartText" x="' + (x + i * step) + '" y="' + (c.ticksY || baselineY + 65) +
        '">' + i * 10 + '%</text>').join('') +
        '<text class="v4ChartText" x="' + (x + 4) + '" y="' + (baselineY - 11) + '">原来</text>' +
        '<text class="v4ChartText" x="' + (x + 4) + '" y="' + (currentY - 11) + '">现在剩 ' + remaining + ' 成</text>';
    }
    const row = (y, filled) => Array.from({length: units}, (_, i) =>
      '<rect class="v4ChartCell ' + (i < filled ? 'v4ChartSolid' : '') + '" x="' + (x + i * step) +
      '" y="' + y + '" width="' + cellWidth + '" height="' + cellHeight + '" rx="2"/>').join('');
    return '<g aria-hidden="true">' + row(baselineY, base) + row(currentY, remaining) + '</g>';
  }

  function badge(x, y, text, kind = '') {
    const width = Math.max(53, Array.from(String(text)).length * 23 + 21);
    const bx = Math.max(8, Math.min(1016 - width, x)), by = Math.max(10, Math.min(627, y));
    return '<g class="v4Badge ' + kind + '" transform="translate(' + bx + ' ' + by + ')"><rect rx="13" width="' +
      width + '" height="42"/><text x="' + width / 2 + '" y="29" text-anchor="middle">' + esc(text) + '</text></g>';
  }

  function overlay(frame) {
    const id = 'arrow-v4-' + (++serial);
    const lines = frame.lines || [], anchors = frame.anchors || [];
    return '<svg class="v4Annotations" viewBox="0 0 1024 683" preserveAspectRatio="none" aria-label="画面标注">' +
      '<defs><marker id="' + id + '" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="5" markerHeight="5" orient="auto-start-reverse">' +
      '<path class="v4ArrowHead" d="M0 0 12 6 0 12 2 6z"/></marker></defs>' + chart(frame, false) +
      '<g class="v4Marks">' + chart(frame, true) +
      (frame.divider ? '<path class="v4Divider" d="M' + frame.divider + ' 22v639"/>' : '') +
      lines.map(l => {
        const curve = Number.isFinite(l.cx) && Number.isFinite(l.cy);
        const d = 'M' + l.x1 + ' ' + l.y1 + (curve ? ' Q' + l.cx + ' ' + l.cy + ' ' : ' L') + l.x2 + ' ' + l.y2;
        return '<g aria-hidden="true" data-anchor="' + (l.n || 0) + '"><path class="v4ArrowBack" d="' + d + '"/>' +
          '<path class="v4Arrow" d="' + d + '" marker-end="url(#' + id + ')"/></g>';
      }).join('') +
      (frame.pills || []).map(p => badge(p.x, p.y, p.text)).join('') +
      anchors.map((a, i) => {
        const n = a.n || i + 1, r = a.r || 36;
        const x = a.badgeX ?? Math.max(23, Math.min(1001, a.x - r * 0.78));
        const y = a.badgeY ?? Math.max(24, Math.min(660, a.y - r * 0.83));
        const shape = a.w && a.h ? '<rect x="' + (a.x - a.w / 2) + '" y="' + (a.y - a.h / 2) +
          '" width="' + a.w + '" height="' + a.h + '" rx="12"/>' :
          '<ellipse cx="' + a.x + '" cy="' + a.y + '" rx="' + r + '" ry="' + (a.ry || r) + '"/>';
        return '<g class="v4Target" data-anchor="' + n + '" data-id="v4Target" role="button" tabindex="0" aria-label="' + esc(a.label) + '">' +
          '<g class="v4Ring" aria-hidden="true">' + shape + '</g><circle class="v4NumberHit" cx="' + x + '" cy="' + y + '" r="37"/>' +
          '<circle class="v4Number" cx="' + x + '" cy="' + y + '" r="20"/><text x="' + x + '" y="' + (y + 8) +
          '" text-anchor="middle" aria-hidden="true">' + (nums[n - 1] || n) + '</text></g>';
      }).join('') + '</g></svg>';
  }

  function aside(art, frame) {
    const points = frame.anchors || [], details = frame.jp ? [frame] : art.dialogues || [];
    return (frame.change ? '<p class="v4Change">' + markup(frame.change) + '</p>' : '') +
      (points.length ? '<div class="v4Steps"><h4>看图逐点精讲</h4>' + points.map((a, i) =>
        '<button class="v4Step" data-id="v4Target" data-anchor="' + (a.n || i + 1) + '"><b>' + nums[i] +
        ' ' + esc(a.label) + '</b><span>' + markup(a.tip || '') + '</span></button>').join('') + '</div>' : '') +
      (details.length ? '<div class="v4Dialogues">' + details.map(dialogue).join('') + '</div>' : '') +
      (art.trap ? '<p class="v4Trap"><b>避坑</b> ' + markup(art.trap) + '</p>' : '');
  }

  function frameControls(art, index) {
    const list = frames(art);
    if (list.length === 1) return '';
    return '<div class="v4FrameControls" role="group" aria-label="切换图解状态">' +
      list.map((f, i) => '<button type="button" class="tagBtn" data-id="v4Frame" data-frame="' +
        i + '" aria-pressed="' + (i === index) + '">' + esc(f.label) + '</button>').join('') +
      (art.frames?.length > 1 ? '<button type="button" class="textLink v4Play" data-id="v4Play">' +
        (controller(art).timer ? '暂停演变' : '逐步播放') + '</button>' : '') + '</div>';
  }

  function toggleMarkup(box) {
    return '<button class="v4AnnoToggle" data-id="v4Annotation" aria-pressed="' + (K.state.prefs.annotation !== false) +
      '">' + (box ? '标注 ' : '图上标注 ') + (K.state.prefs.annotation !== false ? '开' : '关') + '</button>';
  }

  function viewport(art, frame) {
    return '<div class="v4ArtViewport"><div class="v4Layers"><div class="v4Layer current">' + drawing(art, frame, false) + '</div></div>' +
      '<div class="v4AnnotationLayer">' + overlay(frame) + '</div></div>';
  }

  function artButtons(art) {
    return '<div class="v4ArtButtons">' + toggleMarkup(true) + '<button data-id="zoomV4Scene" aria-label="放大 ' +
      esc(art.title) + '">' + K.icon('full') + '</button></div>';
  }

  function render(art, mode = 'full') {
    const index = controller(art).frame, frame = frames(art)[index];
    const gallery = mode === 'gallery', mini = mode === 'mini', companion = mode === 'companion';
    return '<figure class="v4Scene v3Scene v4Mode-' + mode + '" data-v4-art="' + esc(art.id) +
      '" data-active-frame="' + index + '" tabindex="0"' + (mode === 'full' || gallery ? ' id="art-' + esc(art.id) + '"' : '') + '>' +
      viewport(art, frame) + '<figcaption class="v3SceneTitle"><strong>' + esc(art.title) + '</strong>' + artButtons(art) +
      '</figcaption>' + frameControls(art, index) +
      (mini || mode === 'lean' ? '' : '<div class="v4SceneAside"' + (gallery ? ' data-compact="true"' : '') + '>' + aside(art, frame) + '</div>') +
      (companion ? '<div class="v4Related"><button class="tagBtn" data-go="tool">离线查词</button></div>' : '') + '</figure>';
  }

  function highlight(art) {
    const state = controller(art);
    for (const node of $$('[data-v4-art="' + art.id + '"] [data-anchor]')) {
      const active = Number(node.dataset.anchor) === (state.hover || state.focus);
      node.classList.toggle('v4ActiveAnchor', active);
      if (node.matches('button, [role=button]')) node.setAttribute('aria-pressed', String(active));
    }
  }

  function syncAnnotations() {
    const on = K.state.prefs.annotation !== false;
    document.documentElement.classList.toggle('v4NoAnnotation', !on);
    for (const button of $$('[data-id=v4Annotation]')) {
      button.setAttribute('aria-pressed', String(on));
      button.textContent = (button.closest('.v4ArtButtons') ? '标注 ' : '图上标注 ') + (on ? '开' : '关');
    }
    for (const target of $$('.v4Target')) target.setAttribute('tabindex', on ? '0' : '-1');
  }

  function applyFrame(art, index) {
    controller(art).frame = index;
    const frame = frames(art)[index];
    for (const host of $$('[data-v4-art="' + art.id + '"]')) {
      if (Number(host.dataset.activeFrame) === index) continue;
      const layers = $('.v4Layers', host), old = $('.v4Layer.current', host);
      if (layers && (!old || $('.v4Drawing', old).dataset.artwork !== frameId(art, frame))) {
        const layer = document.createElement('div');
        layer.className = 'v4Layer current';
        layer.innerHTML = drawing(art, frame, true);
        // Preloaded bitmap and its marks commit together. Never show the old pose under new arrows.
        layers.replaceChildren(layer);
      }
      const marks = $('.v4AnnotationLayer', host);
      if (marks) marks.innerHTML = overlay(frame);
      const note = $('.v4SceneAside', host);
      if (note) note.innerHTML = aside(art, frame);
      for (const button of $$('[data-id=v4Frame]', host)) button.setAttribute('aria-pressed', String(Number(button.dataset.frame) === index));
      host.dataset.activeFrame = index;
      host.dispatchEvent(new CustomEvent('v4framechange', {bubbles: true, detail: {id: art.id, index, image: frameId(art, frame), text: frame.jp}}));
    }
    highlight(art);
    syncAnnotations();
  }

  async function select(art, index, voiced = false) {
    const list = frames(art), state = controller(art);
    index = Math.max(0, Math.min(list.length - 1, Number(index)));
    const token = ++state.pending;
    try {
      await preload(art, index);
    } catch {
      K.toast('这帧离线图片打不开。上一帧已保留。');
      return;
    }
    if (token !== state.pending) return;
    if (state.frame !== index) stopSceneVoice(art);
    state.focus = 0;
    state.hover = 0;
    applyFrame(art, index);
    if (voiced && list[index].jp) {
      const voice = $$('[data-v4-art="' + art.id + '"] .v4Dialogue [data-id=speak]')
        .find(button => button.dataset.text === list[index].jp && button.getClientRects().length);
      K.speak(list[index].jp, 'tts', voice);
      return voice;
    }
  }

  function stopSceneVoice(art) {
    if (artist(K.speakingButton())?.id === art.id) K.stopAudio();
  }

  function stop(art) {
    const state = controller(art);
    clearTimeout(state.timer);
    state.timer = 0;
    state.pending += 1;
    state.playCycle = null;
    if (playingScene?.id === art.id) playingScene = null;
    for (const button of $$('[data-v4-art="' + art.id + '"] .v4Play')) button.textContent = '逐步播放';
  }

  function connected(art) {
    return Boolean($('[data-v4-art="' + art.id + '"]'));
  }

  async function play(art) {
    const state = controller(art), list = frames(art);
    if (state.timer) { stop(art); stopSceneVoice(art); return; }
    if (playingScene) { stopSceneVoice(playingScene); stop(playingScene); }
    playingScene = art;
    const cycle = state.playCycle = Symbol();
    let index = state.frame >= list.length - 1 ? 0 : state.frame;
    const step = async () => {
      if (state.playCycle !== cycle) return;
      if (!connected(art)) { stop(art); return; }
      const started = performance.now();
      const voice = await select(art, index, true);
      if (state.playCycle !== cycle) return;
      await K.waitForAudio(voice);
      if (state.playCycle !== cycle) return;
      if (index >= list.length - 1) { stop(art); return; }
      index += 1;
      state.timer = setTimeout(step, Math.max(320, 4300 - (performance.now() - started)));
    };
    state.timer = setTimeout(step, 0);
    for (const button of $$('[data-v4-art="' + art.id + '"] .v4Play')) button.textContent = '暂停演变';
  }

  function artist(node) {
    const host = node?.closest('[data-v4-art]');
    return host ? artFor(host.dataset.v4Art) : null;
  }

  K.actions.v4Target = button => {
    if (K.state.prefs.annotation === false) return;
    const art = artist(button);
    if (!art) return;
    const state = controller(art), n = Number(button.dataset.anchor);
    state.focus = state.focus === n ? 0 : n;
    highlight(art);
  };
  K.actions.v4Annotation = () => {
    K.state.prefs.annotation = K.state.prefs.annotation === false;
    syncAnnotations();
    K.save();
  };
  K.actions.v4Frame = button => {
    const art = artist(button);
    if (art) { stop(art); void select(art, button.dataset.frame); }
  };
  K.actions.v4Play = button => {
    const art = artist(button);
    if (art) void play(art);
  };
  K.actions.zoomV4Scene = button => {
    const art = artist(button);
    if (art) K.openV4SceneZoom?.(art, button);
  };

  document.addEventListener('pointerover', e => {
    const hit = e.target.closest?.('[data-id=v4Target]');
    if (!hit || hit.contains(e.relatedTarget)) return;
    const art = artist(hit);
    if (art) { controller(art).hover = Number(hit.dataset.anchor); highlight(art); }
  });
  document.addEventListener('pointerout', e => {
    const hit = e.target.closest?.('[data-id=v4Target]');
    if (!hit || hit.contains(e.relatedTarget)) return;
    const art = artist(hit);
    if (art) { controller(art).hover = 0; highlight(art); }
  });
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing || e.defaultPrevented ||
        e.target.closest?.('input,textarea,select,[contenteditable=true]')) return;
    if (e.key.toLowerCase() === 'a') {
      e.preventDefault(); K.actions.v4Annotation(); return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.v4Target')) {
      e.preventDefault(); K.actions.v4Target(e.target); return;
    }
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const host = e.target.closest?.('[data-v4-art]') || $('.lightbox[data-v4-art]');
    const art = artist(host);
    if (!art || frames(art).length < 2) return;
    e.preventDefault();
    stop(art);
    void select(art, controller(art).frame + (e.key === 'ArrowRight' ? 1 : -1));
  });
  window.addEventListener('hashchange', () => {
    for (const id of controls.keys()) {
      const art = artFor(id);
      if (art) stop(art);
    }
  });

  function scan(root) {
    if (!root) return;
    syncAnnotations();
    if (!watcher) {
      watcher = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) {
          watcher.unobserve(entry.target);
          const art = artist(entry.target);
          if (art) frames(art).forEach((_, i) => { void preload(art, i).catch(() => {}); });
        }
      }, {rootMargin: '180px'});
    }
    for (const host of $$('[data-v4-art]', root)) {
      if (host.dataset.v4Watched) continue;
      host.dataset.v4Watched = '1';
      const art = artist(host);
      if (art && frames(art).length > 1) watcher.observe(host);
    }
  }

  K.v4Scene = {
    artFor, render, scan, syncAnnotations, stop,
    separateNotes(art) {
      const index = controller(art).frame;
      return '<div class="v4Separate" data-v4-art="' + esc(art.id) + '" data-active-frame="' + index +
        '"><div class="v4SceneAside">' + aside(art, frames(art)[index]) + '</div></div>';
    },
    light(art) {
      const index = controller(art).frame, frame = frames(art)[index];
      return {index, stage: viewport(art, frame), controls: frameControls(art, index) + toggleMarkup(false),
        aside: '<div class="v4SceneAside">' + aside(art, frame) + '</div>'};
    },
  };
})();
