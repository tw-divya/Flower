/* ===== ButterflyController ================= */
class ButterflyController{
 constructor(){
  const wc=document.createElement('canvas');wc.width=wc.height=256;const g=wc.getContext('2d'),gr=g.createLinearGradient(0,0,256,0);
  gr.addColorStop(0,'#0a1a6e');gr.addColorStop(.5,'#1f6be0');gr.addColorStop(1,'#86d8ff');
  const path=()=>{g.beginPath();g.moveTo(4,120);g.bezierCurveTo(40,10,200,0,250,40);g.bezierCurveTo(255,90,170,140,4,130);g.closePath();g.moveTo(4,130);g.bezierCurveTo(150,125,200,160,170,215);g.bezierCurveTo(130,250,50,240,4,160);g.closePath();};
  g.fillStyle=gr;path();g.fill();g.save();path();g.clip();g.strokeStyle='rgba(170,230,255,.5)';g.lineWidth=1.5;
  for(let i=0;i<11;i++){g.beginPath();g.moveTo(4,128);g.quadraticCurveTo(100,40+i*16,250,10+i*22);g.stroke();}
  g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<9;i++){g.beginPath();g.arc(236-i*3+(i%2)*4,48+i*20,3,0,TAU);g.fill();}
  g.restore();g.strokeStyle='#050c40';g.lineWidth=5;path();g.stroke();
  this.map=new T.CanvasTexture(wc);this.wing=new T.MeshBasicMaterial({map:this.map,side:T.DoubleSide,alphaTest:.4});
  this.mWing=new T.MeshBasicMaterial({color:0,map:this.map,side:T.DoubleSide,alphaTest:.4});this.mPlain=new T.MeshBasicMaterial({color:0});this.mLine=new T.LineBasicMaterial({color:0});
  this.body=new T.MeshBasicMaterial({color:0x0b1a5e});this.geo=new T.PlaneGeometry(1,1);this.look=new T.Object3D();}
 swap(n){W.flies.forEach(f=>f.pairs.forEach(p=>{p[0].material=n?p[2]:p[1];}));}
 spawn(){if(W.flies.length>=3)W.scene.remove(W.flies.shift().g);W.flies.push(new Fly(this));}
 update(dt,t){W.flies.forEach(f=>f.update(dt,t));}
}
const ease=x=>1-Math.pow(1-x,3);
class Fly{
 constructor(C){this.C=C;this.g=new T.Group();this.s=0;this.seed=rnd()*100;this.state='orbit';this.timer=5;this.ang=0;this.idx=0;this.tgt=new T.Vector3();this.pairs=[];
  this.wr=new T.Group();this.wl=new T.Group();
  const mr=new T.Mesh(C.geo,C.wing),ml=new T.Mesh(C.geo,C.wing);mr.rotation.x=ml.rotation.x=Math.PI/2;mr.position.x=.5;ml.position.x=-.5;ml.scale.x=-1;this.wr.add(mr);this.wl.add(ml);
  const body=new T.Mesh(new T.SphereGeometry(1,10,8),C.body);body.scale.set(.06,.06,.4);const head=new T.Mesh(new T.SphereGeometry(.07,8,6),C.body);head.position.z=.4;
  const an=new T.LineSegments(new T.BufferGeometry().setFromPoints([new T.Vector3(.03,0,.42),new T.Vector3(.18,.12,.8),new T.Vector3(-.03,0,.42),new T.Vector3(-.18,.12,.8)]),new T.LineBasicMaterial({color:0x0b1a5e}));
  this.pairs=[[mr,C.wing,C.mWing],[ml,C.wing,C.mWing],[body,C.body,C.mPlain],[head,C.body,C.mPlain],[an,an.material,C.mLine]];
  this.g.add(this.wr,this.wl,body,head,an);W.scene.add(this.g);
  const f=this.fw(rnd()*W.flowers.length|0);this.g.position.copy(f.p).addScaledVector(f.d,.3);}
 fw(i){const f=W.flowers[i];return{p:W.bq.localToWorld(f.pos.clone()),d:f.dir.clone().transformDirection(W.bq.matrixWorld)};}
 update(dt,t){
  this.s=Math.min(1,this.s+dt*1.2);this.g.scale.setScalar(.55*(.3+.7*ease(this.s)));
  const gp=this.g.position,look=this.C.look;let face=null;
  if(this.state=='orbit'){this.ang+=dt*(.55+.2*Math.sin(t*.3+this.seed));const R=3.1+.5*Math.sin(t*.5+this.seed);
   this.tgt.set(Math.cos(this.ang)*R,.5+1.4*Math.sin(t*.7+this.seed),Math.sin(this.ang)*R);
   if((this.timer-=dt)<0){this.state='approach';this.idx=rnd()*W.flowers.length|0;}}
  else{const f=this.fw(this.idx);this.tgt.copy(f.p).addScaledVector(f.d,this.state=='rest'?.3:.6);face=f.d;
   if(this.state=='approach'&&gp.distanceTo(this.tgt)<.35){this.state='rest';this.timer=2.6+rnd()*1.5;}
   else if(this.state=='rest'&&(this.timer-=dt)<0){this.state='orbit';this.ang=Math.atan2(gp.z,gp.x);this.timer=6+rnd()*4;}}
  const np=gp.clone().lerp(this.tgt,1-Math.exp(-dt*(this.state=='orbit'?2.2:3))),vel=np.clone().sub(gp);gp.copy(np);look.position.copy(gp);
  if(this.state=='rest'&&face){look.lookAt(gp.clone().add(face));this.g.quaternion.slerp(look.quaternion,1-Math.exp(-dt*3));}
  else if(vel.lengthSq()>1e-8){look.lookAt(gp.clone().add(vel));this.g.quaternion.slerp(look.quaternion,1-Math.exp(-dt*5));}
  const a=this.state=='rest'?.9+Math.sin(t*3+this.seed)*.3:.15+Math.sin(t*(this.state=='orbit'?16:22)+this.seed)*.85;
  this.wr.rotation.z=a;this.wl.rotation.z=-a;}
}
