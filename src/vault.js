import { Etching, reflections, arc, sides, TAU } from './engraving.js';

const black=0x101921, gunmetal=0x243641, titanium=0x526876, silver=0xa2b8c0;
const jade=0x7fecdf, ivory=0xd8ebe4, red=0xff354a;

function seal(e) {
  const point=(a,r,z)=>[r*Math.cos(a),1.55+r*Math.sin(a),z];
  const ring=(r,z)=>arc(0,1.55,z,r,r,0,TAU,64).slice(0,-1);
  e.loft([ring(1.47,7.33),ring(1.4,7.399)],black,silver);
  e.loft([ring(1.04,7.405),ring(.98,7.45)],titanium,silver);
  e.loft([ring(.84,7.452),ring(.81,7.47)],gunmetal,jade);
  for(let j=0;j<96;j++) {
    const a=j*TAU/96;
    e.line([point(a,1.347,7.411),point(a,j%4?1.31:1.26,7.411)],silver);
    if(j%8) continue;
    const shape=(z,d)=>[point(a-d,1.185,z),point(a+d,1.185,z),
      point(a+d,.901,z),point(a-d,.901,z)];
    e.loft([shape(7.405,.13),shape(7.466,.096)],gunmetal,silver);
    e.line([point(a,1.18,7.474),point(a,.99,7.474)],j%24?jade:red);
    const [x,y,z]=point(a,1.269,7.419);
    e.face(arc(x,y,z,.04,.04,0,TAU,6).slice(0,-1),titanium,silver);
    if(j%24===0) {
      const bar=(r,z)=>arc(0,1.55,z,r,r,a-.38,a+.38,12);
      e.loft([bar(.66,7.476),bar(.702,7.476)],black,null,false);
      for(const r of [.66,.68,.7]) e.line(bar(r,7.478),red);
    }
  }
  e.loft([ring(.39,7.472),ring(.33,7.515)],black,ivory);
  for(const s of sides) e.face([[0,1.839,7.516],[.157*s,1.55,7.516],[0,1.261,7.516]],
    s>0?red:0x981630,null,true);
  for(const s of sides) for(const t of sides) {
    const x=s*1.435,y=1.55+t*1.327;
    e.face([[x+s*.164,y+t*.122,7.35],[x+s*.164,y-t*.366,7.35],[x-s*.324,y+t*.122,7.35]],black,silver);
    e.line(arc(x+s*.048,y,7.36,.053,.053,0,TAU,8),jade);
  }
}

function cases(e,c) {
  const x=(c.minX+c.maxX)/2,z=(c.minZ+c.maxZ)/2,y=c.minY,h=c.maxY-y;
  const w=c.maxX-c.minX,d=c.maxZ-c.minZ;
  for(const v of [.135,h-.145]) e.box(x,y+v,z,w+.046,.11,d+.046,black,titanium);
  for(const side of sides) {
    const v=z+side*(d/2+.022);
    for(const s of sides) {
      const u=x+s*(w/2-.18);
      e.box(u,y+h/2,z,.103,h-.08,d+.065,gunmetal,silver);
      e.box(u,y+h-.248,v+side*.032,.147,.176,.034,black,titanium);
      e.line([[u-.041,y+h-.214,v+side*.052],[u+.041,y+h-.214,v+side*.052]],jade);
    }
    e.box(x,y+h-.293,v,.495,.118,.03,black,titanium);
    for(let i=0;i<4;i++) e.line([[x-.19,y+.253+i*.073,v],[x+.19,y+.253+i*.073,v]],silver);
    if(c.name==='crate') {
      for(const t of sides) {
        const u=x+t*(w/2+.01);
        e.line([[u,y+.22,z-.55*side],[u,y+h-.22,z+.55*side]],silver);
        e.box(u,y+h/2,z+.58*side,.041,h-.05,.054,black,titanium);
      }
    }
  }
}

