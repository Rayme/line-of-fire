import * as THREE from 'three';
import { Etching, arc, TAU, sides } from '../engraving.js';
import { ink, boot, edge, pewter, bodice, waist, vent, trouser, gaiter, shoe, sleeve, cuff, glove } from './tailoring.js';

const bone=0xe5d9bf, vermilion=0xff3349, gold=0xe9b875, brass=0xa87140;
const joint=(parent,x=0,y=0,z=0)=>{
  const part=new THREE.Group();
  part.position.set(x,y,z);
  parent.add(part);
  return part;
};

const costumes={
  harbor:{ name:'pilot', cloth:[0x38525b,0x354252,0x634638],trim:0xff995e,mask:0xe6bf8a },
  runner:{ name:'runner', cloth:[0x18354b,0x18354b,0x18354b],trim:0x7aa4b8,mask:bone },
  interior:{ name:'warden', cloth:[0x202d40,0x253140,0x252d35], trim:0x9ab7c4, mask:0x81919e },
  hotel:{ name:'valet', cloth:[0x432b3a,0x322a3a,0x292d3b], trim:0xc79662, mask:0xd1c5b3 },
  meridian:{ name:'oracle', cloth:[0x153847,0x243951,0x213748], trim:gold, mask:bone }
};

function headdress(e,p) {
  const h=new Etching();
  const {trim,mask,cloth,hotel,roof}=p;
  const hi=roof?gold:edge;
  tailor(h,[[-.13,.107,.151,-.018],[-.083,.171,.201,-.009],
    [-.026,.213,.239,.006],[.056,.219,.245,.008],[.105,.184,.202,.01],[.136,.109,.12,.01]],ink,pewter);
  // Paired cheek facets, brow, eye apertures and a central nose ridge.
  for(const s of sides) {
    const mirror=points=>points.map(([x,y,z])=>[x*s,y,z]);
    const face=(pts,c,stroke,lit)=>h.face(mirror(pts),c,stroke,lit);
    const ridge=[0,-.025,-.142], chin=[0,-.124,-.095];
    const cheek=[.079,-.027,-.119], jaw=[.067,-.098,-.093];
    const temple=[.114,.021,-.061];
    face([ridge,cheek,jaw,chin],mask,hi);
    face([cheek,temple,[.109,-.053,-.042],jaw],roof?brass:pewter,edge);
    face([ridge,[0,.036,-.133],[.023,-.003,-.128]],mask,edge);
    face([[0,-.025,-.142],[.023,-.003,-.128],[.088,.007,-.112],cheek],mask);
    face([[0,.036,-.133],[.067,.052,-.117],[.099,.042,-.087],
      [.077,.023,-.114],[.017,.01,-.132]],mask,hi);
    face([[.08,.03,-.11],[.116,.06,-.052],temple,cheek,[.091,.006,-.111]],trim);
    face([[.019,.005,-.132],[.086,.019,-.114],[.078,.012,-.118],[.026,-.003,-.131]],
      vermilion,0,true);
    h.line(mirror([[.008,-.03,-.142],[.032,-.065,-.126],[.055,-.084,-.107]]),ink);
    h.line(mirror([[.009,-.114,-.105],[.012,-.084,-.12],[.039,-.047,-.134]]),brass);
    if(!hotel) for(let i=0;i<3;i++) {
      const y=-.046-i*.012;
      h.line(mirror([[.046,y,-.132+i*.005],[.073,y+.009,-.119+i*.004]]),ink);
    }
    h.form([[-.04,.029,.061,.003,s*.11],[.027,.038,.07,.003,s*.11]],cloth,trim);
    h.line(arc(0,0,0,.021,.021,0,TAU,12).map(([z,y])=>[s*.13,y,z]),trim);
  }
  if(hotel) {
    // Black lacquer wings, a teardrop and gold-leaf brow.
    for(const s of sides) {
      const mirror=pts=>pts.map(([x,y,z])=>[s*x,y,z]);
      h.face(mirror([[.009,.004,-.134],[.086,.022,-.116],[.071,.037,-.123],
        [.014,.009,-.139]]),ink,gold);
      h.line(mirror([[.064,-.005,-.124],[.084,-.021,-.123],[.051,-.039,-.135]]),brass);
    }
    h.face([[.054,-.008,-.128],[.064,-.028,-.129],[.055,-.037,-.135],[.046,-.029,-.136]],0x992c3a);
    // Curled felt brim and pinched crown.
    const oval=(y,x,z,dip=0)=>arc(0,0,0,x,z,0,TAU,28).slice(0,-1)
      .map(([u,v])=>[u,y+v*.14+dip*(u/x)**2,v]);
    h.loft([oval(.068,.119,.139),oval(.066,.18,.186,.017),oval(.075,.18,.186,.017),
      oval(.085,.12,.135)],ink,edge);
    h.line(oval(.076,.18,.187,.017),trim,true);
    h.loft([oval(.081,.122,.135),oval(.193,.111,.122),oval(.214,.096,.111),
      oval(.217,.078,.086),oval(.19,.058,.068)],boot,edge);
    h.loft([oval(.09,.123,.136),oval(.118,.121,.134)],0x982538,trim);
    h.line(oval(.096,.124,.137),vermilion,true);
    h.face([[-.126,.098,-.034],[-.125,.107,-.079],[-.121,.118,-.036]],brass,gold);
  } else if(roof) {
    // A deep faceted cowl and a brass diadem, with a broken solar disc.
    h.form([[.042,.248,.23,.013],[.096,.25,.245,.01],[.16,.187,.193,.023],
      [.202,.083,.113,.029],[.218,.037,.06,.025]],cloth,trim);
    for(const s of sides) {
      h.face([[0,.046,-.133],[s*.127,.095,-.073],[s*.076,.157,-.058],[0,.189,-.055]],cloth,trim);
      h.face([[s*.097,.049,-.092],[s*.129,.103,-.071],[s*.128,-.095,.018],
        [s*.104,-.128,-.073]],cloth,gold);
      h.line([[s*.126,.068,-.091],[s*.109,.116,-.091],[0,.181,-.063]],gold);
    }
    for(const r of [.047,.036]) h.line(arc(0,.106,-.115,r,r,-.44,Math.PI+.44),gold);
    for(let i=0;i<=12;i++) {
      const a=i*Math.PI/12;
      h.line([.052,i%2?.061:.082].map(r=>[r*Math.cos(a),.106+r*Math.sin(a),-.12+r*Math.sin(a)*.65]),gold);
    }
    h.face([[0,.151,-.111],[.019,.104,-.119],[0,.058,-.134],[-.019,.104,-.119]],brass,gold);
    h.line([[0,.129,-.125],[0,.081,-.138]],vermilion);
  } else {
    // Warden's split visor and overlapping lower plates.
    for(const s of sides) {
      const plate=pts=>pts.map(([x,y,z])=>[s*x,y,z]);
      h.face(plate([[.007,-.016,-.148],[.078,-.008,-.133],[.107,.018,-.105],
        [.096,.039,-.104],[.015,.023,-.142]]),ink,pewter);
      h.face(plate([[.016,.004,-.148],[.091,.017,-.128],[.076,.009,-.135],[.019,-.004,-.149]]),vermilion,null,true);
      h.face(plate([[0,-.031,-.148],[.077,-.017,-.135],[.069,-.077,-.116],
        [0,-.117,-.113]]),cloth,edge);
      for(let j=0;j<4;j++) h.line(plate([[.012,-.042-j*.014,-.149+j*.006],
        [.059,-.033-j*.013,-.137+j*.005]]),edge);
    }
    tailor(h,[[.038,.249,.269],[.062,.253,.27],[.099,.225,.237],[.127,.169,.176],[.145,.082,.101]],cloth,edge);
    for(const s of sides){
      h.line([[s*.038,.144,.024],[s*.067,.109,.083],[s*.073,.071,.113]],pewter);
      h.line([[s*.094,.077,.083],[s*.069,.06,.116],[0,.056,.133]],trim);
    }
    h.form([[.041,.248,.257],[.052,.25,.256]],ink,edge);
    for(const s of sides) {
      h.face([[0,.046,-.13],[s*.081,.061,-.127],[s*.072,.098,-.11],[0,.12,-.09]],pewter,edge);
      h.line([[s*.019,.056,-.132],[s*.016,.117,-.099],[s*.021,.132,.036]],bone);
    }
  }
  e.headVisual=h.mount(e.upperBody,p.name+'-mask',{metal:.29,rough:.48,opacity:.72,rim:.14});
  e.headVisual.position.set(0,1.66,-.02);
}

