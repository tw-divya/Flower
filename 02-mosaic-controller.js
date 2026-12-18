/* ===== MosaicController: parameters + presets ================= */
const PRESETS={
 photo:{text:.18,base:1,match:.85,contrast:1,detail:.5,variation:.4,edge:.8,cell:6},
 hybrid:{text:.72,base:.5,match:.92,contrast:1.15,detail:.8,variation:.5,edge:.65,cell:5.5},
 sculpture:{text:1,base:.1,match:1,contrast:1.3,detail:1,variation:.7,edge:.35,cell:4.5}};
class MosaicController{
 constructor(){this.p={...PRESETS.hybrid};this.name='hybrid';}
 apply(n,d=.9){if(!PRESETS[n])return;this.name=n;gsap.to(this.p,{...PRESETS[n],duration:d,ease:'power2.inOut'});}
 set(k,v){this.p[k]=v;}   // adjustable: density(cell), glyph size(cell), opacity(text), base, match, contrast, detail, variation, edge
}
const mosaic=new MosaicController();window.mosaic=mosaic;
