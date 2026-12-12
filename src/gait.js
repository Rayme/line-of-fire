import * as THREE from 'three';

const down=new THREE.Vector3(0,-1,0);
const axis=new THREE.Vector3(), bend=new THREE.Vector3(), knee=new THREE.Vector3();
const shin=new THREE.Quaternion(), sole=new THREE.Quaternion(), angles=new THREE.Euler();
const {lerp,clamp,smoothstep}=THREE.MathUtils;

// Keep a world-space contact during walking. Running has a shorter contact,
// a trailing heel and a flight phase. Both motions share a continuous phase.
export class Gait {
  constructor(position) {
    this.previous=position.clone();
    this.phase=0;
    this.swing=1;
    this.weight=this.arm=this.pitch=this.run=this.forward=this.lateral=0;
    this.feet=[-1,1].map(side=>({side,ankle:new THREE.Vector3(),planted:false,lift:0,roll:0}));
  }

  update(e,dt,lean,landing=0,drop=e.crouchT*.78) {
    const dx=e.position.x-this.previous.x, dz=e.position.z-this.previous.z;
    this.previous.copy(e.position);
    const distance=Math.hypot(dx,dz);
    const moving=dt>0 && distance>.0001 && distance<.65 && e.moveSpeed>.01;
    const sin=Math.sin(e.yaw),cos=Math.cos(e.yaw);
    const sideways=moving ? (dx*cos-dz*sin)/distance : 0;
    const forward=moving ? -(dx*sin+dz*cos)/distance : 0;
    const speed=clamp(e.moveSpeed/2.6,0,1);
    const crouch=e.crouchT, fade=1-Math.exp(-16*dt);
    const duck=smoothstep(crouch,0,1);
    const step=lerp(.39+.205*speed,.253+.2*speed,Math.abs(sideways))*(1-.25*duck);
    const cadence=lerp(3.45,4.72,smoothstep(e.moveSpeed,3,9.1));
    const dash=smoothstep(e.moveSpeed,5.9,9.1);
    const advance=Math.min(distance/step,dt*cadence);
    if(moving && !this.walking && this.weight<.28) {
      this.phase=0;
      this.swing=sideways<-.1?-1:1;
      for(const foot of this.feet) foot.planted=false;
    }
    this.walking=moving;
    if(moving) {
      this.phase+=advance;
      while(this.phase>=1) { this.phase--; this.swing*=-1; }
    }
    this.weight=lerp(this.weight,moving?1:0,fade);
    this.run=lerp(this.run,smoothstep(e.moveSpeed,2.75,5.3)*(1-duck),fade);
    this.forward=lerp(this.forward,forward,fade);
    this.lateral=lerp(this.lateral,sideways,fade);
    const cycle=Math.sin(this.phase*Math.PI);
    const amplitude=this.weight*(1-.48*crouch)*(1-Math.abs(lean));
    const shift=-this.swing*cycle*amplitude*(.032-.016*this.run);
    const settle=this.weight*(1-.7*crouch)*(.012+.041*(1-cycle*cycle));
    const twist=-this.swing*Math.cos(this.phase*Math.PI)*amplitude*this.forward;
    this.arm=lerp(this.arm,twist,1-Math.exp(-32*dt));

    // Sit the hip behind the ankle. The spine folds forward around the belt
    // while keeping the head over the stance and inside the cover height.
    const brace=e.weaponRaise*(1-duck)*(1-Math.abs(lean))*(1-this.weight*.85);
    const hipZ=.014+crouch*.169+brace*.036+landing*.041;
    const halfHip=.108+.022*Math.abs(lean);
    e.pelvis.position.x+=shift;
    e.leanPivot.position.x+=shift;
    e.pelvis.position.z=hipZ;
    e.pelvis.rotation.y=this.arm*.132;
    e.pelvis.rotation.z=-shift*.58;
    e.leanPivot.rotation.y=-this.arm*.118*(1-.72*e.weaponRaise);
    this.pitch=lerp(this.pitch,-this.forward*speed*amplitude*(.096+.14*this.run),fade);
    const fold=.48*crouch+.122*brace+.128*landing;
    e.leanPivot.rotation.y-=.102*brace;
    e.pelvis.rotation.y+=.075*brace;
    e.leanPivot.rotation.x=this.pitch*(1-.42*e.weaponRaise)-fold;
    e.leanPivot.rotation.z+=shift*.48-this.lateral*this.run*.075;
    e.leanPivot.position.z=hipZ+.036*crouch;
    e.leanPivot.position.y+=.66*(1-Math.cos(fold));
    e.headVisual.rotation.x=-e.leanPivot.rotation.x*.77;
    e.headVisual.rotation.y=-e.leanPivot.rotation.y*.84;
    const height=.86-drop*.714-Math.abs(lean)*.03;
    let hipY=height-settle-.052*brace-.088*landing;
    for(const foot of this.feet) {
      const {side,ankle}=foot;
      const restX=side*(.145+Math.abs(lean)*.07+.046*crouch+.031*brace)+lean*.08;
      const restZ=side*(.089+.105*crouch+.05*brace);
      const homeX=e.position.x+restX*cos+restZ*sin;
      const homeZ=e.position.z-restX*sin+restZ*cos;
      if(!foot.planted) {
        foot.x=homeX-dx;foot.z=homeZ-dz;foot.planted=true;
      }
      if(!moving) {
        foot.x=lerp(foot.x,homeX,fade);
        foot.z=lerp(foot.z,homeZ,fade);
        foot.lift=lerp(foot.lift,0,fade);
        foot.roll=lerp(foot.roll,0,fade);
        if(this.weight<.001 || distance>=.65) {
          foot.x=homeX;foot.z=homeZ;foot.lift=foot.roll=0;
        }
      } else if(side===this.swing) {
        const prev=smoothstep(this.phase-advance,0,1);
        const u=(smoothstep(this.phase,0,1)-prev)/Math.max(1-prev,.00001);
        const width=side*(.127+.04*crouch+(.049+.076*speed)*Math.abs(sideways));
        const lead=step*(1.45-this.phase)/distance;
        foot.x=lerp(foot.x,e.position.x+width*cos+dx*lead,u);
        foot.z=lerp(foot.z,e.position.z-width*sin+dz*lead,u);
        foot.lift=(.057+.042*speed)*cycle*(1-.52*crouch);
        foot.roll=-.31*forward*Math.sin(this.phase*2*Math.PI)*cycle;
      } else {
        foot.lift=foot.roll=0;
      }
      const x=foot.x-e.position.x,z=foot.z-e.position.z;
      let across=(x*cos-z*sin)*side, depth=x*sin+z*cos;
      let lift=foot.lift,roll=foot.roll;
      if(this.run>.001 && moving){
        const t=(this.phase+(side===this.swing?0:1))*Math.PI;
        const stride=-(.297+.069*dash)*Math.cos(t);
        const heel=Math.max(0,Math.sin(t+.53));
        const flight=Math.max(0,-Math.cos(2*t));
        across=lerp(across,.126+.076*Math.abs(sideways)+side*sideways*stride,this.run);
        depth=lerp(depth,-forward*stride,this.run);
        lift=lerp(lift,(.176+.083*dash)*heel*heel+.034*flight,this.run);
        roll=lerp(roll,-forward*(.58+.28*dash)*heel*heel,this.run);
        foot.x=e.position.x+side*across*cos+depth*sin;
        foot.z=e.position.z-side*across*sin+depth*cos;
        foot.lift=lift;foot.roll=roll;
      }
      const xLocal=clamp(across,.063,.46)*side;
      const zLocal=clamp(depth,-.36,.39);
      // A rolling shoe pivots around its toe or heel, not through the floor.
      const toeRise=(roll<0?.186:.082)*Math.abs(Math.sin(roll));
      ankle.set(xLocal,.05+Math.max(lift,toeRise),zLocal);
      foot.angle=roll;
      const lateral=xLocal-side*halfHip-e.pelvis.position.x;
      hipY=Math.min(hipY,ankle.y+Math.sqrt(Math.max(0,.819**2-lateral**2-(zLocal-hipZ)**2)));
    }
    e.pelvis.position.y=hipY-.86;
    e.leanPivot.position.y-=height-hipY;
    for(let i=0;i<e.legs.length;i++) {
      const leg=e.legs[i],foot=this.feet[i];
      leg.hip.position.set(leg.side*halfHip+e.pelvis.position.x,hipY,hipZ);
      solveLeg(leg,foot.ankle,foot.angle,crouch,this.lateral);
    }
  }
}

function solveLeg(leg,ankle,roll,crouch,lateral) {
  const origin=leg.hip.position;
  axis.subVectors(ankle,origin);
  const length=axis.length();
  axis.normalize();
  const along=(.42**2-.4**2+length**2)/(2*length);
  bend.set((.093+.36*crouch)*leg.side+lateral*.18,0,-1);
  bend.addScaledVector(axis,-bend.dot(axis)).normalize();
  knee.copy(origin).addScaledVector(axis,along)
    .addScaledVector(bend,Math.sqrt(Math.max(0,.42**2-along**2)));
  shin.setFromUnitVectors(down,bend.subVectors(ankle,knee).normalize());
  leg.hip.quaternion.setFromUnitVectors(down,knee.sub(origin).normalize());
  leg.knee.quaternion.copy(leg.hip.quaternion).invert().multiply(shin);
  sole.setFromEuler(angles.set(roll,-leg.side*(.098+.145*crouch)-lateral*.24,0,'YXZ'));
  leg.shoe.quaternion.copy(shin).invert().multiply(sole);
}
