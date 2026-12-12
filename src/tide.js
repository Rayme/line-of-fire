import { surfaceAtlas } from './surfaces.js';
import * as THREE from 'three';
import { Etching } from './engraving.js';

// A small, independent pass draws only the three existing scenery batches.
// The clones share geometry and material with the main view. Characters,
// effects, shadows and the water itself never enter this pass.
function harborMirror(w,sky,ridges,uniforms) {
  const view=new THREE.PerspectiveCamera(), up=new THREE.Vector3(), dir=new THREE.Vector3();
  const backdrop=new THREE.Scene();
  let target, lastTime=-1;
  const lastEye=new THREE.Matrix4(), lastProjection=new THREE.Matrix4();
  w.disposeReflection=()=>{
    target?.dispose();
    target=null;
    uniforms.harbor.value=null;
    backdrop.clear();
    lastTime=-1;
    lastProjection.identity();
  };
  w.reflect=(renderer,eye,quality)=>{
    if(!renderer.setRenderTarget || quality==='low'){
      uniforms.reflected.value=0;
      return;
    }
    if(!target) {
      for(const obj of [sky,ridges,w.root.getObjectByName('port-authority')])backdrop.add(obj.clone());
      for(const l of w.scene.children) if(l.isLight) {
        const fill=l.clone();fill.castShadow=false;backdrop.add(fill);
      }
      backdrop.fog=w.scene.fog;
      target=new THREE.WebGLRenderTarget(512,288);
      uniforms.harbor.value=target.texture;
    }
    uniforms.reflected.value=1;
    eye.updateWorldMatrix(true,false);
    const changed=!lastProjection.equals(eye.projectionMatrix);
    if(!changed && (lastEye.equals(eye.matrixWorld) ||
      (w.time>=lastTime && w.time-lastTime<(quality==='high'?1/45:1/24))))return;
    lastTime=w.time;
    lastProjection.copy(eye.projectionMatrix);
    lastEye.copy(eye.matrixWorld);
    view.position.setFromMatrixPosition(lastEye);
    view.position.y=-2.92-view.position.y;
    eye.getWorldDirection(dir);dir.y*=-1;
    up.setFromMatrixColumn(lastEye,1);up.y*=-1;
    view.up.copy(up);
    view.lookAt(dir.add(view.position));
    view.projectionMatrix.copy(lastProjection);
    view.updateMatrixWorld(true);
    uniforms.mirrorVP.value.multiplyMatrices(lastProjection,view.matrixWorldInverse);
    const previous=renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(target);
      renderer.render(backdrop,view);
    } catch(error){
      lastProjection.identity();
      throw error;
    } finally {renderer.setRenderTarget(previous);}
  };
}

