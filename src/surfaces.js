import * as THREE from 'three';

// One repeatable, mipmapped pattern library, generated once for the whole
// game. Channels hold cloudy mineral variation, directional grain, fine pores
// and woven threads. No per-frame noise generation or per-object textures.
let library;
export function surfaceAtlas() {
  if(library)return library;
  const size=256, pixels=new Uint8Array(size*size*4);
  let seed=5179;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const grid=Float32Array.from({length:size*size},random);
  const sample=(x,y,w,h=w)=>{
    const u=x*w/size,v=y*h/size;
    const i=Math.floor(u),j=Math.floor(v);
    const blend=t=>t*t*(3-2*t);
    const row=k=>THREE.MathUtils.lerp(grid[(k%h)*size+i],grid[(k%h)*size+(i+1)%w],blend(u-i));
    return THREE.MathUtils.lerp(row(j),row(j+1),blend(v-j));
  };
  for(let y=0;y<size;y++) for(let x=0;x<size;x++){
    const i=(y*size+x)*4;
    const broad=.52*sample(x,y,4)+.26*sample(x,y,11)+.14*sample(x,y,26)+.08*sample(x,y,64);
    const streak=.47*sample(x,y,6,177)+.29*sample(x,y,3,64)+.24*sample(x,y,34,221);
    const pore=.62*sample(x,y,93)+.38*random();
    const thread=(Math.floor(x/8)+Math.floor(y/8))%2 ? x:y;
    pixels[i]=255*broad;
    pixels[i+1]=255*streak;
    pixels[i+2]=255*pore;
    pixels[i+3]=130+83*Math.sin((thread+.5)*Math.PI/4)+35*(random()-.5);
  }
  library=new THREE.DataTexture(pixels,size,size,THREE.RGBAFormat);
  library.name='grain-atlas';
  library.wrapS=library.wrapT=THREE.RepeatWrapping;
  library.generateMipmaps=true;
  library.minFilter=THREE.LinearMipmapLinearFilter;
  library.magFilter=THREE.LinearFilter;
  library.needsUpdate=true;
  return library;
}

// A single material program per finish across all maps. Projection is in
// object space so the weave stays on animated sleeves. Static geometry is
// already baked in metres, keeping grain scale consistent across boxes.
const kinds={
  stone:`
    float chips=smoothstep(.62,.86,fine.b);
    float vein=1.-smoothstep(.002,.023,abs(macro.r-.34+fine.r*.06));
    value+=(macro.r-.5)*.35+(fine.b-.5)*.38+.083*vein-.14*chips;
    relief+=.082*(fine.b-.5)-.026*chips;
    roughnessFactor+=.25*(fine.r-.5);
  `,
  wood:`
    vec2 grain=vec2(st.x*.53,st.y*.88+.084*macro.r+.022*fine.r);
    vec4 wood=texture2D(loom,grain);
    float ring=sin(74.*grain.y+wood.r*6.);
    float line=pow(.5+.5*ring,5.);
    value+=(wood.g-.5)*.7+.38*(macro.r-.5)-.16*line;
    relief=.04*(wood.g-.5)-.016*line;
    roughnessFactor=.49+.27*wood.g;
    diffuseColor.rgb*=mix(vec3(.94,.84,.78),vec3(1.2,1.03,.93),macro.r);
  `,
  satin:`
    float fabric=texture2D(loom,st*3.8).a-.5;
    value+=fabric*.32+(fine.b-.5)*.23+(macro.r-.5)*.21;
    relief=.048*fabric+.02*(fine.b-.5);
    roughnessFactor=.74+.18*fine.r;
    sheen=.045;
  `,
  alloy:`
    float grain=texture2D(loom,st*vec2(.75,1.32)).g;
    float scuff=smoothstep(.66,.84,grain);
    value+=(grain-.5)*.53+.32*(macro.r-.5)+.08*scuff;
    relief=.033*(grain-.5);
    roughnessFactor=clamp(roughnessFactor*.82+.29*(grain-.44),.24,.68);
    sheen=.078;
  `,
  paint:`
    float wear=smoothstep(.62,.81,macro.r+.26*(fine.b-.5));
    float streak=texture2D(loom,st.yx*vec2(.43,1.28)).g;
    value+=.33*(streak-.5)+.39*(macro.r-.5)-.22*wear;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.098,.049),.23*wear);
    roughnessFactor=.39+.28*macro.b+.16*wear;
    relief=.043*(fine.b-.5)+.026*wear;
    sheen=.04;
  `,
  floor:`
    vec2 tile=st*vec2(.67,.94);
    vec2 edgeDist=abs(fract(tile+.5)-.5)/max(fwidth(tile),vec2(.0001));
    float cut=1.-smoothstep(.12,1.,min(edgeDist.x,edgeDist.y));
    float polish=smoothstep(.34,.71,macro.r+.21*(fine.r-.5));
    value+=.39*(macro.r-.5)+.26*(fine.b-.5)-cut*.31;
    relief=.052*(fine.b-.5)-.055*cut;
    roughnessFactor=mix(.68,.33,polish)+cut*.13;
    sheen=.024+.075*polish;
  `,
  quay:`
    vec2 tile=st*vec2(.42,.65);
    vec2 edgeDist=abs(fract(tile+.5)-.5)/max(fwidth(tile),vec2(.0001));
    float joint=1.-smoothstep(.14,1.,min(edgeDist.x,edgeDist.y));
    float wet=smoothstep(.47,.68,macro.r+fine.r*.12+.036*(fine.b-.5));
    value+=.34*(macro.r-.5)+.28*(fine.b-.5)-joint*.34-wet*.21;
    relief=.07*(fine.b-.5)*(1.-wet*.83)-.066*joint;
    roughnessFactor=mix(.59,.315,wet)+.16*joint;
    sheen=.018+.069*wet;
  `
};

