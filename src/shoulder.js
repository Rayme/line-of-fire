import * as THREE from 'three';
import { build as costume } from './guards/masquerade.js';
import { buildSidearm } from './weapon-model.js';
import { release, seat } from './reload.js';
import { poseArm } from './character-rig.js';
import { Gait } from './gait.js';
import { Etching } from './engraving.js';
import { sweepFraction } from './peek.js';

const v=(...args)=>new THREE.Vector3(...args);
const {damp,clamp,lerp,smoothstep}=THREE.MathUtils;

// Render-only character. No enemy logic, proxy volumes or extra camera in the
// scene graph. Both views use the same player movement and interaction ray.
export class Runner {
  constructor(scene,viewmodel,id='runner') {
    this.visual=new THREE.Group();
    this.visual.name='courier';
    this.position=this.visual.position;
    this.leanPivot=new THREE.Group();
    this.upperBody=new THREE.Group();
    this.upperBody.position.y=-1;
    this.visual.add(this.leanPivot);
    this.leanPivot.add(this.upperBody);
    this.world={id};
    costume({enemy:this,variant:0,elite:false});
    if(id==='runner') this.dressCourier();
    this.gun=buildSidearm({animated:true});
    if(viewmodel) {
      this.flash=viewmodel.flash.clone();
      this.flash.material=viewmodel.flashMat.clone();
      this.flash.material.depthTest=true;
      this.gun.add(this.flash);
    }
    this.level=new THREE.Quaternion();
    this.direction=new THREE.Euler();
    this.aim=new THREE.Quaternion();
    this.pocket=new THREE.Quaternion().setFromEuler(new THREE.Euler(.14,.2,-.4));
    this.incoming=this.gun.userData.magazine.clone();
    this.outgoing=this.gun.userData.magazine.clone();
    for(const part of [this.incoming,this.outgoing]){
      part.scale.setScalar(.52);
      part.visible=false;
      this.upperBody.add(part);
    }
    this.gun.scale.setScalar(.52);
    this.upperBody.add(this.gun);
    this.gait=new Gait(this.position);
    this.weaponRaise=this.patch?.8:0;this.attention=0;
    this.shadow=new THREE.Mesh(new THREE.CircleGeometry(.38,20),
      new THREE.MeshBasicMaterial({color:0x060910,transparent:true,opacity:.36,depthWrite:false}));
    this.shadow.rotation.x=-Math.PI/2;
    this.shadow.position.y=.021;
    this.shadow.scale.set(.8,.92,1);
    this.visual.add(this.shadow);
    this.visual.visible=false;
    scene.add(this.visual);
  }

  dressCourier() {
    const trim=new Etching(), band=new Etching();
    // Folded wing patch and twin stitched straps follow the curvature of the back.
    for(const s of [-1,1]) {
      const mirror=path=>path.map(([x,y,z])=>[s*x,y,z]);
      trim.bar([s*.174,1.414,.107],[s*.127,1.275,.141],.036,.021,0x162431,0x728798);
      trim.bar([s*.127,1.275,.141],[s*.096,.976,.128],.036,.018,0x162431,0x728798);
      trim.bar([s*.114,1.17,.151],[s*.11,1.13,.151],.048,.012,0x9f7d58,0xe7c195);
      trim.face(mirror([[.004,1.266,.171],[.109,1.352,.16],[.056,1.274,.168],[.013,1.24,.17]]),0xffffff,null,true);
      trim.face(mirror([[.011,1.276,.172],[.024,1.321,.171],[.111,1.369,.16]]),0xb0c3cf);
      trim.line(mirror([[.084,1.25,.156],[.016,1.212,.163],[.016,1.015,.146]]),0x9ab1bc);
      trim.line(mirror([[.083,1.12,.143],[.054,1.052,.143],[.074,1.014,.142]]),0x698096);
      band.line(mirror([[.017,.015,.131],[.065,.018,.124],[.099,.016,.092]]),0x99c7d4);
      band.box(s*.118,.003,.03,.023,.077,.07,0x222e3d,0x84a0ab);
      band.line(mirror([[0,.114,.081],[.051,.082,.105],[.085,.057,.108]]),0x98abb7);
    }
    band.mount(this.headVisual,'comms');
    this.patch=trim.mount(this.upperBody,'courier-braid').children.find(c=>c.material.isMeshBasicMaterial);
    this.patch.material.color.setHex(0x69dedf);
  }

