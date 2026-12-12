import * as THREE from 'three';
import { Etching, arc, sides, TAU } from './engraving.js';

const carbon=0x0d1722, ink=0x040912, blue=0x263846, pearl=0xded6bd;
const brass=0xc6894e, gold=0xffcd81, chalk=0xe5f7ff, red=0xff3946, seam=0x73899e;

// The Eclipse prop is an imaginary lacquered sculpture. Coordinates here
// stay local to the existing animation and first-person collision envelope.
export function buildSidearm({closeUp=false,animated=false}={}) {
  const gun=new THREE.Group();
  gun.name='eclipse';
  const base=new Etching(), shell=new Etching();
  const profile=(z,w,h,y,cut=.32)=>[
    [-w*(1-cut),h],[w*(1-cut),h],[w,h*(1-cut)],[w,-h*(1-cut)],
    [w*(1-cut),-h],[-w*(1-cut),-h],[-w,-h*(1-cut)],[-w,h*(1-cut)]
  ].map(([u,v])=>[u,y+v,z]);
  const prism=(part,z1,z2,w,h,y,color,edge)=>part.loft([profile(z1,w,h,y),profile(z2,w,h,y)],color,edge);
  const style={rough:.4,metal:.36,opacity:.78,rim:.18};

  // Broad ink silhouette, split porcelain shoulders, champagne reveal.
  base.loft([profile(-.358,.026,.022,.045),profile(-.31,.042,.03,.04),
    profile(-.26,.041,.032,.014),profile(.068,.042,.031,-.012),profile(.102,.032,.022,-.02)],carbon,seam);
  shell.loft([profile(-.324,.033,.029,.055),profile(-.297,.043,.042,.051),
    profile(.061,.043,.042,.051),profile(.084,.036,.035,.051)],blue,chalk);
  for(const s of sides) {
    const plate=(points,color,x=.044,edge=seam,lit=false)=>
      shell.face(points.map(([z,y])=>[s*x,y,z]),color,edge,lit);
    plate([[-.3,.074],[-.278,.087],[-.087,.087],[-.121,.039],[-.268,.039]],pearl,.044,0xffefc7);
    plate([[-.109,.039],[-.075,.087],[-.034,.087],[-.054,.039]],carbon);
    plate([[-.043,.038],[-.023,.087],[.044,.087],[.061,.07],[.061,.038]],pearl,.044,0xffefc7);
    plate([[-.302,.026],[-.29,.032],[.063,.032],[.056,.026]],brass,.044,gold);
    plate([[-.292,.013],[-.265,.021],[-.063,.021],[-.084,.013]],ink);
    plate([[-.084,.049],[-.068,.075],[-.055,.075],[-.068,.049]],red,.045,0,true);
    shell.line([[-.31,.08],[-.28,.094],[.061,.094],[.082,.076]].map(([z,y])=>[s*.029,y,z]),chalk);
    if(closeUp) {
      // Hand-ruled comet motif, laid over both enamel panels.
      for(let i=0;i<7;i++) {
        const z=.008+i*.0074;
        plate([[z,.046],[z-.003,.046],[z-.019,.079],[z-.016,.079]],blue,.045,0);
      }
      for(let i=0;i<4;i++) shell.line([[-.27,.048+i*.009],[-.179,.048+i*.009],
        [-.151,.063],[-.133+i*.005,.063]].map(([z,y])=>[s*.045,y,z]),carbon);
      for (const r of [.016,.011,.006]) shell.line(arc(-.207,.063,0,r,r,0,TAU,24)
        .map(([z,y])=>[s*.0455,y,z]),ink);
    }
    const side=(points,color)=>base.face(points.map(([z,y])=>[s*.0425,y,z]),color,seam);
    side([[-.252,0],[-.238,-.024],[-.12,-.038],[-.135,0]],blue);
    side([[-.11,-.031],[-.085,.003],[.047,.005],[.063,-.019]],carbon);
    base.line([[s*.043,-.023,-.23],[s*.043,-.028,-.144],[s*.043,-.009,-.13]],gold);
  }
  prism(base,-.366,-.316,.042,.04,.048,carbon,chalk);
  prism(base,-.361,-.354,.043,.041,.048,brass,gold);
  base.face(arc(0,.049,-.367,.025,.025,0,TAU,12).slice(0,-1),ink,brass);
  base.line(arc(0,.049,-.3675,.019),red);

  base.form([[-.247,.088,.128,.079],[-.208,.08,.119,.071],[-.112,.075,.102,.052],
    [-.052,.087,.119,.046],[-.023,.073,.115,.037]],carbon,seam);
  const plates=animated?new Etching():base;
  plates.form([[-.258,.083,.123,.082],[-.25,.095,.14,.081],[-.231,.094,.139,.077]],blue,chalk);
  plates.form([[-.234,.092,.133,.077],[-.228,.09,.132,.076]],brass,gold);
  base.bar([0,-.028,-.129],[0,-.118,-.11],.048,.016,blue,seam);
  base.bar([0,-.12,-.115],[0,-.134,.003],.048,.014,blue,seam);
  base.bar([0,-.036,-.042],[0,-.09,-.029],.013,.014,brass);
  for(const s of sides) {
    if(closeUp) {
      const panel=(z,y)=>[s*.044,y,z];
      base.face([panel(.025,-.065),panel(.073,-.064),panel(.114,-.203),
        panel(.044,-.216)],blue,brass);
      for(const r of [.014,.019]) base.line(arc(.062,-.108,0,r,r,0,TAU,16)
        .map(([z,y])=>[s*.045,y,z]),gold);
      for(let i=0;i<6;i++) {
        const y=-.075-i*.009;
        base.line([[s*.045,y,.025],[s*.045,y-.007,.034]],seam);
      }
    }
    for(let i=0;i<(closeUp?6:4);i++) {
      const y=-.2+i*(closeUp?.014:.03);
      base.line([[s*.045,y,.038],[s*.045,y+.01,.058],[s*.045,y+.003,.084]],seam);
    }
  }
  // A recessed black medallion with stacked halo arcs faces the camera.
  prism(shell,.08,.088,.031,.031,.051,carbon,gold);
  shell.face(arc(0,.051,.0885,.023,.023,0,TAU,12).slice(0,-1),ink,seam);
  shell.line(arc(0,.051,.089,.018),gold);
  shell.line(arc(0,.051,.089,.014,.014,.25,4.8),brass);
  shell.face([[0,.062,.09],[.006,.051,.09],[0,.04,.09],[-.006,.051,.09]],red,0,true);
  if(closeUp) for(let i=0;i<16;i++) {
    const a=i*TAU/16;
    shell.line([.021,.024].map(r=>[r*Math.cos(a),.051+r*Math.sin(a),.089]),chalk);
  }
  // Open arch. Its gold inner contour and stepped outer facets stay clear
  // of the screen centre in the close view.
  const frame=(z,k)=>[[-.031,.107],[-.032,.155],[-.024,.176],[-.013,.184],
    [.013,.184],[.024,.176],[.032,.155],[.031,.107]]
    .map(([x,y])=>[x*k,.145+(y-.145)*k,z]);
  const ring=(z,k1,k2,color)=>{
    const a=frame(z,k1), b=frame(z,k2);
    for(let i=1;i<a.length;i++) shell.face([a[i-1],a[i],b[i],b[i-1]],color);
    shell.line(b,k2>1.25?chalk:gold);
  };
  for(const k of [1,1.34]) {
    const a=frame(.025,k), b=frame(.063,k);
    for(let i=1;i<a.length;i++) shell.face([a[i-1],a[i],b[i],b[i-1]],carbon);
    shell.line(a,seam);
  }
  ring(.025,1,1.34,blue);
  ring(.063,1,1.08,brass);
  ring(.063,1.08,1.26,carbon);
  ring(.063,1.26,1.34,pearl);
  shell.box(0,.098,.028,.084,.021,.089,carbon,seam);
  for(const s of sides) {
    shell.box(s*.038,.115,.046,.017,.046,.04,blue,seam);
    shell.face([[.031,.126],[.042,.126],[.042,.12],[.031,.12]].map(([x,y])=>[x*s,y,.067]),gold,0,true);
    if(closeUp) for(let i=0;i<3;i++) {
      const x=s*(.013+i*.006);
      shell.line([[x,.108,.073],[x,.098,.073]],chalk);
    }
  }
  base.mount(gun,'graphite',style);
  const slide=shell.mount(gun,'slide',style);
  const dot=new THREE.Mesh(new THREE.CircleGeometry(.0022,16),
    new THREE.MeshBasicMaterial({color:red,toneMapped:false}));
  dot.position.set(0,.148,.064);
  slide.add(dot);
  gun.userData={slide,muzzle:new THREE.Vector3(0,.049,-.368),
    ejection:new THREE.Vector3(.045,.052,-.005),
    grips:[new THREE.Vector3(-.1,-.105,-.015),new THREE.Vector3(.035,-.095,.065)]};
  if(animated) {
    plates.form([[-.23,.064,.095,.078],[-.086,.063,.082,.049],[-.071,.05,.061,.046]],blue,seam);
    for(const s of sides) {
      const x=s*.0325;
      plates.line([[x,-.222,.05],[x,-.093,.026],[x,-.093,.07],[x,-.222,.1]],brass,true);
      for(let i=0;i<4;i++)
        plates.box(x,-.111-.022*i,.053+.0045*i,.002,.009,.018,pearl);
    }
    for(let i=0;i<5;i++) {
      const y=-.104-i*.023, z=.095+i*.005;
      plates.face([[-.018,y,z],[.018,y,z],[.018,y+.007,z-.001],[-.018,y+.007,z-.001]],gold,null,true);
    }
    gun.userData.magazine=plates.mount(gun,'magazine',style);
  }
  return gun;
}