const varyings=`
varying vec3 weavePos;
varying vec3 weaveAxis;
`;
const detail=`
    vec3 faceAxis=abs(weaveAxis);
    vec2 st=faceAxis.y>max(faceAxis.x,faceAxis.z)?weavePos.xz:
      (faceAxis.x>faceAxis.z?weavePos.zy:weavePos.xy);
    vec4 macro=texture2D(loom,st*.21);
    vec4 fine=texture2D(loom,st*1.36+vec2(.43,.15));
    float value=1.,relief=0.,sheen=0.;
`;
const response=`
    float detailFade=1.-smoothstep(12.,36.,length(vViewPosition));
    diffuseColor.rgb*=mix(1.,clamp(value,.42,1.5),.48+.52*detailFade);
    // Screen-space relief, scaled by footprint to keep distant faces quiet.
    vec3 slope=dFdx(relief)*vec3(1.,0.,0.)+dFdy(relief)*vec3(0.,1.,0.);
    normal=normalize(normal-detailFade*(slope-normal*dot(normal,slope)));
    float glancing=1.-saturate(dot(normal,normalize(vViewPosition)));
    totalEmissiveRadiance+=sheen*glancing*glancing*vec3(.54,.74,1.);
`;

export function finish(material,kind) {
  if(!material.isMeshStandardMaterial || material.userData.finish)return;
  const base=material.onBeforeCompile;
  const key=material.customProgramCacheKey();
  material.userData.finish=kind;
  material.customProgramCacheKey=()=>key+'|loom:'+kind;
  material.onBeforeCompile=function(shader,renderer) {
    base.call(this,shader,renderer);
    shader.uniforms.loom={value:surfaceAtlas()};
    shader.vertexShader=varyings+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      weavePos=position;
      weaveAxis=normal;
      #ifdef USE_INSTANCING
        weavePos=(instanceMatrix*vec4(position,1.)).xyz;
        weaveAxis=mat3(instanceMatrix)*normal;
      #endif
    `);
    shader.fragmentShader=varyings+'uniform sampler2D loom;\n'+shader.fragmentShader.replace(
      '#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+detail+kinds[kind]+response);
  };
}

export function finishScene(world){
  const kindsByName={
    hotelCover:'wood',wood:'wood',coverWood:'wood',carpet:'satin',roomRug:'satin',linen:'satin',
    bronze:'alloy',brass:'alloy',rail:'alloy',lacquer:'alloy',glass:'alloy',obsidian:'alloy',
    crate:'paint',crateWarm:'paint',petrol:'paint',pearl:'paint',oxide:'paint',sea:'paint',
    pillar:'paint',dark:'paint',enamel:'paint',slate:'floor',
    floor:world.id==='harbor'?'quay':'floor'
  };
  for(const [key,m] of Object.entries(world.materials))finish(m,kindsByName[key]||'stone');
  world.root.traverse(o=>{
    if(o.material?.isMeshStandardMaterial)finish(o.material,'alloy');
  });
}
