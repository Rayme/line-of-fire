import assert from 'node:assert/strict';
import { Box3, Vector3 } from 'three';
import { maps } from '../src/mission.js';
import { sweepFraction } from '../src/peek.js';

// Use the real player death clock, rig, Three cameras and level colliders.
export function checkDeathView(g){
  const {shoulder:s,player:p,input}=g, dt=1/60;
  const tick=n=>{for(let i=0;i<n;i++){p.update(dt);input.endFrame();s.view(g,dt);}};
  const at=o=>o.getWorldPosition(new Vector3());
  g.debugNoAI=true;
  s.enabled=true;
  s.side=-1;
  function check(label,body=false){
    const live=s.view(g,dt), before=live.position.clone();
    const floor=g.world.landingTop(p.position.x,p.position.z,p.radius,p.position.y);
    if(body)for(let i=0;i<(g.world.playerBodyHits||3);i++)g.debugDamage('body');
    else g.debugDamage('head');
    assert.equal(g.state,'dying',label);
    assert.ok(g.ui.hud.classList.contains('hidden'),label+' no stale recovery or ammo HUD');
    const box=new Box3();
    let start,rest;
    for(let frame=0;frame<=90;frame++){
      if(frame)p.update(dt);
      const cam=s.view(g,dt), r=s.runner;
      assert.equal(cam,s.camera,label);
      assert.ok(r.visual.visible && !r.incoming.visible && !r.outgoing.visible && !r.flash.visible,label);
      assert.equal(g.ui.crosshair.style.translate,'');
      assert.ok(cam.position.distanceTo(g.camera.position)>.7,label+' stays off the eye');
      assert.ok(Math.abs(cam.matrixWorld.elements[1])<.001,label+' level horizon');
      const pivot=r.position.clone().add(new Vector3(0,1.25,0));
      assert.equal(sweepFraction(g.world,pivot,cam.position.clone().sub(pivot),.2),1,label+' clear camera');
      if(!frame && live===cam)assert.ok(before.distanceTo(cam.position)<.05,label+' continuous camera');
      const head=at(r.headVisual);
      if(!frame)start=head.y;
      r.visual.traverseVisible(part=>{
        if(!part.geometry)return;
        if(!part.geometry.boundingBox)part.geometry.computeBoundingBox();
        assert.ok(box.copy(part.geometry.boundingBox).applyMatrix4(part.matrixWorld).min.y>=floor-1e-5,label+' floor');
      });
      if(frame===30)assert.ok(head.y<start && head.y>floor+.3,label+' intermediate pose');
      if(frame===65){
        assert.ok(head.y<floor+.35 && head.y>floor+.08,label+' head down');
        const centre=at(r.leanPivot).lerp(head,.5).project(cam);
        assert.ok(Math.abs(centre.x)<1 && Math.abs(centre.y)<1 && Math.abs(centre.z)<1,label+' framed');
        rest=cam.matrixWorld.clone();
      }
      if(frame>65)assert.ok(cam.matrixWorld.equals(rest),label+' settled');
    }
  }
  for(const id of maps){
    g.changeMap(id);g.debugStart();
    check(id,id==='endless');
  }
  g.changeMap('harbor');
  for(const mode of ['wall','ADS','reload','crouch','jump']){
    g.debugStart();g.debugTeleport(mode==='wall'?0:-6,0,29.22);g.debugLook(0,0);
    if(mode==='ADS')input.mouse[2]=true;
    if(mode==='reload'){p.ammo=3;input.pressed.add('KeyR');}
    if(mode==='crouch')input.keys.add('KeyC');
    if(mode==='jump'){input.keys.add('KeyW');input.keys.add('ShiftLeft');tick(20);input.pressed.add('Space');}
    tick(mode==='jump'?12:36);
    if(mode==='ADS'||mode==='wall')assert.equal(s.view(g,dt),g.camera,mode+' live fallback');
    if(mode==='reload')assert.ok(p.reloading && (s.runner.incoming.visible||s.runner.outgoing.visible));
    if(mode==='crouch')assert.ok(s.runner.crouchT>.95);
    if(mode==='jump')assert.ok(p.sprinting && !p.grounded);
    check(mode);
  }
  g.debugStart();g.debugTeleport(-6,0,29);g.debugLook(0,0);tick(2);
  assert.ok(s.runner.visual.visible && at(s.runner.headVisual).y>1.5 && s.runner.gun.visible);
  assert.ok(s.runner.shadow.visible && s.runner.shadow.position.y===.021 && !s.collapse);
  s.enabled=false;g.debugDamage('head');tick(50);
  assert.ok(s.view(g,dt)===g.camera && !s.runner.visual.visible && p.deathRoll>.5);
  console.log('PASS third-person collapse on all maps, wall/ADS/reload/crouch/jump, retry and first person');
}
