
const R={2026:{pen:.0475,hi:.03595,ltc:.1314,emp:.009,min:10320,cap:6590000,flo:410000,ui_hi:68100,ui_lo:66048},
2027:{pen:.05,hi:.03595,ltc:.1390,emp:.009,min:10700,cap:6590000,flo:410000,ui_hi:68100,ui_lo:68480}};
const f=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const fl=(n,u=10)=>Math.floor(n/u)*u;
function ins(m,y){const r=R[y];const base=Math.min(Math.max(m,r.flo),r.cap);const pen=fl(base*r.pen);const hi=fl(m*r.hi);const ltc=fl(hi*r.ltc);const emp=fl(m*r.emp);return{pen,hi,ltc,emp,tot:pen+hi+ltc+emp};}
function incomeTax(G,I,fam){// G 연 총급여(비과세 제외), I 연 4대보험
let ded=G<=5e6?G*.7:G<=15e6?3.5e6+(G-5e6)*.4:G<=45e6?7.5e6+(G-15e6)*.15:G<=1e8?12e6+(G-45e6)*.05:14.75e6+(G-1e8)*.02;ded=Math.min(ded,2e7);
let base=Math.max(0,G-ded-1.5e6*fam-I);
const b=[[14e6,.06,0],[50e6,.15,1.26e6],[88e6,.24,5.76e6],[150e6,.35,15.44e6],[3e8,.38,19.94e6],[5e8,.4,25.94e6],[1e9,.42,35.94e6],[1e18,.45,65.94e6]];
let t=0;for(const [u,r,d] of b){if(base<=u){t=base*r-d;break;}}
let cr=t<=1.3e6?t*.55:715000+(t-1.3e6)*.3;
let lim=G<=33e6?740000:G<=70e6?Math.max(660000,740000-(G-33e6)*.008):G<=120e6?Math.max(500000,660000-(G-70e6)*.5):Math.max(200000,500000-(G-120e6)*.5);
cr=Math.min(cr,lim);t=Math.max(0,t-cr-130000);return t;}
function net(monthly,nontax,fam,y){const taxable=Math.max(0,monthly-nontax);const i=ins(taxable,y);
const it=fl(incomeTax(taxable*12,(i.pen+i.hi+i.ltc+i.emp)*12,fam)/12,10);const lt=fl(it*.1,10);
return{...i,it,lt,tot:i.tot+it+lt,net:monthly-(i.tot+it+lt)};}
function $(i){return document.getElementById(i)}
