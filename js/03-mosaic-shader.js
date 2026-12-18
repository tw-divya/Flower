/* ===== MosaicShader: glyph atlas + depth/normal-aware composite ================= */
class MosaicShader{
 static atlas(){
  const TXT='function bloom(){return "I love you";} const rose=()=>{}; if(x<=1&&y>=0){i++;} 0110 1001 <petal/> [lily] ♡ $_&|^~#@%*+=-:;.,!?\'/\\';
  const chars=[...new Set(TXT+'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ▪░▒▓')];
  const m=document.createElement('canvas');m.width=32;m.height=64;const mg=m.getContext('2d');
  const draw=(g,ch)=>{g.save();g.translate(16,32);g.scale(1,1.7);g.font='bold 34px "Courier New",monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(ch,0,0);g.restore();};
  const ink=chars.map(ch=>{mg.clearRect(0,0,32,64);mg.fillStyle='#000';mg.fillRect(0,0,32,64);draw(mg,ch);const d=mg.getImageData(0,0,32,64).data;let s=0;for(let i=0;i<d.length;i+=4)s+=d[i];return{ch,s};}).sort((a,b)=>a.s-b.s);
  const list=[];for(let i=0;i<128;i++)list.push(ink[Math.min(ink.length-1,Math.floor(i*ink.length/128))].ch);
  const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,512);
  list.forEach((ch,i)=>{g.save();g.translate((i%16)*32,((i/16)|0)*64);draw(g,ch);g.restore();});
  const t=new T.CanvasTexture(c);t.anisotropy=4;return t;}
 static material(tC,tN){return new T.ShaderMaterial({uniforms:{tC:{value:tC},tN:{value:tN},tA:{value:MosaicShader.atlas()},uRes:{value:new T.Vector2(1,1)},uCell:{value:6},uText:{value:0},uBase:{value:1},uMatch:{value:1},uCon:{value:1},uDet:{value:1},uVar:{value:.5},uEdge:{value:.6},uExp:{value:1.3}},
 vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D tC,tN,tA;uniform vec2 uRes;uniform float uCell,uText,uBase,uMatch,uCon,uDet,uVar,uEdge,uExp;
 float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
 vec3 tone(vec3 c){return pow(max(c*uExp,0.),vec3(.8));}
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){
  vec2 uv=gl_FragCoord.xy/uRes;vec3 base=tone(texture2D(tC,uv).rgb);
  vec2 asp=vec2(uCell,uCell*1.9);vec2 cid=floor(gl_FragCoord.xy/asp),loc=fract(gl_FragCoord.xy/asp);
  vec2 cuv=(cid+.5)*asp/uRes,q=asp*.3/uRes;
  vec3 t0=texture2D(tC,cuv).rgb,t1=texture2D(tC,cuv+q).rgb,t2=texture2D(tC,cuv-q).rgb,t3=texture2D(tC,cuv+vec2(q.x,-q.y)).rgb,t4=texture2D(tC,cuv+vec2(-q.x,q.y)).rgb;
  vec3 c0=tone((t0+t1+t2+t3+t4)/5.);float l=lum(c0);
  float det=max(max(abs(lum(t1)-lum(t2)),abs(lum(t3)-lum(t4))),abs(lum(t0)-lum(t1)));
  vec4 n0=texture2D(tN,cuv);vec2 d=asp/uRes;
  vec4 n1=texture2D(tN,cuv+vec2(d.x,0.)),n2=texture2D(tN,cuv-vec2(d.x,0.)),n3=texture2D(tN,cuv+vec2(0.,d.y)),n4=texture2D(tN,cuv-vec2(0.,d.y));
  float e=max(max(length(n0.rgb-n1.rgb)+abs(n0.a-n1.a),length(n0.rgb-n2.rgb)+abs(n0.a-n2.a)),max(length(n0.rgb-n3.rgb)+abs(n0.a-n3.a),length(n0.rgb-n4.rgb)+abs(n0.a-n4.a)));
  float ed=smoothstep(.3,1.,e);
  float fly=step(.5,n0.a)*step(dot(n0.rgb,vec3(1.)),.02),solid=step(.5,n0.a)*(1.-fly);
  float idx=clamp(floor((l*1.2+(det-.06)*uDet*2.)*127.+(h(cid)-.5)*uVar*30.),0.,127.);
  vec2 ce=vec2(mod(idx,16.),floor(idx/16.));
  float g=texture2D(tA,vec2((ce.x+loc.x)/16.,1.-(ce.y+1.-loc.y)/8.)).r;
  vec3 gc=mix(vec3(l)*vec3(1.,.82,.9),c0,uMatch)*1.4;gc=max((gc-.4)*uCon+.4,0.);
  float mk=solid*(1.-ed*uEdge)*uText;
  vec3 col=base*uBase+gc*g*mk+c0*.1*mk*(1.-g)*(1.-uBase*.6);
  vec2 dd=uv-vec2(.5,.52);col+=(1.-solid)*(1.-fly)*vec3(.15,.035,.085)*exp(-dot(dd,dd)*7.);
  gl_FragColor=vec4(col,1.);}`,depthTest:false,depthWrite:false});}
}
