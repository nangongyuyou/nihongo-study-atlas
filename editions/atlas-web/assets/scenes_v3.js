'use strict';
(() => {
  const K=window.Kotoba,{$,esc,jp,markup,icon,playBtn}=K;
  const groups=['全部','语法','惯用句','假朋友','拟声拟态'];
  const grades=['全部','N5','N4','N3','N2','N1','跨级'];
  const filter={grade:'全部',group:'全部',limit:21};
  const levelOf=a=>a.lv||K.D.lessons[a.ch-1]?.level||'跨级';
  function image(a,eager=false){
    if(K.edition!=='directory'&&!window.KotoArt?.[a.id]){
      const file=window.KotoSceneVectors?.[a.id];
      if(file)return '<svg class="studyFigure" role="img" data-origin="original-redraw" data-artwork="'+a.id+'" aria-label="'+esc(a.title)+'" viewBox="0 0 195 130"><title>'+esc(a.title)+'</title>'+file+'</svg>';
      return K.liteScene(a);
    }
    const bytes=window.KotoArt?.[a.id],url=bytes?'data:image/' + (window.KotoArtFormat || 'webp') + ';base64,'+bytes:'assets/illustrations/'+a.id+'.webp';
    return '<img decoding="async" loading="'+(eager?'eager':'lazy')+'" data-origin="original-redraw" data-artwork="'+a.id+'" width="1024" height="683" src="'+url+'" alt="'+esc(a.title)+'">';
  }
  function plate(a,eager=false){
    if (a?.anchors?.length || a?.frames?.length) return K.v4Scene.render(a, 'mini');
    return '<button type="button" class="plate" data-id="zoomPlate" data-artwork="'+a.id+'" aria-label="放大 '+esc(a.title)+'">'+image(a,eager)+'<span class="plateZoom" aria-hidden="true">＋</span></button>';
  }
  function teaching(a){
    if(!a.explain)return '';
    const line=d=>{
      const h=d.accentHint,extra=h?'<small class="source">辞书形 '+jp(h.term,h.reading)+' '+K.pitchSvg(h.reading,h.accent)+'</small>':'';
      return '<div class="sceneLine"><div class="speaker">'+esc(d.role)+'</div><p class="jpExample">'+jp(d.jp,null,true)+'</p><p class="translation cover">'+esc(d.zh)+'</p>'+extra+playBtn(d.jp,'tts')+'</div>';
    };
    return '<section class="sceneTeaching" aria-label="看图三联精讲"><div class="sceneObservation"><h4>画面拆解</h4>'+a.explain.map(t=>'<p>'+markup(t)+'</p>').join('')+'</div><div><h4>画面台词</h4><div class="sceneLines">'+a.dialogues.map(line).join('')+'</div></div><div class="scenePit"><h4>避坑一句</h4><p>'+markup(a.trap)+'</p></div></section>';
  }
  function scene(a,brief=false){
    if (a.anchors?.length || a.frames?.length) return K.v4Scene.render(a, brief ? 'gallery' : 'full');
    const supplement=K.edition==='lite'&&!window.KotoArt?.[a.id];
    return '<figure class="v3Scene" id="art-'+a.id+'">'+plate(a)+'<figcaption class="v3SceneTitle"><strong>'+esc(a.title)+'</strong>'+
      (supplement?'<small class="source">　轻量线稿</small>':'')+'</figcaption>'+
      (brief?'<details class="scenePrimer"><summary>看图三联精讲</summary>'+teaching(a)+'</details>':teaching(a))+'</figure>';
  }
  function select(id,label,opts,cur){
    return '<label>'+label+'<select id="'+id+'">'+opts.map(v=>'<option '+(v===cur?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
  }
  function renderGallery(){
    const mount=$('#sceneGalleryGrid');
    if(!mount)return;
    const all=K.D.art.filter(a=>(filter.grade==='全部'||levelOf(a)===filter.grade||filter.grade==='跨级'&&a.cross)&&(filter.group==='全部'||filter.group===a.category));
    $('#sceneGalleryCount').textContent=all.length+' 幅';
    mount.innerHTML=all.length?all.slice(0,filter.limit).map(a=>'<article>'+scene(a,true)+'<button class="textLink" data-id="sceneJump" data-artwork="'+a.id+'">直达所属章节精读 '+icon('arrow')+'</button></article>').join(''):'<p>这一组合没有图，试试换一个级别或专题。</p>';
    $('#sceneMore').hidden=all.length<=filter.limit;
    K.v4Scene?.scan(mount);
  }
  K.views.gallery=()=>{
    $('#main').innerHTML='<header class="pageHead"><div><div class="eyebrow">图文课</div><h1>看图记语感</h1><p>每幅画都可以放大、听台词，再回原章练习。</p></div></header><div class="sceneGalleryFilters">'+select('sceneGrade','级别',grades,filter.grade)+select('sceneGroup','专题',groups,filter.group)+'<span id="sceneGalleryCount" class="small" aria-live="polite"></span></div><div class="galleryGrid" id="sceneGalleryGrid"></div><button class="tagBtn" id="sceneMore" data-id="moreScenes">继续看图</button>';
    renderGallery();
  };
  K.actions.moreScenes=()=>{filter.limit+=21;renderGallery()};
  K.actions.sceneJump=b=>{
    const row=K.D.art.find(x=>x.id===b.dataset.artwork);
    if(!row)return;
    K.reviewTarget={chapter:row.ch,anchor:'art-'+row.id,card:Math.max(0,row.card)};
    K.state.tabs[row.ch]=0;K.save();K.go('lesson',row.ch);
  };
  document.addEventListener('change',e=>{
    if(e.target.id==='sceneGrade')filter.grade=e.target.value;
    else if(e.target.id==='sceneGroup')filter.group=e.target.value;
    else return;
    filter.limit=21;renderGallery();
  });
  K.scenePlate=plate;K.sceneTeaching=teaching;K.sceneFigure=scene;
})();