function jacket(e,p) {
  const {cloth,trim,roof,hotel}=p;
  const j=new Etching();
  bodice(j,p);
  // Bend the guards' case mark around the blades. The runner's contrasting
  // wing and twin straps are attached by the shoulder view instead.
  if(p.name!=='runner') {
    const stitch=path=>j.line(path.map(([x,y])=>[x,y,.161-.092*Math.max(0,1.32-y)
      -.18*Math.max(0,y-1.32)-x*x]),trim);
    for(const r of [.065,.081]) stitch(arc(0,1.311,0,r,r,-.61,Math.PI+.61));
    for(const s of sides) {
      stitch([[0,1.369],[s*.038,1.303],[0,1.19]]);
      for(let i=0;i<4;i++) stitch([[s*(.043+.014*i),1.291],[s*(.043+.014*i),1.217+.017*i]]);
    }
  }
  const lapel = hotel ? 0x693846 : roof ? 0x3e5f6a : 0x435369;
  for(const s of sides) {
    const path=pts=>pts.map(([x,y,z])=>[s*x,y,z]);
    const facet=(pts,color,line)=>j.face(path(pts),color,line);
    // A pinched roll down the peaked lapel. One front crosses the other.
    const throat=[.056,1.475,-.12], notch=[.082,1.383,-.158];
    const roll=[.064,1.319,-.163], peak=[.165,1.394,-.135];
    const end=[s<0?-.019:.009,s<0?1.144:1.182,-.149];
    facet([[0,1.463,-.128],throat,notch,[0,1.377,-.159]],hotel?bone:boot);
    facet([[0,1.377,-.159],notch,roll,[0,1.198,-.153]],hotel?bone:boot);
    facet([throat,[.119,1.47,-.1],[.151,1.417,-.125],notch],cloth,edge);
    facet([notch,[.146,1.425,-.132],peak,roll],p.sheen);
    facet([roll,peak,[.145,1.333,-.142],end],lapel);
    facet([[.145,1.333,-.142],[.129,1.256,-.137],end],cloth);
    j.line(path([throat,notch,roll,end]),trim);
    j.line(path([[.118,1.403,-.145],peak,[.145,1.333,-.142],[.129,1.256,-.137],end]),pewter);
    if(roof) {
      // Raised fan collar and overlapping brass-edged mantle leaves.
      facet([[.053,1.46,-.118],[.139,1.565,-.125],[.165,1.599,.073],[.097,1.47,.09]],lapel,gold);
      facet([[.165,1.599,.073],[0,1.604,.168],[0,1.454,.113],[.12,1.46,.076]],cloth,trim);
      for(let i=0;i<3;i++) {
        const y=1.51-i*.045, z=-.087-i*.023;
        facet([[.081,y,z],[.254,y-.079,z*.83],[.232,y-.111,z],[.128,y-.085,z-.023]],lapel,trim);
      }
    } else if(hotel) {
      facet([[.047,1.106,-.138],[.135,1.138,-.107],[.131,1.123,-.107],[.05,1.09,-.138]],p.shade,trim);
      for(let i=0;i<4;i++) {
        const y=1.023+i*.052,z=-.139-i*.003;
        j.line(path([[.041,y,z],[.078,y+.015,z+.006]]),brass);
      }
    } else {
      // The four lames wrap the chest and narrow toward the belt. Their
      // harness follows that same bend up and over the collarbone.
      for(let i=0;i<4;i++) {
        const y=1.286-i*.067, z=-.161+.005*i, w=.174-.01*i;
        const lip=[[.018,y+.01,z],[.093,y+.02,z+.005],[w,y+.041,z+.036]];
        const base=[[.022,y-.045,z+.001],[.088,y-.03,z+.006],[w-.006,y-.01,z+.034]];
        for(let k=0;k<2;k++) facet([lip[k],lip[k+1],base[k+1],base[k]],k?p.sheen:lapel);
        j.line(path(base),edge);
      }
      const strap=[[.152,1.45,-.092],[.146,1.388,-.15],[.128,1.284,-.16],[.099,1.151,-.154],[.093,1.002,-.14]];
      const edges=[-1,1].map(k=>strap.map(([x,y,z])=>[x+k*.016,y,z+k*.007]));
      for(let i=1;i<strap.length;i++) facet([edges[0][i-1],edges[1][i-1],edges[1][i],edges[0][i]],ink);
      for(const line of edges) j.line(path(line),pewter);
    }
    for(let i=0;i<4;i++) {
      const x=.037+i*.002, y=1.023+i*.052, z=(hotel||roof?-.137:-.145)-i*.004;
      facet([[x-.007,y,z],[x,y+.008,z-.002],[x+.007,y,z],[x,y-.008,z-.002]],trim);
    }
    for(let i=0;i<3;i++) j.line(path([[.102,1.36+i*.014,-.158],[.126,1.37+i*.014,-.153]]),gold);
  }
  if(hotel) {
    const knot=[[-.024,1.453,-.143],[.024,1.453,-.143],[.012,1.395,-.168],
      [0,1.366,-.17],[-.014,1.395,-.168]];
    j.loft([knot.map(([x,y,z])=>[x,y,z+.024]),knot],0x771624);
    j.line(knot,gold,true);
    j.face([[0,1.397,-.167],[.02,1.345,-.168],[0,1.207,-.155],[-.02,1.345,-.168]],0xae243d);
    j.line(arc(.091,1.24,-.17,.064,.062,Math.PI,TAU),gold);
  } else {
    const y=roof?1.401:1.352;
    const bezel=arc(0,y,-.173,.04,.04,0,TAU,12).slice(0,-1);
    j.loft([bezel.map(([x,h])=>[x*.88,h,-.134]),bezel],ink);
    j.line(bezel,trim,true);
    j.line(arc(0,y,-.174,.026),trim);
    j.face([[0,y+.017,-.175],[.011,y,-.175],[0,y-.017,-.175],[-.011,y,-.175]],vermilion,0,true);
  }
  e.torso=j.mount(e.upperBody,p.name+'-jacket');
  e.abdomen=e.torso;
  e.pelvis=joint(e.visual);
  splitHem(e,p);
}

