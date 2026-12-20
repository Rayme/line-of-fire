import * as THREE from 'three';

// Only the Pit receives this director. Timers use simulation time, not the
// wall clock, so a paused run cannot heal, spawn or consume reaction time.
export class EndlessDirector {
  constructor(game) {
    this.game=game;
    this.started=false;
    this.spawned=0;
    this.spawnTimer=7;
    this.burstTimer=0;
    this.recovery=5;
    this.lastWave=1;
    this.lastKills=0;
    this.lastIndex=-1;
    this.cooldowns=new Map();
    this.corpses=new Map();
  }

  get kills() {return this.game.stats.kills;}
  get wave() {return 1+Math.floor(this.kills/10);}
  get cap() {return Math.min(8,3+this.wave);}
  get debugState() {
    return {alive:this.game.enemies.remaining,cap:this.cap,wave:this.wave,
      spawned:this.spawned,spawnTimer:this.spawnTimer,burstTimer:this.burstTimer,recovery:this.recovery};
  }

  // Leave a beat between opening volleys, while still letting everyone move,
  // take cover and react to the player. Later waves gradually overlap.
  tryBurst() {
    if(this.burstTimer>0) return false;
    this.burstTimer=Math.max(.78,2.15-.029*this.kills);
    return true;
  }

  hurt() {this.recovery=5;}

  recover(dt) {
    const {player,ui}=this.game;
    if(player.dead || !player.bodyHits) return;
    this.recovery-=dt;
    if(this.recovery>0) return;
    this.recovery=3;
    const previous=player.woundLevel;
    player.bodyHits--;
    const critical=Math.ceil(this.game.world.playerBodyHits*2/3);
    player.woundLevel=player.bodyHits>=critical?2:player.bodyHits?1:0;
    // Keep 'wounded' as the history of the run, just as in story chapters.
    ui.setCondition(player.woundLevel);
    if(previous!==player.woundLevel) ui.toast(player.woundLevel?'伤势缓和':'伤势恢复',1100);
  }

  update(dt) {
    const {enemies,player,ui}=this.game;
    if(!this.started) {
      this.started=true;
      // One snapshot only. The opening group leaves cover in sequence.
      for(const [i,enemy] of enemies.enemies.entries()) {
        if(!enemy.neutralized && !enemy.alerted) enemy.alert(player.position,'signal',2.4+i*2.5);
      }
    }
    this.burstTimer=Math.max(0,this.burstTimer-dt);
    this.recover(dt);
    this.cleanupCorpses(dt,enemies);
    for(const [index,left] of this.cooldowns) {
      if(left<=dt) this.cooldowns.delete(index);
      else this.cooldowns.set(index,left-dt);
    }
    // At capacity don't bank an instant replacement. Clearing the floor buys
    // time to reload and relocate, even when the previous timer has expired.
    if(this.kills!==this.lastKills) {
      this.lastKills=this.kills;
      const clear=enemies.remaining===0;
      if(clear) this.spawnTimer=3.25;
      else this.spawnTimer=Math.max(1.55,this.spawnTimer);
      if(this.wave>this.lastWave) {
        this.lastWave=this.wave;
        ui.toast('第 '+this.wave+' 波 · 守卫增援',1400);
      } else if(clear) ui.toast('暂时安全 · 换弹转移',1500);
    }
    this.spawnTimer=Math.max(0,this.spawnTimer-dt);
    if(this.spawnTimer>0 || enemies.remaining>=this.cap) return;
    const point=this.pickSpawnPoint();
    const enemy=point && enemies.spawn(this.makeSpec(point.point));
    if(!enemy) {
      this.spawnTimer=.45;
      return;
    }
    enemy.alert(player.position,'signal',.65);
    this.spawned++;
    this.lastIndex=point.index;
    this.cooldowns.set(point.index,6+Math.random()*2);
    this.spawnTimer=Math.max(1.12,2.85-this.kills*.032);
  }

  cleanupCorpses(dt,enemies) {
    for(let i=enemies.enemies.length-1;i>=0;i--) {
      const enemy=enemies.enemies[i];
      if(!enemy.neutralized) continue;
      const age=(this.corpses.get(enemy)||0)+dt;
      if(age<3.5) this.corpses.set(enemy,age);
      else {
        this.corpses.delete(enemy);
        enemies.remove(enemy);
      }
    }
  }

  makeSpec(point) {
    const n=4+this.spawned,number=String(n).padStart(2,'0');
    return {
      id:'E-'+number,name:'PIT '+number,floor:0,x:point.x,z:point.z,
      heading:point.heading,zone:this.game.world.arenaZone,
      accuracy:Math.min(.73,.42+this.kills*.005+(n%3)*.02),
      reaction:Math.max(.98,1.45-this.kills*.008),
      elite:this.kills>=15 && n%5===0,aggression:1,
    };
  }

  pickSpawnPoint() {
    const {world,player,enemies}=this.game;
    const eye=player.getEyePosition(), target=new THREE.Vector3();
    const candidates=[];
    for(const [index,point] of world.spawnPoints.entries()) {
      const {x,z}=point;
      const distance=Math.hypot(x-player.position.x,z-player.position.z);
      if(distance<11 || enemies.enemies.some(e=>!e.neutralized && Math.hypot(e.position.x-x,e.position.z-z)<2.2)) continue;
      // No fallback into the player's sightline, even if all gates are busy.
      if(world.lineOfSight(eye,target.set(x,1.8,z)) || world.lineOfSight(eye,target.set(x,1.15,z))) continue;
      const fresh=!this.cooldowns.has(index) && index!==this.lastIndex;
      candidates.push({point,index,score:(fresh?50:0)+Math.min(distance,24)+Math.random()*9});
    }
    return candidates.sort((a,b)=>b.score-a.score)[0]||null;
  }
}
