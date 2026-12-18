/* ===== AnimationManager + InteractionManager ================= */
class AnimationManager{
 constructor(bqm,onDone){this.b=bqm;this.done=onDone;W.bq.visible=false;}
 bloom(){const b=this.b;W.bq.visible=true;mosaic.p.text=0;const tl=gsap.timeline({onComplete:this.done});
  [b.stems,b.paper,b.satin,b.leaves].forEach((m,i)=>{m.scale.setScalar(.001);tl.to(m.scale,{x:1,y:1,z:1,duration:1.4,ease:'power2.out'},i*.25);});
  W.flowers.forEach((f,i)=>{const s=f.mesh.userData.s;f.mesh.scale.setScalar(.001);tl.to(f.mesh.scale,{x:s,y:s,z:s,duration:1.8,ease:'back.out(1.5)'},.8+i*.18);});
  tl.to(mosaic.p,{text:PRESETS[mosaic.name].text,duration:2.2,ease:'power2.inOut'},'-=1.4');}
}
class InteractionManager{
 constructor(cv,sm,bfc,ready){this.rotY=0;this.vel=0;this.drag=null;this.ray=new T.Raycaster();this.ndc=new T.Vector2();
  cv.addEventListener('pointerdown',e=>{if(!ready())return;cv.setPointerCapture(e.pointerId);this.drag={x:e.clientX,m:0,t:performance.now()};cv.style.cursor='grabbing';});
  cv.addEventListener('pointermove',e=>{const d=this.drag;if(!d)return;const dx=e.clientX-d.x;d.x=e.clientX;d.m+=Math.abs(dx);this.rotY+=dx*.008;this.vel=dx*.008*60;});
  cv.addEventListener('pointerup',e=>{const d=this.drag;if(!d)return;this.drag=null;cv.style.cursor='grab';
   if(d.m<8&&performance.now()-d.t<500){const r=cv.getBoundingClientRect();this.ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);
    this.ray.setFromCamera(this.ndc,sm.cam);W.bq.updateMatrixWorld();
    if(this.ray.intersectObject(W.hit).length){gsap.fromTo(W.bq.scale,{x:1.03,y:1.03,z:1.03},{x:1,y:1,z:1,duration:.9,ease:'elastic.out(1,.5)'});bfc.spawn();}}});
  cv.addEventListener('pointercancel',()=>{this.drag=null;});
  addEventListener('keydown',e=>{const n={1:'photo',2:'hybrid',3:'sculpture'}[e.key];if(n)mosaic.apply(n);});}
 update(dt){if(!this.drag){this.rotY+=(.25+this.vel)*dt;this.vel*=Math.exp(-dt*2.5);}W.bq.rotation.y=this.rotY;}
}
