import * as THREE from 'three';

const down=new THREE.Vector3(0,-1,0);
const axis=new THREE.Vector3(), bend=new THREE.Vector3(), knee=new THREE.Vector3();
const shin=new THREE.Quaternion(), sole=new THREE.Quaternion(), angles=new THREE.Euler();
const {lerp,clamp,smoothstep}=THREE.MathUtils;

// The supporting foot stays in world space. Only the swinging foot follows
// the next footprint, so moving sideways doesn't look like walking forward.
export class Gait {
  constructor(position) {
    this.previous=position.clone();
    this.phase=0;
    this.swing=1;
    this.weight=0;
    this.arm=0;
    this.pitch=0;
    this.feet=[-1,1].map(side=>({side,ankle:new THREE.Vector3(),planted:false}));
  }

  update(e,dt,lean) {
    const dx=e.position.x-this.previous.x, dz=e.position.z-this.previous.z;
    this.previous.copy(e.position);
    const distance=Math.hypot(dx,dz);
    const moving=dt>0 && distance>.0001 && distance<.48 && e.moveSpeed>.01;
    const sin=Math.sin(e.yaw),cos=Math.cos(e.yaw);
    const sideways=moving ? (dx*cos-dz*sin)/distance : 0;
    const forward=moving ? -(dx*sin+dz*cos)/distance : 0;
    const speed=clamp(e.moveSpeed/2.6,0,1);
    const step=lerp(.37+.19*speed,.23+.201*speed,Math.abs(sideways));
    const fade=1-Math.exp(-17*dt);
    if(moving && !this.walking) {
      this.phase=0;
      this.swing=sideways<-.1?-1:1;
      for(const foot of this.feet) foot.planted=false;
    }
    this.walking=moving;
    if(moving) {
      this.phase+=distance/step;
      while(this.phase>=1) { this.phase--; this.swing*=-1; }
    }
    this.weight=lerp(this.weight,moving?1:0,fade);
    const cycle=Math.sin(this.phase*Math.PI);
    const amplitude=this.weight*(1-e.crouchT)*(1-Math.abs(lean));
    const shift=-this.swing*cycle*amplitude*.029;
    const settle=this.weight*(1-e.crouchT)*(.019+.037*(1-cycle));
    const twist=this.swing*Math.cos(this.phase*Math.PI)*amplitude;
    e.pelvis.position.x+=shift;
    e.leanPivot.position.x+=shift;
    this.arm=lerp(this.arm,-twist*forward,fade);
    e.pelvis.rotation.y=this.arm*.097;
    e.leanPivot.rotation.y=-this.arm*.075*(1-e.weaponRaise);
    this.pitch=lerp(this.pitch,-forward*speed*amplitude*.105,fade);
    e.leanPivot.rotation.x=this.pitch*(1-.7*e.weaponRaise);
    e.leanPivot.rotation.z+=shift*.42;

    let hipY=.86-e.crouchT*.62-Math.abs(lean)*.03-settle;
    for(const foot of this.feet) {
      const {side,ankle}=foot;
      const restX=side*(.13+Math.abs(lean)*.09)+lean*.08;
      if(!foot.planted) {
        foot.x=e.position.x-dx+restX*cos;
        foot.z=e.position.z-dz-restX*sin;
        foot.planted=true;
      }
      if(!moving) {
        foot.x=lerp(foot.x,e.position.x+restX*cos,fade);
        foot.z=lerp(foot.z,e.position.z-restX*sin,fade);
        foot.lift=lerp(foot.lift||0,0,fade);
        foot.roll=lerp(foot.roll||0,0,fade);
        if(this.weight<.001 || distance>=.48) {
          foot.x=e.position.x+restX*cos; foot.z=e.position.z-restX*sin;
          foot.lift=foot.roll=0;
        }
      } else if(side===this.swing) {
        // Incremental easing keeps the path continuous when a waypoint changes.
        const prev=smoothstep(this.phase-distance/step,0,1);
        const u=(smoothstep(this.phase,0,1)-prev)/Math.max(1-prev,.00001);
        const width=side*(.13+(.049+.076*speed)*Math.abs(sideways));
        const lead=step*(1.45-this.phase)/distance;
        foot.x=lerp(foot.x,e.position.x+width*cos+dx*lead,u);
        foot.z=lerp(foot.z,e.position.z-width*sin+dz*lead,u);
        foot.lift=(.057+.042*speed)*cycle*(1-e.crouchT);
        foot.roll=-.24*forward*Math.sin(this.phase*2*Math.PI)*cycle;
      } else {
        foot.lift=foot.roll=0;
      }
      const x=foot.x-e.position.x, z=foot.z-e.position.z;
      const xLocal=clamp((x*cos-z*sin)*side,.059,.485)*side;
      const zLocal=clamp(x*sin+z*cos,-.33,.33);
      ankle.set(xLocal,.05+foot.lift,zLocal);
      // Limit leg extension without stretching the bones or lifting the sole.
      const lateral=xLocal-side*.13-e.pelvis.position.x;
      hipY=Math.min(hipY,ankle.y+Math.sqrt(Math.max(0,.819**2-lateral**2-zLocal**2)));
    }
    const drop=.86-e.crouchT*.62-Math.abs(lean)*.03-hipY;
    e.pelvis.position.y-=drop;
    e.leanPivot.position.y-=drop;
    for(let i=0;i<e.legs.length;i++) {
      const leg=e.legs[i],foot=this.feet[i];
      leg.hip.position.set(leg.side*.13+e.pelvis.position.x,hipY,0);
      solveLeg(leg,foot.ankle,foot.roll,amplitude);
    }
  }
}

function solveLeg(leg,ankle,roll,weight) {
  const origin=leg.hip.position;
  axis.subVectors(ankle,origin);
  const length=axis.length();
  axis.normalize();
  const along=(.42**2-.4**2+length**2)/(2*length);
  bend.set(.15*leg.side*weight,0,-1);
  bend.addScaledVector(axis,-bend.dot(axis)).normalize();
  knee.copy(origin).addScaledVector(axis,along)
    .addScaledVector(bend,Math.sqrt(Math.max(0,.42**2-along**2)));
  shin.setFromUnitVectors(down,bend.subVectors(ankle,knee).normalize());
  leg.hip.quaternion.setFromUnitVectors(down,knee.sub(origin).normalize());
  leg.knee.quaternion.copy(leg.hip.quaternion).invert().multiply(shin);
  sole.setFromEuler(angles.set(roll,-leg.side*.096*weight,0,'YXZ'));
  leg.shoe.quaternion.copy(shin).invert().multiply(sole);
}
