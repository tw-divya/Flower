/* ===== FlowerAssetLoader: PBR flower geometry =================
   (No external GLB can be fetched in this sandbox, so petals/leaves/paper are generated as
   parametric surfaces; a GLB would drop into the same BouquetManager registry.) */
class FlowerAssetLoader{
 constructor(){const G=MOBILE?14:22;this.G=G;this.mats=this.makeMats();}
 makeMats(){
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,256,256);
  for(let i=0;i<256;i+=2){g.fillStyle=`rgba(${100+rnd()*80|0},${100+rnd()*80|0},${100+rnd()*80|0},.8)`;g.fillRect(i,0,1.5,256);}
  for(let i=0;i<1500;i++){g.fillStyle=`rgba(${rnd()*255|0},${rnd()*255|0},${rnd()*255|0},.15)`;g.fillRect(rnd()*256,rnd()*256,2,2);}
  const bump=new T.CanvasTexture(c);bump.wrapS=bump.wrapT=T.RepeatWrapping;
  const base={vertexColors:true,side:T.DoubleSide,bumpMap:bump,bumpScale:1.2};
  return{petal:new T.MeshPhysicalMaterial({...base,roughness:.55,sheen:cc('#ffc9d9')}),leaf:new T.MeshStandardMaterial({...base,roughness:.45}),
   paper:new T.MeshStandardMaterial({...base,roughness:.85,bumpScale:.6}),satin:new T.MeshStandardMaterial({...base,roughness:.25,metalness:.1})};}
 mesh(patches,mat){const G=this.G,n=(G+1)*(G+1),pos=new Float32Array(patches.length*n*3),col=new Float32Array(patches.length*n*3),uv=new Float32Array(patches.length*n*2),idx=[],o=new T.Vector3(),c=new T.Color();
  patches.forEach((p,k)=>{for(let i=0;i<=G;i++)for(let j=0;j<=G;j++){const u=i/G,v=j/G,q=k*n+i*(G+1)+j;p.fn(u,v,o);pos.set([o.x,o.y,o.z],q*3);
    p.col(u,v,c);const hh=.94+.1*hash(u*37,v*53+k);col.set([c.r*hh,c.g*hh,c.b*hh],q*3);uv.set([v*3,u*2],q*2);}
   for(let i=0;i<G;i++)for(let j=0;j<G;j++){const a=k*n+i*(G+1)+j;idx.push(a,a+G+1,a+1,a+1,a+G+1,a+G+2);}});
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(pos,3));ge.setAttribute('color',new T.BufferAttribute(col,3));ge.setAttribute('uv',new T.BufferAttribute(uv,2));ge.setIndex(idx);ge.computeVertexNormals();
  return new T.Mesh(ge,mat);}
 rose(type){const P=[],RC={W:['#fffaf2','#f3e6d8','#b79d92'],P:['#eeb0c4','#d77f9f','#8e3a5c'],B:['#f9d7df','#eab0c2','#b87489']}[type].map(cc);
  const L=[.42,.5,.55,.55,.5],AL=[.1,.25,.5,.85,1.2],CU=[0,.1,.3,.55,.8],BR=[.02,.08,.14,.2,.26],AW=[1.3,1.1,1,.85,.75],N=[3,4,5,5,6];
  for(let l=0;l<5;l++)for(let k=0;k<N[l];k++){const th=l*.9+k*TAU/N[l]+rnd()*.35,sc=1+rnd()*.14,a=AL[l]+(rnd()-.5)*.14,tn=rnd();
   P.push({fn:(u,v,o)=>{const w=v*2-1,ph=th+w*AW[l]*Math.sin(Math.PI*Math.min(.98,.3+.7*u));
    const rho=BR[l]+L[l]*sc*(Math.sin(a)*u+CU[l]*u*u*u*.5)-.06*w*w*u*(l>1)+.025*Math.sin(w*5+th*3)*u*u;
    o.set(rho*Math.cos(ph),L[l]*sc*(Math.cos(a)*u-CU[l]*.25*u*u*u)-.02*l+.035*Math.sin(w*4+l+th)*u*u,rho*Math.sin(ph));},
   col:(u,v,c)=>{c.copy(RC[2]).lerp(RC[1],sm(0,.5,u)).lerp(RC[0],sm(.55,1,u));if(type!='W')c.lerp(RC[1],tn*.3);
    c.multiplyScalar((.4+.6*sm(0,.6,u))*(.6+.09*l)*(1+.05*Math.sin(v*40)));}});}
  return P;}
 lily(pink){const P=[],L=1.3;
  for(let k=0;k<6;k++){const th=k*TAU/6+rnd()*.1,a0=.45+(k%2)*.18,sc=.9+.2*rnd();
   P.push({fn:(u,v,o)=>{const w=v*2-1,al=a0+1.7*u,rho=.04+sc*L*(Math.cos(a0)-Math.cos(al))/1.7,y=sc*L*(Math.sin(al)-Math.sin(a0))/1.7;
    const hw=.3*sc*Math.pow(Math.sin(Math.PI*Math.pow(u,.7)),.8)*(1-.25*u)+.01,cup=.45*hw*w*w,s=w*hw,r=rho-cup*Math.cos(al);
    o.set(r*Math.cos(th)-s*Math.sin(th),y+cup*Math.sin(al),r*Math.sin(th)+s*Math.cos(th));},
   col:(u,v,c)=>{const w=Math.abs(v*2-1);c.set('#fffaf0').lerp(cc('#c8dca0'),1-sm(0,.3,u));
    if(pink){c.lerp(cc('#ee8fb2'),(1-w)*(1-w)*.6*sm(.1,.5,u)+.25*sm(.7,1,u));if(u<.6&&u>.15&&hash(u*3,v*3)>.93)c.set('#a63060');}
    c.multiplyScalar((.55+.45*sm(0,.5,u))*(1+.05*Math.sin(w*20)));}});
   const ta=k*TAU/6+.3;
   P.push({fn:(u,v,o)=>{o.set(Math.cos(ta)*.45*Math.pow(u,1.6)+Math.cos(v*TAU)*.014*(u>.82?1.6:1),.04+.55*u,Math.sin(ta)*.45*Math.pow(u,1.6)+Math.sin(v*TAU)*.014*(u>.82?1.6:1));},
    col:(u,v,c)=>{c.set(u>.82?'#c8742c':'#e8e2b8');}});}
  return P;}
 leaf(base,dir,len,wd){const side=new T.Vector3().crossVectors(dir,Y).normalize();
  return{fn:(u,v,o)=>{const w=v*2-1,hw=wd*Math.pow(Math.sin(Math.PI*Math.pow(u,.75)),.9);
   o.copy(base).addScaledVector(dir,len*u).addScaledVector(side,w*hw);o.y+=.35*Math.abs(w)*hw-.25*len*u*u;},
  col:(u,v,c)=>{const w=Math.abs(v*2-1);c.set('#1f4a2c').lerp(cc('#4a8a52'),sm(0,.6,u)*(1-w*.5));
   if(w<.05)c.set('#a5cf98');else if(Math.sin(u*18-w*6)>.92)c.multiplyScalar(1.4);c.multiplyScalar(.55+.5*sm(0,.4,u));}};}
 wrap(){const rad=y=>.08+(y+3.1)/2.6*1.9,P=[];
  const sheet=(a0,a1,sc,drop,front)=>P.push({fn:(u,v,o)=>{const a=a0+(a1-a0)*v,top=-.5+.3*Math.sin(a*2+.5)+.12*Math.sin(a*5+1)-drop(a),y=-3.1+u*(top+3.1);
    const r=rad(y)*sc*(1+.06*Math.sin(a*7+y*1.4)+.03*Math.sin(a*13)+.25*Math.pow(u,4));o.set(r*Math.cos(a),y,r*Math.sin(a));},
   col:(u,v,c)=>{const a=a0+(a1-a0)*v;c.set(front?'#e9b4c6':'#d68aa4').multiplyScalar(.8+.25*Math.sin(a*7+u*3));if(u>.94)c.set('#fbeaf0');}});
  sheet(0,TAU,1,()=>0,false);sheet(.3,2.6,1.06,a=>.3*(.5+.5*Math.sin((a-.3)*2.7)),true);
  const ribY=-1.95,ribA=.5,rr=rad(ribY)*1.12,B=new T.Vector3(rr*Math.cos(ribA),ribY,rr*Math.sin(ribA)),R=new T.Vector3(Math.cos(ribA),0,Math.sin(ribA)),Tg=new T.Vector3(-Math.sin(ribA),0,Math.cos(ribA));
  const S=[],rc=(u,v,c)=>c.set('#a63a68').multiplyScalar(.7+.4*Math.abs(v-.5)*2);
  S.push({fn:(u,v,o)=>{const a=v*TAU,y=ribY+(u-.5)*.17,r=rad(y)*1.1*(1+.04*Math.sin(a*7));o.set(r*Math.cos(a),y,r*Math.sin(a));},col:(u,v,c)=>c.set('#8c2d57').multiplyScalar(.7+.5*Math.sin(u*Math.PI))});
  [-1,1].forEach(s=>{
   S.push({fn:(u,v,o)=>{const w=v*2-1;o.copy(B).addScaledVector(R,.1+.35*u*u).addScaledVector(Tg,s*(.05+.28*u)+w*.09).addScaledVector(Y,-1.1*u+.05*Math.sin(u*7));},col:rc});
   S.push({fn:(u,v,o)=>{const t=u*TAU,w=v*2-1;o.copy(B).addScaledVector(R,.1+w*.05).addScaledVector(Tg,s*(.3+Math.cos(t)*.3)).addScaledVector(Y,Math.sin(t)*.17);},col:rc});});
  S.push({fn:(u,v,o)=>{const a=u*Math.PI,b=v*TAU;o.copy(B).addScaledVector(R,.1+.06*Math.cos(a)).addScaledVector(Tg,.06*Math.sin(a)*Math.cos(b)).addScaledVector(Y,.06*Math.sin(a)*Math.sin(b));},col:rc});
  const St=[];for(let i=0;i<6;i++){const ox=Math.cos(i*1.05)*.04,oz=Math.sin(i*1.05)*.04;
   St.push({fn:(u,v,o)=>o.set(ox*(1+u*2)+Math.cos(v*TAU)*.045,-3.1-.7*u,oz*(1+u*2)+Math.sin(v*TAU)*.045),col:(u,v,c)=>c.set('#4f7d48').multiplyScalar(.6+.5*v)});}
  return{paper:P,satin:S,stems:St};}
}