// Elliptic sections follow cloth folds, rather than drawing a ring at every
// subdivision. Widths and depths are diameters, with local offsets in Z / X.
function tailor(art,rows,color,edgeColor,sections=12) {
  const rings=rows.map(([y,w,d,z=0,x=0])=>Array.from({length:sections},(_,i)=>{
    const a=(i+.5)*TAU/sections;
    return [x+Math.sin(a)*w*.5,y,z-Math.cos(a)*d*.5];
  }));
  art.loft(rings,color);
  if(edgeColor)for(const ring of [rings[0],rings.at(-1)])art.line(ring,edgeColor,true);
}

function splitHem(e,p) {
  const belt=new Etching();
  waist(belt,p);
  belt.mount(e.pelvis,'waist');
  e.coatTail=joint(e.pelvis,0,.88);
  const long=p.hotel||p.roof;
  const panels=sides.map(s=>{
    const a=new Etching();
    vent(a,s,p);
    const panel=a.mount(e.coatTail,'vent');
    panel.position.set(s*.11,.038,.14);
    return panel;
  });
  e.stylePose=en=>{
    const tuck=en.crouchT, gait=en.gait;
    const stride=gait?.arm??0, run=gait?.run??0;
    const drift=(gait?.lateral??0)*(gait?.weight??0);
    en.coatTail.position.y=.88;
    en.coatTail.scale.y=1-tuck*.66;
    for(let i=0;i<2;i++) {
      const {hip,side}=en.legs[i], q=hip.quaternion;
      // Lift each half over its trailing thigh; let the free edge lag the
      // weight transfer. Sampling the rig keeps pauses and replays identical.
      const step=Math.atan2(2*(q.y*q.z+q.w*q.x),1-2*(q.x*q.x+q.z*q.z));
      const lift=Math.min(.85,Math.max(0,-step));
      const sweep=.04+lift*(long?.77:.55)+run*.13+tuck*.43;
      panels[i].rotation.set(-sweep,0,side*(lift*.053+run*.036)-drift*.072-stride*.037);
    }
  };
}

