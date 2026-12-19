import * as THREE from 'three';
import { Runner } from './shoulder.js';
import { buildSidearm } from './weapon-model.js';
import { Etching, TAU, arc } from './engraving.js';

const get=id=>document.getElementById(id);
const entries=[
  ['eclipse','ECLIPSE','日蚀','石墨黑漆  /  象牙白珐琅'],
  ['interior','WARDEN','守库人','分片面甲  /  石青短装'],
  ['hotel','VALET','夜侍','礼帽  /  绛红燕尾服'],
  ['meridian','ORACLE','观星者','日轮冠饰  /  孔雀蓝披领'],
  ['harbor','PILOT','引航员','黄铜面具  /  海青短装'],
  ['runner','COURIER','信使','折翼绣线  /  蓝黑短装']
];
const motions=['站立','行走','奔跑'];

function backdrop(scene) {
  const e=new Etching();
  for(const r of [1.62,1.67,1.97]) e.line(arc(0,0,-2,r,r,0,TAU,192),0x7992a4);
  for(let i=0;i<144;i++) {
    const a=TAU*i/144,l=i%12?1.72:1.91;
    e.line([1.67,l].map(r=>[r*Math.cos(a),r*Math.sin(a),-2]),i%12?0x8ba7bb:0xe4ad70);
  }
  e.mount(scene,'dial',{opacity:.32,order:-1});
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(32,14),new THREE.ShaderMaterial({
    vertexShader:`varying vec2 point;
      void main(){point=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 point;
      void main(){
        float fill=exp(-dot(point,point)*.47);
        gl_FragColor=vec4(mix(vec3(.003,.005,.01),vec3(.047,.094,.14),fill),1.);
        #include <colorspace_fragment>
      }`
  }));
  glow.position.z=-2.1;
  scene.add(glow);
  scene.add(new THREE.HemisphereLight(0xe7f6ff,0xaca1ab,1.58));
  for(const [x,y,z,c,p] of [[-3,3,4,0xffe3bf,2.52],[1,2,-3,0xb3e7ff,4],[4,.4,1,0xa9c5ff,1.12]]) {
    const light=new THREE.DirectionalLight(c,p);
    light.position.set(x,y,z);
    scene.add(light);
  }
}

// A treadmill in the gallery: feed the actual rig ground travel but cancel
// the translation after posing. This never touches a live actor or game time.
function costume(id) {
  const root=new THREE.Group(), actor=new Runner(root,null,id);
  const pose={position:new THREE.Vector3(),velocity:new THREE.Vector3(),time:0,
    eyeStand:1.66,eyeCrouch:1.02,eyeHeight:1.66,yaw:0,pitch:0,peekAmount:0,
    grounded:true,landingDip:0,recoil:0,horizontalSpeed:0};
  root.pose=(motion,dt)=>{
    pose.time+=dt;
    pose.sprinting=motion===2;
    pose.horizontalSpeed=THREE.MathUtils.damp(pose.horizontalSpeed,[0,1.45,8.5][motion],18,dt);
    pose.position.z-=pose.horizontalSpeed*dt;
    actor.update(pose,dt);
    actor.position.set(0,0,0);
    actor.shadow.visible=false;
  };
  return root;
}

export class Showroom {
  constructor() {
    this.open=false;
    this.index=0;
    this.motion=0;
    const motion=get('show-motion');
    motion.addEventListener('click',()=>{
      this.motion=(this.motion+1)%motions.length;
      motion.textContent='动作 · '+motions[this.motion];
    });
    this.scene=new THREE.Scene();
    this.camera=new THREE.PerspectiveCamera(36,1,.05,24);
    this.pivot=new THREE.Group();
    this.scene.add(this.pivot);
    this.models=[];
    const panel=get('showroom');
    get('show-models').addEventListener('click',()=>{
      if(!this.ready) {backdrop(this.scene);this.ready=true;}
      this.open=true;
      this.select(this.index);
      get('menu').classList.add('hidden');
      panel.classList.remove('hidden');
      get('show-close').focus?.();
    });
    get('show-close').addEventListener('click',()=>this.close());
    get('show-prev').addEventListener('click',()=>this.select(this.index-1));
    get('show-next').addEventListener('click',()=>this.select(this.index+1));
    get('show-zoom').addEventListener('click',()=>this.setZoom(this.zoom>1?1:2.35));
    get('show-spin').addEventListener('click',()=>this.spin(!this.auto));
    const stage=get('show-stage');
    stage.addEventListener('pointerdown',evt=>{
      this.drag={x:evt.clientX,y:evt.clientY,yaw:this.yaw,pitch:this.pitch};
      this.spin(false);
      stage.setPointerCapture?.(evt.pointerId);
    });
    stage.addEventListener('pointermove',evt=>{
      if(!this.drag) return;
      this.yaw=this.drag.yaw+(evt.clientX-this.drag.x)*.011;
      this.pitch=THREE.MathUtils.clamp(this.drag.pitch+(evt.clientY-this.drag.y)*.008,-1.22,1.22);
    });
    for(const event of ['pointerup','lostpointercapture','pointercancel'])
      stage.addEventListener(event,()=>{this.drag=null;});
    stage.addEventListener('wheel',evt=>{
      evt.preventDefault();
      this.setZoom(this.zoom*Math.exp(-evt.deltaY*.0016));
    },{passive:false});
    window.addEventListener('keydown',evt=>{
      if(!this.open) return;
      if(evt.code==='Escape') this.close();
      if(evt.code==='ArrowRight') this.select(this.index+1);
      if(evt.code==='ArrowLeft') this.select(this.index-1);
    });
  }

  spin(enabled) {
    this.auto=enabled;
    get('show-spin').textContent=enabled?'暂停旋转':'自动旋转';
  }

  setZoom(n) {
    this.zoom=THREE.MathUtils.clamp(n,1,3.4);
    get('show-zoom').textContent=this.zoom>1?'全貌':'特写';
  }

  select(i) {
    this.index=(i+entries.length)%entries.length;
    const [id,title,name,detail]=entries[this.index];
    get('show-index').textContent='0'+(this.index+1)+'   /   0'+entries.length;
    get('show-motion').hidden=!this.index;
    get('show-name').textContent=title;
    get('show-caption').textContent=name+'    ·    '+detail;
    this.drag=null;
    this.setZoom(1);
    this.spin(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    this.yaw=this.index?Math.PI-.42:1.13;
    this.pitch=this.index ? .015 : .12;
    this.pivot.clear();
    if(!this.models[this.index]) {
      const model=this.index?costume(id):buildSidearm({closeUp:true});
      if(!this.index) {
        model.scale.setScalar(3.43);
        model.position.z=.395;
      }
      this.models[this.index]=model;
    }
    this.pivot.add(this.models[this.index]);
  }

  render(renderer,aspect,dt) {
    if(this.auto) this.yaw+=dt*.243;
    const focus=this.index?Math.min(.715,(this.zoom-1)*.53):0;
    const model=this.pivot.children[0];
    model.pose?.(this.motion,dt);
    model.position.y=this.index?-.933-focus:.113;
    this.pivot.rotation.set(this.pitch,this.yaw,0,'XYZ');
    this.camera.position.z=4.14/Math.min(1,aspect*(this.index?1.72:1.1));
    this.camera.aspect=aspect;
    this.camera.zoom=this.zoom;
    this.camera.updateProjectionMatrix();
    renderer.render(this.scene,this.camera);
  }

  close() {
    this.drag=null;
    this.open=false;
    get('showroom').classList.add('hidden');
    get('menu').classList.remove('hidden');
    get('show-models').focus?.();
  }
}