  update(p,dt) {
    this.visual.visible=true;
    this.position.copy(p.position);
    this.visual.rotation.y=this.yaw=p.yaw;
    this.airborne=!p.grounded;
    this.shadow.visible=p.grounded;
    const drop=p.eyeStand-p.eyeHeight;
    const tuck=clamp(drop/(p.eyeStand-p.eyeCrouch),0,1);
    this.crouchT=tuck;
    const lean=p.peekAmount;
    const x=lean*.16;
    this.attention=p.flashTimer>0?1.45:Math.max(0,this.attention-dt);
    const ready=p.reloading||this.attention>0?1:p.sprinting||!this.patch?0:p.weaponObstructed?.39:.79-.125*this.gait.weight;
    this.weaponRaise=damp(this.weaponRaise,ready,this.attention>0?39:17,dt);
    this.pelvis.position.set(x,-drop,0);
    this.coatTail.scale.y=1-tuck*.75;
    this.leanPivot.position.set(x,1-drop,0);
    this.leanPivot.rotation.z=-lean*.52;
    const landing=clamp(-p.landingDip/.035,0,1)*(1-tuck);
    this.gait.update(this,dt,lean,landing,drop,p.stride);
    // Keep the head level through a stride. Looking up/down is shared
    // between the spine and neck rather than twisting the entire body.
    const pitch=clamp(p.pitch,-1.18,1.18);
    this.leanPivot.rotation.x+=pitch*.25;
    this.headVisual.rotation.x+=pitch*.56;
    const breath=Math.sin(p.time*2.05)*.005*(1-this.gait.weight);
    this.leanPivot.position.y+=breath;
    const air=clamp(1-Math.abs(p.velocity.y)*.055,.55,1);
    if(!p.grounded) {
      for(const leg of this.legs) {
        leg.hip.rotation.x+=(leg.side>0?.65:.19)*air;
        leg.knee.rotation.x-=.68*air;
      }
    }
    this.stylePose(this);
    const up=this.weaponRaise, running=this.gait.run, swing=this.gait.arm;
    const t=p.reloading?p.reloadTimer/p.reloadDuration:0;
    const present=smoothstep(t,0,.22)*(1-smoothstep(t,.79,1));
    const reach=smoothstep(t,.025,.34)*(1-smoothstep(t,.45,.72));
    const tap=Math.sin(Math.PI*smoothstep(t,seat-.05,seat+.065));
    this.leanPivot.rotation.y-=present*.36;
    this.headVisual.rotation.x-=.27*present;
    this.headVisual.rotation.y+=.24*present;
    // Let the carrying hand travel in a lower, shorter arc than the free one.
    const stride=this.gait.weight;
    const carryY=.87+.06*stride+.105*running+.05*swing*swing-(.05+.092*running)*swing;
    this.gun.position.set(
      lerp(.299,.047,up)+.157*present+.018*swing*(1-up),
      lerp(carryY,1.34,up)+pitch*.15*up+.19*tuck*up+.046*present+.022*tap+breath
        +.33*this.gait.heave*(1-present),
      lerp(-.145-.038*running+swing*(.15+.09*running),-.467,up)+p.recoil*.07+.144*present+.058*tuck*up);
    this.gun.rotation.set(pitch*.65*up+p.recoil*.18-(.84-.17*running+.31*swing)*(1-up)+.27*present,
      -.05-.52*present,-.74*present+.065*swing);
    // Cancel the spine's bend when the hands come up. Otherwise the
    // standing and crouching silhouettes point in different directions.
    const level=smoothstep(up,.51,.96)*(1-present);
    this.level.copy(this.leanPivot.quaternion).invert();
    this.direction.set(pitch+p.recoil*.18,0,-lean*.08);
    this.aim.setFromEuler(this.direction);
    this.gun.quaternion.slerp(this.level.multiply(this.aim),level);
    if(this.flash) {
      const fx=p.weapon.userData;
      this.flash.visible=fx.flash.visible;
      this.flash.material.opacity=fx.flashMat.opacity;
      this.flash.material.rotation=fx.flashMat.rotation;
      this.flash.scale.copy(fx.flash.scale);
      this.gun.userData.slide.position.z=fx.slide.position.z;
    }
    this.gun.visible=!p.weaponObstructed || p.reloading;
    this.gun.updateMatrix();
    // Sample the same normalized events as the first-person rig. No
    // animation timers in the render path, no detached props after a retry.
    const old=this.gun.userData.magazine;
    const fall=clamp((t-release)/.31,0,1);
    old.visible=t<release || t>=seat;
    this.outgoing.visible=fall>0 && fall<1;
    this.outgoing.position.set(.15+fall*.22,1.37-.36*fall-1.55*fall*fall,-.33-.07*fall);
    this.outgoing.rotation.set(.27+fall*1.65,-.57,-.74-fall);
    const fresh=this.incoming;
    fresh.visible=t>=.34 && t<seat;
    const lift=1-smoothstep(t,.4,seat);
    fresh.position.set(0,-.19*lift,0).applyMatrix4(this.gun.matrix)
      .lerp(v(-.235,.97,-.166),lift);
    fresh.quaternion.copy(this.gun.quaternion).slerp(this.pocket,lift);
    const support=smoothstep(up,.02,.68);
    for(const arm of this.arms) {
      const left=arm.side<0;
      const goal=this.gun.userData.grips[left?0:1].clone().applyMatrix4(this.gun.matrix);
      const orientation=this.gun.quaternion.clone();
      if(left){
        const loose=v(-.303+.041*swing,.804+.074*swing*swing+.16*running+.204*running*swing,
          -.08-.095*running-swing*(.193+.109*running));
        // Relax the empty hand with the forearm instead of mirroring the gun.
        orientation.setFromEuler(this.direction.set(.35+.38*swing,-.3,-.13)).slerp(this.gun.quaternion,support);
        const follow=smoothstep(support,0,1);
        goal.x=lerp(loose.x,goal.x,smoothstep(follow,.3,1));
        goal.y=lerp(loose.y,goal.y,smoothstep(follow,0,.74));
        goal.z=lerp(loose.z,goal.z,smoothstep(follow,0,.56));
        if(p.reloading){
          const contact=v(-.033,-.099,.04).applyQuaternion(fresh.quaternion).add(fresh.position);
          goal.lerp(contact,smoothstep(t,.03,.325)*(1-smoothstep(t,seat,.89)));
          goal.x-=.046*reach;
          orientation.slerp(fresh.quaternion,reach);
        }
      }
      poseArm(arm,goal,orientation,left?support*(1-reach):up);
    }
  }
}

