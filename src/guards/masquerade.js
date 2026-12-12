import * as THREE from 'three';
import { Etching, arc, octagon, TAU, sides } from '../engraving.js';

const ink=0x0b111c, boot=0x131b26, edge=0x8d9eb1, pewter=0x6a8094;
const bone=0xe5d9bf, vermilion=0xff3349, gold=0xe9b875, brass=0xa87140;
const joint=(parent,x=0,y=0,z=0)=>{
  const part=new THREE.Group();
  part.position.set(x,y,z);
  parent.add(part);
  return part;
};

const costumes={
  interior:{ name:'warden', cloth:[0x202d40,0x253140,0x252d35], trim:0x9ab7c4, mask:0x81919e },
  hotel:{ name:'valet', cloth:[0x432b3a,0x322a3a,0x292d3b], trim:0xc79662, mask:0xd1c5b3 },
  meridian:{ name:'oracle', cloth:[0x153847,0x243951,0x213748], trim:gold, mask:bone }
};

function headdress(e,p) {
  const h=new Etching();
  const {trim,mask,cloth,hotel,roof}=p;
  const hi=roof?gold:edge;
  h.form([[-.122,.106,.16,-.012],[-.077,.192,.22],[-.01,.225,.234],
    [.069,.23,.224],[.103,.194,.19],[.122,.121,.108]],ink,pewter);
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
    h.form([[.039,.245,.252],[.078,.251,.245],[.117,.193,.193],[.129,.106,.105]],cloth,edge);
    h.form([[.041,.248,.257],[.052,.25,.256]],ink,edge);
    for(const s of sides) {
      h.face([[0,.046,-.13],[s*.081,.061,-.127],[s*.072,.098,-.11],[0,.12,-.09]],pewter,edge);
      h.line([[s*.019,.056,-.132],[s*.016,.117,-.099],[s*.021,.132,.036]],bone);
    }
  }
  e.headVisual=h.mount(e.upperBody,p.name+'-mask',{metal:.29,rough:.48,opacity:.72,rim:.14});
  e.headVisual.position.set(0,1.66,-.005);
}

