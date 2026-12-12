import * as THREE from 'three';
import { reflections } from './engraving.js';

// Fixtures share one translucent mesh. The light fades out above eye level
// so the pen strokes and distant silhouettes retain their contrast.
export function downlights(world,lamps,warm=false){
  const positions=[],colors=[],spots=[],dust=[];
  const c=new THREE.Color(warm?0xffc276:0x91cfff);
  const steps=24;
  let seed=9901;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  for(const [x,y,z] of lamps) {
    const floor=world.walkableTop(x,z,.1,y-.35);
    if(!Number.isFinite(floor) || y-floor<2.35)continue;
    const vert=(i,t)=>{
      const a=i*2*Math.PI/steps;
      const h=t*Math.min(y-floor-1.4,3.5);
      positions.push(x+Math.cos(a)*(.76+.43*h),y-.045-h,z+Math.sin(a)*(.13+.38*h));
      colors.push(c.r,c.g,c.b,.054*(1-t)**2);
    };
    for(let j=0;j<5;j++) for(let i=0;i<steps;i++){
      const s=j/5,t=(j+1)/5;
      vert(i,s);vert(i+1,s);vert(i,t);
      vert(i,t);vert(i+1,s);vert(i+1,t);
    }
    for(let i=0;i<28;i++)dust.push(x+random()*2.3-1.15,y-.24-random()*1.63,z+random()-.5);
    spots.push([x,floor,z,2.3,2.75,c.getHex(),.13]);
  }
  if(!positions.length)return;
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,4));
  const blend={transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false};
  const cones=new THREE.Mesh(g,new THREE.MeshBasicMaterial({...blend,side:THREE.DoubleSide,vertexColors:true}));
  cones.material.forceSinglePass=true;
  cones.name='fixture-haze';world.root.add(cones);
  const motes=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',
    new THREE.Float32BufferAttribute(dust,3)),new THREE.PointsMaterial({...blend,color:c,size:.016,opacity:.39}));
  world.root.add(motes);
  world.drift=t=>motes.position.set(Math.sin(t*.48)*.13,Math.sin(t*.64)*.11,Math.cos(t*.51)*.14);
  reflections(world.root,spots);
}