// Capture the last rendered joints, not Player.updateDeath's rolling, sinking
// eye. Sample from the simulation clock so a resize or a missed frame is safe.
class Collapse {
  constructor(r,p,world,cam,side) {
    const live=r.visual.visible;
    if(!live) r.update(p,0); // ADS, close cover, or death before the first draw
    this.start=p.position.clone();
    const floor=world.landingTop(p.position.x,p.position.z,p.radius,p.position.y);
    this.floor=Number.isFinite(floor)?floor:p.position.y;
    this.yaw=p.yaw;
    this.hip=r.legs[0].hip.position.clone().lerp(r.legs[1].hip.position,.5);
    r.gun.visible=r.incoming.visible=r.outgoing.visible=r.flash.visible=false;
    this.tracks=[];
    const pose=(joint,x,y,z,to=joint.position)=>{
      this.tracks.push({joint,from:joint.position.clone(),to:to.clone(),
        q:joint.quaternion.clone(),end:new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z))});
    };
    pose(r.pelvis,0,0,0,v());
    pose(r.leanPivot,.04,0,0,v(0,1,0));
    pose(r.headVisual,-.1,.48*side,0);
    for(const panel of r.coatTail.children) pose(panel,0,0,0);
    // First buckle the knees, then slide the heels forward. These angles
    // are relative to the ground, independent of the spine's rotation.
    const legPose=(joint,mid,x,y,z,to)=>{
      pose(joint,x,y,z,to);
      this.tracks.at(-1).mid=new THREE.Quaternion().setFromEuler(new THREE.Euler(mid,0,z));
    };
    for(const {hip,knee,shoe,side:s} of r.legs){
      legPose(hip,1.61,s>0?1.99:1.79,0,.16*s,v(.11*s,.86,0));
      legPose(knee,-2.47,s>0?-.78:-.4,0,0);
      legPose(shoe,.86,-.24,-.35*s,0);
    }
    for(const {shoulder,elbow,wrist,side:s} of r.arms){
      pose(shoulder,-.13,0,s*(s>0?.7:.42),v(.265*s,1.38,0));
      pose(elbow,.23,0,-.32*s);
      pose(wrist,0,.48*s,0);
    }
    // Turn across a wall or along the tread instead of falling into it.
    const local=(x,y,z,angle=0)=>v(x,y,z).applyAxisAngle(v(0,1,0),this.yaw+angle);
    const base=v(p.position.x,this.floor+.26,p.position.z);
    let best=-1;
    for(const angle of [0,.78,-.78,Math.PI/2]){
      const room=Math.min(...[-1,1].map(s=>sweepFraction(world,base,local(0,0,.89*s,angle),.21)));
      if(room>best){this.turn=angle;best=room;}
      if(room===1)break;
    }
    // Keep the actual shoulder shot when possible. When the live view was
    // suppressed, choose a swept side/reverse shot once, never the eye.
    this.pivot=this.start.clone().add(v(0,1.25,0));
    this.boom=cam.position.clone().sub(this.pivot);
    this.rotation=live?cam.quaternion.clone():null;
    this.fov=live?cam.fov:71;
    // The entire boom descends with an airborne runner. Sweep against the
    // vertical span once so a ledge can't snap the camera inward mid-fall.
    const drop=this.start.y-this.floor;
    const span=drop>0?{colliders:world.colliders.map(c=>({...c,maxY:c.maxY+drop}))}:world;
    const fit=offset=>offset.multiplyScalar(sweepFraction(span,this.pivot,offset,.21));
    if(!live || this.boom.y<-.45 || fit(this.boom).length()<1.1){
      let reach=0;
      for(const offset of [local(.78*side,.94,3.08),local(2.7*side,1,.12),local(-2.7*side,1,.12),local(.78*side,1,-2.8),local(.1,2.5,.1)]){
        const length=fit(offset).length();
        if(length>reach){this.boom=offset;reach=length;}
        if(reach>2)break;
      }
      this.rotation=null;
    }
  }

  update(r,cam,time){
    const fold=smoothstep(time,0,.56), fall=smoothstep(time,.16,.91);
    const buckle=smoothstep(time,0,.4), slide=smoothstep(time,.4,.93);
    const hip=this.hip.clone().lerp(v(0,.86,0),fold);
    for(const {joint,from,to,q,mid,end} of this.tracks){
      joint.position.lerpVectors(from,to,fold);
      if(mid)joint.quaternion.slerpQuaternions(q,mid,buckle).slerp(end,slide);
      else joint.quaternion.slerpQuaternions(q,end,fold);
    }
    const tilt=new THREE.Quaternion().setFromAxisAngle(v(1,0,0),fall*1.53);
    for(const joint of [r.pelvis,r.leanPivot]){
      joint.position.sub(hip).applyQuaternion(tilt).add(hip);
      joint.quaternion.premultiply(tilt);
    }
    r.visual.rotation.y=this.yaw+this.turn*fall;
    r.position.copy(this.start);
    // Support the lowest visible piece (boot, coat, hand or mask) throughout
    // the change of contact. Ignore hidden reload props and the floor decal.
    r.shadow.visible=false;
    r.visual.updateMatrixWorld(true);
    const box=new THREE.Box3();
    let bottom=Infinity;
    r.visual.traverseVisible(part=>{
      if(!part.geometry)return;
      if(!part.geometry.boundingBox)part.geometry.computeBoundingBox();
      bottom=Math.min(bottom,box.copy(part.geometry.boundingBox).applyMatrix4(part.matrixWorld).min.y);
    });
    const height=Math.max(this.floor,this.start.y-11*time*time);
    for(const joint of [r.pelvis,r.leanPivot,...r.legs.map(l=>l.hip)])
      joint.position.y+=this.start.y-bottom+.003;
    r.position.y=height;
    r.shadow.visible=height===this.floor;
    r.visual.updateMatrixWorld(true);

    const pivot=this.pivot.clone();
    pivot.y+=height-this.start.y;
    cam.position.copy(pivot).add(this.boom);
    cam.lookAt(pivot.add(v(0,-.99*fall,0)));
    const settle=smoothstep(time,0,.65);
    if(this.rotation){
      cam.quaternion.slerp(this.rotation,1-settle);
      cam.rotation.reorder('YXZ');
      cam.rotation.z=0;
    }
    cam.fov=lerp(this.fov,71,settle);
  }
}

