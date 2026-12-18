const T=THREE,rnd=Math.random,TAU=Math.PI*2,Y=new T.Vector3(0,1,0),cc=s=>new T.Color(s);
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5;return s-Math.floor(s)};
const MOBILE=matchMedia('(max-width:700px)').matches||/Mobi|Android/i.test(navigator.userAgent);
const W={scene:new T.Scene(),flowers:[],flies:[],bq:new T.Group()};   // shared world
