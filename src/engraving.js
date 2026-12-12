import { finish } from './surfaces.js';
import * as THREE from 'three';

// Small faceted sculptures. Every rigid part has one surface batch and one
// independent pen pass. Only selected seams get ink, never triangulation.
export const TAU = 2 * Math.PI;
export const sides = [-1, 1];
export const arc = (cx,cy,z,rx,ry=rx,start=0,end=TAU,n=32) =>
  Array.from({length:n+1},(_,i)=>{
    const a = start + (end-start)*i/n;
    return [cx+rx*Math.cos(a),cy+ry*Math.sin(a),z];
  });

export function octagon(x,y,z,w,d,b=.24) {
  const a=w/2, c=d/2;
  return [[-a*(1-b),-c],[a*(1-b),-c],[a,-c*(1-b)],[a,c*(1-b)],
    [a*(1-b),c],[-a*(1-b),c],[-a,c*(1-b)],[-a,-c*(1-b)]].map(([u,v])=>[x+u,y,z+v]);
}

const palette = new Map();
function rgb(color) {
  if (!palette.has(color)) palette.set(color,new THREE.Color(color).toArray());
  return palette.get(color);
}

function geometry(points,colors) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  return g;
}

export class Etching {
  constructor() {
    this.faces=[]; this.paint=[];
    this.ink=[]; this.stroke=[];
    this.light=[]; this.glow=[];
  }

  line(points,color=0xbcd2dc,close=false) {
    if(!color) return;
    const c=rgb(color);
    for(let i=1;i<points.length+(close?1:0);i++) {
      this.ink.push(...points[i-1],...points[i%points.length]);
      this.stroke.push(...c,...c);
    }
  }

  // Convex, optionally emissive, in any plane.
  face(points,color,outline,lit=false) {
    const p=lit?this.light:this.faces, colors=lit?this.glow:this.paint, c=rgb(color);
    for(let i=2;i<points.length;i++) {
      p.push(...points[0],...points[i-1],...points[i]);
      colors.push(...c,...c,...c);
    }
    if(outline) this.line(points,outline,true);
  }

  loft(rings,color,outline,cap=true) {
    const count=rings[0].length;
    for(let j=1;j<rings.length;j++) {
      const a=rings[j-1], b=rings[j];
      for(let i=0;i<count;i++) {
        const k=(i+1)%count;
        this.face([a[i],b[i],b[k],a[k]],color);
      }
    }
    if(cap) {
      this.face(rings[0],color);
      this.face([...rings.at(-1)].reverse(),color);
    }
    if(outline) {
      this.line(rings[0],outline,true);
      this.line(rings.at(-1),outline,true);
    }
  }

  // Rows are height, width, depth, center Z, center X, corner fraction.
  form(rows,color,outline) {
    this.loft(rows.map(([y,w,d,z=0,x=0,b])=>octagon(x,y,z,w,d,b)),color,outline);
  }

  box(x,y,z,w,h,d,color,outline) {
    const ring=dy=>[[x-w/2,y+dy,z-d/2],[x+w/2,y+dy,z-d/2],
      [x+w/2,y+dy,z+d/2],[x-w/2,y+dy,z+d/2]];
    this.loft([ring(-h/2),ring(h/2)],color,outline);
  }

  // Rectangular prism between arbitrary points.
  bar(from,to,width,depth,color,outline) {
    const axis=new THREE.Vector3().fromArray(to).sub(new THREE.Vector3().fromArray(from)).normalize();
    const a=new THREE.Vector3(0,1,0);
    if(Math.abs(axis.y)>.99) a.set(0,0,1);
    a.cross(axis).normalize();
    const b=new THREE.Vector3().crossVectors(axis,a);
    const ring=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>
      new THREE.Vector3().fromArray(p).addScaledVector(a,i*width*.5).addScaledVector(b,j*depth*.5).toArray());
    this.loft([ring(from),ring(to)],color,outline);
  }

  mount(parent,name,{metal=.15,rough=.68,opacity=.65,shadow=true,rim=.085,order=2}={}) {
    const group=new THREE.Group();
    group.name=name;
    if(this.faces.length) {
      const g=geometry(this.faces,this.paint);
      g.computeVertexNormals();
      const m=new THREE.MeshStandardMaterial({
        vertexColors:true,roughness:rough,metalness:metal,side:THREE.DoubleSide,
        flatShading:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1
      });
      // A narrow grazing highlight keeps the ink legible in unlit rooms.
      m.onBeforeCompile=shader=>{
        shader.uniforms.penRim={value:rim};
        shader.fragmentShader='uniform float penRim;\n'+shader.fragmentShader.replace(
          '#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          float edge = 1.0 - saturate(dot(normalize(vViewPosition), normal));
          totalEmissiveRadiance += diffuseColor.rgb * 0.18 + vec3(0.72,0.86,1.0)*penRim*edge*edge*edge;`);
      };
      finish(m,/jacket|sleeve|cuff|boot|gaiter|trouser|glove|waist|vent|hand|braid/.test(name)?'satin':'alloy');
      const mesh=new THREE.Mesh(g,m);
      mesh.name=name+'-faces';
      mesh.castShadow=shadow;
      mesh.receiveShadow=true;
      group.add(mesh);
    }
    if(this.light.length) {
      const m=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,toneMapped:false,vertexColors:true});
      group.add(new THREE.Mesh(geometry(this.light,this.glow),m));
    }
    if(this.ink.length) {
      const m=new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity,
        depthWrite:false,toneMapped:false});
      const lines=new THREE.LineSegments(geometry(this.ink,this.stroke),m);
      lines.name=name+'-pen';
      lines.renderOrder=order;
      group.add(lines);
    }
    parent.add(group);
    return group;
  }
}

// Thin pools of reflected light. Bake the radial falloff into vertex alpha
// and draw all fixtures together, without adding real-time point lights.
export function reflections(root,spots) {
  const positions=[],rgba=[],indices=[];
  const n=32;
  for(const [x,y,z,w,d,color,strength] of spots) {
    const start=positions.length/3;
    const color3=rgb(color);
    positions.push(x,y+.024,z);
    rgba.push(...color3,strength);
    for(const [level,[r,a]] of [[.14,.84],[.34,.49],[.62,.15],[1,0]].entries()) {
      const first=start+1+level*n;
      for(let j=0;j<n;j++) {
        const angle=TAU*j/n, p=first+j, q=first+(j+1)%n;
        positions.push(x+w*r*Math.cos(angle),y+.024,z+d*r*Math.sin(angle));
        rgba.push(...color3,a*strength);
        if(level===0) indices.push(start,q,p);
        else indices.push(p-n,q,p,q,p-n,q-n);
      }
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgba,4));
  g.setIndex(indices);
  const m=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,
    blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false});
  const mesh=new THREE.Mesh(g,m);
  mesh.name='reflected-light';
  root.add(mesh);
}
