'use strict';
(()=>{
  const K=window.Kotoba,key='kotobaOverlay';
  let session=null;
  K.overlayHistory={
    enter(kind,onBack){
      if(history.state?.[key]!==kind){
        try{history.pushState({...history.state,[key]:kind},'')}catch{}
      }
      session={kind,onBack};
    },
    leave(kind){
      if(session?.kind!==kind)return;
      const owned=history.state?.[key]===kind;
      session=null;
      if(owned)history.back();
    }
  };
  addEventListener('popstate',()=>{
    if(session&&history.state?.[key]!==session.kind){
      const active=session;session=null;active.onBack();
    }
  });
  let horizontal;
  document.addEventListener('touchstart',e=>{
    const p=e.touches[0];
    horizontal=e.target.closest('#rail')&&e.touches.length===1?{x:p.clientX,y:p.clientY}:null;
  },{passive:true});
  document.addEventListener('touchend',e=>{
    const p=e.changedTouches[0];
    if(horizontal&&p&&Math.abs(p.clientY-horizontal.y)<42&&p.clientX-horizontal.x<-70&&document.body.classList.contains('railOpen')){
      K.actions.directory();
    }
    horizontal=null;
  },{passive:true});
})();