export function vault(w) {
  const e=new Etching();
  seal(e);
  // Folded steel portal and a segmented band of backlit glass.
  e.box(0,3.266,14.281,5.99,.883,.078,black,titanium);
  for(let i=-17;i<=17;i++) {
    if(Math.abs(i)<14) continue;
    const x=i*.164,h=.16+(Math.abs(i)-14)*.092;
    e.line([[x,3.255-h/2,14.34],[x,3.255+h/2,14.34]],jade);
  }
  for(const s of sides) {
    for(let i=0;i<3;i++) {
      const x=s*(3.019+i*.161),v=14.36+i*.043;
      e.line([[x,.04,v],[x,2.804+i*.156,v],[x-s*.53,3.337+i*.156,v],[s*.342,3.337+i*.156,v]],silver);
      e.box(s*(3.63+i*.27),1.863,v,.122,3.705,.133,gunmetal,silver);
    }
    for(let i=0;i<=20;i++) {
      const z=22.84-i*.653;
      e.line([[s*2.317,.014,z],[s*2.529,.014,z-.17]],i%5?0x669399:jade);
    }
    for(const [start,len] of [[6,7.65],[-6,7.76],[-15.74,5.51]]) {
      const x=s*4.702;
      e.box(x,1.487,start+len/2,.074,2.89,len,gunmetal,titanium);
      for(let j=0;j<6;j++){
        const z=start+len*(j+.5)/6;
        e.box(x-s*.048,1.519,z,.045,2.511,len/6-.07,black,titanium);
        for(const h of [.42,.58,2.45]) e.line([[x-s*.075,h,z-.35],[x-s*.075,h,z+.35]],silver);
        e.line([[x-s*.079,1.08,z],[x-s*.079,2.11,z]],j%3===0?jade:titanium);
      }
    }
  }
  for(const z of [15.1,17.4,20.4,22.6,8.6,12.8,1,-6]) {
    const y=z>14?3.65:3.85;
    e.box(0,y,z,9.43,.23,.259,black,titanium);
    for(const x of [-2.87,0,2.87]) {
      e.box(x,y-.121,z,2.36,.037,.183,gunmetal);
      e.face([[x-1.08,y-.144,z-.04],[x+1.08,y-.144,z-.04],
        [x+1.08,y-.144,z+.04],[x-1.08,y-.144,z+.04]],x?jade:ivory,null,true);
    }
  }
  // Archive drawers in the west, air exchangers in the east.
  for(let j=0;j<14;j++) {
    const z=-14.86+j*2;
    e.box(-19.54,1.59,z,.12,3.18,1.91,black,titanium);
    for(let i=0;i<7;i++) for(const s of sides) {
      const h=.31+i*.419,v=z+s*.453;
      e.face([[-19.47,h-.18,v-.428],[-19.47,h+.18,v-.428],
        [-19.47,h+.18,v+.428],[-19.47,h-.18,v+.428]],i%2?gunmetal:0x314551,titanium);
      e.line([[-19.455,h+.048,v-.133],[-19.455,h+.048,v+.133]],silver);
      if((i+j)%4===0) e.line([[-19.455,h-.098,v-.36],[-19.455,h-.098,v-.241]],jade);
    }
    const floor=z<-6?3:0;
    e.box(19.54,floor+1.718,z,.12,3.235,1.89,black,titanium);
    for(let i=0;i<16;i++){
      const h=floor+.32+i*.177;
      e.line([[19.46,h,z-.789],[19.46,h+.046,z-.62],[19.46,h+.046,z+.77]],i%7===0?jade:silver);
    }
  }
  for(let i=-6;i<=6;i++) {
    const x=i*2.93;
    e.box(x,6.18,-23.54,2.81,6.27,.1,black,titanium);
    for(const s of sides) {
      e.box(x+s*1.194,6.186,-23.449,.165,6.16,.096,gunmetal,silver);
      e.line([[x+s*.887,3.18,-23.466],[x+s*.887,7.312,-23.466],[x,8.774,-23.466]],jade);
    }
    for(let j=-3;j<=3;j++) e.box(x+j*.237,6.26,-23.476,.103,2.48-.312*Math.abs(j),.044,titanium);
  }
  for(const c of w.colliders) if(c.name==='crate'||c.name.endsWith('-cover')||
    c.name==='archive-desk'||c.name==='service-desk') cases(e,c);
  for(const [x,y,width,height] of [[0,4.2,6,1.5],[16,7.6,4,1]])
    e.box(x,y,-23.362,width+.21,height+.14,.05,black,titanium);
  reflections(w.root,[[0,0,8.42,1.58,1,red,.125],...[10.5,13.8,18,21].map(z=>[0,0,z,3.3,1.7,jade,.087]),
    [-12,0,6,4,3,ivory,.09],[-12,0,-8,4,3,ivory,.09],[14,0,6,4,3,jade,.1],
    [16,3,-10,3,3,jade,.12],[0,3,-20,4,3,jade,.12],[16,6,-20,3.5,3,jade,.11]]);
  e.mount(w.root,'archive-vault',{shadow:false,opacity:.63,metal:.31,rough:.57});
}
