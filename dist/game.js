(()=>{var se=(s,t)=>()=>(s&&(t=s(s=0)),t);var Um=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);function cn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[s&255]+oi[s>>8&255]+oi[s>>16&255]+oi[s>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Qh(s,t){return(s%t+t)%t}function Fm(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Nm(s,t,e){return s!==t?(e-s)/(t-s):0}function to(s,t,e){return(1-e)*s+e*t}function Bm(s,t,e,i){return to(s,t,1-Math.exp(-e*i))}function Om(s,t=1){return t-Math.abs(Qh(s,t*2)-t)}function zm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Hm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function km(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Vm(s,t){return s+Math.random()*(t-s)}function Gm(s){return s*(.5-Math.random())}function Wm(s){s!==void 0&&(rd=s);let t=rd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xm(s){return s*sr}function qm(s){return s*lr}function Ym(s){return(s&s-1)===0&&s!==0}function Zm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Km(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $m(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),p=o((t-i)/2),f=r((i-t)/2),u=o((i-t)/2);switch(n){case"XYX":s.set(a*h,c*d,c*p,a*l);break;case"YZY":s.set(c*p,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*p,a*h,a*l);break;case"XZX":s.set(a*h,c*u,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*u,a*l);break;case"ZYZ":s.set(c*u,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function $i(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function tu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function oo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rf(){let s=oo("canvas");return s.style.display="block",s}function cr(s){s in ad||(ad[s]=!0,console.warn(s))}function Cf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Jm(){let s={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(n.r=Pn(n.r),n.g=Pn(n.g),n.b=Pn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(n.r=rr(n.r),n.g=rr(n.g),n.b=rr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Bn?so:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[gs]:{primaries:t,whitePoint:i,transfer:so,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),s}function Pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Jc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Qc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){hs.fromArray(s,r);let a=n.x*Math.abs(hs.x)+n.y*Math.abs(hs.y)+n.z*Math.abs(hs.z),c=t.dot(hs),l=e.dot(hs),h=i.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function dh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function h0(s,t,e,i,n,r,o,a){let c;if(t.side===ni?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===In,a),c===null)return null;ma.copy(a),ma.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ma);return l<e.near||l>e.far?null:{distance:l,point:ma.clone(),object:s}}function ga(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,ua),s.getVertexPosition(c,da),s.getVertexPosition(l,fa);let h=h0(s,t,e,i,ua,da,fa,vd);if(h){let d=new w;ln.getBarycoord(vd,ua,da,fa,d),n&&(h.uv=ln.getInterpolatedAttribute(n,a,c,l,d,new ut)),r&&(h.uv1=ln.getInterpolatedAttribute(r,a,c,l,d,new ut)),o&&(h.normal=ln.getInterpolatedAttribute(o,a,c,l,d,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new w,materialIndex:0};ln.getNormal(ua,da,fa,p.normal),h.face=p,h.barycoord=d}return h}function Rs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function hi(s){let t={};for(let e=0;e<s.length;e++){let i=Rs(s[e]);for(let n in i)t[n]=i[n]}return t}function u0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}function _a(s,t,e,i,n,r){ir.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Yr.x=r*ir.x-n*ir.y,Yr.y=n*ir.x+r*ir.y):Yr.copy(ir),s.copy(t),s.x+=Yr.x,s.y+=Yr.y,s.applyMatrix4(Lf)}function Sa(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(Wa.fromBufferAttribute(a,n),Xa.fromBufferAttribute(a,r),e.distanceSqToSegment(Wa,Xa,xh,Rd)>i)return;xh.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(xh);if(!(l<t.near||l>t.far))return{distance:l,point:Rd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function Ld(s,t,e,i,n,r,o){let a=Rh.distanceSqToPoint(s);if(a<e){let c=new w;Rh.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function iu(){let s=0,t=0,e=0,i=0;function n(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){n(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;p*=h,f*=h,n(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}function Dd(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,c=s*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*s+e}function _0(s,t){let e=1-s;return e*e*t}function v0(s,t){return 2*(1-s)*s*t}function M0(s,t){return s*s*t}function eo(s,t,e,i){return _0(s,t)+v0(s,e)+M0(s,i)}function b0(s,t){let e=1-s;return e*e*e*t}function S0(s,t){let e=1-s;return 3*e*e*s*t}function E0(s,t){return 3*(1-s)*s*s*t}function T0(s,t){return s*s*s*t}function io(s,t,e,i,n){return b0(s,t)+S0(s,e)+E0(s,i)+T0(s,n)}function w0(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Df(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=I0(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let p=e;p<n;p+=e){let f=s[p],u=s[p+1];f<a&&(a=f),u<c&&(c=u),f>h&&(h=f),u>d&&(d=u)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return So(r,o,e,a,c,l,0),o}function Df(s,t,e,i,n){let r;if(n===V0(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=Ud(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Ud(o/i|0,s[o],s[o+1],r);return r&&yr(r,r.next)&&(To(r),r=r.next),r}function Ms(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(yr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(To(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function So(s,t,e,i,n,r,o){if(!s)return;!o&&r&&N0(s,i,n,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?R0(s,i,n,r):A0(s)){t.push(c.i,s.i,l.i),To(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=C0(Ms(s),t),So(s,t,e,i,n,r,2)):o===2&&P0(s,t,e,i,n,r):So(Ms(s),t,e,i,n,r,1);break}}}function A0(s){let t=s.prev,e=s,i=s.next;if(Fe(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(n,r,o),d=Math.min(a,c,l),p=Math.max(n,r,o),f=Math.max(a,c,l),u=i.next;for(;u!==t;){if(u.x>=h&&u.x<=p&&u.y>=d&&u.y<=f&&Qr(n,a,r,c,o,l,u.x,u.y)&&Fe(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function R0(s,t,e,i){let n=s.prev,r=s,o=s.next;if(Fe(n,r,o)>=0)return!1;let a=n.x,c=r.x,l=o.x,h=n.y,d=r.y,p=o.y,f=Math.min(a,c,l),u=Math.min(h,d,p),x=Math.max(a,c,l),g=Math.max(h,d,p),m=Ph(f,u,t,e,i),y=Ph(x,g,t,e,i),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=u&&M.y<=g&&M!==n&&M!==o&&Qr(a,h,c,d,l,p,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=u&&v.y<=g&&v!==n&&v!==o&&Qr(a,h,c,d,l,p,v.x,v.y)&&Fe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=u&&M.y<=g&&M!==n&&M!==o&&Qr(a,h,c,d,l,p,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=u&&v.y<=g&&v!==n&&v!==o&&Qr(a,h,c,d,l,p,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function C0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!yr(i,n)&&Ff(i,e,e.next,n)&&Eo(i,n)&&Eo(n,i)&&(t.push(i.i,e.i,n.i),To(e),To(e.next),e=s=n),e=e.next}while(e!==s);return Ms(e)}function P0(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&z0(o,a)){let c=Nf(o,a);o=Ms(o,o.next),c=Ms(c,c.next),So(o,t,e,i,n,r,0),So(c,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function I0(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:s.length,l=Df(s,a,c,i,!1);l===l.next&&(l.steiner=!0),n.push(O0(l))}n.sort(L0);for(let r=0;r<n.length;r++)e=D0(n[r],e);return e}function L0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function D0(s,t){let e=U0(s,t);if(!e)return t;let i=Nf(e,s);return Ms(i,i.next),Ms(e,e.next)}function U0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(yr(s,e))return e;do{if(yr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Uf(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let d=Math.abs(n-e.y)/(i-e.x);Eo(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&F0(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function F0(s,t){return Fe(s.prev,s,t.prev)<0&&Fe(t.next,s,s.next)<0}function N0(s,t,e,i){let n=s;do n.z===0&&(n.z=Ph(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,B0(n)}function B0(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function Ph(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function O0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Uf(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function Qr(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&Uf(s,t,e,i,n,r,o,a)}function z0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!H0(s,t)&&(Eo(s,t)&&Eo(t,s)&&k0(s,t)&&(Fe(s.prev,s,t.prev)||Fe(s,t.prev,t))||yr(s,t)&&Fe(s.prev,s,s.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function yr(s,t){return s.x===t.x&&s.y===t.y}function Ff(s,t,e,i){let n=Ia(Fe(s,t,e)),r=Ia(Fe(s,t,i)),o=Ia(Fe(e,i,s)),a=Ia(Fe(e,i,t));return!!(n!==r&&o!==a||n===0&&Pa(s,e,t)||r===0&&Pa(s,i,t)||o===0&&Pa(e,s,i)||a===0&&Pa(e,t,i))}function Pa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ia(s){return s>0?1:s<0?-1:0}function H0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ff(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Eo(s,t){return Fe(s.prev,s,s.next)<0?Fe(s,t,s.next)>=0&&Fe(s,s.prev,t)>=0:Fe(s,t,s.prev)<0||Fe(s,s.next,t)<0}function k0(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Nf(s,t){let e=Ih(s.i,s.x,s.y),i=Ih(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ud(s,t,e,i){let n=Ih(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function To(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ih(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V0(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}function Fd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Nd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function W0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function La(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function X0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function kd(s,t){return s.distance-t.distance}function Nh(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Nh(r[o],t,e,!0)}}function ru(s,t,e,i){let n=tg(i);switch(e){case Yh:return s*t;case wl:return s*t/n.components*n.byteLength;case Al:return s*t/n.components*n.byteLength;case Kh:return s*t*2/n.components*n.byteLength;case Rl:return s*t*2/n.components*n.byteLength;case Zh:return s*t*3/n.components*n.byteLength;case ci:return s*t*4/n.components*n.byteLength;case Cl:return s*t*4/n.components*n.byteLength;case Fo:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Il:case Dl:return Math.max(s,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(s,8)*Math.max(t,8)/2;case Ul:case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jl:case jl:case Ql:return Math.ceil(s/4)*Math.ceil(t/4)*16;case tc:case ec:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ic:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tg(s){switch(s){case nn:case Gh:return{byteLength:1,components:1};case vr:case Wh:case Mr:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case is:case Sl:case sn:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Vd,Bh,Gd,Oh,ul,fn,In,ni,Oe,Fn,hn,qe,zh,Hh,Wd,$n,Xd,qd,Yd,Zd,Kd,$d,Jd,jd,Ua,Fa,Qd,tf,ef,nf,sf,rf,of,af,lf,dl,fl,pl,ms,ml,gl,xl,yl,kh,cf,hf,Nn,uf,df,ff,_l,pf,mf,gf,Vh,ws,As,vl,Ml,Do,or,Kn,Na,Ti,xf,Uo,ii,bl,Gi,nn,Gh,Wh,vr,Sl,is,sn,Mr,El,Tl,br,Xh,qh,Yh,Zh,ci,ar,Sr,wl,Al,Kh,Rl,Cl,Fo,No,Bo,Oo,Pl,Il,Ll,Dl,Ul,Fl,Nl,Bl,Ol,zl,Hl,kl,Vl,Gl,Wl,Xl,ql,Yl,Zl,Kl,$l,Jl,jl,Ql,tc,ec,ic,nc,no,Ba,Da,Eh,Th,wh,yf,_f,$h,vf,Bn,ye,gs,so,ve,fs,Ah,Mf,bf,Sf,Jh,Ef,Tf,wf,Af,Oa,Er,jh,Ji,ro,Ln,oi,rd,sr,lr,oe,ut,Ie,w,Kc,od,Gt,$c,ad,ld,cd,he,ks,za,jm,hr,Qm,jc,xi,_e,Ha,un,ao,ka,yi,Tn,Yi,ea,Vs,Gs,Ws,Gn,Wn,cs,Vr,ia,na,hs,t0,Gr,th,_i,wn,eh,sa,Xn,ih,ra,nh,ji,jt,Xs,Zi,e0,i0,qn,oa,Ii,hd,ud,Le,ur,n0,dd,qs,An,aa,Wr,s0,r0,fd,pd,md,gd,o0,Ys,sh,Xe,Ki,Rn,rh,Cn,Zs,Ks,xd,oh,ah,lh,ch,hh,uh,ln,Pf,Yn,la,wt,ai,a0,Qi,re,He,ca,l0,Me,lo,co,Ft,c0,ki,fh,$s,Li,Xr,Je,Qt,yd,us,ha,_d,ua,da,fa,ph,pa,vd,ma,Nt,Kt,If,d0,f0,Di,ho,Zn,Md,bd,We,Js,js,Va,uo,Ga,Xt,p0,dr,Dn,xs,fo,gi,fr,Ui,Qs,qr,tr,er,ir,Yr,Lf,xa,Zr,ya,Sd,mh,Ed,Vi,Jn,pr,nr,Td,va,wd,m0,Kr,$r,ys,gh,g0,x0,an,ds,y0,Ma,mr,ke,Wa,Xa,Ad,Jr,ba,xh,Rd,_s,Cd,Pd,li,jn,Id,Rh,Ea,Ta,vs,je,po,mo,go,Un,xo,wa,Aa,yh,Ra,tn,Fi,gr,qa,Ca,_h,vh,Mh,Ya,yo,Za,_o,Ka,vo,$a,Mo,Ch,Ja,bo,xr,Lh,ps,wo,G0,_r,Ao,Ni,Ro,Co,bs,be,ja,Qa,Ss,tl,el,il,Bi,Qn,nl,sl,rl,Po,ts,ol,al,Bf,ll,Es,en,bh,Bd,Od,cl,zd,jr,Sh,Dh,wi,Io,Uh,dn,Ts,hl,Lo,nu,q0,su,Y0,Z0,K0,$0,J0,j0,Q0,Fh,Ce,yv,Hd,es,ou=se(()=>{Vd=0,Bh=1,Gd=2,Oh=1,ul=2,fn=3,In=0,ni=1,Oe=2,Fn=0,hn=1,qe=2,zh=3,Hh=4,Wd=5,$n=100,Xd=101,qd=102,Yd=103,Zd=104,Kd=200,$d=201,Jd=202,jd=203,Ua=204,Fa=205,Qd=206,tf=207,ef=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,dl=0,fl=1,pl=2,ms=3,ml=4,gl=5,xl=6,yl=7,kh=0,cf=1,hf=2,Nn=0,uf=1,df=2,ff=3,_l=4,pf=5,mf=6,gf=7,Vh=300,ws=301,As=302,vl=303,Ml=304,Do=306,or=1e3,Kn=1001,Na=1002,Ti=1003,xf=1004,Uo=1005,ii=1006,bl=1007,Gi=1008,nn=1009,Gh=1010,Wh=1011,vr=1012,Sl=1013,is=1014,sn=1015,Mr=1016,El=1017,Tl=1018,br=1020,Xh=35902,qh=35899,Yh=1021,Zh=1022,ci=1023,ar=1026,Sr=1027,wl=1028,Al=1029,Kh=1030,Rl=1031,Cl=1033,Fo=33776,No=33777,Bo=33778,Oo=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Ul=36196,Fl=37492,Nl=37496,Bl=37808,Ol=37809,zl=37810,Hl=37811,kl=37812,Vl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Zl=37819,Kl=37820,$l=37821,Jl=36492,jl=36494,Ql=36495,tc=36283,ec=36284,ic=36285,nc=36286,no=2300,Ba=2301,Da=2302,Eh=2400,Th=2401,wh=2402,yf=3200,_f=3201,$h=0,vf=1,Bn="",ye="srgb",gs="srgb-linear",so="linear",ve="srgb",fs=7680,Ah=519,Mf=512,bf=513,Sf=514,Jh=515,Ef=516,Tf=517,wf=518,Af=519,Oa=35044,Er=35048,jh="300 es",Ji=2e3,ro=2001,Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=1234567,sr=Math.PI/180,lr=180/Math.PI;oe={DEG2RAD:sr,RAD2DEG:lr,generateUUID:cn,clamp:ne,euclideanModulo:Qh,mapLinear:Fm,inverseLerp:Nm,lerp:to,damp:Bm,pingpong:Om,smoothstep:zm,smootherstep:Hm,randInt:km,randFloat:Vm,randFloatSpread:Gm,seededRandom:Wm,degToRad:Xm,radToDeg:qm,isPowerOfTwo:Ym,ceilPowerOfTwo:Zm,floorPowerOfTwo:Km,setQuaternionFromProperEuler:$m,normalize:xe,denormalize:$i},ut=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],p=r[o+0],f=r[o+1],u=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=u,t[e+3]=x;return}if(d!==x||c!==p||l!==f||h!==u){let g=1-a,m=c*p+l*f+h*u+d*x,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let A=Math.sqrt(M),S=Math.atan2(A,m*y);g=Math.sin(g*S)/A,a=Math.sin(a*S)/A}let v=a*y;if(c=c*g+p*v,l=l*g+f*v,h=h*g+u*v,d=d*g+x*v,g===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=r[o],p=r[o+1],f=r[o+2],u=r[o+3];return t[e]=a*u+h*d+c*f-l*p,t[e+1]=c*u+h*p+l*d-a*f,t[e+2]=l*u+h*f+a*p-c*d,t[e+3]=h*u-a*d-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),d=a(r/2),p=c(i/2),f=c(n/2),u=c(r/2);switch(o){case"XYZ":this._x=p*h*d+l*f*u,this._y=l*f*d-p*h*u,this._z=l*h*u+p*f*d,this._w=l*h*d-p*f*u;break;case"YXZ":this._x=p*h*d+l*f*u,this._y=l*f*d-p*h*u,this._z=l*h*u-p*f*d,this._w=l*h*d+p*f*u;break;case"ZXY":this._x=p*h*d-l*f*u,this._y=l*f*d+p*h*u,this._z=l*h*u+p*f*d,this._w=l*h*d-p*f*u;break;case"ZYX":this._x=p*h*d-l*f*u,this._y=l*f*d+p*h*u,this._z=l*h*u-p*f*d,this._w=l*h*d+p*f*u;break;case"YZX":this._x=p*h*d+l*f*u,this._y=l*f*d+p*h*u,this._z=l*h*u-p*f*d,this._w=l*h*d-p*f*u;break;case"XZY":this._x=p*h*d-l*f*u,this._y=l*f*d-p*h*u,this._z=l*h*u+p*f*d,this._w=l*h*d+p*f*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=i+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-n)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*d+this._w*p,this._x=i*d+this._x*p,this._y=n*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=n+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new w,od=new Ie,Gt=class s{constructor(t,e,i,n,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],p=i[2],f=i[5],u=i[8],x=n[0],g=n[3],m=n[6],y=n[1],M=n[4],v=n[7],A=n[2],S=n[5],T=n[8];return r[0]=o*x+a*y+c*A,r[3]=o*g+a*M+c*S,r[6]=o*m+a*v+c*T,r[1]=l*x+h*y+d*A,r[4]=l*g+h*M+d*S,r[7]=l*m+h*v+d*T,r[2]=p*x+f*y+u*A,r[5]=p*g+f*M+u*S,r[8]=p*m+f*v+u*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,p=a*c-h*r,f=l*r-o*c,u=e*d+i*p+n*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=d*x,t[1]=(n*l-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=p*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-a*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($c.makeScale(t,e)),this}rotate(t){return this.premultiply($c.makeRotation(-t)),this}translate(t,e){return this.premultiply($c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$c=new Gt;ad={};ld=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he=Jm();za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=oo("canvas")),ks.width=t.width,ks.height=t.height;let n=ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pn(e[i]/255)*255):e[i]=Pn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jm=0,hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=cn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Jc(n[o].image)):r.push(Jc(n[o]))}else r=Jc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};Qm=0,jc=new w,xi=class s extends Ln{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Kn,n=Kn,r=ii,o=Gi,a=ci,c=nn,l=s.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=cn(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=Vh;xi.DEFAULT_ANISOTROPY=1;_e=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],f=c[5],u=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-x)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+x)<.1&&Math.abs(u+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(f+1)/2,A=(m+1)/2,S=(h+p)/4,T=(d+x)/4,P=(u+g)/4;return M>v&&M>A?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=S/i,r=T/i):v>A?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=S/n,r=P/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=T/r,n=P/r),this.set(i,n,r,e),this}let y=Math.sqrt((g-u)*(g-u)+(d-x)*(d-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-u)/y,this.y=(d-x)/y,this.z=(p-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Ln{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new xi(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ao=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ka=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yi=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yi):Yi.fromBufferAttribute(r,o),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ea.copy(i.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),ia.subVectors(this.max,Vr),Vs.subVectors(t.a,Vr),Gs.subVectors(t.b,Vr),Ws.subVectors(t.c,Vr),Gn.subVectors(Gs,Vs),Wn.subVectors(Ws,Gs),cs.subVectors(Vs,Ws);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-cs.z,cs.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,cs.z,0,-cs.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-cs.y,cs.x,0];return!Qc(e,Vs,Gs,Ws,ia)||(e=[1,0,0,0,1,0,0,0,1],!Qc(e,Vs,Gs,Ws,ia))?!1:(na.crossVectors(Gn,Wn),e=[na.x,na.y,na.z],Qc(e,Vs,Gs,Ws,ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new w,new w,new w,new w,new w,new w,new w,new w],Yi=new w,ea=new yi,Vs=new w,Gs=new w,Ws=new w,Gn=new w,Wn=new w,cs=new w,Vr=new w,ia=new w,na=new w,hs=new w;t0=new yi,Gr=new w,th=new w,_i=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):t0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Gr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(th)),this.expandByPoint(Gr.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wn=new w,eh=new w,sa=new w,Xn=new w,ih=new w,ra=new w,nh=new w,ji=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){eh.copy(t).add(e).multiplyScalar(.5),sa.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(eh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sa),a=Xn.dot(this.direction),c=-Xn.dot(sa),l=Xn.lengthSq(),h=Math.abs(1-o*o),d,p,f,u;if(h>0)if(d=o*c-a,p=o*a-c,u=r*h,d>=0)if(p>=-u)if(p<=u){let x=1/h;d*=x,p*=x,f=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p<=-u?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l):p<=u?(d=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(eh).addScaledVector(sa,p),f}intersectSphere(t,e){wn.subVectors(t.center,this.origin);let i=wn.dot(this.direction),n=wn.dot(wn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,n=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,n=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,i,n,r){ih.subVectors(e,t),ra.subVectors(i,t),nh.crossVectors(ih,ra);let o=this.direction.dot(nh),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);let c=a*this.direction.dot(ra.crossVectors(Xn,ra));if(c<0)return null;let l=a*this.direction.dot(ih.cross(Xn));if(l<0||c+l>o)return null;let h=-a*Xn.dot(nh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class s{constructor(t,e,i,n,r,o,a,c,l,h,d,p,f,u,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,d,p,f,u,x,g)}set(t,e,i,n,r,o,a,c,l,h,d,p,f,u,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=p,m[3]=f,m[7]=u,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*d,u=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+u*l,e[5]=p-x*l,e[9]=-a*c,e[2]=x-p*l,e[6]=u+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,f=c*d,u=l*h,x=l*d;e[0]=p+x*a,e[4]=u*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-u,e[6]=x+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,f=c*d,u=l*h,x=l*d;e[0]=p-x*a,e[4]=-o*d,e[8]=u+f*a,e[1]=f+u*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,f=o*d,u=a*h,x=a*d;e[0]=c*h,e[4]=u*l-f,e[8]=p*l+x,e[1]=c*d,e[5]=x*l+p,e[9]=f*l-u,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,u=a*c,x=a*l;e[0]=c*h,e[4]=x-p*d,e[8]=u*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+u,e[10]=p-x*d}else if(t.order==="XZY"){let p=o*c,f=o*l,u=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+x,e[5]=o*h,e[9]=f*d-u,e[2]=u*d-f,e[6]=a*h,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e0,t,i0)}lookAt(t,e,i){let n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),qn.crossVectors(i,Ii),qn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),qn.crossVectors(i,Ii)),qn.normalize(),oa.crossVectors(Ii,qn),n[0]=qn.x,n[4]=oa.x,n[8]=Ii.x,n[1]=qn.y,n[5]=oa.y,n[9]=Ii.y,n[2]=qn.z,n[6]=oa.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],p=i[9],f=i[13],u=i[2],x=i[6],g=i[10],m=i[14],y=i[3],M=i[7],v=i[11],A=i[15],S=n[0],T=n[4],P=n[8],_=n[12],b=n[1],R=n[5],D=n[9],U=n[13],N=n[2],B=n[6],z=n[10],$=n[14],V=n[3],tt=n[7],ht=n[11],pt=n[15];return r[0]=o*S+a*b+c*N+l*V,r[4]=o*T+a*R+c*B+l*tt,r[8]=o*P+a*D+c*z+l*ht,r[12]=o*_+a*U+c*$+l*pt,r[1]=h*S+d*b+p*N+f*V,r[5]=h*T+d*R+p*B+f*tt,r[9]=h*P+d*D+p*z+f*ht,r[13]=h*_+d*U+p*$+f*pt,r[2]=u*S+x*b+g*N+m*V,r[6]=u*T+x*R+g*B+m*tt,r[10]=u*P+x*D+g*z+m*ht,r[14]=u*_+x*U+g*$+m*pt,r[3]=y*S+M*b+v*N+A*V,r[7]=y*T+M*R+v*B+A*tt,r[11]=y*P+M*D+v*z+A*ht,r[15]=y*_+M*U+v*$+A*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],f=t[14],u=t[3],x=t[7],g=t[11],m=t[15];return u*(+r*c*d-n*l*d-r*a*p+i*l*p+n*a*f-i*c*f)+x*(+e*c*f-e*l*p+r*o*p-n*o*f+n*l*h-r*c*h)+g*(+e*l*d-e*a*f-r*o*d+i*o*f+r*a*h-i*l*h)+m*(-n*a*h-e*c*d+e*a*p+n*o*d-i*o*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],f=t[11],u=t[12],x=t[13],g=t[14],m=t[15],y=d*g*l-x*p*l+x*c*f-a*g*f-d*c*m+a*p*m,M=u*p*l-h*g*l-u*c*f+o*g*f+h*c*m-o*p*m,v=h*x*l-u*d*l+u*a*f-o*x*f-h*a*m+o*d*m,A=u*d*c-h*x*c-u*a*p+o*x*p+h*a*g-o*d*g,S=e*y+i*M+n*v+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(x*p*r-d*g*r-x*n*f+i*g*f+d*n*m-i*p*m)*T,t[2]=(a*g*r-x*c*r+x*n*l-i*g*l-a*n*m+i*c*m)*T,t[3]=(d*c*r-a*p*r-d*n*l+i*p*l+a*n*f-i*c*f)*T,t[4]=M*T,t[5]=(h*g*r-u*p*r+u*n*f-e*g*f-h*n*m+e*p*m)*T,t[6]=(u*c*r-o*g*r-u*n*l+e*g*l+o*n*m-e*c*m)*T,t[7]=(o*p*r-h*c*r+h*n*l-e*p*l-o*n*f+e*c*f)*T,t[8]=v*T,t[9]=(u*d*r-h*x*r-u*i*f+e*x*f+h*i*m-e*d*m)*T,t[10]=(o*x*r-u*a*r+u*i*l-e*x*l-o*i*m+e*a*m)*T,t[11]=(h*a*r-o*d*r-h*i*l+e*d*l+o*i*f-e*a*f)*T,t[12]=A*T,t[13]=(h*x*n-u*d*n+u*i*p-e*x*p-h*i*g+e*d*g)*T,t[14]=(u*a*n-o*x*n-u*i*c+e*x*c+o*i*g-e*a*g)*T,t[15]=(o*d*n-h*a*n+h*i*c-e*d*c-o*i*p+e*a*p)*T,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,p=r*l,f=r*h,u=r*d,x=o*h,g=o*d,m=a*d,y=c*l,M=c*h,v=c*d,A=i.x,S=i.y,T=i.z;return n[0]=(1-(x+m))*A,n[1]=(f+v)*A,n[2]=(u-M)*A,n[3]=0,n[4]=(f-v)*S,n[5]=(1-(p+m))*S,n[6]=(g+y)*S,n[7]=0,n[8]=(u+M)*T,n[9]=(g-y)*T,n[10]=(1-(p+x))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Xs.set(n[0],n[1],n[2]).length(),o=Xs.set(n[4],n[5],n[6]).length(),a=Xs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Zi.copy(this);let l=1/r,h=1/o,d=1/a;return Zi.elements[0]*=l,Zi.elements[1]*=l,Zi.elements[2]*=l,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=d,Zi.elements[9]*=d,Zi.elements[10]*=d,e.setFromRotationMatrix(Zi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Ji,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(i-n),p=(e+t)/(e-t),f=(i+n)/(i-n),u,x;if(c)u=r/(o-r),x=o*r/(o-r);else if(a===Ji)u=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ro)u=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ji,c=!1){let l=this.elements,h=2/(e-t),d=2/(i-n),p=-(e+t)/(e-t),f=-(i+n)/(i-n),u,x;if(c)u=1/(o-r),x=o/(o-r);else if(a===Ji)u=-2/(o-r),x=-(o+r)/(o-r);else if(a===ro)u=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xs=new w,Zi=new jt,e0=new w(0,0,0),i0=new w(1,1,1),qn=new w,oa=new w,Ii=new w,hd=new jt,ud=new Ie,Le=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],d=n[2],p=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Le.DEFAULT_ORDER="XYZ";ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n0=0,dd=new w,qs=new Ie,An=new jt,aa=new w,Wr=new w,s0=new w,r0=new Ie,fd=new w(1,0,0),pd=new w(0,1,0),md=new w(0,0,1),gd={type:"added"},o0={type:"removed"},Ys={type:"childadded",child:null},sh={type:"childremoved",child:null},Xe=class s extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new w,e=new Le,i=new Ie,n=new w(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Gt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(fd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?aa.copy(t):aa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Wr,aa,this.up):An.lookAt(aa,Wr,this.up),this.quaternion.setFromRotationMatrix(An),n&&(An.extractRotation(n.matrixWorld),qs.setFromRotationMatrix(An),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,s0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,r0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),f=o(t.animations),u=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),u.length>0&&(i.nodes=u)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Xe.DEFAULT_UP=new w(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ki=new w,Rn=new w,rh=new w,Cn=new w,Zs=new w,Ks=new w,xd=new w,oh=new w,ah=new w,lh=new w,ch=new _e,hh=new _e,uh=new _e,ln=class s{constructor(t=new w,e=new w,i=new w){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ki.subVectors(t,e),n.cross(Ki);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ki.subVectors(n,e),Rn.subVectors(i,e),rh.subVectors(t,e);let o=Ki.dot(Ki),a=Ki.dot(Rn),c=Ki.dot(rh),l=Rn.dot(Rn),h=Rn.dot(rh),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(l*c-a*h)*p,u=(o*h-a*c)*p;return r.set(1-f-u,u,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Cn.x),c.addScaledVector(o,Cn.y),c.addScaledVector(a,Cn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(t,e),hh.fromBufferAttribute(t,i),uh.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(ch,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(uh,r.z),o}static isFrontFacing(t,e,i,n){return Ki.subVectors(i,e),Rn.subVectors(t,e),Ki.cross(Rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),Ki.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Zs.subVectors(n,i),Ks.subVectors(r,i),oh.subVectors(t,i);let c=Zs.dot(oh),l=Ks.dot(oh);if(c<=0&&l<=0)return e.copy(i);ah.subVectors(t,n);let h=Zs.dot(ah),d=Ks.dot(ah);if(h>=0&&d<=h)return e.copy(n);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Zs,o);lh.subVectors(t,r);let f=Zs.dot(lh),u=Ks.dot(lh);if(u>=0&&f<=u)return e.copy(r);let x=f*l-c*u;if(x<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(Ks,a);let g=h*u-f*d;if(g<=0&&d-h>=0&&f-u>=0)return xd.subVectors(r,n),a=(d-h)/(d-h+(f-u)),e.copy(n).addScaledVector(xd,a);let m=1/(g+x+p);return o=x*m,a=p*m,e.copy(i).addScaledVector(Zs,o).addScaledVector(Ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},la={h:0,s:0,l:0};wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=Qh(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=dh(o,r,t+1/3),this.g=dh(o,r,t),this.b=dh(o,r,t-1/3)}return he.colorSpaceToWorking(this,n),this}setStyle(t,e=ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let i=Pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return he.workingToColorSpace(ai.copy(this),t),Math.round(ne(ai.r*255,0,255))*65536+Math.round(ne(ai.g*255,0,255))*256+Math.round(ne(ai.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(ai.copy(this),e);let i=ai.r,n=ai.g,r=ai.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(n-r)/d+(n<r?6:0);break;case n:c=(r-i)/d+2;break;case r:c=(i-n)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=ye){he.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,n=ai.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(la);let i=to(Yn.h,la.h,e),n=to(Yn.s,la.s,e),r=to(Yn.l,la.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new wt;wt.NAMES=Pf;a0=0,Qi=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=hn,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Fa,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hn&&(i.blending=this.blending),this.side!==In&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ua&&(i.blendSrc=this.blendSrc),this.blendDst!==Fa&&(i.blendDst=this.blendDst),this.blendEquation!==$n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},re=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Le,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},He=new w,ca=new ut,l0=0,Me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Oa,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),n=xe(n,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oa&&(t.usage=this.usage),t}},lo=class extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}},co=class extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ft=class extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}},c0=0,ki=new jt,fh=new Xe,$s=new w,Li=new yi,Xr=new yi,Je=new w,Qt=class s extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tu(t)?co:lo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,i){return ki.makeTranslation(t,e,i),this.applyMatrix4(ki),this}scale(t,e,i){return ki.makeScale(t,e,i),this.applyMatrix4(ki),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Li.min,Xr.min),Li.expandByPoint(Je),Je.addVectors(Li.max,Xr.max),Li.expandByPoint(Je)):(Li.expandByPoint(Xr.min),Li.expandByPoint(Xr.max))}Li.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Je.fromBufferAttribute(a,l),c&&($s.fromBufferAttribute(t,l),Je.add($s)),n=Math.max(n,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new w,c[P]=new w;let l=new w,h=new w,d=new w,p=new ut,f=new ut,u=new ut,x=new w,g=new w;function m(P,_,b){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,_),d.fromBufferAttribute(i,b),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,_),u.fromBufferAttribute(r,b),h.sub(l),d.sub(l),f.sub(p),u.sub(p);let R=1/(f.x*u.y-u.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(u.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-u.x).multiplyScalar(R),a[P].add(x),a[_].add(x),a[b].add(x),c[P].add(g),c[_].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,_=y.length;P<_;++P){let b=y[P],R=b.start,D=b.count;for(let U=R,N=R+D;U<N;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new w,v=new w,A=new w,S=new w;function T(P){A.fromBufferAttribute(n,P),S.copy(A);let _=a[P];M.copy(_),M.sub(A.multiplyScalar(A.dot(_))).normalize(),v.crossVectors(S,_);let R=v.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,_=y.length;P<_;++P){let b=y[P],R=b.start,D=b.count;for(let U=R,N=R+D;U<N;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let n=new w,r=new w,o=new w,a=new w,c=new w,l=new w,h=new w,d=new w;if(t)for(let p=0,f=t.count;p<f;p+=3){let u=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);n.fromBufferAttribute(e,u),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),a.fromBufferAttribute(i,u),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(u,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)n.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,p=new l.constructor(c.length*h),f=0,u=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)p[u++]=l[f++]}return new Me(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let p=l[h],f=t(p,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yd=new jt,us=new ji,ha=new _i,_d=new w,ua=new w,da=new w,fa=new w,ph=new w,pa=new w,vd=new w,ma=new w,Nt=class extends Xe{constructor(t=new Qt,e=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(ph.fromBufferAttribute(d,t),o?pa.addScaledVector(ph,h):pa.addScaledVector(ph.sub(e),h))}e.add(pa)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(ha.containsPoint(us.origin)===!1&&(us.intersectSphere(ha,_d)===null||us.origin.distanceToSquared(_d)>(t.far-t.near)**2))&&(yd.copy(r).invert(),us.copy(t.ray).applyMatrix4(yd),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,x=p.length;u<x;u++){let g=p[u],m=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,A=M;v<A;v+=3){let S=a.getX(v),T=a.getX(v+1),P=a.getX(v+2);n=ga(this,m,t,i,l,h,d,S,T,P),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let u=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=u,m=x;g<m;g+=3){let y=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);n=ga(this,o,t,i,l,h,d,y,M,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let u=0,x=p.length;u<x;u++){let g=p[u],m=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,A=M;v<A;v+=3){let S=v,T=v+1,P=v+2;n=ga(this,m,t,i,l,h,d,S,T,P),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let u=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=u,m=x;g<m;g+=3){let y=g,M=g+1,v=g+2;n=ga(this,o,t,i,l,h,d,y,M,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};Kt=class s extends Qt{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],p=0,f=0;u("z","y","x",-1,-1,i,e,t,o,r,0),u("z","y","x",1,-1,i,e,-t,o,r,1),u("x","z","y",1,1,t,i,e,n,o,2),u("x","z","y",1,-1,t,i,-e,n,o,3),u("x","y","z",1,-1,t,e,i,n,r,4),u("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(d,2));function u(x,g,m,y,M,v,A,S,T,P,_){let b=v/T,R=A/P,D=v/2,U=A/2,N=S/2,B=T+1,z=P+1,$=0,V=0,tt=new w;for(let ht=0;ht<z;ht++){let pt=ht*R-U;for(let Dt=0;Dt<B;Dt++){let Jt=Dt*b-D;tt[x]=Jt*y,tt[g]=pt*M,tt[m]=N,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[m]=S>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(Dt/T),d.push(1-ht/P),$+=1}}for(let ht=0;ht<P;ht++)for(let pt=0;pt<T;pt++){let Dt=p+pt+B*ht,Jt=p+pt+B*(ht+1),le=p+(pt+1)+B*(ht+1),Ot=p+(pt+1)+B*ht;c.push(Dt,Jt,Ot),c.push(Jt,le,Ot),V+=6}a.addGroup(f,V,_),f+=V,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};If={clone:Rs,merge:hi},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ho=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new w,Md=new ut,bd=new ut,We=class extends ho{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Md,bd),e.subVectors(bd,Md)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,js=1,Va=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new We(Js,js,t,e);n.layers=this.layers,this.add(n);let r=new We(Js,js,t,e);r.layers=this.layers,this.add(r);let o=new We(Js,js,t,e);o.layers=this.layers,this.add(o);let a=new We(Js,js,t,e);a.layers=this.layers,this.add(a);let c=new We(Js,js,t,e);c.layers=this.layers,this.add(c);let l=new We(Js,js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,p,f),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},uo=class extends xi{constructor(t=[],e=ws,i,n,r,o,a,c,l,h){super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ga=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new uo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Kt(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:Fn});r.uniforms.tEquirect.value=e;let o=new Nt(n,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=ii),new Va(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Xt=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},p0={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,u=.005;l.inputState.pinching&&p>f+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Dn=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},xs=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Le,this.environmentIntensity=1,this.environmentRotation=new Le,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},fo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oa,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gi=new w,fr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=$i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),n=xe(n,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ui=class extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr=new w,tr=new w,er=new w,ir=new ut,Yr=new ut,Lf=new jt,xa=new w,Zr=new w,ya=new w,Sd=new ut,mh=new ut,Ed=new ut,Vi=class extends Xe{constructor(t=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Qt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fo(e,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new fr(i,3,0,!1)),Qs.setAttribute("uv",new fr(i,2,3,!1))}this.geometry=Qs,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),Lf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;_a(xa.set(-.5,-.5,0),er,o,tr,n,r),_a(Zr.set(.5,-.5,0),er,o,tr,n,r),_a(ya.set(.5,.5,0),er,o,tr,n,r),Sd.set(0,0),mh.set(1,0),Ed.set(1,1);let a=t.ray.intersectTriangle(xa,Zr,ya,!1,qr);if(a===null&&(_a(Zr.set(-.5,.5,0),er,o,tr,n,r),mh.set(0,1),a=t.ray.intersectTriangle(xa,ya,Zr,!1,qr),a===null))return;let c=t.ray.origin.distanceTo(qr);c<t.near||c>t.far||e.push({distance:c,point:qr.clone(),uv:ln.getInterpolation(qr,xa,Zr,ya,Sd,mh,Ed,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Jn=class extends xi{constructor(t=null,e=1,i=1,n,r,o,a,c,l=Ti,h=Ti,d,p){super(null,o,a,c,l,h,n,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pr=class extends Me{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new jt,Td=new jt,va=[],wd=new yi,m0=new jt,Kr=new Nt,$r=new _i,ys=class extends Nt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,m0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),wd.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),$r.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(i),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,nr),Td.multiplyMatrices(i,nr),Kr.matrixWorld=Td,Kr.raycast(t,va);for(let o=0,a=va.length;o<a;o++){let c=va[o];c.instanceId=r,c.object=this,e.push(c)}va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(n*this.count),n,this.count,wl,sn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gh=new w,g0=new w,x0=new Gt,an=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=gh.subVectors(i,e).cross(g0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(gh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||x0.getNormalMatrix(t),n=this.coplanarPoint(gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new _i,y0=new ut(.5,.5),Ma=new w,mr=class{constructor(t=new an,e=new an,i=new an,n=new an,r=new an,o=new an){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ji,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],p=r[6],f=r[7],u=r[8],x=r[9],g=r[10],m=r[11],y=r[12],M=r[13],v=r[14],A=r[15];if(n[0].setComponents(l-o,f-h,m-u,A-y).normalize(),n[1].setComponents(l+o,f+h,m+u,A+y).normalize(),n[2].setComponents(l+a,f+d,m+x,A+M).normalize(),n[3].setComponents(l-a,f-d,m-x,A-M).normalize(),i)n[4].setComponents(c,p,g,v).normalize(),n[5].setComponents(l-c,f-p,m-g,A-v).normalize();else if(n[4].setComponents(l-c,f-p,m-g,A-v).normalize(),e===Ji)n[5].setComponents(l+c,f+p,m+g,A+v).normalize();else if(e===ro)n[5].setComponents(c,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=y0.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ma.x=n.normal.x>0?t.max.x:t.min.x,Ma.y=n.normal.y>0?t.max.y:t.min.y,Ma.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ke=class extends Qi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wa=new w,Xa=new w,Ad=new jt,Jr=new ji,ba=new _i,xh=new w,Rd=new w,_s=class extends Xe{constructor(t=new Qt,e=new ke){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Wa.fromBufferAttribute(e,n-1),Xa.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Wa.distanceTo(Xa);t.setAttribute("lineDistance",new Ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(n),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Ad.copy(n).invert(),Jr.copy(t.ray).applyMatrix4(Ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let x=f,g=u-1;x<g;x+=l){let m=h.getX(x),y=h.getX(x+1),M=Sa(this,t,Jr,c,m,y,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(u-1),g=h.getX(f),m=Sa(this,t,Jr,c,x,g,u-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let x=f,g=u-1;x<g;x+=l){let m=Sa(this,t,Jr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Sa(this,t,Jr,c,u-1,f,u-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Cd=new w,Pd=new w,li=class extends _s{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Cd.fromBufferAttribute(e,n),Pd.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Cd.distanceTo(Pd);t.setAttribute("lineDistance",new Ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jn=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Id=new jt,Rh=new ji,Ea=new _i,Ta=new w,vs=class extends Xe{constructor(t=new Qt,e=new jn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(n),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;Id.copy(n).invert(),Rh.copy(t.ray).applyMatrix4(Id);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let u=p,x=f;u<x;u++){let g=l.getX(u);Ta.fromBufferAttribute(d,g),Ld(Ta,g,c,n,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let u=p,x=f;u<x;u++)Ta.fromBufferAttribute(d,u),Ld(Ta,u,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};je=class extends xi{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends xi{constructor(t,e,i=is,n,r,o,a=Ti,c=Ti,l,h=ar,d=1){if(h!==ar&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mo=class extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},go=class s extends Qt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new w,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let f=i+d/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Un=class s extends Qt{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],p=[],f=[],u=0,x=[],g=i/2,m=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(p,3)),this.setAttribute("uv",new Ft(f,2));function y(){let v=new w,A=new w,S=0,T=(e-t)/i;for(let P=0;P<=r;P++){let _=[],b=P/r,R=b*(e-t)+t;for(let D=0;D<=n;D++){let U=D/n,N=U*c+a,B=Math.sin(N),z=Math.cos(N);A.x=R*B,A.y=-b*i+g,A.z=R*z,d.push(A.x,A.y,A.z),v.set(B,T,z).normalize(),p.push(v.x,v.y,v.z),f.push(U,1-b),_.push(u++)}x.push(_)}for(let P=0;P<n;P++)for(let _=0;_<r;_++){let b=x[_][P],R=x[_+1][P],D=x[_+1][P+1],U=x[_][P+1];(t>0||_!==0)&&(h.push(b,R,U),S+=3),(e>0||_!==r-1)&&(h.push(R,D,U),S+=3)}l.addGroup(m,S,0),m+=S}function M(v){let A=u,S=new ut,T=new w,P=0,_=v===!0?t:e,b=v===!0?1:-1;for(let D=1;D<=n;D++)d.push(0,g*b,0),p.push(0,b,0),f.push(.5,.5),u++;let R=u;for(let D=0;D<=n;D++){let N=D/n*c+a,B=Math.cos(N),z=Math.sin(N);T.x=_*z,T.y=g*b,T.z=_*B,d.push(T.x,T.y,T.z),p.push(0,b,0),S.x=B*.5+.5,S.y=z*.5*b+.5,f.push(S.x,S.y),u++}for(let D=0;D<n;D++){let U=A+D,N=R+D;v===!0?h.push(N,N+1,U):h.push(N+1,N,U),P+=3}l.addGroup(m,P,v===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xo=class s extends Qt{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),l(i),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new w,v=new w,A=new w;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],v),f(e[S+2],A),c(M,v,A,y)}function c(y,M,v,A){let S=A+1,T=[];for(let P=0;P<=S;P++){T[P]=[];let _=y.clone().lerp(v,P/S),b=M.clone().lerp(v,P/S),R=S-P;for(let D=0;D<=R;D++)D===0&&P===S?T[P][D]=_:T[P][D]=_.clone().lerp(b,D/R)}for(let P=0;P<S;P++)for(let _=0;_<2*(S-P)-1;_++){let b=Math.floor(_/2);_%2===0?(p(T[P][b+1]),p(T[P+1][b]),p(T[P][b])):(p(T[P][b+1]),p(T[P+1][b+1]),p(T[P+1][b]))}}function l(y){let M=new w;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new w;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(v,1-A)}u(),d()}function d(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],A=o[y+4],S=Math.max(M,v,A),T=Math.min(M,v,A);S>.9&&T<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function u(){let y=new w,M=new w,v=new w,A=new w,S=new ut,T=new ut,P=new ut;for(let _=0,b=0;_<r.length;_+=9,b+=6){y.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),S.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),A.copy(y).add(M).add(v).divideScalar(3);let R=g(A);x(S,b+0,y,R),x(T,b+2,M,R),x(P,b+4,v,R)}}function x(y,M,v,A){A<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},wa=new w,Aa=new w,yh=new w,Ra=new ln,tn=class extends Qt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(sr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),p={},f=[];for(let u=0;u<c;u+=3){o?(l[0]=o.getX(u),l[1]=o.getX(u+1),l[2]=o.getX(u+2)):(l[0]=u,l[1]=u+1,l[2]=u+2);let{a:x,b:g,c:m}=Ra;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Ra.getNormal(yh),d[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,d[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[2]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let M=(y+1)%3,v=d[y],A=d[M],S=Ra[h[y]],T=Ra[h[M]],P=`${v}_${A}`,_=`${A}_${v}`;_ in p&&p[_]?(yh.dot(p[_].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(T.x,T.y,T.z)),p[_]=null):P in p||(p[P]={index0:l[y],index1:l[M],normal:yh.clone()})}}for(let u in p)if(p[u]){let{index0:x,index1:g}=p[u];wa.fromBufferAttribute(a,x),Aa.fromBufferAttribute(a,g),f.push(wa.x,wa.y,wa.z),f.push(Aa.x,Aa.y,Aa.z)}this.setAttribute("position",new Ft(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(r-1);let h=i[n],p=i[n+1]-h,f=(o-h)/p;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),c=e||(o.isVector2?new ut:new w);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new w,n=[],r=[],o=[],a=new w,c=new jt;for(let f=0;f<=t;f++){let u=f/t;n[f]=this.getTangentAt(u,new w)}r[0]=new w,o[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),p=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(ne(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,u))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let u=1;u<=t;u++)r[u].applyMatrix4(c.makeRotationAxis(n[u],f*u)),o[u].crossVectors(n[u],r[u])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},gr=class extends Fi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*d+this.aX,l=p*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qa=class extends gr{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ca=new w,_h=new iu,vh=new iu,Mh=new iu,Ya=class extends Fi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new w){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%r]:(Ca.subVectors(n[0],n[1]).add(n[0]),l=Ca);let d=n[a%r],p=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Ca.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,u=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),u<1e-4&&(u=x),g<1e-4&&(g=x),_h.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,u,x,g),vh.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,u,x,g),Mh.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,u,x,g)}else this.curveType==="catmullrom"&&(_h.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),vh.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Mh.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return i.set(_h.calc(c),vh.calc(c),Mh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new w().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};yo=class extends Fi{constructor(t=new ut,e=new ut,i=new ut,n=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ut){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(io(t,n.x,r.x,o.x,a.x),io(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends Fi{constructor(t=new w,e=new w,i=new w,n=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new w){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(io(t,n.x,r.x,o.x,a.x),io(t,n.y,r.y,o.y,a.y),io(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends Fi{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends Fi{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Fi{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(eo(t,n.x,r.x,o.x),eo(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Fi{constructor(t=new w,e=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new w){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(eo(t,n.x,r.x,o.x),eo(t,n.y,r.y,o.y),eo(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,c=n[o===0?o:o-1],l=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(Dd(a,c.x,l.x,h.x,d.x),Dd(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ut().fromArray(n))}return this}},Ch=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:Ya,CubicBezierCurve:yo,CubicBezierCurve3:Za,EllipseCurve:gr,LineCurve:_o,LineCurve3:Ka,QuadraticBezierCurve:vo,QuadraticBezierCurve3:$a,SplineCurve:Mo}),Ja=class extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ch[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Ch[n.type]().fromJSON(n))}return this}},bo=class extends Ja{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new _o(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new vo(this.currentPoint.clone(),new ut(t,e),new ut(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new yo(this.currentPoint.clone(),new ut(t,e),new ut(i,n),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Mo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,r,o,a,c),this}absellipse(t,e,i,n,r,o,a,c){let l=new gr(t,e,i,n,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xr=class extends bo{constructor(t){super(t),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new bo().fromJSON(n))}return this}};Lh=class{static triangulate(t,e,i=2){return w0(t,e,i)}},ps=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Fd(t),Nd(i,t);let o=t.length;e.forEach(Fd);for(let c=0;c<e.length;c++)n.push(o),o+=e[c].length,Nd(i,e[c]);let a=Lh.triangulate(i,n);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};wo=class s extends Qt{constructor(t=new xr([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Ft(n,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:G0,M,v=!1,A,S,T,P;m&&(M=m.getSpacedPoints(h),v=!0,p=!1,A=m.computeFrenetFrames(h,!1),S=new w,T=new w,P=new w),p||(g=0,f=0,u=0,x=0);let _=a.extractPoints(l),b=_.shape,R=_.holes;if(!ps.isClockWise(b)){b=b.reverse();for(let W=0,K=R.length;W<K;W++){let q=R[W];ps.isClockWise(q)&&(R[W]=q.reverse())}}function U(W){let q=10000000000000001e-36,Z=W[0];for(let rt=1;rt<=W.length;rt++){let et=rt%W.length,ot=W[et],zt=ot.x-Z.x,Yt=ot.y-Z.y,I=zt*zt+Yt*Yt,E=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(Z.x),Math.abs(Z.y)),k=q*E*E;if(I<=k){W.splice(et,1),rt--;continue}Z=ot}}U(b),R.forEach(U);let N=R.length,B=b;for(let W=0;W<N;W++){let K=R[W];b=b.concat(K)}function z(W,K,q){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(K,q)}let $=b.length;function V(W,K,q){let Z,rt,et,ot=W.x-K.x,zt=W.y-K.y,Yt=q.x-W.x,I=q.y-W.y,E=ot*ot+zt*zt,k=ot*I-zt*Yt;if(Math.abs(k)>Number.EPSILON){let Y=Math.sqrt(E),nt=Math.sqrt(Yt*Yt+I*I),J=K.x-zt/Y,Lt=K.y+ot/Y,ft=q.x-I/nt,Ct=q.y+Yt/nt,Pt=((ft-J)*I-(Ct-Lt)*Yt)/(ot*I-zt*Yt);Z=J+ot*Pt-W.x,rt=Lt+zt*Pt-W.y;let at=Z*Z+rt*rt;if(at<=2)return new ut(Z,rt);et=Math.sqrt(at/2)}else{let Y=!1;ot>Number.EPSILON?Yt>Number.EPSILON&&(Y=!0):ot<-Number.EPSILON?Yt<-Number.EPSILON&&(Y=!0):Math.sign(zt)===Math.sign(I)&&(Y=!0),Y?(Z=-zt,rt=ot,et=Math.sqrt(E)):(Z=ot,rt=zt,et=Math.sqrt(E/2))}return new ut(Z/et,rt/et)}let tt=[];for(let W=0,K=B.length,q=K-1,Z=W+1;W<K;W++,q++,Z++)q===K&&(q=0),Z===K&&(Z=0),tt[W]=V(B[W],B[q],B[Z]);let ht=[],pt,Dt=tt.concat();for(let W=0,K=N;W<K;W++){let q=R[W];pt=[];for(let Z=0,rt=q.length,et=rt-1,ot=Z+1;Z<rt;Z++,et++,ot++)et===rt&&(et=0),ot===rt&&(ot=0),pt[Z]=V(q[Z],q[et],q[ot]);ht.push(pt),Dt=Dt.concat(pt)}let Jt;if(g===0)Jt=ps.triangulateShape(B,R);else{let W=[],K=[];for(let q=0;q<g;q++){let Z=q/g,rt=f*Math.cos(Z*Math.PI/2),et=u*Math.sin(Z*Math.PI/2)+x;for(let ot=0,zt=B.length;ot<zt;ot++){let Yt=z(B[ot],tt[ot],et);St(Yt.x,Yt.y,-rt),Z===0&&W.push(Yt)}for(let ot=0,zt=N;ot<zt;ot++){let Yt=R[ot];pt=ht[ot];let I=[];for(let E=0,k=Yt.length;E<k;E++){let Y=z(Yt[E],pt[E],et);St(Y.x,Y.y,-rt),Z===0&&I.push(Y)}Z===0&&K.push(I)}}Jt=ps.triangulateShape(W,K)}let le=Jt.length,Ot=u+x;for(let W=0;W<$;W++){let K=p?z(b[W],Dt[W],Ot):b[W];v?(T.copy(A.normals[0]).multiplyScalar(K.x),S.copy(A.binormals[0]).multiplyScalar(K.y),P.copy(M[0]).add(T).add(S),St(P.x,P.y,P.z)):St(K.x,K.y,0)}for(let W=1;W<=h;W++)for(let K=0;K<$;K++){let q=p?z(b[K],Dt[K],Ot):b[K];v?(T.copy(A.normals[W]).multiplyScalar(q.x),S.copy(A.binormals[W]).multiplyScalar(q.y),P.copy(M[W]).add(T).add(S),St(P.x,P.y,P.z)):St(q.x,q.y,d/h*W)}for(let W=g-1;W>=0;W--){let K=W/g,q=f*Math.cos(K*Math.PI/2),Z=u*Math.sin(K*Math.PI/2)+x;for(let rt=0,et=B.length;rt<et;rt++){let ot=z(B[rt],tt[rt],Z);St(ot.x,ot.y,d+q)}for(let rt=0,et=R.length;rt<et;rt++){let ot=R[rt];pt=ht[rt];for(let zt=0,Yt=ot.length;zt<Yt;zt++){let I=z(ot[zt],pt[zt],Z);v?St(I.x,I.y+M[h-1].y,M[h-1].x+q):St(I.x,I.y,d+q)}}}j(),it();function j(){let W=n.length/3;if(p){let K=0,q=$*K;for(let Z=0;Z<le;Z++){let rt=Jt[Z];_t(rt[2]+q,rt[1]+q,rt[0]+q)}K=h+g*2,q=$*K;for(let Z=0;Z<le;Z++){let rt=Jt[Z];_t(rt[0]+q,rt[1]+q,rt[2]+q)}}else{for(let K=0;K<le;K++){let q=Jt[K];_t(q[2],q[1],q[0])}for(let K=0;K<le;K++){let q=Jt[K];_t(q[0]+$*h,q[1]+$*h,q[2]+$*h)}}i.addGroup(W,n.length/3-W,0)}function it(){let W=n.length/3,K=0;xt(B,K),K+=B.length;for(let q=0,Z=R.length;q<Z;q++){let rt=R[q];xt(rt,K),K+=rt.length}i.addGroup(W,n.length/3-W,1)}function xt(W,K){let q=W.length;for(;--q>=0;){let Z=q,rt=q-1;rt<0&&(rt=W.length-1);for(let et=0,ot=h+g*2;et<ot;et++){let zt=$*et,Yt=$*(et+1),I=K+Z+zt,E=K+rt+zt,k=K+rt+Yt,Y=K+Z+Yt;st(I,E,k,Y)}}}function St(W,K,q){c.push(W),c.push(K),c.push(q)}function _t(W,K,q){mt(W),mt(K),mt(q);let Z=n.length/3,rt=y.generateTopUV(i,n,Z-3,Z-2,Z-1);L(rt[0]),L(rt[1]),L(rt[2])}function st(W,K,q,Z){mt(W),mt(K),mt(Z),mt(K),mt(q),mt(Z);let rt=n.length/3,et=y.generateSideWallUV(i,n,rt-6,rt-3,rt-2,rt-1);L(et[0]),L(et[1]),L(et[3]),L(et[1]),L(et[2]),L(et[3])}function mt(W){n.push(c[W*3+0]),n.push(c[W*3+1]),n.push(c[W*3+2])}function L(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return W0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ch[n.type]().fromJSON(n)),new s(i,t.options)}},G0={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[n*3],h=t[n*3+1];return[new ut(r,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],p=t[n*3],f=t[n*3+1],u=t[n*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-d),new ut(p,1-u),new ut(x,1-m)]:[new ut(a,1-c),new ut(h,1-d),new ut(f,1-u),new ut(g,1-m)]}};_r=class s extends xo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ao=class s extends xo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ni=class s extends Qt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,d=t/a,p=e/c,f=[],u=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*p-o;for(let M=0;M<l;M++){let v=M*d-r;u.push(v,-y,0),x.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let M=y+l*m,v=y+l*(m+1),A=y+1+l*(m+1),S=y+1+l*m;f.push(M,v,S),f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ro=class s extends Qt{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],c=[],l=[],h=[],d=t,p=(e-t)/n,f=new w,u=new ut;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),u.x=(f.x/e+1)/2,u.y=(f.y/e+1)/2,h.push(u.x,u.y)}d+=p}for(let x=0;x<n;x++){let g=x*(i+1);for(let m=0;m<i;m++){let y=m+g,M=y,v=y+i+1,A=y+i+2,S=y+1;a.push(M,v,S),a.push(v,A,S)}}this.setIndex(a),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Co=class s extends Qt{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new w,p=new w,f=[],u=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],M=m/i,v=0;m===0&&o===0?v=.5/e:m===i&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let S=A/e;d.x=-t*Math.cos(n+S*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(n+S*r)*Math.sin(o+M*a),u.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),g.push(S+v,1-M),y.push(l++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let M=h[m][y+1],v=h[m][y],A=h[m+1][y],S=h[m+1][y+1];(m!==0||o>0)&&f.push(M,v,S),(m!==i-1||c<Math.PI)&&f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bs=class s extends Qt{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],c=[],l=[],h=new w,d=new w,p=new w;for(let f=0;f<=i;f++)for(let u=0;u<=n;u++){let x=u/n*r,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(u/n),l.push(f/i)}for(let f=1;f<=i;f++)for(let u=1;u<=n;u++){let x=(n+1)*f+u-1,g=(n+1)*(f-1)+u-1,m=(n+1)*(f-1)+u,y=(n+1)*f+u;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},be=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Le,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ja=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ss=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends Ss{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Th:r=t,a=2*e-i;break;case wh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Th:o=t,c=2*i-e;break;case wh:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,u=(i-e)/(n-e),x=u*u,g=x*u,m=-p*g+2*p*x-p*u,y=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*u+1,M=(-1-f)*g+(1.5+f)*x+.5*u,v=f*g-f*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+y*o[l+A]+M*o[c+A]+v*o[d+A];return r}},el=class extends Ss{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*d+o[c+p]*h;return r}},il=class extends Ss{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Bi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=La(e,this.TimeBufferType),this.values=La(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:La(t.times,Array),values:La(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&X0(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Da,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let d=a*i,p=d-i,f=d+i;for(let u=0;u!==i;++u){let x=e[d+u];if(x!==e[p+u]||x!==e[f+u]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,p=o*i;for(let f=0;f!==i;++f)e[p+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Bi.prototype.ValueTypeName="";Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Ba;Qn=class extends Bi{constructor(t,e,i){super(t,e,i)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=no;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;nl=class extends Bi{constructor(t,e,i,n){super(t,e,i,n)}};nl.prototype.ValueTypeName="color";sl=class extends Bi{constructor(t,e,i,n){super(t,e,i,n)}};sl.prototype.ValueTypeName="number";rl=class extends Ss{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},Po=class extends Bi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;ts=class extends Bi{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=no;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;ol=class extends Bi{constructor(t,e,i,n){super(t,e,i,n)}};ol.prototype.ValueTypeName="vector";al=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let f=l[d],u=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bf=new al,ll=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";Es=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},en=class extends Es{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bh=new jt,Bd=new w,Od=new w,cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zd=new jt,jr=new w,Sh=new w,Dh=class extends cl{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),jr.setFromMatrixPosition(t.matrixWorld),i.position.copy(jr),Sh.copy(i.position),Sh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Sh),i.updateMatrixWorld(),n.makeTranslation(-jr.x,-jr.y,-jr.z),zd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd,i.coordinateSystem,i.reversedDepth)}},wi=class extends Es{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Io=class extends ho{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uh=class extends cl{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dn=class extends Es{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ts=class extends Es{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},hl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Lo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},nu="\\[\\]\\.:\\/",q0=new RegExp("["+nu+"]","g"),su="[^"+nu+"]",Y0="[^"+nu.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",su),K0=/(WCOD+)?/.source.replace("WCOD",Y0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),j0=new RegExp("^"+Z0+K0+$0+J0+"$"),Q0=["material","materials","bones","map"],Fh=class{constructor(t,e,i){let n=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(t){let e=j0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Q0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Fh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];yv=new Float32Array(1),Hd=new jt,es=class{constructor(t,e,i=0,n=1/0){this.ray=new ji(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(t,e=!0,i=[]){return Nh(t,this,i,e),i.sort(kd),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Nh(t[n],this,i,e);return i.sort(kd),i}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function ap(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function rg(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,u)=>f.start-u.start);let p=0;for(let f=1;f<d.length;f++){let u=d[p],x=d[f];x.start<=u.start+u.count+1?u.count=Math.max(u.count,x.start+x.count-u.start):(++p,d[p]=x)}d.length=p+1;for(let f=0,u=d.length;f<u;f++){let x=d[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}function Hx(s,t,e,i,n,r,o){let a=new wt(0),c=r===!0?0:1,l,h,d=null,p=0,f=null;function u(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,A=u(M);A===null?m(a,c):A&&A.isColor&&(m(A,1),v=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){let A=u(v);A&&(A.isCubeTexture||A.mapping===Do)?(h===void 0&&(h=new Nt(new Kt(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:Rs(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Cs.copy(v.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(Cs)),h.material.toneMapped=he.getTransfer(A.colorSpace)!==ve,(d!==A||p!==A.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=A,p=A.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Nt(new Ni(2,2),new Di({name:"BackgroundMaterial",uniforms:Rs(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=he.getTransfer(A.colorSpace)!==ve,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||p!==A.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=A,p=A.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(sc,eu(s)),i.buffers.color.setClear(sc.r,sc.g,sc.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:x,addToRenderList:g,dispose:y}}function kx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null),r=n,o=!1;function a(b,R,D,U,N){let B=!1,z=d(U,D,R);r!==z&&(r=z,l(r.object)),B=f(b,U,D,N),B&&u(b,U,D,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(b,R,D,U),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function d(b,R,D){let U=D.wireframe===!0,N=i[b.id];N===void 0&&(N={},i[b.id]=N);let B=N[R.id];B===void 0&&(B={},N[R.id]=B);let z=B[U];return z===void 0&&(z=p(c()),B[U]=z),z}function p(b){let R=[],D=[],U=[];for(let N=0;N<e;N++)R[N]=0,D[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,R,D,U){let N=r.attributes,B=R.attributes,z=0,$=D.getAttributes();for(let V in $)if($[V].location>=0){let ht=N[V],pt=B[V];if(pt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),ht===void 0||ht.attribute!==pt||pt&&ht.data!==pt.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function u(b,R,D,U){let N={},B=R.attributes,z=0,$=D.getAttributes();for(let V in $)if($[V].location>=0){let ht=B[V];ht===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));let pt={};pt.attribute=ht,ht&&ht.data&&(pt.data=ht.data),N[V]=pt,z++}r.attributes=N,r.attributesNum=z,r.index=U}function x(){let b=r.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function g(b){m(b,0)}function m(b,R){let D=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;D[b]=1,U[b]===0&&(s.enableVertexAttribArray(b),U[b]=1),N[b]!==R&&(s.vertexAttribDivisor(b,R),N[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let D=0,U=R.length;D<U;D++)R[D]!==b[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function M(b,R,D,U,N,B,z){z===!0?s.vertexAttribIPointer(b,R,D,N,B):s.vertexAttribPointer(b,R,D,U,N,B)}function v(b,R,D,U){x();let N=U.attributes,B=D.getAttributes(),z=R.defaultAttributeValues;for(let $ in B){let V=B[$];if(V.location>=0){let tt=N[$];if(tt===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),tt!==void 0){let ht=tt.normalized,pt=tt.itemSize,Dt=t.get(tt);if(Dt===void 0)continue;let Jt=Dt.buffer,le=Dt.type,Ot=Dt.bytesPerElement,j=le===s.INT||le===s.UNSIGNED_INT||tt.gpuType===Sl;if(tt.isInterleavedBufferAttribute){let it=tt.data,xt=it.stride,St=tt.offset;if(it.isInstancedInterleavedBuffer){for(let _t=0;_t<V.locationSize;_t++)m(V.location+_t,it.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let _t=0;_t<V.locationSize;_t++)g(V.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let _t=0;_t<V.locationSize;_t++)M(V.location+_t,pt/V.locationSize,le,ht,xt*Ot,(St+pt/V.locationSize*_t)*Ot,j)}else{if(tt.isInstancedBufferAttribute){for(let it=0;it<V.locationSize;it++)m(V.location+it,tt.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let it=0;it<V.locationSize;it++)g(V.location+it);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let it=0;it<V.locationSize;it++)M(V.location+it,pt/V.locationSize,le,ht,pt*Ot,pt/V.locationSize*it*Ot,j)}}else if(z!==void 0){let ht=z[$];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(V.location,ht);break;case 3:s.vertexAttrib3fv(V.location,ht);break;case 4:s.vertexAttrib4fv(V.location,ht);break;default:s.vertexAttrib1fv(V.location,ht)}}}}y()}function A(){P();for(let b in i){let R=i[b];for(let D in R){let U=R[D];for(let N in U)h(U[N].object),delete U[N];delete R[D]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let D in R){let U=R[D];for(let N in U)h(U[N].object),delete U[N];delete R[D]}delete i[b.id]}function T(b){for(let R in i){let D=i[R];if(D[b.id]===void 0)continue;let U=D[b.id];for(let N in U)h(U[N].object),delete U[N];delete D[b.id]}}function P(){_(),o=!0,r!==n&&(r=n,l(r.object))}function _(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Vx(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let f=0;for(let u=0;u<d;u++)f+=h[u];e.update(f,i,1)}function c(l,h,d,p){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let u=0;u<l.length;u++)o(l[u],h[u],p[u]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,d);let u=0;for(let x=0;x<d;x++)u+=h[x]*p[x];e.update(u,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(T){return!(T!==ci&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===Mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==nn&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==sn&&!P)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=u>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:S}}function Wx(s){let t=this,e=null,i=0,n=!1,r=!1,o=new an,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||i!==0||n;return n=p,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,f){let u=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!n||u===null||u.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,M=y*4,v=m.clippingState||null;c.value=v,v=h(u,p,M,f);for(let A=0;A!==M;++A)v[A]=e[A];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,p,f,u){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,u!==!0||g===null){let m=f+x*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Xx(s){let t=new WeakMap;function e(o,a){return a===vl?o.mapping=ws:a===Ml&&(o.mapping=As),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===vl||a===Ml)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ga(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function Yx(s){let t=[],e=[],i=[],n=s,r=s-wr+1+Of.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let c=1/a;o>s-wr?c=Of[o-s+wr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,u=6,x=3,g=2,m=1,y=new Float32Array(x*u*f),M=new Float32Array(g*u*f),v=new Float32Array(m*u*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,P=S>2?0:-1,_=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(_,x*u*S),M.set(p,g*u*S);let b=[S,S,S,S,S,S];v.set(b,m*u*S)}let A=new Qt;A.setAttribute("position",new Me(y,x)),A.setAttribute("uv",new Me(M,g)),A.setAttribute("faceIndex",new Me(v,m)),t.push(A),n>wr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function kf(s,t,e){let i=new un(s,t,e);return i.texture.mapping=Do,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rc(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Zx(s,t,e){let i=new Float32Array(Ls),n=new w(0,1,0);return new Di({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Vf(){return new Di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Gf(){return new Di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Kx(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===vl||c===Ml,h=c===ws||c===As;if(l||h){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new ac(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ac(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function n(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function $x(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&cr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Jx(s,t,e,i){let n={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let u in p.attributes)t.remove(p.attributes[u]);p.removeEventListener("dispose",o),delete n[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return n[p.id]===!0||(p.addEventListener("dispose",o),n[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let f in p)t.update(p[f],s.ARRAY_BUFFER)}function l(d){let p=[],f=d.index,u=d.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let M=0,v=y.length;M<v;M+=3){let A=y[M+0],S=y[M+1],T=y[M+2];p.push(A,S,S,T,T,A)}}else if(u!==void 0){let y=u.array;x=u.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let A=M+0,S=M+1,T=M+2;p.push(A,S,S,T,T,A)}}else return;let g=new(tu(p)?co:lo)(p,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let p=r.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function jx(s,t,e){let i;function n(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){s.drawElements(i,f,r,p*o),e.update(f,i,1)}function l(p,f,u){u!==0&&(s.drawElementsInstanced(i,f,r,p*o,u),e.update(f,i,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,u);let g=0;for(let m=0;m<u;m++)g+=f[m];e.update(g,i,1)}function d(p,f,u,x){if(u===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)l(p[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,x,0,u);let m=0;for(let y=0;y<u;y++)m+=f[y]*x[y];e.update(m,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Qx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ty(s,t,e){let i=new WeakMap,n=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==d){let _=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),u===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*A*4*d),T=new ao(S,v,A,d);T.type=sn,T.needsUpdate=!0;let P=M*4;for(let b=0;b<d;b++){let R=g[b],D=m[b],U=y[b],N=v*A*4*b;for(let B=0;B<R.count;B++){let z=B*P;f===!0&&(n.fromBufferAttribute(R,B),S[N+z+0]=n.x,S[N+z+1]=n.y,S[N+z+2]=n.z,S[N+z+3]=0),u===!0&&(n.fromBufferAttribute(D,B),S[N+z+4]=n.x,S[N+z+5]=n.y,S[N+z+6]=n.z,S[N+z+7]=0),x===!0&&(n.fromBufferAttribute(U,B),S[N+z+8]=n.x,S[N+z+9]=n.y,S[N+z+10]=n.z,S[N+z+11]=U.itemSize===4?n.w:1)}}p={count:d,texture:T,size:new ut(v,A)},i.set(a,p),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let u=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",u),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function ey(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(n.get(d)!==l&&(t.update(d),n.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==l&&(p.update(),n.set(p,l))}return d}function o(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function Rr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Xf[n];if(r===void 0&&(r=new Float32Array(n),Xf[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function cc(s,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function iy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ny(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function ry(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function oy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Kf.set(i),s.uniformMatrix2fv(this.addr,!1,Kf),Ze(e,i)}}function ay(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Zf.set(i),s.uniformMatrix3fv(this.addr,!1,Zf),Ze(e,i)}}function ly(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Yf.set(i),s.uniformMatrix4fv(this.addr,!1,Yf),Ze(e,i)}}function cy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function uy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function fy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function my(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function gy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function xy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Wf.compareFunction=Jh,r=Wf):r=lp,e.setTexture2D(t||r,n)}function yy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||hp,n)}function _y(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||up,n)}function vy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||cp,n)}function My(s){switch(s){case 5126:return iy;case 35664:return ny;case 35665:return sy;case 35666:return ry;case 35674:return oy;case 35675:return ay;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return vy}}function by(s,t){s.uniform1fv(this.addr,t)}function Sy(s,t){let e=Rr(t,this.size,2);s.uniform2fv(this.addr,e)}function Ey(s,t){let e=Rr(t,this.size,3);s.uniform3fv(this.addr,e)}function Ty(s,t){let e=Rr(t,this.size,4);s.uniform4fv(this.addr,e)}function wy(s,t){let e=Rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ay(s,t){let e=Rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ry(s,t){let e=Rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Cy(s,t){s.uniform1iv(this.addr,t)}function Py(s,t){s.uniform2iv(this.addr,t)}function Iy(s,t){s.uniform3iv(this.addr,t)}function Ly(s,t){s.uniform4iv(this.addr,t)}function Dy(s,t){s.uniform1uiv(this.addr,t)}function Uy(s,t){s.uniform2uiv(this.addr,t)}function Fy(s,t){s.uniform3uiv(this.addr,t)}function Ny(s,t){s.uniform4uiv(this.addr,t)}function By(s,t,e){let i=this.cache,n=t.length,r=cc(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||lp,r[o])}function Oy(s,t,e){let i=this.cache,n=t.length,r=cc(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||hp,r[o])}function zy(s,t,e){let i=this.cache,n=t.length,r=cc(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||up,r[o])}function Hy(s,t,e){let i=this.cache,n=t.length,r=cc(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||cp,r[o])}function ky(s){switch(s){case 5126:return by;case 35664:return Sy;case 35665:return Ey;case 35666:return Ty;case 35674:return wy;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Uy;case 36295:return Fy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Hy}}function $f(s,t){s.seq.push(t),s.map[t.id]=t}function Vy(s,t,e){let i=s.name,n=i.length;for(du.lastIndex=0;;){let r=du.exec(i),o=du.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){$f(e,l===void 0?new fu(a,s,t):new pu(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new mu(a),$f(e,d)),e=d}}}function Jf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function Xy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function qy(s){he._getMatrix(jf,he.workingColorSpace,s);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case so:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Qf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Xy(s.getShaderSource(t),a)}else return r}function Yy(s,t){let e=qy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zy(s,t){let e;switch(t){case uf:e="Linear";break;case df:e="Reinhard";break;case ff:e="Cineon";break;case _l:e="ACESFilmic";break;case mf:e="AgX";break;case gf:e="Neutral";break;case pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ky(){he.getLuminanceCoefficients(oc);let s=oc.x.toFixed(4),t=oc.y.toFixed(4),e=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $y(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Jy(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jy(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function zo(s){return s!==""}function tp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ep(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function gu(s){return s.replace(Qy,e_)}function e_(s,t){let e=ee[t];if(e===void 0){let i=t_.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gu(e)}function ip(s){return s.replace(i_,n_)}function n_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function np(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function s_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ul?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function r_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ws:case As:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function o_(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case As:t="ENVMAP_MODE_REFRACTION";break}return t}function a_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case kh:t="ENVMAP_BLENDING_MULTIPLY";break;case cf:t="ENVMAP_BLENDING_MIX";break;case hf:t="ENVMAP_BLENDING_ADD";break}return t}function l_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function c_(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=s_(e),l=r_(e),h=o_(e),d=a_(e),p=l_(e),f=$y(e),u=Jy(r),x=n.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(zo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(zo).join(`
`),m.length>0&&(m+=`
`)):(g=[np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),m=[np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?ee.tonemapping_pars_fragment:"",e.toneMapping!==Nn?Zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Yy("linearToOutputTexel",e.outputColorSpace),Ky(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),o=gu(o),o=tp(o,e),o=ep(o,e),a=gu(a),a=tp(a,e),a=ep(a,e),o=ip(o),a=ip(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+g+o,v=y+m+a,A=Jf(n,n.VERTEX_SHADER,M),S=Jf(n,n.FRAGMENT_SHADER,v);n.attachShader(x,A),n.attachShader(x,S),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function T(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(x)||"",U=n.getShaderInfoLog(A)||"",N=n.getShaderInfoLog(S)||"",B=D.trim(),z=U.trim(),$=N.trim(),V=!0,tt=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,A,S);else{let ht=Qf(n,A,"vertex"),pt=Qf(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+ht+`
`+pt)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||$==="")&&(tt=!1);tt&&(R.diagnostics={runnable:V,programLog:B,vertexShader:{log:z,prefix:g},fragmentShader:{log:$,prefix:m}})}n.deleteShader(A),n.deleteShader(S),P=new Ar(n,x),_=jy(n,x)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(x,Gy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=S,this}function u_(s,t,e,i,n,r,o){let a=new ur,c=new xu,l=new Set,h=[],d=n.logarithmicDepthBuffer,p=n.vertexTextures,f=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,R,D,U){let N=D.fog,B=U.geometry,z=_.isMeshStandardMaterial?D.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||z),V=$&&$.mapping===Do?$.image.height:null,tt=u[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let ht=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pt=ht!==void 0?ht.length:0,Dt=0;B.morphAttributes.position!==void 0&&(Dt=1),B.morphAttributes.normal!==void 0&&(Dt=2),B.morphAttributes.color!==void 0&&(Dt=3);let Jt,le,Ot,j;if(tt){let ge=pn[tt];Jt=ge.vertexShader,le=ge.fragmentShader}else Jt=_.vertexShader,le=_.fragmentShader,c.update(_),Ot=c.getVertexShaderID(_),j=c.getFragmentShaderID(_);let it=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),St=U.isInstancedMesh===!0,_t=U.isBatchedMesh===!0,st=!!_.map,mt=!!_.matcap,L=!!$,W=!!_.aoMap,K=!!_.lightMap,q=!!_.bumpMap,Z=!!_.normalMap,rt=!!_.displacementMap,et=!!_.emissiveMap,ot=!!_.metalnessMap,zt=!!_.roughnessMap,Yt=_.anisotropy>0,I=_.clearcoat>0,E=_.dispersion>0,k=_.iridescence>0,Y=_.sheen>0,nt=_.transmission>0,J=Yt&&!!_.anisotropyMap,Lt=I&&!!_.clearcoatMap,ft=I&&!!_.clearcoatNormalMap,Ct=I&&!!_.clearcoatRoughnessMap,Pt=k&&!!_.iridescenceMap,at=k&&!!_.iridescenceThicknessMap,bt=Y&&!!_.sheenColorMap,Wt=Y&&!!_.sheenRoughnessMap,Ut=!!_.specularMap,vt=!!_.specularColorMap,te=!!_.specularIntensityMap,F=nt&&!!_.transmissionMap,dt=nt&&!!_.thicknessMap,gt=!!_.gradientMap,Tt=!!_.alphaMap,lt=_.alphaTest>0,Q=!!_.alphaHash,It=!!_.extensions,Zt=Nn;_.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Zt=s.toneMapping);let Ae={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:Jt,fragmentShader:le,defines:_.defines,customVertexShaderID:Ot,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:_t,batchingColor:_t&&U._colorsTexture!==null,instancing:St,instancingColor:St&&U.instanceColor!==null,instancingMorph:St&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:gs,alphaToCoverage:!!_.alphaToCoverage,map:st,matcap:mt,envMap:L,envMapMode:L&&$.mapping,envMapCubeUVHeight:V,aoMap:W,lightMap:K,bumpMap:q,normalMap:Z,displacementMap:p&&rt,emissiveMap:et,normalMapObjectSpace:Z&&_.normalMapType===vf,normalMapTangentSpace:Z&&_.normalMapType===$h,metalnessMap:ot,roughnessMap:zt,anisotropy:Yt,anisotropyMap:J,clearcoat:I,clearcoatMap:Lt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Ct,dispersion:E,iridescence:k,iridescenceMap:Pt,iridescenceThicknessMap:at,sheen:Y,sheenColorMap:bt,sheenRoughnessMap:Wt,specularMap:Ut,specularColorMap:vt,specularIntensityMap:te,transmission:nt,transmissionMap:F,thicknessMap:dt,gradientMap:gt,opaque:_.transparent===!1&&_.blending===hn&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:lt,alphaHash:Q,combine:_.combine,mapUv:st&&x(_.map.channel),aoMapUv:W&&x(_.aoMap.channel),lightMapUv:K&&x(_.lightMap.channel),bumpMapUv:q&&x(_.bumpMap.channel),normalMapUv:Z&&x(_.normalMap.channel),displacementMapUv:rt&&x(_.displacementMap.channel),emissiveMapUv:et&&x(_.emissiveMap.channel),metalnessMapUv:ot&&x(_.metalnessMap.channel),roughnessMapUv:zt&&x(_.roughnessMap.channel),anisotropyMapUv:J&&x(_.anisotropyMap.channel),clearcoatMapUv:Lt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ft&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&x(_.sheenRoughnessMap.channel),specularMapUv:Ut&&x(_.specularMap.channel),specularColorMapUv:vt&&x(_.specularColorMap.channel),specularIntensityMapUv:te&&x(_.specularIntensityMap.channel),transmissionMapUv:F&&x(_.transmissionMap.channel),thicknessMapUv:dt&&x(_.thicknessMap.channel),alphaMapUv:Tt&&x(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Z||Yt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(st||Tt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Zt,decodeVideoTexture:st&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:et&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Oe,flipSided:_.side===ni,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:It&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&_.extensions.multiDraw===!0||_t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function m(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(y(b,_),M(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function y(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let b=u[_.type],R;if(b){let D=pn[b];R=If.clone(D.uniforms)}else R=_.uniforms;return R}function A(_,b){let R;for(let D=0,U=h.length;D<U;D++){let N=h[D];if(N.cacheKey===b){R=N,++R.usedTimes;break}}return R===void 0&&(R=new c_(s,b,_,r),h.push(R)),R}function S(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function T(_){c.remove(_)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:P}}function d_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function f_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function sp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function rp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d,p,f,u,x,g){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:p,material:f,groupOrder:u,renderOrder:d.renderOrder,z:x,group:g},s[t]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=f,m.groupOrder=u,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,p,f,u,x,g){let m=o(d,p,f,u,x,g);f.transmission>0?i.push(m):f.transparent===!0?n.push(m):e.push(m)}function c(d,p,f,u,x,g){let m=o(d,p,f,u,x,g);f.transmission>0?i.unshift(m):f.transparent===!0?n.unshift(m):e.unshift(m)}function l(d,p){e.length>1&&e.sort(d||f_),i.length>1&&i.sort(p||sp),n.length>1&&n.sort(p||sp)}function h(){for(let d=t,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:c,finish:h,sort:l}}function p_(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new rp,s.set(i,[o])):n>=r.length?(o=new rp,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function m_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new wt};break;case"SpotLight":e={position:new w,direction:new w,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new w,halfWidth:new w,halfHeight:new w};break}return s[t.id]=e,e}}}function g_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function y_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function __(s){let t=new m_,e=g_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new w);let n=new w,r=new jt,o=new jt;function a(l){let h=0,d=0,p=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,u=0,x=0,g=0,m=0,y=0,M=0,v=0,A=0,S=0,T=0;l.sort(y_);for(let _=0,b=l.length;_<b;_++){let R=l[_],D=R.color,U=R.intensity,N=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*U,d+=D.g*U,p+=D.b*U;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],U);T++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,V=e.get(R);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=R.shadow.matrix,y++}i.directional[f]=z,f++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(U),z.distance=N,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[x]=z;let $=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,$.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[x]=$.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=B,v++}x++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(D).multiplyScalar(U),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=z,g++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let $=R.shadow,V=e.get(R);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,i.pointShadow[u]=V,i.pointShadowMap[u]=B,i.pointShadowMatrix[u]=R.shadow.matrix,M++}i.point[u]=z,u++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(U),z.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[m]=z,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let P=i.hash;(P.directionalLength!==f||P.pointLength!==u||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=u,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,P.directionalLength=f,P.pointLength=u,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=T,i.version=x_++)}function c(l,h){let d=0,p=0,f=0,u=0,x=0,g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let M=l[m];if(M.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),d++}else if(M.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let v=i.rectArea[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),u++}else if(M.isPointLight){let v=i.point[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function op(s){let t=new __(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function v_(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new op(s),t.set(n,[a])):r>=o.length?(a=new op(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function S_(s,t,e){let i=new mr,n=new ut,r=new ut,o=new _e,a=new ja({depthPacking:_f}),c=new Qa,l={},h=e.maxTextureSize,d={[In]:ni,[ni]:In,[Oe]:Oe},p=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:M_,fragmentShader:b_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let u=new Qt;u.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(u,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let m=this.type;this.render=function(S,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let _=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Fn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==fn&&this.type===fn,N=m===fn&&this.type!==fn;for(let B=0,z=S.length;B<z;B++){let $=S[B],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let tt=V.getFrameExtents();if(n.multiply(tt),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/tt.x),n.x=r.x*tt.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/tt.y),n.y=r.y*tt.y,V.mapSize.y=r.y)),V.map===null||U===!0||N===!0){let pt=this.type!==fn?{minFilter:Ti,magFilter:Ti}:{};V.map!==null&&V.map.dispose(),V.map=new un(n.x,n.y,pt),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let ht=V.getViewportCount();for(let pt=0;pt<ht;pt++){let Dt=V.getViewport(pt);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),D.viewport(o),V.updateMatrices($,pt),i=V.getFrustum(),v(T,P,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===fn&&y(V,P),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(_,b,R)};function y(S,T){let P=t.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new un(n.x,n.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,P,p,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,P,f,x,null)}function M(S,T,P,_){let b=null,R=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)b=R;else if(b=P.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=b.uuid,U=T.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let B=N[U];B===void 0&&(B=b.clone(),N[U]=B,T.addEventListener("dispose",A)),b=B}if(b.visible=T.visible,b.wireframe=T.wireframe,_===fn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=s.properties.get(b);D.light=P}return b}function v(S,T,P,_,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===fn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let U=t.update(S),N=S.material;if(Array.isArray(N)){let B=U.groups;for(let z=0,$=B.length;z<$;z++){let V=B[z],tt=N[V.materialIndex];if(tt&&tt.visible){let ht=M(S,tt,_,b);S.onBeforeShadow(s,S,T,P,U,ht,V),s.renderBufferDirect(P,null,U,ht,S,V),S.onAfterShadow(s,S,T,P,U,ht,V)}}}else if(N.visible){let B=M(S,N,_,b);S.onBeforeShadow(s,S,T,P,U,B,null),s.renderBufferDirect(P,null,U,B,S,null),S.onAfterShadow(s,S,T,P,U,B,null)}}let D=S.children;for(let U=0,N=D.length;U<N;U++)v(D[U],T,P,_,b)}function A(S){S.target.removeEventListener("dispose",A);for(let P in l){let _=l[P],b=S.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}function T_(s,t){function e(){let F=!1,dt=new _e,gt=null,Tt=new _e(0,0,0,0);return{setMask:function(lt){gt!==lt&&!F&&(s.colorMask(lt,lt,lt,lt),gt=lt)},setLocked:function(lt){F=lt},setClear:function(lt,Q,It,Zt,Ae){Ae===!0&&(lt*=Zt,Q*=Zt,It*=Zt),dt.set(lt,Q,It,Zt),Tt.equals(dt)===!1&&(s.clearColor(lt,Q,It,Zt),Tt.copy(dt))},reset:function(){F=!1,gt=null,Tt.set(-1,0,0,0)}}}function i(){let F=!1,dt=!1,gt=null,Tt=null,lt=null;return{setReversed:function(Q){if(dt!==Q){let It=t.get("EXT_clip_control");Q?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),dt=Q;let Zt=lt;lt=null,this.setClear(Zt)}},getReversed:function(){return dt},setTest:function(Q){Q?it(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(Q){gt!==Q&&!F&&(s.depthMask(Q),gt=Q)},setFunc:function(Q){if(dt&&(Q=E_[Q]),Tt!==Q){switch(Q){case dl:s.depthFunc(s.NEVER);break;case fl:s.depthFunc(s.ALWAYS);break;case pl:s.depthFunc(s.LESS);break;case ms:s.depthFunc(s.LEQUAL);break;case ml:s.depthFunc(s.EQUAL);break;case gl:s.depthFunc(s.GEQUAL);break;case xl:s.depthFunc(s.GREATER);break;case yl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=Q}},setLocked:function(Q){F=Q},setClear:function(Q){lt!==Q&&(dt&&(Q=1-Q),s.clearDepth(Q),lt=Q)},reset:function(){F=!1,gt=null,Tt=null,lt=null,dt=!1}}}function n(){let F=!1,dt=null,gt=null,Tt=null,lt=null,Q=null,It=null,Zt=null,Ae=null;return{setTest:function(ge){F||(ge?it(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(ge){dt!==ge&&!F&&(s.stencilMask(ge),dt=ge)},setFunc:function(ge,En,on){(gt!==ge||Tt!==En||lt!==on)&&(s.stencilFunc(ge,En,on),gt=ge,Tt=En,lt=on)},setOp:function(ge,En,on){(Q!==ge||It!==En||Zt!==on)&&(s.stencilOp(ge,En,on),Q=ge,It=En,Zt=on)},setLocked:function(ge){F=ge},setClear:function(ge){Ae!==ge&&(s.clearStencil(ge),Ae=ge)},reset:function(){F=!1,dt=null,gt=null,Tt=null,lt=null,Q=null,It=null,Zt=null,Ae=null}}}let r=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},d={},p=new WeakMap,f=[],u=null,x=!1,g=null,m=null,y=null,M=null,v=null,A=null,S=null,T=new wt(0,0,0),P=0,_=!1,b=null,R=null,D=null,U=null,N=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=$>=2);let tt=null,ht={},pt=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),Jt=new _e().fromArray(pt),le=new _e().fromArray(Dt);function Ot(F,dt,gt,Tt){let lt=new Uint8Array(4),Q=s.createTexture();s.bindTexture(F,Q),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<gt;It++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Tt,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(dt+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return Q}let j={};j[s.TEXTURE_2D]=Ot(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=Ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=Ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=Ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(ms),q(!1),Z(Bh),it(s.CULL_FACE),W(Fn);function it(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function xt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function St(F,dt){return d[F]!==dt?(s.bindFramebuffer(F,dt),d[F]=dt,F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=dt),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function _t(F,dt){let gt=f,Tt=!1;if(F){gt=p.get(dt),gt===void 0&&(gt=[],p.set(dt,gt));let lt=F.textures;if(gt.length!==lt.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,It=lt.length;Q<It;Q++)gt[Q]=s.COLOR_ATTACHMENT0+Q;gt.length=lt.length,Tt=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,Tt=!0);Tt&&s.drawBuffers(gt)}function st(F){return u!==F?(s.useProgram(F),u=F,!0):!1}let mt={[$n]:s.FUNC_ADD,[Xd]:s.FUNC_SUBTRACT,[qd]:s.FUNC_REVERSE_SUBTRACT};mt[Yd]=s.MIN,mt[Zd]=s.MAX;let L={[Kd]:s.ZERO,[$d]:s.ONE,[Jd]:s.SRC_COLOR,[Ua]:s.SRC_ALPHA,[sf]:s.SRC_ALPHA_SATURATE,[ef]:s.DST_COLOR,[Qd]:s.DST_ALPHA,[jd]:s.ONE_MINUS_SRC_COLOR,[Fa]:s.ONE_MINUS_SRC_ALPHA,[nf]:s.ONE_MINUS_DST_COLOR,[tf]:s.ONE_MINUS_DST_ALPHA,[rf]:s.CONSTANT_COLOR,[of]:s.ONE_MINUS_CONSTANT_COLOR,[af]:s.CONSTANT_ALPHA,[lf]:s.ONE_MINUS_CONSTANT_ALPHA};function W(F,dt,gt,Tt,lt,Q,It,Zt,Ae,ge){if(F===Fn){x===!0&&(xt(s.BLEND),x=!1);return}if(x===!1&&(it(s.BLEND),x=!0),F!==Wd){if(F!==g||ge!==_){if((m!==$n||v!==$n)&&(s.blendEquation(s.FUNC_ADD),m=$n,v=$n),ge)switch(F){case hn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qe:s.blendFunc(s.ONE,s.ONE);break;case zh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case hn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qe:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,M=null,A=null,S=null,T.set(0,0,0),P=0,g=F,_=ge}return}lt=lt||dt,Q=Q||gt,It=It||Tt,(dt!==m||lt!==v)&&(s.blendEquationSeparate(mt[dt],mt[lt]),m=dt,v=lt),(gt!==y||Tt!==M||Q!==A||It!==S)&&(s.blendFuncSeparate(L[gt],L[Tt],L[Q],L[It]),y=gt,M=Tt,A=Q,S=It),(Zt.equals(T)===!1||Ae!==P)&&(s.blendColor(Zt.r,Zt.g,Zt.b,Ae),T.copy(Zt),P=Ae),g=F,_=!1}function K(F,dt){F.side===Oe?xt(s.CULL_FACE):it(s.CULL_FACE);let gt=F.side===ni;dt&&(gt=!gt),q(gt),F.blending===hn&&F.transparent===!1?W(Fn):W(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Tt=F.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),et(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function q(F){b!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),b=F)}function Z(F){F!==Vd?(it(s.CULL_FACE),F!==R&&(F===Bh?s.cullFace(s.BACK):F===Gd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),R=F}function rt(F){F!==D&&(z&&s.lineWidth(F),D=F)}function et(F,dt,gt){F?(it(s.POLYGON_OFFSET_FILL),(U!==dt||N!==gt)&&(s.polygonOffset(dt,gt),U=dt,N=gt)):xt(s.POLYGON_OFFSET_FILL)}function ot(F){F?it(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function zt(F){F===void 0&&(F=s.TEXTURE0+B-1),tt!==F&&(s.activeTexture(F),tt=F)}function Yt(F,dt,gt){gt===void 0&&(tt===null?gt=s.TEXTURE0+B-1:gt=tt);let Tt=ht[gt];Tt===void 0&&(Tt={type:void 0,texture:void 0},ht[gt]=Tt),(Tt.type!==F||Tt.texture!==dt)&&(tt!==gt&&(s.activeTexture(gt),tt=gt),s.bindTexture(F,dt||j[F]),Tt.type=F,Tt.texture=dt)}function I(){let F=ht[tt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(F){Jt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Jt.copy(F))}function Wt(F){le.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),le.copy(F))}function Ut(F,dt){let gt=l.get(dt);gt===void 0&&(gt=new WeakMap,l.set(dt,gt));let Tt=gt.get(F);Tt===void 0&&(Tt=s.getUniformBlockIndex(dt,F.name),gt.set(F,Tt))}function vt(F,dt){let Tt=l.get(dt).get(F);c.get(dt)!==Tt&&(s.uniformBlockBinding(dt,Tt,F.__bindingPointIndex),c.set(dt,Tt))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},tt=null,ht={},d={},p=new WeakMap,f=[],u=null,x=!1,g=null,m=null,y=null,M=null,v=null,A=null,S=null,T=new wt(0,0,0),P=0,_=!1,b=null,R=null,D=null,U=null,N=null,Jt.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:xt,bindFramebuffer:St,drawBuffers:_t,useProgram:st,setBlending:W,setMaterial:K,setFlipSided:q,setCullFace:Z,setLineWidth:rt,setPolygonOffset:et,setScissorTest:ot,activeTexture:zt,bindTexture:Yt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:k,texImage2D:Pt,texImage3D:at,updateUBOMapping:Ut,uniformBlockBinding:vt,texStorage2D:ft,texStorage3D:Ct,texSubImage2D:Y,texSubImage3D:nt,compressedTexSubImage2D:J,compressedTexSubImage3D:Lt,scissor:bt,viewport:Wt,reset:te}}function w_(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,E){return f?new OffscreenCanvas(I,E):oo("canvas")}function x(I,E,k){let Y=1,nt=Yt(I);if((nt.width>k||nt.height>k)&&(Y=k/Math.max(nt.width,nt.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(Y*nt.width),Lt=Math.floor(Y*nt.height);d===void 0&&(d=u(J,Lt));let ft=E?u(J,Lt):d;return ft.width=J,ft.height=Lt,ft.getContext("2d").drawImage(I,0,0,J,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Lt+")."),ft}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,E,k,Y,nt=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=E;if(E===s.RED&&(k===s.FLOAT&&(J=s.R32F),k===s.HALF_FLOAT&&(J=s.R16F),k===s.UNSIGNED_BYTE&&(J=s.R8)),E===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.R8UI),k===s.UNSIGNED_SHORT&&(J=s.R16UI),k===s.UNSIGNED_INT&&(J=s.R32UI),k===s.BYTE&&(J=s.R8I),k===s.SHORT&&(J=s.R16I),k===s.INT&&(J=s.R32I)),E===s.RG&&(k===s.FLOAT&&(J=s.RG32F),k===s.HALF_FLOAT&&(J=s.RG16F),k===s.UNSIGNED_BYTE&&(J=s.RG8)),E===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RG8UI),k===s.UNSIGNED_SHORT&&(J=s.RG16UI),k===s.UNSIGNED_INT&&(J=s.RG32UI),k===s.BYTE&&(J=s.RG8I),k===s.SHORT&&(J=s.RG16I),k===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGB8UI),k===s.UNSIGNED_SHORT&&(J=s.RGB16UI),k===s.UNSIGNED_INT&&(J=s.RGB32UI),k===s.BYTE&&(J=s.RGB8I),k===s.SHORT&&(J=s.RGB16I),k===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),k===s.UNSIGNED_INT&&(J=s.RGBA32UI),k===s.BYTE&&(J=s.RGBA8I),k===s.SHORT&&(J=s.RGBA16I),k===s.INT&&(J=s.RGBA32I)),E===s.RGB&&(k===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),E===s.RGBA){let Lt=nt?so:he.getTransfer(Y);k===s.FLOAT&&(J=s.RGBA32F),k===s.HALF_FLOAT&&(J=s.RGBA16F),k===s.UNSIGNED_BYTE&&(J=Lt===ve?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(I,E){let k;return I?E===null||E===is||E===br?k=s.DEPTH24_STENCIL8:E===sn?k=s.DEPTH32F_STENCIL8:E===vr&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===is||E===br?k=s.DEPTH_COMPONENT24:E===sn?k=s.DEPTH_COMPONENT32F:E===vr&&(k=s.DEPTH_COMPONENT16),k}function A(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ti&&I.minFilter!==ii?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),P(E),E.isVideoTexture&&h.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),b(E)}function P(I){let E=i.get(I);if(E.__webglInit===void 0)return;let k=I.source,Y=p.get(k);if(Y){let nt=Y[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&_(I),Object.keys(Y).length===0&&p.delete(k)}i.remove(I)}function _(I){let E=i.get(I);s.deleteTexture(E.__webglTexture);let k=I.source,Y=p.get(k);delete Y[E.__cacheKey],o.memory.textures--}function b(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(E.__webglFramebuffer[Y]))for(let nt=0;nt<E.__webglFramebuffer[Y].length;nt++)s.deleteFramebuffer(E.__webglFramebuffer[Y][nt]);else s.deleteFramebuffer(E.__webglFramebuffer[Y]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Y])}else{if(Array.isArray(E.__webglFramebuffer))for(let Y=0;Y<E.__webglFramebuffer.length;Y++)s.deleteFramebuffer(E.__webglFramebuffer[Y]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Y=0;Y<E.__webglColorRenderbuffer.length;Y++)E.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Y]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let k=I.textures;for(let Y=0,nt=k.length;Y<nt;Y++){let J=i.get(k[Y]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(I)}let R=0;function D(){R=0}function U(){let I=R;return I>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+n.maxTextures),R+=1,I}function N(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function B(I,E){let k=i.get(I);if(I.isVideoTexture&&ot(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,I,E);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+E)}function z(I,E){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){j(k,I,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+E)}function $(I,E){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){j(k,I,E);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+E)}function V(I,E){let k=i.get(I);if(I.version>0&&k.__version!==I.version){it(k,I,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+E)}let tt={[or]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[Na]:s.MIRRORED_REPEAT},ht={[Ti]:s.NEAREST,[xf]:s.NEAREST_MIPMAP_NEAREST,[Uo]:s.NEAREST_MIPMAP_LINEAR,[ii]:s.LINEAR,[bl]:s.LINEAR_MIPMAP_NEAREST,[Gi]:s.LINEAR_MIPMAP_LINEAR},pt={[Mf]:s.NEVER,[Af]:s.ALWAYS,[bf]:s.LESS,[Jh]:s.LEQUAL,[Sf]:s.EQUAL,[wf]:s.GEQUAL,[Ef]:s.GREATER,[Tf]:s.NOTEQUAL};function Dt(I,E){if(E.type===sn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ii||E.magFilter===bl||E.magFilter===Uo||E.magFilter===Gi||E.minFilter===ii||E.minFilter===bl||E.minFilter===Uo||E.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,tt[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,tt[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,tt[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ht[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ti||E.minFilter!==Uo&&E.minFilter!==Gi||E.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Jt(I,E){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let Y=E.source,nt=p.get(Y);nt===void 0&&(nt={},p.set(Y,nt));let J=N(E);if(J!==I.__cacheKey){nt[J]===void 0&&(nt[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),nt[J].usedTimes++;let Lt=nt[I.__cacheKey];Lt!==void 0&&(nt[I.__cacheKey].usedTimes--,Lt.usedTimes===0&&_(E)),I.__cacheKey=J,I.__webglTexture=nt[J].texture}return k}function le(I,E,k){return Math.floor(Math.floor(I/k)/E)}function Ot(I,E,k,Y){let J=I.updateRanges;if(J.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,k,Y,E.data);else{J.sort((at,bt)=>at.start-bt.start);let Lt=0;for(let at=1;at<J.length;at++){let bt=J[Lt],Wt=J[at],Ut=bt.start+bt.count,vt=le(Wt.start,E.width,4),te=le(bt.start,E.width,4);Wt.start<=Ut+1&&vt===te&&le(Wt.start+Wt.count-1,E.width,4)===vt?bt.count=Math.max(bt.count,Wt.start+Wt.count-bt.start):(++Lt,J[Lt]=Wt)}J.length=Lt+1;let ft=s.getParameter(s.UNPACK_ROW_LENGTH),Ct=s.getParameter(s.UNPACK_SKIP_PIXELS),Pt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let at=0,bt=J.length;at<bt;at++){let Wt=J[at],Ut=Math.floor(Wt.start/4),vt=Math.ceil(Wt.count/4),te=Ut%E.width,F=Math.floor(Ut/E.width),dt=vt,gt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,te),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,te,F,dt,gt,k,Y,E.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ft),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ct),s.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function j(I,E,k){let Y=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Y=s.TEXTURE_3D);let nt=Jt(I,E),J=E.source;e.bindTexture(Y,I.__webglTexture,s.TEXTURE0+k);let Lt=i.get(J);if(J.version!==Lt.__version||nt===!0){e.activeTexture(s.TEXTURE0+k);let ft=he.getPrimaries(he.workingColorSpace),Ct=E.colorSpace===Bn?null:he.getPrimaries(E.colorSpace),Pt=E.colorSpace===Bn||ft===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let at=x(E.image,!1,n.maxTextureSize);at=zt(E,at);let bt=r.convert(E.format,E.colorSpace),Wt=r.convert(E.type),Ut=M(E.internalFormat,bt,Wt,E.colorSpace,E.isVideoTexture);Dt(Y,E);let vt,te=E.mipmaps,F=E.isVideoTexture!==!0,dt=Lt.__version===void 0||nt===!0,gt=J.dataReady,Tt=A(E,at);if(E.isDepthTexture)Ut=v(E.format===Sr,E.type),dt&&(F?e.texStorage2D(s.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Ut,at.width,at.height,0,bt,Wt,null));else if(E.isDataTexture)if(te.length>0){F&&dt&&e.texStorage2D(s.TEXTURE_2D,Tt,Ut,te[0].width,te[0].height);for(let lt=0,Q=te.length;lt<Q;lt++)vt=te[lt],F?gt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,vt.width,vt.height,bt,Wt,vt.data):e.texImage2D(s.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,bt,Wt,vt.data);E.generateMipmaps=!1}else F?(dt&&e.texStorage2D(s.TEXTURE_2D,Tt,Ut,at.width,at.height),gt&&Ot(E,at,bt,Wt)):e.texImage2D(s.TEXTURE_2D,0,Ut,at.width,at.height,0,bt,Wt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ut,te[0].width,te[0].height,at.depth);for(let lt=0,Q=te.length;lt<Q;lt++)if(vt=te[lt],E.format!==ci)if(bt!==null)if(F){if(gt)if(E.layerUpdates.size>0){let It=ru(vt.width,vt.height,E.format,E.type);for(let Zt of E.layerUpdates){let Ae=vt.data.subarray(Zt*It/vt.data.BYTES_PER_ELEMENT,(Zt+1)*It/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,Zt,vt.width,vt.height,1,bt,Ae)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,vt.width,vt.height,at.depth,bt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,Ut,vt.width,vt.height,at.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?gt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,vt.width,vt.height,at.depth,bt,Wt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,Ut,vt.width,vt.height,at.depth,0,bt,Wt,vt.data)}else{F&&dt&&e.texStorage2D(s.TEXTURE_2D,Tt,Ut,te[0].width,te[0].height);for(let lt=0,Q=te.length;lt<Q;lt++)vt=te[lt],E.format!==ci?bt!==null?F?gt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,vt.width,vt.height,bt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?gt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,vt.width,vt.height,bt,Wt,vt.data):e.texImage2D(s.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,bt,Wt,vt.data)}else if(E.isDataArrayTexture)if(F){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ut,at.width,at.height,at.depth),gt)if(E.layerUpdates.size>0){let lt=ru(at.width,at.height,E.format,E.type);for(let Q of E.layerUpdates){let It=at.data.subarray(Q*lt/at.data.BYTES_PER_ELEMENT,(Q+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,bt,Wt,It)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Wt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,bt,Wt,at.data);else if(E.isData3DTexture)F?(dt&&e.texStorage3D(s.TEXTURE_3D,Tt,Ut,at.width,at.height,at.depth),gt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Wt,at.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,bt,Wt,at.data);else if(E.isFramebufferTexture){if(dt)if(F)e.texStorage2D(s.TEXTURE_2D,Tt,Ut,at.width,at.height);else{let lt=at.width,Q=at.height;for(let It=0;It<Tt;It++)e.texImage2D(s.TEXTURE_2D,It,Ut,lt,Q,0,bt,Wt,null),lt>>=1,Q>>=1}}else if(te.length>0){if(F&&dt){let lt=Yt(te[0]);e.texStorage2D(s.TEXTURE_2D,Tt,Ut,lt.width,lt.height)}for(let lt=0,Q=te.length;lt<Q;lt++)vt=te[lt],F?gt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,bt,Wt,vt):e.texImage2D(s.TEXTURE_2D,lt,Ut,bt,Wt,vt);E.generateMipmaps=!1}else if(F){if(dt){let lt=Yt(at);e.texStorage2D(s.TEXTURE_2D,Tt,Ut,lt.width,lt.height)}gt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,Wt,at)}else e.texImage2D(s.TEXTURE_2D,0,Ut,bt,Wt,at);g(E)&&m(Y),Lt.__version=J.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function it(I,E,k){if(E.image.length!==6)return;let Y=Jt(I,E),nt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+k);let J=i.get(nt);if(nt.version!==J.__version||Y===!0){e.activeTexture(s.TEXTURE0+k);let Lt=he.getPrimaries(he.workingColorSpace),ft=E.colorSpace===Bn?null:he.getPrimaries(E.colorSpace),Ct=E.colorSpace===Bn||Lt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,bt=[];for(let Q=0;Q<6;Q++)!Pt&&!at?bt[Q]=x(E.image[Q],!0,n.maxCubemapSize):bt[Q]=at?E.image[Q].image:E.image[Q],bt[Q]=zt(E,bt[Q]);let Wt=bt[0],Ut=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),te=M(E.internalFormat,Ut,vt,E.colorSpace),F=E.isVideoTexture!==!0,dt=J.__version===void 0||Y===!0,gt=nt.dataReady,Tt=A(E,Wt);Dt(s.TEXTURE_CUBE_MAP,E);let lt;if(Pt){F&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,te,Wt.width,Wt.height);for(let Q=0;Q<6;Q++){lt=bt[Q].mipmaps;for(let It=0;It<lt.length;It++){let Zt=lt[It];E.format!==ci?Ut!==null?F?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,Zt.width,Zt.height,Ut,Zt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,te,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,Zt.width,Zt.height,Ut,vt,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,te,Zt.width,Zt.height,0,Ut,vt,Zt.data)}}}else{if(lt=E.mipmaps,F&&dt){lt.length>0&&Tt++;let Q=Yt(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,te,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,bt[Q].width,bt[Q].height,Ut,vt,bt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,bt[Q].width,bt[Q].height,0,Ut,vt,bt[Q].data);for(let It=0;It<lt.length;It++){let Ae=lt[It].image[Q].image;F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,Ae.width,Ae.height,Ut,vt,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,te,Ae.width,Ae.height,0,Ut,vt,Ae.data)}}else{F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ut,vt,bt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,Ut,vt,bt[Q]);for(let It=0;It<lt.length;It++){let Zt=lt[It];F?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,Ut,vt,Zt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,te,Ut,vt,Zt.image[Q])}}}g(E)&&m(s.TEXTURE_CUBE_MAP),J.__version=nt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function xt(I,E,k,Y,nt,J){let Lt=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),Ct=M(k.internalFormat,Lt,ft,k.colorSpace),Pt=i.get(E),at=i.get(k);if(at.__renderTarget=E,!Pt.__hasExternalTextures){let bt=Math.max(1,E.width>>J),Wt=Math.max(1,E.height>>J);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,Ct,bt,Wt,E.depth,0,Lt,ft,null):e.texImage2D(nt,J,Ct,bt,Wt,0,Lt,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),et(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,nt,at.__webglTexture,0,rt(E)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,nt,at.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(I,E,k){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let Y=E.depthTexture,nt=Y&&Y.isDepthTexture?Y.type:null,J=v(E.stencilBuffer,nt),Lt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=rt(E);et(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,J,E.width,E.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,J,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,J,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,I)}else{let Y=E.textures;for(let nt=0;nt<Y.length;nt++){let J=Y[nt],Lt=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),Ct=M(J.internalFormat,Lt,ft,J.colorSpace),Pt=rt(E);k&&et(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,Ct,E.width,E.height):et(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt,Ct,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(E.depthTexture);Y.__renderTarget=E,(!Y.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let nt=Y.__webglTexture,J=rt(E);if(E.depthTexture.format===ar)et(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Sr)et(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function st(I){let E=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Y){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Y.removeEventListener("dispose",nt)};Y.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=Y}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?_t(E.__webglFramebuffer[0],I):_t(E.__webglFramebuffer,I)}else if(k){E.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Y]),E.__webglDepthbuffer[Y]===void 0)E.__webglDepthbuffer[Y]=s.createRenderbuffer(),St(E.__webglDepthbuffer[Y],I,!1);else{let nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,J)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),St(E.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,J)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(I,E,k){let Y=i.get(I);E!==void 0&&xt(Y.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&st(I)}function L(I){let E=I.texture,k=i.get(I),Y=i.get(E);I.addEventListener("dispose",T);let nt=I.textures,J=I.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=E.version,o.memory.textures++),J){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)k.__webglFramebuffer[ft][Ct]=s.createFramebuffer()}else k.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)k.__webglFramebuffer[ft]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let ft=0,Ct=nt.length;ft<Ct;ft++){let Pt=i.get(nt[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&et(I)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<nt.length;ft++){let Ct=nt[ft];k.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);let Pt=r.convert(Ct.format,Ct.colorSpace),at=r.convert(Ct.type),bt=M(Ct.internalFormat,Pt,at,Ct.colorSpace,I.isXRRenderTarget===!0),Wt=rt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,bt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),St(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Dt(s.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)xt(k.__webglFramebuffer[ft][Ct],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct);else xt(k.__webglFramebuffer[ft],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(E)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ft=0,Ct=nt.length;ft<Ct;ft++){let Pt=nt[ft],at=i.get(Pt),bt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(bt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(bt,at.__webglTexture),Dt(bt,Pt),xt(k.__webglFramebuffer,I,Pt,s.COLOR_ATTACHMENT0+ft,bt,0),g(Pt)&&m(bt)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Y.__webglTexture),Dt(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)xt(k.__webglFramebuffer[Ct],I,E,s.COLOR_ATTACHMENT0,ft,Ct);else xt(k.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,ft,0);g(E)&&m(ft),e.unbindTexture()}I.depthBuffer&&st(I)}function W(I){let E=I.textures;for(let k=0,Y=E.length;k<Y;k++){let nt=E[k];if(g(nt)){let J=y(I),Lt=i.get(nt).__webglTexture;e.bindTexture(J,Lt),m(J),e.unbindTexture()}}}let K=[],q=[];function Z(I){if(I.samples>0){if(et(I)===!1){let E=I.textures,k=I.width,Y=I.height,nt=s.COLOR_BUFFER_BIT,J=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=i.get(I),ft=E.length>1;if(ft)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Ct=I.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let at=i.get(E[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,k,Y,0,0,k,Y,nt,s.NEAREST),c===!0&&(K.length=0,q.length=0,K.push(s.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(K.push(J),q.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let at=i.get(E[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,at,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function rt(I){return Math.min(n.maxSamples,I.samples)}function et(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ot(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function zt(I,E){let k=I.colorSpace,Y=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==gs&&k!==Bn&&(he.getTransfer(k)===ve?(Y!==ci||nt!==nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function Yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=mt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=et}function A_(s,t){function e(i,n=Bn){let r,o=he.getTransfer(n);if(i===nn)return s.UNSIGNED_BYTE;if(i===El)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gh)return s.BYTE;if(i===Wh)return s.SHORT;if(i===vr)return s.UNSIGNED_SHORT;if(i===Sl)return s.INT;if(i===is)return s.UNSIGNED_INT;if(i===sn)return s.FLOAT;if(i===Mr)return s.HALF_FLOAT;if(i===Yh)return s.ALPHA;if(i===Zh)return s.RGB;if(i===ci)return s.RGBA;if(i===ar)return s.DEPTH_COMPONENT;if(i===Sr)return s.DEPTH_STENCIL;if(i===wl)return s.RED;if(i===Al)return s.RED_INTEGER;if(i===Kh)return s.RG;if(i===Rl)return s.RG_INTEGER;if(i===Cl)return s.RGBA_INTEGER;if(i===Fo||i===No||i===Bo||i===Oo)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pl||i===Il||i===Ll||i===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Fl||i===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ul||i===Fl)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bl||i===Ol||i===zl||i===Hl||i===kl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Kl||i===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===jl||i===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jl)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===ec||i===ic||i===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function I_(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,eu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,y,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ni&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ni&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,Ps.copy(v),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),g.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(Ps)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function L_(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let v=M.program;i.uniformBlockBinding(y,v)}function l(y,M){let v=n[y.id];v===void 0&&(u(y),v=h(y),n[y.id]=v,y.addEventListener("dispose",g));let A=M.program;i.updateUBOMapping(y,A);let S=t.render.frame;r[y.id]!==S&&(p(y),r[y.id]=S)}function h(y){let M=d();y.__bindingPointIndex=M;let v=s.createBuffer(),A=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let M=n[y.id],v=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,T=v.length;S<T;S++){let P=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,b=P.length;_<b;_++){let R=P[_];if(f(R,S,_,A)===!0){let D=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],N=0;for(let B=0;B<U.length;B++){let z=U[B],$=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,D+N,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,M,v,A){let S=y.value,T=M+"_"+v;if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:A[T]=S.clone(),!0;{let P=A[T];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return A[T]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function u(y){let M=y.uniforms,v=0,A=16;for(let T=0,P=M.length;T<P;T++){let _=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,R=_.length;b<R;b++){let D=_[b],U=Array.isArray(D.value)?D.value:[D.value];for(let N=0,B=U.length;N<B;N++){let z=U[N],$=x(z),V=v%A,tt=V%$.boundary,ht=V+tt;v+=tt,ht!==0&&A-ht<$.storage&&(v+=A-ht),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=$.storage}}}let S=v%A;return S>0&&(v+=A-S),y.__size=v,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){let M=y.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function m(){for(let y in n)s.deleteBuffer(n[y]);o=[],n={},r={}}return{bind:c,update:l,dispose:m}}var og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,_g,vg,Mg,bg,Sg,Eg,Tg,wg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ug,Fg,Ng,Bg,Og,zg,Hg,kg,Vg,Gg,Wg,Xg,qg,Yg,Zg,Kg,$g,Jg,jg,Qg,t1,e1,i1,n1,s1,r1,o1,a1,l1,c1,h1,u1,d1,f1,p1,m1,g1,x1,y1,_1,v1,M1,b1,S1,E1,T1,w1,A1,R1,C1,P1,I1,L1,D1,U1,F1,N1,B1,O1,z1,H1,k1,V1,G1,W1,X1,q1,Y1,Z1,K1,$1,J1,j1,Q1,tx,ex,ix,nx,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,vx,Mx,bx,Sx,Ex,Tx,wx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Ux,Fx,Nx,Bx,Ox,ee,yt,pn,sc,Cs,zx,wr,Of,Ls,au,zf,lu,cu,hu,uu,Is,Tr,Hf,qx,ac,lp,Wf,cp,hp,up,Xf,qf,Yf,Zf,Kf,fu,pu,mu,du,Ar,Gy,Wy,jf,oc,Qy,t_,i_,h_,xu,yu,x_,M_,b_,E_,R_,C_,_u,vu,Ps,P_,lc,we=se(()=>{ou();ou();og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_g=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ig=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,jg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,s1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,r1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,m1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,G1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,W1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,K1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,px=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_x=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ex=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ax=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Px=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ux=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ox=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:og,alphahash_pars_fragment:ag,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:dg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:xg,bsdfs:yg,iridescence_fragment:_g,bumpmap_pars_fragment:vg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Eg,color_fragment:Tg,color_pars_fragment:wg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,cube_uv_reflection_fragment:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ug,emissivemap_pars_fragment:Fg,colorspace_fragment:Ng,colorspace_pars_fragment:Bg,envmap_fragment:Og,envmap_common_pars_fragment:zg,envmap_pars_fragment:Hg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:jg,envmap_vertex:Vg,fog_vertex:Gg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:$g,lights_pars_begin:Jg,lights_toon_fragment:Qg,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:i1,lights_physical_fragment:n1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:o1,lights_fragment_end:a1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:u1,map_fragment:d1,map_pars_fragment:f1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:x1,morphinstance_vertex:y1,morphcolor_vertex:_1,morphnormal_vertex:v1,morphtarget_pars_vertex:M1,morphtarget_vertex:b1,normal_fragment_begin:S1,normal_fragment_maps:E1,normal_pars_fragment:T1,normal_pars_vertex:w1,normal_vertex:A1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:L1,opaque_fragment:D1,packing:U1,premultiplied_alpha_fragment:F1,project_vertex:N1,dithering_fragment:B1,dithering_pars_fragment:O1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:V1,shadowmap_vertex:G1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:q1,skinning_vertex:Y1,skinnormal_vertex:Z1,specularmap_fragment:K1,specularmap_pars_fragment:$1,tonemapping_fragment:J1,tonemapping_pars_fragment:j1,transmission_fragment:Q1,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:ix,uv_vertex:nx,worldpos_vertex:sx,background_vert:rx,background_frag:ox,backgroundCube_vert:ax,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:dx,distanceRGBA_vert:fx,distanceRGBA_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:yx,meshbasic_vert:_x,meshbasic_frag:vx,meshlambert_vert:Mx,meshlambert_frag:bx,meshmatcap_vert:Sx,meshmatcap_frag:Ex,meshnormal_vert:Tx,meshnormal_frag:wx,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Lx,points_vert:Dx,points_frag:Ux,shadow_vert:Fx,shadow_frag:Nx,sprite_vert:Bx,sprite_frag:Ox},yt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},pn={basic:{uniforms:hi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:hi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new wt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:hi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:hi([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:hi([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new wt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:hi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:hi([yt.points,yt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:hi([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:hi([yt.common,yt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:hi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:hi([yt.sprite,yt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:hi([yt.common,yt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:hi([yt.lights,yt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};pn.physical={uniforms:hi([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};sc={r:0,b:0,g:0},Cs=new Le,zx=new jt;wr=4,Of=[.125,.215,.35,.446,.526,.582],Ls=20,au=new Io,zf=new wt,lu=null,cu=0,hu=0,uu=!1,Is=(1+Math.sqrt(5))/2,Tr=1/Is,Hf=[new w(-Is,Tr,0),new w(Is,Tr,0),new w(-Tr,0,Is),new w(Tr,0,Is),new w(0,Is,-Tr),new w(0,Is,Tr),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],qx=new w,ac=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=qx}=r;lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lu,cu,hu),this._renderer.xr.enabled=uu,t.scissorTest=!1,rc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Mr,format:ci,colorSpace:gs,depthBuffer:!1},n=kf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yx(r)),this._blurMaterial=Zx(r,t,e)}return n}_compileMaterial(t){let e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,au)}_sceneToCubeUV(t,e,i,n,r){let c=new We(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(zf),d.toneMapping=Nn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(n),d.clearDepth(),d.setRenderTarget(null));let x=new re({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),g=new Nt(new Kt,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(zf),m=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let A=this._cubeSize;rc(n,v*A,M>2?A:0,A,A),d.setRenderTarget(n),m&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ws||t.mapping===As;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;rc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,au)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hf[(n-r-1)%Hf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Nt(this._lodPlanes[n],l),p=l.uniforms,f=this._sizeLods[i]-1,u=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ls-1),x=r/u,g=isFinite(r)?1+Math.floor(h*x):Ls;g>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ls}`);let m=[],y=0;for(let T=0;T<Ls;++T){let P=T/x,_=Math.exp(-P*P/2);m.push(_),T===0?y+=_:T<g&&(y+=2*_)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=u,p.mipInt.value=M-i;let v=this._sizeLods[n],A=3*v*(n>M-wr?n-M+wr:0),S=4*(this._cubeSize-v);rc(e,A,S,3*v,2*v),c.setRenderTarget(e),c.render(d,au)}};lp=new xi,Wf=new po(1,1),cp=new ao,hp=new ka,up=new uo,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),Kf=new Float32Array(4);fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=My(e.type)}},pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ky(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;Ar=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Vy(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};Gy=37297,Wy=0;jf=new Gt;oc=new w;Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;t_=new Map;i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;h_=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yu(t),e.set(t,i)),i}},yu=class{constructor(t){this.id=h_++,this.code=t,this.usedTimes=0}};x_=0;M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;E_={[dl]:fl,[pl]:xl,[ml]:yl,[ms]:gl,[fl]:dl,[xl]:pl,[yl]:ml,[gl]:ms};R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Di({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends Ln{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,p=null,f=null,u=null,x=typeof XRWebGLBinding<"u",g=new _u,m={},y=e.getContextAttributes(),M=null,v=null,A=[],S=[],T=new ut,P=null,_=new We;_.viewport=new _e;let b=new We;b.viewport=new _e;let R=[_,b],D=new hl,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let it=A[j];return it===void 0&&(it=new dr,A[j]=it),it.getTargetRaySpace()},this.getControllerGrip=function(j){let it=A[j];return it===void 0&&(it=new dr,A[j]=it),it.getGripSpace()},this.getHand=function(j){let it=A[j];return it===void 0&&(it=new dr,A[j]=it),it.getHandSpace()};function B(j){let it=S.indexOf(j.inputSource);if(it===-1)return;let xt=A[it];xt!==void 0&&(xt.update(j.inputSource,j.frame,l||o),xt.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",$);for(let j=0;j<A.length;j++){let it=S[j];it!==null&&(S[j]=null,A[j].disconnect(it))}U=null,N=null,g.reset();for(let j in m)delete m[j];t.setRenderTarget(M),f=null,p=null,d=null,n=null,v=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return u},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",z),n.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,St=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?Sr:ar,St=y.stencil?br:is);let st={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(st),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new un(p.textureWidth,p.textureHeight,{format:ci,type:nn,depthTexture:new po(p.textureWidth,p.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new un(f.framebufferWidth,f.framebufferHeight,{format:ci,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Ot.setContext(n),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(j){for(let it=0;it<j.removed.length;it++){let xt=j.removed[it],St=S.indexOf(xt);St>=0&&(S[St]=null,A[St].disconnect(xt))}for(let it=0;it<j.added.length;it++){let xt=j.added[it],St=S.indexOf(xt);if(St===-1){for(let st=0;st<A.length;st++)if(st>=S.length){S.push(xt),St=st;break}else if(S[st]===null){S[st]=xt,St=st;break}if(St===-1)break}let _t=A[St];_t&&_t.connect(xt)}}let V=new w,tt=new w;function ht(j,it,xt){V.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(xt.matrixWorld);let St=V.distanceTo(tt),_t=it.projectionMatrix.elements,st=xt.projectionMatrix.elements,mt=_t[14]/(_t[10]-1),L=_t[14]/(_t[10]+1),W=(_t[9]+1)/_t[5],K=(_t[9]-1)/_t[5],q=(_t[8]-1)/_t[0],Z=(st[8]+1)/st[0],rt=mt*q,et=mt*Z,ot=St/(-q+Z),zt=ot*-q;if(it.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(zt),j.translateZ(ot),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),_t[10]===-1)j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Yt=mt+ot,I=L+ot,E=rt-zt,k=et+(St-zt),Y=W*L/I*Yt,nt=K*L/I*Yt;j.projectionMatrix.makePerspective(E,k,Y,nt,Yt,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pt(j,it){it===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(it.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let it=j.near,xt=j.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),D.near=b.near=_.near=it,D.far=b.far=_.far=xt,(U!==D.near||N!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,N=D.far),D.layers.mask=j.layers.mask|6,_.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let St=j.parent,_t=D.cameras;pt(D,St);for(let st=0;st<_t.length;st++)pt(_t[st],St);_t.length===2?ht(D,_,b):D.projectionMatrix.copy(_.projectionMatrix),Dt(j,D,St)};function Dt(j,it,xt){xt===null?j.matrix.copy(it.matrixWorld):(j.matrix.copy(xt.matrixWorld),j.matrix.invert(),j.matrix.multiply(it.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=lr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(j){c=j,p!==null&&(p.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(j){return m[j]};let Jt=null;function le(j,it){if(h=it.getViewerPose(l||o),u=it,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let St=!1;xt.length!==D.cameras.length&&(D.cameras.length=0,St=!0);for(let L=0;L<xt.length;L++){let W=xt[L],K=null;if(f!==null)K=f.getViewport(W);else{let Z=d.getViewSubImage(p,W);K=Z.viewport,L===0&&(t.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(v))}let q=R[L];q===void 0&&(q=new We,q.layers.enable(L),q.viewport=new _e,R[L]=q),q.matrix.fromArray(W.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(W.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(K.x,K.y,K.width,K.height),L===0&&(D.matrix.copy(q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),St===!0&&D.cameras.push(q)}let _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let L=d.getDepthInformation(xt[0]);L&&L.isValid&&L.texture&&g.init(L,n.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let L=0;L<xt.length;L++){let W=xt[L].camera;if(W){let K=m[W];K||(K=new mo,m[W]=K);let q=d.getCameraImage(W);K.sourceTexture=q}}}}for(let xt=0;xt<A.length;xt++){let St=S[xt],_t=A[xt];St!==null&&_t!==void 0&&_t.update(St,it,l||o)}Jt&&Jt(j,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),u=null}let Ot=new ap;Ot.setAnimationLoop(le),this.setAnimationLoop=function(j){Jt=j},this.dispose=function(){}}},Ps=new Le,P_=new jt;lc=class{constructor(t={}){let{canvas:e=Rf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let u=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=ye;let S=0,T=0,P=null,_=-1,b=null,R=new _e,D=new _e,U=null,N=new wt(0),B=0,z=e.width,$=e.height,V=1,tt=null,ht=null,pt=new _e(0,0,z,$),Dt=new _e(0,0,z,$),Jt=!1,le=new mr,Ot=!1,j=!1,it=new jt,xt=new w,St=new _e,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function mt(){return P===null?V:1}let L=i;function W(C,O){return e.getContext(C,O)}try{let C={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),L===null){let O="webgl2";if(L=W(O,C),L===null)throw W(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let K,q,Z,rt,et,ot,zt,Yt,I,E,k,Y,nt,J,Lt,ft,Ct,Pt,at,bt,Wt,Ut,vt,te;function F(){K=new $x(L),K.init(),Ut=new A_(L,K),q=new Gx(L,K,t,Ut),Z=new T_(L,K),q.reversedDepthBuffer&&p&&Z.buffers.depth.setReversed(!0),rt=new Qx(L),et=new d_,ot=new w_(L,K,Z,et,q,Ut,rt),zt=new Xx(v),Yt=new Kx(v),I=new rg(L),vt=new kx(L,I),E=new Jx(L,I,rt,vt),k=new ey(L,E,I,rt),at=new ty(L,q,ot),ft=new Wx(et),Y=new u_(v,zt,Yt,K,q,vt,ft),nt=new I_(v,et),J=new p_,Lt=new v_(K),Pt=new Hx(v,zt,Yt,Z,k,f,c),Ct=new S_(v,k,q),te=new L_(L,rt,q,Z),bt=new Vx(L,K,rt),Wt=new jx(L,K,rt),rt.programs=Y.programs,v.capabilities=q,v.extensions=K,v.properties=et,v.renderLists=J,v.shadowMap=Ct,v.state=Z,v.info=rt}F();let dt=new vu(v,L);this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=K.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=K.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(z,$,!1))},this.getSize=function(C){return C.set(z,$)},this.setSize=function(C,O,G=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,$=O,e.width=Math.floor(C*V),e.height=Math.floor(O*V),G===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(z*V,$*V).floor()},this.setDrawingBufferSize=function(C,O,G){z=C,$=O,V=G,e.width=Math.floor(C*G),e.height=Math.floor(O*G),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(pt)},this.setViewport=function(C,O,G,X){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,O,G,X),Z.viewport(R.copy(pt).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Dt)},this.setScissor=function(C,O,G,X){C.isVector4?Dt.set(C.x,C.y,C.z,C.w):Dt.set(C,O,G,X),Z.scissor(D.copy(Dt).multiplyScalar(V).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(C){Z.setScissorTest(Jt=C)},this.setOpaqueSort=function(C){tt=C},this.setTransparentSort=function(C){ht=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,G=!0){let X=0;if(C){let H=!1;if(P!==null){let ct=P.texture.format;H=ct===Cl||ct===Rl||ct===Al}if(H){let ct=P.texture.type,Mt=ct===nn||ct===is||ct===vr||ct===br||ct===El||ct===Tl,Rt=Pt.getClearColor(),Et=Pt.getClearAlpha(),Vt=Rt.r,qt=Rt.g,Bt=Rt.b;Mt?(u[0]=Vt,u[1]=qt,u[2]=Bt,u[3]=Et,L.clearBufferuiv(L.COLOR,0,u)):(x[0]=Vt,x[1]=qt,x[2]=Bt,x[3]=Et,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}O&&(X|=L.DEPTH_BUFFER_BIT),G&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Pt.dispose(),J.dispose(),Lt.dispose(),et.dispose(),zt.dispose(),Yt.dispose(),k.dispose(),vt.dispose(),te.dispose(),Y.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",on),dt.removeEventListener("sessionend",Qu),as.stop()};function gt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=rt.autoReset,O=Ct.enabled,G=Ct.autoUpdate,X=Ct.needsUpdate,H=Ct.type;F(),rt.autoReset=C,Ct.enabled=O,Ct.autoUpdate=G,Ct.needsUpdate=X,Ct.type=H}function lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q(C){let O=C.target;O.removeEventListener("dispose",Q),It(O)}function It(C){Zt(C),et.remove(C)}function Zt(C){let O=et.get(C).programs;O!==void 0&&(O.forEach(function(G){Y.releaseProgram(G)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,G,X,H,ct){O===null&&(O=_t);let Mt=H.isMesh&&H.matrixWorld.determinant()<0,Rt=Rm(C,O,G,X,H);Z.setMaterial(X,Mt);let Et=G.index,Vt=1;if(X.wireframe===!0){if(Et=E.getWireframeAttribute(G),Et===void 0)return;Vt=2}let qt=G.drawRange,Bt=G.attributes.position,ae=qt.start*Vt,Se=(qt.start+qt.count)*Vt;ct!==null&&(ae=Math.max(ae,ct.start*Vt),Se=Math.min(Se,(ct.start+ct.count)*Vt)),Et!==null?(ae=Math.max(ae,0),Se=Math.min(Se,Et.count)):Bt!=null&&(ae=Math.max(ae,0),Se=Math.min(Se,Bt.count));let Be=Se-ae;if(Be<0||Be===1/0)return;vt.setup(H,X,Rt,G,Et);let Re,Te=bt;if(Et!==null&&(Re=I.get(Et),Te=Wt,Te.setIndex(Re)),H.isMesh)X.wireframe===!0?(Z.setLineWidth(X.wireframeLinewidth*mt()),Te.setMode(L.LINES)):Te.setMode(L.TRIANGLES);else if(H.isLine){let Ht=X.linewidth;Ht===void 0&&(Ht=1),Z.setLineWidth(Ht*mt()),H.isLineSegments?Te.setMode(L.LINES):H.isLineLoop?Te.setMode(L.LINE_LOOP):Te.setMode(L.LINE_STRIP)}else H.isPoints?Te.setMode(L.POINTS):H.isSprite&&Te.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ht=H._multiDrawStarts,De=H._multiDrawCounts,fe=H._multiDrawCount,Ci=Et?I.get(Et).bytesPerElement:1,Hs=et.get(X).currentProgram.getUniforms();for(let Pi=0;Pi<fe;Pi++)Hs.setValue(L,"_gl_DrawID",Pi),Te.render(Ht[Pi]/Ci,De[Pi])}else if(H.isInstancedMesh)Te.renderInstances(ae,Be,H.count);else if(G.isInstancedBufferGeometry){let Ht=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,De=Math.min(G.instanceCount,Ht);Te.renderInstances(ae,Be,De)}else Te.render(ae,Be)};function Ae(C,O,G){C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=ni,C.needsUpdate=!0,ta(C,O,G),C.side=In,C.needsUpdate=!0,ta(C,O,G),C.side=Oe):ta(C,O,G)}this.compile=function(C,O,G=null){G===null&&(G=C),m=Lt.get(G),m.init(O),M.push(m),G.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),C!==G&&C.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let X=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){let Rt=ct[Mt];Ae(Rt,G,H),X.add(Rt)}else Ae(ct,G,H),X.add(ct)}),m=M.pop(),X},this.compileAsync=function(C,O,G=null){let X=this.compile(C,O,G);return new Promise(H=>{function ct(){if(X.forEach(function(Mt){et.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){H(C);return}setTimeout(ct,10)}K.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ge=null;function En(C){ge&&ge(C)}function on(){as.stop()}function Qu(){as.start()}let as=new ap;as.setAnimationLoop(En),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(C){ge=C,dt.setAnimationLoop(C),C===null?as.stop():as.start()},dt.addEventListener("sessionstart",on),dt.addEventListener("sessionend",Qu),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,O,P),m=Lt.get(C,M.length),m.init(O),M.push(m),it.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),le.setFromProjectionMatrix(it,Ji,O.reversedDepth),j=this.localClippingEnabled,Ot=ft.init(this.clippingPlanes,j),g=J.get(C,y.length),g.init(),y.push(g),dt.enabled===!0&&dt.isPresenting===!0){let ct=v.xr.getDepthSensingMesh();ct!==null&&Yc(ct,O,-1/0,v.sortObjects)}Yc(C,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(tt,ht),st=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,st&&Pt.addToRenderList(g,C),this.info.render.frame++,Ot===!0&&ft.beginShadows();let G=m.state.shadowsArray;Ct.render(G,C,O),Ot===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,H=g.transmissive;if(m.setupLights(),O.isArrayCamera){let ct=O.cameras;if(H.length>0)for(let Mt=0,Rt=ct.length;Mt<Rt;Mt++){let Et=ct[Mt];ed(X,H,C,Et)}st&&Pt.render(C);for(let Mt=0,Rt=ct.length;Mt<Rt;Mt++){let Et=ct[Mt];td(g,C,Et,Et.viewport)}}else H.length>0&&ed(X,H,C,O),st&&Pt.render(C),td(g,C,O);P!==null&&T===0&&(ot.updateMultisampleRenderTarget(P),ot.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(v,C,O),vt.resetDefaultState(),_=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],Ot===!0&&ft.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Yc(C,O,G,X){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)G=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||le.intersectsSprite(C)){X&&St.setFromMatrixPosition(C.matrixWorld).applyMatrix4(it);let Mt=k.update(C),Rt=C.material;Rt.visible&&g.push(C,Mt,Rt,G,St.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||le.intersectsObject(C))){let Mt=k.update(C),Rt=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),St.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),St.copy(Mt.boundingSphere.center)),St.applyMatrix4(C.matrixWorld).applyMatrix4(it)),Array.isArray(Rt)){let Et=Mt.groups;for(let Vt=0,qt=Et.length;Vt<qt;Vt++){let Bt=Et[Vt],ae=Rt[Bt.materialIndex];ae&&ae.visible&&g.push(C,Mt,ae,G,St.z,Bt)}}else Rt.visible&&g.push(C,Mt,Rt,G,St.z,null)}}let ct=C.children;for(let Mt=0,Rt=ct.length;Mt<Rt;Mt++)Yc(ct[Mt],O,G,X)}function td(C,O,G,X){let H=C.opaque,ct=C.transmissive,Mt=C.transparent;m.setupLightsView(G),Ot===!0&&ft.setGlobalState(v.clippingPlanes,G),X&&Z.viewport(R.copy(X)),H.length>0&&Qo(H,O,G),ct.length>0&&Qo(ct,O,G),Mt.length>0&&Qo(Mt,O,G),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function ed(C,O,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new un(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Mr:nn,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let ct=m.state.transmissionRenderTarget[X.id],Mt=X.viewport||R;ct.setSize(Mt.z*v.transmissionResolutionScale,Mt.w*v.transmissionResolutionScale);let Rt=v.getRenderTarget(),Et=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(ct),v.getClearColor(N),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),st&&Pt.render(G);let qt=v.toneMapping;v.toneMapping=Nn;let Bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),Ot===!0&&ft.setGlobalState(v.clippingPlanes,X),Qo(C,G,X),ot.updateMultisampleRenderTarget(ct),ot.updateRenderTargetMipmap(ct),K.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Se=0,Be=O.length;Se<Be;Se++){let Re=O[Se],Te=Re.object,Ht=Re.geometry,De=Re.material,fe=Re.group;if(De.side===Oe&&Te.layers.test(X.layers)){let Ci=De.side;De.side=ni,De.needsUpdate=!0,id(Te,G,X,Ht,De,fe),De.side=Ci,De.needsUpdate=!0,ae=!0}}ae===!0&&(ot.updateMultisampleRenderTarget(ct),ot.updateRenderTargetMipmap(ct))}v.setRenderTarget(Rt,Et,Vt),v.setClearColor(N,B),Bt!==void 0&&(X.viewport=Bt),v.toneMapping=qt}function Qo(C,O,G){let X=O.isScene===!0?O.overrideMaterial:null;for(let H=0,ct=C.length;H<ct;H++){let Mt=C[H],Rt=Mt.object,Et=Mt.geometry,Vt=Mt.group,qt=Mt.material;qt.allowOverride===!0&&X!==null&&(qt=X),Rt.layers.test(G.layers)&&id(Rt,O,G,Et,qt,Vt)}}function id(C,O,G,X,H,ct){C.onBeforeRender(v,O,G,X,H,ct),C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(v,O,G,X,C,ct),H.transparent===!0&&H.side===Oe&&H.forceSinglePass===!1?(H.side=ni,H.needsUpdate=!0,v.renderBufferDirect(G,O,X,H,C,ct),H.side=In,H.needsUpdate=!0,v.renderBufferDirect(G,O,X,H,C,ct),H.side=Oe):v.renderBufferDirect(G,O,X,H,C,ct),C.onAfterRender(v,O,G,X,H,ct)}function ta(C,O,G){O.isScene!==!0&&(O=_t);let X=et.get(C),H=m.state.lights,ct=m.state.shadowsArray,Mt=H.state.version,Rt=Y.getParameters(C,H.state,ct,O,G),Et=Y.getProgramCacheKey(Rt),Vt=X.programs;X.environment=C.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(C.isMeshStandardMaterial?Yt:zt).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",Q),Vt=new Map,X.programs=Vt);let qt=Vt.get(Et);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===Mt)return sd(C,Rt),qt}else Rt.uniforms=Y.getUniforms(C),C.onBeforeCompile(Rt,v),qt=Y.acquireProgram(Rt,Et),Vt.set(Et,qt),X.uniforms=Rt.uniforms;let Bt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=ft.uniform),sd(C,Rt),X.needsLights=Pm(C),X.lightsStateVersion=Mt,X.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function nd(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Ar.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function sd(C,O){let G=et.get(C);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Rm(C,O,G,X,H){O.isScene!==!0&&(O=_t),ot.resetTextureUnits();let ct=O.fog,Mt=X.isMeshStandardMaterial?O.environment:null,Rt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:gs,Et=(X.isMeshStandardMaterial?Yt:zt).get(X.envMap||Mt),Vt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Bt=!!G.morphAttributes.position,ae=!!G.morphAttributes.normal,Se=!!G.morphAttributes.color,Be=Nn;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Be=v.toneMapping);let Re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Te=Re!==void 0?Re.length:0,Ht=et.get(X),De=m.state.lights;if(Ot===!0&&(j===!0||C!==b)){let mi=C===b&&X.id===_;ft.setState(X,C,mi)}let fe=!1;X.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==De.state.version||Ht.outputColorSpace!==Rt||H.isBatchedMesh&&Ht.batching===!1||!H.isBatchedMesh&&Ht.batching===!0||H.isBatchedMesh&&Ht.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ht.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ht.instancing===!1||!H.isInstancedMesh&&Ht.instancing===!0||H.isSkinnedMesh&&Ht.skinning===!1||!H.isSkinnedMesh&&Ht.skinning===!0||H.isInstancedMesh&&Ht.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ht.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ht.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ht.instancingMorph===!1&&H.morphTexture!==null||Ht.envMap!==Et||X.fog===!0&&Ht.fog!==ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ft.numPlanes||Ht.numIntersection!==ft.numIntersection)||Ht.vertexAlphas!==Vt||Ht.vertexTangents!==qt||Ht.morphTargets!==Bt||Ht.morphNormals!==ae||Ht.morphColors!==Se||Ht.toneMapping!==Be||Ht.morphTargetsCount!==Te)&&(fe=!0):(fe=!0,Ht.__version=X.version);let Ci=Ht.currentProgram;fe===!0&&(Ci=ta(X,O,H));let Hs=!1,Pi=!1,kr=!1,Ue=Ci.getUniforms(),zi=Ht.uniforms;if(Z.useProgram(Ci.program)&&(Hs=!0,Pi=!0,kr=!0),X.id!==_&&(_=X.id,Pi=!0),Hs||b!==C){Z.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ue.setValue(L,"projectionMatrix",C.projectionMatrix),Ue.setValue(L,"viewMatrix",C.matrixWorldInverse);let Ei=Ue.map.cameraPosition;Ei!==void 0&&Ei.setValue(L,xt.setFromMatrixPosition(C.matrixWorld)),q.logarithmicDepthBuffer&&Ue.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ue.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Pi=!0,kr=!0)}if(H.isSkinnedMesh){Ue.setOptional(L,H,"bindMatrix"),Ue.setOptional(L,H,"bindMatrixInverse");let mi=H.skeleton;mi&&(mi.boneTexture===null&&mi.computeBoneTexture(),Ue.setValue(L,"boneTexture",mi.boneTexture,ot))}H.isBatchedMesh&&(Ue.setOptional(L,H,"batchingTexture"),Ue.setValue(L,"batchingTexture",H._matricesTexture,ot),Ue.setOptional(L,H,"batchingIdTexture"),Ue.setValue(L,"batchingIdTexture",H._indirectTexture,ot),Ue.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Ue.setValue(L,"batchingColorTexture",H._colorsTexture,ot));let Hi=G.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&at.update(H,G,Ci),(Pi||Ht.receiveShadow!==H.receiveShadow)&&(Ht.receiveShadow=H.receiveShadow,Ue.setValue(L,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(zi.envMap.value=Et,zi.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(zi.envMapIntensity.value=O.environmentIntensity),Pi&&(Ue.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&Cm(zi,kr),ct&&X.fog===!0&&nt.refreshFogUniforms(zi,ct),nt.refreshMaterialUniforms(zi,X,V,$,m.state.transmissionRenderTarget[C.id]),Ar.upload(L,nd(Ht),zi,ot)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ar.upload(L,nd(Ht),zi,ot),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ue.setValue(L,"center",H.center),Ue.setValue(L,"modelViewMatrix",H.modelViewMatrix),Ue.setValue(L,"normalMatrix",H.normalMatrix),Ue.setValue(L,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let mi=X.uniformsGroups;for(let Ei=0,Zc=mi.length;Ei<Zc;Ei++){let ls=mi[Ei];te.update(ls,Ci),te.bind(ls,Ci)}}return Ci}function Cm(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Pm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,O,G){let X=et.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),et.get(C.texture).__webglTexture=O,et.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let G=et.get(C);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};let Im=L.createFramebuffer();this.setRenderTarget=function(C,O=0,G=0){P=C,S=O,T=G;let X=!0,H=null,ct=!1,Mt=!1;if(C){let Et=et.get(C);if(Et.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)ot.setupRenderTarget(C);else if(Et.__hasExternalTextures)ot.rebindTextures(C,et.get(C.texture).__webglTexture,et.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Bt=C.depthTexture;if(Et.__boundDepthTexture!==Bt){if(Bt!==null&&et.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(C)}}let Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);let qt=et.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qt[O])?H=qt[O][G]:H=qt[O],ct=!0):C.samples>0&&ot.useMultisampledRTT(C)===!1?H=et.get(C).__webglMultisampledFramebuffer:Array.isArray(qt)?H=qt[G]:H=qt,R.copy(C.viewport),D.copy(C.scissor),U=C.scissorTest}else R.copy(pt).multiplyScalar(V).floor(),D.copy(Dt).multiplyScalar(V).floor(),U=Jt;if(G!==0&&(H=Im),Z.bindFramebuffer(L.FRAMEBUFFER,H)&&X&&Z.drawBuffers(C,H),Z.viewport(R),Z.scissor(D),Z.setScissorTest(U),ct){let Et=et.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,G)}else if(Mt){let Et=O;for(let Vt=0;Vt<C.textures.length;Vt++){let qt=et.get(C.textures[Vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Vt,qt.__webglTexture,G,Et)}}else if(C!==null&&G!==0){let Et=et.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Et.__webglTexture,G)}_=-1},this.readRenderTargetPixels=function(C,O,G,X,H,ct,Mt,Rt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){Z.bindFramebuffer(L.FRAMEBUFFER,Et);try{let Vt=C.textures[Rt],qt=Vt.format,Bt=Vt.type;if(!q.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-X&&G>=0&&G<=C.height-H&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Rt),L.readPixels(O,G,X,H,Ut.convert(qt),Ut.convert(Bt),ct))}finally{let Vt=P!==null?et.get(P).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,O,G,X,H,ct,Mt,Rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et)if(O>=0&&O<=C.width-X&&G>=0&&G<=C.height-H){Z.bindFramebuffer(L.FRAMEBUFFER,Et);let Vt=C.textures[Rt],qt=Vt.format,Bt=Vt.type;if(!q.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Rt),L.readPixels(O,G,X,H,Ut.convert(qt),Ut.convert(Bt),0);let Se=P!==null?et.get(P).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Se);let Be=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cf(L,Be,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.deleteBuffer(ae),L.deleteSync(Be),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,G=0){let X=Math.pow(2,-G),H=Math.floor(C.image.width*X),ct=Math.floor(C.image.height*X),Mt=O!==null?O.x:0,Rt=O!==null?O.y:0;ot.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,Mt,Rt,H,ct),Z.unbindTexture()};let Lm=L.createFramebuffer(),Dm=L.createFramebuffer();this.copyTextureToTexture=function(C,O,G=null,X=null,H=0,ct=null){ct===null&&(H!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=H,H=0):ct=0);let Mt,Rt,Et,Vt,qt,Bt,ae,Se,Be,Re=C.isCompressedTexture?C.mipmaps[ct]:C.image;if(G!==null)Mt=G.max.x-G.min.x,Rt=G.max.y-G.min.y,Et=G.isBox3?G.max.z-G.min.z:1,Vt=G.min.x,qt=G.min.y,Bt=G.isBox3?G.min.z:0;else{let Hi=Math.pow(2,-H);Mt=Math.floor(Re.width*Hi),Rt=Math.floor(Re.height*Hi),C.isDataArrayTexture?Et=Re.depth:C.isData3DTexture?Et=Math.floor(Re.depth*Hi):Et=1,Vt=0,qt=0,Bt=0}X!==null?(ae=X.x,Se=X.y,Be=X.z):(ae=0,Se=0,Be=0);let Te=Ut.convert(O.format),Ht=Ut.convert(O.type),De;O.isData3DTexture?(ot.setTexture3D(O,0),De=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ot.setTexture2DArray(O,0),De=L.TEXTURE_2D_ARRAY):(ot.setTexture2D(O,0),De=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let fe=L.getParameter(L.UNPACK_ROW_LENGTH),Ci=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Hs=L.getParameter(L.UNPACK_SKIP_PIXELS),Pi=L.getParameter(L.UNPACK_SKIP_ROWS),kr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Re.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Re.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Bt);let Ue=C.isDataArrayTexture||C.isData3DTexture,zi=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let Hi=et.get(C),mi=et.get(O),Ei=et.get(Hi.__renderTarget),Zc=et.get(mi.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Ei.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zc.__webglFramebuffer);for(let ls=0;ls<Et;ls++)Ue&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,et.get(C).__webglTexture,H,Bt+ls),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,et.get(O).__webglTexture,ct,Be+ls)),L.blitFramebuffer(Vt,qt,Mt,Rt,ae,Se,Mt,Rt,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||et.has(C)){let Hi=et.get(C),mi=et.get(O);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Lm),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dm);for(let Ei=0;Ei<Et;Ei++)Ue?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Hi.__webglTexture,H,Bt+Ei):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Hi.__webglTexture,H),zi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mi.__webglTexture,ct,Be+Ei):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mi.__webglTexture,ct),H!==0?L.blitFramebuffer(Vt,qt,Mt,Rt,ae,Se,Mt,Rt,L.COLOR_BUFFER_BIT,L.NEAREST):zi?L.copyTexSubImage3D(De,ct,ae,Se,Be+Ei,Vt,qt,Mt,Rt):L.copyTexSubImage2D(De,ct,ae,Se,Vt,qt,Mt,Rt);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else zi?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(De,ct,ae,Se,Be,Mt,Rt,Et,Te,Ht,Re.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(De,ct,ae,Se,Be,Mt,Rt,Et,Te,Re.data):L.texSubImage3D(De,ct,ae,Se,Be,Mt,Rt,Et,Te,Ht,Re):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,ae,Se,Mt,Rt,Te,Ht,Re.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,ae,Se,Re.width,Re.height,Te,Re.data):L.texSubImage2D(L.TEXTURE_2D,ct,ae,Se,Mt,Rt,Te,Ht,Re);L.pixelStorei(L.UNPACK_ROW_LENGTH,fe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ci),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Hs),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,kr),ct===0&&O.generateMipmaps&&L.generateMipmap(De),Z.unbindTexture()},this.initRenderTarget=function(C){et.get(C).__webglFramebuffer===void 0&&ot.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ot.setTextureCube(C,0):C.isData3DTexture?ot.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ot.setTexture2DArray(C,0):ot.setTexture2D(C,0),Z.unbindTexture()},this.resetState=function(){S=0,T=0,P=null,Z.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}});function hc(s,t,e,i,n,r=.24){let o=i/2,a=n/2;return[[-o*(1-r),-a],[o*(1-r),-a],[o,-a*(1-r)],[o,a*(1-r)],[o*(1-r),a],[-o*(1-r),a],[-o,a*(1-r)],[-o,-a*(1-r)]].map(([c,l])=>[s+c,t,e+l])}function Eu(s){return bu.has(s)||bu.set(s,new wt(s).toArray()),bu.get(s)}function Su(s,t){let e=new Qt;return e.setAttribute("position",new Ft(s,3)),e.setAttribute("color",new Ft(t,3)),e}function Cr(s,t){let e=[],i=[],n=[];for(let[l,h,d,p,f,u,x]of t){let g=e.length/3,m=Eu(u);e.push(l,h+.024,d),i.push(...m,x);for(let[y,[M,v]]of[[.14,.84],[.34,.49],[.62,.15],[1,0]].entries()){let A=g+1+y*32;for(let S=0;S<32;S++){let T=ue*S/32,P=A+S,_=A+(S+1)%32;e.push(l+p*M*Math.cos(T),h+.024,d+f*M*Math.sin(T)),i.push(...m,v*x),y===0?n.push(g,_,P):n.push(P-32,_,P,_,P-32,_-32)}}}let o=new Qt;o.setAttribute("position",new Ft(e,3)),o.setAttribute("color",new Ft(i,4)),o.setIndex(n);let a=new re({vertexColors:!0,transparent:!0,blending:qe,depthWrite:!1,toneMapped:!1,fog:!1}),c=new Nt(o,a);c.name="reflected-light",s.add(c)}var ue,kt,de,bu,pe,On=se(()=>{we();ue=2*Math.PI,kt=[-1,1],de=(s,t,e,i,n=i,r=0,o=ue,a=32)=>Array.from({length:a+1},(c,l)=>{let h=r+(o-r)*l/a;return[s+i*Math.cos(h),t+n*Math.sin(h),e]});bu=new Map;pe=class{constructor(){this.faces=[],this.paint=[],this.ink=[],this.stroke=[],this.light=[],this.glow=[]}line(t,e=12374748,i=!1){if(!e)return;let n=Eu(e);for(let r=1;r<t.length+(i?1:0);r++)this.ink.push(...t[r-1],...t[r%t.length]),this.stroke.push(...n,...n)}face(t,e,i,n=!1){let r=n?this.light:this.faces,o=n?this.glow:this.paint,a=Eu(e);for(let c=2;c<t.length;c++)r.push(...t[0],...t[c-1],...t[c]),o.push(...a,...a,...a);i&&this.line(t,i,!0)}loft(t,e,i,n=!0){let r=t[0].length;for(let o=1;o<t.length;o++){let a=t[o-1],c=t[o];for(let l=0;l<r;l++){let h=(l+1)%r;this.face([a[l],c[l],c[h],a[h]],e)}}n&&(this.face(t[0],e),this.face([...t.at(-1)].reverse(),e)),i&&(this.line(t[0],i,!0),this.line(t.at(-1),i,!0))}form(t,e,i){this.loft(t.map(([n,r,o,a=0,c=0,l])=>hc(c,n,a,r,o,l)),e,i)}box(t,e,i,n,r,o,a,c){let l=h=>[[t-n/2,e+h,i-o/2],[t+n/2,e+h,i-o/2],[t+n/2,e+h,i+o/2],[t-n/2,e+h,i+o/2]];this.loft([l(-r/2),l(r/2)],a,c)}bar(t,e,i,n,r,o){let a=new w().fromArray(e).sub(new w().fromArray(t)).normalize(),c=new w(0,1,0);Math.abs(a.y)>.99&&c.set(0,0,1),c.cross(a).normalize();let l=new w().crossVectors(a,c),h=d=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,f])=>new w().fromArray(d).addScaledVector(c,p*i*.5).addScaledVector(l,f*n*.5).toArray());this.loft([h(t),h(e)],r,o)}mount(t,e,{metal:i=.15,rough:n=.68,opacity:r=.65,shadow:o=!0,rim:a=.085,order:c=2}={}){let l=new Xt;if(l.name=e,this.faces.length){let h=Su(this.faces,this.paint);h.computeVertexNormals();let d=new be({vertexColors:!0,roughness:n,metalness:i,side:Oe,flatShading:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});d.onBeforeCompile=f=>{f.uniforms.penRim={value:a},f.fragmentShader=`uniform float penRim;
`+f.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          float edge = 1.0 - saturate(dot(normalize(vViewPosition), normal));
          totalEmissiveRadiance += diffuseColor.rgb * 0.18 + vec3(0.72,0.86,1.0)*penRim*edge*edge*edge;`)};let p=new Nt(h,d);p.name=e+"-faces",p.castShadow=o,p.receiveShadow=!0,l.add(p)}if(this.light.length){let h=new re({side:Oe,toneMapped:!1,vertexColors:!0});l.add(new Nt(Su(this.light,this.glow),h))}if(this.ink.length){let h=new ke({vertexColors:!0,transparent:!0,opacity:r,depthWrite:!1,toneMapped:!1}),d=new li(Su(this.ink,this.stroke),h);d.name=e+"-pen",d.renderOrder=c,l.add(d)}return t.add(l),l}}});function D_(s,t){let e=new pe,{trim:i,mask:n,cloth:r,hotel:o,roof:a}=t,c=a?vi:Ee;e.form([[-.122,.106,.16,-.012],[-.077,.192,.22],[-.01,.225,.234],[.069,.23,.224],[.103,.194,.19],[.122,.121,.108]],ui,Wi);for(let l of kt){let h=m=>m.map(([y,M,v])=>[y*l,M,v]),d=(m,y,M,v)=>e.face(h(m),y,M,v),p=[0,-.025,-.142],f=[0,-.124,-.095],u=[.079,-.027,-.119],x=[.067,-.098,-.093],g=[.114,.021,-.061];if(d([p,u,x,f],n,c),d([u,g,[.109,-.053,-.042],x],a?Pr:Wi,Ee),d([p,[0,.036,-.133],[.023,-.003,-.128]],n,Ee),d([[0,-.025,-.142],[.023,-.003,-.128],[.088,.007,-.112],u],n),d([[0,.036,-.133],[.067,.052,-.117],[.099,.042,-.087],[.077,.023,-.114],[.017,.01,-.132]],n,c),d([[.08,.03,-.11],[.116,.06,-.052],g,u,[.091,.006,-.111]],i),d([[.019,.005,-.132],[.086,.019,-.114],[.078,.012,-.118],[.026,-.003,-.131]],Ho,0,!0),e.line(h([[.008,-.03,-.142],[.032,-.065,-.126],[.055,-.084,-.107]]),ui),e.line(h([[.009,-.114,-.105],[.012,-.084,-.12],[.039,-.047,-.134]]),Pr),!o)for(let m=0;m<3;m++){let y=-.046-m*.012;e.line(h([[.046,y,-.132+m*.005],[.073,y+.009,-.119+m*.004]]),ui)}e.form([[-.04,.029,.061,.003,l*.11],[.027,.038,.07,.003,l*.11]],r,i),e.line(de(0,0,0,.021,.021,0,ue,12).map(([m,y])=>[l*.13,y,m]),i)}if(o){for(let h of kt){let d=p=>p.map(([f,u,x])=>[h*f,u,x]);e.face(d([[.009,.004,-.134],[.086,.022,-.116],[.071,.037,-.123],[.014,.009,-.139]]),ui,vi),e.line(d([[.064,-.005,-.124],[.084,-.021,-.123],[.051,-.039,-.135]]),Pr)}e.face([[.054,-.008,-.128],[.064,-.028,-.129],[.055,-.037,-.135],[.046,-.029,-.136]],10038330);let l=(h,d,p,f=0)=>de(0,0,0,d,p,0,ue,28).slice(0,-1).map(([u,x])=>[u,h+x*.14+f*(u/d)**2,x]);e.loft([l(.068,.119,.139),l(.066,.18,.186,.017),l(.075,.18,.186,.017),l(.085,.12,.135)],ui,Ee),e.line(l(.076,.18,.187,.017),i,!0),e.loft([l(.081,.122,.135),l(.193,.111,.122),l(.214,.096,.111),l(.217,.078,.086),l(.19,.058,.068)],mn,Ee),e.loft([l(.09,.123,.136),l(.118,.121,.134)],9971e3,i),e.line(l(.096,.124,.137),Ho,!0),e.face([[-.126,.098,-.034],[-.125,.107,-.079],[-.121,.118,-.036]],Pr,vi)}else if(a){e.form([[.042,.248,.23,.013],[.096,.25,.245,.01],[.16,.187,.193,.023],[.202,.083,.113,.029],[.218,.037,.06,.025]],r,i);for(let l of kt)e.face([[0,.046,-.133],[l*.127,.095,-.073],[l*.076,.157,-.058],[0,.189,-.055]],r,i),e.face([[l*.097,.049,-.092],[l*.129,.103,-.071],[l*.128,-.095,.018],[l*.104,-.128,-.073]],r,vi),e.line([[l*.126,.068,-.091],[l*.109,.116,-.091],[0,.181,-.063]],vi);for(let l of[.047,.036])e.line(de(0,.106,-.115,l,l,-.44,Math.PI+.44),vi);for(let l=0;l<=12;l++){let h=l*Math.PI/12;e.line([.052,l%2?.061:.082].map(d=>[d*Math.cos(h),.106+d*Math.sin(h),-.12+d*Math.sin(h)*.65]),vi)}e.face([[0,.151,-.111],[.019,.104,-.119],[0,.058,-.134],[-.019,.104,-.119]],Pr,vi),e.line([[0,.129,-.125],[0,.081,-.138]],Ho)}else{for(let l of kt){let h=d=>d.map(([p,f,u])=>[l*p,f,u]);e.face(h([[.007,-.016,-.148],[.078,-.008,-.133],[.107,.018,-.105],[.096,.039,-.104],[.015,.023,-.142]]),ui,Wi),e.face(h([[.016,.004,-.148],[.091,.017,-.128],[.076,.009,-.135],[.019,-.004,-.149]]),Ho,null,!0),e.face(h([[0,-.031,-.148],[.077,-.017,-.135],[.069,-.077,-.116],[0,-.117,-.113]]),r,Ee);for(let d=0;d<4;d++)e.line(h([[.012,-.042-d*.014,-.149+d*.006],[.059,-.033-d*.013,-.137+d*.005]]),Ee)}e.form([[.039,.245,.252],[.078,.251,.245],[.117,.193,.193],[.129,.106,.105]],r,Ee),e.form([[.041,.248,.257],[.052,.25,.256]],ui,Ee);for(let l of kt)e.face([[0,.046,-.13],[l*.081,.061,-.127],[l*.072,.098,-.11],[0,.12,-.09]],Wi,Ee),e.line([[l*.019,.056,-.132],[l*.016,.117,-.099],[l*.021,.132,.036]],Tu)}s.headVisual=e.mount(s.upperBody,t.name+"-mask",{metal:.29,rough:.48,opacity:.72,rim:.14}),s.headVisual.position.set(0,1.66,-.005)}function U_(s,t){let{cloth:e,trim:i,roof:n,hotel:r}=t,o=new pe;o.form([[.87,.337,.25],[1.02,.34,.263],[1.19,.375,.285],[1.38,.43,.302],[1.434,.416,.26],[1.493,.239,.177]],e,Ee),o.form([[1.36,.55,.19],[1.405,.655,.202],[1.441,.538,.193],[1.5,.21,.162]],e,Ee),o.form([[1.421,.173,.171],[1.565,.14,.163]],mn),o.form([[.914,.365,.275],[.991,.359,.277]],mn,Ee),o.box(0,.953,-.144,.078,.055,.014,i,ui),o.face([[0,.97,-.154],[.024,.953,-.154],[0,.936,-.154],[-.024,.953,-.154]],ui);for(let u of[.065,.081])o.line(de(0,1.311,.163,u,u,-.61,Math.PI+.61),i);for(let u of kt){o.line([[0,1.369,.166],[u*.038,1.303,.166],[0,1.19,.166]],i);for(let x=0;x<4;x++)o.line([[u*(.043+.014*x),1.291,.164],[u*(.043+.014*x),1.217+.017*x,.162]],i)}let a=r?6895686:n?4087658:4412265;o.face([[-.084,1.469,-.128],[.084,1.469,-.128],[0,1.164,-.166]],r?Tu:mn,Ee);for(let u of kt){let x=m=>m.map(([y,M,v])=>[u*y,M,v]),g=(m,y,M)=>o.face(x(m),y,M);if(g([[.016,1.174,-.16],[.081,1.38,-.161],[.155,1.43,-.124],[.163,1.365,-.151]],a,i),g([[.079,1.383,-.163],[.053,1.479,-.116],[.12,1.47,-.11],[.164,1.41,-.145]],e,Ee),g([[.017,1.168,-.16],[.156,1.33,-.149],[.14,1.233,-.15]],e),o.line(x([[.161,1.31,-.139],[.12,1.19,-.148],[.12,1.005,-.139]]),Ee),o.line(x([[.016,1.435,.123],[.163,1.37,.152],[.099,1.18,.151],[.09,1,.137]]),Ee),o.line(x([[.184,1.374,.128],[.032,1.32,.158],[0,1.24,.157]]),i),n){g([[.053,1.46,-.118],[.139,1.565,-.125],[.165,1.599,.073],[.097,1.47,.09]],a,vi),g([[.165,1.599,.073],[0,1.604,.168],[0,1.454,.113],[.12,1.46,.076]],e,i);for(let m=0;m<3;m++){let y=1.51-m*.045,M=-.087-m*.023;g([[.081,y,M],[.29,y-.079,M*.83],[.255,y-.111,M],[.128,y-.085,M-.023]],a,i)}}else if(r){for(let m=0;m<6;m++){let y=1.046+m*.041;o.line(x([[.041,y,-.16],[.078,y+.015,-.159]]),Pr)}o.line(x([[.033,1.085,-.153],[.113,1.13,-.153],[.151,1.14,-.131]]),i)}else{for(let m=0;m<4;m++){let y=1.29-m*.067;g([[.018,y+.01,-.158],[.175,y+.034,-.141],[.16,y-.016,-.149],[.025,y-.048,-.155]],a,Ee)}o.bar([u*.158,1.44,-.139],[u*.105,1.006,-.153],.037,.014,ui,Wi)}for(let m of[1.018,1.071,1.124,1.177])o.box(u*.039,m,-.157,.013,.013,.01,i);for(let m=0;m<3;m++)o.line(x([[.103,1.36+m*.015,-.167],[.135,1.371+m*.015,-.159]]),vi)}if(r)o.face([[-.024,1.453,-.151],[.024,1.453,-.151],[.012,1.395,-.168],[0,1.366,-.17],[-.014,1.395,-.168]],7804452,vi),o.face([[0,1.411,-.169],[.02,1.345,-.168],[0,1.207,-.17],[-.02,1.345,-.168]],11412541),o.line(de(.091,1.24,-.17,.064,.062,Math.PI,ue),vi);else{let u=n?1.401:1.352;o.face(de(0,u,-.173,.04,.04,0,ue,12).slice(0,-1),ui,i),o.line(de(0,u,-.174,.026),i),o.face([[0,u+.017,-.175],[.011,u,-.175],[0,u-.017,-.175],[-.011,u,-.175]],Ho,0,!0)}s.torso=o.mount(s.upperBody,t.name+"-jacket"),s.abdomen=s.torso,s.pelvis=Ds(s.visual);let c=new pe;c.form([[.779,.35,.264],[.858,.389,.296],[.918,.353,.27]],mn,Ee),c.mount(s.pelvis,"waist"),s.coatTail=Ds(s.pelvis,0,.85);let l=[],h=n?-.396:r?-.32:-.108,d=new pe,p=hc(0,.044,0,.409,.295),f=hc(0,h,.034,.528,.423);for(let u=1;u<8;u++){let x=(u+1)%8;d.face([p[u],p[x],f[x],f[u]],e),d.line([p[u],f[u],f[x]],u%2?i:Ee)}d.mount(s.coatTail,"skirt");for(let u of kt){let x=new pe,g=[[u*.003,.04,-.002],[u*.156,.044,-.002],[u*.201,h,-.03],[u*.035,h+.038,-.042]];x.face(g,e,i),x.line([[u*.027,0,-.006],[u*.055,h+.051,-.043],[u*.189,h+.016,-.034]],n?vi:Ee);let m=x.mount(s.coatTail,"pleat");m.position.z=-.148,l.push(m)}s.stylePose=u=>{for(let x=0;x<2;x++){let g=u.legs[x].hip.quaternion;l[x].rotation.x=.035+Math.max(0,Math.atan2(2*(g.y*g.z+g.w*g.x),1-2*(g.x*g.x+g.z*g.z)))*.91}}}function F_(s,t){let{cloth:e,trim:i}=t;s.legs=kt.map(n=>{let r=Ds(s.visual,n*.13,.86),o=Ds(r,0,-.42),a=new pe;a.form([[-.421,.137,.167],[-.356,.145,.185],[-.288,.17,.205],[-.124,.179,.22],[0,.165,.212]],mn,Wi),a.line([[n*.085,-.28,0],[n*.091,-.112,0],[n*.082,-.02,0]],Wi),a.mount(r,"trouser");let c=new pe;c.form([[-.401,.127,.161],[-.296,.136,.17],[-.235,.144,.187,.013],[-.131,.163,.203,.014],[-.055,.143,.189],[.023,.135,.163]],mn,Wi),c.form([[-.34,.141,.185],[-.248,.15,.198]],ui,Ee),c.face([[-.064,-.029,-.092],[0,.029,-.101],[.064,-.029,-.092],[.047,-.091,-.102],[0,-.116,-.112],[-.047,-.091,-.102]],e,Wi),c.line([[0,-.115,-.114],[0,-.22,-.092],[0,-.235,-.094]],Ee),c.mount(o,"gaiter");let l=new pe;l.form([[-.049,.171,.302,-.035],[-.027,.178,.312,-.038],[-.009,.168,.303,-.035]],ui,Ee),l.form([[-.009,.165,.297,-.038],[.026,.155,.277,-.033],[.05,.137,.18],[.104,.114,.143,.012]],mn,Wi);for(let d=0;d<4;d++)l.line([[-.04,.039+d*.009,-.12+d*.012],[.04,.039+d*.009,-.12+d*.012]],Ee);let h=l.mount(o,"boot");return h.position.y=-.4,{side:n,hip:r,knee:o,shoe:h}}),s.arms=kt.map(n=>{let r=Ds(s.upperBody,n*.29,1.4),o=Ds(r,0,-.32),a=Ds(o,0,-.3),c=new pe;c.form([[-.166,.115,.13],[-.118,.116,.123],[-.102,.13,.143],[.055,.146,.158],[.135,.16,.168],[.187,.126,.133],[.205,.063,.091]],e,Ee),c.form([[.086,.154,.167],[.104,.158,.171]],ui,i),c.line([[n*.068,-.085,0],[n*.078,.088,0]],Ee);let l=c.mount(r,"sleeve");l.position.y=-.16;let h=new pe;h.form([[-.151,.091,.115],[-.06,.126,.138],[.074,.127,.144],[.113,.109,.123],[.152,.134,.14],[.19,.084,.1]],e,Ee),h.form([[-.146,.105,.13],[-.099,.117,.136]],mn,i);for(let u=0;u<3;u++)h.line([[n*.06,-.117+u*.031,-.029],[n*.064,-.112+u*.031,.027]],i);let d=h.mount(o,"cuff");d.position.y=-.15;let p=new pe;p.form([[-.045,.071,.08],[-.012,.085,.089],[.036,.084,.082],[.05,.067,.065]],mn);for(let u=0;u<4;u++)p.box(0,.027-u*.019,-.04,.076,.016,.028,ui,Wi);p.bar([n*.029,.032,.027],[n*.044,.017,-.046],.02,.024,ui,Wi);let f=p.mount(a,"glove");return{side:n,shoulder:r,elbow:o,wrist:a,upper:l,fore:d,hand:f,upperLength:.32,foreLength:.3}})}function ko({enemy:s,variant:t,elite:e}){let i=s.world.id,n=dp[i]||dp.interior,r={...n,hotel:i==="hotel",roof:i==="meridian",cloth:e?12497558:n.cloth[t],trim:e?vi:n.trim};s.costume=r.name,s.headTop=r.hotel||r.roof?.12:0,s.materials={coat:{color:new wt(r.cloth)},skin:{color:new wt(r.mask)}},F_(s,r),U_(s,r),D_(s,r)}var ui,mn,Ee,Wi,Tu,Ho,vi,Pr,Ds,dp,wu=se(()=>{we();On();ui=725276,mn=1252134,Ee=9281201,Wi=6979732,Tu=15063487,Ho=16724809,vi=15317109,Pr=11039040,Ds=(s,t=0,e=0,i=0)=>{let n=new Xt;return n.position.set(t,e,i),s.add(n),n},dp={interior:{name:"warden",cloth:[2108736,2437440,2436405],trim:10139588,mask:8491422},hotel:{name:"valet",cloth:[4401978,3287610,2698555],trim:13080162,mask:13747635},meridian:{name:"oracle",cloth:[1390663,2373969,2176840],trim:vi,mask:Tu}}});function Ir({closeUp:s=!1,animated:t=!1}={}){let e=new Xt;e.name="eclipse";let i=new pe,n=new pe,r=(f,u,x,g,m=.32)=>[[-u*(1-m),x],[u*(1-m),x],[u,x*(1-m)],[u,-x*(1-m)],[u*(1-m),-x],[-u*(1-m),-x],[-u,-x*(1-m)],[-u,x*(1-m)]].map(([y,M])=>[y,g+M,f]),o=(f,u,x,g,m,y,M,v)=>f.loft([r(u,g,m,y),r(x,g,m,y)],M,v),a={rough:.4,metal:.36,opacity:.78,rim:.18};i.loft([r(-.358,.026,.022,.045),r(-.31,.042,.03,.04),r(-.26,.041,.032,.014),r(.068,.042,.031,-.012),r(.102,.032,.022,-.02)],gn,Oi),n.loft([r(-.324,.033,.029,.055),r(-.297,.043,.042,.051),r(.061,.043,.042,.051),r(.084,.036,.035,.051)],xn,Us);for(let f of kt){let u=(g,m,y=.044,M=Oi,v=!1)=>n.face(g.map(([A,S])=>[f*y,S,A]),m,M,v);if(u([[-.3,.074],[-.278,.087],[-.087,.087],[-.121,.039],[-.268,.039]],dc,.044,16773063),u([[-.109,.039],[-.075,.087],[-.034,.087],[-.054,.039]],gn),u([[-.043,.038],[-.023,.087],[.044,.087],[.061,.07],[.061,.038]],dc,.044,16773063),u([[-.302,.026],[-.29,.032],[.063,.032],[.056,.026]],zn,.044,yn),u([[-.292,.013],[-.265,.021],[-.063,.021],[-.084,.013]],uc),u([[-.084,.049],[-.068,.075],[-.055,.075],[-.068,.049]],fc,.045,0,!0),n.line([[-.31,.08],[-.28,.094],[.061,.094],[.082,.076]].map(([g,m])=>[f*.029,m,g]),Us),s){for(let g=0;g<7;g++){let m=.008+g*.0074;u([[m,.046],[m-.003,.046],[m-.019,.079],[m-.016,.079]],xn,.045,0)}for(let g=0;g<4;g++)n.line([[-.27,.048+g*.009],[-.179,.048+g*.009],[-.151,.063],[-.133+g*.005,.063]].map(([m,y])=>[f*.045,y,m]),gn);for(let g of[.016,.011,.006])n.line(de(-.207,.063,0,g,g,0,ue,24).map(([m,y])=>[f*.0455,y,m]),uc)}let x=(g,m)=>i.face(g.map(([y,M])=>[f*.0425,M,y]),m,Oi);x([[-.252,0],[-.238,-.024],[-.12,-.038],[-.135,0]],xn),x([[-.11,-.031],[-.085,.003],[.047,.005],[.063,-.019]],gn),i.line([[f*.043,-.023,-.23],[f*.043,-.028,-.144],[f*.043,-.009,-.13]],yn)}o(i,-.366,-.316,.042,.04,.048,gn,Us),o(i,-.361,-.354,.043,.041,.048,zn,yn),i.face(de(0,.049,-.367,.025,.025,0,ue,12).slice(0,-1),uc,zn),i.line(de(0,.049,-.3675,.019),fc),i.form([[-.247,.088,.128,.079],[-.208,.08,.119,.071],[-.112,.075,.102,.052],[-.052,.087,.119,.046],[-.023,.073,.115,.037]],gn,Oi);let c=t?new pe:i;c.form([[-.258,.083,.123,.082],[-.25,.095,.14,.081],[-.231,.094,.139,.077]],xn,Us),c.form([[-.234,.092,.133,.077],[-.228,.09,.132,.076]],zn,yn),i.bar([0,-.028,-.129],[0,-.118,-.11],.048,.016,xn,Oi),i.bar([0,-.12,-.115],[0,-.134,.003],.048,.014,xn,Oi),i.bar([0,-.036,-.042],[0,-.09,-.029],.013,.014,zn);for(let f of kt){if(s){let u=(x,g)=>[f*.044,g,x];i.face([u(.025,-.065),u(.073,-.064),u(.114,-.203),u(.044,-.216)],xn,zn);for(let x of[.014,.019])i.line(de(.062,-.108,0,x,x,0,ue,16).map(([g,m])=>[f*.045,m,g]),yn);for(let x=0;x<6;x++){let g=-.075-x*.009;i.line([[f*.045,g,.025],[f*.045,g-.007,.034]],Oi)}}for(let u=0;u<(s?6:4);u++){let x=-.2+u*(s?.014:.03);i.line([[f*.045,x,.038],[f*.045,x+.01,.058],[f*.045,x+.003,.084]],Oi)}}if(o(n,.08,.088,.031,.031,.051,gn,yn),n.face(de(0,.051,.0885,.023,.023,0,ue,12).slice(0,-1),uc,Oi),n.line(de(0,.051,.089,.018),yn),n.line(de(0,.051,.089,.014,.014,.25,4.8),zn),n.face([[0,.062,.09],[.006,.051,.09],[0,.04,.09],[-.006,.051,.09]],fc,0,!0),s)for(let f=0;f<16;f++){let u=f*ue/16;n.line([.021,.024].map(x=>[x*Math.cos(u),.051+x*Math.sin(u),.089]),Us)}let l=(f,u)=>[[-.031,.107],[-.032,.155],[-.024,.176],[-.013,.184],[.013,.184],[.024,.176],[.032,.155],[.031,.107]].map(([x,g])=>[x*u,.145+(g-.145)*u,f]),h=(f,u,x,g)=>{let m=l(f,u),y=l(f,x);for(let M=1;M<m.length;M++)n.face([m[M-1],m[M],y[M],y[M-1]],g);n.line(y,x>1.25?Us:yn)};for(let f of[1,1.34]){let u=l(.025,f),x=l(.063,f);for(let g=1;g<u.length;g++)n.face([u[g-1],u[g],x[g],x[g-1]],gn);n.line(u,Oi)}h(.025,1,1.34,xn),h(.063,1,1.08,zn),h(.063,1.08,1.26,gn),h(.063,1.26,1.34,dc),n.box(0,.098,.028,.084,.021,.089,gn,Oi);for(let f of kt)if(n.box(f*.038,.115,.046,.017,.046,.04,xn,Oi),n.face([[.031,.126],[.042,.126],[.042,.12],[.031,.12]].map(([u,x])=>[u*f,x,.067]),yn,0,!0),s)for(let u=0;u<3;u++){let x=f*(.013+u*.006);n.line([[x,.108,.073],[x,.098,.073]],Us)}i.mount(e,"graphite",a);let d=n.mount(e,"slide",a),p=new Nt(new go(.0022,16),new re({color:fc,toneMapped:!1}));if(p.position.set(0,.148,.064),d.add(p),e.userData={slide:d,muzzle:new w(0,.049,-.368),ejection:new w(.045,.052,-.005),grips:[new w(-.1,-.105,-.015),new w(.035,-.095,.065)]},t){c.form([[-.23,.064,.095,.078],[-.086,.063,.082,.049],[-.071,.05,.061,.046]],xn,Oi);for(let f of kt){let u=f*.0325;c.line([[u,-.222,.05],[u,-.093,.026],[u,-.093,.07],[u,-.222,.1]],zn,!0);for(let x=0;x<4;x++)c.box(u,-.111-.022*x,.053+.0045*x,.002,.009,.018,dc)}for(let f=0;f<5;f++){let u=-.104-f*.023,x=.095+f*.005;c.face([[-.018,u,x],[.018,u,x],[.018,u+.007,x-.001],[-.018,u+.007,x-.001]],yn,null,!0)}e.userData.magazine=c.mount(e,"magazine",a)}return e}var gn,uc,xn,dc,zn,yn,Us,fc,Oi,pc=se(()=>{we();On();gn=857890,uc=264466,xn=2504774,dc=14603965,zn=13011278,yn=16764289,Us=15071231,fc=16726342,Oi=7571870});function N_(s){let t=new pe;for(let i of[1.62,1.67,1.97])t.line(de(0,0,-2,i,i,0,ue,192),7967396);for(let i=0;i<144;i++){let n=ue*i/144,r=i%12?1.72:1.91;t.line([1.67,r].map(o=>[o*Math.cos(n),o*Math.sin(n),-2]),i%12?9152443:14986608)}t.mount(s,"dial",{opacity:.32,order:-1});let e=new Nt(new Ni(32,14),new Di({vertexShader:`varying vec2 point;
      void main(){point=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 point;
      void main(){
        float fill=exp(-dot(point,point)*.47);
        gl_FragColor=vec4(mix(vec3(.003,.005,.01),vec3(.047,.094,.14),fill),1.);
        #include <colorspace_fragment>
      }`}));e.position.z=-2.1,s.add(e),s.add(new en(15202047,11313579,1.58));for(let[i,n,r,o,a]of[[-3,3,4,16769983,2.52],[1,2,-3,11790335,4],[4,.4,1,11126271,1.12]]){let c=new dn(o,a);c.position.set(i,n,r),s.add(c)}}function B_(s){let t={visual:new Xt,upperBody:new Xt,world:{id:s}};t.visual.add(t.upperBody),ko({enemy:t,variant:0,elite:!1});for(let e of t.arms)e.shoulder.rotation.set(-.17,0,.14*e.side),e.elbow.rotation.x=.39,e.wrist.rotation.y=e.side*.86;for(let e of t.legs)e.hip.rotation.y=-.13*e.side;return t.visual.position.y=-.933,t.visual}var Qe,Au,mc,fp=se(()=>{we();wu();pc();On();Qe=s=>document.getElementById(s),Au=[["eclipse","ECLIPSE","\u65E5\u8680","\u77F3\u58A8\u9ED1\u6F06  /  \u8C61\u7259\u767D\u73D0\u7405"],["interior","WARDEN","\u5B88\u5E93\u4EBA","\u5206\u7247\u9762\u7532  /  \u77F3\u9752\u77ED\u88C5"],["hotel","VALET","\u591C\u4F8D","\u793C\u5E3D  /  \u7EDB\u7EA2\u71D5\u5C3E\u670D"],["meridian","ORACLE","\u89C2\u661F\u8005","\u65E5\u8F6E\u51A0\u9970  /  \u5B54\u96C0\u84DD\u62AB\u9886"]];mc=class{constructor(){this.open=!1,this.index=0,this.scene=new xs,this.camera=new We(36,1,.05,24),this.pivot=new Xt,this.scene.add(this.pivot),this.models=[];let t=Qe("showroom");Qe("show-models").addEventListener("click",()=>{this.ready||(N_(this.scene),this.ready=!0),this.open=!0,this.select(this.index),Qe("menu").classList.add("hidden"),t.classList.remove("hidden"),Qe("show-close").focus?.()}),Qe("show-close").addEventListener("click",()=>this.close()),Qe("show-prev").addEventListener("click",()=>this.select(this.index-1)),Qe("show-next").addEventListener("click",()=>this.select(this.index+1)),Qe("show-zoom").addEventListener("click",()=>this.setZoom(this.zoom>1?1:2.35)),Qe("show-spin").addEventListener("click",()=>this.spin(!this.auto));let e=Qe("show-stage");e.addEventListener("pointerdown",i=>{this.drag={x:i.clientX,y:i.clientY,yaw:this.yaw,pitch:this.pitch},this.spin(!1),e.setPointerCapture?.(i.pointerId)}),e.addEventListener("pointermove",i=>{this.drag&&(this.yaw=this.drag.yaw+(i.clientX-this.drag.x)*.011,this.pitch=oe.clamp(this.drag.pitch+(i.clientY-this.drag.y)*.008,-1.22,1.22))});for(let i of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(i,()=>{this.drag=null});e.addEventListener("wheel",i=>{i.preventDefault(),this.setZoom(this.zoom*Math.exp(-i.deltaY*.0016))},{passive:!1}),window.addEventListener("keydown",i=>{this.open&&(i.code==="Escape"&&this.close(),i.code==="ArrowRight"&&this.select(this.index+1),i.code==="ArrowLeft"&&this.select(this.index-1))})}spin(t){this.auto=t,Qe("show-spin").textContent=t?"\u6682\u505C\u65CB\u8F6C":"\u81EA\u52A8\u65CB\u8F6C"}setZoom(t){this.zoom=oe.clamp(t,1,3.4),Qe("show-zoom").textContent=this.zoom>1?"\u5168\u8C8C":"\u7279\u5199"}select(t){this.index=(t+Au.length)%Au.length;let[e,i,n,r]=Au[this.index];if(Qe("show-index").textContent="0"+(this.index+1)+"   /   04",Qe("show-name").textContent=i,Qe("show-caption").textContent=n+"    \xB7    "+r,this.drag=null,this.setZoom(1),this.spin(!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches),this.yaw=this.index?Math.PI-.42:1.13,this.pitch=this.index?.015:.12,this.pivot.clear(),!this.models[this.index]){let o=this.index?B_(e):Ir({closeUp:!0});this.index||(o.scale.setScalar(3.43),o.position.z=.395),this.models[this.index]=o}this.pivot.add(this.models[this.index])}render(t,e,i){this.auto&&(this.yaw+=i*.243);let n=this.index?Math.min(.715,(this.zoom-1)*.53):0;this.pivot.children[0].position.y=this.index?-.933-n:.113,this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.camera.position.z=4.14/Math.min(1,e*(this.index?1.72:1.1)),this.camera.aspect=e,this.camera.zoom=this.zoom,this.camera.updateProjectionMatrix(),t.render(this.scene,this.camera)}close(){this.drag=null,this.open=!1,Qe("showroom").classList.add("hidden"),Qe("menu").classList.remove("hidden"),Qe("show-models").focus?.()}}});function O_(s){let t=(i,n,r)=>[n*Math.cos(i),1.55+n*Math.sin(i),r],e=(i,n)=>de(0,1.55,n,i,i,0,ue,64).slice(0,-1);s.loft([e(1.47,7.33),e(1.4,7.399)],Mi,bi),s.loft([e(1.04,7.405),e(.98,7.45)],si,bi),s.loft([e(.84,7.452),e(.81,7.47)],ns,di);for(let i=0;i<96;i++){let n=i*ue/96;if(s.line([t(n,1.347,7.411),t(n,i%4?1.31:1.26,7.411)],bi),i%8)continue;let r=(l,h)=>[t(n-h,1.185,l),t(n+h,1.185,l),t(n+h,.901,l),t(n-h,.901,l)];s.loft([r(7.405,.13),r(7.466,.096)],ns,bi),s.line([t(n,1.18,7.474),t(n,.99,7.474)],i%24?di:xc);let[o,a,c]=t(n,1.269,7.419);if(s.face(de(o,a,c,.04,.04,0,ue,6).slice(0,-1),si,bi),i%24===0){let l=(h,d)=>de(0,1.55,d,h,h,n-.38,n+.38,12);s.loft([l(.66,7.476),l(.702,7.476)],Mi,null,!1);for(let h of[.66,.68,.7])s.line(l(h,7.478),xc)}}s.loft([e(.39,7.472),e(.33,7.515)],Mi,gc);for(let i of kt)s.face([[0,1.839,7.516],[.157*i,1.55,7.516],[0,1.261,7.516]],i>0?xc:9967152,null,!0);for(let i of kt)for(let n of kt){let r=i*1.435,o=1.55+n*1.327;s.face([[r+i*.164,o+n*.122,7.35],[r+i*.164,o-n*.366,7.35],[r-i*.324,o+n*.122,7.35]],Mi,bi),s.line(de(r+i*.048,o,7.36,.053,.053,0,ue,8),di)}}function z_(s,t){let e=(t.minX+t.maxX)/2,i=(t.minZ+t.maxZ)/2,n=t.minY,r=t.maxY-n,o=t.maxX-t.minX,a=t.maxZ-t.minZ;for(let c of[.135,r-.145])s.box(e,n+c,i,o+.046,.11,a+.046,Mi,si);for(let c of kt){let l=i+c*(a/2+.022);for(let h of kt){let d=e+h*(o/2-.18);s.box(d,n+r/2,i,.103,r-.08,a+.065,ns,bi),s.box(d,n+r-.248,l+c*.032,.147,.176,.034,Mi,si),s.line([[d-.041,n+r-.214,l+c*.052],[d+.041,n+r-.214,l+c*.052]],di)}s.box(e,n+r-.293,l,.495,.118,.03,Mi,si);for(let h=0;h<4;h++)s.line([[e-.19,n+.253+h*.073,l],[e+.19,n+.253+h*.073,l]],bi);if(t.name==="crate")for(let h of kt){let d=e+h*(o/2+.01);s.line([[d,n+.22,i-.55*c],[d,n+r-.22,i+.55*c]],bi),s.box(d,n+r/2,i+.58*c,.041,r-.05,.054,Mi,si)}}}function pp(s){let t=new pe;O_(t),t.box(0,3.266,14.281,5.99,.883,.078,Mi,si);for(let e=-17;e<=17;e++){if(Math.abs(e)<14)continue;let i=e*.164,n=.16+(Math.abs(e)-14)*.092;t.line([[i,3.255-n/2,14.34],[i,3.255+n/2,14.34]],di)}for(let e of kt){for(let i=0;i<3;i++){let n=e*(3.019+i*.161),r=14.36+i*.043;t.line([[n,.04,r],[n,2.804+i*.156,r],[n-e*.53,3.337+i*.156,r],[e*.342,3.337+i*.156,r]],bi),t.box(e*(3.63+i*.27),1.863,r,.122,3.705,.133,ns,bi)}for(let i=0;i<=20;i++){let n=22.84-i*.653;t.line([[e*2.317,.014,n],[e*2.529,.014,n-.17]],i%5?6722457:di)}for(let[i,n]of[[6,7.65],[-6,7.76],[-15.74,5.51]]){let r=e*4.702;t.box(r,1.487,i+n/2,.074,2.89,n,ns,si);for(let o=0;o<6;o++){let a=i+n*(o+.5)/6;t.box(r-e*.048,1.519,a,.045,2.511,n/6-.07,Mi,si);for(let c of[.42,.58,2.45])t.line([[r-e*.075,c,a-.35],[r-e*.075,c,a+.35]],bi);t.line([[r-e*.079,1.08,a],[r-e*.079,2.11,a]],o%3===0?di:si)}}}for(let e of[15.1,17.4,20.4,22.6,8.6,12.8,1,-6]){let i=e>14?3.65:3.85;t.box(0,i,e,9.43,.23,.259,Mi,si);for(let n of[-2.87,0,2.87])t.box(n,i-.121,e,2.36,.037,.183,ns),t.face([[n-1.08,i-.144,e-.04],[n+1.08,i-.144,e-.04],[n+1.08,i-.144,e+.04],[n-1.08,i-.144,e+.04]],n?di:gc,null,!0)}for(let e=0;e<14;e++){let i=-14.86+e*2;t.box(-19.54,1.59,i,.12,3.18,1.91,Mi,si);for(let r=0;r<7;r++)for(let o of kt){let a=.31+r*.419,c=i+o*.453;t.face([[-19.47,a-.18,c-.428],[-19.47,a+.18,c-.428],[-19.47,a+.18,c+.428],[-19.47,a-.18,c+.428]],r%2?ns:3229009,si),t.line([[-19.455,a+.048,c-.133],[-19.455,a+.048,c+.133]],bi),(r+e)%4===0&&t.line([[-19.455,a-.098,c-.36],[-19.455,a-.098,c-.241]],di)}let n=i<-6?3:0;t.box(19.54,n+1.718,i,.12,3.235,1.89,Mi,si);for(let r=0;r<16;r++){let o=n+.32+r*.177;t.line([[19.46,o,i-.789],[19.46,o+.046,i-.62],[19.46,o+.046,i+.77]],r%7===0?di:bi)}}for(let e=-6;e<=6;e++){let i=e*2.93;t.box(i,6.18,-23.54,2.81,6.27,.1,Mi,si);for(let n of kt)t.box(i+n*1.194,6.186,-23.449,.165,6.16,.096,ns,bi),t.line([[i+n*.887,3.18,-23.466],[i+n*.887,7.312,-23.466],[i,8.774,-23.466]],di);for(let n=-3;n<=3;n++)t.box(i+n*.237,6.26,-23.476,.103,2.48-.312*Math.abs(n),.044,si)}for(let e of s.colliders)(e.name==="crate"||e.name.endsWith("-cover")||e.name==="archive-desk"||e.name==="service-desk")&&z_(t,e);for(let[e,i,n,r]of[[0,4.2,6,1.5],[16,7.6,4,1]])t.box(e,i,-23.362,n+.21,r+.14,.05,Mi,si);Cr(s.root,[[0,0,8.42,1.58,1,xc,.125],...[10.5,13.8,18,21].map(e=>[0,0,e,3.3,1.7,di,.087]),[-12,0,6,4,3,gc,.09],[-12,0,-8,4,3,gc,.09],[14,0,6,4,3,di,.1],[16,3,-10,3,3,di,.12],[0,3,-20,4,3,di,.12],[16,6,-20,3.5,3,di,.11]]),t.mount(s.root,"archive-vault",{shadow:!1,opacity:.63,metal:.31,rough:.57})}var Mi,ns,si,bi,di,gc,xc,mp=se(()=>{On();Mi=1055009,ns=2373185,si=5400694,bi=10664128,di=8383711,gc=14216164,xc=16725322});function xp(s){let t=new pe;for(let e=0;e<96;e++){let i=e*ue/96;if(e%4===0){let n=Lr(i,e%12===0?3.33:2.94,0),r=Lr(i,2.12,.05);for(let o of kt){let a=Lr(i+o*.046,2.4,0);t.face([r,a,n],o>0?Si:16762745,15117669)}t.line([Lr(i,2.18,.06),n],fi)}else t.line([Lr(i,2.15,0),Lr(i,e%2?2.48:2.67,0)],15648152)}return t.mount(s,"solar-crown",{metal:.45,shadow:!1,opacity:.88})}function gp(s,t,e,i,n,r){let o=(p,f)=>de(e,i,t+f,n-p,r-p,0,Math.PI,48),a=o(0,.28),c=o(0,-.28),l=o(.48,.28),h=o(.48,-.28),d=o(.86,.28);for(let p=1;p<a.length;p++){let f=(u,x,g)=>s.face([u[p-1],u[p],x[p],x[p-1]],g);f(a,c,Si),f(l,h,Ur),f(a,l,p%4?Vo:Si),f(c,h,p%4?Vo:Si),p%4===0&&s.line([a[p],l[p],h[p],c[p]],fi,!0),p%2===0&&s.bar(l[p],d[p],.09,.09,Si)}for(let p of kt)for(let f of[0,.1,.48,.86])s.line(o(f,p*.29),f===.48?9419721:11372377);for(let p of kt){let f=e+p*(n-.24);s.form([[i-.22,1.43,1.43,t,f],[i+.3,.97,1.1,t,f]],Si,fi)}}function H_(s,{position:{x:t,y:e,z:i},key:n}){let r=n==="B"?fi:Dr,o=i-(n==="C"?1.675:1.615);for(let a=-11;a<=11;a++){let c=.23+1.9*(1-Math.abs(a)/12)**2;s.box(t+a*.139,e+1.53-c*.5,o,.05,c,.043,Si),s.line([[t+a*.139,e+2.53,o],[t+a*.139,e+2.53+.3*Math.cos(a/4),o]],r)}for(let a of kt){s.box(t+a*.66,e+.65,i-.95,.08,.87,.09,Si,fi);for(let c=0;c<5;c++)s.box(t+a*.34,e+.14+c*.054,i-.955,.42,.024,.026,Ur)}for(let a=0;a<41;a++){let c=t-.55+a*.0275,l=.019+.162*Math.abs(Math.sin(.73*a))*Math.sin(Math.PI*a/40)**3;for(let h of kt)s.face([[c-.014,e+.77+h*.237,i-.904],[c+.014,e+.77+h*.237,i-.904],[c+.014,e+.77+h*l,i-.904],[c-.014,e+.77+h*l,i-.904]],Vo)}for(let a=0;a<48;a++){let c=ue*a/48;s.line([1.53,1.71].map(l=>[t+l*Math.cos(c),e+.036,i+l*Math.sin(c)]),r)}for(let a of[.58,.74])s.line(de(t,e+4.16,i-2,a,a,0,ue,48),fi)}function Ru(s,t,e,i,n){let r=(o,a)=>[t+Math.cos(o)*n*a,e,i+Math.sin(o)*n*a];for(let o=0;o<32;o++){let a=o*ue/32,c=a+ue/32;if(s.face([r(a,.42),r(c,.42),r(c,.96),r(a,.96)],o%2?Ur:Vo),o%2)continue;let l=r(a,o%8?.8:.97),h=r(a,.43);for(let d of kt)s.face([h,r(a+d*.138,.56),l],d>0?Si:5850164,12621414)}for(let o of[.4,.44,.94,.975,1])s.line(Array.from({length:97},(a,c)=>r(c*ue/96,o)),o===1?fi:Si)}function yp(s){let t=new pe;gp(t,5,0,5.75,7.84,8.75),gp(t,-31,0,11.4,9.24,4.1);for(let i of kt){for(let r of[5,17,28]){let o=i*7.6;for(let a of kt){let c=r+a*.76;t.line([[o-.4,.48,c],[o,2.51,c],[o+.4,.48,c]],fi);for(let l of[.38,.28,.18])t.line([[o-l,2.35,c],[o,2.99,c],[o+l,2.35,c],[o,1.71,c]],Si,!0)}t.form([[.04,1.59,1.59,r,o],[.24,1.59,1.59,r,o],[.48,1.46,1.46,r,o]],Ur,Si)}for(let[r,o,a,c]of[[15,11,0,8],[10,-16,3,5],[12,-26,6,6]])for(let l of kt){let h=i*r+l*(r===10?.412:.362);for(let d of[.22,.32,2.52,2.67])t.box(h,a+d,o,.044,.034,c-.1,Si);for(let d=0;d<11;d++){let p=d*ue/10,f=o+(d-5)*c*.082;t.line([[h,a+.38,f],[h,a+1.32+.84*Math.cos(p),f]],9220814);for(let u of kt)t.line([[h,a+1.32+.84*Math.cos(p),f],[h,a+1.32+.84*Math.cos(p)+u*.17,f+.13]],fi)}}for(let r of[.17,.27,3.48])t.box(i*1.53,r,28.425,3.03,.024,.032,Si);for(let r=0;r<6;r++){let o=i*(.3+r*.46);t.line([[o,.29,28.47],[o+i*.42,.91,28.47],[o+i*.42,1.07,28.47]],13211743)}let n=24+i*1.06;t.box(n,7.25,-34.92,2.08,2.45,.035,Ur,Si);for(let r=0;r<5;r++)t.line([[n+i*(.91-r*.11),6.06,-34.889],[n+i*(.91-r*.11),7.1+r*.08,-34.889],[n-i*.94,7.99+r*.08,-34.889]],fi)}for(let i=0;i<40;i++){let n=ue*i/40;t.line([.32,i%5?.41:.54].map(r=>[r*Math.cos(n),3.02+r*Math.sin(n),28.45]),fi)}for(let i of[.22,.29])t.line(de(0,3.02,28.45,i),fi);for(let i of s.colliders.filter(n=>n.name==="console")){let n=(i.minX+i.maxX)/2,r=i.maxY,o=(i.minZ+i.maxZ)/2;for(let a of kt){let c=o+a*.589;for(let l=0;l<3;l++)t.line(de(i.maxX-.46,r-.184,c,.051+l*.031),l===1?Dr:Vo);for(let l of[i.minX+.22,i.maxX-.22])t.box(l,(r+i.minY)/2,o,.11,r-i.minY,1.19,Ur,10850421);t.line([[n-.33,r-.03,c],[n-.21,r-.18,c],[n+.21,r-.18,c],[n+.33,r-.03,c]],fi)}}Ru(t,0,2.494,11,2.77),Ru(t,0,.012,11,4.69),Ru(t,0,6.014,-32,3.68);for(let i of s.stations)H_(t,i);let e=[];for(let i of kt)e.push([i*3.39,0,11,2.79,4.5,16729150,.18],[i*7.6,0,28,2.2,3.2,Dr,.13],[i*21,0,15.2,3,1.19,i<0?Dr:fi,.18],[i*25,3,-3,2.4,1.9,i<0?Dr:fi,.13],[i*24,6,-31.48,3.36,3.17,i<0?Dr:fi,.14]);Cr(s.root,e),t.mount(s.root,"celestial-court",{metal:.36,rough:.52,shadow:!1})}var Si,fi,Dr,Ur,Vo,Lr,_p=se(()=>{On();Si=11892803,fi=16766610,Dr=9491949,Ur=1648184,Vo=792101,Lr=(s,t,e)=>[Math.cos(s)*t,Math.sin(s)*t,e]});function k_(s){let t=1709,e=()=>(t=t*16807%2147483647)/2147483647,i=[],n=[];function r(x,g,m,y,M,v,A){let S=Math.cos(v)*y/2,T=Math.sin(v)*y/2,P=new wt(A);for(let[_,b]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])i.push(x+_*S,m+b*M,g+_*T),n.push(P.r,P.g,P.b)}for(let x=0;x<112;x++){let g=x/112*_c,m=65+e()*32,y=-Math.sin(g)*m,M=Math.cos(g)*m,v=3+e()*6,A=e()**2*24+2;r(y,M,-28,v,A+28,g,m>80?2703960:1387072),r(y*.999,M*.999,A,v*.68,1.4,g,2373450),x%4===0&&(r(y,M,A+1.4,.11,4,g,5797259),r(y,M,A+5.4,.27,.27,g,16732257));for(let S=0;S<24;S++){let T=A-.85*S-.6;for(let P=-1;P<=1;P++)if(e()<.36){let _=P*v*.29;r(y*.997+Math.cos(g)*_,M*.997+Math.sin(g)*_,T,v*.22,.13,g,e()<.15?16757888:7510189)}}}let o=new Qt;o.setAttribute("position",new Ft(i,3)),o.setAttribute("color",new Ft(n,3)),s.root.add(new Nt(o,new re({vertexColors:!0,side:Oe,toneMapped:!1,fog:!1})));let a=new Co(130,48,40),c=a.attributes.position,l=new Float32Array(c.count*3),h=new wt,d=new wt(397861),p=new wt(13201010);for(let x=0;x<c.count;x++){let g=c.getY(x)/130;h.setHex(3691888).lerp(d,oe.smoothstep(g,.04,.46)),h.lerp(p,1-oe.smoothstep(Math.abs(g-.058),0,.13)),h.toArray(l,3*x)}a.setAttribute("color",new Me(l,3)),s.root.add(new Nt(a,new re({vertexColors:!0,side:ni,toneMapped:!1,fog:!1})));let f=[];for(let x=0;x<1700;x++){let g=e()*_c,m=e(),y=Math.sqrt(1-m*m);f.push(116*y*Math.cos(g),116*m,116*y*Math.sin(g))}let u=new Qt;u.setAttribute("position",new Ft(f,3)),s.root.add(new vs(u,new jn({size:1.4,sizeAttenuation:!1,color:12836863,fog:!1,toneMapped:!1})))}function V_(s){let t=s.scene.getObjectByProperty("isPerspectiveCamera",!0),e=new Xt;e.position.set(0,7.8,11),s.root.add(e);let i=(p,f,u,x)=>{let g=new Nt(new bs(f,u,6,112),s.materials[x]);return p.add(g),g},n=[];for(let[p,f,u]of[[4.9,.08,0],[4.22,.65,-.48],[3.66,-.94,.53]]){let x=new Xt;x.rotation.set(f,u,.24),e.add(x),n.push(x),i(x,p,.083,"bronze");let g=i(x,p-.102,.022,"gold");g.material=s.stations[n.length-1].material,i(x,p+.102,.011,"ice");let m=[];for(let v=0;v<120;v++){let A=_c*v/120,S=Math.cos(A),T=Math.sin(A),P=v%10===0?.49:v%5===0?.32:.19;m.push(S*(p-.11),T*(p-.11),0,S*(p-P),T*(p-P),0)}let y=new Qt;y.setAttribute("position",new Ft(m,3)),x.add(new li(y,s.materials.edgeBright));let M=new Nt(new _r(.17,1),s.materials.light);M.position.x=p,x.add(M)}let r=new Nt(new _r(1.82,2),s.materials.obsidian);e.add(r),r.add(new li(new tn(r.geometry,5),s.materials.edgeDim));let o=new Xt;e.add(o);let a=xp(o);i(o,1.91,.086,"red"),i(o,2.06,.018,"light"),i(o,2.37,.012,"gold");let c=document.createElement("canvas");c.width=c.height=256;let l=c.getContext("2d"),h=l.createRadialGradient(128,128,0,128,128,128);for(let[p,f]of[[0,0],[.39,0],[.43,.95],[.5,.46],[.74,.1],[1,0]])h.addColorStop(p,"rgba(255,55,36,"+f+")");l.fillStyle=h,l.fillRect(0,0,256,256);let d=new Vi(new Ui({map:new je(c),transparent:!0,depthWrite:!1,blending:qe,toneMapped:!1,fog:!1}));return d.scale.set(9,9,1),e.add(d),p=>{n[0].rotation.z=p*.055,n[1].rotation.y=p*.18-.48,n[2].rotation.z=-p*.21,r.rotation.y=p*.08,a.rotation.z=p*.032,t&&o.lookAt(t.position)}}function vp(s){s.objective="relay",s.encounter={acquire:18,track:21,falloffStart:9,maxSpreadFactor:3,hearing:{gunshot:16,combat:12}},s.spawn.set(0,0,33),s.exit={minX:21.8,maxX:26.2,minZ:-35.6,maxZ:-32.5,y:6},s.stations=[{key:"A",label:"\u897F\u7FFC",position:Go(-25,3,-3)},{key:"B",label:"\u4E1C\u7FFC",position:Go(25,3,-3)},{key:"C",label:"\u7A79\u9876",position:Go(-24,6,-30)}],s.scene.background=new wt(2570832),s.scene.fog=new Dn(3425370,.014),s.scene.add(new en(13953791,7098728,2.1));let t=new dn(16768952,2.1);t.position.set(-8,12,-7),s.scene.add(t);let e=new dn(9621503,1.35);e.position.set(9,4,8),s.scene.add(e);let i=new wi(16726323,124,14,2);i.position.set(0,5,11),s.root.add(i);let n=(u,x=.3)=>new be({color:u,roughness:.55,metalness:x,flatShading:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});Object.assign(s.materials,{bronze:n(11300929,.48),obsidian:n(1053465),slate:n(2438987),enamel:n(4809339),gold:yc(16762501),ice:yc(10218239),mint:yc(7667668)}),s.materials.edgeCool.opacity=.49;let r=(u,x,g,m,y,M,v,A="slate",S="edgeCool")=>s.addBox({name:u,x,z:g,y:m,w:y,d:M,h:v,material:A,edge:S,shadow:!1,contact:m>=0&&v>=1?.88:0}),o=(u,x,g,m,y,M,v="gold")=>s.addAccent(u,x,g,m,y,M,v),a=(u,x,g,m,y,M=4,v=0)=>s.addSign(u,x,Go(g,m,y),[M,M/4],v);r("court",0,16,-.5,60,40,.5,"floor"),r("bridge",0,-12,0,60,16,3),r("summit",0,-32,0,60,8,6),s.addGrid(-30,30,-4,36,.006,2,10075858,.16),s.addGrid(-30,30,-20,-4,3.006,2,10075858,.2),s.addGrid(-30,30,-36,-28,6.006,2,10075858,.2);let c=(u,x,g,m)=>{for(let y=0;y<16;y++){r("step",u,x-y*.5-.25,g,m,.507,(y+1)*.1875,"enamel","edgeDim");for(let M of[-1,1])o(u+M*(m/2-.45),g+(y+1)*.1875+.01,x-y*.5-.04,.76,.016,.07,"gold")}};c(0,4,0,6),c(0,-20,3,6);let l=(u,x,g,m,y="x")=>{let M=y==="x",v=M?m:.36,A=M?.36:m;r("parapet",u,x,g,v,A,.74,"slate","edgeDim"),o(u,g+.75,x,v,.032,A,"bronze"),s.addRailing(u,x,v,A,g+.74,{height:.54,axis:y})};l(0,36,0,60),l(0,-36,6,60);let h=(u,x,g,m=3.8)=>{r("fluted-column",u,x,g,1.45,1.45,m,"obsidian","edgeBright");for(let y of[-1,1]){for(let M of[-.55,-.42,.42,.55])o(u+M,g+m/2,x+y*.738,.042,m,.045,"bronze"),o(u+y*.738,g+m/2,x+M,.045,m,.042,"bronze");o(u,g+m*.72,x+y*.745,.11,m*.38,.04,"ice")}o(u,g+m-.22,x,1.49,.085,1.49),o(u,g+m-.4,x,1.49,.03,1.49)},d=(u,x,g,m=3,y=1.22)=>{r("console",u,x,g,m,1.1,y,"enamel","edgeBright"),o(u,g+y,x,m+.035,.05,1.15,"bronze");for(let M of[-1,1]){for(let v=0;v<6;v++)o(u,g+y*.4+.062*v,x+M*.56,m-.36,.028,.024,"obsidian");o(u-m*.33,g+y-.14,x+M*.565,m*.22,.04,.025,"gold")}};for(let u of[-1,1]){let x=u*21;r("wing",u*22,1,0,16,10,3),r("upper-wing",u*16.5,-24,0,27,8,6),s.addGrid(u<0?-30:14,u<0?-14:30,-4,6,3.006,2,10075858,.2),s.addGrid(u<0?-30:3,u<0?-3:30,-28,-20,6.006,2,10075858,.2),c(x,14,0,5),l(u*30,21,0,30,"z"),l(u*30,-7,3,26,"z"),l(u*30,-28,6,16,"z"),l(u*14,1,3,10,"z"),l(u*10,-4,3,8),l(u*16.5,-20,6,27),l(u*3,-24,6,8,"z"),h(u*7.6,28,0,5.6),h(u*7.6,17,0,5.6),h(u*7.6,5,0,5.6),h(u*17,16,0),h(u*26,21,0),h(u*16,3,3,4.4),h(u*16,-9,3,4.4),h(u*4.7,-18,3,5.3),h(u*9,-31,6,5.4),d(u*13,23,0,5),d(u*21,19,0),d(u*11,10,0,3.6,2.55),d(u*18,-3,3,4,2.6),d(u*25,-10,3,5),d(u*10,-11,3,4.2),d(u*6,-7,3,3.5,2.5),d(u*6,-30,6,3.4,2.35),d(u*17,-26,6,5);for(let m of[28,17,5])o(u*7.6,5.72,m,1.3,.1,1.3,"bronze");o(u*7.6,5.87,11,.48,.3,13.5,"bronze"),o(u*7.6,5.69,11,.12,.055,10.5,"light");for(let m=0;m<16;m++)o(u*7.6,5.61,5.75+m*.7,1.24,.1,.09,"bronze");let g=u<0?"ice":"gold";o(u*10.6,.021,30.4,21,.02,.06,g),o(x,.021,22.2,.06,.02,16.4,g),o(x,3.021,1,.06,.02,10,g),o(u*23,3.021,-3,4,.02,.06,g),a(u<0?"A   WEST":"B   EAST","RELAY   /   +03",u*17.1,2.1,6.06,3.15);for(let m of[-1,1])for(let y=0;y<16;y++)o(x+m*2.45,(y+1)*.1875+.018,13.75-y*.5,.069,.024,.46,g);a("SUMMIT","C   /   +06",u*6.9,5.14,-19.96,4)}r("arrival-screen",0,28,0,14,.8,3.65,"obsidian","edgeBright");for(let u of[-1,1])for(let x=0;x<11;x++){let g=3.5-x*.19;o(u*(3.25+x*.32),1.81,28.425,.06,g,.055,x%3?"bronze":"gold")}a("MERIDIAN","A   <   RELAYS   >   B",0,1.91,28.44,5.7);for(let[u,x,g,m]of[[0,6,.35,"bronze"],[.35,5.6,1.88,"obsidian"],[2.23,5.8,.25,"bronze"]])r("orrery-plinth",0,11,u,x,x,g,m);for(let u of[-1,1]){for(let x=-17;x<=17;x++){let g=x%6===0?1.28:x%3===0?.82:.41,m=x%6===0?"gold":"bronze";o(x*.15,1.27,11+u*2.815,.025,g,.04,m),o(u*2.815,1.27,11+x*.15,.04,g,.025,m)}for(let x of[.52,2.04])o(0,x,11+u*2.812,5.48,.025,.03,"bronze"),o(u*2.812,x,11,.03,.025,5.48,"bronze")}for(let u of[4.8,5,5.9,6])s.addCircleLine(0,11,.015,u,16759672,.68,128);for(let u=0;u<72;u++){let x=u*_c/72;o(Math.sin(x)*5.45,.015,11+Math.cos(x)*5.45,.035,.015,u%6?.2:.68,"bronze").rotation.y=x}for(let u of[-1,1])r("baffle",u*15,11,0,.7,8,2.9,"slate"),r("relay-back",u*25,-5,3,6,.65,3.25,"obsidian"),r("stair-screen",u*10,-16,3,.8,5,3.35,"slate"),r("upper-screen",u*12,-26,6,.7,6,3.3,"slate"),r("doorpost",24+u*2.5,-35.2,6,.5,1,4,"bronze"),o(24+u*2.18,7.61,-34.6,.09,3.22,.08,"mint");r("summit-door",24,-35.25,6,4.5,.6,3.9,"obsidian"),a("EXIT","NORTH LIFT",24,9,-34.88,3.8),o(24,6.02,-34,4.34,.02,1.9,"mint");for(let u of[-27,-21,21,27])h(u,-32,6,5.2);for(let u of[-24,24]){o(u,11.25,-32,8,.18,1.6,"bronze"),o(u,11.14,-32,4,.04,.3,"light");for(let x of[-33,-29])o(u/2,6.024,x,24,.018,.047,"gold")}r("summit-back",-24,-32,6,5.1,.55,3.9,"obsidian");for(let u of s.stations){let{x,y:g,z:m}=u.position,y=u.key==="B"?16762501:10218239;r("terminal",x,m-1.24,g,1.44,.55,1.14,"obsidian","edgeBright");let M=yc(y),v=new Nt(new Kt(1.15,.52,.06),M);v.position.set(x,g+.77,m-.94),s.root.add(v);let A=new Nt(new Ro(1.77,1.84,64),M);A.rotation.x=-Math.PI/2,A.position.set(x,g+.038,m),s.root.add(A),u.material=M,u.color=y;let S=u.key==="C"?m-1.71:m-1.66;a(u.key+"  /  LINK","HOLD   F",x,g+2.04,S,3.05);for(let P of[-1,1]){o(x+P*1.95,g+1.58,S,.12,3.16,.15,"bronze");let _=new Nt(new Kt(.05,2.84,.035),M);_.position.set(x+P*1.95,g+1.59,S+.085),s.root.add(_)}let T=new Nt(new Ao(.48),M);T.position.set(x,g+4.16,m-2),T.scale.y=1.6,s.root.add(T),u.beacon=T}yp(s),k_(s);let p=V_(s);s.animateScene=u=>{p(u);for(let x of s.stations)x.beacon.rotation.y=u*1.5,x.beacon.visible=x.progress!==1},s.navigationNodes=[],s.enemySpecs=[];let f=[[-29,29,6.5,27],[-29,29,-19.5,5.6],[-29,29,-35.5,-20.5]];for(let[u,x]of[[[-12,19],[13,17],[-24,16],[27,11],[5,9]],[[-22,1],[27,-8],[-27,-12],[17,-8],[-7,-13],[7,-15],[1,-10]],[[-8,-24],[8,-24],[-4,-33],[5,-33],[-18,-32],[19,-30]]].entries()){for(let[g,m]of x){let y=s.enemySpecs.length+1;s.enemySpecs.push({id:"M-"+y,name:"MERIDIAN "+y,x:g,z:m,floor:u*3,zone:f[u],heading:Math.PI,accuracy:.58+u*.035,reaction:1.12,elite:y%4===0,elevated:u>0,aggression:y%3===0?1:0})}for(let g of[-27,-22,-17,-12,-7,-3,0,3,7,12,17,22,27])for(let m of[[8,14,21,26],[-18,-13,-7,0,4],[-34,-30,-24]][u])s.navigationNodes.push(Go(g,u*3,m))}}var Go,_c,yc,Mp=se(()=>{_p();we();Go=(s,t,e)=>new w(s,t,e),_c=Math.PI*2,yc=s=>new re({color:s,toneMapped:!1})});function bp(s,t,e,i,n){let r=(o,a,c=24)=>Array.from({length:c},(l,h)=>{let d=ue*h/c;return[t+n*a*Math.cos(d),e+o,i+n*a*Math.sin(d)]});s.loft([r(3.55,.72),r(3.46,.63)],Mc,Ve);for(let o=0;o<8;o++)s.bar(r(3.49,.53,8)[o],r(3.12,.67,8)[o],.023,.023,Ge);for(let[o,a]of[[3.16,.79],[2.96,.57],[2.76,.35]]){s.loft([r(o,a),r(o-.073,a)],Ge,Ve,!1);let c=r(o-.074,a*.97),l=r(o-.235,a*.94);for(let h=0;h<24;h++){let d=(h+1)%24;s.face([c[h],c[d],l[d],l[h]],h%2?vc:Ve,Ge,!0)}s.line(l,G_,!0)}s.loft([r(2.6,.28),r(2.49,.08)],Ge,Ve)}function W_(s,t,e,i){let n=i+.2;s.form([[e+.49,2.19,2.07,n,t,.04],[e+.665,2.198,2.066,n,t,.04],[e+.733,2.05,1.96,n,t,.03]],3166305,10268075);for(let r=-4;r<=4;r++){let o=t+r*.218;for(let a=0;a<3;a++){let c=i+.1+a*.38;s.line([[o-.109,e+.738,c],[o,e+.738,c+.19],[o+.109,e+.738,c],[o,e+.738,c-.19]],9345689,!0)}}for(let r of[-.44,-.39,-.12,-.07])s.line([[t-1.106,e+.505,i+r],[t-1.106,e+.677,i+r],[t-1.03,e+.742,i+r],[t+1.03,e+.742,i+r],[t+1.106,e+.677,i+r],[t+1.106,e+.505,i+r]],Ve);s.form([[e+.739,2.12,.26,i-.255,t],[e+.756,2.06,.234,i-.255,t]],Sp,Ve);for(let r of kt){let o=t+r*.508;s.form([[e+.613,.85,.48,i+1.57,o],[e+.725,.954,.588,i+1.575,o],[e+.819,.789,.464,i+1.59,o],[e+.843,.521,.245,i+1.62,o]],vc,11770500);for(let l of kt)s.line([[o+l*.459,e+.735,i+1.49],[o+l*.267,e+.835,i+1.58]],12099982);let a=t+r*1.5,c=i+1.75;s.form([[e+.816,.419,.419,c,a,.56],[e+1.109,.267,.267,c,a,.56]],vc,Ve),s.box(a,e+.305,c-.33,.21,.03,.04,Ge),s.box(a,e+.418,c-.33,.48,.181,.018,Fr,Ge);for(let l of kt)s.line([[a+l*.102,e+.816,c-.208],[a+l*.061,e+1.109,c-.134]],Ve)}}function X_(s){((n,r,o,a,c)=>s.face(de(n,r,54.251+c,o,o,0,ue,56).slice(0,-1),a,Ve,!0))(-1.28,2.432,.621,16756837,.003);for(let n of[.684,.78])s.line(de(-1.28,2.432,54.251+.004,n,n,0,Math.PI),Ve);for(let n=0;n<=22;n++){let r=n*Math.PI/22,o=Math.min(2.17,.843/Math.max(.02,Math.sin(r)));s.line([.795,o].map(a=>[-1.28+a*Math.cos(r),2.432+a*Math.sin(r),54.251+.004]),Ge)}let i=(n,r,o)=>{for(let a=1;a<n.length;a++){let[c,l]=n[a-1],[h,d]=n[a],p=54.251+r;if(s.face([[c,.33,p],[c,l,p],[h,d,p],[h,.33,p]],o),s.line([[c,l,p],[h,d,p]],Ve),d>l)for(let f=1;f<=4;f++)s.line([[c+(h-c)*f/5,l+(d-l)*f/5,p],[c+(h-c)*f/5,l-.25,p]],8357766)}};i([[-4.31,2.19],[-3.78,2.84],[-3.21,2.37],[-2.71,2.66],[-2.2,2.18],[-1.93,2.39],[-1.36,1.93],[-.43,2.48],[.1,1.87],[.97,2.52]],.008,4351604),i([[-4.31,2.03],[-3.99,2.41],[-3.58,2.01],[-3,2.27],[-2.22,1.51],[-1.86,1.89],[-1.31,1.62],[-.77,2.12],[-.48,1.84],[.97,1.63]],.014,2310739),i([[-4.31,1.66],[-3.83,1.92],[-3.55,1.67],[-2.46,.84],[-1.18,1.1],[-.82,1.36],[-.25,1.07],[.97,1.58]],.021,Mc);for(let n=0;n<31;n++){let r=-4.27+n*.172,o=.16+.065*Math.cos(n*1.2);s.line([[r,.36,54.251+.025],[r,.36+o,54.251+.025]],Ge)}}function q_(s,t,e,i){for(let n of kt){let r=a=>[t+n*(2.76-a),e+2.61+.67*Math.sqrt(a/1.67),i];for(let a=1;a<=9;a++){let[c,l]=r((a-1)*1.67/9),[h,d]=r(a*1.67/9);s.face([[c,l,i],[h,d,i],[h,e+3.58,i],[c,e+3.58,i]],Fr),s.line([[c,l,i],[h,d,i]],Ve),s.line([[c,l,i],[c,e+3.58,i]],Ge),s.face([[c,l,i],[h,d,i],[h,d,i-.15],[c,l,i-.15]],Ge)}let o=t+n*2.725;s.box(o,e+1.35,i,.11,2.7,.27,Mc,Ge),s.box(o-n*.061,e+1.37,i,.024,2.32,.054,Ge),s.box(o,e+.18,i,.171,.36,.35,Fr,Ge)}s.box(t,e+3.435,i,2.19,.29,.173,Fr,Ve);for(let n=-7;n<=7;n++)s.box(t+n*.126,e+3.43,i+.1,.053,.245-.025*Math.abs(n),.02,Ge)}function Ep(s){let t=new pe;X_(t),bp(t,0,0,57,1.13);for(let i of[-6,0,6])bp(t,i,3,-29.5,1.44);for(let[i,n,r]of[[0,0,[49,39,29,19]],[12,3,[3,-6,-18]],[-12,6,[-41,-50,-59]]])for(let o of r)q_(t,i,n,o);for(let i of s.colliders){let n=(i.maxX+i.minX)/2,r=(i.maxZ+i.minZ)/2,o=i.minY;if(i.name==="hotel-bed-base"&&W_(t,n,o,r-.6),i.name==="guest-wardrobe")for(let a of kt){let c=n+a*.273;t.box(c,o+1.23,i.maxZ+.012,.517,2.24,.018,Fr,Ge),t.line([[c-.193,o+.18,i.maxZ+.025],[c-.193,o+1.87,i.maxZ+.025],[c,o+2.205,i.maxZ+.025],[c+.193,o+1.87,i.maxZ+.025],[c+.193,o+.18,i.maxZ+.025]],Ge,!0),t.box(c-a*.13,o+1.17,i.maxZ+.051,.027,.42,.044,Ge,Ve)}if(i.name==="luggage-cart"||i.name==="hotel-console")for(let a of kt){t.box(n+a*.44,o+.59,r,.063,1.189,i.maxZ-i.minZ+.048,Sp,Ge),t.box(n,o+.97,r,i.maxX-i.minX+.014,.057,i.maxZ-i.minZ+.05,Ge);for(let c of kt)t.box(n+a*.44,o+.91,r+c*((i.maxZ-i.minZ)/2+.034),.1,.115,.032,Mc,Ve)}if(i.name.endsWith("sight-breaker"))for(let a of kt){let c=a>0?i.maxZ+.026:i.minZ-.026;for(let l=-10;l<=10;l++){let h=n+l*.122;t.line([[h,o+.18,c],[h,o+1.23,c],[n+l*.062,o+1.73,c],[n+l*.062,o+2.16,c]],16768420)}}}for(let i of kt){let n=-12+i*.696;t.box(n,7.23,-63.64,1.36,2.426,.034,Fr,Ve);for(let r=0;r<7;r++)t.line([[n+i*(.565-r*.154),6.17,-63.609],[n+i*(.565-r*.154),7.32+r*.088,-63.609],[n-i*.61,8.31-r*.045,-63.609]],Ve);t.box(-12+i*.117,7.18,-63.57,.043,.53,.064,Ge,Ve)}let e=[[2.9,0,57,1.43,3.2,vc,.12]];for(let i of[-6,0,6])e.push([i,3,-29.5,3.11,2.83,Ve,.18]);for(let[i,n,r]of[[0,0,[24,34,44]],[12,3,[-24,-12,0]],[-12,6,[-44,-54]]])for(let o of r)for(let a of kt)if(!(n===6&&a===1))for(let c of kt)e.push([i+a*2.53,n,o+c*1.96,1.536,.93,Ve,.18]);Cr(s.root,e),t.mount(s.root,"grand-hotel",{shadow:!1,opacity:.59,metal:.23})}var Mc,Fr,Sp,Ge,Ve,vc,G_,Tp=se(()=>{On();Mc=1317156,Fr=1587009,Sp=5646390,Ge=11569493,Ve=16108163,vc=16508617,G_=16772834});function Fs(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Qt,l=0;for(let h=0;h<s.length;++h){let d=s[h],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,d=[];for(let p=0;p<s.length;++p){let f=s[p].index;for(let u=0;u<f.count;++u)d.push(f.getX(u)+h);h+=s[p].attributes.position.count}c.setIndex(d)}for(let h in r){let d=wp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][p]);let u=wp(f);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(u)}}return c}function wp(s){let t,e,i,n=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Me(o,e,i),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let p=0,f=h.count;p<f;p++)for(let u=0;u<e;u++){let x=h.getComponent(p,u);a.setComponent(p+d,u,x)}}else o.set(h.array,c);c+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var bc=se(()=>{we()});function Rp(s){s.spawn.copy(Ap[0]),s.spawnYaw=-.35,s.exit={minX:-13.5,maxX:-10.5,minZ:-63.5,maxZ:-61.5,y:6},s.route=Ap.map(_=>_.clone()),s.navigationNodes=[];let t=[[-10,16,10,62],[-16,22,-34,6],[-22,-8,-64,-38]],e=[[1.5,35,0,"LOBBY GUARD"],[-1.5,25,0,"LUGGAGE HALL"],[-5,24,0,"ROOM 905"],[17,0,3,"ROOM 908"],[11,-10,3,"EAST PATROL"],[13.8,-24,3,"BANQUET APPROACH"],[5,-28,3,"BANQUET GUARD"],[-10.5,-41,6,"UPPER PATROL"],[-17,-54,6,"ROOM 914"],[-12,-59,6,"EXIT GUARD"],[-5,34,0,"ROOM 903"],[5,34,0,"ROOM 904"],[7,-12,3,"ROOM 909"],[17,-24,3,"ROOM 912"],[-17,-44,6,"ROOM 913"],[-13.5,-51.5,6,"UPPER REINFORCEMENT"]];s.enemySpecs=e.map(([_,b,R,D],U)=>({id:`H-${String(U+1).padStart(2,"0")}`,x:_,z:b,floor:R,name:D,zone:t[R/3],heading:Math.PI,accuracy:.63+U%3*.035,reaction:.95,elevated:R>0,elite:U===9,aggression:1})),s.materials.concrete.color.setHex(3818060),s.materials.concreteLight.color.setHex(7829367);let i={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1},n=_=>new be({color:_,roughness:.9,...i});s.materials.sconce=new re({color:16765338,toneMapped:!1}),s.materials.lacquer=n(1516847),s.materials.carpet=n(16777215),s.materials.ceiling=n(8615537),s.materials.linen=n(14999505),s.materials.brass=n(10983287),s.materials.roomRug=n(4469821),s.materials.wood=new be({color:3419180,roughness:.8,...i}),s.materials.coverWood=n(5851196),s.materials.coverStone=n(11906978),s.materials.hotelCover=new be({color:16777215,roughness:.85,vertexColors:!0,...i}),s.materials.exit=new re({color:11067848,toneMapped:!1});let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d");o.fillStyle="#39242c",o.fillRect(0,0,256,256),o.strokeStyle="#785d58",o.lineWidth=3;for(let[_,b]of[[128,128],[0,0],[256,0],[0,256],[256,256]])o.beginPath(),o.moveTo(_,b-60),o.lineTo(_+38,b),o.lineTo(_,b+60),o.lineTo(_-38,b),o.closePath(),o.stroke(),o.fillStyle="#ad9080",o.fillRect(_-3,b-3,6,6);o.fillStyle="#47313a";for(let _=0;_<256;_+=8)o.fillRect(_,0,1,256);let a=new je(r);a.colorSpace=ye,a.wrapS=a.wrapT=or,a.anisotropy=4,s.materials.carpet.map=a;let c=document.createElement("canvas");c.width=256,c.height=144;let l=c.getContext("2d");l.fillStyle="#192e41",l.fillRect(0,0,256,144),l.fillStyle="#9f9690",l.fillRect(0,78,256,66),l.fillStyle="#536e7a",l.beginPath(),l.moveTo(0,100),l.lineTo(80,38),l.lineTo(147,97),l.lineTo(212,54),l.lineTo(256,99),l.lineTo(256,144),l.lineTo(0,144),l.closePath(),l.fill(),l.fillStyle="#eadbb7",l.fillRect(193,23,15,15),l.fillRect(16,124,65,2);let h=new je(c);h.colorSpace=ye,s.materials.tvScreen=new re({map:h,color:11845320,toneMapped:!1});let d=new Map,p=(_,b,R,D,U,N,B)=>{d.has(B)||d.set(B,[]),d.get(B).push([_,U+N/2,b,R,N,D])},f=(_,b,R,D,U,N,B,z="concrete",$=0,V=0)=>s.addBox({name:_,x:b,z:R,w:D,d:U,y:N,h:B,material:z,edge:"edgeCool",contact:$,reach:V}),u=(_,b,R,D,U,N=0,B=3.6)=>f(_,b,R,D,U,N,B,"concrete",N===0||N===3||N===6?.6:0,.26),x=(_,b,R,D,U,N=0,B=1.22)=>{let z=B>1.8,$=D>=U,V=$?D:U,tt=f(_,b,R,D,U,N,B,"hotelCover",1);tt.userData.coverKind=z?"hotel-divider":"hotel-sideboard";let ht=new wt(5851196),pt=new wt(z?9606282:7961712),Dt=new wt(z?5851196:11906978),Jt=$?[ht,ht,Dt,ht,pt,pt]:[pt,pt,Dt,ht,ht,ht],le=tt.geometry.attributes.position.count,Ot=new Float32Array(le*3);for(let xt=0;xt<le;xt++)Jt[Math.floor(xt/4)].toArray(Ot,xt*3);tt.geometry.setAttribute("color",new Me(Ot,3));let j=(xt,St,_t,st,mt,L="coverWood")=>{p(b+($?xt:St),R+($?St:xt),$?_t:.018,$?.018:_t,mt,st,L)},it=($?U:D)/2;for(let xt of[-1,1]){let St=xt*(it+.004);j(0,St,V,.07,N),j(0,St,V,z?.09:.055,N+B-(z?.09:.055),z?"coverWood":"coverStone");for(let st of[-1,1])j(st*(V/2-.035),St,.07,B,N);let _t=z?Math.max(2,Math.round(V/.9)):2;for(let st=1;st<_t;st++)j(-V/2+V*st/_t,St,.025,B-.1,N+.05);for(let st=0;st<_t;st++){let mt=-V/2+V*(st+.5)/_t;j(mt,St+xt*.012,.14,.018,N+(z?1.14:.76),"brass")}}return tt},g=(_,b,R,D,U)=>{let N=f("hotel-ceiling",_,b,R,D,U,.18,"ceiling");N.castShadow=!1},m=(_,b,R)=>s.navigationNodes.push(ie(_,b,R)),y=(_,b,R,D,U)=>{let B=s.addBox({x:_,z:b,w:R,d:D,y:U+.004,h:.008,material:"carpet",edge:null,collide:!1,bullet:!1,shadow:!1}).geometry.attributes.uv;for(let z=0;z<B.count;z++)B.setXY(z,B.getX(z)*R/1.15,B.getY(z)*D/1.15);if(D>R)for(let z of[-1,1])p(_+z*(R/2-.09),b,.035,D,U+.014,.006,"brass");else for(let z of[-1,1])p(_,b+z*(D/2-.09),R,.035,U+.014,.006,"brass")},M=[],v=(_,b,R,D=!0)=>{s.addBox({x:_,z:R,y:b,w:1.7,d:.28,h:.055,material:"light",edge:null,collide:!1,bullet:!1,shadow:!1}),M.push([_,b,R]);for(let U of[-1,1]){p(_+U*.88,R,.07,.37,b-.025,.115,"brass"),p(_,R+U*.19,1.86,.032,b-.018,.082,"brass"),p(_,R+U*.32,2.21,.036,b+.065,.042,"wood");for(let N=0;N<4;N++)p(_+U*(.97+N*.1),R,.055,.59-N*.11,b+.014,.046,"brass")}if(D){let U=new wi(15786703,15,15,2);U.position.set(_,b-1,R),s.root.add(U)}},A=(_,b,R,D=1)=>{let U=_+D*1.1;f("hotel-bed-base",U,b+.6,2.1,2.85,R,.35,"wood",1),f("hotel-mattress",U,b+.6,2.12,2.85,R+.35,.25,"linen"),f("hotel-headboard",U,b+2.18,2.4,.13,R,1.25,"wood",1);for(let N of[-1.5,1.5])f("guest-bedside-table",U+N,b+1.75,.55,.65,R,.53,"wood",1),p(U+N,b+1.75,.21,.2,R+.53,.04,"brass"),p(U+N,b+1.75,.05,.05,R+.57,.25,"brass"),p(U+N,b+1.75,.23,.23,R+.82,.17,"light");f("guest-wardrobe",_-D*1.65,b-2.05,1.15,1.45,R,2.4,"wood",1);for(let N of[-.28,.28])p(_-D*1.65+N,b-1.31,.018,.025,R+.9,.42,"brass");f("guest-tv-cabinet",U,b-2.55,2.15,.52,R,.65,"wood",1),f("guest-television",U,b-2.76,1.92,.1,R+1,1.12,"dark"),p(U,b-2.699,1.79,.012,R+1.065,.99,"tvScreen"),p(U+.55,b-2.48,.08,.22,R+.65,.022,"dark"),f("guest-desk",_-D*1.45,b+2.4,1.55,.65,R,.76,"wood",1),p(_-D*1.45,b+2.4,1.6,.68,R+.76,.04,"brass"),p(_-D*1.45,b+2.4,.35,.25,R+.8,.02,"linen"),p(_,b,5.5,5.5,R+.014,.008,"roomRug");for(let N of[-2.83,2.83])p(_,b+N,5.7,.13,R+3.35,.16,"brass")},S=(_,b,R,D,U)=>{let N=b+_*3;D>0&&f("guest-room-floor",N,R,6,6,0,D,"floor"),u("guest-room-back",b+_*6,R,.35,6,D),u("guest-room-divider",N,R-3,6,.35,D),u("guest-room-divider",N,R+3,6,.35,D),u("guest-door-lintel",b,R,.35,2.8,D+2.6,1),g(N,R,6,6,D+3.6),A(N,R,D,_),s.addSign(String(U),"GUEST SUITE",ie(b-_*.2,D+2.95,R),[1.7,.42],_>0?-Math.PI/2:Math.PI/2);let B=b-_*.2;for(let z of[-1,1]){let $=R+z*1.5;p(B,$,.065,.2,D,2.72,"lacquer");for(let tt of[-.07,.055])p(B-_*.04,$+tt,.018,.018,D,2.72,"brass");let V=R+z*1.96;p(B,V,.07,.29,D+1.15,1.28,"lacquer");for(let tt=-2;tt<=2;tt++){let ht=.07*Math.abs(tt);p(B-_*.068,V+tt*.054,.08,.044,D+1.32+ht,.94-ht*2,"sconce"),p(B-_*.11,V+tt*.054,.012,.012,D+1.23+ht,1.12-ht*2,"brass")}for(let tt=0;tt<6;tt++)p(B,R+z*(.91+tt*.119),.036,.062,D+2.74,.62-tt*.075,"brass")}p(B,R,.08,3.2,D+2.61,.08,"brass"),p(B,R,.05,3.25,D+3.45,.036,"sconce"),m(b+_*2,D,R),m(b-_*.7,D,R),m(b+_*.7,D,R)},T=(_,b,R,D,U,N=[])=>{let B=R;for(let z of[...N].sort(($,V)=>$-V)){let $=z-1.4;$>B&&u(_,b,(B+$)/2,.35,$-B,U),B=z+1.4}B<D&&u(_,b,(B+D)/2,.35,D-B,U)};f("floor",0,0,52,132,-.5,.5,"floor"),u("starting-suite-west",-4.5,57,.35,10),u("starting-suite-east",4.5,57,.35,10),u("starting-suite-south",0,62,9.35,.35),u("starting-suite-north",-1.9,52,5.2,.35),u("starting-suite-north",3.9,52,1.2,.35),u("starting-suite-lintel",2,52,2.6,.35,2.6,1),u("suite-vestibule-partition",-1.65,54,5.7,.35),g(0,57,9,10,3.6),A(-1,57,0,-1),y(2.5,57.5,1.2,8.5,0),s.addSign("900","GUEST SUITE",ie(.1,2.9,51.78),[1.6,.42],Math.PI),v(0,3.25,57),p(-1.68,54.2,5.46,.052,.18,3.24,"lacquer");for(let _ of[-1,1])p(-1.68,54.24,5.39,.04,1.78+_*1.52,.028,"brass");m(2,0,52.5),m(2,0,55),m(2,0,58),g(0,33,6,38,3.6),g(3,14,12,8,3.6),T("lobby-west-wall",-3,10,52,0,[24,34,44]),T("lobby-east-wall",3,18,52,0,[24,34,44]),u("lobby-turn-north",3,10,12,.35),u("lobby-turn-south",9,18,12,.35),u("lobby-turn-east",15,14,.35,8);for(let[_,b]of[44,34,24].entries())S(-1,-3,b,0,901+_*2),S(1,3,b,0,902+_*2);y(0,33,2.5,38,0),y(6,14,12,2.5,0),x("lobby-sight-breaker",-1.2,38,3,.7,0,2.3),x("lobby-sight-breaker",1.2,28,3,.7,0,2.3);for(let[_,b]of[[-2.1,48],[-2.1,45],[2.1,32],[2.1,23],[-2.1,16],[10,16.6]])x("luggage-cart",_,b,1.2,.85);f("east-gallery-floor",12,-14,8,40,0,3,"floor"),f("banquet-floor",0,-30,32,8,0,3,"floor"),f("upper-gallery-floor",-12,-51,8,26,0,6,"floor"),f("upper-stairwell-floor",-12,-34,8,8,0,3,"floor");for(let _=0;_<15;_++){let b=(_+1)*.2,R=8/15;f(`hotel-east-step-${_}`,12,14-(_+.5)*R,4.8,R+.012,0,b,"concreteLight"),f(`hotel-upper-step-${_}`,-12,-30-(_+.5)*R,4.8,R+.012,3,b,"concreteLight"),s.addAccent(12,b+.008,14-_*R,4.5,.01,.03,"redSoft"),s.addAccent(-12,3+b+.008,-30-_*R,4.5,.01,.03,"redSoft")}u("east-stair-west",9,10,.35,8,0,6.6),u("east-stair-east",15,10,.35,8,0,6.6),g(12,10,6,8,6.6),T("east-gallery-west",9,-27,6,3,[0,-12,-24]),T("east-gallery-east",15,-33,6,3,[0,-12,-24]);for(let[_,b]of[0,-12,-24].entries())S(-1,9,b,3,907+_*2),S(1,15,b,3,908+_*2);g(12,-13.5,6,39,6.6),g(3,-30,24,6,6.6),u("banquet-south",-3,-27,24,.35,3),u("banquet-north",3,-33,24,.35,3),u("banquet-west",-15,-28.5,.35,3,3),y(12,-14,2.5,40,3),y(0,-28.5,30,2.5,3),x("east-sight-breaker",10.7,-4,3,.7,3,2.3),x("east-sight-breaker",13.3,-16,3,.7,3,2.3),x("banquet-partition",2,-31.5,.7,3.8,3,2.35);for(let[_,b]of[[9.9,3],[14.1,-9],[14.1,-22],[10,-32],[-3,-32],[-8,-32]])x("hotel-console",_,b,1.2,.8,3);u("upper-stair-west",-15,-34,.35,8,3,6.6),u("upper-stair-east",-9,-36,.35,4,3,6.6),g(-12,-34,6,8,9.6),T("upper-west-wall",-15,-64,-38,6,[-44,-54]),T("upper-east-wall",-9,-64,-38,6),S(-1,-15,-44,6,913),S(-1,-15,-54,6,914),u("exit-end-wall",-12,-64,6.35,.35,6),g(-12,-51,6,26,9.6),y(-12,-51,2.5,25,6),x("upper-sight-breaker",-13.7,-46,3.4,.7,6,2.3),x("upper-sight-breaker",-10.3,-55,3.4,.7,6,2.3);for(let[_,b]of[[-14.1,-40],[-9.9,-50],[-14.1,-60]])x("luggage-cart",_,b,1.2,.85,6);f("exit-door",-12,-63.72,2.8,.1,6,2.6,"dark"),s.addAccent(-12,9.45,-63.57,2.8,.08,.04,"exit"),s.addAccent(-12,6.02,-62.5,2.8,.025,1.7,"exit"),s.addSign("SAFE EXIT","REACH THE DOOR",ie(-12,9,-63.55),[4.5,1.05]);for(let[_,b]of[48,40,32,24,16].entries())v(0,3.25,b,_%2===0);for(let[_,b]of[4,-4,-12,-20,-28].entries())v(12,6.25,b,_%2===0);v(0,6.25,-29),v(-12,9.25,-33);for(let[_,b]of[-40,-48,-56,-62].entries())v(-12,9.25,b,_%2===0);{let _=document.createElement("canvas");_.width=128,_.height=64;let b=_.getContext("2d"),R=b.createRadialGradient(64,32,0,64,32,64);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.22,"rgba(255,255,255,0.5)"),R.addColorStop(.55,"rgba(255,255,255,0.13)"),R.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=R,b.fillRect(0,0,128,64);let D=new je(_);D.colorSpace=ye;let U=M.map(([B,z,$])=>{let V=new Ni(3.6,1.8);return V.rotateX(Math.PI/2),V.translate(B,z-.012,$),V}),N=new Nt(Fs(U),new re({map:D,color:16770760,transparent:!0,opacity:.55,blending:qe,depthWrite:!1,side:Oe,toneMapped:!1,fog:!1}));N.name="hotel-lamp-halo",N.renderOrder=1,s.root.add(N)}s.scene.add(new en(13688043,3158072,2)),s.scene.add(new Ts(14010814,1.2)),s.scene.fog=new Dn(1381661,.012),s.scene.background=new wt(1381661),s.addSign("HOTEL","09 / GUEST CORRIDORS",ie(0,2.5,10.23),[5,1.2]),s.addSign("STAIRS","UP / EXIT ROUTE",ie(14.78,2.7,14),[3.6,.9],-Math.PI/2),s.addSign("EXIT <","WEST STAIR",ie(12,5.5,-32.75),[5,1.2]),s.addSign("BANQUET","WEST WING",ie(0,5.5,-27.23),[5,1.2],Math.PI),s.addSign("STAIRS","UP / SAFE EXIT",ie(-14.75,5.6,-28),[3.5,.9],Math.PI/2);for(let _ of[48,38,28])for(let b of[-2.77,2.77])f("wall-panel",b,_,.025,3.8,.3,1.8,"wood");Ep(s),s.route.forEach(_=>{P(_)&&m(_.x,_.y,_.z)});for(let _ of[44,34,24])m(0,0,_);for(let _ of[0,-12,-24])m(12,3,_);m(-14,6,-44),m(-12,6,-44),m(-14,6,-54);for(let[_,b]of d){let R=new ys(new Kt(1,1,1),s.materials[_],b.length),D=new jt,U=new Ie;b.forEach(([N,B,z,$,V,tt],ht)=>R.setMatrixAt(ht,D.compose(ie(N,B,z),U,ie($,V,tt)))),R.name=`hotel-detail-${_}`,R.receiveShadow=!0,s.root.add(R)}function P(_){return!(_.y===0&&_.z<14||_.y===3&&_.x===-12&&_.z<-29)}}var ie,Ap,Cp=se(()=>{Tp();we();bc();ie=(s,t,e)=>new w(s,t,e),Ap=[ie(-2.7,0,60),ie(0,0,60.5),ie(2,0,60.5),ie(2,0,58),ie(2,0,54.5),ie(2,0,51),ie(1.8,0,44),ie(1.8,0,35),ie(-1.8,0,33),ie(-1.8,0,24),ie(0,0,20),ie(0,0,14),ie(12,0,14.5),ie(12,3,5),ie(13.8,3,2),ie(13.8,3,-7),ie(10.2,3,-10),ie(10.2,3,-20),ie(12,3,-24),ie(12,3,-28),ie(2,3,-28),ie(-12,3,-28),ie(-12,3,-29),ie(-12,6,-39),ie(-10,6,-42),ie(-10,6,-49),ie(-14,6,-51),ie(-14,6,-58),ie(-12,6,-62.5)]});function ss(s,t,e,i=.19,n=!1){if(e.lengthSq()<1e-12)return 1;let r=1;for(let o of s.colliders){if(n&&!o.bullet)continue;let a=0,c=r;for(let[l,h,d]of[["x","minX","maxX"],["y","minY","maxY"],["z","minZ","maxZ"]]){let p=o[h]-i,f=o[d]+i;if(Math.abs(e[l])<1e-9){if(t[l]<p||t[l]>f){a=2;break}}else{let u=(p-t[l])/e[l],x=(f-t[l])/e[l];if(u>x&&([u,x]=[x,u]),a=Math.max(a,u),c=Math.min(c,x),a>c)break}}a<=c&&c>=0&&a<=r&&(r=Math.max(0,a-.004))}return r}function Pp(s,t,e,i,n=.52){let r=e.clone().multiplyScalar(i*n);return r.y=-Math.abs(i)*.06,r.multiplyScalar(ss(s,t,r))}function Ip(s,t){return new w(s.z-t.z,0,t.x-s.x).normalize()}function Sc(s,t,e,i){let n=e.clone().multiplyScalar(i*.52);n.y=-Math.abs(i)*.03+.66*(Math.cos(i*.55)-1);let r=ss(s,t,n),o=i*r;return n.copy(e).multiplyScalar(o*.52),n.y=-Math.abs(o)*.03+.66*(Math.cos(o*.55)-1),n}var Wo=se(()=>{we()});function Hn(s,t,e=.3,i=1.8){return Math.abs(s.walkableTop(t.x,t.z,e,t.y+.02)-t.y)>.03?!1:!s.colliders.some(n=>{if(!s.verticalOverlap(n,t.y,i,.02))return!1;let r=Math.max(n.minX,Math.min(n.maxX,t.x)),o=Math.max(n.minZ,Math.min(n.maxZ,t.z));return(t.x-r)**2+(t.z-o)**2<e*e})}function _n(s,t,e,i=.3){let n=Math.max(1,Math.ceil(t.distanceTo(e)/.2)),r=new w;for(let o=0;o<=n;o++)if(r.lerpVectors(t,e,o/n),!Hn(s,r,i))return!1;return!0}function Lp(s,t,e,i,n=.3,r=null){let o=null,a=l=>l.x>=i[0]&&l.x<=i[1]&&l.z>=i[2]&&l.z<=i[3],c=(l,h)=>l.clone().add(new w(0,h,0));for(let l of s.colliders){if(r?.has(l))continue;let h=l.maxY-t.y,d=l.maxX-l.minX,p=l.maxZ-l.minZ;if(!l.bullet||l.minY>t.y+.03||h<1||h>3.3||d>8||p>8||/step|railing/.test(l.name))continue;let f=new w((l.minX+l.maxX)/2,t.y,(l.minZ+l.maxZ)/2);if(f.distanceTo(t)>9)continue;let u=f.clone().sub(e);u.y=0,u.normalize();for(let[x,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=new w(x,0,g),y=new w(-g,0,x);if(m.dot(u)<.2)continue;let M=x?d/2:p/2,v=x?p/2:d/2,A=f.clone().addScaledVector(m,M+n+.055);if(!a(A)||!Hn(s,A,n))continue;let S=s.lineOfSight(c(A,1.85),e)||s.lineOfSight(c(A,1.15),e);if(!s.lineOfSight(c(A,S?1.07:1.85),e)&&!s.lineOfSight(c(A,S?.37:1.15),e))for(let T of[-1,1])for(let P of[-.1,n+.35]){let _=A.clone().addScaledVector(y,T*(v+P));if(!a(_)||!Hn(s,_,n))continue;let b=Ip(_,e),R=Math.sign(b.dot(y)*T),D=Sc(s,c(_,1.66),b,R);if(Math.abs(D.dot(b))<.42)continue;let U=c(_,1.66).add(D),N=D.dot(b)/.52,B=c(_,1-Math.abs(N)*.03+.24*Math.cos(N*.55)).addScaledVector(b,N*.52-.42*Math.sin(N*.55));if(!s.lineOfSight(U,e)||!s.lineOfSight(B,e)||!_n(s,A,_,n))continue;let z=_.clone().addScaledVector(m,-(M*2+n*2+.15)),$=[[A],[_,A]];a(z)&&$.push([z,_,A]);for(let V of $){let tt=t,ht=0,pt=!0;for(let Jt of V){if(!_n(s,tt,Jt,n)){pt=!1;break}ht+=tt.distanceTo(Jt),tt=Jt}if(!pt)continue;let Dt=ht+A.distanceTo(_)*.45+(S?.3:0);(!o||Dt<o.score)&&(o={box:l,hide:A,peek:_,lean:R,path:V,crouch:S,score:Dt,threat:e.clone()})}}}}return o}var Cu=se(()=>{we();Wo()});function Tc(s,t,e){return Math.max(t,Math.min(e,s))}function Ec(s,t,e,i){let n=Tc(s,i.minX,i.maxX),r=Tc(t,i.minZ,i.maxZ),o=s-n,a=t-r;return o*o+a*a<e*e}function Y_(s){let t=s.map(l=>l.geometry.clone().applyMatrix4(l.matrixWorld)),e=new Set,i=0,n=0;for(let l of t){for(let h in l.attributes)e.add(h);i+=l.attributes.position.count,n+=l.index?l.index.count:l.attributes.position.count}let r=new Qt;for(let l of e){let h=t.find(f=>f.attributes[l]).attributes[l].itemSize,d=new Float32Array(i*h),p=0;for(let f of t){let u=f.attributes.position.count,x=f.attributes[l];x?d.set(x.array,p):l==="color"&&d.fill(1,p,p+u*h),p+=u*h}r.setAttribute(l,new Me(d,h))}let o=i>65535?new Uint32Array(n):new Uint16Array(n),a=0,c=0;for(let l of t){let h=l.attributes.position.count;if(l.index){let d=l.index.array;for(let p=0;p<d.length;p++)o[c+p]=d[p]+a;c+=d.length}else{for(let d=0;d<h;d++)o[c+d]=a+d;c+=h}a+=h,l.dispose()}return r.setIndex(new Me(o,1)),r}function Iu(s,t="hotel"){return new Pu(s,t)}var I2,Pu,Dp=se(()=>{mp();we();Mp();Cp();Cu();I2=new w(0,1,0);Pu=class{constructor(t,e="hotel"){this.scene=t;let i=new Set(t.children);this.id=e,this.objective=e==="hotel"?"escape":"eliminate",this.root=new Xt,this.root.name="interior",t.add(this.root),this.colliders=[],this.bulletMeshes=[],this.raycaster=new es,this.raycaster.far=140,this.dust=null,this.fixtureLights=[],this.materials=this.createMaterials(),this.spawn=new w(0,0,20),this.spawnYaw=0,this.time=0,this.collecting=!0,this.staticMeshes=[],this.staticLines=[],this.contactBoxes=[],e==="hotel"?Rp(this):e==="meridian"?vp(this):this.build(),this.collecting=!1,this.buildContactShadows(),this.batchStatic(),this.occluders=this.colliders.filter(n=>n.bullet&&!n.rotated&&n.maxY-n.minY>=2.5&&Math.max(n.maxX-n.minX,n.maxZ-n.minZ)>=3),this.sceneObjects=t.children.filter(n=>!i.has(n)),this.root.name=e,this.scene.updateMatrixWorld(!0),this.navigationNodes=(this.navigationNodes||[]).filter(n=>Hn(this,n)),this.navigationEdges=this.navigationNodes.map((n,r)=>this.navigationNodes.flatMap((o,a)=>a!==r&&n.y===o.y&&n.distanceTo(o)<16&&_n(this,n,o)?[a]:[]))}createMaterials(){let t={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1},e=(i,n=.82,r=.08)=>new be({color:i,roughness:n,metalness:r,flatShading:!0,...t});return{floor:new be({color:1646891,roughness:.93,metalness:.1,...t}),concrete:e(3160388,.88,.06),concreteLight:e(3884626,.8,.08),dark:e(724756,.85,.12),crate:e(1712168,.6,.22),crateWarm:e(2369839,.56,.2),rail:e(2239028,.55,.35),pillar:e(1185566,.8,.1),red:new re({color:16720957,toneMapped:!1}),redSoft:new re({color:16720957,transparent:!0,opacity:.55,toneMapped:!1,depthWrite:!1}),light:new re({color:15329247,toneMapped:!1}),glass:new be({color:1779250,roughness:.15,metalness:.45,transparent:!0,opacity:.42}),edgeCool:new ke({color:10925764,transparent:!0,opacity:.36,depthWrite:!1}),edgeDim:new ke({color:7175565,transparent:!0,opacity:.25,depthWrite:!1}),edgeBright:new ke({color:14213347,transparent:!0,opacity:.52,depthWrite:!1}),edgeRed:new ke({color:16724040,transparent:!0,opacity:.75,depthWrite:!1})}}addCollider(t,e,i,n,r,o,a=!1,c=null,l=""){let h={minX:t,maxX:e,minY:i,maxY:n,minZ:r,maxZ:o,bullet:a,name:l};return this.colliders.push(h),a&&c&&this.bulletMeshes.push(c),h}addBox({x:t,z:e,y:i=0,w:n,h:r,d:o,material:a="concrete",edge:c="edgeCool",collide:l=!0,bullet:h=!0,shadow:d=!0,name:p="",rotationY:f=0,contact:u=0,reach:x=0}){let g=new Nt(new Kt(n,r,o),this.materials[a]||this.materials.concrete);if(g.position.set(t,i+r/2,e),g.rotation.y=f,g.castShadow=d,g.receiveShadow=!0,g.name=p||"box",this.root.add(g),this.collecting&&u>0&&!f&&this.contactBoxes.push({x:t,z:e,y:i,w:n,d:o,strength:u,reach:x||.24+.14*Math.min(1,Math.min(n,o)/1.2)}),c){let m=new tn(g.geometry,25),y=new li(m,this.materials[c]);y.renderOrder=2,g.add(y),this.collecting&&this.staticLines.push(y)}if(this.collecting&&this.staticMeshes.push(g),l){let m=Math.abs(Math.cos(f)),y=Math.abs(Math.sin(f)),M=(n*m+o*y)/2,v=(n*y+o*m)/2;this.addCollider(t-M,t+M,i,i+r,e-v,e+v,h,g,p).rotated=!!f}return g}addAccent(t,e,i,n,r,o,a="red"){let c=new Nt(new Kt(n,r,o),this.materials[a]);return c.position.set(t,e,i),c.renderOrder=3,this.root.add(c),this.collecting&&this.staticMeshes.push(c),c}buildContactShadows(){let t=this.contactBoxes;if(this.contactBoxes=[],!t.length)return;let e=[],i=[],n=[],r=[],o=(u,x,g,m,y,M,v,A,S,T)=>{let P=e.length/3;e.push(u,y,x,u,y,m,g,y,m,g,y,x),i.push(...v,...A,...S,...T);for(let _=0;_<4;_++)n.push(0,0,0,M);r.push(P,P+1,P+2,P,P+2,P+3)},a=.026,c=1/3,l=2/3,h=(u,x,g)=>this.colliders.some(m=>Math.abs(m.maxY-g)<.06&&u>=m.minX&&u<=m.maxX&&x>=m.minZ&&x<=m.maxZ);for(let u of t){let x=u.x-u.w/2,g=u.x+u.w/2,m=u.z-u.d/2,y=u.z+u.d/2,M=u.reach,v=M/2,A=u.y+a,S=u.strength,T=h(g+v,u.z,u.y)&&h(x-v,u.z,u.y),P=h(u.x,y+v,u.y)&&h(u.x,m-v,u.y);T&&(o(g,m,g+M,y,A,S,[l,c],[l,l],[1,l],[1,c]),o(x-M,m,x,y,A,S,[0,c],[0,l],[l,l],[l,c])),P&&(o(x,y,g,y+M,A,S,[c,l],[c,1],[l,1],[l,l]),o(x,m-M,g,m,A,S,[c,0],[c,l],[l,l],[l,0])),T&&P&&h(g+v,y+v,u.y)&&h(x-v,y+v,u.y)&&h(g+v,m-v,u.y)&&h(x-v,m-v,u.y)&&(o(g,y,g+M,y+M,A,S,[l,l],[l,1],[1,1],[1,l]),o(x-M,y,x,y+M,A,S,[0,l],[0,1],[l,1],[l,l]),o(g,m-M,g+M,m,A,S,[l,0],[l,l],[1,l],[1,0]),o(x-M,m-M,x,m,A,S,[0,0],[0,l],[l,l],[l,0]))}let d=new Qt;d.setAttribute("position",new Ft(e,3)),d.setAttribute("uv",new Ft(i,2)),d.setAttribute("color",new Ft(n,4)),d.setIndex(r);let p=new re({color:0,alphaMap:this.makeContactTexture(),transparent:!0,opacity:.64,depthWrite:!1,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),f=new Nt(d,p);f.name="contact-shadows",f.renderOrder=.5,this.root.add(f)}makeContactTexture(){let n=document.createElement("canvas");n.width=n.height=96;let r=n.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,96,96);let o=(c,l,h,d,p,f,u)=>{let x=r.createRadialGradient(c,l,h,c,l,h+32);for(let g of[0,.2,.4,.6,.8,1]){let m=Math.round(255*(1-g)**2);x.addColorStop(g,`rgb(${m},${m},${m})`)}r.fillStyle=x,r.fillRect(d,p,f,u)};for(let[c,l,h,d]of[[32,32,0,0],[64,32,64,0],[32,64,0,64],[64,64,64,64]])o(c,l,0,h,d,32,32);o(1.5*32,1032,1e3,32,0,32,32),o(1.5*32,-936,1e3,32,64,32,32),o(1032,1.5*32,1e3,0,32,32,32),o(-936,1.5*32,1e3,64,32,32,32);let a=new je(n);return a.generateMipmaps=!1,a.minFilter=ii,a}batchStatic(){let t=this.staticMeshes,e=this.staticLines;this.staticMeshes=[],this.staticLines=[];let i=new Map;for(let a of t){a.updateWorldMatrix(!0,!1);let c=`${a.material.uuid}|${a.castShadow?1:0}${a.receiveShadow?1:0}|${a.renderOrder}`;i.has(c)||i.set(c,[]),i.get(c).push(a)}for(let a of i.values()){let c=a[0],l=new Nt(Y_(a),c.material);l.name=`static-${c.name}`,l.castShadow=c.castShadow,l.receiveShadow=c.receiveShadow,l.renderOrder=c.renderOrder,this.root.add(l)}let n=new Map;for(let a of e)a.updateWorldMatrix(!0,!1),n.has(a.material)||n.set(a.material,[]),n.get(a.material).push(a);let r=new w;for(let[a,c]of n){let l=c.reduce((u,x)=>u+x.geometry.attributes.position.count,0),h=new Float32Array(l*3),d=0;for(let u of c){let x=u.geometry.attributes.position;for(let g=0;g<x.count;g++)r.fromBufferAttribute(x,g).applyMatrix4(u.matrixWorld).toArray(h,d+g*3);d+=x.count*3,u.removeFromParent(),u.geometry.dispose()}let p=new Qt;p.setAttribute("position",new Me(h,3));let f=new li(p,a);f.name="static-edges",f.renderOrder=2,this.root.add(f)}let o=new Set(this.bulletMeshes);for(let a of t){if(!o.has(a)){a.removeFromParent(),a.geometry.dispose();continue}a.visible=!1,a.matrixAutoUpdate=a.matrixWorldAutoUpdate=!1}}addRailing(t,e,i,n,r,{height:o=1,axis:a="x",gapEvery:c=2.2}={}){let l=a==="x"?i:n,h=a==="x",d=.055;for(let u of[o,o*.48]){let x=new Nt(new Kt(h?l:d,d,h?d:l),this.materials.rail);x.position.set(t,r+u,e),x.castShadow=!1,x.receiveShadow=!1,this.root.add(x),this.collecting&&this.staticMeshes.push(x)}let p=Math.max(2,Math.round(l/c));for(let u=0;u<=p;u++){let x=u/p-.5,g=h?t+x*l:t,m=h?e:e+x*l,y=new Nt(new Kt(.065,o,.065),this.materials.rail);y.position.set(g,r+o/2,m),this.root.add(y),this.collecting&&this.staticMeshes.push(y)}let f=.1;this.addCollider(t-(h?i/2:f),t+(h?i/2:f),r,r+o,e-(h?f:n/2),e+(h?f:n/2),!1,null,"railing")}addGrid(t,e,i,n,r,o,a,c){let l=[];for(let f=t;f<=e+.001;f+=o)l.push(f,r,i,f,r,n);for(let f=i;f<=n+.001;f+=o)l.push(t,r,f,e,r,f);let h=new Qt;h.setAttribute("position",new Ft(l,3));let d=new ke({color:a,transparent:!0,opacity:c,depthWrite:!1}),p=new li(h,d);return p.renderOrder=1,this.root.add(p),p}addCircleLine(t,e,i,n,r=9148838,o=.22,a=96){let c=[];for(let p=0;p<=a;p++){let f=p/a*Math.PI*2;c.push(new w(t+Math.cos(f)*n,i,e+Math.sin(f)*n))}let l=new Qt().setFromPoints(c),h=new ke({color:r,transparent:!0,opacity:o,depthWrite:!1}),d=new _s(l,h);return this.root.add(d),d}addBodyOutline(t,e,i=0){let n=[],r=(l,h)=>{let d=Math.cos(i),p=Math.sin(i);n.push(new w(t+l*d-h*p,.012,e+l*p+h*d))};for(let l=0;l<=18;l++){let h=l/18*Math.PI*2;r(Math.cos(h)*.22,Math.sin(h)*.22-.95)}r(-.38,-.66),r(-.38,.12),r(.38,.12),r(.38,-.66),r(-.38,-.66),r(-.38,.1),r(-.7,.92),r(-.16,.92),r(0,.1),r(.16,.92),r(.7,.92),r(-.38,-.55),r(-1.05,-.1),r(.38,-.55),r(1.05,-.18);let o=new Qt().setFromPoints(n),a=new ke({color:13092024,transparent:!0,opacity:.2,depthWrite:!1}),c=new _s(o,a);this.root.add(c)}makeSignTexture(t,e){let i=document.createElement("canvas");i.width=1024,i.height=256;let n=i.getContext("2d");n.clearRect(0,0,i.width,i.height),n.textBaseline="middle",n.fillStyle="#e9e7df",n.font='600 132px "Bahnschrift", "Segoe UI", sans-serif',n.letterSpacing="14px",n.fillText(t,16,116),n.fillStyle="#ff3048",n.fillRect(16,193,110,5),n.fillStyle="rgba(233,231,223,0.6)",n.font='34px "Cascadia Mono", Consolas, monospace',n.letterSpacing="8px",n.fillText(e,146,196);let r=new je(i);return r.colorSpace=ye,r.anisotropy=4,r}addSign(t,e,i,n,r=0){let o=this.makeSignTexture(t,e),a=new re({map:o,transparent:!0,depthWrite:!1,toneMapped:!1,side:Oe}),c=new Nt(new Ni(n[0],n[1]),a);return c.position.copy(i),c.rotation.y=r,c.renderOrder=4,this.root.add(c),c}build(){let e=(a,c,l,h,d,p=0,f=9.4-p)=>this.addBox({x:c,z:l,w:h,d,y:p,h:f,material:"concrete",edge:"edgeCool",name:a,contact:p===0||p===3?.6:0,reach:.26}),i=(a,c,l,h,d,p=0,f=1.18)=>this.addBox({x:c,z:l,w:h,d,y:p,h:f,material:"concreteLight",edge:"edgeBright",name:a,contact:1}),n=(a,c,l=0,h=1.6)=>this.addBox({x:a,z:c,y:l,w:1.5,d:1.5,h,material:"crateWarm",edge:"edgeBright",name:"crate",contact:1});this.addBox({x:0,z:0,y:-.5,w:40,d:48,h:.5,material:"floor",edge:null,name:"floor"}),e("north-wall",0,-24,40.8,.8),e("south-wall",0,24,40.8,.8),e("west-wall",-20,0,.8,48),e("east-wall",20,0,.8,48),e("ceiling",0,0,40,48,9.4,.35),e("reception-ceiling",0,19,39.2,9.5,3.8,.2),e("lobby-ceiling",0,3,10,22,4,.2),e("archive-ceiling-south",-12.5,6,14.5,16,3.6,.2),e("archive-ceiling-north",-12.5,-9,14.5,14,3.6,.2),e("service-ceiling",12.5,7,14.5,14,3.6,.2),this.addGrid(-19,19,-23,23,.003,2,11846348,.1),e("reception-west",-11.5,14,17,.5),e("reception-east",11.5,14,17,.5),e("reception-lintel",0,14,6,.5,2.8),i("reception-desk",-7,18,4.2,1.1),i("reception-bench",8,20.5,4,.8,0,.7),e("entry-door",0,23.5,3,.16,0,2.8),this.addAccent(0,2.5,23.39,2.7,.035,.025);for(let a of[-1,1]){this.addAccent(a*3.22,1.9,14.29,.42,3.8,.07,"pillar"),this.addAccent(a*3.1,1.55,14.34,.032,3.1,.027,"red"),this.addAccent(a*2.62,.017,19,.04,.02,9,"light");for(let c=0;c<12;c++){let l=3.6-.13*c;this.addAccent(a*(3.71+c*.23),l/2,14.29,.11,l,.065,"rail")}}for(let a=0;a<26;a++)this.addAccent(-9+a*.16,.56,18.58,.065,1.06,.068,"pillar");this.addAccent(-7,1.175,18,4.27,.04,1.16,"rail"),this.addAccent(-7,.17,18.62,4,.024,.01,"red"),this.addAccent(8,.69,20.5,4,.06,.8,"crateWarm");for(let a of[-5,5])e(`room-spine-${a}-south`,a,10,.5,8),e(`room-spine-${a}-middle`,a,-2,.5,8),e(`room-spine-${a}-north`,a,-13,.5,6),e(`room-lintel-${a}-south`,a,4,.5,4,2.8),e(`room-lintel-${a}-north`,a,-8,.5,4,2.8),this.addAccent(a+(a<0?.26:-.26),1.4,6.15,.025,2.5,.035,"redSoft");e("archive-divider-west",-18,-2,4,.5),e("archive-divider-east",-8.5,-2,7,.5),e("archive-door-lintel",-14,-2,4,.5,2.8),e("service-divider-west",7,0,4,.5),e("service-divider-east",13.5,0,1,.5),e("service-stair-wall",19,0,2,.5),e("service-door-lintel",11,0,4,.5,2.8),e("service-stair-lintel",16,0,4,.5,3.6),e("lobby-baffle",0,7,3.4,.65,0,3.1),i("lobby-cover",-2.9,-3.5,1.3,1.2),i("archive-desk",-12.5,5,4,.8),n(-17,9,0,2.1),n(-9,10),i("archive-back-cover",-15,-7,3.6,.7),n(-8.5,-12,0,2.2),i("service-desk",14.5,4,4,.8),n(17.5,10,0,2),n(8,-4),this.addBox({x:0,z:-20,y:0,w:40,d:8,h:3,name:"north-terrace"}),this.addBox({x:16,z:-11,y:0,w:8,d:10,h:3,name:"east-terrace"}),this.addBox({x:16,z:-20,y:5.7,w:8,d:8,h:.3,name:"upper-catwalk"}),this.addGrid(-19,11,-23,-16.5,3.003,2,11846348,.12),this.addGrid(12.5,19,-15.5,-6.5,3.003,2,11846348,.12),this.addGrid(12.5,19,-23,-16.5,6.003,2,11846348,.12);for(let a=0;a<15;a++){let c=.5333333333333333,l=(a+1)*.2;this.addBox({x:0,z:-8-(a+.5)*c,w:4,d:c+.012,y:0,h:l,name:`central-step-${a}`,material:"concreteLight",edge:"edgeDim"}),this.addBox({x:16,z:2-(a+.5)*c,w:4,d:c+.012,y:0,h:l,name:`east-step-${a}`,material:"concreteLight",edge:"edgeDim"}),this.addBox({x:4+(a+.5)*c,z:-20,w:c+.012,d:3,y:3,h:l,name:`catwalk-step-${a}`,material:"concreteLight",edge:"edgeDim"}),this.addAccent(0,l+.008,-8-a*c,3.8,.01,.025,"redSoft"),this.addAccent(16,l+.008,2-a*c,3.8,.01,.025,"redSoft")}e("gallery-front-west",-11,-16,18,.45,3),e("gallery-front-east",7,-16,10,.45,3),e("gallery-door-lintel",0,-16,4,.45,5.8),this.addRailing(12,-11,0,10,3,{axis:"z"}),this.addRailing(13,-6,2,0,3),this.addRailing(19,-6,2,0,3),this.addRailing(12,-22.85,0,2.3,6,{axis:"z"}),this.addRailing(12,-17.15,0,2.3,6,{axis:"z"}),this.addRailing(16,-16,8,0,6),i("gallery-cover",-11,-21.7,3.8,.65,3),n(-17,-19,3),i("east-gallery-cover",17.5,-12.7,.65,2.7,3),i("catwalk-cover",16,-22.6,3.6,.65,6,1.22),pp(this);for(let a of[-16,-4,8,20])this.addBox({x:0,z:a,y:8.95,w:39,d:.22,h:.45,material:"rail",edge:"edgeDim",collide:!1,bullet:!1,shadow:!1});let r=[[0,3.4,19],[0,3.6,10.5],[0,3.6,-3],[-12,3.2,7],[-13,3.2,-9],[13,3.2,7],[16,7.8,-9],[-10,7.8,-20],[16,8.6,-20]];for(let[a,c,l]of r){this.addBox({x:a,z:l,y:c,w:2.4,d:.35,h:.07,material:"light",edge:null,collide:!1,bullet:!1,shadow:!1}),this.addBox({x:a,z:l,y:c+.07,w:.025,d:.025,h:9.4-c-.07,material:"rail",edge:null,collide:!1,bullet:!1,shadow:!1});let h=new wi(14476781,48,18,2);h.position.set(a,c-.15,l),this.root.add(h),this.fixtureLights.push(h)}this.scene.add(new en(13228520,2568251,1.6)),this.scene.add(new Ts(10793666,.8));let o=new dn(15134194,1.5);o.position.set(6,9,8),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.left=-24,o.shadow.camera.right=24,o.shadow.camera.top=28,o.shadow.camera.bottom=-28,o.shadow.camera.far=70,o.shadow.normalBias=.025,this.scene.add(o),this.root.getObjectByName("ceiling").castShadow=!1,this.scene.fog=new Dn(1120288,.008),this.scene.background=new wt(1120288),this.addSign("RECEPTION","01 / PRIVATE FLOOR",new w(0,3.25,14.39),[4.8,.8]),this.addSign("ARCHIVE","02 / WEST WING",new w(-4.73,3.15,4),[2.6,.65],Math.PI/2),this.addSign("SERVICE","03 / EAST WING",new w(4.73,3.15,4),[2.6,.65],-Math.PI/2),this.addSign("GALLERY","+03 / UPPER ACCESS",new w(0,4.2,-23.32),[6,1.5]),this.addSign("CONTROL","+06 / CATWALK",new w(16,7.6,-23.32),[4,1]),this.addBodyOutline(-2.5,10.5,.32)}update(t){this.time+=t,this.animateScene?.(this.time),this.dust&&(this.dust.rotation.y+=t*.0035)}occluded(t,e,i){for(let n of this.occluders||[]){let r=n.maxX-n.minX<n.maxZ-n.minZ,o=r?e.x-t.x:e.z-t.z,a=r?(n.minX+n.maxX)/2-t.x:(n.minZ+n.maxZ)/2-t.z;if(o*a<=0||Math.abs(a)>=Math.abs(o)-i)continue;let c=r?t.z:t.x,l=(r?e.z:e.x)-c,h=r?n.minZ:n.minX,d=r?n.maxZ:n.maxX,p=f=>c+(l-i)*f>h&&c+(l+i)*f<d&&t.y+(e.y-.5-t.y)*f>n.minY&&t.y+(e.y+2.4-t.y)*f<n.maxY;if(p(a/(o-i))&&p(a/(o+i)))return!0}return!1}verticalOverlap(t,e,i,n){return t.maxY>e+n+.001&&t.minY<e+i-.002}moveHorizontal(t,e,i,n,r,o,a=.42){let c=Math.max(1,Math.ceil(Math.hypot(e,i)/(n*.45))),l=1e-5;for(let h=0;h<c;h++){t.x+=e/c,t.z+=i/c;for(let d=0;d<8;d++){let p=!1;for(let f of this.colliders){if(!this.verticalOverlap(f,o,r,a))continue;let u=Tc(t.x,f.minX,f.maxX),x=Tc(t.z,f.minZ,f.maxZ),g=t.x-u,m=t.z-x,y=g*g+m*m;if(!(y>=n*n)){if(y>1e-12){let M=Math.sqrt(y),v=(n-M+l)/M;t.x+=g*v,t.z+=m*v}else{let v=[[t.x-f.minX,f.minX-n-l,null],[f.maxX-t.x,f.maxX+n+l,null],[t.z-f.minZ,null,f.minZ-n-l],[f.maxZ-t.z,null,f.maxZ+n+l]].reduce((A,S)=>A[0]<S[0]?A:S);v[1]!==null?t.x=v[1]:t.z=v[2]}p=!0}}if(!p)break}}}walkableTop(t,e,i,n){let r=-1/0;for(let o of this.colliders)o.maxY>n+.035||Ec(t,e,i,o)&&o.maxY>r&&(r=o.maxY);return r}landingTop(t,e,i,n){let r=-1/0;for(let o of this.colliders)o.maxY>n+.08||Ec(t,e,i,o)&&o.maxY>r&&(r=o.maxY);return r}ceilingHeight(t,e,i,n,r){let o=1/0;for(let a of this.colliders)a.minY<n+.05||a.minY>n+r+.5||Ec(t,e,i,a)&&(o=Math.min(o,a.minY));return o}raycastWorld(t,e,i=140){this.raycaster.set(t,e.clone().normalize()),this.raycaster.far=i;let n=this.raycaster.intersectObjects(this.bulletMeshes,!1);return n.length?n[0]:null}lineOfSight(t,e){let i=new w().subVectors(e,t),n=i.length();if(n<.02)return!0;let r=this.raycastWorld(t,i.clone().normalize(),n+.25);return!r||r.distance>=n-.08}surfaceAt(t,e,i=7){let n=0;for(let r of this.colliders)r.maxY>i+.05||Ec(t,e,.25,r)&&r.maxY>n&&(n=r.maxY);return n}findRoute(t,e,i){let n=e.clone();n.y=t.y;let r=u=>u.x>=i[0]&&u.x<=i[1]&&u.z>=i[2]&&u.z<=i[3];if(r(n)&&_n(this,t,n))return[n];let o=this.navigationNodes,a=o.map(u=>u.y===t.y&&r(u)),c=o.map(()=>1/0),l=o.map(()=>-1),h=new Set;o.forEach((u,x)=>{a[x]&&_n(this,t,u)&&(c[x]=t.distanceTo(u))});let d=-1,p=1/0;for(let u=0;u<o.length;u++){let x=-1;if(c.forEach((y,M)=>{!h.has(M)&&Number.isFinite(y)&&(x<0||y<c[x])&&(x=M)}),x<0)break;h.add(x);let g=r(n)&&Hn(this,n)&&_n(this,o[x],n),m=c[x]+o[x].distanceTo(n)*(g?1:3)+(g?0:100);m<p&&(p=m,d=x);for(let y of this.navigationEdges[x]){if(!a[y])continue;let M=c[x]+o[x].distanceTo(o[y]);M<c[y]&&(c[y]=M,l[y]=x)}}if(d<0)return[];let f=[];for(let u=d;u>=0;u=l[u])f.unshift(o[u].clone());return r(n)&&Hn(this,n)&&_n(this,f.at(-1),n)&&f.push(n),f}atExit(t){let e=this.exit;return!!e&&Math.abs(t.y-e.y)<.35&&t.x>=e.minX&&t.x<=e.maxX&&t.z>=e.minZ&&t.z<=e.maxZ}exitDistance(t){if(!this.route)return 0;let e=1/0,i=0,n=0;for(let r=this.route.length-2;r>=0;r--){let o=this.route[r],a=this.route[r+1],c=a.clone().sub(o),l=c.length(),h=Math.max(0,Math.min(1,t.clone().sub(o).dot(c)/(l*l))),d=t.distanceTo(o.clone().addScaledVector(c,h));d<e&&(e=d,i=n+l*(1-h)),n+=l}return Math.ceil(i)}dispose(){let t=new Set,e=new Set,i=new Set;for(let n of this.sceneObjects)n.traverse(r=>{if(r.isInstancedMesh&&r.dispose(),r.geometry&&t.add(r.geometry),r.material)for(let o of Array.isArray(r.material)?r.material:[r.material])e.add(o);r.isLight&&r.dispose?.()}),this.scene.remove(n);for(let n of Object.values(this.materials))e.add(n);for(let n of e){for(let r of Object.values(n))r?.isTexture&&i.add(r);n.dispose()}for(let n of i)n.dispose();for(let n of t)n.dispose()}}});function Br(s){let t=Math.floor(s);return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}function wc(s,t){try{let e="lof.best.v1."+s,i=Number(localStorage.getItem(e));return t>0&&(!i||t<i)?(localStorage.setItem(e,String(t)),t):i>0?i:null}catch{return null}}function Ac(s,t){let e="lof.badges.v1."+s,i=0;try{i=Number(localStorage.getItem(e))&7}catch{}let n=Z_[s].map(([r,o],a)=>{let c=!!t&&o(t);return c&&(i|=1<<a),{name:r,earned:c,unlocked:!!(i&1<<a)}});if(t)try{localStorage.setItem(e,String(i))}catch{}return n}var Ns,Lu,Z_,Nr,Du=se(()=>{we();Ns=["interior","hotel","meridian"],Lu={interior:{title:"\u5185\u533A",english:"The Interior",mode:"\u6E05\u573A",code:"01",time:"03:14",objective:"\u6E05\u9664\u4E09\u5C42\u5185\u533A\u7684\u5168\u90E8\u5B88\u536B\u3002",hint:"\u7559\u610F\u62D0\u89D2\u7684\u7EA2\u5149\uFF0C\u6CBF\u4E1C\u4FA7\u697C\u68AF\u767B\u4E0A\u9AD8\u67B6\u6B65\u9053\u3002",task:"CLEAR THE FLOOR",intro:"\u9010\u5C42\u641C\u7D22\uFF0C\u6E05\u9664\u6240\u6709\u5B88\u536B\u3002"},hotel:{title:"\u9152\u5E97\u56DE\u5ECA",english:"Hotel Corridors",mode:"\u7A81\u56F4",code:"02",time:"03:27",objective:"\u6CBF\u7EA2\u6BEF\u7A7F\u8D8A\u5BA2\u623F\u4E0E\u5BB4\u4F1A\u5385\uFF0C\u62B5\u8FBE\u5B89\u5168\u51FA\u53E3\u3002",hint:"\u65E0\u9700\u6E05\u573A\u3002\u901A\u8FC7\u697C\u68AF\u540E\u81EA\u52A8\u4FDD\u5B58\u672C\u5C40\u8FDB\u5EA6\u3002",task:"FIND THE SAFE EXIT",intro:"\u8DDF\u968F\u7EA2\u6BEF\u524D\u8FDB\uFF0C\u6D3B\u7740\u62B5\u8FBE\u51FA\u53E3\u3002"},meridian:{title:"\u5B50\u5348\u7EBF\u5929\u6587\u53F0",english:"Meridian",mode:"\u540C\u6B65",code:"03",time:"04:51",objective:"\u540C\u6B65\u4E1C\u897F\u4E24\u7FFC\uFF0C\u767B\u4E0A\u7A79\u9876\u53D1\u9001\u4FE1\u53F7\uFF0C\u4E58\u5347\u964D\u68AF\u64A4\u79BB\u3002",hint:"\u8FDB\u5165\u5149\u5708\u540E\u6309\u4F4F F\u3002\u4E24\u7FFC\u987A\u5E8F\u81EA\u7531\uFF0C\u6BCF\u6B21\u540C\u6B65\u90FD\u4F1A\u4FDD\u5B58\u8FDB\u5EA6\u3002",task:"LINK THE RELAYS",intro:"\u5148\u53BB A \u6216 B\uFF0C\u7AD9\u8FDB\u5149\u5708\u6309\u4F4F F \u540C\u6B65\u3002"}};Z_={interior:[["\u5168\u8EAB\u800C\u9000",s=>!s.wounded],["\u4E0D\u6362\u5F39",s=>!s.reloads],["90 \u79D2\u5185\u6E05\u573A",s=>s.time<=90]],hotel:[["\u5168\u7A0B\u4E0D\u5F00\u706B",s=>!s.shots],["\u65E0\u4F24\u64A4\u79BB",s=>!s.wounded],["\u6E05\u7A7A\u9152\u5E97",s=>s.kills===16]],meridian:[["\u897F\u7FFC\u4F18\u5148",s=>s.first==="A"],["\u4E1C\u7FFC\u4F18\u5148",s=>s.first==="B"],["\u65E0\u4F24\u64A4\u79BB",s=>!s.wounded]]};Nr=class{constructor(t,e){this.world=t,this.stations=t.stations||[],this.completed=[...e?.completed||[]];let i=t.exit;i&&(this.exit={key:"\u51FA\u53E3",position:new w((i.minX+i.maxX)/2,i.y,(i.minZ+i.maxZ)/2)});for(let n of this.stations)n.progress=this.completed.includes(n.key)?1:0,n.material.color.setHex(n.progress?7667668:n.color);this.refresh()}refresh(){this.targets=this.completed.length===3?[this.exit]:this.stations.filter(t=>t.progress<1&&(t.key!=="C"||this.completed.length===2))}update(t,e,i){if(this.world.id==="hotel"){for(let[r,o,a,c]of[[1,12,3,6],[2,-12,6,-38]])if(this.completed.length===r-1&&Math.abs(e.y-a)<.08&&Math.abs(e.x-o)<3&&e.z<=c+.3)return this.completed.push(r),{key:"\u697C\u5C42 "+(r+1),position:e.clone()};return}if(this.near=this.stations.find(r=>Math.abs(e.y-r.position.y)<.25&&e.distanceToSquared(r.position)<=1.84**2),!i||!this.targets.includes(this.near))return;let n=this.near;if(n.progress=Math.min(1,n.progress+t/(n.key==="C"?4:2)),!(n.progress<1))return n.material.color.setHex(7667668),this.completed.push(n.key),this.refresh(),n}won(t){return(this.world.objective!=="relay"||this.completed.length===3)&&this.world.atExit(t)}}});var K_,Rc,Up=se(()=>{K_=new Set(["KeyW","KeyA","KeyS","KeyD","Space","ShiftLeft","ShiftRight","ControlLeft","ControlRight","KeyC","KeyQ","KeyE","KeyR","KeyF","KeyM","Escape","Tab"]),Rc=class{constructor(){this.keys=new Set,this.pressed=new Set,this.mouse=[!1,!1,!1],this.mousePressed=[!1,!1,!1],this.dx=0,this.dy=0,this.locked=!1,this.enabled=!1,window.addEventListener("keydown",t=>{this.enabled&&K_.has(t.code)&&t.preventDefault(),!t.repeat&&(this.keys.add(t.code),this.pressed.add(t.code))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>this.clear()),document.addEventListener("mousedown",t=>{t.button<0||t.button>2||!this.locked||!this.enabled||(t.preventDefault(),this.mouse[t.button]=!0,this.mousePressed[t.button]=!0)}),document.addEventListener("mouseup",t=>{t.button<0||t.button>2||(this.mouse[t.button]=!1)}),document.addEventListener("contextmenu",t=>{(this.locked||this.enabled)&&t.preventDefault()}),document.addEventListener("mousemove",t=>{this.locked&&(this.dx+=t.movementX||0,this.dy+=t.movementY||0)})}isDown(t){return this.keys.has(t)}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}consumeMouse(t){return this.mousePressed[t]?(this.mousePressed[t]=!1,!0):!1}consumeMouseDelta(){let t={x:this.dx,y:this.dy};return this.dx=0,this.dy=0,t}clear(){this.keys.clear(),this.pressed.clear(),this.mouse[0]=this.mouse[1]=this.mouse[2]=!1,this.mousePressed[0]=this.mousePressed[1]=this.mousePressed[2]=!1,this.dx=0,this.dy=0}endFrame(){this.pressed.clear(),this.mousePressed[0]=this.mousePressed[1]=this.mousePressed[2]=!1,this.dx=0,this.dy=0}}});var Cc,Fp=se(()=>{Cc=class{constructor(){this.ctx=null,this.master=null,this.compressor=null,this.delay=null,this.delaySend=null,this.noiseBuffer=null,this.muted=!1,this.ambient=null,this.heartTimer=0,this.ready=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-18,this.compressor.knee.value=24,this.compressor.ratio.value=5,this.compressor.attack.value=.003,this.compressor.release.value=.22,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.58,this.master.connect(this.compressor),this.compressor.connect(this.ctx.destination),this.delay=this.ctx.createDelay(1),this.delay.delayTime.value=.13;let e=this.ctx.createGain();e.gain.value=.22;let i=this.ctx.createGain();i.gain.value=.16,this.delay.connect(e),e.connect(this.delay),this.delay.connect(i),i.connect(this.master),this.delaySend=this.ctx.createGain(),this.delaySend.gain.value=1,this.delaySend.connect(this.delay),this.noiseBuffer=this.buildNoise(2),this.ready=!0,this.startAmbient()}buildNoise(t){let e=Math.floor(this.ctx.sampleRate*t),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let r=0;r<e;r++)n[r]=Math.random()*2-1;return i}get time(){return this.ctx?this.ctx.currentTime:0}makePan(t=0){let e=this.ctx.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e}noise({dur:t=.12,vol:e=.2,freq:i=900,q:n=1,type:r="bandpass",pan:o=0,when:a=0,attack:c=.002,send:l=0,rate:h=1}){if(!this.ready)return;let d=this.time+a,p=this.ctx.createBufferSource();p.buffer=this.noiseBuffer,p.playbackRate.value=h,p.loop=!0;let f=this.ctx.createBiquadFilter();f.type=r,f.frequency.value=i,f.Q.value=n;let u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,d),u.gain.linearRampToValueAtTime(e,d+c),u.gain.exponentialRampToValueAtTime(1e-4,d+t);let x=this.makePan(o);if(p.connect(f),f.connect(u),u.connect(x),x.connect(this.master),l>0){let g=this.ctx.createGain();g.gain.value=l,x.connect(g),g.connect(this.delaySend)}p.start(d),p.stop(d+t+.03)}tone({freq:t=220,endFreq:e=null,dur:i=.2,vol:n=.12,type:r="sine",pan:o=0,when:a=0,attack:c=.003,send:l=0}){if(!this.ready)return;let h=this.time+a,d=this.ctx.createOscillator(),p=this.ctx.createGain();d.type=r,d.frequency.setValueAtTime(t,h),e&&d.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+i),p.gain.setValueAtTime(1e-4,h),p.gain.linearRampToValueAtTime(n,h+c),p.gain.exponentialRampToValueAtTime(1e-4,h+i);let f=this.makePan(o);if(d.connect(p),p.connect(f),f.connect(this.master),l>0){let u=this.ctx.createGain();u.gain.value=l,f.connect(u),u.connect(this.delaySend)}d.start(h),d.stop(h+i+.03)}startAmbient(){if(!this.ready||this.ambient)return;let t=this.time,e=this.ctx.createGain();e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.14,t+3.5),e.connect(this.master);let i=this.ctx.createOscillator();i.type="sine",i.frequency.value=46;let n=this.ctx.createGain();n.gain.value=.075,i.connect(n),n.connect(e);let r=this.ctx.createOscillator();r.type="sine",r.frequency.value=69.1,r.detune.value=5;let o=this.ctx.createGain();o.gain.value=.026,r.connect(o),o.connect(e);let a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;let c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=240;let l=this.ctx.createGain();l.gain.value=.018,a.connect(c),c.connect(l),l.connect(e);let h=this.ctx.createOscillator();h.frequency.value=.065;let d=this.ctx.createGain();d.gain.value=.012,h.connect(d),d.connect(n.gain),i.start(t),r.start(t),a.start(t),h.start(t),this.ambient={bus:e,drone:i,fifth:r,air:a,lfo:h}}setMuted(t){this.muted=t,this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.time),this.master.gain.linearRampToValueAtTime(t?1e-4:.58,this.time+.08))}toggleMute(){return this.setMuted(!this.muted),this.muted}uiClick(){this.tone({freq:820,endFreq:540,dur:.045,vol:.025,type:"square"})}gunshot(t=!0,e=0,i=0){if(this.ready)if(t)this.noise({dur:.16,vol:.36,freq:1100,q:.6,type:"bandpass",send:.35,rate:1.6}),this.noise({dur:.055,vol:.22,freq:3100,q:1.5,type:"highpass",send:.18}),this.tone({freq:120,endFreq:42,dur:.17,vol:.28,type:"sine"}),this.tone({freq:330,endFreq:140,dur:.055,vol:.06,type:"triangle",send:.2}),this.noise({dur:.035,vol:.055,freq:2400,q:2,type:"bandpass",when:.055,pan:.25});else{let n=1/(1+i*.045);this.noise({dur:.19,vol:.3*n,freq:850,q:.55,type:"bandpass",pan:e,send:.55,rate:1.2}),this.tone({freq:90,endFreq:34,dur:.2,vol:.16*n,type:"sine",pan:e,send:.3}),this.noise({dur:.05,vol:.12*n,freq:2800,q:1.4,type:"highpass",pan:e})}}emptyClick(){this.noise({dur:.018,vol:.09,freq:4200,q:4,type:"bandpass"}),this.tone({freq:760,dur:.025,vol:.03,type:"square"})}reload(t){this.ready&&(t==="start"?this.noise({dur:.035,vol:.07,freq:1900,q:2.6,type:"bandpass"}):t==="drop"?(this.noise({dur:.04,vol:.08,freq:1100,q:2,type:"bandpass"}),this.tone({freq:260,endFreq:180,dur:.045,vol:.04,type:"square",when:.06})):t==="seat"?(this.noise({dur:.045,vol:.09,freq:2600,q:2.5,type:"bandpass"}),this.tone({freq:520,endFreq:700,dur:.04,vol:.035,type:"square",when:.06})):t==="return"&&this.noise({dur:.03,vol:.055,freq:3600,q:3,type:"bandpass"}))}hitmarker(t=!1){this.tone({freq:t?125:100,endFreq:t?54:62,dur:t?.13:.09,vol:t?.1:.07,type:"sine"}),this.noise({dur:t?.08:.055,vol:t?.065:.045,freq:t?440:310,q:.55,type:"lowpass"})}bodyImpact(){this.tone({freq:110,endFreq:65,dur:.12,vol:.11,type:"sine"}),this.noise({dur:.05,vol:.055,freq:500,q:.8,type:"lowpass"})}neutralized(){this.tone({freq:76,endFreq:34,dur:.36,vol:.14,type:"sine"}),this.noise({dur:.25,vol:.09,freq:230,q:.5,type:"lowpass",send:.12}),this.lowBreath({pitch:78,dur:.35,vol:.045})}whiz(t=0,e=1){if(!this.ready)return;let i=.11*e;this.noise({dur:.16,vol:i,freq:3300,q:.8,type:"highpass",pan:t,rate:1.3}),this.tone({freq:1700,endFreq:420,dur:.1,vol:i*.25,type:"sine",pan:t})}hurt(t=1){this.ready&&(this.tone({freq:92,endFreq:38,dur:.3,vol:.3,type:"sine"}),this.noise({dur:.28,vol:.16,freq:260,q:.5,type:"lowpass",send:.1}),this.lowBreath({pitch:t>=2?76:88,dur:t>=2?.48:.3,vol:.085,when:.025}),t>=2&&this.tone({freq:49,endFreq:35,dur:.75,vol:.13,type:"sine",when:.08}))}lowBreath({pitch:t=82,dur:e=.4,vol:i=.07,when:n=0}={}){if(!this.ready)return;let r=this.time+n,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(t,r),o.frequency.exponentialRampToValueAtTime(t*.72,r+e);let a=this.ctx.createBiquadFilter();a.type="lowpass",a.Q.value=.45,a.frequency.setValueAtTime(360,r),a.frequency.exponentialRampToValueAtTime(170,r+e);let c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(i,r+.025),c.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(c),c.connect(this.master),o.start(r),o.stop(r+e+.03),this.noise({dur:e,vol:i*.7,freq:300,q:.45,type:"lowpass",when:n,attack:.025,rate:.65})}heartbeat(t=1){this.ready&&(this.tone({freq:55,endFreq:38,dur:.16,vol:.12*t,type:"sine"}),this.tone({freq:48,endFreq:34,dur:.2,vol:.09*t,type:"sine",when:.18}))}footstep(t=1,e=0){this.noise({dur:.055,vol:Math.min(.055,.018+t*.005),freq:240+Math.random()*140,q:.8,type:"lowpass",pan:e})}jump(){this.noise({dur:.07,vol:.04,freq:360,q:.8,type:"lowpass"})}land(t=!1){this.noise({dur:t?.13:.075,vol:t?.11:.055,freq:210,q:.8,type:"lowpass"}),this.tone({freq:68,endFreq:42,dur:t?.18:.1,vol:t?.1:.04,type:"sine"})}enemyAlert(){this.ready&&(this.tone({freq:420,endFreq:300,dur:.12,vol:.035,type:"square",send:.5}),this.tone({freq:310,endFreq:210,dur:.16,vol:.03,type:"square",when:.09,send:.5}))}victory(){if(!this.ready)return;[110,164.8,220,329.6].forEach((e,i)=>{this.tone({freq:e,dur:2.4,vol:.055,type:"sine",when:i*.11,send:.5,attack:.03}),this.tone({freq:e*2.01,dur:1.8,vol:.014,type:"triangle",when:i*.11,send:.4})})}death(){this.ready&&(this.tone({freq:62,endFreq:26,dur:1.65,vol:.23,type:"sine",attack:.018,send:.15}),this.lowBreath({pitch:70,dur:.85,vol:.095}),this.noise({dur:.85,vol:.12,freq:190,q:.45,type:"lowpass",send:.15}),this.tone({freq:52,endFreq:30,dur:.42,vol:.12,type:"sine",when:.3,attack:.012}))}updateHeartbeat(t,e){!this.ready||e<1||(this.heartTimer-=t,this.heartTimer<=0&&(this.heartbeat(e>=2?1.45:.8),this.heartTimer=e>=2?.72:1.08))}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}}});var Pc,Xo,Np=se(()=>{we();Pc=class extends Qt{constructor(t=new Nt,e=new w,i=new Le,n=new w(1,1,1)){super();let r=[],o=[],a=[],c=new w,l=new Gt().getNormalMatrix(t.matrixWorld),h=new jt;h.makeRotationFromEuler(i),h.setPosition(e);let d=new jt;d.copy(h).invert(),p(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("uv",new Ft(a,2)),o.length>0&&this.setAttribute("normal",new Ft(o,3));function p(){let g=[],m=new w,y=new w,M=t.geometry,v=M.attributes.position,A=M.attributes.normal;if(M.index!==null){let S=M.index;for(let T=0;T<S.count;T++)m.fromBufferAttribute(v,S.getX(T)),A?(y.fromBufferAttribute(A,S.getX(T)),f(g,m,y)):f(g,m)}else{if(v===void 0)return;for(let S=0;S<v.count;S++)m.fromBufferAttribute(v,S),A?(y.fromBufferAttribute(A,S),f(g,m,y)):f(g,m)}g=u(g,c.set(1,0,0)),g=u(g,c.set(-1,0,0)),g=u(g,c.set(0,1,0)),g=u(g,c.set(0,-1,0)),g=u(g,c.set(0,0,1)),g=u(g,c.set(0,0,-1));for(let S=0;S<g.length;S++){let T=g[S];a.push(.5+T.position.x/n.x,.5+T.position.y/n.y),T.position.applyMatrix4(h),r.push(T.position.x,T.position.y,T.position.z),T.normal!==null&&o.push(T.normal.x,T.normal.y,T.normal.z)}}function f(g,m,y=null){m.applyMatrix4(t.matrixWorld),m.applyMatrix4(d),y?(y.applyNormalMatrix(l),g.push(new Xo(m.clone(),y.clone()))):g.push(new Xo(m.clone()))}function u(g,m){let y=[],M=.5*Math.abs(n.dot(m));for(let v=0;v<g.length;v+=3){let A=0,S,T,P,_,b=g[v+0].position.dot(m)-M,R=g[v+1].position.dot(m)-M,D=g[v+2].position.dot(m)-M,U=b>0,N=R>0,B=D>0;switch(A=(U?1:0)+(N?1:0)+(B?1:0),A){case 0:{y.push(g[v]),y.push(g[v+1]),y.push(g[v+2]);break}case 1:{if(U&&(S=g[v+1],T=g[v+2],P=x(g[v],S,m,M),_=x(g[v],T,m,M)),N){S=g[v],T=g[v+2],P=x(g[v+1],S,m,M),_=x(g[v+1],T,m,M),y.push(P),y.push(T.clone()),y.push(S.clone()),y.push(T.clone()),y.push(P.clone()),y.push(_);break}B&&(S=g[v],T=g[v+1],P=x(g[v+2],S,m,M),_=x(g[v+2],T,m,M)),y.push(S.clone()),y.push(T.clone()),y.push(P),y.push(_),y.push(P.clone()),y.push(T.clone());break}case 2:{U||(S=g[v].clone(),T=x(S,g[v+1],m,M),P=x(S,g[v+2],m,M),y.push(S),y.push(T),y.push(P)),N||(S=g[v+1].clone(),T=x(S,g[v+2],m,M),P=x(S,g[v],m,M),y.push(S),y.push(T),y.push(P)),B||(S=g[v+2].clone(),T=x(S,g[v],m,M),P=x(S,g[v+1],m,M),y.push(S),y.push(T),y.push(P));break}case 3:break}}return y}function x(g,m,y,M){let v=g.position.dot(y)-M,A=m.position.dot(y)-M,S=v/(v-A),T=new w(g.position.x+S*(m.position.x-g.position.x),g.position.y+S*(m.position.y-g.position.y),g.position.z+S*(m.position.z-g.position.z)),P=null;return g.normal!==null&&m.normal!==null&&(P=new w(g.normal.x+S*(m.normal.x-g.normal.x),g.normal.y+S*(m.normal.y-g.normal.y),g.normal.z+S*(m.normal.z-g.normal.z))),new Xo(T,P)}}},Xo=class{constructor(t,e=null){this.position=t,this.normal=e}clone(){let t=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(t,e)}}});function Bu(s,t){return new re({color:s,vertexColors:!0,transparent:!0,opacity:t,depthWrite:!1,blending:qe,side:Oe})}function kp(s){let e=new Uint8Array(4096);for(let n=0;n<32;n++)for(let r=0;r<32;r++){let o=Math.hypot((r+.5)/32*2-1,(n+.5)/32*2-1),a=Math.max(0,Math.min(1,(1-o)/.18)),c=s>0?Math.pow(Math.max(0,1-o),s):a*a*(3-2*a),l=(n*32+r)*4;e[l]=e[l+1]=e[l+2]=255,e[l+3]=Math.round(255*c)}let i=new Jn(e,32,32,ci);return i.colorSpace=ye,i.magFilter=ii,i.minFilter=Gi,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Yo(){return Op||(Op=kp(1.7))}function $_(){return zp||(zp=kp(0))}var Nu,Uu,Fu,ti,Bp,qo,Op,zp,Ic,Hp,Lc,Ou=se(()=>{we();Np();bc();Nu=new w(0,1,0),Uu=new w,Fu=new w,ti=new w,Bp=new ut,qo=class{constructor({material:t,minPixels:e=1.5,width:i=.008,core:n=.45}){this.minPixels=e,this.width=i,this.core=n,this.ends=new Float32Array(6);let r=new Float32Array(32);for(let o=0;o<2;o++)r.set([1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,0],o*16);this.geometry=new Qt,this.geometry.setAttribute("position",new Me(new Float32Array(24),3).setUsage(Er)),this.geometry.setAttribute("color",new Me(r,4)),this.geometry.setIndex([0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6]),this.mesh=new Nt(this.geometry,t),this.mesh.frustumCulled=!1,this.mesh.onBeforeRender=(o,a,c)=>this.face(c,o)}setEnds(t,e,i,n,r,o){let a=this.ends;a[0]=t,a[1]=e,a[2]=i,a[3]=n,a[4]=r,a[5]=o}face(t,e){let i=this.ends,n=this.geometry.attributes.position.array;Uu.set(i[3]-i[0],i[4]-i[1],i[5]-i[2]).normalize();let r=t.matrixWorld.elements;e.getDrawingBufferSize(Bp);let o=2/(t.projectionMatrix.elements[5]*Math.max(1,Bp.y));for(let a=0;a<2;a++){let c=i[a*3],l=i[a*3+1],h=i[a*3+2];Fu.set(r[12]-c,r[13]-l,r[14]-h);let d=Math.max(this.width*.5,this.minPixels*.5*o*Fu.length()),p=d*this.core;ti.crossVectors(Uu,Fu),ti.lengthSq()<1e-8&&ti.crossVectors(Uu,Nu),ti.lengthSq()<1e-8&&ti.set(1,0,0),ti.normalize();let f=a*12;n[f]=c-ti.x*d,n[f+1]=l-ti.y*d,n[f+2]=h-ti.z*d,n[f+3]=c-ti.x*p,n[f+4]=l-ti.y*p,n[f+5]=h-ti.z*p,n[f+6]=c+ti.x*p,n[f+7]=l+ti.y*p,n[f+8]=h+ti.z*p,n[f+9]=c+ti.x*d,n[f+10]=l+ti.y*d,n[f+11]=h+ti.z*d}this.geometry.attributes.position.needsUpdate=!0}dispose(){this.geometry.dispose()}};Op=null,zp=null;Ic=32,Hp=new w,Lc=class{constructor(t){this.scene=t,this.bulletHoles=[],this.maxBulletHoles=128,this.bulletHoleMesh=null,this.bulletHoleMaterial=null,this.tracers=[];for(let e=0;e<12;e++){let i=Bu(16777215,0),n=new qo({material:i,minPixels:1.4,width:.005,core:.5});n.mesh.renderOrder=6,n.mesh.visible=!1,t.add(n.mesh),this.tracers.push({ribbon:n,material:i,life:0,maxLife:0,opacity:0,active:!1})}this.nextTracer=0,this.points=[];for(let e=0;e<12;e++){let i=new Float32Array(Ic*3),n=new Qt;n.setAttribute("position",new Me(i,3).setUsage(Er));let r=new jn({map:Yo(),color:16777215,size:.035,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0}),o=new vs(n,r);o.frustumCulled=!1,o.visible=!1,t.add(o),this.points.push({points:o,geo:n,mat:r,positions:i,velocities:new Float32Array(Ic*3),count:0,life:0,maxLife:0,gravity:0,opacity:0,active:!1})}this.nextPoint=0,this.casingGeometry=new Un(.0056,.0056,.03,8),this.casings=[];for(let e=0;e<10;e++){let i=new be({color:13214282,metalness:.55,roughness:.36,emissive:2365958,transparent:!0}),n=new Nt(this.casingGeometry,i);n.visible=!1,t.add(n),this.casings.push({mesh:n,mat:i,velocity:new w,angular:new w,life:0,bounced:!1,active:!1})}this.nextCasing=0}tracer(t,e,i=15921384,n=.075,r=.6){let o=this.tracers[this.nextTracer];this.nextTracer=(this.nextTracer+1)%this.tracers.length,o.ribbon.setEnds(t.x,t.y,t.z,e.x,e.y,e.z),o.material.color.setHex(i),o.material.opacity=r,o.opacity=r,o.life=n,o.maxLife=n,o.active=!0,o.ribbon.mesh.visible=!0}enemyTracer(t,e,i=16726862){this.tracer(t,e,i,.1,.44)}takePointSlot(){let t=this.points[this.nextPoint];return this.nextPoint=(this.nextPoint+1)%this.points.length,t.active=!0,t.points.visible=!0,t}burst(t,{count:e=8,color:i=16777215,size:n=.035,speed:r=2.2,spread:o=1,gravity:a=8,life:c=.55,additive:l=!0}={}){let h=this.takePointSlot(),d=h.positions,p=h.velocities,f=Math.min(e,Ic);for(let u=0;u<f;u++){let x=(Math.random()-.5)*2,g=(Math.random()-.5)*2+.25,m=(Math.random()-.5)*2,y=r*(.35+Math.random()*.85)*o/Math.hypot(x,g,m);d[u*3]=t.x,d[u*3+1]=t.y,d[u*3+2]=t.z,p[u*3]=x*y,p[u*3+1]=g*y,p[u*3+2]=m*y}h.count=f,h.life=c,h.maxLife=c,h.gravity=a,h.opacity=.95,h.geo.setDrawRange(0,f),h.geo.attributes.position.needsUpdate=!0,h.mat.map=Yo(),h.mat.color.setHex(i),h.mat.size=n*1.3,h.mat.blending=l?qe:hn,h.mat.opacity=.95}impact(t,e=null){e?.object&&e.face&&this.bulletHole(e),this.burst(t,{count:7,color:16770500,size:.028,speed:2.8,gravity:12,life:.35}),this.burst(t,{count:3,color:10267574,size:.018,speed:1.1,gravity:3,life:.5})}buildBulletHoleTexture(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.clearRect(0,0,128,128);let i=e.createRadialGradient(64,64,9,64,64,44);i.addColorStop(0,"rgba(5,5,6,0.9)"),i.addColorStop(.45,"rgba(15,13,12,0.68)"),i.addColorStop(1,"rgba(15,13,12,0)"),e.fillStyle=i,e.fillRect(0,0,128,128),e.beginPath();for(let r=0;r<14;r++){let o=r/14*Math.PI*2,a=20+r*7%13,c=64+Math.cos(o)*a,l=64+Math.sin(o)*a;r===0?e.moveTo(c,l):e.lineTo(c,l)}e.closePath(),e.fillStyle="rgba(105,100,90,0.76)",e.fill(),e.strokeStyle="rgba(150,145,135,0.48)",e.lineWidth=1.5,e.stroke();for(let r=0;r<5;r++){let o=r*2.39+.3;e.beginPath(),e.moveTo(64+Math.cos(o)*24,64+Math.sin(o)*24),e.lineTo(64+Math.cos(o+.08)*37,64+Math.sin(o+.08)*37),e.lineTo(64+Math.cos(o+.03)*49,64+Math.sin(o+.03)*49),e.strokeStyle="rgba(12,11,10,0.7)",e.lineWidth=2,e.stroke()}e.beginPath(),e.ellipse(64,64,15,13,.3,0,Math.PI*2),e.fillStyle="#060607",e.fill();let n=new je(t);return n.colorSpace=ye,n}bulletHole(t){t.object.updateWorldMatrix(!0,!1);let e=t.face.normal.clone().applyNormalMatrix(new Gt().getNormalMatrix(t.object.matrixWorld)),i=new Ie().setFromUnitVectors(new w(0,0,1),e);i.multiply(new Ie().setFromAxisAngle(new w(0,0,1),Math.random()*Math.PI*2));let n=.14+Math.random()*.025,r=new Pc(t.object,t.point.clone().addScaledVector(e,.002),new Le().setFromQuaternion(i),new w(n,n,.018));if(!r.attributes.position.count){r.dispose();return}this.bulletHoles.push(r),this.bulletHoles.length>this.maxBulletHoles&&this.bulletHoles.shift().dispose();let o=Fs(this.bulletHoles);this.bulletHoleMaterial||(this.bulletHoleMaterial=new re({map:this.buildBulletHoleTexture(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.bulletHoleMesh?(this.bulletHoleMesh.geometry.dispose(),this.bulletHoleMesh.geometry=o):(this.bulletHoleMesh=new Nt(o,this.bulletHoleMaterial),this.bulletHoleMesh.name="bullet-holes",this.bulletHoleMesh.renderOrder=1,this.scene.add(this.bulletHoleMesh))}blood(t,e,i=!1){let n=e.clone().normalize(),r=t.clone().addScaledVector(n,-.05),o=this.takePointSlot(),a=o.positions,c=o.velocities,l=Math.min(i?26:12,Ic);for(let h=0;h<l;h++){let d=2.8+Math.random()*4.2,p=i?1.25:1;a[h*3]=r.x,a[h*3+1]=r.y,a[h*3+2]=r.z,c[h*3]=((Math.random()-.5)*2.2+n.x*d)*p,c[h*3+1]=(Math.random()*1.4+n.y*d)*p,c[h*3+2]=((Math.random()-.5)*2.2+n.z*d)*p}o.count=l,o.life=o.maxLife=i?1.1:.75,o.gravity=10,o.opacity=.92,o.geo.setDrawRange(0,l),o.geo.attributes.position.needsUpdate=!0,o.mat.map=$_(),o.mat.color.setHex(i?16720957:10360617),o.mat.size=i?.062:.04,o.mat.blending=hn,o.mat.opacity=.92,i&&this.burst(t,{count:10,color:16729692,size:.035,speed:3.5,gravity:9,life:.8})}casing(t,e){let i=this.casings[this.nextCasing];this.nextCasing=(this.nextCasing+1)%this.casings.length;let n=i.mesh;n.position.copy(t),n.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),n.visible=!0,i.mat.opacity=1,Hp.crossVectors(e,Nu).normalize(),i.velocity.set(0,0,0).addScaledVector(Hp,.8+Math.random()*.8).addScaledVector(Nu,.9+Math.random()*.7).addScaledVector(e,-.3),i.angular.set(Math.random()*9,Math.random()*9,Math.random()*9),i.life=1.2,i.bounced=!1,i.active=!0}clear(){this.bulletHoleMesh&&(this.scene.remove(this.bulletHoleMesh),this.bulletHoleMesh.geometry.dispose(),this.bulletHoleMesh=null);for(let t of this.bulletHoles)t.dispose();this.bulletHoles=[];for(let t of this.tracers)t.active=!1,t.ribbon.mesh.visible=!1;for(let t of this.points)t.active=!1,t.points.visible=!1;for(let t of this.casings)t.active=!1,t.mesh.visible=!1}update(t){for(let e of this.tracers)if(e.active){if(e.life-=t,e.life<=0){e.active=!1,e.ribbon.mesh.visible=!1;continue}e.material.opacity=e.opacity*Math.min(1,e.life/(e.maxLife*.65))}for(let e of this.points){if(!e.active)continue;if(e.life-=t,e.life<=0){e.active=!1,e.points.visible=!1;continue}e.mat.opacity=e.opacity*Math.min(1,e.life/(e.maxLife*.65));let i=e.positions,n=e.velocities;for(let r=0,o=e.count*3;r<o;r+=3)n[r+1]-=e.gravity*t,i[r]+=n[r]*t,i[r+1]+=n[r+1]*t,i[r+2]+=n[r+2]*t,i[r+1]<.02&&(i[r+1]=.02,n[r+1]*=-.18,n[r]*=.8,n[r+2]*=.8);e.geo.attributes.position.needsUpdate=!0}for(let e of this.casings){if(!e.active)continue;e.life-=t;let i=e.mesh;if(e.life<=0){e.active=!1,i.visible=!1;continue}let n=i.position;e.velocity.y-=9.8*t,n.addScaledVector(e.velocity,t),i.rotation.x+=e.angular.x*t,i.rotation.y+=e.angular.y*t,i.rotation.z+=e.angular.z*t,n.y<.03&&!e.bounced&&(n.y=.03,e.velocity.y*=-.36,e.velocity.x*=.55,e.velocity.z*=.55,e.angular.multiplyScalar(.55),e.bounced=!0),e.life<.4&&(e.mat.opacity=e.life/.4)}}}});var At,Dc,Vp=se(()=>{Du();At=s=>document.getElementById(s),Dc=class{constructor(){this.hud=At("hud"),this.menu=At("menu"),this.pause=At("pause"),this.pauseCopy=document.querySelector(".pause-panel .panel-copy"),this.end=At("end"),this.enemyCount=At("enemy-count"),this.conditionLines=At("condition-lines"),this.crosshair=At("crosshair"),this.weaponClearance=At("weapon-clearance"),this.weaponBlocked=!1,this.hitmarkerEl=At("hitmarker"),this.ammoCount=At("ammo-count"),this.bulletRack=At("bullet-rack"),this.weaponBlock=document.querySelector(".weapon-block"),this.reloadFill=At("reload-fill"),this.reloadTrack=At("reload-track"),this.upperFeed=At("upper-feed"),this.toastEl=At("toast"),this.introCard=At("intro-card"),this.damageFlash=At("damage-flash"),this.fade=At("fade"),this.lockHint=At("lock-hint"),this.startButton=At("start-button"),this.resumeButton=At("resume-button"),this.pauseRestartButton=At("pause-restart-button"),this.pauseMenuButton=At("pause-menu-button"),this.restartButton=At("restart-button"),this.endMenuButton=At("end-menu-button"),this.endTitle=At("end-title"),this.endKicker=At("end-kicker"),this.endCopy=At("end-copy"),this.statTime=At("stat-time"),this.statAccuracy=At("stat-accuracy"),this.statHeadshots=At("stat-headshots"),this.statKills=At("stat-kills"),this.menu=At("menu"),this.lastAmmo=-1,this.lastReloading=null,this.currentCondition=0,this.toastTimer=0,this.feedTimers=[],this.hitmarkerTimer=0,this.bullets=[];for(let t=0;t<12;t++){let e=document.createElement("span");e.className="bullet",this.bulletRack.appendChild(e),this.bullets.push(e)}}bind(t){this.startButton.addEventListener("click",()=>t.start());for(let e of this.menu.querySelectorAll("[data-map]"))e.addEventListener("click",()=>t.map(e.dataset.map));At("quality").addEventListener("change",e=>t.quality(e.target.value)),At("help-toggle").addEventListener("click",()=>At("help").showModal()),At("checkpoint-button").addEventListener("click",t.retry),At("next-button").addEventListener("click",t.next),this.resumeButton.addEventListener("click",()=>t.resume()),this.pauseRestartButton.addEventListener("click",()=>t.restart()),this.pauseMenuButton.addEventListener("click",()=>t.menu()),this.restartButton.addEventListener("click",()=>t.restart()),this.endMenuButton.addEventListener("click",()=>t.menu())}showMenu(){this.menu.classList.remove("hidden"),this.hud.classList.add("hidden"),this.pause.classList.add("hidden"),this.end.classList.add("hidden"),this.lockHint.classList.add("hidden"),document.body.classList.remove("wounded","critical"),this.setCondition(0),this.fade.classList.remove("visible")}startRun(){this.setWeaponBlocked(!1),this.menu.classList.add("hidden"),this.end.classList.add("hidden"),this.pause.classList.add("hidden"),this.hud.classList.remove("hidden"),this.lockHint.classList.add("hidden"),this.introCard.classList.remove("show"),this.clearFeed(),document.body.classList.remove("wounded","critical"),this.setCondition(0)}showPause(t="\u67AA\u58F0\u8FD8\u5728\u7B49\u4F60\u3002"){this.pauseCopy.textContent=t,this.pause.classList.remove("hidden"),this.lockHint.classList.add("hidden")}hidePause(){this.pause.classList.add("hidden")}showEnd({victory:t,reason:e,stats:i,retry:n,assisted:r,best:o,awards:a}){this.end.classList.remove("hidden","victory","death"),this.end.classList.add(t?"victory":"death"),this.endTitle.textContent=t?this.mission==="escape"?"EXTRACTED":"FLOOR CLEARED":"YOU WERE HIT",this.endKicker.textContent=t?"MISSION REPORT // COMPLETE":"MISSION REPORT // TERMINATED",this.endCopy.textContent=t?this.mission==="escape"?"\u5DF2\u62B5\u8FBE\u5B89\u5168\u51FA\u53E3\u3002\u4F60\u6D3B\u7740\u79BB\u5F00\u4E86\u9152\u5E97\u3002":"\u5185\u533A\u5DF2\u6E05\u7A7A\u3002\u4F60\u8FD8\u5728\u547C\u5438\u3002":e==="head"?"\u4E00\u67AA\u3002\u7ED3\u679C\u5DF2\u7ECF\u5199\u597D\u4E86\u3002":e==="body"?"\u4ED6\u4EEC\u6309\u987A\u5E8F\u5F00\u67AA\uFF1A\u8EAF\u5E72\uFF0C\u8EAF\u5E72\uFF0C\u7136\u540E\u5934\u90E8\u3002":"\u522B\u5728\u539F\u5730\u505C\u7559\u3002",t&&this.mission==="relay"&&(this.endTitle.textContent="SIGNAL SENT",this.endCopy.textContent="\u4E09\u5904\u4FE1\u53F7\u5DF2\u540C\u6B65\u3002\u4F60\u8D76\u5728\u5929\u4EAE\u524D\u79BB\u5F00\u4E86\u5929\u6587\u53F0\u3002"),t&&r?this.endCopy.textContent+=" \u68C0\u67E5\u70B9\u7EED\u5173\uFF0C\u672C\u5C40\u4E0D\u8BA1\u7EAA\u5F55\u3002":t&&o&&(this.endCopy.textContent+=" \u4E2A\u4EBA\u6700\u4F73 "+Br(o)),At("checkpoint-button").classList.toggle("hidden",t||!n);let c=Ns[Ns.indexOf(this.map)+1];At("next-button").classList.toggle("hidden",!t||!c),c&&(At("next-button").textContent="\u4E0B\u4E00\u7AE0 \xB7 "+Lu[c].title+" \u2192");let l=a.filter(h=>h.earned);At("awards").textContent=l.length?"\u25C6  "+l.map(h=>h.name).join("   /   "):"",this.statTime.textContent=i.time,this.statAccuracy.textContent=i.accuracy,this.statHeadshots.textContent=i.headshots,this.statKills.textContent=i.kills,this.fade.classList.remove("visible"),this.lockHint.classList.add("hidden")}hideEnd(){this.end.classList.add("hidden")}setFade(t){this.fade.classList.toggle("visible",t)}setLockHint(t){this.lockHint.classList.toggle("hidden",!t)}setIntro(){this.introCard.classList.remove("show"),this.introCard.offsetWidth,this.introCard.classList.add("show")}setEnemyCount(t){let e=String(Math.max(0,t)).padStart(2,"0");this.enemyCount.textContent!==e&&(this.enemyCount.textContent=e)}setMission(t,e){this.mission=t.objective,this.map=t.id;let i=Lu[this.map];for(let r of this.menu.querySelectorAll("[data-map]"))r.setAttribute("aria-pressed",String(r.dataset.map===this.map));At("mission-label").textContent="CASE "+i.code+" // "+i.english.toUpperCase(),At("mission-title").textContent=i.task,At("exit-guidance").classList.toggle("hidden",this.mission==="eliminate"),At("bearings").classList.toggle("hidden",this.mission!=="relay"),At("link-hint").classList.add("hidden"),At("case-label").textContent="CH. "+i.code+"   /   "+i.english.toUpperCase()+"    \u2014    "+i.time,At("case-name").textContent=i.title,At("case-mode").textContent=i.mode+"   /   "+e+" \u540D\u5B88\u536B",At("mission-tagline").textContent=i.objective+`
`+i.hint,At("challenges").replaceChildren();for(let r of Ac(this.map)){let o=document.createElement("span");o.className=r.unlocked?"earned":"",o.textContent=(r.unlocked?"\u25C6 ":"\u25C7 ")+r.name,At("challenges").appendChild(o)}let n=wc(this.map);At("record").textContent="\u4E2A\u4EBA\u6700\u4F73   "+(n?Br(n):"\u2013 \u2013 : \u2013 \u2013"),this.introCard.querySelector(".intro-kicker").textContent=i.english.toUpperCase()+" // "+e+" HOSTILES",this.introCard.querySelector(".intro-title").textContent=i.task,this.introCard.querySelector(".intro-sub").textContent=i.intro,this.setEnemyCount(e)}guidance(t,e,i){let n=At("run-clock"),r=Br(i);if(n.textContent!==r&&(n.textContent=r),this.mission==="escape"){this.setExitDistance(t.world.exitDistance(e.position));return}if(this.mission!=="relay")return;let o=t.completed.length,c=["\u540C\u6B65 A \u548C B","\u540C\u6B65\u53E6\u4E00\u7FFC","\u767B\u9876\u540C\u6B65 C","\u524D\u5F80\u5347\u964D\u68AF"][o]+"   /   "+o+" \xB7 3";At("mission-title").textContent!==c&&(At("mission-title").textContent=c,At("exit-guidance").textContent=o<3?"\u5149\u5708\u5185\u6309\u4F4F F \xB7 \u79BB\u5F00\u4FDD\u7559\u8FDB\u5EA6":"\u62B5\u8FBE\u9876\u5C42\u4E1C\u4FA7\u51FA\u53E3");for(let p=0;p<2;p++){let f=At("bearings").children[p],u=t.targets[p];if(f.hidden=!u,!u)continue;let{x,y:g,z:m}=e.position,y=u.position.x-x,M=u.position.z-m,v=Math.atan2(y,-M)+e.yaw,S="\u2191\u2197\u2192\u2198\u2193\u2199\u2190\u2196"[(Math.round(v*4/Math.PI)%8+8)%8]+" "+u.key+"  "+Math.round(Math.hypot(y,M))+"m"+(u.position.y>g+.44?" \u4E0A\u5C42":"");f.textContent!==S&&(f.textContent=S,f.dataset.key=u.key)}let l=At("link-hint"),h=t.near;if(l.classList.toggle("hidden",!h),!h)return;let d=h.key+"  /  "+(h.progress===1?"\u5DF2\u540C\u6B65":t.targets.includes(h)?"\u6309\u4F4F F \u540C\u6B65  "+Math.floor(h.progress*100)+"%":"\u8BF7\u5148\u540C\u6B65 A \u548C B");l.firstElementChild.textContent!==d&&(l.firstElementChild.textContent=d,l.lastElementChild.style.transform="scaleX("+h.progress+")")}setExitDistance(t){let e=`\u5B89\u5168\u51FA\u53E3 \xB7 \u7EA6 ${t} M`;At("exit-guidance").textContent!==e&&(At("exit-guidance").textContent=e)}setCondition(t){if(this.currentCondition!==t&&(this.currentCondition=t,document.body.classList.toggle("wounded",t>=1),document.body.classList.toggle("critical",t>=2),this.conditionLines.innerHTML="",t>=1)){let e=document.createElement("div");e.className="condition-tag",e.textContent=t>=2?"CRITICAL":"WOUNDED",this.conditionLines.appendChild(e);let i=document.createElement("div");i.className="condition-tag sub",i.textContent=t>=2?"BLEEDING OUT \xB7 MOVE":"BLEEDING \xB7 KEEP MOVING",this.conditionLines.appendChild(i)}}setAmmo(t,{reloading:e=!1,progress:i=0}={}){t!==this.lastAmmo&&(this.ammoCount.textContent=String(t).padStart(2,"0"),this.bullets.forEach((r,o)=>r.classList.toggle("spent",o<12-t)),this.weaponBlock.classList.toggle("empty",t===0),this.lastAmmo=t),e!==this.lastReloading&&(this.weaponBlock.classList.toggle("reloading",e),this.lastReloading=e);let n=e?Math.max(0,Math.min(1,i))*100:0;this.reloadFill.style.width=`${n.toFixed(1)}%`}setSpread(t){this.crosshair.style.setProperty("--gap",`${t.toFixed(1)}px`)}setWeaponBlocked(t){this.weaponBlocked!==t&&(this.weaponBlocked=t,this.crosshair.classList.toggle("obstructed",t),this.weaponClearance.classList.toggle("hidden",!t))}setAimTarget(t){this.crosshair.classList.toggle("on-target",t==="head")}hitmarker(t=!1,e=!1){let i=this.hitmarkerEl;i.classList.remove("show","head"),i.offsetWidth,t&&i.classList.add("head"),e&&i.classList.add("head"),i.classList.add("show"),clearTimeout(this.hitmarkerTimer),this.hitmarkerTimer=setTimeout(()=>i.classList.remove("show"),300)}damage(t=1){let e=this.damageFlash;e.classList.remove("hit","critical"),e.offsetWidth,e.classList.add(t>=2?"critical":"hit")}feed(t,e=""){let i=document.createElement("div");for(i.className=`feed-item ${e}`,i.textContent=t,this.upperFeed.appendChild(i);this.upperFeed.children.length>4;)this.upperFeed.firstElementChild.remove();let n=setTimeout(()=>{this.feedTimers=this.feedTimers.filter(r=>r!==n),i.classList.add("fade-out"),setTimeout(()=>i.remove(),380)},2300);this.feedTimers.push(n)}clearFeed(){for(let t of this.feedTimers)clearTimeout(t);this.feedTimers=[],this.upperFeed.replaceChildren()}toast(t,e=1700){this.toastEl.textContent=t,this.toastEl.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toastEl.classList.remove("show"),e)}reset(){this.lastAmmo=-1,this.lastReloading=null,this.currentCondition=-1,this.setCondition(0),this.setAmmo(12),this.clearFeed(),this.upperFeed.replaceChildren(),this.crosshair.classList.remove("on-target"),this.hitmarkerEl.classList.remove("show","head"),this.toastEl.classList.remove("show"),this.lockHint.classList.add("hidden")}}});function Gp(s,t){let e=new pe;e.form([[-1,.159,.15],[-.44,.131,.135],[-.21,.118,.113],[-.14,.123,.122],[-.055,.094,.09],[0,.076,.072]],1911355,6583175),e.form([[-.17,.127,.13],[-.122,.123,.126]],1054245,14330214);for(let n of[-1,1])e.line([[n*.04,-.22,.055],[n*.047,-.47,.062],[n*.05,-1,.074]],8951457),e.line([[n*.05,-.31,-.04],[n*.059,-.52,-.035],[n*.075,-1,-.03]],8951457);let i=e.mount(s,t,{shadow:!1,opacity:.53,order:21});return i.visible=!1,i}var rs,J_,Wp,Xp,qp,j_,Uc,Yp=se(()=>{we();On();({smoothstep:rs,clamp:J_}=oe),Wp=.21,Xp=.728,qp=[[Wp,"drop"],[Xp,"seat"],[.914,"return"]],j_=new w(0,-1,0);Uc=class{constructor(t,e,i){this.hand=e,this.old=i,this.fresh=i.clone(),this.fresh.name="incoming-magazine",t.add(this.fresh),this.left=Gp(t,"left-sleeve"),this.right=Gp(t,"right-sleeve"),this.position=new w,this.rotation=new Le,this.inv=new jt,this.delta=new w,this.reset()}reset(){this.old.visible=!0,this.old.position.set(0,0,0),this.old.rotation.set(0,0,0),this.hand.position.set(0,0,0),this.hand.rotation.set(0,0,0),this.left.visible=this.right.visible=this.fresh.visible=!1,this.active=!1}sample(t,e,i){this.active=!0;let n=rs(t,0,.226)*(1-rs(t,.808,1)),r=Math.sin(Math.PI*rs(t,0,.166)),o=Math.sin(Math.PI*rs(t,.695,.795));this.position.copy(e),this.position.x-=.066*n+.013*o,this.position.y+=.208*n-.041*r+.018*o,this.position.z+=.042*n+.014*r,this.rotation.copy(i),this.rotation.x+=.181*n-.12*r+.038*o,this.rotation.y+=.19*n,this.rotation.z-=.89*n+.043*o;let a=J_((t-Wp)/.32,0,1),c=a*a;this.old.visible=a<1,this.old.position.set(-.14*a+.32*c,-.62*a-.54*c,-.095*a),this.old.rotation.set(-.61*c,.44*c,-.5*c);let l=1-rs(t,.363,.588),h=1-rs(t,.585,Xp),d=.263*h+1.04*l;this.fresh.visible=t>=.363,this.fresh.position.set(-.115*l,-d,.052*h+.16*l),this.fresh.rotation.set(.18*l,-.24*l,-.25*l);let p=rs(t,.033,.329),f=rs(t,.765,.955),u=p*(1-f),x=Math.sin(Math.PI*f);this.hand.position.set(u*(.036+this.fresh.position.x)-.072*x-.124*Math.sin(Math.PI*p),u*(-.158-d)-.04*x,u*(.045+this.fresh.position.z)+.058*x),this.hand.rotation.set(.12*u,-.13*u-.34*x,-.19*u-.25*x)}sleeves(t){t.updateMatrix(),this.inv.copy(t.matrix).invert();let e=(i,n,r,o)=>{i.visible=!0,this.delta.set(n,r,o).applyMatrix4(this.inv).sub(i.position),i.scale.y=this.delta.length(),i.quaternion.setFromUnitVectors(j_,this.delta.normalize())};this.left.position.set(-.064,-.128,.038).applyQuaternion(this.hand.quaternion).add(this.hand.position),this.right.position.set(.02,-.32,.155),e(this.left,-.31,-.56,-.18),e(this.right,.39,-.56,-.165)}}});var ce,me,Ne,$t,Pe,Bs,Os,zs,Ke,Zp,Kp,rn,$p,Fc,Jp,jp,Zo,Q_,Qp=se(()=>{we();ce={c:null,u:[new w,new w,new w],e:[]},me={c:null,u:[new w,new w,new w],e:[]},Ne=[[],[],[]],$t=[[],[],[]],Pe=[],Bs=new w,Os=new w,zs=new w,Ke=new w,Zp=new w,Kp=new w,rn=new Gt,$p=new yi,Fc=new jt,Jp=new jt,jp=new ji,Zo=class{constructor(t=new w,e=new w,i=new Gt){this.center=t,this.halfSize=e,this.rotation=i}set(t,e,i){return this.center=t,this.halfSize=e,this.rotation=i,this}copy(t){return this.center.copy(t.center),this.halfSize.copy(t.halfSize),this.rotation.copy(t.rotation),this}clone(){return new this.constructor().copy(this)}getSize(t){return t.copy(this.halfSize).multiplyScalar(2)}clampPoint(t,e){let i=this.halfSize;Ke.subVectors(t,this.center),this.rotation.extractBasis(Bs,Os,zs),e.copy(this.center);let n=oe.clamp(Ke.dot(Bs),-i.x,i.x);e.add(Bs.multiplyScalar(n));let r=oe.clamp(Ke.dot(Os),-i.y,i.y);e.add(Os.multiplyScalar(r));let o=oe.clamp(Ke.dot(zs),-i.z,i.z);return e.add(zs.multiplyScalar(o)),e}containsPoint(t){return Ke.subVectors(t,this.center),this.rotation.extractBasis(Bs,Os,zs),Math.abs(Ke.dot(Bs))<=this.halfSize.x&&Math.abs(Ke.dot(Os))<=this.halfSize.y&&Math.abs(Ke.dot(zs))<=this.halfSize.z}intersectsBox3(t){return this.intersectsOBB(Q_.fromBox3(t))}intersectsSphere(t){return this.clampPoint(t.center,Kp),Kp.distanceToSquared(t.center)<=t.radius*t.radius}intersectsOBB(t,e=Number.EPSILON){ce.c=this.center,ce.e[0]=this.halfSize.x,ce.e[1]=this.halfSize.y,ce.e[2]=this.halfSize.z,this.rotation.extractBasis(ce.u[0],ce.u[1],ce.u[2]),me.c=t.center,me.e[0]=t.halfSize.x,me.e[1]=t.halfSize.y,me.e[2]=t.halfSize.z,t.rotation.extractBasis(me.u[0],me.u[1],me.u[2]);for(let r=0;r<3;r++)for(let o=0;o<3;o++)Ne[r][o]=ce.u[r].dot(me.u[o]);Ke.subVectors(me.c,ce.c),Pe[0]=Ke.dot(ce.u[0]),Pe[1]=Ke.dot(ce.u[1]),Pe[2]=Ke.dot(ce.u[2]);for(let r=0;r<3;r++)for(let o=0;o<3;o++)$t[r][o]=Math.abs(Ne[r][o])+e;let i,n;for(let r=0;r<3;r++)if(i=ce.e[r],n=me.e[0]*$t[r][0]+me.e[1]*$t[r][1]+me.e[2]*$t[r][2],Math.abs(Pe[r])>i+n)return!1;for(let r=0;r<3;r++)if(i=ce.e[0]*$t[0][r]+ce.e[1]*$t[1][r]+ce.e[2]*$t[2][r],n=me.e[r],Math.abs(Pe[0]*Ne[0][r]+Pe[1]*Ne[1][r]+Pe[2]*Ne[2][r])>i+n)return!1;return i=ce.e[1]*$t[2][0]+ce.e[2]*$t[1][0],n=me.e[1]*$t[0][2]+me.e[2]*$t[0][1],!(Math.abs(Pe[2]*Ne[1][0]-Pe[1]*Ne[2][0])>i+n||(i=ce.e[1]*$t[2][1]+ce.e[2]*$t[1][1],n=me.e[0]*$t[0][2]+me.e[2]*$t[0][0],Math.abs(Pe[2]*Ne[1][1]-Pe[1]*Ne[2][1])>i+n)||(i=ce.e[1]*$t[2][2]+ce.e[2]*$t[1][2],n=me.e[0]*$t[0][1]+me.e[1]*$t[0][0],Math.abs(Pe[2]*Ne[1][2]-Pe[1]*Ne[2][2])>i+n)||(i=ce.e[0]*$t[2][0]+ce.e[2]*$t[0][0],n=me.e[1]*$t[1][2]+me.e[2]*$t[1][1],Math.abs(Pe[0]*Ne[2][0]-Pe[2]*Ne[0][0])>i+n)||(i=ce.e[0]*$t[2][1]+ce.e[2]*$t[0][1],n=me.e[0]*$t[1][2]+me.e[2]*$t[1][0],Math.abs(Pe[0]*Ne[2][1]-Pe[2]*Ne[0][1])>i+n)||(i=ce.e[0]*$t[2][2]+ce.e[2]*$t[0][2],n=me.e[0]*$t[1][1]+me.e[1]*$t[1][0],Math.abs(Pe[0]*Ne[2][2]-Pe[2]*Ne[0][2])>i+n)||(i=ce.e[0]*$t[1][0]+ce.e[1]*$t[0][0],n=me.e[1]*$t[2][2]+me.e[2]*$t[2][1],Math.abs(Pe[1]*Ne[0][0]-Pe[0]*Ne[1][0])>i+n)||(i=ce.e[0]*$t[1][1]+ce.e[1]*$t[0][1],n=me.e[0]*$t[2][2]+me.e[2]*$t[2][0],Math.abs(Pe[1]*Ne[0][1]-Pe[0]*Ne[1][1])>i+n)||(i=ce.e[0]*$t[1][2]+ce.e[1]*$t[0][2],n=me.e[0]*$t[2][1]+me.e[1]*$t[2][0],Math.abs(Pe[1]*Ne[0][2]-Pe[0]*Ne[1][2])>i+n))}intersectsPlane(t){this.rotation.extractBasis(Bs,Os,zs);let e=this.halfSize.x*Math.abs(t.normal.dot(Bs))+this.halfSize.y*Math.abs(t.normal.dot(Os))+this.halfSize.z*Math.abs(t.normal.dot(zs)),i=t.normal.dot(this.center)-t.constant;return Math.abs(i)<=e}intersectRay(t,e){return this.getSize(Zp),$p.setFromCenterAndSize(Ke.set(0,0,0),Zp),Fc.setFromMatrix3(this.rotation),Fc.setPosition(this.center),Jp.copy(Fc).invert(),jp.copy(t).applyMatrix4(Jp),jp.intersectBox($p,e)?e.applyMatrix4(Fc):null}intersectsRay(t){return this.intersectRay(t,Ke)!==null}fromBox3(t){return t.getCenter(this.center),t.getSize(this.halfSize).multiplyScalar(.5),this.rotation.identity(),this}equals(t){return t.center.equals(this.center)&&t.halfSize.equals(this.halfSize)&&t.rotation.equals(this.rotation)}applyMatrix4(t){let e=t.elements,i=Ke.set(e[0],e[1],e[2]).length(),n=Ke.set(e[4],e[5],e[6]).length(),r=Ke.set(e[8],e[9],e[10]).length();t.determinant()<0&&(i=-i),rn.setFromMatrix4(t);let a=1/i,c=1/n,l=1/r;return rn.elements[0]*=a,rn.elements[1]*=a,rn.elements[2]*=a,rn.elements[3]*=c,rn.elements[4]*=c,rn.elements[5]*=c,rn.elements[6]*=l,rn.elements[7]*=l,rn.elements[8]*=l,this.rotation.multiply(rn),this.halfSize.x*=i,this.halfSize.y*=n,this.halfSize.z*=r,Ke.setFromMatrixPosition(t),this.center.add(Ke),this}},Q_=new Zo});function Or(s,t,e,i){if(t.updateWorldMatrix(!0,!1),tm.copy(t.userData.muzzle).applyMatrix4(t.matrixWorld),ss(s,i,tm.clone().sub(i),.025)<.999)return!0;for(let[n,r]of e){vn.center.set(0,0,0),vn.halfSize.copy(r).addScalar(.006),vn.rotation.identity(),vn.applyMatrix4(t.matrixWorld),vn.center.copy(n).applyMatrix4(t.matrixWorld),Mn.copy(vn.halfSize);let o=vn.rotation.elements;Ko.min.set(Math.abs(o[0])*Mn.x+Math.abs(o[3])*Mn.y+Math.abs(o[6])*Mn.z,Math.abs(o[1])*Mn.x+Math.abs(o[4])*Mn.y+Math.abs(o[7])*Mn.z,Math.abs(o[2])*Mn.x+Math.abs(o[5])*Mn.y+Math.abs(o[8])*Mn.z),Ko.max.copy(vn.center).add(Ko.min),Ko.min.negate().add(vn.center);for(let a of s.colliders)if(Nc.min.set(a.minX,a.minY,a.minZ),Nc.max.set(a.maxX,a.maxY,a.maxZ),Ko.intersectsBox(Nc)&&vn.intersectsBox3(Nc))return!0}return!1}function em(s,t,e,i,n,r,o,a=0,c=0){t.rotation.copy(r);let l=f=>t.position.lerpVectors(n,o,f),h=a*Math.exp(-12*c);if(l(h),!Or(s,t,e,i))return{clear:!0,amount:h};let d=h,p=null;for(let f=1;f<=8;f++){let u=h+(1-h)*f/8;if(l(u),!Or(s,t,e,i)){p=u;break}d=u}if(p===null)return{clear:!1,amount:0};for(let f=0;f<5;f++){let u=(d+p)/2;l(u),Or(s,t,e,i)?d=u:p=u}return h=p,l(h),{clear:!0,amount:h}}function Bc(s,t,e,i,n,r,o,a,c=0,l=0){let h=new Ie().setFromEuler(r),d=new Ie().setFromEuler(a),p=u=>{t.position.lerpVectors(n,o,u),t.quaternion.slerpQuaternions(h,d,u)},f=Math.max(0,c*Math.exp(-10*l));if(p(f),Or(s,t,e,i)){let u=f,x=null;for(let g=1;g<=12;g++){let m=f+(1-f)*g/12;if(p(m),!Or(s,t,e,i)){x=m;break}u=m}if(x===null)return p(1),{amount:1,hidden:!0};for(let g=0;g<5;g++){let m=(u+x)/2;p(m),Or(s,t,e,i)?u=m:x=m}f=x,p(f)}return{amount:f,hidden:!1}}var pi,zu,Hu,vn,Nc,Ko,Mn,tm,ku=se(()=>{we();Qp();Wo();pi=(s,t,e)=>new w(s,t,e),zu=[[pi(0,.05,-.105),pi(.054,.055,.27)],[pi(0,.15,.052),pi(.047,.056,.026)],[pi(0,-.048,-.02),pi(.047,.055,.135)],[pi(0,-.164,.065),pi(.052,.111,.094)]],Hu=zu.concat([[pi(.015,-.155,.065),pi(.058,.071,.087)],[pi(-.052,-.09,-.02),pi(.055,.052,.077)],[pi(.02,-.31,.12),pi(.052,.107,.107)]]),vn=new Zo,Nc=new yi,Ko=new yi,Mn=pi(0,0,0),tm=pi(0,0,0)});function im(s){let t=new pe,e=new pe;t.form([[-.4,.086,.081,.18,.02],[-.315,.088,.082,.151,.02],[-.304,.084,.085,.146,.02],[-.294,.093,.09,.144,.02],[-.251,.087,.084,.13,.02]],2239291,Ai),t.form([[-.265,.094,.092,.136,.02],[-.225,.096,.087,.122,.02]],kn,Vu),t.form([[-.228,.091,.083,.12,.02],[-.192,.102,.088,.099,.016],[-.13,.106,.08,.084,.013],[-.095,.095,.067,.079,.011],[-.081,.076,.057,.077,.01]],kn,Ai),t.face([[-.022,-.195,.147],[.048,-.195,.147],[.056,-.212,.157],[.048,-.221,.162],[-.016,-.221,.162],[-.026,-.211,.157]],zr,Ai);for(let n=0;n<4;n++){let r=-.024+n*.023;t.form([[-.185,.019,.021,.13,r],[-.15,.021,.025,.119,r],[-.118+n*.004,.016,.023,.106,r]],zr,Ai),t.line([[r,-.177,.142],[r,-.146,.132],[r,-.13,.126]],10596284)}t.line(de(.014,-.208,.159,.0095),Vu);for(let n=0;n<12;n++){let r=-.014+n*.006;t.line([[r,-.237,.171],[r+.003,-.237,.171]],Ai)}for(let n=0;n<3;n++){let r=-.149-n*.025,o=-.003+n*.005;t.bar([.052,r,.058],[.048,r,o+.005],.027,.023,kn,Ai),t.bar([.049,r,o+.005],[-.04,r,o],.026,.023,kn,Ai)}t.bar([.043,-.09,.066],[.044,-.077,-.037],.02,.025,zr,Ai),t.bar([.044,-.077,-.037],[.013,-.087,-.065],.02,.023,kn),t.bar([-.027,-.109,.108],[-.047,-.067,.064],.026,.033,kn,Ai),t.bar([-.047,-.067,.064],[-.047,-.067,.017],.022,.022,zr),e.form([[-.144,.036,.047,.033,-.064],[-.112,.044,.066,.024,-.061],[-.066,.04,.057,.016,-.06],[-.047,.027,.049,.012,-.057]],kn,Ai);for(let n=0;n<4;n++){let r=-.069-n*.021,o=-.077-Math.sin(n*1.05)*.016;e.bar([-.064,r,.012],[-.063,r,-.04],.031,.019,zr,Ai),e.bar([-.063,r,-.04],[-.049,r,o],.024,.018,kn,Ai),e.line([[-.08,r,.006],[-.08,r,-.024],[-.078,r,-.032]],n===0?Vu:Ai)}e.bar([-.065,-.073,.046],[-.054,-.047,-.014],.025,.024,zr,Ai),e.bar([-.054,-.047,-.014],[-.05,-.05,-.059],.021,.02,kn);let i={shadow:!1,rough:.89,metal:.03,opacity:.49,order:21};return t.mount(s,"right-hand",i),e.mount(s,"left-hand",i)}var kn,zr,Ai,Vu,nm=se(()=>{On();kn=1383463,zr=3621968,Ai=7898771,Vu=14726261});function $e(s,t,e,i){return s+(t-s)*(1-Math.exp(-e*i))}function tv(){let s=document.createElement("canvas");s.width=128,s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"rgba(255,255,245,1)"),e.addColorStop(.16,"rgba(255,236,190,0.95)"),e.addColorStop(.42,"rgba(255,146,72,0.42)"),e.addColorStop(1,"rgba(255,80,30,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let i=new je(s);return i.colorSpace=ye,i}function ev(){let s=new Xt;s.name="sidearm-viewmodel";let t=Ir({closeUp:!0,animated:!0});s.add(t);let e=t.userData.slide;t.traverse(a=>{a.isMesh&&(a.castShadow=!1),(a.isMesh||a.isLineSegments)&&(a.renderOrder=a.isLineSegments?21:20)});let i=new Uc(s,im(s),t.userData.magazine),n=new Ui({map:tv(),color:16770746,transparent:!0,opacity:0,blending:qe,depthWrite:!1,depthTest:!1,toneMapped:!1}),r=new Vi(n);r.position.copy(t.userData.muzzle),r.scale.setScalar(.44),r.renderOrder=30,r.visible=!1,s.add(r);let o=new wi(16764818,0,5,2);return o.position.copy(t.userData.muzzle),s.add(o),s.userData={reload:i,slide:e,flash:r,flashMat:n,flashLight:o,slideBaseZ:e.position.z,muzzle:t.userData.muzzle,ejection:t.userData.ejection},s}var Xi,Oc,sm=se(()=>{Yp();we();Wo();pc();ku();nm();Xi=(s,t,e)=>new w(s,t,e);Oc=class{constructor({camera:t,scene:e,world:i,input:n,audio:r,effects:o,ui:a,callbacks:c}){this.camera=t,this.scene=e,this.world=i,this.input=n,this.audio=r,this.effects=o,this.ui=a,this.callbacks=c,this.game=null,this.position=this.world.spawn.clone(),this.velocity=new w,this.radius=.34,this.standHeight=1.8,this.crouchHeight=1.24,this.height=this.standHeight,this.eyeStand=1.66,this.eyeCrouch=1.02,this.eyeHeight=this.eyeStand,this.stepHeight=.44,this.gravity=23,this.yaw=0,this.pitch=0,this.roll=0,this.lean=0,this.leanOffset=new w,this.peekAmount=0,this.grounded=!0,this.crouching=!1,this.sprinting=!1,this.aiming=!1,this.adsT=0,this.dead=!1,this.deathTimer=0,this.deathCause="",this.strafe=0,this.deathRoll=0,this.horizontalSpeed=0,this.bodyHits=0,this.woundLevel=0,this.wounded=!1,this.shake=0,this.landingDip=0,this.bobTime=0,this.stepTimer=0,this.time=0,this.ammo=12,this.magSize=12,this.reloading=!1,this.reloadTimer=0,this.reloadDuration=1.28,this.fireCooldown=0,this.fireRate=.17,this.recoil=0,this.recoilYaw=0,this.flashTimer=0,this.weaponKick=0,this.lookSwayX=0,this.lookSwayY=0,this.aimPart=null,this.aimCheck=0,this.crosshairSpread=.008,this.shotsFired=0,this.lastDamageSource=null,this.raycaster=new es,this.raycaster.far=130,this.aimRaycaster=new es,this.aimRaycaster.far=130,this.weapon=this.buildWeapon(),this.weapon.scale.setScalar(.66),this.camera.add(this.weapon),this.camera.rotation.order="YXZ",this.weapon.visible=!1,this.weaponHome=Xi(.235,-.205,-.58),this.weaponAds=Xi(0,-.098,-.455),this.weapon.position.copy(this.weaponHome),this.weaponReadyPosition=this.weapon.position.clone(),this.weaponReadyRotation=this.weapon.rotation.clone(),this.weaponRetraction=0,this.weaponCompression=0,this.weaponObstructed=!1,this.weaponEnabled=!1,this.updateCamera(0)}buildWeapon(){return ev()}setWeaponVisible(t){this.weaponEnabled=t,this.weapon.visible=t}reset(t,e=0){this.position.copy(t),this.position.y=t.y||0,this.velocity.set(0,0,0),this.yaw=e,this.pitch=0,this.roll=0,this.lean=this.peekAmount=0,this.leanOffset.set(0,0,0),this.grounded=!0,this.crouching=!1,this.sprinting=!1,this.aiming=!1,this.adsT=0,this.dead=!1,this.deathTimer=0,this.deathCause="",this.strafe=0,this.deathRoll=0,this.horizontalSpeed=0,this.bodyHits=0,this.woundLevel=0,this.wounded=!1,this.shake=0,this.landingDip=0,this.bobTime=0,this.ammo=this.magSize,this.reloading=!1,this.reloadTimer=0,this.fireCooldown=0,this.recoil=0,this.recoilYaw=0,this.flashTimer=0,this.weaponKick=0,this.lookSwayX=0,this.lookSwayY=0,this.aimPart=null,this.aimCheck=0,this.crosshairSpread=.008,this.shotsFired=0,this.height=this.standHeight,this.eyeHeight=this.eyeStand,this.camera.fov=78,this.camera.updateProjectionMatrix(),this.camera.rotation.set(0,e,0),this.weapon.position.copy(this.weaponHome),this.weapon.rotation.set(.012,.18,.006),this.weapon.scale.setScalar(.66),this.weapon.visible=this.weaponEnabled=!0,this.weaponRetraction=0,this.weaponCompression=0,this.weaponObstructed=!1,this.weaponReadyPosition.copy(this.weapon.position),this.weaponReadyRotation.copy(this.weapon.rotation),this.weapon.userData.slide.position.z=this.weapon.userData.slideBaseZ,this.weapon.userData.reload.reset(),this.weapon.userData.flashMat.opacity=0,this.weapon.userData.flash.visible=!1,this.weapon.userData.flashLight.intensity=0,this.updateCamera(0),this.ui.setAmmo(this.ammo),this.ui.setCondition(0),this.ui.setWeaponBlocked(!1)}start(){this.setWeaponVisible(!0),this.updateCamera(0)}getEyePosition(t=new w){return t.copy(this.position).add(Xi(0,this.eyeHeight,0)).add(this.leanOffset)}getChestPoint(t=new w){return t.copy(this.position).add(Xi(0,this.height*.64,0)).addScaledVector(this.leanOffset,.45)}getHeadSphere(t=new _i){return this.getEyePosition(t.center),t.radius=.17,t}getBodySphere(t=new _i){return t.center.set(this.position.x,this.position.y+this.height*.57,this.position.z),t.center.addScaledVector(this.leanOffset,.4),t.radius=.36,t}getAimRay(){let t=new w,e=new w;return this.camera.getWorldPosition(t),this.camera.getWorldDirection(e),{origin:t,dir:e}}updateCamera(t){let e=this.dead?0:(this.grounded?Math.min(1,this.horizontalSpeed/5.5):0)*(this.aiming?.22:1),i=Math.sin(this.bobTime*2)*.025*e,n=Math.cos(this.bobTime)*.014*e,r=this.woundLevel>=2?Math.sin(this.time*2.3)*.012:this.woundLevel>=1?Math.sin(this.time*1.7)*.005:0,o=this.shake*(Math.random()-.5)*.03,a=this.shake*(Math.random()-.5)*.03,c=this.shake*(Math.random()-.5)*.035;this.getEyePosition(this.camera.position);let l=Xi(n+o,i+this.landingDip+a,0);this.camera.position.addScaledVector(l,ss(this.world,this.camera.position,l,.17)),this.roll=-this.peekAmount*.16+(this.sprinting?-this.strafe*.012:0)+r+c+this.deathRoll,this.camera.rotation.set(this.pitch+r*.7,this.yaw,this.roll),this.camera.updateMatrixWorld(!0)}updatePeek(t){let e=this.dead||this.sprinting?0:Number(this.input.isDown("KeyE"))-Number(this.input.isDown("KeyQ"));this.lean=$e(this.lean,e,12,t);let i=this.position.clone().add(Xi(0,this.eyeHeight,0)),n=Xi(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.leanOffset.copy(Pp(this.world,i,n,this.lean)),this.peekAmount=this.leanOffset.dot(n)/.52}update(t){if(this.time+=t,this.dead){this.updateDeath(t);return}this.fireCooldown=Math.max(0,this.fireCooldown-t),this.flashTimer=Math.max(0,this.flashTimer-t),this.recoil=$e(this.recoil,0,17,t),this.recoilYaw=$e(this.recoilYaw,0,15,t),this.weaponKick=$e(this.weaponKick,0,14,t),this.shake=Math.max(0,this.shake-t*3.8),this.landingDip=$e(this.landingDip,0,8,t);let e=this.input.consumeMouseDelta(),i=(this.aiming?.00155:.00225)*(this.woundLevel>=2?.86:1);this.yaw-=Math.max(-120,Math.min(120,e.x))*i,this.pitch-=Math.max(-120,Math.min(120,e.y))*i,this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch)),this.lookSwayX=$e(this.lookSwayX,Math.max(-1,Math.min(1,e.x/25)),10,t),this.lookSwayY=$e(this.lookSwayY,Math.max(-1,Math.min(1,e.y/25)),10,t);let n=(this.input.isDown("KeyW")?1:0)-(this.input.isDown("KeyS")?1:0),r=(this.input.isDown("KeyD")?1:0)-(this.input.isDown("KeyA")?1:0);this.strafe=r;let o=n!==0||r!==0;this.crouching=this.input.isDown("KeyC")||this.input.isDown("ControlLeft")||this.input.isDown("ControlRight");let a=this.input.mouse[2]&&!this.reloading&&!this.sprinting;this.adsT=$e(this.adsT,a?1:0,13,t),this.aiming=this.adsT>.5;let c=this.input.isDown("ShiftLeft")&&n>0&&!this.crouching&&!this.input.mouse[2];this.sprinting=c&&!this.reloading&&!this.input.mouse[0],this.sprinting&&(this.adsT=$e(this.adsT,0,16,t));let l=this.crouching?this.crouchHeight:this.standHeight;this.height=$e(this.height,l,13,t);let h=this.crouching?this.eyeCrouch:this.eyeStand;this.eyeHeight=$e(this.eyeHeight,h,13,t);let d=this.woundLevel>=2?.48:this.woundLevel>=1?.78:1,p=6.1;this.sprinting&&(p=9.1),this.crouching&&(p=3),this.aiming&&(p=Math.min(p,3.5)),(this.input.isDown("KeyQ")||this.input.isDown("KeyE"))&&(p=Math.min(p,3.2)),p*=d;let f=0,u=0;if(o){let A=Xi(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),S=Xi(Math.cos(this.yaw),0,-Math.sin(this.yaw)),T=A.multiplyScalar(n).add(S.multiplyScalar(r));T.lengthSq()>0&&T.normalize(),f=T.x*p,u=T.z*p}let x=this.grounded?o?42:18:10;this.velocity.x=$e(this.velocity.x,f,x,t),this.velocity.z=$e(this.velocity.z,u,x,t),Math.abs(this.velocity.x)<.003&&(this.velocity.x=0),Math.abs(this.velocity.z)<.003&&(this.velocity.z=0),this.grounded&&this.input.consume("Space")&&(this.velocity.y=6.3,this.grounded=!1,this.audio.jump());let g=this.position.x,m=this.position.z;if(this.world.moveHorizontal(this.position,this.velocity.x*t,this.velocity.z*t,this.radius,this.height,this.position.y,this.grounded?this.stepHeight:.02),this.horizontalSpeed=Math.hypot(this.position.x-g,this.position.z-m)/Math.max(t,1e-4),this.grounded){let A=this.world.walkableTop(this.position.x,this.position.z,this.radius,this.position.y+this.stepHeight);Number.isFinite(A)&&(A>this.position.y-.02?(this.position.y=A,this.velocity.y=0):this.position.y-A<=.52?(this.position.y=A,this.velocity.y=0):(this.grounded=!1,this.velocity.y=0))}if(!this.grounded){let A=this.position.y;this.velocity.y-=this.gravity*t;let S=A+this.velocity.y*t;if(this.velocity.y>0){let T=this.world.ceilingHeight(this.position.x,this.position.z,this.radius,A,this.height);Number.isFinite(T)&&S+this.height>T&&(S=T-this.height,this.velocity.y=0)}if(this.velocity.y<0){let T=this.world.landingTop(this.position.x,this.position.z,this.radius,A+.12);if(Number.isFinite(T)&&S<=T){S=T,this.grounded=!0;let P=Math.min(1,Math.abs(this.velocity.y)/9);this.landingDip=-.035*P,Math.abs(this.velocity.y)>3.2&&this.audio.land(P>.65),this.velocity.y=0}}this.position.y=S}if(this.grounded&&this.horizontalSpeed>1.2?(this.stepTimer-=t*(this.sprinting?1.5:this.crouching?.65:1),this.stepTimer<=0&&(this.audio.footstep(this.sprinting?1.8:1,0),this.stepTimer=this.sprinting?.28:this.crouching?.62:.42)):this.stepTimer=Math.max(0,this.stepTimer-t),this.reloading){let A=this.reloadTimer;this.reloadTimer+=t;for(let[S,T]of qp){let P=S*this.reloadDuration;A<P&&this.reloadTimer>=P&&this.audio.reload(T)}this.reloadTimer>=this.reloadDuration&&(this.reloading=!1,this.reloadTimer=0,this.ammo=this.magSize,this.callbacks.onAmmo(this.ammo,{reloading:!1,progress:0}),this.ui.setAmmo(this.ammo,{reloading:!1,progress:0}))}this.input.consume("KeyR")&&this.startReload(),this.grounded&&this.horizontalSpeed>.2?this.bobTime+=t*(this.sprinting?12.5:this.crouching?5.5:8.5)*Math.min(1,this.horizontalSpeed/5.5):this.bobTime+=t*1.2,this.updateADS(t),this.updatePeek(t),this.updateCamera(t),this.updateWeapon(t),this.input.consumeMouse(0)&&!this.reloading&&this.fireCooldown<=0&&!this.sprinting&&this.tryFire(),this.aimCheck-=t,this.aimCheck<=0&&(this.aimCheck=.055,this.updateAimTarget());let y=this.weapon.userData;if(this.flashTimer>0){let A=this.flashTimer/.07;y.flashMat.opacity=Math.min(1,A)*.95,y.flash.visible=!0,y.flash.scale.setScalar(.34+Math.random()*.18),y.flash.material.rotation=Math.random()*Math.PI,y.flashLight.intensity=20*A}else y.flashMat.opacity=0,y.flash.visible=!1,y.flashLight.intensity=0;let M=this.computeSpread();this.crosshairSpread=M;let v=Math.max(7,Math.min(28,6+M*700));this.ui.setSpread(v),this.ui.setAmmo(this.ammo,{reloading:this.reloading,progress:this.reloading?this.reloadTimer/this.reloadDuration:0}),this.ui.setAimTarget(this.aimPart),this.audio.updateHeartbeat(t,this.woundLevel)}updateADS(t){let e=this.sprinting?81:78,i=this.adsT>.02?78+-23*this.adsT:e;Math.abs(this.camera.fov-i)>.01&&(this.camera.fov=$e(this.camera.fov,i,14,t),this.camera.updateProjectionMatrix())}updateWeapon(t){if(!this.weaponEnabled)return;this.weapon.position.copy(this.weaponReadyPosition),this.weapon.rotation.copy(this.weaponReadyRotation);let e=this.adsT,i=new w().lerpVectors(this.weaponHome,this.weaponAds,e),n=(1-e*.72)*Math.min(1,this.horizontalSpeed/5.5),r=Math.cos(this.bobTime)*.012*n,o=Math.abs(Math.sin(this.bobTime))*.012*n,a=-this.lookSwayX*.022*(1-e*.7),c=this.lookSwayY*.018*(1-e*.7),l=this.sprinting?1:0,h=i.clone(),d=this.peekAmount;h.x+=r+a+d*.055*(1-e),h.y-=Math.abs(d)*.018*(1-e),h.z-=Math.abs(d)*.045,h.y+=o+c-l*.06,h.z+=this.recoil*.085+l*.035,this.weapon.position.lerp(h,1-Math.exp(-18*t)),this.weapon.rotation.x=$e(this.weapon.rotation.x,.012+this.recoil*.1-l*.22,16,t),this.weapon.rotation.y=$e(this.weapon.rotation.y,.18*(1-e)+this.lookSwayX*.028+(this.sprinting?.24:0),13,t),this.weapon.rotation.z=$e(this.weapon.rotation.z,.006-l*.18+this.lookSwayX*.015-d*.14*(1-e*.4),11,t);let p=Xi(0,.148,.064).multiplyScalar(.66).applyEuler(this.weapon.rotation);this.weapon.position.x=oe.lerp(this.weapon.position.x,-p.x,e),this.weapon.position.y=oe.lerp(this.weapon.position.y,-p.y,e);let f=this.weapon.userData.slideBaseZ;this.weapon.userData.slide.position.z=f+this.recoil*.045,this.weaponReadyPosition.copy(this.weapon.position),this.weaponReadyRotation.copy(this.weapon.rotation);let u=this.weapon.userData.reload;this.reloading?(u.sample(this.reloadTimer/this.reloadDuration,this.weaponReadyPosition,this.weaponReadyRotation),this.fitWeaponPose(t,u.position,u.rotation)):(u.active&&u.reset(),this.fitWeaponPose(t)),this.weapon.visible&&u.sleeves(this.weapon)}fitWeaponPose(t=0,e=this.weaponReadyPosition,i=this.weaponReadyRotation){let n=e.clone();n.x*=1-.55*(1-this.adsT),n.y+=.13*(1-this.adsT),n.z+=.15;let r=em(this.world,this.weapon,Hu,this.getEyePosition(),e,i,n,this.weaponCompression,t);if(this.weaponCompression=r.amount,r.clear){this.weaponRetraction=0,this.weaponObstructed=!1,this.weapon.visible=this.weaponEnabled,this.ui.setWeaponBlocked(!1);return}let o=Bc(this.world,this.weapon,Hu,this.getEyePosition(),e,i,Xi(0,-.14,-.08),new Le(-1.12,0,this.peekAmount*-.08),this.weaponRetraction,t);this.weaponRetraction=o.amount,this.weaponObstructed=o.hidden||o.amount>.025,this.weapon.visible=this.weaponEnabled&&!o.hidden,this.ui.setWeaponBlocked(this.weaponObstructed)}computeSpread(){let t=this.adsT>.62?.0015:.0055,e=Math.min(1,this.horizontalSpeed/7);return t+=e*(this.adsT>.62?.004:.0125),this.grounded||(t+=.022),this.sprinting&&(t+=.016),this.crouching&&(t*=.72),t+=this.woundLevel*.0055,this.input.mouse[0]&&(t+=.0015),t}updateAimTarget(){if(this.weaponObstructed){this.aimPart=null;return}let{origin:t,dir:e}=this.getAimRay(),i=this.callbacks.getEnemyHitMeshes(),n=this.world.bulletMeshes.concat(i);this.aimRaycaster.set(t,e),this.aimRaycaster.far=130;let r=this.aimRaycaster.intersectObjects(n,!1);r.length&&r[0].object.userData.enemy&&r[0].object.userData.part?this.aimPart=r[0].object.userData.part:this.aimPart=null}tryFire(){if(this.reloading||this.dead||this.fireCooldown>0||(this.fitWeaponPose(),this.weaponObstructed))return;if(this.ammo<=0){this.audio.emptyClick(),this.fireCooldown=.25,this.startReload();return}this.ammo--,this.shotsFired++,this.fireCooldown=this.fireRate,this.recoil=Math.min(1.35,this.recoil+.72),this.recoilYaw+=(Math.random()-.5)*.4,this.flashTimer=.07,this.shake=Math.min(1,this.shake+.17),this.pitch+=(this.adsT>.62?.0045:.0105)+Math.random()*.0035,this.yaw+=(Math.random()-.5)*.003,this.pitch=Math.min(1.42,this.pitch),this.audio.gunshot(!0),this.callbacks.onAmmo(this.ammo,{reloading:!1,progress:0}),this.ui.setAmmo(this.ammo);let t=this.computeSpread(),{origin:e,dir:i}=this.getAimRay(),n=new w().crossVectors(i,Xi(0,1,0)).normalize(),r=new w().crossVectors(n,i).normalize(),o=i.clone().addScaledVector(n,(Math.random()-.5)*t*2).addScaledVector(r,(Math.random()-.5)*t*2).normalize(),a=this.callbacks.getEnemyHitMeshes(),c=this.world.bulletMeshes.concat(a);this.raycaster.set(e,o),this.raycaster.far=130;let l=this.raycaster.intersectObjects(c,!1),h=l.length?l[0]:null;this.camera.updateMatrixWorld(!0);let d=this.weapon.localToWorld(this.weapon.userData.muzzle.clone()),p;h?p=h.point.clone():p=e.clone().addScaledVector(o,90);let f=p.clone().sub(d),u=this.world.raycastWorld(d,f.clone().normalize(),f.length()-.015);if(u&&(h=u,p=u.point.clone()),this.effects.tracer(d,p,16773328,.07,.65),this.effects.casing(this.weapon.localToWorld(this.weapon.userData.ejection.clone()),o),h)if(h.object.userData.enemy){let x=h.object.userData.enemy,g=h.object.userData.part||"body";this.effects.blood(h.point,o,g==="head"),x.takeBullet(g,o,h.point),this.audio.hitmarker(g==="head"),this.ui.hitmarker(g==="head",x.downed||x.dead),g==="head"&&(this.shake=Math.min(1,this.shake+.18)),this.callbacks.onEnemyHit(x,g,h)}else this.effects.impact(h.point,h),Math.random()<.55&&this.audio.bodyImpact(),this.callbacks.onWorldHit(h);this.callbacks.onShot({origin:e,dir:o,hit:h,ammo:this.ammo}),this.callbacks.alertEnemies(this.position.clone(),26,"gunshot")}startReload(){this.reloading||this.dead||this.ammo>=this.magSize||(this.reloading=!0,this.reloadTimer=0,this.audio.reload("start"),this.callbacks.onReloadStart(),this.ui.setAmmo(this.ammo,{reloading:!0,progress:0}))}takeDamage(t,e=null){if(this.dead)return!1;if(this.lastDamageSource=e,t==="head")return this.bodyHits=3,this.woundLevel=2,this.die("head"),!0;if(t==="limb")return this.woundLevel=Math.max(this.woundLevel,1),this.bodyHits=Math.max(this.bodyHits,1),this.wounded=!0,this.shake=Math.min(1.3,this.shake+.7),this.pitch+=(Math.random()-.5)*.03,this.yaw+=(Math.random()-.5)*.04,this.audio.hurt(1),this.ui.damage(1),this.ui.setCondition(1),this.callbacks.onPlayerDamaged(1,"limb",e),!0;this.bodyHits++;let i=this.bodyHits>=3?3:this.bodyHits===2?2:1;return this.woundLevel=Math.min(2,i),this.wounded=!0,this.shake=Math.min(1.4,this.shake+(i>=2?1.25:.75)),this.pitch+=(Math.random()-.5)*(i>=2?.08:.035),this.yaw+=(Math.random()-.5)*(i>=2?.09:.04),this.audio.hurt(i),this.ui.damage(i),this.ui.setCondition(i),this.callbacks.onPlayerDamaged(i,t,e),i>=3&&this.die("body"),!0}die(t){this.dead||(this.dead=!0,this.ui.setWeaponBlocked(!1),this.lean=this.peekAmount=0,this.leanOffset.set(0,0,0),this.deathCause=t,this.deathTimer=0,this.reloading=!1,this.weapon.userData.reload.reset(),this.aiming=!1,this.audio.death(),this.callbacks.onDeath(t))}updateDeath(t){this.deathTimer+=t;let e=Math.min(1,this.deathTimer/1.15),i=1-Math.pow(1-e,3);this.deathRoll=i*(this.deathCause==="head"?.65:.92),this.pitch=$e(this.pitch,-.28,3.3,t),this.eyeHeight=$e(this.eyeHeight,.34,3.2,t),this.camera.position.set(this.position.x,this.position.y+this.eyeHeight,this.position.z),this.camera.rotation.set(this.pitch,this.yaw,this.deathRoll),this.camera.rotation.order="YXZ",this.camera.updateMatrixWorld(!0),this.deathTimer>.18&&(this.weapon.visible=!1),this.ui.setAimTarget(null),this.ui.setAmmo(this.ammo,{reloading:!1,progress:0})}getDebugState(){return{peek:+this.peekAmount.toFixed(3),weaponRetraction:+this.weaponRetraction.toFixed(3),weaponCompression:+this.weaponCompression.toFixed(3),weaponObstructed:this.weaponObstructed,head:this.getHeadSphere().center.toArray(),x:+this.position.x.toFixed(2),y:+this.position.y.toFixed(2),z:+this.position.z.toFixed(2),yaw:+this.yaw.toFixed(3),pitch:+this.pitch.toFixed(3),grounded:this.grounded,crouching:this.crouching,sprinting:this.sprinting,aiming:this.aiming,ammo:this.ammo,reloading:this.reloading,dead:this.dead,woundLevel:this.woundLevel,bodyHits:this.bodyHits,shotsFired:this.shotsFired,aimPart:this.aimPart}}}});function nv(s,t,e,i){let n=s.hip.position;Hr.subVectors(t,n);let r=Hr.length();Hr.normalize();let o=(.42**2-.4**2+r**2)/(2*r);$o.set(.15*s.side*i,0,-1),$o.addScaledVector(Hr,-$o.dot(Hr)).normalize(),Gu.copy(n).addScaledVector(Hr,o).addScaledVector($o,Math.sqrt(Math.max(0,.42**2-o**2))),Wu.setFromUnitVectors(rm,$o.subVectors(t,Gu).normalize()),s.hip.quaternion.setFromUnitVectors(rm,Gu.sub(n).normalize()),s.knee.quaternion.copy(s.hip.quaternion).invert().multiply(Wu),om.setFromEuler(iv.set(e,-s.side*.096*i,0,"YXZ")),s.shoe.quaternion.copy(Wu).invert().multiply(om)}var rm,Hr,$o,Gu,Wu,om,iv,bn,Xu,am,zc,lm=se(()=>{we();rm=new w(0,-1,0),Hr=new w,$o=new w,Gu=new w,Wu=new Ie,om=new Ie,iv=new Le,{lerp:bn,clamp:Xu,smoothstep:am}=oe,zc=class{constructor(t){this.previous=t.clone(),this.phase=0,this.swing=1,this.weight=0,this.arm=0,this.pitch=0,this.feet=[-1,1].map(e=>({side:e,ankle:new w,planted:!1}))}update(t,e,i){let n=t.position.x-this.previous.x,r=t.position.z-this.previous.z;this.previous.copy(t.position);let o=Math.hypot(n,r),a=e>0&&o>1e-4&&o<.48&&t.moveSpeed>.01,c=Math.sin(t.yaw),l=Math.cos(t.yaw),h=a?(n*l-r*c)/o:0,d=a?-(n*c+r*l)/o:0,p=Xu(t.moveSpeed/2.6,0,1),f=bn(.37+.19*p,.23+.201*p,Math.abs(h)),u=1-Math.exp(-17*e);if(a&&!this.walking){this.phase=0,this.swing=h<-.1?-1:1;for(let S of this.feet)S.planted=!1}if(this.walking=a,a)for(this.phase+=o/f;this.phase>=1;)this.phase--,this.swing*=-1;this.weight=bn(this.weight,a?1:0,u);let x=Math.sin(this.phase*Math.PI),g=this.weight*(1-t.crouchT)*(1-Math.abs(i)),m=-this.swing*x*g*.029,y=this.weight*(1-t.crouchT)*(.019+.037*(1-x)),M=this.swing*Math.cos(this.phase*Math.PI)*g;t.pelvis.position.x+=m,t.leanPivot.position.x+=m,this.arm=bn(this.arm,-M*d,u),t.pelvis.rotation.y=this.arm*.097,t.leanPivot.rotation.y=-this.arm*.075*(1-t.weaponRaise),this.pitch=bn(this.pitch,-d*p*g*.105,u),t.leanPivot.rotation.x=this.pitch*(1-.7*t.weaponRaise),t.leanPivot.rotation.z+=m*.42;let v=.86-t.crouchT*.62-Math.abs(i)*.03-y;for(let S of this.feet){let{side:T,ankle:P}=S,_=T*(.13+Math.abs(i)*.09)+i*.08;if(S.planted||(S.x=t.position.x-n+_*l,S.z=t.position.z-r-_*c,S.planted=!0),!a)S.x=bn(S.x,t.position.x+_*l,u),S.z=bn(S.z,t.position.z-_*c,u),S.lift=bn(S.lift||0,0,u),S.roll=bn(S.roll||0,0,u),(this.weight<.001||o>=.48)&&(S.x=t.position.x+_*l,S.z=t.position.z-_*c,S.lift=S.roll=0);else if(T===this.swing){let B=am(this.phase-o/f,0,1),z=(am(this.phase,0,1)-B)/Math.max(1-B,1e-5),$=T*(.13+(.049+.076*p)*Math.abs(h)),V=f*(1.45-this.phase)/o;S.x=bn(S.x,t.position.x+$*l+n*V,z),S.z=bn(S.z,t.position.z-$*c+r*V,z),S.lift=(.057+.042*p)*x*(1-t.crouchT),S.roll=-.24*d*Math.sin(this.phase*2*Math.PI)*x}else S.lift=S.roll=0;let b=S.x-t.position.x,R=S.z-t.position.z,D=Xu((b*l-R*c)*T,.059,.485)*T,U=Xu(b*c+R*l,-.33,.33);P.set(D,.05+S.lift,U);let N=D-T*.13-t.pelvis.position.x;v=Math.min(v,P.y+Math.sqrt(Math.max(0,.819**2-N**2-U**2)))}let A=.86-t.crouchT*.62-Math.abs(i)*.03-v;t.pelvis.position.y-=A,t.leanPivot.position.y-=A;for(let S=0;S<t.legs.length;S++){let T=t.legs[S],P=this.feet[S];T.hip.position.set(T.side*.13+t.pelvis.position.x,v,0),nv(T,P.ankle,P.roll,g)}}}});function hm(s,t,e,i){let n=s.shoulder.position,r=t.clone().sub(n),o=oe.clamp(r.length(),.035,s.upperLength+s.foreLength-.001);r.normalize();let a=n.clone().addScaledVector(r,o),c=(s.upperLength**2-s.foreLength**2+o**2)/(2*o),l=e.clone().addScaledVector(r,-e.dot(r)).normalize(),h=n.clone().addScaledVector(r,c).addScaledVector(l,Math.sqrt(Math.max(0,s.upperLength**2-c**2)));s.shoulder.quaternion.setFromUnitVectors(cm,h.clone().sub(n).normalize());let d=new Ie().setFromUnitVectors(cm,a.sub(h).normalize());s.elbow.quaternion.copy(s.shoulder.quaternion).invert().multiply(d),s.wrist.quaternion.copy(d).invert().multiply(i)}function um(){let s=new Kt(1,1,1),t=s.attributes.position;for(let e=0;e<t.count;e++){let i=t.getY(e)>0;t.setXYZ(e,t.getX(e)*(i?.42:.32),t.getY(e)*.46,t.getZ(e)*(i?.3:.26))}return s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s}var cm,qu=se(()=>{we();cm=new w(0,-1,0)});function qi(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),c=Math.PI/4;Jo.copy(t),Jo[i]=0,Jo.normalize();let l=.5*o/(o+a),h=1-Jo.angleTo(s)/c;return Math.sign(Jo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Jo,Hc,dm=se(()=>{we();Jo=new w;Hc=class s extends Kt{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new w,l=new w,h=new w(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,u=d.length/6,x=new w,g=.5/o;for(let m=0,y=0;m<d.length;m+=3,y+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[m+0]=h.x*Math.sign(c.x)+l.x*r,d[m+1]=h.y*Math.sign(c.y)+l.y*r,d[m+2]=h.z*Math.sign(c.z)+l.z*r,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/u)){case 0:x.set(1,0,0),f[y+0]=qi(x,l,"z","y",r,i),f[y+1]=1-qi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-qi(x,l,"z","y",r,i),f[y+1]=1-qi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-qi(x,l,"x","z",r,t),f[y+1]=qi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),f[y+0]=1-qi(x,l,"x","z",r,t),f[y+1]=1-qi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),f[y+0]=1-qi(x,l,"x","y",r,t),f[y+1]=1-qi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=qi(x,l,"x","y",r,t),f[y+1]=1-qi(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}}});function Yu(s,t){return s.onBeforeCompile=e=>{e.uniforms.uRimColor=sv,e.uniforms.uRimPower=rv,e.uniforms.uRimStrength={value:t},e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimColor;
uniform float uRimPower;
uniform float uRimStrength;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float rimFacing = saturate(dot(normalize(vViewPosition), normal));
        totalEmissiveRadiance += uRimColor * (pow(1.0 - rimFacing, uRimPower) * uRimStrength);`)},s.customProgramCacheKey=()=>"guard-rim",s}function ov(s){let t=Fs(s.map(([e,i,n,r])=>{let o=e.index?e.toNonIndexed():e;return o.translate(i,n,r),o}));for(let[e]of s)e.dispose();return t}function fm(s){return{RoundedBoxGeometry:Hc,mergeGeometries:Fs,addRimLight:Yu,mergeParts:ov,invisibleHitMaterial:kc,enemy:s,variant:(parseInt(s.id.replace(/\D/g,""),10)||0)%3,elite:!!s.elite}}var sv,rv,kc,Zu=se(()=>{we();dm();bc();sv={value:new wt(11124694)},rv={value:2.4};kc=new re({transparent:!0,visible:!1,opacity:0,depthWrite:!1,colorWrite:!1})});var Vc,pm=se(()=>{we();Zu();Vc=class{constructor(t,e){let i=Yu(new be({flatShading:!0,roughness:.85}),.26),n=new ys(new Kt,i,e*24);n.instanceMatrix.setUsage(Er),n.name="distant-costumes",n.count=0,n.frustumCulled=!1,n.visible=!1,this.mesh=n,t.add(n),this.transform=new jt,this.color=new wt}part(t,e,i,n,r,o,a,c){let l=this.mesh.count++;this.transform.makeScale(r,o,a).setPosition(e,i,n).premultiply(t.matrixWorld),this.mesh.setMatrixAt(l,this.transform),this.mesh.setColorAt(l,this.color.set(c))}add(t){let i=t.materials.coat?.color||t.materials.suit.color,n=t.elite?15316856:7833753;this.part(t.upperBody,0,1.29,0,.42,.4,.3,i),this.part(t.upperBody,0,1.03,0,.35,.3,.28,i),this.part(t.upperBody,0,1.38,0,.59,.095,.19,i),this.part(t.upperBody,0,1.35,-.155,.058,.25,.015,n),this.part(t.pelvis,0,.85,0,.41,.16,.29,1053981),t.headTop&&this.part(t.coatTail,0,-.15,0,.49,.38,.34,i),t.headVisual.visible&&(this.part(t.headVisual,0,0,0,.245,.25,.255,t.materials.skin.color),t.costume==="oracle"?(this.part(t.headVisual,0,.127,.018,.225,.129,.214,i),this.part(t.headVisual,0,.117,-.094,.036,.106,.054,16763778),this.part(t.headVisual,0,.078,0,.25,.027,.249,15119987)):t.headTop&&(this.part(t.headVisual,0,.16,0,.22,.135,.25,1053981),this.part(t.headVisual,0,.094,0,.335,.027,.37,1053981),this.part(t.headVisual,0,.127,0,.227,.036,.257,16725061)),this.part(t.headVisual,0,.015,-.13,.195,.036,.025,1053981));for(let{hip:r,knee:o,shoe:a}of t.legs)this.part(r,0,-.21,0,.17,.42,.22,1053981),this.part(o,0,-.2,0,.165,.4,.215,1053981),this.part(a,0,0,0,.18,.1,.32,1053981);for(let{shoulder:r,elbow:o,wrist:a}of t.arms)this.part(r,0,-.16,0,.132,.32,.146,i),this.part(o,0,-.15,0,.116,.3,.13,i),this.part(a,0,0,0,.09,.11,.1,1053981);t.gun.visible&&this.part(t.gun,0,.04,-.1,.1,.13,.5,1053981)}commit(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}});function os(s){let{RoundedBoxGeometry:t,addRimLight:e,mergeParts:i,enemy:n,variant:r,elite:o}=s,a=e(new be({color:[2107702,2566705,2437177][r],roughness:.92,metalness:.02,flatShading:!0}),.3),c=e(new be({color:[3622229,4277066,3885648][r],roughness:.84,metalness:.04,flatShading:!0}),.3),l=e(new be({color:[12562588,13220262,11049095][r],roughness:.86,metalness:0,flatShading:!0}),.16),h=e(new be({color:790291,roughness:.9,metalness:.02}),.22),d=new be({color:12501435,roughness:.95}),p=new be({color:7371141,roughness:.45,metalness:.65}),f=new re({color:16724040,toneMapped:!1}),u=new ke({color:11714247,transparent:!0,opacity:.36,depthWrite:!1}),x=new ke({color:6582910,transparent:!0,opacity:.22,depthWrite:!1});n.materials={suit:a,suitLight:c,skin:l,edge:u,edgeDim:x,red:f};let g=(S,T,P,_,b,R=u,D=n.upperBody)=>{let U=new Nt(S,T);if(U.position.set(P,_,b),U.castShadow=!0,U.receiveShadow=!0,D.add(U),R){let N=new li(new tn(S),R);N.renderOrder=2,U.add(N)}return U},m=(S,T,P,_=.015)=>new t(S,T,P,1,_),y=(S,T,P,_,b,R,D=h,U=n.upperBody)=>g(new Kt(S,T,P),D,_,b,R,null,U),M=(S,T,P,_,b)=>{let R=new xr;return R.moveTo(-.06*S,.14),R.lineTo(.065*S,.07),R.lineTo(.018*S,-.13),R.lineTo(-.035*S,-.02),R.closePath(),g(new wo(R,{depth:.012,bevelEnabled:!1}),T,P,_,b,x)};n.legs=[-1,1].map(S=>{let T=new Xt;T.position.set(S*.13,.86,0),n.visual.add(T),g(m(.17,.42,.22),a,0,-.21,0,x,T);let P=new Xt;P.position.y=-.42,T.add(P),g(m(.16,.4,.21),a,0,-.2,0,x,P);let _=g(m(.18,.1,.32,.023),h,0,-.4,0,x,P);return y(.175,.018,.3,0,-.032,0,p,_),{hip:T,knee:P,shoe:_,side:S}}),n.torso=g(um(),c,0,1.24,0,u),n.abdomen=g(m(.3,.23,.26,.025),a,0,.96,0,x),n.pelvis=new Xt,n.visual.add(n.pelvis);let v=S=>(n.pelvis.add(S),S);n.coatTail=v(g(m(.42,.42,.05,.015),a,0,.85,.12,x)),v(g(m(.35,.13,.28),a,0,.87,0,x)),v(y(.37,.045,.29,0,.91,0,h)),v(y(.045,.036,.014,0,.91,-.151,p)),v(y(.1,.15,.055,.23,.79,.075,h)),y(.155,.3,.012,0,1.31,-.151,d),M(-1,a,-.105,1.33,-.172),M(1,a,.105,1.33,-.172),y(.11,.012,.014,-.12,1.21,-.16,h),y(.045,.02,.015,-.12,1.23,-.16,o?f:d),y(.007,.105,.014,.04,1.02,-.159,h),y(.022,.018,.016,.04,1.12,-.16,p),n.arms=[-1,1].map(S=>{let T=new Xt;T.position.set(S*.29,1.4,0),n.upperBody.add(T);let P=new Xt;P.position.y=-.32,T.add(P);let _=new Xt;_.position.y=-.3,P.add(_),g(m(.14,.14,.21,.025),c,0,-.018,0,x,T);let b=g(m(.112,.32,.125),a,0,-.16,0,x,T);g(m(.113,.09,.122,.02),a,0,0,0,x,P);let R=g(m(.098,.3,.112),c,0,-.15,0,x,P),D=g(m(.082,.095,.1),h,0,0,0,x,_);return{side:S,shoulder:T,elbow:P,wrist:_,upper:b,fore:R,hand:D,upperLength:.32,foreLength:.3}}),n.headVisual=g(m(.25,.25,.26,.042),l,0,1.66,-.005,x);let A=[];for(let S of[-1,1])A.push([m(.096,.051,.016,.004),S*.055,.025,-.132]),A.push([new Kt(.009,.013,.15),S*.128,.035,-.055]);A.push([new Kt(.019,.012,.016),0,.034,-.132]),A.push([new Kt(.023,.046,.03),-.137,-.005,.008]),g(i(A),h,0,0,0,null,n.headVisual),y(.196,.009,.005,0,.025,-.1415,f,n.headVisual),g(new Un(.075,.09,.13,6),l,0,1.53,0,x),M(-1,d,-.038,1.43,-.154).scale.set(.55,.35,1),M(1,d,.038,1.43,-.154).scale.set(.55,.35,1),y(.035,.037,.018,0,1.445,-.17,f),y(.028,.21,.015,0,1.31,-.171,f)}var Gc=se(()=>{we();qu()});var mm=se(()=>{Gc()});function Ri(s,{closed:t=!0,capStart:e=!0,capEnd:i=!0,stripCaps:n=!1}={}){let r=s[0].length,o=[],a=[];for(let u of s)for(let x of u)o.push(x[0],x[1],x[2]);for(let u=0;u<s.length-1;u++)for(let x=0;x<(t?r:r-1);x++){let g=u*r+x,m=u*r+(x+1)%r,y=g+r,M=m+r;a.push(g,m,y,m,M,y)}let c=u=>{let x=o.length/3;for(let g of u)o.push(g[0],g[1],g[2]);if(n)for(let g=0;g<r/2-1;g++){let m=x+g,y=m+1,M=x+r-1-g,v=M-1;a.push(m,y,M,y,v,M)}else for(let g=1;g<r-1;g++)a.push(x,x+g,x+g+1)};e&&c(s[0]),i&&c(s[s.length-1]);let l=0,h=u=>o[u*3],d=u=>o[u*3+1],p=u=>o[u*3+2];for(let u=0;u<a.length;u+=3){let x=a[u],g=a[u+1],m=a[u+2];l+=h(x)*(d(g)*p(m)-p(g)*d(m))-d(x)*(h(g)*p(m)-p(g)*h(m))+p(x)*(h(g)*d(m)-d(g)*h(m))}if(l<0)for(let u=0;u<a.length;u+=3){let x=a[u+1];a[u+1]=a[u+2],a[u+2]=x}let f=new Qt;return f.setAttribute("position",new Ft(o,3)),f.setIndex(a),f.computeVertexNormals(),f}function gm(s){s.enemy.headTop=.12;let{RoundedBoxGeometry:t,addRimLight:e,mergeGeometries:i,mergeParts:n,enemy:r,variant:o,elite:a}=s,c=(st,mt,L)=>e(new be({color:st,roughness:.9,metalness:.02,flatShading:!0,...L}),mt),l=r.world.id==="meridian",d=c(l&&a?12759957:(l?[1586503,1519687,4597046]:[2239029,2763310,2305326])[o],.3),p=c([3819353,4605516,3951694][o],.3),f=c(921878,.24),u=c(724240,.22),x=c(658448,.32),g=c([7234135,7694943,6444877][o],.14),m=c(263690,.1,{roughness:.3,metalness:.6,emissive:659221}),y=new be({color:l?15182695:8029328,roughness:.45,metalness:.65,flatShading:!0}),M=new re({color:16724040,toneMapped:!1}),v=new re({color:10135218,toneMapped:!1}),A=new ke({color:11714247,transparent:!0,opacity:.36,depthWrite:!1}),S=new ke({color:6582910,transparent:!0,opacity:.22,depthWrite:!1});r.materials={coat:d,coatLight:p,trouser:f,glove:u,hat:x,skin:g,lens:m,trim:y,red:M,glint:v,edge:A,edgeDim:S};let T=(st,mt,L,W=.015)=>new t(st,mt,L,1,W),P=(st,mt,L,W,K,q=A,Z=r.upperBody,rt=1,et=!0)=>{let ot=new Nt(st,mt);if(ot.position.set(L,W,K),ot.castShadow=et,ot.receiveShadow=!0,Z.add(ot),q){let zt=new li(new tn(st,rt),q);zt.renderOrder=2,ot.add(zt)}return ot},_=st=>{let mt=st.map(W=>{let K=W.index?W.toNonIndexed():W;return K.deleteAttribute("uv"),K}),L=i(mt);for(let W of st)W.dispose();return L},b=(st,mt,L,W,K,q,Z=u,rt=r.upperBody)=>P(new Kt(st,mt,L),Z,W,K,q,null,rt,1,!1);r.legs=[-1,1].map(st=>{let mt=new Xt;mt.position.set(st*.13,.86,0),r.visual.add(mt),P(T(.17,.42,.22),f,0,-.21,0,S,mt,1,!1);let L=new Xt;L.position.y=-.42,mt.add(L),P(T(.165,.4,.215),f,0,-.2,0,S,L);let W=P(T(.18,.1,.32,.023),u,0,-.4,0,S,L);return b(.175,.018,.3,0,-.032,0,y,W),{hip:mt,knee:L,shoe:W,side:st}});let R=[[1.02,.135],[1.28,.15],[1.4,.152],[1.5,.095]],D=st=>{for(let mt=1;mt<R.length;mt++)if(st<=R[mt][0]){let[L,W]=R[mt-1],[K,q]=R[mt];return-(W+(q-W)*(st-L)/(K-L))}return-R[R.length-1][1]},U=(st,mt)=>st.map(([L,W])=>[L,W,D(W)-mt]),N=Ri([ei(.172,.135,1.02),ei(.2,.15,1.28),ei(.214,.152,1.4),ei(.13,.095,1.5)]),B=Ri([ei(.35,.105,1.385,.25),ei(.338,.1,1.425,.25),ei(.13,.095,1.5,.25)]);r.torso=P(_([N,B]).translate(0,-1.24,0),d,0,1.24,0,A,r.upperBody,50),r.abdomen=P(Ri([ei(.176,.14,1),ei(.17,.138,.88)]).translate(0,-.96,0),d,0,.96,0,S,r.upperBody,50);let z=[];for(let st of[-1,1]){let mt=L=>L.map(([W,K])=>[W*st,K]);z.push(Wc(U(mt([[.042,1.492],[.118,1.455],[.13,1.4],[.042,1.4]]),.007),.012)),z.push(Wc(U(mt([[.042,1.4],[.13,1.4],[.134,1.3],[.042,1.19]]),.007),.012))}P(_(z),p,0,0,0,S,r.upperBody,50,!1);let $=[Ri([ei(.186,.148,.985),ei(.186,.148,1.035)]),new Un(.068,.076,.11,8).translate(0,1.515,0),Wc(U([[-.042,1.492],[.042,1.492],[.042,1.4],[-.042,1.4]],.002),.008),Wc(U([[-.042,1.4],[.042,1.4],[0,1.2]],.002),.008)];for(let st of[-1,1])for(let mt of[1.135,1.07])$.push(new Kt(.026,.026,.012).translate(st*.066,mt,D(mt)-.004));P(_($),u,0,0,0,S,r.upperBody,50),b(.052,.06,.012,0,1.01,-.153,y);let V=st=>[...st,...st.map(([mt,L,W])=>[mt*.88,L,W*.88+.004]).reverse()],tt=[[.058,1.46,-.118],[.128,1.46,-.088],[.142,1.46,.02],[.102,1.46,.118],[-.102,1.46,.118],[-.142,1.46,.02],[-.128,1.46,-.088],[-.058,1.46,-.118]],ht=[[.088,1.552,-.152],[.158,1.578,-.102],[.16,1.6,.02],[.116,1.6,.152],[-.116,1.6,.152],[-.16,1.6,.02],[-.158,1.578,-.102],[-.088,1.552,-.152]];P(Ri([V(tt),V(ht)],{stripCaps:!0}),p,0,0,0,S,r.upperBody,50),r.pelvis=new Xt,r.visual.add(r.pelvis),r.coatTail=new Xt,r.coatTail.position.set(0,.85,0),r.pelvis.add(r.coatTail);let pt=[.222,.16,.03],Dt=[.285,.235,-.37],Jt=[Ri([ei(pt[0],pt[1],pt[2]),ei(pt[0],pt[1],-.015)]),Ri([ei(...pt),ei(...Dt)],{closed:!1,capStart:!1,capEnd:!1})];P(_(Jt),d,0,0,0,S,r.coatTail,50);let le=[-1,1].map(st=>{let mt=new Xt;mt.position.set(0,0,-pt[1]-.003),r.coatTail.add(mt);let L=pt[0]*.7,W=Dt[0]*.7,K=pt[1]-Dt[1],q=(Z,rt,et)=>[[0,rt,et],[st*Z,rt,et],[st*Z,rt,et+.012],[0,rt,et+.012]];if(P(Ri([q(L,.012,0),q(W,Dt[2],-K)]),d,0,0,0,S,mt,50),a){let Z=(rt,et,ot,zt)=>Ri([[[st*rt,-.01,ot],[st*et,-.01,ot],[st*et,-.01,zt],[st*rt,-.01,zt]],[[st*rt,Dt[2]+.012,ot-K],[st*et,Dt[2]+.012,ot-K],[st*et,Dt[2]+.012,zt-K],[st*rt,Dt[2]+.012,zt-K]]]);P(_([Z(-.003,.014,-.002,.014),Z(.014,W-.03,.0125,.0145)]),M,0,0,0,null,mt,1,!1)}return mt});r.arms=[-1,1].map(st=>{let mt=new Xt;mt.position.set(st*.29,1.4,0),r.upperBody.add(mt);let L=new Xt;L.position.y=-.32,mt.add(L);let W=new Xt;W.position.y=-.3,L.add(W);let K=P(T(.132,.32,.146,.022),d,0,-.16,0,null,mt),q=P(n([[T(.116,.3,.13,.018),0,0,0],[T(.132,.055,.146,.012),0,-.118,0],[T(.124,.1,.138,.02),0,.145,0]]),d,0,-.15,0,null,L),Z=P(T(.084,.098,.102,.016),u,0,0,0,S,W);return{side:st,shoulder:mt,elbow:L,wrist:W,upper:K,fore:q,hand:Z,upperLength:.32,foreLength:.3}}),r.headVisual=P(T(.25,.25,.26,.042),g,0,1.66,-.005,S);let Ot=.105,j=Ri([Sn(Ot,.122,.136),Sn(Ot+.135,.1,.12,12,.018),Sn(Ot+.114,.046,.078)],{capStart:!1}),it=Ri([Sn(Ot+.008,.122,.136),Sn(Ot+.004,.17,.185),Sn(Ot-.012,.17,.185),Sn(Ot-.002,.122,.136),Sn(Ot+.008,.122,.136)],{capStart:!1,capEnd:!1}),xt=[j,it,T(.262,.11,.15,.03).translate(0,.04,.06)];for(let st of xt.slice(0,2))st.translate(0,-Ot,0).rotateX(-.17).translate(0,Ot,0);P(_(xt),x,0,0,0,S,r.headVisual,50);let St=Ri([Sn(Ot+.011,.1235,.1375),Sn(Ot+.041,.1185,.1325)],{capStart:!1,capEnd:!1});St.translate(0,-Ot,0).rotateX(-.17).translate(0,Ot,0),P(St,M,0,0,0,null,r.headVisual,1,!1);let _t=[];for(let st of[-1,1])_t.push([T(.096,.051,.016,.004),st*.055,.025,-.132]),_t.push([new Kt(.009,.013,.15),st*.128,.035,-.055]);if(_t.push([new Kt(.019,.012,.016),0,.034,-.132]),P(n(_t),m,0,0,0,null,r.headVisual,1,!1),b(.196,.005,.005,0,.049,-.1415,v,r.headVisual),l){let st=Ri([ei(.061,.035,-.115,.46),ei(.105,.047,-.056,.35),ei(.116,.042,-.009,.34)]).translate(0,0,-.094),mt=c(a?1383463:13288620,.34);P(st,mt,0,0,0,A,r.headVisual,28);let L=[];for(let q of[-1,1])for(let Z of[.023,.043,.063])L.push(new Kt(.005,.047,.009).rotateZ(-q*.22).translate(q*Z,-.047,-.142));P(_(L),y,0,0,0,null,r.headVisual);let W=[];for(let q of[-1,1]){W.push(T(.166,.036,.176,.012).rotateZ(-q*.24).translate(q*.237,1.468,0));for(let Z=0;Z<3;Z++)W.push(new Kt(.068,.012,.014).rotateZ(q*.34).translate(q*.11,1.29+Z*.028,-.165))}P(_(W),y,0,0,0,null);let K=new bs(.035,.006,4,16);P(K,v,0,1.423,-.165,null)}r.stylePose=st=>{for(let mt=0;mt<2;mt++){let L=st.legs[mt].hip.quaternion,W=Math.atan2(2*(L.y*L.z+L.w*L.x),1-2*(L.x*L.x+L.z*L.z));le[mt].rotation.x=oe.clamp(W,0,1.3)*.95+.04}}}var ei,Wc,Sn,xm=se(()=>{we();ei=(s,t,e,i=.3)=>{let n=s*i,r=t*i;return[[s-n,e,-t],[s,e,-t+r],[s,e,t-r],[s-n,e,t],[-(s-n),e,t],[-s,e,t-r],[-s,e,-t+r],[-(s-n),e,-t]]},Wc=(s,t)=>Ri([s,s.map(([e,i,n])=>[e,i,n+t])]),Sn=(s,t,e,i=12,n=0)=>Array.from({length:i},(r,o)=>{let a=o/i*Math.PI*2,c=Math.sin(a);return[Math.cos(a)*t,s-n*Math.max(0,-c),c*e]})});var ym=se(()=>{Gc()});function vm(){let s=globalThis.__LOF_GUARD_STYLE;return!s&&typeof location<"u"&&(s=new URLSearchParams(location.search).get("guard")),Object.hasOwn(_m,s)?_m[s]:ko}var _m,Mm=se(()=>{wu();Gc();mm();xm();ym();_m={current:os,suit:os,trench:gm,shadow:os,masquerade:ko}});function hv(s,t){let e=t-s;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function bm(s,t,e,i){return s+hv(s,t)*(1-Math.exp(-e*i))}function uv(s,t){return Math.atan2(-s,-t)}function dv(){if(jo)return jo;let s=document.createElement("canvas");s.width=64,s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.8)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),jo=new je(s),jo.colorSpace=ye,jo}function Tm(){if(Vn)return Vn;let s=96,t=6,e=new Uint8Array(s*s*4);for(let i=0;i<s;i++)for(let n=0;n<s;n++){let r=(n+.5)/s*2-1,o=(i+.5)/s*2-1,a=Math.hypot(r,o),c=Math.atan2(o,r),l=Math.exp(-((a/.27)**2)),h=.26*Math.exp(-((a/.56)**2)),d=0;for(let x=0;x<t;x++){let g=Math.abs(c-(x*Math.PI*2/t+.3));g>Math.PI&&(g=Math.PI*2-g);let m=x%2?.6:.97,y=Math.sin(g)*a;d+=Math.exp(-((y/.05)**2))*Math.pow(Math.max(0,1-a/m),1.5)}let p=Math.min(1,l+h+d*.85)*Math.max(0,Math.min(1,(1-a)/.1)),f=Math.min(1,l*1.25+d*.45),u=(i*s+n)*4;e[u]=255,e[u+1]=Math.round(255*(.52+.45*f)),e[u+2]=Math.round(255*(.2+.72*f)),e[u+3]=Math.round(255*p)}return Vn=new Jn(e,s,s,ci),Vn.colorSpace=ye,Vn.magFilter=ii,Vn.minFilter=Gi,Vn.generateMipmaps=!0,Vn.needsUpdate=!0,Vn}var ri,av,lv,cv,jo,Xc,Sm,Vn,fv,pv,Ku,Em,$u,qc,wm=se(()=>{lm();we();Cu();qu();Wo();Zu();pm();Mm();pc();ku();Ou();ri=(s,t,e)=>new w(s,t,e),av=new w,lv=new w,cv=new w;jo=null;Xc=1.1,Sm=.72,Vn=null;fv=.15,pv=8,Ku=class{constructor(t){this.scene=t,this.group=new Xt,this.group.name="headshot-bursts",this.slots=[],this.next=0;for(let e=0;e<4;e++){let i=new Vi(new Ui({map:Tm(),color:16724040,transparent:!0,opacity:0,blending:qe,depthWrite:!1,toneMapped:!1})),n=new Ui({map:Yo(),color:16720957,transparent:!0,opacity:0,blending:qe,depthWrite:!1,toneMapped:!1}),r=new Xt;r.visible=!1,r.add(i);let o=[];for(let a=0;a<pv;a++){let c=new Vi(n);r.add(c),o.push({sprite:c,velocity:new w})}this.group.add(r),this.slots.push({group:r,core:i,drops:o,dropMaterial:n,active:!1,age:0})}this.scene.add(this.group)}spawn(t){let e=this.slots[this.next];this.next=(this.next+1)%this.slots.length,e.active=!0,e.age=0,e.group.visible=!0,e.core.position.copy(t),e.core.material.rotation=Math.random()*Math.PI;for(let i of e.drops)i.sprite.position.copy(t),i.velocity.set(Math.random()-.5,Math.random()*.9-.2,Math.random()-.5).normalize().multiplyScalar(1.4+Math.random()*2.2);this.update(0)}update(t){for(let e of this.slots){if(!e.active)continue;e.age+=t;let i=e.age/fv;if(i>=1){e.active=!1,e.group.visible=!1;continue}let n=1-i;e.core.scale.setScalar(.16+.4*Math.sqrt(i)),e.core.material.opacity=n,e.dropMaterial.opacity=n;for(let r of e.drops)r.velocity.y-=7*t,r.sprite.position.addScaledVector(r.velocity,t),r.sprite.scale.setScalar(.06*(1-.5*i))}}clear(){for(let t of this.slots)t.active=!1,t.group.visible=!1}dispose(){this.scene.remove(this.group);for(let t of this.slots)t.core.material.dispose(),t.dropMaterial.dispose();this.slots=[]}},Em=[{id:"H-01",x:-12,z:7,floor:0,heading:-Math.PI*.5,accuracy:.7,zone:[-18,-7,1,11],reaction:.95,name:"ARCHIVE"},{id:"H-02",x:15,z:6,floor:0,heading:Math.PI*.5,accuracy:.6,zone:[7,18,2,11],reaction:.85,name:"SERVICE"},{id:"H-03",x:-16,z:-9,floor:0,heading:Math.PI,accuracy:.72,zone:[-18,-7,-14,-4],reaction:1.1,name:"BACK OFFICE"},{id:"H-04",x:1,z:-6,floor:0,heading:Math.PI,accuracy:.66,zone:[-3,3,-7,-2],reaction:.9,name:"STAIR MOUTH"},{id:"H-05",x:-12,z:-20,floor:3,heading:-Math.PI*.5,accuracy:.74,zone:[-18,-6,-22,-18],reaction:1,name:"NORTH GALLERY",elevated:!0},{id:"H-06",x:16,z:-10,floor:3,heading:Math.PI,accuracy:.78,zone:[13,18.7,-15.2,-7],reaction:1.05,name:"EAST GALLERY",elevated:!0},{id:"H-07",x:17,z:-21,floor:6,heading:Math.PI*.5,accuracy:.84,zone:[13,18.7,-23.3,-17],reaction:1.2,name:"CATWALK",elevated:!0,elite:!0}],$u=class{constructor(t,e){this.spec=t,this.scene=e.scene,this.world=e.world,this.player=e.player,this.callbacks=e.callbacks,this.manager=e.manager,this.id=t.id,this.name=t.name,this.accuracy=t.accuracy,this.elite=!!t.elite,this.zone=t.zone,this.elevated=!!t.elevated,this.floor=t.floor,this.aggression=t.aggression||0,this.position=ri(t.x,t.floor,t.z),this.radius=.3,this.height=1.8,this.yaw=t.heading,this.baseHeading=t.heading,this.time=Math.random()*10,this.alerted=!1,this.visiblePlayer=!1,this.sinceSeen=99,this.lastKnown=ri(t.x,t.floor,t.z),this.lastKnownHead=this.lastKnown.clone().add(ri(0,1.66,0)),this.lastKnownChest=this.lastKnown.clone().add(ri(0,1.15,0)),this.hasVisualMemory=!1,this.knownMobility=0,this.knownCrouching=!1,this.knownGrounded=!0,this.visionTimer=Math.random()*.15,this.state="guard",this.aimTimer=0,this.reaction=t.reaction||1,this.burstQueue=[],this.shotTimer=0,this.recoverTimer=0,this.searchTimer=0,this.strafeDir=Math.random()<.5?-1:1,this.strafeTimer=1+Math.random()*2,this.staggerTimer=0,this.flinch=0,this.recoilKick=0,this.flashTimer=0,this.bodyHits=0,this.limbHits=0,this.neutralized=!1,this.dead=!1,this.downed=!1,this.fallT=0,this.fallDirection=1,this.aimTargetPart="body",this.laserOpacity=0,this.alertedAt=0,this.shotsFired=0,this.lastShotAt=-10,this.cover=null,this.coverPhase="none",this.coverPath=[],this.coverTimer=0,this.coverDecisionTimer=0,this.blockedTimer=0,this.crouchT=0,this.weaponRaise=0,this.lean=0,this.moveSpeed=0,this.gait=new zc(this.position),this.pursuitPath=[],this.pursuitGoal=null,this.pursuitTimer=0,this.rejectedCover=new Map,this.peekAdjustments=0,this.coverStallTime=0,this.fireBlockedSince=null,this.root=new Xt,this.root.position.copy(this.position),this.root.rotation.y=this.yaw,this.root.name=`enemy-${this.id}`,this.visual=new Xt,this.root.add(this.visual),this.upperBody=new Xt,this.leanPivot=new Xt,this.leanPivot.position.y=1,this.visual.add(this.leanPivot),this.upperBody.position.y=-1,this.leanPivot.add(this.upperBody),this.scene.add(this.root),this.hitMeshes=[],this.materials={},this.buildShadow(),this.buildModel(),this.buildLaser(),this.root.updateMatrixWorld(!0)}buildModel(){vm()(fm(this));let t=Ir();t.scale.setScalar(.52),t.position.set(.25,1.22,-.25),this.upperBody.add(t),this.gun=t;let e=new Ui({map:Tm(),color:16769720,transparent:!0,opacity:0,blending:qe,depthWrite:!1,toneMapped:!1});this.muzzleFlash=new Vi(e),this.muzzleFlash.position.copy(t.userData.muzzle),this.muzzleFlash.scale.setScalar(.3),t.add(this.muzzleFlash),this.muzzleFlare=new Vi(new Ui({map:Yo(),color:16763274,transparent:!0,opacity:0,blending:qe,depthWrite:!1,toneMapped:!1})),this.muzzleFlare.position.copy(t.userData.muzzle),this.muzzleFlare.scale.set(.6,.075,1),t.add(this.muzzleFlare),this.flashShown=!1,this.muzzleLight=new wi(16761981,0,6,2),this.muzzleLight.position.copy(t.userData.muzzle),this.muzzleLight.visible=!1,t.add(this.muzzleLight),this.updateMuzzleFlash();let i=(o,a,c,l,h,d=this.upperBody)=>{let p=new Nt(o,kc);return p.position.set(c,l,h),p.userData.enemy=this,p.userData.part=a,p.castShadow=!1,p.receiveShadow=!1,d.add(p),this.hitMeshes.push(p),p},n=this.headTop||0,r=new Kt(.26,.26+n,.28);n&&r.translate(0,n/2,0),i(r,"head",0,1.66,-.005),i(new Kt(.43,.47,.32),"body",0,1.24,0),i(new Kt(.32,.24,.28),"body",0,.96,0),i(new Kt(.37,.16,.3),"body",0,.87,0,this.pelvis);for(let o of this.legs)i(new Kt(.18,.42,.25),"limb",0,-.21,0,o.hip),i(new Kt(.18,.4,.25),"limb",0,-.2,0,o.knee);for(let o of this.arms)o.upperHit=i(new Kt(.12,.32,.135),"limb",0,-.16,0,o.shoulder),o.foreHit=i(new Kt(.108,.3,.122),"limb",0,-.15,0,o.elbow);this.headHitbox=this.hitMeshes[0],this.chestHitbox=this.hitMeshes[1],this.animateIdle(0),this.aimGun(this.getSceneForwardPoint(2.4,.25)),this.updateArms()}buildShadow(){let t=new Ni(1,1);t.rotateX(-Math.PI/2);let e=new re({map:dv(),color:0,transparent:!0,opacity:Sm,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.shadow=new Nt(t,e),this.shadow.name="enemy-shadow",this.shadow.position.y=.02,this.shadow.renderOrder=1,this.shadow.scale.set(Xc,1,Xc),this.root.add(this.shadow)}buildLaser(){this.laserMat=Bu(16722755,0),this.laserRibbon=new qo({material:this.laserMat,minPixels:1.7,width:.009,core:.5}),this.laser=this.laserRibbon.mesh,this.laser.renderOrder=5,this.scene.add(this.laser)}get hitMeshesActive(){return!this.neutralized}update(t,e){if(this.time+=t,this.flinch=Math.max(0,this.flinch-t*3.2),this.recoilKick=Math.max(0,this.recoilKick-t*5.5),this.flashTimer=Math.max(0,this.flashTimer-t),this.updateMuzzleFlash(),this.sinceSeen+=t,this.staggerTimer=Math.max(0,this.staggerTimer-t),this.neutralized){this.updateNeutralized(t);return}if(this.visionTimer-=t,(this.visionTimer<=0||this.visiblePlayer)&&(this.visionTimer=.14+Math.random()*.12,(e.grace<=0||this.alerted)&&this.updateVision()),!this.alerted){this.state="guard",this.yaw=bm(this.yaw,this.baseHeading+Math.sin(this.time*.35)*.22,1.4,t),this.root.rotation.y=this.yaw,this.moveSpeed=0,this.animateIdle(t),this.aimGun(this.getSceneForwardPoint(2.4,.25)),this.updateArms(),this.updateLaser(0);return}if(!!this.player.dead){this.moveSpeed=0,this.animateIdle(t),this.updateLaser(0),this.aimGun(this.getSceneForwardPoint(2.4,1.2)),this.updateArms(),this.root.updateMatrixWorld(!0);return}this.visiblePlayer&&(this.sinceSeen=0,this.rememberPlayer());let n=this.lastKnown.x-this.position.x,r=this.lastKnown.z-this.position.z,o=uv(n,r);if(this.updateMovement(t),this.yaw=bm(this.yaw,o,this.state==="aim"||this.state==="burst"?8.5:3.2,t),this.root.rotation.y=this.yaw,this.animateIdle(t),this.aimGun(this.weaponRaise>.3?this.getAimPoint(this.burstQueue[0]||"body"):this.getSceneForwardPoint(2.4,.25)),this.updateArms(),this.state==="guard"&&(this.state="aim",this.aimTimer=this.reaction*(.8+Math.random()*.55),this.burstQueue=["body","body","head"]),this.staggerTimer<=0&&!this.coverBlocksFire())if(this.state==="aim")this.aimTimer-=t,this.aimTimer<=0&&(this.visiblePlayer||this.canSuppress()?(this.state="burst",this.shotTimer=0):(this.state="search",this.searchTimer=1.5));else if(this.state==="burst"){if(this.shotTimer-=t,this.shotTimer<=0)if(!this.visiblePlayer&&!this.canSuppress())this.state="recover",this.recoverTimer=.9+Math.random()*.7;else{let l=this.fireCurrentShot();this.state!=="burst"?this.shotTimer=0:l?this.burstQueue.length===0?(this.state="recover",this.recoverTimer=1.35+Math.random()*1.15):this.shotTimer=this.burstQueue[0]==="head"?.42:.3+Math.random()*.14:this.shotTimer=.06}}else this.state==="recover"?(this.recoverTimer-=t,this.visiblePlayer&&this.recoverTimer<=0?(this.state="aim",this.aimTimer=.55+Math.random()*.55,this.burstQueue=["body","body","head"]):!this.visiblePlayer&&this.recoverTimer<=0&&(this.state="search",this.searchTimer=2.4)):this.state==="search"&&(this.searchTimer-=t,this.visiblePlayer?(this.state="aim",this.aimTimer=.55+Math.random()*.45,this.burstQueue=["body","body","head"]):this.searchTimer<=0&&(this.state="aim",this.aimTimer=.65,this.burstQueue=["body","body","head"]));this.aimTargetPart=this.burstQueue[0]||"body";let a=this.getAimPoint(this.aimTargetPart),c=0;!this.coverBlocksFire()&&(this.visiblePlayer||this.canSuppress())&&(this.state==="aim"?c=Math.max(0,Math.min(1,1-this.aimTimer/.6)):this.state==="burst"&&(c=1)),this.updateLaser(c,a)}updateMuzzleFlash(){if(this.flashTimer>0){let t=Math.min(1,this.flashTimer/.06);this.flashShown||(this.flashShown=!0,this.muzzleFlash.material.rotation=Math.random()*Math.PI,this.muzzleFlare.scale.x=.55+Math.random()*.2),this.muzzleFlash.material.opacity=t,this.muzzleFlash.visible=!0,this.muzzleFlare.material.opacity=.8*t,this.muzzleFlare.visible=!0,this.muzzleLight.intensity=10*t,this.muzzleFlash.scale.setScalar(.36+Math.random()*.14)}else this.flashShown=!1,this.muzzleFlash.material.opacity=0,this.muzzleFlash.visible=!1,this.muzzleFlare.material.opacity=0,this.muzzleFlare.visible=!1,this.muzzleLight.intensity=0}updateNeutralized(t){this.laserMat.opacity=0,this.muzzleFlash.visible=!1,this.muzzleFlare.visible=!1,this.muzzleLight.intensity=0,this.fallT=Math.min(1,this.fallT+t*(this.dead?2.7:1.6));let e=1-Math.pow(1-this.fallT,3);this.visual.rotation.x=this.fallDirection*1.42*e,this.visual.rotation.z=this.fallDirection*.08*e,this.visual.position.y=-.06*e,this.visual.position.z=.24*e*this.fallDirection;let i=Xc*(1-.2*this.crouchT);this.shadow.scale.set(i*(1+.25*e),1,i*(1+1.5*e)),this.shadow.position.z=.78*e*this.fallDirection,this.shadow.material.opacity=Sm*(1-.45*e),this.root.updateMatrixWorld(!0)}animateIdle(t){let e=Math.sin(this.time*1.8)*.006;this.visual.position.y=e+this.flinch*.02,this.visual.rotation.z=this.flinch*.08+Math.sin(this.time*.8)*.004,this.flinch>.01?this.visual.rotation.x=-this.flinch*.12:this.neutralized||(this.visual.rotation.x*=.8);let n=this.cover&&this.coverPhase==="hidden"&&this.cover.crouch?1:0;this.crouchT+=(n-this.crouchT)*(1-Math.exp(-12*t)),this.height=1.8-this.crouchT*.78;let r=this.cover&&["peeking","exposed"].includes(this.coverPhase)&&this.cover.lean||0;this.lean+=(r-this.lean)*(1-Math.exp(-12*t));let o=this.position.clone().add(ri(0,1.66-this.crouchT*.78,0)),a=ri(Math.cos(this.yaw),0,-Math.sin(this.yaw)),l=Sc(this.world,o,a,this.lean).dot(a)/.52,h=-l*.55;this.poseLean=l,this.leanPivot.rotation.z=h,this.leanPivot.position.set(l*.52+.66*Math.sin(h),1-this.crouchT*.78-Math.abs(l)*.03,0),this.pelvis.position.set(this.leanPivot.position.x,-this.crouchT*.78-Math.abs(l)*.03,0),this.coatTail.scale.y=1-this.crouchT*.75,this.coatTail.position.y=.85+this.crouchT*.16,this.chestHitbox.scale.y=1-this.crouchT*.1;let d=Xc*(1-.2*this.crouchT);this.shadow.scale.set(d,1,d);let p=this.alerted&&!this.player.dead&&!this.coverBlocksFire()&&(this.state==="aim"||this.state==="burst")?1:0;this.weaponRaise+=(p-this.weaponRaise)*(1-Math.exp(-16*t));let f=this.alerted?ri(.16,1.08,-.27):ri(.34,.84,-.09);this.gun.position.lerpVectors(f,ri(.07,1.37,-.35),this.weaponRaise),this.gun.position.x=oe.lerp(f.x,.07,oe.smoothstep(this.weaponRaise,.15,.65)),this.gun.position.y=oe.lerp(f.y,1.37,oe.smoothstep(this.weaponRaise,0,.8)),this.gun.position.z=oe.lerp(f.z,-.35,oe.smoothstep(this.weaponRaise,0,.6));let u=l;this.gun.position.x+=u*.015,this.gun.position.z-=Math.abs(u)*.01,this.gait.update(this,t,l),this.gun.position.z+=this.gait.arm*.049*(1-this.weaponRaise),this.gunReadyPosition=this.gun.position.clone(),this.stylePose&&this.stylePose(this)}updateArms(){let t=oe.smoothstep(this.weaponRaise,.12,.75);for(let e of this.arms){let i=this.upperBody.worldToLocal(this.gun.localToWorld(this.gun.userData.grips[e.side<0?0:1].clone())),n=ri(e.side*.321,.79+.028*Math.abs(this.gait.arm),-.025-this.gait.arm*.151),r=i.clone();e.side<0&&r.set(oe.lerp(n.x,i.x,oe.smoothstep(t,.3,1)),oe.lerp(n.y,i.y,oe.smoothstep(t,0,.65)),oe.lerp(n.z,i.z,oe.smoothstep(t,0,.6)));let o=new Ie().setFromEuler(new Le(-.06,0,e.side*.08)),a=e.side>0?this.gun.quaternion:o.slerp(this.gun.quaternion,t);hm(e,r,ri(e.side*2,-.45,-.65),a)}this.root.updateMatrixWorld(!0)}updateVision(){if(this.player.dead){this.visiblePlayer=!1;return}let t=this.player.position.x,e=this.player.position.z,i=t-this.position.x,n=e-this.position.z,r=Math.hypot(i,n),o=this.world.encounter,a=o?this.visiblePlayer?o.track:o.acquire:52;if(r>a){this.visiblePlayer=!1;return}let c=-Math.sin(this.yaw),l=-Math.cos(this.yaw),h=(i*c+n*l)/Math.max(.001,r),d=r<7?-.8:.28;if(!this.alerted&&h<d){this.visiblePlayer=!1;return}let p=this.getHeadSphere().center.add(ri(0,-.08,0)),f=this.player.getHeadSphere().center,u=this.player.getChestPoint(),x=this.world.lineOfSight(p,f),g=this.world.lineOfSight(p,u);this.visiblePlayer=x||g,this.visiblePlayer&&(o&&this.state==="aim"&&this.sinceSeen>1.15&&(this.aimTimer=Math.max(this.aimTimer,.75)),this.rememberPlayer(),this.alerted||this.alert(this.player.position,"visual"))}rememberPlayer(){this.hasVisualMemory=!0,this.sinceSeen=0,this.lastKnown.copy(this.player.position),this.lastKnownHead.copy(this.player.getHeadSphere().center),this.lastKnownChest.copy(this.player.getChestPoint()),this.knownMobility=Math.min(1,this.player.horizontalSpeed/6.5),this.knownCrouching=this.player.crouching,this.knownGrounded=this.player.grounded}canSuppress(){if(!this.hasVisualMemory||this.sinceSeen>1.15)return!1;let t=this.world.encounter;return!t||this.position.distanceToSquared(this.player.position)<=t.track**2}getAimPoint(t){return t==="head"?this.lastKnownHead:this.lastKnownChest}alert(t,e="noise",i=0){let n=this.alerted;if(this.alerted=!0,t&&e!=="visual"&&(e==="gunshot"||!n)&&(this.lastKnown.copy(t),(e==="gunshot"||!this.hasVisualMemory)&&(this.lastKnownHead.copy(t).y+=1.66,this.lastKnownChest.copy(t).y+=1.15)),!n){this.coverDecisionTimer=.25+Math.random()*.3;let r=e==="gunshot"?.7:1;this.aimTimer=this.reaction*r*(.8+Math.random()*.5),this.state="aim",this.burstQueue=["body","body","head"],this.aimTargetPart="body",e==="visual"&&(this.sinceSeen=0),this.callbacks.onAlert(this,e)}i>0&&(this.staggerTimer=Math.max(this.staggerTimer,i))}coverBlocksFire(){return this.coverPhase==="moving"||this.coverPhase==="hidden"||this.coverPhase==="peeking"}moveToward(t,e,i){let n=t.clone();n.x=Math.max(this.zone[0],Math.min(this.zone[1],n.x)),n.z=Math.max(this.zone[2],Math.min(this.zone[3],n.z));let r=n.sub(this.position);if(r.y=0,r.length()<.045)return!0;let o=this.position.clone();return r.setLength(Math.min(r.length(),e*i)),this.world.moveHorizontal(this.position,r.x,r.z,this.radius,this.height,this.floor,.03),Math.abs(this.world.walkableTop(this.position.x,this.position.z,this.radius,this.floor+.02)-this.floor)>.03&&this.position.copy(o),this.moveSpeed=this.position.distanceTo(o)/Math.max(i,1e-4),this.blockedTimer=this.moveSpeed<.08?this.blockedTimer+i:0,this.root.position.copy(this.position),Math.hypot(t.x-this.position.x,t.z-this.position.z)<.07}retreatToCover(){this.coverPhase="moving",this.coverPath=[this.cover.hide.clone()],this.state="recover",this.recoverTimer=.5,this.blockedTimer=0}abandonCover(){this.cover?.box&&this.rejectedCover.set(this.cover.box,this.time+15),this.cover=null,this.coverPath=[],this.coverPhase="none",this.coverDecisionTimer=1.5,this.blockedTimer=0,this.coverStallTime=0,this.fireBlockedSince=null,this.state=this.visiblePlayer?"aim":"search",this.aimTimer=.45,this.searchTimer=2.4,this.burstQueue=["body","body","head"]}recoverBlockedFire(){if(this.fireBlockedSince===null&&(this.fireBlockedSince=this.time),!(this.time-this.fireBlockedSince<.65))if(this.cover){if(this.peekAdjustments<2&&this.coverPhase==="exposed"){let t=ri(Math.cos(this.yaw),0,-Math.sin(this.yaw)),e=this.cover.peek.clone().addScaledVector(t,(this.cover.lean||1)*.26);if(this.peekAdjustments++,e.x>=this.zone[0]&&e.x<=this.zone[1]&&e.z>=this.zone[2]&&e.z<=this.zone[3]&&Hn(this.world,e,this.radius)&&_n(this.world,this.position,e,this.radius)){this.cover.peek.copy(e),this.coverPath=[e.clone()],this.coverPhase="peeking",this.state="aim",this.aimTimer=.45,this.fireBlockedSince=null;return}}this.abandonCover()}else this.state="recover",this.recoverTimer=.35,this.fireBlockedSince=null}pursue(t){this.pursuitTimer-=t,(this.pursuitTimer<=0||!this.pursuitGoal||this.pursuitGoal.distanceTo(this.lastKnown)>1.2)&&(this.pursuitGoal=this.lastKnown.clone(),this.pursuitPath=this.world.findRoute(this.position,this.lastKnown,this.zone),this.pursuitTimer=.8);let e=this.pursuitPath[0];e&&this.moveToward(e,this.elite?2.7:2.3,t)&&this.pursuitPath.shift()}updateMovement(t){if(this.moveSpeed=0,this.coverDecisionTimer-=t,this.cover&&this.coverPhase==="exposed"&&(this.coverStallTime+=t,this.coverStallTime>7&&this.abandonCover()),this.staggerTimer>.2)return;let e=Math.hypot(this.lastKnown.x-this.position.x,this.lastKnown.z-this.position.z);if(this.aggression&&this.state!=="burst"&&(!this.visiblePlayer&&this.sinceSeen>1.2&&e>1.3||this.visiblePlayer&&e>8&&this.bodyHits===0)){this.cover=null,this.coverPhase="none",this.coverPath=[],this.visiblePlayer||(this.state="search",this.searchTimer=1.5),this.pursue(t);return}if(this.cover&&(!this.visiblePlayer&&this.sinceSeen>6&&this.coverPhase==="exposed"&&this.coverTimer>.5||this.blockedTimer>.65)&&this.abandonCover(),!this.cover&&this.coverDecisionTimer<=0&&this.state!=="burst"&&this.hasVisualMemory){this.coverDecisionTimer=1.5+Math.random()*.5;for(let[r,o]of this.rejectedCover)o<=this.time&&this.rejectedCover.delete(r);this.cover=Lp(this.world,this.position,this.lastKnownHead,this.zone,this.radius,this.rejectedCover),this.cover&&(this.peekAdjustments=0,this.coverStallTime=0,this.fireBlockedSince=null,this.coverPhase="moving",this.coverPath=this.cover.path.map(r=>r.clone()),this.state="recover",this.recoverTimer=.5)}if(this.cover){if(this.coverPhase==="moving"||this.coverPhase==="peeking"){let r=this.coverPath[0];(!r||this.moveToward(r,this.elite?2.6:2.2,t))&&this.coverPath.shift(),this.coverPath.length||(this.coverPhase==="moving"?(this.coverPhase="hidden",this.coverTimer=this.aggression?.4+Math.random()*.3:.65+Math.random()*.6):(this.coverPhase="exposed",this.coverTimer=0,this.visionTimer=0,this.state="aim",this.aimTimer=.6+Math.random()*.25,this.burstQueue=["body","body","head"]))}else if(this.coverPhase==="hidden")this.coverTimer-=t,this.coverTimer<=0&&(this.coverPhase="peeking",this.coverPath=[this.cover.peek.clone()]);else if(this.coverPhase==="exposed"&&(this.coverTimer+=t,this.state==="recover"||this.coverTimer>3.5&&this.state!=="burst")){if(this.aggression&&this.bodyHits===0&&this.visiblePlayer&&e>5){this.cover=null,this.coverPhase="none",this.coverDecisionTimer=2,this.state="aim",this.aimTimer=.65,this.burstQueue=["body","body","head"];return}this.visiblePlayer&&this.cover.threat.distanceTo(this.lastKnownHead)>3?(this.cover=null,this.coverPhase="none",this.coverDecisionTimer=0):this.retreatToCover()}return}if(!this.visiblePlayer&&this.state==="search"){this.position.distanceTo(this.lastKnown)>1.3&&this.moveToward(this.lastKnown,1.15,t);return}if(this.aggression&&this.visiblePlayer&&e>5&&this.state!=="burst"&&this.bodyHits===0){this.pursue(t);return}if(this.state==="burst")return;this.strafeTimer-=t,this.strafeTimer<=0&&(this.strafeTimer=1.4,this.strafeDir*=-1);let i=this.lastKnown.clone().sub(this.position);i.y=0,i.normalize();let n=ri(-i.z,0,i.x).multiplyScalar(this.strafeDir*.6);this.moveToward(this.position.clone().add(n),.7,t)}getSceneForwardPoint(t,e){return ri(this.position.x-Math.sin(this.yaw)*t,this.position.y+e,this.position.z-Math.cos(this.yaw)*t)}getHeadSphere(t=new _i){return this.headHitbox.getWorldPosition(t.center),t.radius=.23,t}getChestPoint(t=new w){return this.chestHitbox.getWorldPosition(t)}aimGun(t){if(!this.gun||!this.gun.parent)return;this.gunReadyPosition&&this.gun.position.copy(this.gunReadyPosition);let e=this.gun.parent;e.updateWorldMatrix(!0,!1);let i=e.worldToLocal(t.clone()),n=i.x-this.gun.position.x,r=i.y-this.gun.position.y,o=i.z-this.gun.position.z,a=Math.atan2(-n,-o),c=Math.atan2(r,Math.max(.001,Math.hypot(n,o)));this.gun.rotation.order="YXZ",this.gun.rotation.x=c+this.recoilKick*.25,this.gun.rotation.y=a,this.gun.rotation.z=this.recoilKick*.06+(this.poseLean||0)*.36;let l=Bc(this.world,this.gun,zu,this.getHeadSphere().center,this.gun.position.clone(),this.gun.rotation.clone(),ri(.14,1.11,-.19),new Le(1.15,0,0,"YXZ"));this.weaponObstructed=l.hidden||l.amount>.025,this.gun.visible=!l.hidden}updateLaser(t,e){if(this.weaponObstructed||!e||t<=.01){this.laserMat.opacity+=(0-this.laserMat.opacity)*.22,this.laserMat.opacity<.01&&(this.laser.visible=!1);return}this.laser.visible=!0;let i=this.getMuzzleWorld(av),n=lv.copy(e),r=cv.subVectors(n,i),o=r.length(),a=this.world.raycastWorld(i,r.normalize(),o);a&&n.copy(a.point),this.laserRibbon.setEnds(i.x,i.y,i.z,n.x,n.y,n.z),this.laserMat.opacity+=(t*.27-this.laserMat.opacity)*.24}getMuzzleWorld(t=new w){return this.root.updateMatrixWorld(!0),this.gun.localToWorld(t.copy(this.gun.userData.muzzle))}fireCurrentShot(){if(this.coverBlocksFire()||!this.visiblePlayer&&!this.canSuppress()||this.player.dead)return!1;let t=this.getAimPoint(this.burstQueue[0]||"body").clone();this.aimGun(t);let e=this.getMuzzleWorld(),i=this.getHeadSphere().center;if(this.weaponObstructed||ss(this.world,i,e.clone().sub(i),.015,!0)<.99)return this.recoverBlockedFire(),!1;if(this.weaponRaise<.9||this.crouchT>.15)return!1;let n=t.clone().sub(e);if(this.world.raycastWorld(e,n.clone().normalize(),Math.min(.7,n.length())))return this.recoverBlockedFire(),!1;this.fireBlockedSince=null,this.coverStallTime=0;let o=this.burstQueue.shift()||"body";this.aimTargetPart=o,this.shotsFired++,this.lastShotAt=this.time,this.flashTimer=.06,this.recoilKick=.22,this.staggerTimer=.02;let a=this.computeSpread(o);return this.callbacks.onEnemyFire(this,{muzzle:e,targetPart:o,target:t,spread:a}),!0}computeSpread(t){let e=this.position.distanceTo(this.lastKnown),n=(t==="head"?.0058:.0088)*(.9+e*.015),r=this.knownMobility;n*=1+r*.75,this.knownCrouching&&(n*=.82),this.knownGrounded||(n*=1.2),this.visiblePlayer||(n*=1.45),n*=1.05+(1-this.accuracy)*.65,this.bodyHits>0&&(n*=1.12),this.limbHits>0&&(n*=1.1),this.elite&&(n*=.86);let o=this.world.encounter;if(o){let a=oe.smoothstep(e,o.falloffStart,o.track);n*=1+(o.maxSpreadFactor-1)*a}return n}takeBullet(t,e,i){return this.neutralized?!1:(this.flinch=1,this.staggerTimer=.28,this.laserMat.opacity=0,this.coverDecisionTimer=0,this.cover&&this.coverPhase==="exposed"&&this.retreatToCover(),t==="head"?(this.neutralize("head",e),!0):t==="body"?(this.bodyHits++,this.bodyHits>=3&&this.neutralize("body",e),!0):(this.limbHits++,this.limbHits>=3&&this.neutralize("limb",e),!0))}neutralize(t,e=null){if(!this.neutralized){if(this.neutralized=!0,this.dead=t==="head",this.downed=!this.dead,this.state="downed",this.laser.visible=!1,this.laserMat.opacity=0,this.muzzleFlash.visible=!1,this.muzzleFlare.visible=!1,this.muzzleLight.intensity=0,this.fallT=0,e){let i=new w().crossVectors(e,ri(0,1,0));this.fallDirection=i.y>0?-1:1,Math.random()<.3&&(this.fallDirection*=-1)}else this.fallDirection=Math.random()<.5?-1:1;t==="head"&&(this.manager&&this.manager.spawnHeadBurst(this.getHeadSphere().center),this.headVisual.visible=!1,this.headHitbox.visible=!1,this.visual.position.y=.02),this.manager&&this.manager.neutralizedCount++,this.callbacks.onNeutralized(this,{cause:t})}}getDebugState(){return{id:this.id,x:+this.position.x.toFixed(2),y:+this.position.y.toFixed(2),z:+this.position.z.toFixed(2),alerted:this.alerted,visiblePlayer:this.visiblePlayer,state:this.state,bodyHits:this.bodyHits,neutralized:this.neutralized,dead:this.dead,downed:this.downed,aimTargetPart:this.aimTargetPart,burstQueue:[...this.burstQueue],shotsFired:this.shotsFired,lastKnown:this.lastKnown.toArray(),lastKnownHead:this.lastKnownHead.toArray(),sinceSeen:this.sinceSeen,pose:this.crouchT>.5?"crouched":this.weaponRaise>.5?"aiming":"low-ready",crouch:this.crouchT,peek:this.lean,coverPhase:this.coverPhase,peekAdjustments:this.peekAdjustments,rejectedCover:this.rejectedCover.size,weaponObstructed:!!this.weaponObstructed,coverName:this.cover?.box.name||null,coverHide:this.cover?.hide.toArray()||null,coverPeek:this.cover?.peek.toArray()||null,pursuing:this.aggression>0&&this.pursuitPath.length>0&&this.moveSpeed>.1,pursuitGoal:this.pursuitGoal?.toArray()||null}}dispose(){this.scene.remove(this.root),this.scene.remove(this.laser),this.laserRibbon.dispose(),this.laserMat.dispose(),this.root.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let i of e)if(i!==kc){for(let n of Object.values(i))n?.isTexture&&n.dispose();i.dispose()}})}},qc=class{constructor({scene:t,world:e,player:i,callbacks:n}){this.scene=t,this.world=e,this.player=i,this.callbacks=n,this.enemies=[],this.neutralizedCount=0,this.globalAlerted=!1,this.grace=2.2,this.bursts=null,this.flash=new wi(16761981,0,6,2),this.scene.add(this.flash),this.distant=new Vc(t,(e.enemySpecs||Em).length),this.build()}prepareRender(t){let e=null;this.distant.mesh.count=0;let i=18*(78/t.fov);for(let n of this.enemies){n.root.visible=!this.world.occluded(t.position,n.position,n.neutralized?2.6:1.55);let r=t.position.distanceToSquared(n.position);n.lowDetail=r>(i+(n.lowDetail?-1:1))**2,n.visual.visible=!n.lowDetail||n.flashTimer>0,n.root.visible&&!n.visual.visible&&this.distant.add(n),n.muzzleLight.intensity>(e?.intensity||0)&&(e=n.muzzleLight)}this.distant.commit(),this.flash.intensity=e?.intensity||0,e&&e.getWorldPosition(this.flash.position)}spawnHeadBurst(t){this.bursts||(this.bursts=new Ku(this.scene)),this.bursts.spawn(t)}build(t){for(let e of this.world.enemySpecs||Em)t?.includes(e.id)||this.enemies.push(new $u(e,{scene:this.scene,world:this.world,player:this.player,callbacks:this.callbacks,manager:this}))}reset(t=[]){for(let e of this.enemies)e.dispose();this.enemies=[],this.globalAlerted=!1,this.grace=2.2,this.bursts&&this.bursts.clear(),this.neutralizedCount=t.length,this.build(t)}update(t){this.grace>0&&(this.grace-=t);for(let[e,i]of this.enemies.entries()){if(!i.alerted&&!i.neutralized&&i.position.distanceToSquared(this.player.position)>18**2){if(i.idleTime=(i.idleTime??e%6/60)+t,i.idleTime<.1)continue}else i.idleTime=(i.idleTime||0)+t;i.update(i.idleTime,this),i.idleTime=0}this.bursts&&this.bursts.update(t)}updateCorpses(t){for(let e of this.enemies)e.neutralized&&e.updateNeutralized(t);this.bursts&&this.bursts.update(t)}alertAll(t,e="gunshot",i=55){this.grace>0&&e==="gunshot"&&(this.grace=0);let n=this.world.encounter?.hearing[e];n!=null&&(i=Math.min(i,n));let r=!1;for(let o of this.enemies){if(o.neutralized)continue;Math.hypot(o.position.x-t.x,o.position.z-t.z)<=i&&(o.alert(t,e,e==="gunshot"?Math.random()*.35:0),r=!0)}r&&!this.globalAlerted&&(this.globalAlerted=!0,this.callbacks.onGlobalAlert(e))}getHitMeshes(){let t=[];for(let e of this.enemies)e.neutralized||t.push(...e.hitMeshes);return t}get remaining(){return this.enemies.filter(t=>!t.neutralized).length}get total(){return this.enemies.length}getDebugState(){return{remaining:this.remaining,neutralized:this.neutralizedCount,globalAlerted:this.globalAlerted,enemies:this.enemies.map(t=>t.getDebugState())}}dispose(){this.scene.remove(this.flash),this.flash.dispose(),this.distant.dispose();for(let t of this.enemies)t.dispose();this.enemies=[],this.bursts&&(this.bursts.dispose(),this.bursts=null)}}});var gv=Um(()=>{fp();we();Dp();Du();Up();Fp();Ou();Vp();sm();wm();var Am=(s,t,e)=>new w(s,t,e),Ju=(s,t,e)=>Math.max(t,Math.min(e,s)),ju=class{constructor(){this.canvas=document.getElementById("viewport"),this.renderer=new lc({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.quality="auto",this.autoScale=1,this.frameBudget=[],this.perf=document.getElementById("performance"),this.perfFrames=0,this.perfTime=0,this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=ye,this.renderer.toneMapping=_l,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ul,this.scene=new xs,this.scene.background=new wt(329482),this.camera=new We(78,window.innerWidth/window.innerHeight,.03,180),this.scene.add(this.camera),this.input=new Rc,this.audio=new Cc,this.ui=new Dc,this.effects=new Lc(this.scene),this.world=Iu(this.scene,"meridian"),this.checkpoint=null,this.mission=new Nr(this.world),this.state="menu",this.menuTime=0,this.runTime=0,this.dt=0,this.intentionalUnlock=!1,this.contactNotified=!1,this.globalAlertPlayed=!1,this.endCountdown=0,this.pointerLockAvailable="requestPointerLock"in this.canvas,this.debugNoAI=!1,this.stats=this.freshStats(),this.enemies=null,this.player=null,this.buildPlayer(),this.buildEnemies(),this.ui.bind({start:()=>this.startGame(),resume:()=>this.resumeGame(),restart:()=>this.startGame(),menu:()=>this.returnToMenu(),retry:()=>{this.checkpoint&&this.startGame(this.checkpoint)},next:()=>{let t=Ns[Ns.indexOf(this.world.id)+1];t&&(this.changeMap(t),this.startGame())},map:t=>this.changeMap(t),quality:t=>{this.quality=t,this.resize()}}),this.ui.setMission(this.world,this.enemies.total),this.showroom=new mc,this.bindDom(),this.ui.showMenu(),this.player.setWeaponVisible(!1),this.positionMenuCamera(0),this.resize(),this.clock=new Lo,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),window.__LOF=this}freshStats(){return{shots:0,reloads:0,hits:0,headshots:0,kills:0,bodyDowns:0,startTime:0}}buildPlayer(){this.player=new Oc({camera:this.camera,scene:this.scene,world:this.world,input:this.input,audio:this.audio,effects:this.effects,ui:this.ui,callbacks:{onAmmo:()=>{},onReloadStart:()=>{this.stats.reloads++},onShot:()=>{this.stats.shots=this.player.shotsFired},onWorldHit:()=>{},onEnemyHit:(t,e)=>{this.stats.hits++,e==="head"&&this.stats.headshots++},getEnemyHitMeshes:()=>this.enemies?this.enemies.getHitMeshes():[],alertEnemies:(t,e,i)=>{this.enemies&&this.enemies.alertAll(t,i,e)},onPlayerDamaged:(t,e)=>this.onPlayerDamaged(t,e),onDeath:t=>this.onPlayerDeath(t)}}),this.player.game=this}buildEnemies(){this.enemies=new qc({scene:this.scene,world:this.world,player:this.player,callbacks:{onEnemyFire:(t,e)=>this.resolveEnemyShot(t,e),onAlert:(t,e)=>this.onEnemyAlert(t,e),onNeutralized:(t,e)=>this.onEnemyNeutralized(t,e),onGlobalAlert:t=>this.onGlobalAlert(t)}})}bindDom(){window.addEventListener("resize",()=>this.resize()),document.addEventListener("pointerlockchange",()=>{let t=document.pointerLockElement===this.canvas;if(this.input.locked=t,t){this.ui.setLockHint(!1),this.state==="playing"&&this.ui.hidePause();return}this.state==="playing"&&!this.intentionalUnlock&&this.pauseGame(),this.intentionalUnlock=!1}),document.addEventListener("pointerlockerror",()=>{this.ui.setLockHint(this.state==="playing")}),this.canvas.addEventListener("click",()=>{this.state==="playing"&&!this.input.locked&&this.requestLock()}),window.addEventListener("keydown",t=>{if(t.code==="F3")t.preventDefault(),t.repeat||(this.perf.hidden=!this.perf.hidden,this.perfFrames=this.perfTime=0,this.perf.textContent="");else if(t.code==="Escape")this.state==="playing"&&this.pauseGame();else if(t.code==="KeyM"&&this.state==="playing"){let e=this.audio.toggleMute();this.ui.toast(e?"MUTED":"AUDIO ON")}}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="playing"&&this.pauseGame()})}resize(){this.forceRender=!0;let t=window.innerWidth,e=window.innerHeight,i=window.devicePixelRatio||1,n=this.quality==="high"?Math.min(i,2):this.quality==="low"?Math.min(i,.8,1440/t):Math.min(i,1.5,Math.sqrt(27e5/(t*e)))*this.autoScale;this.renderer.setPixelRatio(n),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1)}resetRun(t){this.frameBudget.length=0,this.checkpoint=t||null,this.mission=new Nr(this.world,t),this.effects.clear(),this.player.reset(t?.position||this.world.spawn,t?.yaw??this.world.spawnYaw),this.player.setWeaponVisible(!0),(this.state!=="menu"||t)&&this.enemies.reset(t?.cleared),this.stats=t?{...t.stats}:this.freshStats(),this.player.shotsFired=this.stats.shots,this.runTime=t?.time||0,this.assisted=!!t,this.contactNotified=!1,this.globalAlertPlayed=!1,this.intentionalUnlock=!1,this.endCountdown=0,this.input.clear(),this.ui.reset(),this.ui.setEnemyCount(this.enemies.remaining)}startGame(t){this.audio.init(),this.audio.resume(),this.audio.uiClick(),this.resetRun(t),this.state="playing",this.input.enabled=!0,this.ui.startRun(),this.ui.setFade(!0),clearTimeout(this.introTimer),this.introTimer=setTimeout(()=>{this.ui.setFade(!1),this.state==="playing"&&(t?this.ui.toast("\u5DF2\u4ECE\u68C0\u67E5\u70B9\u7EE7\u7EED \xB7 \u672C\u5C40\u4E0D\u8BA1\u7EAA\u5F55"):this.ui.setIntro())},250),this.requestLock()}returnToMenu({resetEnemies:t=!0}={}){this.state="menu",this.input.enabled=!1,this.input.clear(),this.releaseLock(),this.effects.clear(),t&&this.enemies.reset(),this.checkpoint=null,this.mission=new Nr(this.world),this.ui.setMission(this.world,this.enemies.total),this.player.reset(this.world.spawn,this.world.spawnYaw),this.player.setWeaponVisible(!1),this.ui.showMenu(),this.menuTime=0,this.positionMenuCamera(0)}changeMap(t){!Ns.includes(t)||t===this.world.id||(this.state="menu",this.input.enabled=!1,this.input.clear(),this.releaseLock(),this.effects.clear(),this.enemies.dispose(),this.world.dispose(),this.world=Iu(this.scene,t),this.player.world=this.world,this.buildEnemies(),this.returnToMenu({resetEnemies:!1}))}updateMission(t){let e=this.player.position,i=this.mission.update(t,e,this.input.isDown("KeyF"));i&&(this.world.objective==="relay"?(this.enemies.alertAll(e,"signal",17),this.audio.tone({freq:440,endFreq:880,dur:.32,vol:.07,send:.35})):this.audio.uiClick(),this.checkpoint={position:i.position.clone(),yaw:this.player.yaw,completed:[...this.mission.completed],stats:{...this.stats},time:this.runTime,cleared:this.enemies.enemies.filter(n=>n.neutralized).map(n=>n.id)},this.ui.toast(i.key+"  \xB7  \u5DF2\u4FDD\u5B58\u68C0\u67E5\u70B9")),this.ui.guidance(this.mission,this.player,this.runTime)}checkObjective(){return this.state!=="playing"||this.player.dead||!this.mission.won(this.player.position)?!1:(this.beginVictory(),!0)}beginVictory(){this.state="victory",this.input.enabled=!1,this.input.clear(),this.endCountdown=.9,this.player.setWeaponVisible(!1)}pauseGame(){this.state==="playing"&&(this.state="paused",this.input.enabled=!1,this.input.clear(),this.ui.showPause(),this.releaseLock())}resumeGame(){this.state==="paused"&&(this.audio.init(),this.audio.resume(),this.audio.uiClick(),this.state="playing",this.input.enabled=!0,this.ui.hidePause(),this.requestLock())}async requestLock(){if(!this.pointerLockAvailable){this.state==="playing"&&this.pauseGame(),this.ui.showPause("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u9F20\u6807\u9501\u5B9A\uFF0C\u8BF7\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u6E38\u620F\u3002"),this.ui.setLockHint(!0);return}for(let t of[{unadjustedMovement:!0},void 0])try{await this.canvas.requestPointerLock(t),this.ui.setLockHint(!1);return}catch{}this.state==="playing"&&this.pauseGame(),this.ui.showPause("\u6D4F\u89C8\u5668\u672A\u80FD\u9501\u5B9A\u9F20\u6807\u3002\u70B9\u51FB\u7EE7\u7EED\u91CD\u8BD5\uFF0C\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u6E38\u620F\u3002"),this.ui.setLockHint(!0)}releaseLock(){if(document.pointerLockElement){this.intentionalUnlock=!0;try{document.exitPointerLock()}catch{}}}finishRound(t){this.forceRender=!0,this.releaseLock();let e=this.stats.shots>0?Math.round(this.stats.hits/this.stats.shots*100):0,i=t&&!this.assisted&&!this.debugNoAI,n=wc(this.world.id,i?this.runTime:null),r=Ac(this.world.id,i?{...this.stats,time:this.runTime,wounded:this.player.wounded,first:this.mission.completed[0]}:null);this.ui.showEnd({victory:t,best:n,awards:r,assisted:this.assisted,retry:!!this.checkpoint,reason:this.player.deathCause,stats:{time:Br(this.runTime),accuracy:`${e}%`,headshots:String(this.stats.headshots).padStart(2,"0"),kills:String(this.stats.kills).padStart(2,"0")}}),this.ui.setEnemyCount(this.enemies.remaining),t&&this.audio.victory()}onEnemyAlert(t,e){e==="visual"&&!this.contactNotified&&(this.contactNotified=!0,this.audio.enemyAlert(),this.pushFeed("CONTACT",""))}onGlobalAlert(t){this.globalAlertPlayed||(this.globalAlertPlayed=!0,this.audio.enemyAlert(),t==="visual"&&this.pushFeed("CONTACT",""))}onEnemyNeutralized(t,e){this.stats.kills++,(e.cause==="body"||e.cause==="limb")&&this.stats.bodyDowns++;let i=this.enemies.remaining;this.ui.setEnemyCount(i),this.audio.neutralized(),e.cause==="head"?this.pushFeed("HOSTILE DOWN // HEADSHOT","head"):e.cause==="limb"?this.pushFeed("HOSTILE DOWN // LIMB",""):this.pushFeed("HOSTILE DOWN // INCAPACITATED",""),this.player.shake=Math.min(1,this.player.shake+.08),i===0&&this.state==="playing"&&(this.world.objective==="eliminate"?this.beginVictory():this.ui.toast(this.world.objective==="relay"?"\u5A01\u80C1\u5DF2\u89E3\u9664 \xB7 \u7EE7\u7EED\u4EFB\u52A1":"\u5A01\u80C1\u5DF2\u89E3\u9664\uFF0C\u7EE7\u7EED\u524D\u5F80\u5B89\u5168\u51FA\u53E3"))}onPlayerDamaged(t,e){let i=e==="limb"?"GRAZED":t>=2?"CRITICAL \u2014 MOVE":"HIT \u2014 TORSO";this.pushFeed(i,t>=2?"head":""),this.player.shake=Math.min(1.5,this.player.shake+(t>=2?.65:.25))}onPlayerDeath(t){this.state==="playing"&&(this.state="dying",this.input.enabled=!1,this.input.clear(),this.endCountdown=1.9,this.player.setWeaponVisible(!1),this.pushFeed(t==="head"?"FATAL // HEAD":"FATAL // BLOOD LOSS","head"))}resolveEnemyShot(t,{muzzle:e,targetPart:i,target:n,spread:r}){if(this.state!=="playing"&&this.state!=="dying"||this.player.dead)return;let o=t.position.clone().sub(this.camera.position),a=Am(1,0,0).applyQuaternion(this.camera.quaternion),c=Ju(o.normalize().dot(a),-1,1),l=t.position.distanceTo(this.player.position);this.audio.gunshot(!1,c,l),this.enemies.alertAll(t.position,"combat",26);let h=n.clone().sub(e).normalize(),d=new w().crossVectors(h,Am(0,1,0)).normalize(),p=new w().crossVectors(d,h).normalize(),f=h.clone().addScaledVector(d,(Math.random()-.5)*r*2).addScaledVector(p,(Math.random()-.5)*r*2).normalize(),u=new ji(e.clone(),f),x=this.player.getHeadSphere(),g=this.player.getBodySphere(),m=u.intersectSphere(x,new w),y=u.intersectSphere(g,new w),M=1/0,v=null,A=null;if(m){let _=e.distanceTo(m);_<M&&(M=_,v="head",A=m)}if(y){let _=e.distanceTo(y);_<M&&(M=_,v="body",A=y)}let S=this.world.raycastWorld(e,f,120),T=S?S.distance:1/0,P;if(v&&M<T?(P=A.clone(),this.effects.enemyTracer(e,P),this.player.takeDamage(v,t),v==="head"&&this.ui.damage(3)):S?(P=S.point.clone(),this.effects.enemyTracer(e,P),this.effects.impact(S.point,S)):(P=e.clone().addScaledVector(f,90),this.effects.enemyTracer(e,P)),!v){let _=this.player.getHeadSphere().center,b=Math.sqrt(u.distanceSqToPoint(_));b<2.8&&(this.audio.whiz(c,Math.max(.2,1-b/2.8)),this.player.shake=Math.min(1,this.player.shake+.12))}}pushFeed(t,e=""){this.ui.feed(t,e)}positionMenuCamera(t){if(this.menuTime+=t,this.world.id==="meridian"){let e=-.32+Math.sin(this.menuTime*.09)*.14;this.camera.position.set(11.4*Math.sin(e),4.4,11+11.4*Math.cos(e)),this.camera.rotation.order="YXZ",this.camera.lookAt(0,6.55,11),this.camera.rotateY(Math.atan(Math.min(.72,this.camera.aspect*.285)));return}if(this.world.id==="hotel"){this.camera.position.set(1.5+Math.sin(this.menuTime*.1)*.1,1.8,60.5),this.camera.rotation.order="YXZ",this.camera.lookAt(-2,1.25,56.5);return}this.camera.position.set(3.4+Math.sin(this.menuTime*.08)*.35,2.2,12.2),this.camera.rotation.order="YXZ",this.camera.lookAt(-1.2,1.8,-5)}update(t,e=t){if(this.state==="menu"){this.positionMenuCamera(t),this.world.update(t),this.effects.update(t);return}if(this.state==="playing"){if(this.runTime+=e,this.player.update(t),this.state!=="playing"||(this.updateMission(t),this.checkObjective()))return;this.debugNoAI||this.enemies.update(t),this.world.update(t),this.effects.update(t),this.ui.setEnemyCount(this.enemies.remaining);return}if(this.state==="dying"){this.player.update(t),this.enemies.update(t),this.world.update(t),this.effects.update(t),this.endCountdown-=t,this.endCountdown<=0&&(this.state="dead",this.finishRound(!1));return}this.state==="victory"&&(this.world.update(t),this.effects.update(t),this.enemies.updateCorpses(t),this.endCountdown-=t,this.endCountdown<=0&&(this.state="cleared",this.finishRound(!0)))}adaptResolution(t){if(this.state!=="playing"||this.quality!=="auto"||t>.25||(this.frameBudget.push(t),this.frameBudget.length<120))return;let e=this.frameBudget.sort((n,r)=>n-r)[60];this.frameBudget.length=0;let i=Ju(this.autoScale+(e>.021?-.1:e<.0175?.05:0),.7,1);i!==this.autoScale&&(this.autoScale=i,this.resize())}loop(){requestAnimationFrame(this.loop);let t=this.clock.getDelta(),e=Math.min(.05,t);if(this.dt=e,this.showroom.open){this.showroom.render(this.renderer,this.camera.aspect,e),this.input.endFrame();return}if(this.adaptResolution(t),this.update(e,t),(this.forceRender||this.state!=="paused"&&this.state!=="dead"&&this.state!=="cleared")&&(this.enemies.prepareRender(this.camera),this.renderer.render(this.scene,this.camera),this.forceRender=!1,!this.perf.hidden&&(this.perfFrames++,this.perfTime+=t,this.perfTime>=.5))){let i=Math.round(this.perfFrames/this.perfTime),{calls:n}=this.renderer.info.render;this.perf.textContent=i+" FPS   /   "+n+" CALLS   /   "+this.canvas.width+" \xD7 "+this.canvas.height,this.perfFrames=this.perfTime=0}this.input.endFrame()}debugStart(){this.startGame()}debugTeleport(t,e,i){return this.player.position.set(t,e,i),this.player.velocity.set(0,0,0),this.player.grounded=!0,this.player.updateCamera(0),this.player.getDebugState()}debugLook(t,e){return this.player.yaw=t,this.player.pitch=e,this.player.updateCamera(0),this.player.getDebugState()}debugAimAt(t,e="head"){let i=this.enemies.enemies[t];if(!i)return!1;let n=e==="head"?i.getHeadSphere().center.clone():i.getChestPoint(),r=this.player.getEyePosition(),o=n.clone().sub(r).normalize();return this.player.yaw=Math.atan2(-o.x,-o.z),this.player.pitch=Math.asin(Ju(o.y,-1,1)),this.player.updateCamera(0),!0}debugFire(){return this.player.tryFire(),this.player.getDebugState()}debugNeutralizeAll(){for(let t of this.enemies.enemies)t.neutralized||t.neutralize("head");return this.enemies.getDebugState()}debugDamage(t="body"){return this.player.takeDamage(t),this.player.getDebugState()}debugState(){return{state:this.state,stats:this.stats,runTime:this.runTime,player:this.player.getDebugState(),enemies:this.enemies.getDebugState(),pointerLocked:document.pointerLockElement===this.canvas,map:this.world.id,completed:[...this.mission.completed],checkpoint:!!this.checkpoint,objective:this.world.objective,exit:this.world.exit||null,exitDistance:this.world.exitDistance(this.player.position)}}};function mv(){try{let s=new ju,t=document.getElementById("boot-error");if(!s.renderer.getContext())throw new Error("WebGL unavailable");return t&&t.classList.add("hidden"),s}catch(s){let t=document.getElementById("boot-error");return t&&(t.classList.remove("hidden"),t.textContent=`LINE OF FIRE could not start.

This game needs WebGL. Try a current version of Chrome, Edge, or Firefox,
and make sure hardware acceleration is enabled.

`+String(s&&s.message?s.message:s)),console.error(s),null}}mv()});gv();})();