function limbs(e,p) {
  const piece=(parent,name,pattern,side,y=0)=>{
    const art=new Etching();
    pattern(art,side,p);
    const part=art.mount(parent,name);
    part.position.y=y;
    return part;
  };
  e.legs=sides.map(side=>{
    const hip=joint(e.visual,side*.11,.86), knee=joint(hip,0,-.42);
    piece(hip,'trouser',trouser,side);
    piece(knee,'gaiter',gaiter,side);
    return {side,hip,knee,shoe:piece(knee,'boot',shoe,side,-.4)};
  });
  e.arms=sides.map(side=>{
    const shoulder=joint(e.upperBody,side*.258,1.39), elbow=joint(shoulder,0,-.32), wrist=joint(elbow,0,-.30);
    const upper=piece(shoulder,'sleeve',sleeve,side,-.16);
    const fore=piece(elbow,'cuff',cuff,side,-.15);
    const hand=piece(wrist,'glove',glove,side);
    return {side,shoulder,elbow,wrist,upper,fore,hand,upperLength:.32,foreLength:.30};
  });
}

export function build({enemy:e,variant,elite}) {
  const map=e.world.id;
  const base=costumes[map] || costumes.interior;
  const p={...base,hotel:map==='hotel',roof:map==='meridian',
    cloth:elite?0xbeb296:base.cloth[variant],trim:elite?gold:base.trim};
  e.costume=p.name;
  e.headTop=(p.hotel || p.roof) ? .12 : 0;
  e.materials={coat:{color:new THREE.Color(p.cloth)},skin:{color:new THREE.Color(p.mask)}};
  const dye=e.materials.coat.color;
  p.sheen=dye.clone().lerp(new THREE.Color(p.trim),.065).getHex();
  p.shade=dye.clone().multiplyScalar(.62).getHex();
  p.trouser=p.name==='runner'?0x182c40:0x1b2532;
  limbs(e,p);
  jacket(e,p);
  headdress(e,p);
}
