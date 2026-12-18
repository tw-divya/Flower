/* ===== SceneManager + ResponsiveManager ================= */
class SceneManager{
 constructor(cv,bqm,bfc){this.cv=cv;this.bqm=bqm;this.bfc=bfc;
  const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:false});r.setClearColor(0x000000,0);
  this.cam=new T.PerspectiveCamera(45,1,.1,100);W.scene.add(W.bq);W.bq.position.y=.7;
  const s=W.scene;s.add(new T.HemisphereLight(0xfff0f4,0x1a0610,.8));
  const key=new T.DirectionalLight(0xfff0e6,1.5);key.position.set(-3,5,5);s.add(key);
  const rim=new T.PointLight(0xff7aa8,1.6,16);rim.position.set(4,2,-4);s.add(rim);const fill=new T.PointLight(0xffd8e4,.6,14);fill.position.set(3,-1,5);s.add(fill);
  const dp=[],dph=[];for(let i=0;i<110;i++){dp.push((rnd()-.5)*16,(rnd()-.5)*16,(rnd()-.5)*10-2);dph.push(rnd());}
  const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));dg.setAttribute('aPh',new T.Float32BufferAttribute(dph,1));
  this.U={uTime:{value:0}};
  this.dust=new T.Points(dg,new T.ShaderMaterial({uniforms:this.U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`attribute float aPh;uniform float uTime;varying float vA;
   void main(){vec3 p=position;p.y=mod(p.y+uTime*(.08+aPh*.1)+8.,16.)-8.;p.x+=sin(uTime*.3+aPh*40.)*.3;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(.03+aPh*.05)*900./-mv.z;vA=.3+.5*(.5+.5*sin(uTime+aPh*60.));}`,
   fragmentShader:`varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.55,.72,smoothstep(.5,0.,d)*vA);}`}));
  this.dust.frustumCulled=false;s.add(this.dust);
  this.rtN=new T.WebGLRenderTarget(4,4);
  this.msaa=!MOBILE&&r.capabilities.isWebGL2;this.rtC=this.msaa?new T.WebGLMultisampleRenderTarget(4,4,{samples:4}):new T.WebGLRenderTarget(4,4);
  this.mat=MosaicShader.material(this.rtC.texture,this.rtN.texture);
  this.qs=new T.Scene();this.qc=new T.OrthographicCamera(-1,1,1,-1,0,1);this.qs.add(new T.Mesh(new T.PlaneGeometry(2,2),this.mat));
  new ResponsiveManager(this);}
 render(t){const r=this.r,U=this.U,m=mosaic.p,u=this.mat.uniforms;U.uTime.value=t;
  u.uText.value=m.text;u.uBase.value=m.base;u.uMatch.value=m.match;u.uCon.value=m.contrast;u.uDet.value=m.detail;u.uVar.value=m.variation;u.uEdge.value=m.edge;u.uCell.value=m.cell*(MOBILE?1.25:1)*this.pr;
  W.bq.updateMatrixWorld();this.cam.lookAt(0,0,0);
  this.bqm.swap(1);this.bfc.swap(1);this.dust.visible=false;r.setRenderTarget(this.rtN);r.render(W.scene,this.cam);   // normals/silhouette/butterfly mask pass
  this.bqm.swap(0);this.bfc.swap(0);this.dust.visible=true;r.setRenderTarget(this.rtC);r.render(W.scene,this.cam);      // lit PBR pass
  r.setRenderTarget(null);r.render(this.qs,this.qc);}                                                                      // mosaic composite
}
class ResponsiveManager{
 constructor(sm){this.sm=sm;this.f=()=>this.resize();addEventListener('resize',this.f);this.resize();}
 resize(){const s=this.sm,w=innerWidth,h=innerHeight,pr=s.pr=Math.min(devicePixelRatio||1,MOBILE?1.5:2)*(MOBILE?.8:1);
  s.r.setPixelRatio(pr);s.r.setSize(w,h,false);const pw=Math.floor(w*pr),ph=Math.floor(h*pr);s.rtC.setSize(pw,ph);s.rtN.setSize(pw,ph);s.mat.uniforms.uRes.value.set(pw,ph);
  s.cam.aspect=w/h;s.cam.position.set(0,.2,Math.max(9.5,7.4/s.cam.aspect));s.cam.updateProjectionMatrix();}
 dispose(){removeEventListener('resize',this.f);}
}
