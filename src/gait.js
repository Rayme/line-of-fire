import * as THREE from 'three';

const {lerp,clamp,smoothstep,damp}=THREE.MathUtils;
const {PI,sin,cos,abs}=Math;
const down=new THREE.Vector3(0,-1,0);
const axis=new THREE.Vector3(), bend=new THREE.Vector3(), knee=new THREE.Vector3();
const shin=new THREE.Quaternion(), sole=new THREE.Quaternion(), angles=new THREE.Euler();
const wrap=a=>Math.atan2(sin(a),cos(a));

// One clock per actor, driven by *resolved* ground travel. For the player this
// runs in the simulation even if the shoulder view has retracted or ADS is up.
// At phase 0 `side` has just struck the ground. The other foot is one beat older.
export class Stride {
  constructor() {
    this.phase=this.weight=this.run=this.forward=this.lateral=0;
    this.side=-1;
    this.length=.5;
    this.moving=false;
  }

  advance(dt,dx,dz,yaw,crouch) {
    const distance=Math.hypot(dx,dz);
    const speed=dt>0 && distance<.65 ? distance/dt : 0;
    const moving=speed>.08;
    const lateral=moving?(dx*cos(yaw)-dz*sin(yaw))/distance:0;
    const forward=moving?-(dx*sin(yaw)+dz*cos(yaw))/distance:0;
    const start=moving && !this.moving && this.weight<.28;
    this.moving=moving;
    this.weight=damp(this.weight,moving?1:0,moving?18:14,dt);
    this.run=damp(this.run,smoothstep(speed,1.85,4.25)*(.57+.43*smoothstep(speed,5.6,9))*(1-crouch),16,dt);
    if(!moving) {
      this.lateral=damp(this.lateral,0,12,dt);
      this.forward=damp(this.forward,0,12,dt);
      return 0;
    }
    if(start) {
      this.side=abs(lateral)>.5?-Math.sign(lateral):forward<0?1:-1;
      // The front foot is already under the body at push-off from rest.
      this.phase=.34;
    }
    this.forward=start?forward:damp(this.forward,forward,19,dt);
    this.lateral=start?lateral:damp(this.lateral,lateral,19,dt);
    // A patrol takes ~2.2 steps/sec. Fast travel lengthens the flight rather
    // than making a 9 m/s sprint look like a sped-up walk.
    const cadence=lerp(3.04,4.48,smoothstep(speed,2,9.1));
    const walk=(.35+.204*Math.min(speed,2.6))*(1-.34*abs(lateral))*(1-.24*crouch);
    const step=Math.max(walk,speed/(cadence+.36*abs(lateral)));
    // Braking or reversing can cross zero in one tick. Don't suddenly replace
    // the length of an airborne stride with that of a shuffle.
    this.length=start?step:Math.max(step,damp(this.length,step,9,dt));
    this.phase+=distance/this.length;
    if(this.phase<1) return 0;
    this.phase-=1;
    this.side=-this.side;
    return this.side;
  }
}

// Ease out of a planted velocity, fold the heel behind the knee, then reach
// past the next contact and pull back into it. The endpoint derivatives match
// the ground's speed in the character frame. u runs only during free swing.
function sweep(u,lead,span,travel,limit) {
  const back=Math.min(limit,travel*.086), front=Math.min(limit*.52,travel*.049);
  const t0=2*back/travel, t1=1-2*front/travel;
  if(u<t0) return lead-span-back+back*(1-u/t0)**2;
  if(u>t1) return lead+front-front*((u-t1)/(1-t1))**2;
  return lerp(lead-span-back,lead+front,smoothstep(u,t0,t1));
}

export class Gait {
  constructor(position) {
    this.previous=position.clone();
    this.stride=new Stride();
    this.weight=this.arm=this.pitch=this.run=this.forward=this.lateral=this.heave=0;
    this.feet=[-1,1].map(side=>({side,ankle:new THREE.Vector3(),planted:false,
      x:0,z:0,yaw:0,lift:0,roll:0,step:0}));
  }

