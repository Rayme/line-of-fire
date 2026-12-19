// Pattern pieces are drafted in millimetres. +X is outboard on each limb,
// -Z faces forward. Convert once when sewing into the joint's Etching batch.
export const ink=0x0b111c, boot=0x131b26, edge=0x8d9eb1, pewter=0x6a8094;
const point=(s,x,y,z)=>[s*x/1000,y/1000,z/1000];
const mirror=(s,path)=>path.map(v=>point(s,...v));
const paired=half=>mirror(1,half).concat(mirror(-1,half.slice(1,-1).reverse()));

// A dart, facing or piping can change colour at the fold without a second
// shell. Open patterns (tails, pocket flaps) don't join their selvages.
function sew(art,rows,paint,open=false) {
  const n=rows[0].length;
  for(let k=1;k<rows.length;k++) {
    const a=rows[k-1], b=rows[k];
    for(let i=0;i<n-(open?1:0);i++) {
      const j=(i+1)%n;
      art.face([a[i],b[i],b[j],a[j]],paint(k,i));
    }
  }
  if(!open) {
    art.face(rows[0],paint(1,0));
    art.face([...rows.at(-1)].reverse(),paint(rows.length-1,0));
  }
}

// Outline the perimeter of an open relief, never its diagonals.
function border(art,rows) {
  const middle=rows.slice(1,-1);
  art.line(rows[0].concat(middle.map(row=>row.at(-1)),rows.at(-1).slice().reverse(),
    middle.reverse().map(row=>row[0])),pewter,true);
}

// Section stations: height, radius, anterior and posterior reach, lateral
// shift, cross-grain slope and fore/aft slope. Slopes pinch only one side of
// a joint: the compressed side of an elbow isn't a stack of horizontal rings.
function cut(s,profile,stations) {
  return stations.map(([y,w,front,back,x=0,bank=0,rake=0])=>
    profile.map(([u,v])=>point(s,x+u*w,y+bank*u+rake*v,v*(v<0?front:back))));
}

