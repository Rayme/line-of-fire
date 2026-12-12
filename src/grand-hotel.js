import { Etching, reflections, arc, TAU, sides } from './engraving.js';

const onyx=0x141924, teal=0x183741, claret=0x562836, brass=0xb08955, gilt=0xf5ca83;
const pearl=0xfbe6c9, white=0xffeee2;

function pendant(e,x,y,z,size) {
  const ring=(h,r,n=24)=>Array.from({length:n},(_,i)=>{
    const a=TAU*i/n;
    return [x+size*r*Math.cos(a),y+h,z+size*r*Math.sin(a)];
  });
  e.loft([ring(3.55,.72),ring(3.46,.63)],onyx,gilt);
  for(let i=0;i<8;i++) e.bar(ring(3.49,.53,8)[i],ring(3.12,.67,8)[i],.023,.023,brass);
  for(const [h,r] of [[3.16,.79],[2.96,.57],[2.76,.35]]) {
    e.loft([ring(h,r),ring(h-.073,r)],brass,gilt,false);
    const top=ring(h-.074,r*.97), bottom=ring(h-.235,r*.94);
    for(let j=0;j<24;j++) {
      const k=(j+1)%24;
      e.face([top[j],top[k],bottom[k],bottom[j]],j%2?pearl:gilt,brass,true);
    }
    e.line(bottom,white,true);
  }
  e.loft([ring(2.6,.28),ring(2.49,.08)],brass,gilt);
}

// Hand-cut silk and two piped cushions. The beveled hem sits over the
// mattress collider. There is no extra prop in the walking lane.
function bedding(e,x,y,z) {
  const center=z+.2;
  e.form([[y+.49,2.19,2.07,center,x,.04],[y+.665,2.198,2.066,center,x,.04],
    [y+.733,2.05,1.96,center,x,.03]],0x305061,0x9cadab);
  for(let i=-4;i<=4;i++) {
    const u=x+i*.218;
    for(let j=0;j<3;j++) {
      const v=z+.1+j*.38;
      e.line([[u-.109,y+.738,v],[u,y+.738,v+.19],[u+.109,y+.738,v],
        [u,y+.738,v-.19]],0x8e9a99,true);
    }
  }
  for(const d of [-.44,-.39,-.12,-.07]){
    e.line([[x-1.106,y+.505,z+d],[x-1.106,y+.677,z+d],[x-1.03,y+.742,z+d],
      [x+1.03,y+.742,z+d],[x+1.106,y+.677,z+d],[x+1.106,y+.505,z+d]],gilt);
  }
  e.form([[y+.739,2.12,.26,z-.255,x],[y+.756,2.06,.234,z-.255,x]],claret,gilt);
  for(const s of sides) {
    const px=x+s*.508;
    e.form([[y+.613,.85,.48,z+1.57,px],[y+.725,.954,.588,z+1.575,px],
      [y+.819,.789,.464,z+1.59,px],[y+.843,.521,.245,z+1.62,px]],pearl,0xb39a84);
    for(const f of sides)
      e.line([[px+f*.459,y+.735,z+1.49],[px+f*.267,y+.835,z+1.58]],0xb8a18e);
    const u=x+s*1.5,v=z+1.75;
    e.form([[y+.816,.419,.419,v,u,.56],[y+1.109,.267,.267,v,u,.56]],pearl,gilt);
    e.box(u,y+.305,v-.33,.21,.03,.04,brass);
    e.box(u,y+.418,v-.33,.48,.181,.018,teal,brass);
    for(const d of sides) e.line([[u+d*.102,y+.816,v-.208],[u+d*.061,y+1.109,v-.134]],gilt);
  }
}

// A custom four-plane marquetry landscape above the cabinet in suite 900.
function mural(e) {
  const z=54.251;
  const disc=(x,y,r,c,depth)=>e.face(arc(x,y,z+depth,r,r,0,TAU,56).slice(0,-1),c,gilt,true);
  disc(-1.28,2.432,.621,0xffb065,.003);
  for(const r of [.684,.78]) e.line(arc(-1.28,2.432,z+.004,r,r,0,Math.PI),gilt);
  for(let i=0;i<=22;i++) {
    const a=i*Math.PI/22,d=Math.min(2.17,.843/Math.max(.02,Math.sin(a)));
    e.line([.795,d].map(r=>[-1.28+r*Math.cos(a),2.432+r*Math.sin(a),z+.004]),brass);
  }
  const ridge=(points,depth,color)=>{
    for(let j=1;j<points.length;j++) {
      const [a,b]=points[j-1],[u,v]=points[j],t=z+depth;
      e.face([[a,.33,t],[a,b,t],[u,v,t],[u,.33,t]],color);
      e.line([[a,b,t],[u,v,t]],gilt);
      if(v>b) for(let i=1;i<=4;i++) {
        e.line([[a+(u-a)*i/5,b+(v-b)*i/5,t],[a+(u-a)*i/5,b-.25,t]],0x7f8786);
      }
    }
  };
  ridge([[-4.31,2.19],[-3.78,2.84],[-3.21,2.37],[-2.71,2.66],[-2.2,2.18],[-1.93,2.39],
    [-1.36,1.93],[-.43,2.48],[.1,1.87],[.97,2.52]],.008,0x426674);
  ridge([[-4.31,2.03],[-3.99,2.41],[-3.58,2.01],[-3,2.27],[-2.22,1.51],
    [-1.86,1.89],[-1.31,1.62],[-.77,2.12],[-.48,1.84],[.97,1.63]],.014,0x234253);
  ridge([[-4.31,1.66],[-3.83,1.92],[-3.55,1.67],[-2.46,.84],[-1.18,1.1],
    [-.82,1.36],[-.25,1.07],[.97,1.58]],.021,onyx);
  for(let i=0;i<31;i++) {
    const u=-4.27+i*.172,h=.16+.065*Math.cos(i*1.2);
    e.line([[u,.36,z+.025],[u,.36+h,z+.025]],brass);
  }
}