  update(e,dt,lean,landing=0,drop=e.crouchT*.78,clock=null) {
    const {position,yaw,weaponRaise:up,crouchT:duck}=e;
    const dx=position.x-this.previous.x, dz=position.z-this.previous.z;
    this.previous.copy(position);
    const reset=!this.ready || dx*dx+dz*dz>.65**2;
    this.ready=true;
    const beat=clock||this.stride;
    if(!clock) beat.advance(dt,dx,dz,yaw,duck);
    const {phase,side,weight,run,forward,lateral,moving,length}=beat;
    this.weight=weight;this.run=run;this.lateral=lateral;this.forward=forward;
    const action=weight*(1-.6*duck)*(1-abs(lean));
    const reach=side*cos(PI*(phase+.15*run))*action*forward;
    const load=side*sin(PI*(phase+.23*run))*action;
    const shift=load*(.029-.017*run);
    const brace=up*(1-duck)*(1-abs(lean))*(1-weight*.87);
    const hipZ=.014+duck*.169+brace*.036+landing*.041;
    const halfHip=.108+.022*abs(lean);
    // Pelvis advances with the leg; shoulders counter-rotate, then the wrists
    // follow a fraction later. Keep the belt pivot at hip height (not floor).
    this.arm=damp(this.arm,reach,27,dt);
    const twist=reach*(.115+run*.082)+.075*brace-lateral*action*.27;
    const bank=-load*.038;
    e.pelvis.rotation.set(0,twist,bank,'YXZ');
    const hipX=e.pelvis.position.x+shift;
    e.pelvis.position.x=hipX+.86*sin(bank)*cos(twist);
    e.pelvis.position.z=hipZ-.86*sin(bank)*sin(twist);
    e.leanPivot.position.x+=shift*.72;
    e.leanPivot.rotation.y=-this.arm*(.15+.115*run)*(1-.79*up)-.102*brace;
    this.pitch=damp(this.pitch,-forward*action*(.072+.235*run),11,dt);
    const fold=.48*duck+.122*brace+.128*landing;
    e.leanPivot.rotation.x=this.pitch*(1-.48*up)-fold;
    e.leanPivot.rotation.z+=load*.026-lateral*run*.09;
    e.leanPivot.position.z=hipZ+.036*duck;
    e.leanPivot.position.y+=.66*(1-cos(fold));
    e.headVisual.rotation.x=-e.leanPivot.rotation.x*.81;
    e.headVisual.rotation.y=-e.leanPivot.rotation.y*.84;
    e.headVisual.rotation.z=-load*.018;

    // Walk: weight transfer with a short double support. Run: absorb just
    // after impact, rise during flight. One finite contact patch per shoe.
    const height=.86-drop*.714-abs(lean)*.03;
    const compression=.5+.5*cos(2*PI*(phase-.09-.11*run));
    const sink=weight*(1-.74*duck)*(.012+.012*run+(.048+.043*run)*compression);
    let hipY=height-sink-.052*brace-.088*landing;
    const span=Math.min(length*1.105,.692+.061*run,(.424-.082*run)/Math.max(.01,abs(lateral)));
    const contact=span/length;
    const lead=span*(.5-.112*run);
    const sx=sin(yaw),cz=cos(yaw);
    const cross=abs(lateral);
    for(const foot of this.feet) {
      const s=foot.side;
      if(moving) {
        const age=phase+(side===s?0:1);
        const stance=age<contact;
        const u=clamp((age-contact)/(2-contact),0,1);
        const push=smoothstep(age,contact*(.865-.23*run),contact)*(1-smoothstep(u,.21,.7));
        const heel=1-smoothstep(age,0,.092*contact)+smoothstep(u,.65,.93);
        const roll=forward*(1-.73*duck)*(heel*(.113-.086*run)-push*(.29+.7*run));
        const toe=sin(PI*u);
        const reachLift=run*.079*smoothstep(u,.52,.78)*(1-smoothstep(u,.86,1));
        const lift=(toe*toe*(.068+.13*run)+reachLift)*(1-.59*duck);
        const along=stance ? lead-length*age : sweep(u,lead,span,2*length-span,.062+.15*run);
        const width=Math.max(.107+.047*duck+.109*cross-.022*run*(1-cross),.068+cross*span*.5)+.022*toe;
        const x=s*width+lateral*along, z=s*.105*cross-forward*along;
        const heading=yaw-s*(.08+.143*duck)-lateral*.35;
        const targetX=position.x+x*cz+z*sx,targetZ=position.z-x*sx+z*cz;
        if(!stance || !foot.planted || reset) {
          // Keep the old plant during a turn. Carry the difference into the
          // next swing, then spend it before the knee passes the other leg.
          const offset=stance||reset?0:1-smoothstep(u,0,.48);
          foot.x=targetX+offset*(foot.errorX||0);
          foot.z=targetZ+offset*(foot.errorZ||0);
          foot.yaw+=wrap(heading-foot.yaw)*(1-offset);
        }
        if(stance) {
          foot.errorX=foot.x-targetX;
          foot.errorZ=foot.z-targetZ;
        }
        foot.lift=lift;foot.roll=roll;foot.planted=stance;foot.step=0;
      } else {
        foot.errorX=foot.errorZ=0;
        if(e.airborne) { foot.x+=dx;foot.z+=dz; }
        const x=s*(.145+abs(lean)*.07+.046*duck+.031*brace)+lean*.08;
        const z=s*(.089+.105*duck+.05*brace);
        const homeX=position.x+x*cz+z*sx, homeZ=position.z-x*sx+z*cz;
        const heading=yaw-s*(.098+.145*duck);
        this.settle(foot,dt,reset,homeX,homeZ,heading);
      }
      const x=foot.x-position.x,z=foot.z-position.z;
      // Roll around the appropriate end of the outsole. Both the vertical and
      // horizontal correction matter: lifting the heel must not drag the toe.
      const pivot=foot.roll<0?-.19:.08;
      const offset=pivot*(1-cos(foot.roll))+.05*sin(foot.roll);
      foot.angle=clamp(wrap(foot.yaw-yaw),-.8,.8);
      const across=clamp(s*(x*cz-z*sx),.061,.485)*s;
      const depth=clamp(x*sx+z*cz,-.56,.64);
      const soleX=across+sin(foot.angle)*offset,soleZ=depth+cos(foot.angle)*offset;
      // Clamp abrupt retargets (a mouse flick, strafe reversal or first step),
      // never the steady stride. Keep the toe above the floor while recovering.
      const speedLimit=dt*(5.7+5.5*run);
      const distance=Math.hypot(soleX-foot.ankle.x,soleZ-foot.ankle.z);
      const mix=!reset && dt>0 && distance>speedLimit ? speedLimit/distance : 1;
      foot.ankle.set(lerp(foot.ankle.x,soleX,mix),.05*cos(foot.roll)+pivot*sin(foot.roll)+foot.lift,
        lerp(foot.ankle.z,soleZ,mix));
      const leg=e.legs[s<0?0:1];
      leg.hip.position.set(s*halfHip+hipX,s*halfHip*sin(bank),hipZ-s*halfHip*sin(twist));
      const a=foot.ankle.x-leg.hip.position.x, b=foot.ankle.z-leg.hip.position.z;
      hipY=Math.min(hipY,foot.ankle.y-leg.hip.position.y+Math.sqrt(Math.max(0,.818**2-a*a-b*b)));
    }
    e.pelvis.position.y=hipY-.86*cos(bank);
    this.heave=height-hipY;
    e.leanPivot.position.y-=this.heave*(1-.21*weight);
    for(let i=0;i<e.legs.length;i++) {
      const leg=e.legs[i],foot=this.feet[i];
      leg.hip.position.y+=hipY;
      solveLeg(leg,foot.ankle,foot.roll,foot.angle,duck,lateral*weight);
    }
  }