// Half patterns from placket to spine. Sleeves set into the dropped shoulder;
// the centre back stays just under the runner's wing and harness in shoulder.js.
export function bodice(j,p) {
  const {cloth,shade,sheen,trim}=p;
  const body=[
    [[0,878,-128],[84,878,-117],[143,878,-90],[179,878,-51],[190,878,0],[175,878,67],[128,878,104],[71,878,126],[0,878,132]],
    [[0,971,-136],[77,967,-126],[131,969,-105],[166,972,-62],[181,979,4],[163,974,72],[112,967,115],[63,965,130],[0,966,136]],
    [[0,1020,-131],[66,1014,-126],[119,1024,-102],[153,1041,-58],[166,1044,1],[151,1027,67],[105,1012,111],[53,1008,129],[0,1017,135]],
    [[0,1102,-135],[73,1092,-128],[116,1075,-110],[159,1058,-60],[175,1061,3],[154,1052,73],[112,1068,119],[58,1094,134],[0,1108,138]],
    [[0,1170,-142],[78,1173,-136],[134,1189,-117],[175,1172,-68],[189,1158,0],[168,1149,82],[113,1169,130],[60,1187,144],[0,1183,147]],
    [[0,1265,-153],[83,1263,-149],[152,1255,-123],[195,1241,-75],[209,1239,1],[187,1256,91],[124,1266,135],[61,1261,153],[0,1260,154]],
    [[0,1333,-158],[86,1345,-149],[162,1339,-126],[207,1315,-78],[225,1308,0],[198,1329,95],[130,1341,136],[67,1332,153],[0,1320,157]],
    [[0,1392,-146],[88,1394,-140],[164,1399,-120],[218,1370,-95],[251,1360,-9],[211,1373,88],[146,1384,126],[74,1369,145],[0,1354,152]],
    [[0,1445,-120],[89,1440,-113],[164,1433,-94],[220,1417,-87],[261,1405,-16],[218,1415,63],[158,1426,105],[81,1441,121],[0,1448,124]],
    [[0,1482,-94],[68,1482,-86],[112,1471,-63],[147,1460,-45],[176,1452,-8],[149,1460,44],[110,1474,78],[67,1481,96],[0,1487,104]]
  ].map(paired);
  sew(j,body,(k,i)=>{
    const strip=Math.min(i,15-i);
    if(k>=8 && strip>=4) return p.name==='runner'?0x395366:sheen;
    if(strip===3 || (strip===4 && k<7) || (k===3 && strip===5)) return shade;
    return cloth;
  });
  // Cut seams track vertices of the actual shoulder blade / waist suppression.
  for(const s of [-1,1]) {
    const at=(k,i)=>body[k][s>0?i:16-i];
    j.line([at(1,2),at(2,2),at(3,2),at(4,2),at(5,2)],pewter);
    j.line([at(1,5),at(2,5),at(3,5),at(4,5),at(5,5),at(6,5),at(7,5)],pewter);
    j.line([at(8,4),at(8,5),at(8,6),at(9,6)],edge);
    j.line([at(7,5),at(7,6),at(7,7),at(7,8)],p.name==='runner'?pewter:trim);
    // A short reverse pleat under the arm opens into the lumbar hollow.
    j.face([at(2,5),at(3,6),at(4,6),point(s,130,1104,117)],sheen);
    j.line([at(2,5),point(s,130,1104,117),at(4,6)],pewter);
  }
  if(p.name==='runner') {
    // Shape the cloth between the shoulder straps up to the embroidery.
    // The seam allowance disappears under each strap, clear of the wing tips.
    const back=[
      [[0,1001,136],[54,1002,131],[83,1004,126],[98,1000,113]],
      [[0,1110,143],[55,1102,139],[85,1098,137],[109,1096,124]],
      [[0,1205,157],[53,1201,153],[89,1198,145],[119,1192,133]],
      [[0,1262,166],[59,1263,162],[91,1269,154],[128,1277,137]],
      [[0,1322,165],[63,1324,159],[99,1330,155],[142,1330,129]],
      [[0,1388,148],[69,1382,149],[109,1371,154],[159,1370,113]],
      [[0,1439,123],[78,1437,118],[130,1429,109],[167,1413,94]]
    ];
    for(const s of [-1,1]) sew(j,back.map(row=>mirror(s,row)),(k,i)=>i===2?shade:k===6?0x395366:cloth,true);
  }
  // Standing collar, cut away at the throat and rising behind the ears.
  const neck=[
    [[0,1445,-87],[66,1445,-65],[92,1445,-6],[66,1445,72],[0,1445,92]],
    [[0,1537,-92],[63,1537,-69],[81,1537,-4],[59,1537,61],[0,1537,80]],
    [[0,1604,-91],[55,1604,-68],[77,1604,-11],[54,1604,50],[0,1604,71]]
  ].map(paired);
  j.loft(neck,boot);
  const stand=[
    [[0,1450,-111],[58,1456,-108],[106,1458,-69],[129,1455,3],[96,1459,91],[0,1462,120]],
    [[0,1467,-111],[53,1473,-113],[99,1496,-76],[123,1514,7],[95,1526,87],[0,1531,128]],
    [[0,1474,-107],[52,1481,-111],[96,1505,-76],[119,1525,7],[91,1538,86],[0,1545,125]],
    [[0,1478,-90],[44,1485,-83],[77,1506,-54],[86,1526,7],[68,1537,68],[0,1543,93]]
  ].map(paired);
  // Leave the neck hole open rather than capping through the chin.
  j.loft(stand,ink,0,false);
  j.line(stand[2],trim,true);
  j.line(stand[1],pewter,true);
  for(const s of [-1,1]) {
    j.face(mirror(s,[[53,1474,-114],[98,1503,-78],[124,1522,5],[145,1469,4],[117,1453,-88]]),cloth,edge);
    j.face(mirror(s,[[115,1484,-39],[191,1445,-70],[222,1431,-31],[194,1441,40],[124,1472,60]]),shade,pewter);
  }
  // Tapered cummerbund. The lower belt and the vent belong to the pelvis.
  const sash=[
    [[0,916,-140],[100,916,-126],[166,923,-76],[191,924,5],[161,923,92],[99,919,131],[0,914,144]],
    [[0,958,-144],[99,956,-129],[162,950,-79],[187,950,6],[156,954,94],[98,961,132],[0,966,145]],
    [[0,995,-139],[94,994,-125],[158,983,-73],[181,980,6],[150,985,89],[93,995,128],[0,999,140]]
  ].map(paired);
  sew(j,sash,k=>k===1?ink:boot);
  j.line(sash[2],edge,true);
  j.line(sash[1],pewter,true);
  j.face(mirror(1,[[-44,961,-146],[-31,982,-146],[31,982,-146],[44,961,-146],[30,933,-146],[-30,933,-146]]),trim,ink);
  j.face(mirror(1,[[0,976,-147],[27,959,-147],[0,940,-147],[-27,959,-147]]),ink);
}

