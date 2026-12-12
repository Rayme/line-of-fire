import { Etching, arc } from './engraving.js';

const leather=0x151c27, panel=0x374450, seam=0x788693, piping=0xe0b475;

// Low-poly gloves, grouped by hand. Knuckles, folded cuffs and stitching
// share one vertex-colour surface and one ink layer apiece.
export function dressHands(group) {
  const right=new Etching(), left=new Etching();
  right.form([[-.4,.086,.081,.18,.02],[-.315,.088,.082,.151,.02],
    [-.304,.084,.085,.146,.02],[-.294,.093,.09,.144,.02],[-.251,.087,.084,.13,.02]],
    0x222b3b,seam);
  right.form([[-.265,.094,.092,.136,.02],[-.225,.096,.087,.122,.02]],leather,piping);
  right.form([[-.228,.091,.083,.12,.02],[-.192,.102,.088,.099,.016],
    [-.13,.106,.08,.084,.013],[-.095,.095,.067,.079,.011],[-.081,.076,.057,.077,.01]],leather,seam);
  right.face([[-.022,-.195,.147],[.048,-.195,.147],[.056,-.212,.157],[.048,-.221,.162],
    [-.016,-.221,.162],[-.026,-.211,.157]],panel,seam);
  for(let i=0;i<4;i++) {
    const x=-.024+i*.023;
    right.form([[-.185,.019,.021,.13,x],[-.15,.021,.025,.119,x],[-.118+i*.004,.016,.023,.106,x]],panel,seam);
    right.line([[x,-.177,.142],[x,-.146,.132],[x,-.13,.126]],0xa1afbc);
  }
  right.line(arc(.014,-.208,.159,.0095),piping);
  for(let i=0;i<12;i++) {
    const x=-.014+i*.006;
    right.line([[x,-.237,.171],[x+.003,-.237,.171]],seam);
  }
  for(let i=0;i<3;i++) {
    const y=-.149-i*.025, z=-.003+i*.005;
    right.bar([.052,y,.058],[.048,y,z+.005],.027,.023,leather,seam);
    right.bar([.049,y,z+.005],[-.04,y,z],.026,.023,leather,seam);
  }
  right.bar([.043,-.09,.066],[.044,-.077,-.037],.02,.025,panel,seam);
  right.bar([.044,-.077,-.037],[.013,-.087,-.065],.02,.023,leather);
  right.bar([-.027,-.109,.108],[-.047,-.067,.064],.026,.033,leather,seam);
  right.bar([-.047,-.067,.064],[-.047,-.067,.017],.022,.022,panel);
  left.form([[-.144,.036,.047,.033,-.064],[-.112,.044,.066,.024,-.061],
    [-.066,.04,.057,.016,-.06],[-.047,.027,.049,.012,-.057]],leather,seam);
  for(let i=0;i<4;i++) {
    const y=-.069-i*.021, end=-.077-Math.sin(i*1.05)*.016;
    left.bar([-.064,y,.012],[-.063,y,-.04],.031,.019,panel,seam);
    left.bar([-.063,y,-.04],[-.049,y,end],.024,.018,leather,seam);
    left.line([[-.08,y,.006],[-.08,y,-.024],[-.078,y,-.032]],i===0?piping:seam);
  }
  left.bar([-.065,-.073,.046],[-.054,-.047,-.014],.025,.024,panel,seam);
  left.bar([-.054,-.047,-.014],[-.05,-.05,-.059],.021,.02,leather);
  const finish={shadow:false,rough:.89,metal:.03,opacity:.49,order:21};
  // A short embroidered chevron is visible from the eye camera.
  right.form([[-.254,.1,.098,.134,.02],[-.246,.101,.099,.132,.02]],0x2d4455,seam);
  for(const side of [-1,1]){
    const x=.02+side*.048;
    right.face([[.02,-.255,.185],[x,-.255,.162],[x,-.246,.161],[.02,-.246,.183]],0xffffff,null,true);
    right.face([[.02,-.214,.163],[.02+side*.022,-.201,.156],[.02,-.208,.161]],0xffffff,null,true);
  }
  left.face([[-.085,-.142,.058],[-.046,-.142,.058],[-.046,-.133,.058],[-.085,-.133,.058]],0xffffff,null,true);
  right.mount(group,'right-hand',finish);
  return left.mount(group,'left-hand',finish);
}