function promenade(e,x,y,z) {
  // Stepped soffit with inset sockets, above the door heads.
  for(const s of sides) {
    const p=t=>[x+s*(2.76-t),y+2.61+.67*Math.sqrt(t/1.67),z];
    for(let j=1;j<=9;j++) {
      const [a,b]=p((j-1)*1.67/9),[u,v]=p(j*1.67/9);
      e.face([[a,b,z],[u,v,z],[u,y+3.58,z],[a,y+3.58,z]],teal);
      e.line([[a,b,z],[u,v,z]],gilt);
      e.line([[a,b,z],[a,y+3.58,z]],brass);
      e.face([[a,b,z],[u,v,z],[u,v,z-.15],[a,b,z-.15]],brass);
    }
    const a=x+s*2.725;
    e.box(a,y+1.35,z,.11,2.7,.27,onyx,brass);
    e.box(a-s*.061,y+1.37,z,.024,2.32,.054,brass);
    e.box(a,y+.18,z,.171,.36,.35,teal,brass);
  }
  e.box(x,y+3.435,z,2.19,.29,.173,teal,gilt);
  for(let i=-7;i<=7;i++) e.box(x+i*.126,y+3.43,z+.1,.053,.245-.025*Math.abs(i),.02,brass);
}

export function grandHotel(w) {
  const e=new Etching();
  mural(e);
  pendant(e,0,0,57,1.13);
  for(const x of [-6,0,6]) pendant(e,x,3,-29.5,1.44);
  for(const [x,y,zs] of [[0,0,[49,39,29,19]],[12,3,[3,-6,-18]],[-12,6,[-41,-50,-59]]])
    for(const z of zs) promenade(e,x,y,z);
  for(const c of w.colliders) {
    const x=(c.maxX+c.minX)/2,z=(c.maxZ+c.minZ)/2,y=c.minY;
    if(c.name==='hotel-bed-base') bedding(e,x,y,z-.6);
    if(c.name==='guest-wardrobe') {
      for(const s of sides) {
        const u=x+s*.273;
        e.box(u,y+1.23,c.maxZ+.012,.517,2.24,.018,teal,brass);
        e.line([[u-.193,y+.18,c.maxZ+.025],[u-.193,y+1.87,c.maxZ+.025],
          [u,y+2.205,c.maxZ+.025],[u+.193,y+1.87,c.maxZ+.025],[u+.193,y+.18,c.maxZ+.025]],brass,true);
        e.box(u-s*.13,y+1.17,c.maxZ+.051,.027,.42,.044,brass,gilt);
      }
    }
    if(c.name==='luggage-cart' || c.name==='hotel-console') {
      for(const s of sides) {
        e.box(x+s*.44,y+.59,z,.063,1.189,c.maxZ-c.minZ+.048,claret,brass);
        e.box(x,y+.97,z,c.maxX-c.minX+.014,.057,c.maxZ-c.minZ+.05,brass);
        for(const t of sides) e.box(x+s*.44,y+.91,z+t*((c.maxZ-c.minZ)/2+.034),.1,.115,.032,onyx,gilt);
      }
    }
    if(c.name.endsWith('sight-breaker')) {
      for(const s of sides) {
        const v=s>0?c.maxZ+.026:c.minZ-.026;
        for(let i=-10;i<=10;i++){
          const u=x+i*.122;
          e.line([[u,y+.18,v],[u,y+1.23,v],[x+i*.062,y+1.73,v],[x+i*.062,y+2.16,v]],0xffdda4);
        }
      }
    }
  }
  for(const s of sides) {
    const x=-12+s*.696;
    e.box(x,7.23,-63.64,1.36,2.426,.034,teal,gilt);
    for(let i=0;i<7;i++) e.line([[x+s*(.565-i*.154),6.17,-63.609],[x+s*(.565-i*.154),7.32+i*.088,-63.609],
      [x-s*.61,8.31-i*.045,-63.609]],gilt);
    e.box(-12+s*.117,7.18,-63.57,.043,.53,.064,brass,gilt);
  }
  const pools=[[2.9,0,57,1.43,3.2,pearl,.12]];
  for(const x of [-6,0,6]) pools.push([x,3,-29.5,3.11,2.83,gilt,.18]);
  for(const [x,y,doors] of [[0,0,[24,34,44]],[12,3,[-24,-12,0]],[-12,6,[-44,-54]]]) {
    for(const z of doors) for(const s of sides) {
      if(y===6 && s===1) continue;
      for(const t of sides) pools.push([x+s*2.53,y,z+t*1.96,1.536,.93,gilt,.18]);
    }
  }
  reflections(w.root,pools);
  e.mount(w.root,'grand-hotel',{shadow:false,opacity:.59,metal:.23});
}