// A full seat tapering into the crotch; the belt is deeper over the sacrum.
export function waist(a,p) {
  const belt=[
    [[0,752,-79],[91,752,-74],[147,752,-42],[156,752,33],[118,752,94],[61,752,120],[0,752,112]],
    [[0,811,-125],[110,813,-118],[174,821,-64],[201,829,17],[169,817,111],[94,805,150],[0,805,143]],
    [[0,856,-143],[102,863,-124],[180,872,-80],[204,864,12],[176,862,103],[96,858,146],[0,853,154]],
    [[0,916,-146],[100,916,-132],[171,923,-74],[195,927,10],[166,921,102],[94,919,148],[0,916,156]],
    [[0,943,-126],[94,943,-113],[154,943,-65],[174,943,9],[146,943,87],[87,943,132],[0,943,137]]
  ].map(paired);
  sew(a,belt,k=>k===3?ink:boot);
  a.line(belt[2],pewter,true);
  a.line(belt[3],pewter,true);
  for(const s of [-1,1]) {
    // Gusset and envelope flap replace the square belt case. Keep its mouth
    // forward of the free hand and tuck the back under the vent's side fold.
    const casework=[
      [[166,824,-40],[196,823,-21],[202,825,26],[174,829,52]],
      [[180,840,-46],[217,838,-24],[219,839,37],[186,845,61]],
      [[178,903,-45],[215,907,-26],[215,907,38],[183,905,64]],
      [[166,922,-41],[193,924,-24],[192,924,31],[167,922,56]]
    ].map(row=>mirror(s,row));
    a.loft(casework,boot);
    a.line([casework[3][1],casework[2][1],casework[1][1],casework[0][1],casework[0][2],casework[1][2]],pewter);
    a.face(mirror(s,[[215,907,-26],[215,907,38],[220,880,36],[222,863,7],[220,878,-24]]),ink,p.trim);
  }
}

// Stitch the vent around its own waistband hinge. The deep reverse pleat and
// the blind-turned edge share the panel: no decorative ribbons floating off it.
export function vent(a,s,p) {
  const long=p.hotel||p.roof, y=p.roof?-335:p.hotel?-267:-82;
  const top=[[4,42,157],[63,40,155],[93,39,149],[115,38,147],[158,35,121],[188,35,90],[198,35,51]];
  const breakLine=long?
    [[14,-47,170],[72,-59,182],[99,-52,163],[126,-58,179],[181,-43,147],[209,-36,101],[207,-22,36]]:
    [[11,-11,164],[72,-22,167],[96,-15,155],[118,-17,163],[167,-9,134],[195,1,100],[202,5,50]];
  const hem=long?
    [[48,y,235],[95,y+16,247],[120,y+28,217],[150,y+18,237],[219,y+44,185],[245,y+72,89],[237,y+103,-29]]:
    [[26,y,165],[82,y+6,179],[106,y+13,163],[130,y+8,174],[171,y+22,141],[204,y+36,105],[208,y+45,51]];
  const turn=hem.map(([x,h,z],i)=>[x-(long?2:1),h+(long?14:7),z-(i>4?0:2)]);
  const rows=[top,breakLine,turn,hem].map(row=>row.map(([x,h,z])=>point(s,x-110,h-38,z-140)));
  sew(a,rows,(k,i)=>k===3 || i===1?p.shade:i===2?p.sheen:p.cloth,true);
  a.line(rows[2],p.trim);
  a.line(rows.map(r=>r[0]),edge);
  a.line(rows.map(r=>r[4]),pewter);
  if(long) a.line(rows.map(r=>r[6]),pewter);
}

