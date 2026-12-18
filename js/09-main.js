/* ===== boot ================= */
const loader=new FlowerAssetLoader(),bqm=new BouquetManager(loader),bfc=new ButterflyController();
const scm=new SceneManager(document.getElementById('cv'),bqm,bfc);
let ready=false;const anim=new AnimationManager(bqm,()=>{ready=true;});
const inter=new InteractionManager(document.getElementById('cv'),scm,bfc,()=>ready);
document.getElementById('btn').addEventListener('click',()=>{const i=document.getElementById('intro');i.classList.add('out');setTimeout(()=>{i.style.display='none';},1400);setTimeout(()=>anim.bloom(),700);});
let last=performance.now();
(function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1e3);last=now;const t=now/1e3;
 inter.update(dt);W.bq.position.y=.7+Math.sin(t*.8)*.06;W.bq.rotation.z=Math.sin(t*.5)*.025;
 W.bq.updateMatrixWorld();bfc.update(dt,t);scm.render(t);})(last);
