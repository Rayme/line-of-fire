import * as THREE from 'three';

// Every bend is a point on the painted quay. Saves refer to fixed moorings,
// never to a transient drone transform or the player's side of a wall.
export const waypoints=[
  [-6,29],[-6,19],[6,12],[6,1],[-6,-6],[-6,-16],[6,-23],[6,-31]
];
const stops=[0,2,5,7];
const point=([x,z])=>new THREE.Vector3(x,0,z);

export class Convoy {
  constructor(world,completed,exit) {
    this.world=world;
    this.completed=completed;
    this.exit=exit;
    this.path=waypoints.map(point);
    this.segment=stops[Math.max(0,completed.length-1)];
    this.position=this.path[this.segment].clone();
    this.target={key:'引航',position:this.position};
    this.targets=[this.done?exit:this.target];
    this.following=false;
    this.draw();
  }
  get done(){return this.segment===this.path.length-1;}
  draw(){
    this.world.drone.position.copy(this.position);
    this.world.drone.userData.airborne=this.completed.length>0 && !this.done;
    this.world.droneColor.color.setHex(this.done?0x6affac:this.following?0x66fff5:0xffc567);
  }
  get progress(){
    if(this.done) return 100;
    const a=this.path[this.segment],b=this.path[this.segment+1];
    return Math.floor(100*(this.segment+a.distanceTo(this.position)/a.distanceTo(b))/(this.path.length-1));
  }
  update(dt,player,interact){
    if(this.done) return;
    this.distance=player.distanceTo(this.position);
    const started=this.completed.length>0;
    this.following=started && this.distance<=(this.following?5:4.5);
    this.draw();
    if(!started) {
      if(this.distance>2 || !interact) return;
    } else {
      if(!this.following) return;
      const next=this.path[this.segment+1];
      const delta=next.clone().sub(this.position);
      const advance=dt*2.05;
      if(delta.length()>advance) {
        this.position.add(delta.setLength(advance));
        this.draw();
        return;
      }
      this.position.copy(next);
      this.segment++;
      this.draw();
      if(!stops.includes(this.segment)) return;
    }
    const key=['引航启动','东泊位','西泊位','引航完成'][this.completed.length];
    this.completed.push(key);
    this.draw();
    if(this.done) this.targets[0]=this.exit;
    return {key,position:this.position.clone()};
  }
}