// Curved outer seam, narrower inseam and a pressed ridge over the quads.
const leg=[[-.08,-1],[.54,-.88],[.88,-.52],[1,.04],[.89,.59],[.52,.91],
  [-.06,1],[-.54,.87],[-.88,.51],[-.92,-.01],[-.79,-.57],[-.51,-.88]];

export function trouser(a,s,p) {
  const r=cut(s,leg,[
    [-456,35,44,35],[-440,57,69,52],[-409,70,85,65,-1,-4,-3],
    [-382,73,90,71,-1,-3,5],[-359,72,77,71,-1,6,4],[-336,82,92,82,0,12,-3],
    [-309,80,93,79,0,5,-10],[-241,89,108,95,2,-9,-7],[-141,101,116,106,2,-5,8],
    [-86,104,112,126,0,7,11],[-32,105,106,125,-4,11,-4],[38,82,84,102,-8]
  ]);
  // The crease forks at the kneecap; two compressed folds die into the side.
  r[4][1]=point(s,38,-367,-72);
  r[5][2]=point(s,76,-340,-50);
  r[6][0]=point(s,-5,-321,-97);
  sew(a,r,(k,i)=>{
    if(i===8 || (k===5 && (i<2 || i===11))) return boot;
    return i===4 && k>5?0x223347:p.trouser;
  });
  a.line(r.slice(2,11).map(row=>row[3]),pewter);
  a.line([r[5][11],r[4][0],r[4][1],r[5][2]],pewter);
  a.line([r[6][6],r[5][5],r[4][5]],pewter);
  // The patch pocket wraps the thigh instead of hovering on a tangent plane.
  const pocket=[
    [[71,-228,-46],[90,-246,3],[81,-229,59]],
    [[85,-216,-53],[103,-232,5],[93,-215,56]],
    [[96,-135,-53],[114,-146,7],[103,-133,62]],
    [[88,-111,-51],[105,-114,5],[94,-109,64]]
  ].map(row=>mirror(s,row));
  sew(a,pocket,k=>k===3?ink:boot,true);
  border(a,pocket);
  a.line(pocket[2],p.trim);
}

export function gaiter(a,s,p) {
  const r=cut(s,leg,[
    [-402,49,56,57],[-367,55,66,68,0,3,4],[-344,61,74,70,1,-3,-4],
    [-318,55,63,71,2,5,-4],[-265,64,69,86,1,3,4],[-241,71,76,93,0,4,5],
    [-228,69,72,91,0,4,5],[-188,75,66,106,-1,0,9],[-132,78,65,111,-2,-6,8],
    [-84,71,69,96,0,-7,-5],[-55,68,77,78,0,4,2],[-12,72,86,74,0,5,-2],
    [18,65,82,66],[47,43,53,47]
  ]);
  // Achilles hollows in behind a narrow shin. The boot top is the actual
  // break in the trouser and the leather, not a cylinder over the calf.
  sew(a,r,(k,i)=>k===6?ink:k<6?(i===4?0x263544:boot):p.trouser);
  a.line(r[5],edge,true);
  a.line([r[2][3],r[3][3],r[4][3],r[5][3]],pewter);
  a.line([r[6][4],r[7][4],r[8][4],r[9][4],r[10][5]],pewter);
  // Faceted knee, rounded above the pivot so the bent knee still has a cap.
  const knee=[
    [[-36,-76,-59],[0,-104,-68],[37,-77,-60]],
    [[-58,-37,-58],[0,-49,-94],[59,-40,-57]],
    [[-51,7,-60],[0,-3,-98],[52,8,-63]],
    [[-29,29,-64],[0,33,-78],[33,30,-63]]
  ].map(row=>mirror(s,row));
  sew(a,knee,k=>k===1?ink:k===2?boot:0x273744,true);
  border(a,knee);
  a.line(knee[1],pewter);
}

