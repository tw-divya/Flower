/* ===== BouquetManager ================= */
class BouquetManager{
 constructor(L){this.L=L;this.items=[];this.build();}
 reg(mesh){this.items.push({mesh,orig:mesh.material});W.bq.add(mesh);return mesh;}
 build(){const L=this.L,M=L.mats,C0=new T.Vector3(0,-1.3,0);
  const hit=new T.Mesh(new T.SphereGeometry(2.7,16,12),new T.MeshBasicMaterial({visible:false}));hit.position.y=.2;W.bq.add(hit);W.hit=hit;
  const w=L.wrap();this.paper=L.mesh(w.paper,M.paper);this.satin=L.mesh(w.satin,M.satin);this.stems=L.mesh(w.stems,M.leaf);[this.paper,this.satin,this.stems].forEach(m=>this.reg(m));
  const lp=[];for(let i=0;i<11;i++){const a=i*.57+rnd()*.3;lp.push(L.leaf(new T.Vector3(Math.cos(a)*.6,-.3,Math.sin(a)*.6),new T.Vector3(Math.cos(a)*.9,.45+rnd()*.3,Math.sin(a)*.9).normalize(),1.6+rnd()*.7,.42+.1*rnd()));}
  this.leaves=this.reg(L.mesh(lp,M.leaf));
  [[-.1,1.35,.1,'r','W',1.1],[-1,1,.5,'r','P',1],[.95,1.1,.4,'r','B',1.05],[.2,.9,1.25,'r','W',.95],[-.7,.7,-1,'r','B',1],[.9,.6,-.9,'r','P',1.1],[-1.55,.2,-.1,'r','W',.9],[1.6,.15,.2,'r','W',.9],[-.4,.15,1.6,'r','P',.9],
   [-1.15,.35,1.05,'l',0,.95],[1.2,.2,1.15,'l',1,.9],[.1,.45,-1.55,'l',0,1],[-1.65,.85,.1,'l',1,.8],[1.55,.8,-.45,'l',0,.85]].forEach(f=>{
   const pos=new T.Vector3(f[0],f[1],f[2]),d=pos.clone().sub(C0).add(new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(.25)).normalize();
   const mesh=this.reg(L.mesh(f[3]=='r'?L.rose(f[4]):L.lily(!!f[4]),M.petal));
   mesh.position.copy(pos);mesh.quaternion.setFromUnitVectors(Y,d).multiply(new T.Quaternion().setFromAxisAngle(Y,rnd()*TAU));mesh.scale.setScalar(f[5]);
   mesh.userData.s=f[5];W.flowers.push({pos,dir:d,mesh});});
  this.normalMat=new T.MeshNormalMaterial({side:T.DoubleSide});}
 swap(n){this.items.forEach(i=>{i.mesh.material=n?this.normalMat:i.orig;});}
}
