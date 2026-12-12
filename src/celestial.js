import { Etching, reflections, TAU, arc, sides } from './engraving.js';

const brass=0xb57843, sun=0xffd692, sky=0x90d5ed, slate=0x192638, ink=0x0c1625;
const polar=(a,r,z)=>[Math.cos(a)*r,Math.sin(a)*r,z];

export function crown(parent) {
  const e=new Etching();
  for(let i=0;i<96;i++) {
    const a=i*TAU/96;
    if(i%4===0) {
      const tip=polar(a,i%12===0?3.33:2.94,0);
      const base=polar(a,2.12,.05);
      for(const side of sides) {
        const wing=polar(a+side*.046,2.4,0);
        e.face([base,wing,tip],side>0?brass:0xffc779,0xe6ad65);
      }
      e.line([polar(a,2.18,.06),tip],sun);
    } else e.line([polar(a,2.15,0),polar(a,i%2?2.48:2.67,0)],0xeec598);
  }
  return e.mount(parent,'solar-crown',{metal:.45,shadow:false,opacity:.88});
}

// Section through the gallery arch. The paired ribs leave the entrance
// sightline open. All supports sit on the original pillar footprints.
function gallery(e,z,x,y,r,rise) {
  const path=(inset,depth)=>arc(x,y,z+depth,r-inset,rise-inset,0,Math.PI,48);
  const front=path(0,.28),back=path(0,-.28);
  const inside=path(.48,.28),under=path(.48,-.28);
  const teeth=path(.86,.28);
  for(let j=1;j<front.length;j++) {
    const join=(a,b,c)=>e.face([a[j-1],a[j],b[j],b[j-1]],c);
    join(front,back,brass);
    join(inside,under,slate);
    join(front,inside,j%4?ink:brass);
    join(back,under,j%4?ink:brass);
    if(j%4===0) e.line([front[j],inside[j],under[j],back[j]],sun,true);
    if(j%2===0) e.bar(inside[j],teeth[j],.09,.09,brass);
  }
  for(const s of sides) for(const inset of [0,.1,.48,.86])
    e.line(path(inset,s*.29),inset===.48?0x8fbbc9:0xad8759);
  for(const s of sides) {
    const u=x+s*(r-.24);
    e.form([[y-.22,1.43,1.43,z,u],[y+.3,.97,1.1,z,u]],brass,sun);
  }
}

function receiver(e,{position:{x,y,z},key}) {
  const c=key==='B'?sun:sky;
  const wall=z-(key==='C'?1.675:1.615);
  for(let j=-11;j<=11;j++) {
    const h=.23+1.9*(1-Math.abs(j)/12)**2;
    e.box(x+j*.139,y+1.53-h*.5,wall,.05,h,.043,brass);
    e.line([[x+j*.139,y+2.53,wall],[x+j*.139,y+2.53+.3*Math.cos(j/4),wall]],c);
  }
  for(const s of sides) {
    e.box(x+s*.66,y+.65,z-.95,.08,.87,.09,brass,sun);
    for(let i=0;i<5;i++) e.box(x+s*.34,y+.14+i*.054,z-.955,.42,.024,.026,slate);
  }
  // Dark glass faceplate over a live emissive display, with a waveform cut out.
  for(let j=0;j<41;j++) {
    const u=x-.55+j*.0275, gap=.019+.162*Math.abs(Math.sin(.73*j))*Math.sin(Math.PI*j/40)**3;
    for(const s of sides) e.face([[u-.014,y+.77+s*.237,z-.904],[u+.014,y+.77+s*.237,z-.904],
      [u+.014,y+.77+s*gap,z-.904],[u-.014,y+.77+s*gap,z-.904]],ink);
  }
  for(let i=0;i<48;i++){
    const a=TAU*i/48;
    e.line([1.53,1.71].map(r=>[x+r*Math.cos(a),y+.036,z+r*Math.sin(a)]),c);
  }
  for(const r of [.58,.74]) e.line(arc(x,y+4.16,z-2,r,r,0,TAU,48),sun);
}

// Raised brass meridians and contrasting tesserae on the mount and floor.
function compass(e,x,y,z,r) {
  const p=(a,d)=>[x+Math.cos(a)*r*d,y,z+Math.sin(a)*r*d];
  for(let j=0;j<32;j++) {
    const a=j*TAU/32,b=a+TAU/32;
    e.face([p(a,.42),p(b,.42),p(b,.96),p(a,.96)],j%2?slate:ink);
    if(j%2) continue;
    const tip=p(a,j%8?.8:.97), base=p(a,.43);
    for(const s of sides) e.face([base,p(a+s*.138,.56),tip],s>0?brass:0x594434,0xc09666);
  }
  for(const d of [.4,.44,.94,.975,1])
    e.line(Array.from({length:97},(_,i)=>p(i*TAU/96,d)),d===1?sun:brass);
}

