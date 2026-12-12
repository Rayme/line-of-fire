import * as THREE from 'three';
import { Etching, arc, TAU, sides } from '../engraving.js';

const ink=0x0b111c, boot=0x131b26, edge=0x8d9eb1, pewter=0x6a8094;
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
  tailor(j,[[.876,.386,.26],[.94,.371,.278],[1.022,.34,.269],
    [1.091,.342,.267],[1.163,.373,.288],[1.25,.409,.307],[1.319,.446,.321],
    [1.365,.456,.304],[1.401,.419,.273],[1.448,.312,.226],[1.485,.208,.179]],cloth,edge);
  tailor(j,[[1.328,.403,.181],[1.37,.533,.241,-.016],[1.405,.523,.219,-.013],
    [1.433,.461,.201],[1.481,.226,.154]],cloth);
  collar(j,p);
  tailor(j,[[1.44,.204,.198],[1.534,.176,.176,-.004],[1.604,.16,.169,-.012]],boot);
  tailor(j,[[1.467,.221,.209],[1.524,.214,.213,.009],[1.549,.188,.185,.012]],cloth,pewter);
  j.form([[.914,.365,.275],[.991,.359,.277]],boot,edge);
  j.box(0,.953,-.144,.078,.055,.014,trim,ink);
  j.face([[0,.97,-.154],[.024,.953,-.154],[0,.936,-.154],[-.024,.953,-.154]],ink);
  // A stitched case mark on the back keeps the silhouettes
  // identifiable even as the cast turns away from the camera.
  if(p.name!=='runner')for(const r of [.065,.081]) {
    j.line(arc(0,1.311,.163,r,r,-.61,Math.PI+.61),trim);
  }
  if(p.name!=='runner')for(const s of sides) {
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
        facet([[.081,y,z],[.254,y-.079,z*.83],[.232,y-.111,z],[.128,y-.085,z-.023]],lapel,trim);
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

function collar(j,p) {
  // Raised nape, sloping yoke and shaped collarbones.
  for(const s of sides){
    const side=pts=>pts.map(([x,y,z])=>[x*s,y,z]);
    j.face(side([[0,1.455,.112],[.092,1.48,.081],[.215,1.413,.063],[.174,1.341,.126],[0,1.372,.161]]),
      p.name==='runner'?0x395366:p.cloth,pewter);
    j.line(side([[0,1.365,.163],[.17,1.331,.131],[.193,1.361,.104]]),p.trim);
    j.line(side([[.17,1.308,.119],[.132,1.213,.124],[.117,1.109,.113],[.123,.99,.117]]),pewter);
    j.face(side([[.073,1.445,.092],[.17,1.432,.058],[.18,1.46,-.042],[.074,1.487,-.067]]),
      boot,pewter);
  }
  tailor(j,[[1.426,.257,.226],[1.491,.247,.222,.013],[1.524,.225,.198,.017]],ink,p.trim);
}

function splitHem(e,p) {
  const {cloth,trim,hotel,roof}=p;
  const belt=new Etching();
  tailor(belt,[[.754,.318,.243,.017],[.81,.398,.286,.008],[.877,.378,.275],[.933,.333,.251]],boot,pewter);
  belt.form([[.861,.396,.307,.009],[.924,.38,.299,.009]],ink,pewter);
  for(const s of sides){
    belt.box(s*.135,.886,.151,.042,.078,.021,boot,pewter);
    belt.box(s*.185,.874,.061,.06,.098,.102,boot,pewter);
    belt.line([[s*.216,.91,.022],[s*.216,.886,.056],[s*.216,.908,.097]],trim);
  }
  belt.mount(e.pelvis,'waist');
  e.coatTail=joint(e.pelvis,0,.88);
  const panels=[];
  for(const s of sides){
    const a=new Etching(), hem=roof?-.335:hotel?-.267:-.082;
    const path=pts=>pts.map(([x,y,z])=>[s*x,y,z]);
    const len=hotel||roof;
    if(len) {
      a.face(path([[.015,.023,.157],[.179,.023,.115],[.232,hem+.043,.165],[.058,hem,.235]]),cloth,pewter);
      a.face(path([[.179,.023,.115],[.202,.023,-.073],[.244,hem+.058,-.041],[.232,hem+.043,.165]]),cloth,pewter);
      a.line(path([[.067,hem+.014,.234],[.227,hem+.057,.166],[.245,hem+.071,-.042]]),trim);
    } else {
      // A short, fitted jacket is split above the leg joints.
      a.face(path([[.014,.044,.157],[.163,.044,.13],[.174,hem+.03,.13],[.032,hem,.158]]),cloth,pewter);
      a.line(path([[.026,hem+.016,.162],[.143,hem+.036,.141]]),trim);
    }
    panels.push(a.mount(e.coatTail,'vent'));
  }
  e.stylePose=en=>{
    en.coatTail.position.y=.88;
    en.coatTail.scale.y=1-en.crouchT*.66;
    for(let i=0;i<2;i++){
      const q=en.legs[i].hip.quaternion;
      const step=Math.atan2(2*(q.y*q.z+q.w*q.x),1-2*(q.x*q.x+q.z*q.z));
      panels[i].rotation.x=-.05+Math.min(0,step)*.63-en.crouchT*.52;
    }
  };
}

function limbs(e,p) {
  const {cloth,trim}=p;
  const clothDark=p.name==='runner'?0x182c40:0x1b2532;
  e.legs=sides.map(side=>{
    const hip=joint(e.visual,side*.11,.86), knee=joint(hip,0,-.42);
    const thigh=new Etching();
    tailor(thigh,[[-.438,.131,.142],[-.388,.141,.164,-.006],[-.35,.155,.168,-.007],
      [-.308,.145,.175],[-.222,.178,.201,-.008],[-.096,.199,.234,.009],
      [-.031,.194,.229,.015],[.036,.155,.194,.01]],clothDark,pewter);
    thigh.line([[side*.07,-.37,.008],[side*.089,-.212,.011],[side*.098,-.087,.026],[side*.084,.012,.037]],pewter);
    thigh.face([[side*.096,-.11,.069],[side*.101,-.115,-.05],[side*.093,-.239,-.047],
      [side*.091,-.252,.034],[side*.092,-.232,.061]],boot,pewter);
    thigh.line([[side*.098,-.146,.066],[side*.105,-.165,0],[side*.1,-.152,-.047]],trim);
    thigh.line([[-.055,-.334,-.054],[.002,-.361,-.09],[.056,-.35,-.055]],pewter);
    thigh.mount(hip,'trouser').scale.x=1.075;
    const shin=new Etching();
    tailor(shin,[[-.401,.105,.138],[-.317,.111,.141],[-.272,.124,.146,.011],
      [-.166,.149,.177,.019],[-.108,.144,.174,.019],[-.056,.124,.156],
      [.002,.139,.156],[.048,.103,.118]],clothDark,pewter);
    tailor(shin,[[-.357,.122,.15],[-.274,.136,.174,.006],[-.236,.143,.174,.011]],boot,pewter);
    shin.face([[-.055,-.035,-.066],[-.03,.028,-.082],[.03,.028,-.082],[.055,-.035,-.066],
      [.043,-.081,-.081],[0,-.101,-.087],[-.043,-.081,-.081]],boot,pewter);
    shin.line([[side*.064,-.078,.021],[side*.075,-.15,.023],[side*.068,-.231,.016]],pewter);
    shin.line([[-.034,-.053,-.081],[0,-.065,-.093],[.034,-.053,-.081]],pewter);
    shin.mount(knee,'gaiter').scale.x=1.065;
    const foot=new Etching();
    foot.form([[-.049,.131,.263,-.056],[-.032,.141,.276,-.056],[-.016,.133,.266,-.056]],ink,pewter);
    tailor(foot,[[-.014,.14,.285,-.057],[.014,.139,.273,-.054],[.041,.121,.193,-.019],
      [.087,.113,.154,.002],[.124,.121,.15,.005]],boot,pewter);
    for(let i=0;i<4;i++)foot.line([[-.035,.036+i*.012,-.126+i*.013],[.035,.036+i*.012,-.126+i*.013]],edge);
    const shoe=foot.mount(knee,'boot');shoe.position.y=-.4;
    return {side,hip,knee,shoe};
  });
  e.arms=sides.map(side=>{
    const shoulder=joint(e.upperBody,side*.258,1.39), elbow=joint(shoulder,0,-.32), wrist=joint(elbow,0,-.30);
    const a=new Etching();
    tailor(a,[[-.184,.094,.115,.005],[-.141,.114,.125],[-.109,.12,.123,-.008],
      [-.087,.107,.117,-.003],[-.028,.129,.142,-.008],[.048,.136,.154,-.008],
      [.11,.169,.172],[.151,.182,.185],[.187,.151,.155],[.21,.104,.115],[.22,.062,.074]],cloth);
    a.line([[side*.056,-.12,.01],[side*.067,.024,.012],[side*.077,.137,.014],[side*.045,.213,.006]],pewter);
    tailor(a,[[.056,.145,.161],[.079,.151,.163]],boot,trim);
    for(let i=0;i<2;i++)a.line([[side*.075,.138-i*.021,-.033],[side*.082,.121-i*.021,.003],
      [side*.075,.138-i*.021,.036]],trim);
    a.line([[-.037,-.088,.044],[.008,-.12,.065],[.042,-.109,.046]],pewter);
    const upper=a.mount(shoulder,'sleeve');upper.position.y=-.16;
    const b=new Etching();
    tailor(b,[[-.165,.079,.089],[-.117,.092,.102],[-.057,.102,.111],[.033,.122,.131],
      [.087,.122,.135,.006],[.129,.103,.122,.011],[.17,.109,.124],[.198,.061,.081]],cloth,pewter);
    tailor(b,[[-.153,.093,.1],[-.104,.101,.11]],boot,trim);
    b.line([[side*.049,-.098,.005],[side*.06,.055,.005],[side*.048,.116,.014]],pewter);
    b.line([[-.032,.06,.059],[0,.035,.069],[.037,.03,.054]],pewter);
    const fore=b.mount(elbow,'cuff');fore.position.y=-.15;
    const c=new Etching();
    tailor(c,[[-.061,.069,.08,-.002],[-.012,.089,.098],[.027,.086,.089],[.056,.069,.075]],boot,pewter,8);
    for(let i=0;i<4;i++) c.box(0,.023-i*.021,-.043,.075,.019,.033,ink,pewter);
    c.bar([side*.032,.033,.027],[side*.04,.006,-.049],.025,.026,boot,pewter);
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