export function shoe(a,s) {
  // A left/right last: longer big toe, broad ball, hollow inner arch, cupped
  // heel. The two contact patches and rocker use the gait solver's envelope.
  const last=[[-17,-190],[24,-188],[52,-171],[68,-132],[69,-80],[57,-15],[57,49],
    [39,75],[6,80],[-36,76],[-55,54],[-52,2],[-65,-80],[-68,-138],[-54,-174]];
  const tread=last.map(([x,z],i)=>point(s,x,i===11?-34:i===5?-42:-49,z));
  const welt=last.map(([x,z])=>point(s,x,-29,z));
  const rand=last.map(([x,z])=>point(s,.964*x,-20,.974*z));
  a.loft([tread,welt,rand],ink,0,false);
  a.face(tread,ink);
  a.line(welt,pewter,true);
  const upper=[
    [[-17,8,-184],[24,7,-182],[48,5,-165],[62,4,-131],[62,8,-85],[54,12,-18],[54,16,44],
      [37,20,71],[4,19,77],[-32,18,72],[-51,16,48],[-47,14,2],[-58,11,-77],[-63,10,-136],[-51,9,-168]],
    [[-15,22,-157],[19,21,-154],[40,21,-143],[54,22,-119],[54,31,-81],[49,36,-24],[51,41,42],
      [34,47,68],[4,50,75],[-33,47,69],[-48,42,42],[-41,34,0],[-49,30,-73],[-56,24,-123],[-40,22,-146]],
    [[-10,33,-120],[16,33,-119],[33,34,-108],[45,38,-92],[50,46,-73],[50,55,-20],[49,61,42],
      [32,67,66],[4,71,75],[-30,67,67],[-46,62,40],[-44,52,-5],[-46,46,-62],[-44,37,-93],[-32,34,-110]],
    [[-9,85,-80],[15,85,-78],[32,83,-71],[43,82,-55],[51,80,-37],[55,77,-10],[51,77,40],
      [33,80,66],[4,83,76],[-29,80,66],[-50,78,38],[-54,78,-5],[-49,80,-32],[-42,81,-55],[-30,84,-73]],
    [[-10,109,-71],[16,109,-70],[34,109,-62],[45,109,-49],[55,109,-33],[58,109,-5],[54,109,39],
      [35,109,63],[5,109,73],[-31,109,65],[-52,109,39],[-57,109,0],[-52,109,-33],[-42,109,-53],[-29,109,-64]]
  ].map(row=>mirror(s,row));
  const r=[rand,...upper];
  sew(a,r,(k,i)=>{
    if(k>=3 && (i===0 || i===14 || i===1)) return ink;
    if(k===2 && (i<3 || i>12)) return 0x243141;
    return i===7 || i===8?0x1f2c3c:boot;
  });
  a.line([r[1][13],r[2][13],r[3][14],r[3][0],r[3][1],r[3][2],r[2][3],r[1][3]],pewter);
  a.line([r[1][4],r[2][5],r[3][6],r[4][6],r[5][6]],pewter);
  a.line([r[5][13],r[4][13],r[3][14]],pewter);
  a.line([r[5][3],r[4][3],r[3][2]],pewter);
  for(let i=0;i<3;i++) {
    const y=43+15*i, z=-116+11*i;
    a.line(mirror(s,[[-32,y,z+8],[2,y+2,z],[33,y+4,z+11]]),edge);
  }
}

// Bias-cut sleeves. A flattened inside leaves room against the ribs; gathering
// on the back of the arm and a high inboard crown keep the armhole covered.
const arm=[[.07,-1],[.69,-.83],[.98,-.35],[1,.27],[.69,.82],
  [.09,1],[-.55,.86],[-.88,.42],[-.91,-.28],[-.58,-.82]];