export function celestialCourt(w) {
  const e=new Etching();
  gallery(e,5,0,5.75,7.84,8.75);
  gallery(e,-31,0,11.4,9.24,4.1);
  for(const s of sides) {
    for(const z of [5,17,28]) {
      const x=s*7.6;
      for(const edge of sides) {
        const v=z+edge*.76;
        e.line([[x-.4,.48,v],[x,2.51,v],[x+.4,.48,v]],sun);
        for(const d of [.38,.28,.18]) e.line([[x-d,2.35,v],[x,2.99,v],[x+d,2.35,v],[x,1.71,v]],brass,true);
      }
      e.form([[.04,1.59,1.59,z,x],[.24,1.59,1.59,z,x],[.48,1.46,1.46,z,x]],slate,brass);
    }
    // The side walls get fluted metal vanes around an inlaid star chart.
    for(const [x,z,y,length] of [[15,11,0,8],[10,-16,3,5],[12,-26,6,6]]) {
      for(const side of sides) {
        const u=s*x+side*(x===10?.412:.362);
        for(const h of [.22,.32,2.52,2.67]) e.box(u,y+h,z,.044,.034,length-.1,brass);
        for(let j=0;j<11;j++) {
          const a=j*TAU/10, t=z+(j-5)*length*.082;
          e.line([[u,y+.38,t],[u,y+1.32+.84*Math.cos(a),t]],0x8cb2ce);
          for(const v of sides) e.line([[u,y+1.32+.84*Math.cos(a),t],
            [u,y+1.32+.84*Math.cos(a)+v*.17,t+.13]],sun);
        }
      }
    }
    // Symmetrical entrance doors, with a tiny annular eclipse above the lettering.
    for(const h of [.17,.27,3.48]) e.box(s*1.53,h,28.425,3.03,.024,.032,brass);
    for(let i=0;i<6;i++) {
      const x=s*(.3+i*.46);
      e.line([[x,.29,28.47],[x+s*.42,.91,28.47],[x+s*.42,1.07,28.47]],0xc9985f);
    }
    const x=24+s*1.06;
    e.box(x,7.25,-34.92,2.08,2.45,.035,slate,brass);
    for(let i=0;i<5;i++) e.line([[x+s*(.91-i*.11),6.06,-34.889],[x+s*(.91-i*.11),7.1+i*.08,-34.889],
      [x-s*.94,7.99+i*.08,-34.889]],sun);
  }
  for(let i=0;i<40;i++) {
    const a=TAU*i/40;
    e.line([.32,i%5?.41:.54].map(r=>[r*Math.cos(a),3.02+r*Math.sin(a),28.45]),sun);
  }
  for(const r of [.22,.29]) e.line(arc(0,3.02,28.45,r),sun);
  for(const c of w.colliders.filter(c=>c.name==='console')) {
    const x=(c.minX+c.maxX)/2, y=c.maxY, z=(c.minZ+c.maxZ)/2;
    for(const s of sides) {
      const v=z+s*.589;
      for(let i=0;i<3;i++) e.line(arc(c.maxX-.46,y-.184,v,.051+i*.031),i===1?sky:ink);
      for(const u of [c.minX+.22,c.maxX-.22])
        e.box(u,(y+c.minY)/2,z,.11,y-c.minY,1.19,slate,0xa59075);
      e.line([[x-.33,y-.03,v],[x-.21,y-.18,v],[x+.21,y-.18,v],[x+.33,y-.03,v]],sun);
    }
  }
  compass(e,0,2.494,11,2.77);
  compass(e,0,.012,11,4.69);
  compass(e,0,6.014,-32,3.68);
  for(const station of w.stations) receiver(e,station);
  const pools=[];
  for(const s of sides) {
    pools.push([s*3.39,0,11,2.79,4.5,0xff443e,.18],[s*7.6,0,28,2.2,3.2,sky,.13],
      [s*21,0,15.2,3,1.19,s<0?sky:sun,.18],[s*25,3,-3,2.4,1.9,s<0?sky:sun,.13],
      [s*24,6,-31.48,3.36,3.17,s<0?sky:sun,.14]);
  }
  reflections(w.root,pools);
  e.mount(w.root,'celestial-court',{metal:.36,rough:.52,shadow:false});
}
