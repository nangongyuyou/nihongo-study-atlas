'use strict';
(()=>{
const K=window.Kotoba,{$,$$,esc}=K,NS='http://www.w3.org/2000/svg';
let overlay=null,cleanup=null;
function close(){K.overlayHistory?.leave('zoom');if(cleanup)cleanup();cleanup=null;if(!overlay)return;const from=overlay.__from;overlay.remove();overlay=null;document.documentElement.classList.remove('zooming');if(from?.isConnected)from.focus({preventScroll:true})}
function show(target,from,artworkV4){
 close();if(!target&&!artworkV4)return;const artworkId=from?.dataset.artwork||target?.dataset.artwork;const artwork=artworkV4||(artworkId?K.D.art.find(a=>a.id===artworkId):null);const title=artwork?.title||target.getAttribute('alt')||target.getAttribute('aria-label')||target.querySelector('title')?.textContent||'图解';
 const d=document.createElement('div');overlay=d;d.__from=from;d.className='lightbox';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',title);d.innerHTML='<header><h2>'+esc(title)+'</h2><button data-z="close">关闭 ×</button></header><div class="lightStage"><div class="zoomImage"></div></div><div class="lightControls"><button data-z="minus" aria-label="缩小">− 缩小</button><output>1×</output><button data-z="plus" aria-label="放大">＋ 放大</button><button data-z="reset">重置</button></div>';
 const v4=artworkV4?K.v4Scene.light(artworkV4):null;
 if(v4){d.classList.add('lightWithTeaching','v4Light');d.dataset.v4Art=artworkV4.id;d.dataset.activeFrame=v4.index;
 d.insertAdjacentHTML('beforeend','<div class="v4LightChoices">'+v4.controls+'</div><details class="lightTeaching"><summary>看图逐点精讲</summary>'+v4.aside+'</details>')}
 else if(artwork&&K.sceneTeaching){d.classList.add('lightWithTeaching');d.insertAdjacentHTML('beforeend','<details class="lightTeaching"><summary>看图三联精讲</summary>'+K.sceneTeaching(artwork)+'</details>')}
 const stage=d.querySelector('.lightStage'),canvas=d.querySelector('.zoomImage');let clone;
 if(v4){canvas.innerHTML=v4.stage;clone=canvas.firstElementChild}
 else{clone=target.cloneNode(true);clone.querySelectorAll('[tabindex]').forEach(n=>n.removeAttribute('tabindex'));clone.removeAttribute('tabindex');canvas.append(clone)}
 document.body.append(d);if(v4)K.v4Scene.scan(document.body);document.documentElement.classList.add('zooming');K.overlayHistory?.enter('zoom',close);
 let scale=1,x=0,y=0,lastTap=0,drag=null,pinch=null;const active=new Map();
 function limit(){if(v4)canvas.style.width=Math.min(1024,stage.clientWidth,stage.clientHeight*1024/683)+'px';const w=canvas.offsetWidth,h=canvas.offsetHeight,maxX=Math.max(0,(w*scale-stage.clientWidth)/2),maxY=Math.max(0,(h*scale-stage.clientHeight)/2);x=Math.min(maxX,Math.max(-maxX,x));y=Math.min(maxY,Math.max(-maxY,y));canvas.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';d.querySelector('output').textContent=(Math.round(scale*100)/100)+'×';d.querySelector('[data-z=minus]').disabled=scale<=1;d.querySelector('[data-z=plus]').disabled=scale>=2}
 function focusPoint(px,py){const b=stage.getBoundingClientRect();return [px-b.left-b.width/2,py-b.top-b.height/2]}
 function set(next,fx=0,fy=0){next=Math.min(2,Math.max(1,next));x=fx-(fx-x)*next/scale;y=fy-(fy-y)*next/scale;scale=next;limit()}
 const pts=()=>[...active.values()],dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 stage.onpointerdown=e=>{if(e.target.closest('.v4Target'))return;if(e.button!==0&&e.pointerType==='mouse')return;stage.setPointerCapture(e.pointerId);active.set(e.pointerId,{x:e.clientX,y:e.clientY});const a=pts();if(a.length===2){const [fx,fy]=focusPoint((a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2);pinch={distance:Math.max(1,dist(...a)),scale,x,y,fx,fy};drag=null}else if(a.length===1){drag={x,y,px:e.clientX,py:e.clientY,moved:false}}};
 stage.onpointermove=e=>{if(!active.has(e.pointerId))return;active.set(e.pointerId,{x:e.clientX,y:e.clientY});const a=pts();if(a.length===2&&pinch){const [fx,fy]=focusPoint((a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2);scale=Math.max(1,Math.min(2,pinch.scale*dist(...a)/pinch.distance));x=fx-(pinch.fx-pinch.x)*scale/pinch.scale;y=fy-(pinch.fy-pinch.y)*scale/pinch.scale;limit()}else if(a.length===1&&drag){x=drag.x+e.clientX-drag.px;y=drag.y+e.clientY-drag.py;if(Math.hypot(e.clientX-drag.px,e.clientY-drag.py)>5)drag.moved=true;limit()}};
 function release(e){if(!active.has(e.pointerId))return;const shouldDismiss=scale===1&&active.size===1&&drag&&e.type==='pointerup'&&e.clientY-drag.py>105&&Math.abs(e.clientX-drag.px)<65;if(shouldDismiss){close();return}const tap=active.size===1&&drag&&!drag.moved&&e.type==='pointerup';active.delete(e.pointerId);pinch=null;drag=null;const a=pts();if(a.length)drag={x,y,px:a[0].x,py:a[0].y,moved:true};if(tap){const now=Date.now();if(now-lastTap<300){set(scale===1?2:1,...focusPoint(e.clientX,e.clientY));lastTap=0}else lastTap=now}}
 stage.addEventListener('wheel',e=>{
   if((e.deltaY<0&&scale<2)||(e.deltaY>0&&scale>1)){e.preventDefault();set(scale*Math.exp(-e.deltaY*.003),...focusPoint(e.clientX,e.clientY))}
 },{passive:false});
 stage.onpointerup=release;stage.onpointercancel=release;d.onclick=e=>{const op=e.target.closest('[data-z]')?.dataset.z;if(op==='close')close();else if(op==='reset')set(1);else if(op==='plus')set(scale<1.5?1.5:2);else if(op==='minus')set(scale>1.5?1.5:1)};
 function keys(e){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();return}if(e.key==='+'||e.key==='=')set(scale+.5);if(e.key==='-')set(scale-.5);if(e.key==='Tab'){const ns=[...d.querySelectorAll('button:not(:disabled),summary')].filter(x=>x.getClientRects().length);if(e.shiftKey&&document.activeElement===ns[0]){e.preventDefault();ns.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===ns.at(-1)){e.preventDefault();ns[0].focus()}}}
 document.addEventListener('keydown',keys,true);addEventListener('resize',limit);const stageSize=v4&&new ResizeObserver(limit);if(stageSize)stageSize.observe(stage);cleanup=()=>{stageSize?.disconnect?.();document.removeEventListener('keydown',keys,true);removeEventListener('resize',limit)};clone.addEventListener('load',limit,{once:true});requestAnimationFrame(limit);d.querySelector('button').focus()
}
K.openV4SceneZoom=(art,from)=>show(null,from,art);
K.actions.zoomPlate=b=>show(b.querySelector('img,svg'),b);
K.actions.labZoom=b=>show(b.previousElementSibling?.querySelector('.lb-art'),b);
 const aliases={fill:'fill',stroke:'stroke','marker-start':'marker-start','marker-end':'marker-end'};
 function crop(source,x,width,suffix){
   const c=source.cloneNode(true),v=source.viewBox.baseVal;
   c.setAttribute('class','lbSlice');
   c.setAttribute('viewBox',x+' 0 '+width+' '+v.height);
   const ids=new Map();
   c.querySelectorAll('[id]').forEach(node=>{const before=node.id;node.id=before+'-'+suffix;ids.set(before,node.id)});
   c.querySelectorAll('*').forEach(node=>{
     for(const name of Object.keys(aliases)){
       const value=node.getAttribute(name),m=value?.match(/^url\\(#(.+)\\)$/);
       if(m&&ids.has(m[1]))node.setAttribute(name,'url(#'+ids.get(m[1])+')');
     }
   });
   c.removeAttribute('tabindex');
   return c;
 }
 K.adaptLabs=host=>{
   const img=host?.querySelector('.lb-art');
   if(!img||img.closest('.labViewport'))return;
   img.dataset.origin='original-redraw';img.tabIndex=0;
   const viewport=document.createElement('div');viewport.className='labViewport';
   img.before(viewport);viewport.append(img);
   if(img.viewBox.baseVal.width<=330)viewport.classList.add('labCompact');
   else if(host.dataset.labId==='5'){
     viewport.classList.add('labDivided');
     const pair=document.createElement('div');pair.className='labSlicePair';
     pair.append(crop(img,10,286,'left'),crop(img,303,286,'right'));
     viewport.append(pair);
   }else{
     viewport.classList.add('labPan');
     viewport.setAttribute('aria-label','图形标签与原图同一坐标，可横向查看');
     viewport.tabIndex=0;
   }
   const zoom=document.createElement('button');zoom.className='tinyBtn labZoom';zoom.dataset.id='labZoom';zoom.textContent='放大实验图';viewport.after(zoom);
 };
 document.addEventListener('click',e=>{
   const img=e.target.closest('.lb-art,.lbSlice');
   if(img&&!img.closest('.lightbox')&&!e.target.closest('[data-act],[data-lb],.lb-hit,[role=button]'))show(img,img.closest('.labViewport')?.nextElementSibling||img);
 });
 document.addEventListener('keydown',e=>{
   if((e.key==='Enter'||e.key===' ')&&e.target.matches('.lb-art')){
     e.preventDefault();show(e.target,e.target);
   }
 });
 addEventListener('hashchange',close);
 addEventListener('resize',()=>{const display=overlay?.querySelector('.lightTeaching');if(display&&display.open&&innerHeight<380)display.open=false});
})();
