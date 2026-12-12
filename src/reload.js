import * as THREE from 'three';
import { Etching } from './engraving.js';

const {smoothstep,clamp}=THREE.MathUtils;
export const release=.21, seat=.728;
export const reloadCues=[[release,'drop'],[seat,'seat'],[.914,'return']];
const down=new THREE.Vector3(0,-1,0);

// Camera-space sleeve endpoints keep the wrists connected as the prop turns.
function sleeve(parent,name) {
  const art=new Etching();
  art.form([[-1,.159,.15],[-.44,.131,.135],[-.21,.118,.113],
    [-.14,.123,.122],[-.055,.094,.09],[0,.076,.072]],0x1d2a3b,0x647387);
  art.form([[-.17,.127,.13],[-.122,.123,.126]],0x101625,0xdaa966);
  for(const side of [-1,1]) {
    art.line([[side*.04,-.22,.055],[side*.047,-.47,.062],[side*.05,-1,.074]],0x8896a1);
    art.line([[side*.05,-.31,-.04],[side*.059,-.52,-.035],[side*.075,-1,-.03]],0x8896a1);
  }
  const mesh=art.mount(parent,name,{shadow:false,opacity:.53,order:21});
  mesh.visible=false;
  return mesh;
}

export class ReloadPose {
  constructor(group,hand,magazine) {
    this.hand=hand;
    this.old=magazine;
    // Two rigid props share geometry and materials. No transient scene nodes.
    this.fresh=magazine.clone();
    this.fresh.name='incoming-magazine';
    group.add(this.fresh);
    this.left=sleeve(group,'left-sleeve');
    this.right=sleeve(group,'right-sleeve');
    this.position=new THREE.Vector3();
    this.rotation=new THREE.Euler();
    this.inv=new THREE.Matrix4();
    this.delta=new THREE.Vector3();
    this.reset();
  }

  reset() {
    this.old.visible=true;
    this.old.position.set(0,0,0);
    this.old.rotation.set(0,0,0);
    this.hand.position.set(0,0,0);
    this.hand.rotation.set(0,0,0);
    this.left.visible=this.right.visible=this.fresh.visible=false;
    this.active=false;
  }

  // Sample game time directly. Pausing, dropped frames and retries all use
  // the same timeline, independent of idle sway and collision correction.
  sample(t,position,rotation) {
    this.active=true;
    const present=smoothstep(t,0,.226)*(1-smoothstep(t,.808,1));
    const dip=Math.sin(Math.PI*smoothstep(t,0,.166));
    const tap=Math.sin(Math.PI*smoothstep(t,.695,.795));
    this.position.copy(position);
    this.position.x-=.066*present+.013*tap;
    this.position.y+=.208*present-.041*dip+.018*tap;
    this.position.z+=.042*present+.014*dip;
    this.rotation.copy(rotation);
    this.rotation.x+=.181*present-.12*dip+.038*tap;
    this.rotation.y+=.19*present;
    this.rotation.z-=.89*present+.043*tap;

    const fall=clamp((t-release)/.32,0,1);
    const drift=fall*fall;
    this.old.visible=fall<1;
    this.old.position.set(-.14*fall+.32*drift,-.62*fall-.54*drift,-.095*fall);
    this.old.rotation.set(-.61*drift,.44*drift,-.5*drift);

    const lift=1-smoothstep(t,.363,.588);
    const push=1-smoothstep(t,.585,seat);
    const gap=.263*push+1.04*lift;
    this.fresh.visible=t>=.363;
    this.fresh.position.set(-.115*lift,-gap,.052*push+.16*lift);
    this.fresh.rotation.set(.18*lift,-.24*lift,-.25*lift);

    const leave=smoothstep(t,.033,.329);
    const returnT=smoothstep(t,.765,.955);
    const reach=leave*(1-returnT);
    const sweep=Math.sin(Math.PI*returnT);
    this.hand.position.set(
      reach*(.036+this.fresh.position.x)-.072*sweep-.124*Math.sin(Math.PI*leave),
      reach*(-.158-gap)-.04*sweep,
      reach*(.045+this.fresh.position.z)+.058*sweep);
    this.hand.rotation.set(.12*reach,-.13*reach-.34*sweep,-.19*reach-.25*sweep);
  }

  sleeves(group) {
    group.updateMatrix();
    this.inv.copy(group.matrix).invert();
    const connect=(mesh,x,y,z)=>{
      mesh.visible=true;
      this.delta.set(x,y,z).applyMatrix4(this.inv).sub(mesh.position);
      mesh.scale.y=this.delta.length();
      mesh.quaternion.setFromUnitVectors(down,this.delta.normalize());
    };
    this.left.position.set(-.064,-.128,.038).applyQuaternion(this.hand.quaternion).add(this.hand.position);
    this.right.position.set(.02,-.32,.155);
    connect(this.left,-.31,-.56,-.18);
    connect(this.right,.39,-.56,-.165);
  }
}