  // Finish the airborne step first. At rest, let the feet stay put through
  // small changes of aim; a larger turn calls for one short repositioning step.
  settle(foot,dt,reset,x,z,heading) {
    const other=this.feet[foot.side<0?1:0];
    const gap=Math.hypot(foot.x-x,foot.z-z);
    if(reset || dt>.3) {
      foot.x=x;foot.z=z;foot.yaw=heading;foot.lift=foot.roll=foot.step=0;foot.planted=true;
      return;
    }
    if(!foot.step && (!foot.planted || (other.planted && !other.step &&
       (gap>.105 || abs(wrap(heading-foot.yaw))>.55)))) {
      foot.step=1;
      foot.planted=false;
      foot.clearance=Math.min(.062,gap*.18);
    }
    if(!foot.step) {
      foot.roll=damp(foot.roll,0,28,dt);
      return;
    }
    const left=Math.max(0,foot.step-dt/.152);
    const mix=1-smoothstep(left,0,1)/smoothstep(foot.step,0,1);
    foot.x=lerp(foot.x,x,mix);foot.z=lerp(foot.z,z,mix);
    foot.yaw+=wrap(heading-foot.yaw)*mix;
    foot.roll*=1-mix;
    foot.lift=Math.max(foot.lift*(1-mix),foot.clearance*sin(PI*left));
    foot.step=left;foot.planted=!left;
  }
}

function solveLeg(leg,ankle,roll,heading,crouch,lateral) {
  const origin=leg.hip.position;
  axis.subVectors(ankle,origin);
  const length=axis.length();
  axis.normalize();
  const along=(.42**2-.4**2+length**2)/(2*length);
  bend.set((.093+.36*crouch)*leg.side+lateral*.26,0,-1);
  bend.addScaledVector(axis,-bend.dot(axis)).normalize();
  knee.copy(origin).addScaledVector(axis,along)
    .addScaledVector(bend,Math.sqrt(Math.max(0,.42**2-along**2)));
  shin.setFromUnitVectors(down,bend.subVectors(ankle,knee).normalize());
  leg.hip.quaternion.setFromUnitVectors(down,knee.sub(origin).normalize());
  leg.knee.quaternion.copy(leg.hip.quaternion).invert().multiply(shin);
  sole.setFromEuler(angles.set(roll,heading,0,'YXZ'));
  leg.shoe.quaternion.copy(shin).invert().multiply(sole);
}