export class Shoulder {
  constructor(){
    this.enabled=false;
    this.tint=0x69dedf;
    this.camera=new THREE.PerspectiveCamera();
    this.side=this.offset=1;
    this.length=1;
    this.ray=new THREE.Raycaster();
  }

  reset(){
    this.collapse=null;
    if(this.runner) {
      this.runner.visual.visible=false;
      this.runner.attention=0;
      this.runner.weaponRaise=.8;
      this.runner.incoming.visible=this.runner.outgoing.visible=false;
      this.runner.gait=new Gait(this.runner.position);
    }
    this.length=1;
    this.offset=this.side;
  }

  // Retract immediately and extend with damping. At close quarters return
  // to the original eye view rather than rendering inside the avatar.
  view(game,dt) {
    const {camera:eye,player:p,world,ui}=game;
    const first=()=>{
      if(this.runner)this.runner.visual.visible=false;
      ui.crosshair.style.translate='';
      return eye;
    };
    if(!this.enabled || game.state==='menu') return first();
    const cam=this.camera;
    if(p.dead){
      ui.crosshair.style.translate='';
      this.runner??=new Runner(game.scene,p.weapon.userData);
      this.runner.patch.material.color.setHex(this.tint);
      this.collapse??=new Collapse(this.runner,p,world,cam,this.side);
      this.collapse.update(this.runner,cam,p.deathTimer);
      cam.aspect=eye.aspect;cam.near=.04;cam.far=eye.far;
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld(true);
      return cam;
    }
    if(!p.reloading && p.adsT>.08) return first();
    this.offset=damp(this.offset,this.side,13,dt);
    // Leave room for the trailing boot without changing the gameplay ray.
    const boom=v(.78*this.offset,.44,3.08+.16*p.stride.run).applyQuaternion(eye.quaternion);
    const limit=sweepFraction(world,eye.position,boom,.21);
    this.length=Math.min(limit,damp(this.length,limit,7,dt));
    if(this.length<.32) return first();
    cam.position.copy(eye.position).addScaledVector(boom,this.length);
    cam.aspect=eye.aspect;cam.fov=eye.fov-7;cam.near=.04;cam.far=eye.far;
    cam.updateProjectionMatrix();
    const dir=eye.getWorldDirection(v());
    cam.lookAt(v().copy(eye.position).addScaledVector(dir,9));
    cam.updateMatrixWorld(true);
    this.runner??=new Runner(game.scene,p.weapon.userData);
    this.runner.patch.material.color.setHex(this.tint);
    this.runner.update(p,dt);
    // Project the first-person contact onto the shoulder viewport. Never
    // move the gameplay camera or rotate the view when a close object passes.
    this.ray.set(eye.position,dir);
    this.ray.far=100;
    const wall=world.raycastWorld(eye.position,dir,100);
    const actor=this.ray.intersectObjects(game.enemies.getHitMeshes(),false)[0];
    const depth=Math.min(wall?.distance??100,actor?.distance??100);
    const target=dir.multiplyScalar(depth).add(eye.position).project(cam);
    ui.crosshair.style.translate=(target.x*50).toFixed(2)+'vw '+(-target.y*50).toFixed(2)+'vh';
    return cam;
  }

  render(game,dt){
    const camera=this.view(game,dt);
    game.enemies.prepareRender(camera);
    const weapon=game.player.weapon,shown=weapon.visible;
    if(camera!==game.camera)weapon.visible=false;
    try {
      game.world.reflect?.(game.renderer,camera,game.quality);
      game.renderer.render(game.scene,camera);
    }
    finally {weapon.visible=shown;}
  }
}