// One sky dome, one sea plane. Both use the same sun direction, so the
// broken reflection follows the observer around the end of the pier.
export function tide(w) {
  const clock={value:0};
  const sea={loom:{value:surfaceAtlas()},harbor:{value:null},
    mirrorVP:{value:new THREE.Matrix4()},reflected:{value:0}};
  function surface(geometry,fragment,side,waves=false) {
    const material=new THREE.ShaderMaterial({
      side,uniforms:waves?{clock,...sea}:{clock},depthWrite:waves,
      vertexShader:`
        uniform float clock;
        varying vec3 pos;
        void main() {
          vec4 wp=modelMatrix*vec4(position,1.);
          ${waves?'wp.y+=.079*sin(dot(wp.xz,vec2(.54,1.27))+clock*1.2)+.047*sin(dot(wp.xz,vec2(-.83,.37))-clock*.94);':''}
          pos=wp.xyz;
          gl_Position=projectionMatrix*viewMatrix*wp;
        }`,
      fragmentShader:`
        varying vec3 pos;
        uniform float clock;
        uniform sampler2D loom,harbor;
        uniform mat4 mirrorVP;
        uniform float reflected;
        void main(){
          vec3 d=normalize(pos-cameraPosition);
          vec3 sun=normalize(vec3(.32,.185,-1.));
          ${fragment}
          gl_FragColor=vec4(col,1.);
          #include <colorspace_fragment>
        }`
    });
    const mesh=new THREE.Mesh(geometry,material);
    mesh.renderOrder=-10; w.root.add(mesh);
    return mesh;
  }
  const sky=surface(new THREE.SphereGeometry(131,48,28),`
    float h=max(0.,d.y);
    float r=length(d-sun);
    vec3 col=mix(vec3(.95,.37,.18),vec3(.19,.23,.36),smoothstep(.0,.39,h));
    col=mix(col,vec3(.017,.049,.12),smoothstep(.32,.93,h));
    col+=vec3(1.,.48,.126)*exp(-5.*r);
    float bands=sin(170.*h+1.6*sin(d.x*8.+clock*.036)+.7*cos(d.z*15.));
    col+=.045*smoothstep(.2,.9,bands)*(1.-smoothstep(.12,.33,h));
    float disc=1.-smoothstep(.091,.093,r);
    disc*=mix(.65,1.,smoothstep(-.9,-.65,sin(260.*h))+smoothstep(.13,.19,h)*.6);
    col=mix(col,vec3(1.,.91,.59),min(1.,disc));
  `,THREE.BackSide);
  const water=surface(new THREE.PlaneGeometry(226,226,176,176),`
    vec2 uv=pos.xz;
    float range=length(pos-cameraPosition);
    float closeUp=1.-smoothstep(9.,51.,range);
    // Oblique travelling swell, wind ripples and short glints. The fine
    // frequencies fade first so distant water doesn't crawl while moving.
    vec2 a=texture2D(loom,uv*vec2(.069,.15)+clock*vec2(.011,.042)).rb-.5;
    vec2 b=texture2D(loom,mat2(.78,.62,-.62,.78)*uv*.23+vec2(-.037,.061)*clock+a.x*.18).rg-.5;
    vec2 c=texture2D(loom,uv*vec2(.32,.74)+b*.031-vec2(.081,.13)*clock).rb-.5;
    float swell=sin(dot(uv,vec2(.54,1.27))+1.2*clock+2.8*a.x);
    float chop=sin(dot(uv,vec2(-1.39,2.42))-.93*clock+5.*b.x);
    vec2 slope=vec2(.026*swell-.019*chop,.058*swell+.035*chop);
    slope+=vec2(.22*a.x,.26*b.x)+closeUp*(.165*c+.075*vec2(b.y,a.y));
    vec3 n=normalize(vec3(slope.x,1.,slope.y));
    vec3 ray=reflect(d,n);
    float fresnel=.13+.73*pow(1.-clamp(dot(-d,n),0.,1.),3.);
    float glint=max(0.,dot(ray,sun));
    vec3 sky=mix(vec3(.78,.29,.176),vec3(.086,.18,.34),smoothstep(.0,.52,ray.y));
    vec4 q=mirrorVP*vec4(uv.x,-1.46,uv.y,1.);
    vec2 st=q.xy/max(.001,q.w)*.5+.5+slope*vec2(.21,.41);
    vec2 border=min(st,1.-st);
    float visible=reflected*smoothstep(.0,.065,min(border.x,border.y));
    vec3 refl=mix(sky,texture2D(harbor,clamp(st,.001,.999)).rgb,visible);
    float edge=max(abs(uv.x)-18.,abs(uv.y)-39.);
    float hull=max(abs(uv.x)-11.,abs(uv.y+45.)-3.);
    float ship=max(abs(uv.x-46.)-5.31,abs(uv.y-6.5)-18.5);
    float pierA=max(abs(uv.x+24.),abs(uv.y-15.))-3.72;
    float pierB=max(abs(uv.x-24.),abs(uv.y+8.))-3.12;
    float pierC=max(abs(uv.x+26.),abs(uv.y+29.))-2.7;
    float gap=max(0.,min(min(min(edge,hull),ship),min(pierA,min(pierB,pierC))));
    float shade=smoothstep(.04,2.58,gap);
    vec3 depth=mix(vec3(.005,.029,.049),vec3(.012,.118,.153),.5+.48*swell+.4*b.x);
    vec3 col=mix(depth,refl*vec3(.7,.84,.93),fresnel)*(.61+.39*shade);
    col+=vec3(1.,.52,.19)*shade*(.38*pow(glint,44.)+2.1*pow(glint,480.));
    float fringe=sin(dot(uv,vec2(4.4,14.7))+a.x*13.+b.x*8.+3.1*clock);
    float cap=sin(dot(uv,vec2(-12.7,5.2))+2.23*clock+6.6*c.x);
    fringe=fringe*.63+cap*.45;
    float thread=smoothstep(.69,1.12,.36*swell+.3*chop+.41*fringe+1.88*c.x);
    thread*=smoothstep(.17,.76,fringe+.28+1.4*b.y);
    col+=vec3(.03,.061,.069)*fringe*closeUp*.17;
    col+=vec3(.155,.24,.235)*thread*closeUp;
    float foam=sin(18.*gap+7.*a.x-2.3*clock+3.*c.y);
    foam=smoothstep(.38,1.15,foam+2.7*b.x+1.3*c.y)*(1.-smoothstep(.01,.88,gap));
    col=mix(col,vec3(.49,.8,.77),foam*.82*closeUp);
  `,THREE.FrontSide,true);
  water.rotation.x=-Math.PI/2;water.position.y=-1.46;water.renderOrder=-9;

  const mountains=new Etching();
  for(let layer=0;layer<2;layer++){
    const p=i=>{
      const a=i*Math.PI/92,r=layer?84:101;
      const h=1.6+(layer?4:8)*Math.abs(Math.sin(6*a)*Math.cos(3*a))+.7*Math.sin(37*a);
      return [Math.sin(a)*r,h,Math.cos(a)*r];
    };
    for(let i=0;i<184;i++){
      const a=p(i),b=p(i+1);
      mountains.face([a,b,[b[0],-3,b[2]],[a[0],-3,a[2]]],layer?0x344457:0x695869,null,true);
    }
  }
  const ridges=mountains.mount(w.root,'breakwater',{shadow:false});
  ridges.traverse(o=>{if(o.material)o.material.fog=false;});
  harborMirror(w,sky,ridges,sea);
  return time=>{clock.value=time;};
}