export function sleeve(a,s,p) {
  const r=cut(s,arm,[
    [-198,29,26,37],[-176,49,47,60,0,-3,3],[-152,56,54,66,0,-4,5],
    [-125,60,64,68,2,-7,-5],[-102,55,59,55,1,8,-6],[-79,63,71,61,1,10,5],
    [-20,67,79,66,1,3,8],[49,73,83,72,0,-4,2],[72,77,84,78,0,-4,2],
    [109,85,88,81,0,6,-6],[145,93,94,92,-4,6,0],[176,86,89,87,-6,-2,-3],
    [201,73,76,70,-12,-7,-2],[219,52,54,47,-18,-5,0],[227,27,28,24,-23]
  ]);
  r[4][4]=point(s,41,-112,44);
  r[5][5]=point(s,5,-89,66);
  r[9][8]=point(s,-77,89,-24);
  sew(a,r,(k,i)=>{
    if(k===8) return boot;
    if(i===7 || (i===6 && k<10) || (k===4 && i===4)) return p.shade;
    return (i===3 && k>9) || (k===5 && i===3)?p.sheen:p.cloth;
  });
  a.line(r[8],p.trim,true);
  a.line(r[7],pewter,true);
  a.line(r.slice(2,8).map(row=>row[3]),pewter);
  a.line([r[3][5],r[4][4],r[4][3]],pewter);
  a.line([r[8][3],r[9][3],r[10][3],r[11][3],r[12][4],r[13][5]],edge);
  a.line([r[9][4],r[10][4],r[11][4],r[12][4],r[13][4]],pewter);
  // Keep the paired rank chevrons, laid around the deltoid, not through it.
  for(const y of [110,131]) a.line(mirror(s,[[76,y+6,-48],[88,y-8,-22],[89,y-9,18],[77,y+7,47]]),p.trim);
}

export function cuff(a,s,p) {
  const r=cut(s,arm,[
    [-164,38,43,44],[-151,45,49,49],[-114,49,54,52,0,-4,5],
    [-104,51,55,55,0,-4,5],[-84,48,54,51,0,-4,3],[-44,52,57,59,1,6,-8],
    [24,61,68,66,2,3,-3],[65,64,68,72,2,-4,10],[93,61,60,74,1,4,8],
    [119,55,49,69,0,7,-4],[147,57,55,64],[173,49,47,53],[194,32,31,34]
  ]);
  r[8][1]=point(s,39,99,-44);
  r[9][0]=point(s,6,110,-48);
  sew(a,r,(k,i)=>{
    if(k<=3) return k===2?boot:ink;
    if(k===4 || i===7 || (k===9 && i===0)) return p.shade;
    return i===3 && k<8?p.sheen:p.cloth;
  });
  a.line(r[1],p.trim,true);
  a.line(r[3],edge,true);
  a.line(r.slice(3,10).map(row=>row[3]),pewter);
  a.line([r[7][9],r[8][0],r[8][1],r[7][2]],pewter);
  a.line([r[5][4],r[6][5],r[7][5]],pewter);
}

export function glove(a,s) {
  const palm=cut(s,[[0,-1],[.77,-.79],[1,-.16],[.86,.64],[0,1],[-.79,.74],[-.91,0],[-.74,-.85]],[
    [-60,30,30,34],[-38,40,37,40,1,-3,1],[-6,43,39,49,1,-3,3],
    [22,40,35,46,1,2,4],[39,34,27,39,0,0,2],[50,24,20,26]
  ]);
  a.loft(palm,boot);
  a.line([palm[1][2],palm[2][2],palm[3][2],palm[4][3]],pewter);
  // Curl knuckles round the grip. Sweep the firing index further forward;
  // leave the wrist centre solid for every angle of the two-bone solution.
  for(let i=0;i<4;i++) {
    const y=19-20*i, d=i===3?8:10, trigger=s>0 && i===0;
    const fingers=[[34,-14,9,1],[28,-37,8,-6],[7,-48,3,-10],
      trigger?[-8,-54,0,-8]:[-19,-47,-4,-9],trigger?[-19,-48,-5,-4]:[-34,-33,-8,-3]];
    const r=fingers.map(([x,z,u,v])=>mirror(s,[
      [x-u,y-d,z-v],[x+u,y-d+3,z+v],[x+u,y+d-3,z+v],[x-u,y+d,z-v]
    ]));
    a.loft(r,ink);
    a.line(r.map(row=>row[2]),pewter);
  }
  const thumb=[
    [[-19,3,41],[-37,5,31],[-34,26,23],[-17,23,25]],
    [[-24,6,13],[-46,14,12],[-43,34,8],[-19,32,7]],
    [[-25,9,-23],[-45,13,-22],[-42,32,-19],[-24,33,-17]],
    [[-18,7,-39],[-37,10,-43],[-36,25,-42],[-24,27,-34]]
  ].map(row=>mirror(s,row));
  a.loft(thumb,boot);
  a.line(thumb.map(row=>row[2]),pewter);
}