function jacket(e,p) {
  const {cloth,trim,roof,hotel}=p;
  const j=new Etching();
  j.form([[.87,.337,.25],[1.02,.34,.263],[1.19,.375,.285],[1.38,.43,.302],
    [1.434,.416,.26],[1.493,.239,.177]],cloth,edge);
  j.form([[1.36,.55,.19],[1.405,.655,.202],[1.441,.538,.193],[1.50,.21,.162]],cloth,edge);
  j.form([[1.421,.173,.171],[1.565,.14,.163]],boot);
  j.form([[.914,.365,.275],[.991,.359,.277]],boot,edge);
  j.box(0,.953,-.144,.078,.055,.014,trim,ink);
  j.face([[0,.97,-.154],[.024,.953,-.154],[0,.936,-.154],[-.024,.953,-.154]],ink);
  // An embroidered case mark on the back keeps the silhouettes
  // identifiable even as the cast turns away from the camera.
  for(const r of [.065,.081]) {
    j.line(arc(0,1.311,.163,r,r,-.61,Math.PI+.61),trim);
  }
  for(const s of sides) {
    j.line([[0,1.369,.166],[s*.038,1.303,.166],[0,1.19,.166]],trim);
    for(let i=0;i<4;i++) j.line([[s*(.043+.014*i),1.291,.164],
      [s*(.043+.014*i),1.217+.017*i,.162]],trim);
  }
  const lapel = hotel ? 0x693846 : roof ? 0x3e5f6a : 0x435369;
  j.face([[-.084,1.469,-.128],[.084,1.469,-.128],[0,1.164,-.166]],hotel?bone:boot,edge);
  for(const s of sides) {
    const path=pts=>pts.map(([x,y,z])=>[s*x,y,z]);
    const facet=(pts,color,line)=>j.face(path(pts),color,line);
    facet([[.016,1.174,-.16],[.081,1.38,-.161],[.155,1.43,-.124],
      [.163,1.365,-.151]],lapel,trim);
    facet([[.079,1.383,-.163],[.053,1.479,-.116],[.12,1.47,-.11],
      [.164,1.41,-.145]],cloth,edge);
    facet([[.017,1.168,-.16],[.156,1.33,-.149],[.14,1.233,-.15]],cloth);
    j.line(path([[.161,1.31,-.139],[.12,1.19,-.148],[.12,1.005,-.139]]),edge);
    j.line(path([[.016,1.435,.123],[.163,1.37,.152],[.099,1.18,.151],[.09,1,.137]]),edge);
    j.line(path([[.184,1.374,.128],[.032,1.32,.158],[0,1.24,.157]]),trim);
    if(roof) {
      // Raised fan collar and overlapping brass-edged mantle leaves.
      facet([[.053,1.46,-.118],[.139,1.565,-.125],[.165,1.599,.073],[.097,1.47,.09]],lapel,gold);
      facet([[.165,1.599,.073],[0,1.604,.168],[0,1.454,.113],[.12,1.46,.076]],cloth,trim);
      for(let i=0;i<3;i++) {
        const y=1.51-i*.045, z=-.087-i*.023;
        facet([[.081,y,z],[.29,y-.079,z*.83],[.255,y-.111,z],[.128,y-.085,z-.023]],lapel,trim);
      }
    } else if(hotel) {
      for(let i=0;i<6;i++) {
        const y=1.046+i*.041;
        j.line(path([[.041,y,-.16],[.078,y+.015,-.159]]),brass);
      }
      j.line(path([[.033,1.085,-.153],[.113,1.13,-.153],[.151,1.14,-.131]]),trim);
    } else {
      for(let i=0;i<4;i++) {
        const y=1.29-i*.067;
        facet([[.018,y+.01,-.158],[.175,y+.034,-.141],[.16,y-.016,-.149],
          [.025,y-.048,-.155]],lapel,edge);
      }
      j.bar([s*.158,1.44,-.139],[s*.105,1.006,-.153],.037,.014,ink,pewter);
    }
    for(const y of [1.018,1.071,1.124,1.177]) j.box(s*.039,y,-.157,.013,.013,.01,trim);
    for(let i=0;i<3;i++) j.line(path([[.103,1.36+i*.015,-.167],[.135,1.371+i*.015,-.159]]),gold);
  }
  if(hotel) {
    j.face([[-.024,1.453,-.151],[.024,1.453,-.151],[.012,1.395,-.168],
      [0,1.366,-.17],[-.014,1.395,-.168]],0x771624,gold);
    j.face([[0,1.411,-.169],[.02,1.345,-.168],[0,1.207,-.17],[-.02,1.345,-.168]],0xae243d);
    j.line(arc(.091,1.24,-.17,.064,.062,Math.PI,TAU),gold);
  } else {
    const y=roof?1.401:1.352;
    j.face(arc(0,y,-.173,.04,.04,0,TAU,12).slice(0,-1),ink,trim);
    j.line(arc(0,y,-.174,.026),trim);
    j.face([[0,y+.017,-.175],[.011,y,-.175],[0,y-.017,-.175],[-.011,y,-.175]],vermilion,0,true);
  }
  e.torso=j.mount(e.upperBody,p.name+'-jacket');
  e.abdomen=e.torso;
  e.pelvis=joint(e.visual);
  const k=new Etching();
  k.form([[.779,.35,.264],[.858,.389,.296],[.918,.353,.27]],boot,edge);
  k.mount(e.pelvis,'waist');
  e.coatTail=joint(e.pelvis,0,.85);
  const panels=[];
  const hem=roof?-.396:hotel?-.32:-.108;
  const tails=new Etching();
  const top=octagon(0,.044,0,.409,.295), bottom=octagon(0,hem,.034,.528,.423);
  for(let i=1;i<8;i++) {
    const n=(i+1)%8;
    tails.face([top[i],top[n],bottom[n],bottom[i]],cloth);
    tails.line([top[i],bottom[i],bottom[n]],i%2?trim:edge);
  }
  tails.mount(e.coatTail,'skirt');
  for(const s of sides) {
    const t=new Etching();
    const pts=[[s*.003,.04,-.002],[s*.156,.044,-.002],[s*.201,hem,-.03],[s*.035,hem+.038,-.042]];
    t.face(pts,cloth,trim);
    t.line([[s*.027,0,-.006],[s*.055,hem+.051,-.043],[s*.189,hem+.016,-.034]],roof?gold:edge);
    const panel=t.mount(e.coatTail,'pleat');
    panel.position.z=-.148;
    panels.push(panel);
  }
  e.stylePose=en=>{
    for(let i=0;i<2;i++) {
      const q=en.legs[i].hip.quaternion;
      panels[i].rotation.x=.035+Math.max(0,Math.atan2(2*(q.y*q.z+q.w*q.x),1-2*(q.x*q.x+q.z*q.z)))*.91;
    }
  };
}

function limbs(e,p) {
  const {cloth,trim}=p;
  e.legs=sides.map(side=>{
    const hip=joint(e.visual,side*.13,.86), knee=joint(hip,0,-.42);
    const thigh=new Etching();
    thigh.form([[-.421,.137,.167],[-.356,.145,.185],[-.288,.17,.205],
      [-.124,.179,.22],[0,.165,.212]],boot,pewter);
    thigh.line([[side*.085,-.28,0],[side*.091,-.112,0],[side*.082,-.02,0]],pewter);
    thigh.mount(hip,'trouser');
    const shin=new Etching();
    shin.form([[-.401,.127,.161],[-.296,.136,.17],[-.235,.144,.187,.013],
      [-.131,.163,.203,.014],[-.055,.143,.189],[.023,.135,.163]],boot,pewter);
    shin.form([[-.34,.141,.185],[-.248,.15,.198]],ink,edge);
    shin.face([[-.064,-.029,-.092],[0,.029,-.101],[.064,-.029,-.092],
      [.047,-.091,-.102],[0,-.116,-.112],[-.047,-.091,-.102]],cloth,pewter);
    shin.line([[0,-.115,-.114],[0,-.22,-.092],[0,-.235,-.094]],edge);
    shin.mount(knee,'gaiter');
    const foot=new Etching();
    foot.form([[-.049,.171,.302,-.035],[-.027,.178,.312,-.038],[-.009,.168,.303,-.035]],ink,edge);
    foot.form([[-.009,.165,.297,-.038],[.026,.155,.277,-.033],[.05,.137,.18],
      [.104,.114,.143,.012]],boot,pewter);
    for(let i=0;i<4;i++) foot.line([[-.04,.039+i*.009,-.12+i*.012],[.04,.039+i*.009,-.12+i*.012]],edge);
    const shoe=foot.mount(knee,'boot');
    shoe.position.y=-.4;
    return {side,hip,knee,shoe};
  });
  e.arms=sides.map(side=>{
    const shoulder=joint(e.upperBody,side*.29,1.4), elbow=joint(shoulder,0,-.32), wrist=joint(elbow,0,-.30);
    const a=new Etching();
    a.form([[-.166,.115,.13],[-.118,.116,.123],[-.102,.13,.143],
      [.055,.146,.158],[.135,.16,.168],[.187,.126,.133],[.205,.063,.091]],cloth,edge);
    a.form([[.086,.154,.167],[.104,.158,.171]],ink,trim);
    a.line([[side*.068,-.085,0],[side*.078,.088,0]],edge);
    const upper=a.mount(shoulder,'sleeve'); upper.position.y=-.16;
    const b=new Etching();
    b.form([[-.151,.091,.115],[-.06,.126,.138],[.074,.127,.144],
      [.113,.109,.123],[.152,.134,.14],[.19,.084,.1]],cloth,edge);
    b.form([[-.146,.105,.13],[-.099,.117,.136]],boot,trim);
    for(let i=0;i<3;i++) b.line([[side*.06,-.117+i*.031,-.029],[side*.064,-.112+i*.031,.027]],trim);
    const fore=b.mount(elbow,'cuff'); fore.position.y=-.15;
    const c=new Etching();
    c.form([[-.045,.071,.08],[-.012,.085,.089],[.036,.084,.082],[.05,.067,.065]],boot);
    for(let i=0;i<4;i++) c.box(0,.027-i*.019,-.04,.076,.016,.028,ink,pewter);
    c.bar([side*.029,.032,.027],[side*.044,.017,-.046],.02,.024,ink,pewter);
    const hand=c.mount(wrist,'glove');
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
  limbs(e,p);
  jacket(e,p);
  headdress(e,p);
}
