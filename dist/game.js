(()=>{var Ue=(s,t)=>()=>(s&&(t=s(s=0)),t);var Qd=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);function Ni(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function Sc(s,t){return(s%t+t)%t}function jd(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function tf(s,t,e){return s!==t?(e-s)/(t-s):0}function ir(s,t,e){return(1-e)*s+e*t}function ef(s,t,e,i){return ir(s,t,1-Math.exp(-e*i))}function nf(s,t=1){return t-Math.abs(Sc(s,t*2)-t)}function sf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function rf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function of(s,t){return s+Math.floor(Math.random()*(t-s+1))}function af(s,t){return s+Math.random()*(t-s)}function lf(s){return s*(.5-Math.random())}function cf(s){s!==void 0&&(lh=s);let t=lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hf(s){return s*xs}function uf(s){return s*Ms}function df(s){return(s&s-1)===0&&s!==0}function ff(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function mf(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function _i(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function le(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function Ec(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pu(){let s=lr("canvas");return s.style.display="block",s}function bs(s){s in hh||(hh[s]=!0,console.warn(s))}function Iu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function gf(){let s={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(n.r=ys(n.r),n.g=ys(n.g),n.b=ys(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===rn?or:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Un]:{primaries:t,whitePoint:i,transfer:or,toXYZ:uh,fromXYZ:dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:i,transfer:he,toXYZ:uh,fromXYZ:dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),s}function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Co.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Sl(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Rn.fromArray(s,r);let a=n.x*Math.abs(Rn.x)+n.y*Math.abs(Rn.y)+n.z*Math.abs(Rn.z),c=t.dot(Rn),l=e.dot(Rn),h=i.dot(Rn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Nl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Cf(s,t,e,i,n,r,o,a){let c;if(t.side===Qe?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===Ji,a),c===null)return null;so.copy(a),so.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(so);return l<e.near||l>e.far?null:{distance:l,point:so.clone(),object:s}}function ro(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,to),s.getVertexPosition(c,eo),s.getVertexPosition(l,io);let h=Cf(s,t,e,i,to,eo,io,Sh);if(h){let u=new R;Fi.getBarycoord(Sh,to,eo,io,u),n&&(h.uv=Fi.getInterpolatedAttribute(n,a,c,l,u,new ct)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,c,l,u,new ct)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new R,materialIndex:0};Fi.getNormal(to,eo,io,f.normal),h.face=f,h.barycoord=u}return h}function Xn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function We(s){let t={};for(let e=0;e<s.length;e++){let i=Xn(s[e]);for(let n in i)t[n]=i[n]}return t}function Pf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}function lo(s,t,e,i,n,r){ms.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Ks.x=r*ms.x-n*ms.y,Ks.y=n*ms.x+r*ms.y):Ks.copy(ms),s.copy(t),s.x+=Ks.x,s.y+=Ks.y,s.applyMatrix4(Uu)}function fo(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(Fo.fromBufferAttribute(a,n),No.fromBufferAttribute(a,r),e.distanceSqToSegment(Fo,No,kl,Ih)>i)return;kl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(kl);if(!(l<t.near||l>t.far))return{distance:l,point:Ih.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function Fh(s,t,e,i,n,r,o){let a=Ql.distanceSqToPoint(s);if(a<e){let c=new R;Ql.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function wc(){let s=0,t=0,e=0,i=0;function n(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){n(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,n(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}function Nh(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,c=s*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*s+e}function Of(s,t){let e=1-s;return e*e*t}function zf(s,t){return 2*(1-s)*s*t}function Hf(s,t){return s*s*t}function nr(s,t,e,i){return Of(s,t)+zf(s,e)+Hf(s,i)}function kf(s,t){let e=1-s;return e*e*e*t}function Vf(s,t){let e=1-s;return 3*e*e*s*t}function Gf(s,t){return 3*(1-s)*s*s*t}function Wf(s,t){return s*s*s*t}function sr(s,t,e,i,n){return kf(s,t)+Vf(s,e)+Gf(s,i)+Wf(s,n)}function Xf(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Fu(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=$f(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<n;f+=e){let d=s[f],g=s[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Sr(r,o,e,a,c,l,0),o}function Fu(s,t,e,i,n){let r;if(n===ap(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=Bh(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Bh(o/i|0,s[o],s[o+1],r);return r&&Ls(r,r.next)&&(Tr(r),r=r.next),r}function On(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Ls(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Sr(s,t,e,i,n,r,o){if(!s)return;!o&&r&&ep(s,i,n,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Yf(s,i,n,r):qf(s)){t.push(c.i,s.i,l.i),Tr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Zf(On(s),t),Sr(s,t,e,i,n,r,2)):o===2&&Kf(s,t,e,i,n,r):Sr(On(s),t,e,i,n,r,1);break}}}function qf(s){let t=s.prev,e=s,i=s.next;if(Ae(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(n,r,o),u=Math.min(a,c,l),f=Math.max(n,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&er(n,a,r,c,o,l,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yf(s,t,e,i){let n=s.prev,r=s,o=s.next;if(Ae(n,r,o)>=0)return!1;let a=n.x,c=r.x,l=o.x,h=n.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=tc(d,g,t,e,i),E=tc(x,m,t,e,i),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=p&&M&&M.z<=E;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==n&&S!==o&&er(a,h,c,u,l,f,S.x,S.y)&&Ae(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==n&&M!==o&&er(a,h,c,u,l,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==n&&S!==o&&er(a,h,c,u,l,f,S.x,S.y)&&Ae(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=E;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==n&&M!==o&&er(a,h,c,u,l,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Zf(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Ls(i,n)&&Bu(i,e,e.next,n)&&Er(i,n)&&Er(n,i)&&(t.push(i.i,e.i,n.i),Tr(e),Tr(e.next),e=s=n),e=e.next}while(e!==s);return On(e)}function Kf(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sp(o,a)){let c=Ou(o,a);o=On(o,o.next),c=On(c,c.next),Sr(o,t,e,i,n,r,0),Sr(c,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function $f(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:s.length,l=Fu(s,a,c,i,!1);l===l.next&&(l.steiner=!0),n.push(np(l))}n.sort(Jf);for(let r=0;r<n.length;r++)e=Qf(n[r],e);return e}function Jf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Qf(s,t){let e=jf(s,t);if(!e)return t;let i=Ou(e,s);return On(i,i.next),On(e,e.next)}function jf(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Ls(s,e))return e;do{if(Ls(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Nu(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Er(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&tp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function tp(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function ep(s,t,e,i){let n=s;do n.z===0&&(n.z=tc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,ip(n)}function ip(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function tc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function np(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Nu(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function er(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&Nu(s,t,e,i,n,r,o,a)}function sp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!rp(s,t)&&(Er(s,t)&&Er(t,s)&&op(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||Ls(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ls(s,t){return s.x===t.x&&s.y===t.y}function Bu(s,t,e,i){let n=Mo(Ae(s,t,e)),r=Mo(Ae(s,t,i)),o=Mo(Ae(e,i,s)),a=Mo(Ae(e,i,t));return!!(n!==r&&o!==a||n===0&&vo(s,e,t)||r===0&&vo(s,i,t)||o===0&&vo(e,s,i)||a===0&&vo(e,t,i))}function vo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Mo(s){return s>0?1:s<0?-1:0}function rp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Bu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Er(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function op(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Ou(s,t){let e=ec(s.i,s.x,s.y),i=ec(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Bh(s,t,e,i){let n=ec(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Tr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ec(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ap(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}function Oh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function zh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function cp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function bo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function hp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Wh(s,t){return s.distance-t.distance}function oc(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)oc(r[o],t,e,!0)}}function Cc(s,t,e,i){let n=_p(i);switch(e){case xc:return s*t;case xa:return s*t/n.components*n.byteLength;case ya:return s*t/n.components*n.byteLength;case _c:return s*t*2/n.components*n.byteLength;case _a:return s*t*2/n.components*n.byteLength;case yc:return s*t*3/n.components*n.byteLength;case fi:return s*t*4/n.components*n.byteLength;case va:return s*t*4/n.components*n.byteLength;case Lr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ea:return Math.max(s,16)*Math.max(t,8)/4;case Ma:case Sa:return Math.max(s,8)*Math.max(t,8)/2;case Ta:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ga:case Wa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Xa:case qa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ya:case Za:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(s){switch(s){case Ci:case fc:return{byteLength:1,components:1};case Us:case pc:case Fs:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case bn:case pa:case Pi:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Xh,ac,qh,lc,ia,zi,Ji,Qe,ii,nn,Qi,Ri,cc,hc,Yh,pn,Zh,Kh,$h,Jh,Qh,jh,tu,eu,Eo,To,iu,nu,su,ru,ou,au,lu,cu,hu,na,sa,ra,Dn,oa,aa,la,ca,uc,uu,du,sn,fu,pu,mu,ha,gu,xu,yu,dc,Gn,Wn,ua,da,Pr,_s,fn,wo,ti,_u,Ir,Mi,fa,Mn,Ci,fc,pc,Us,pa,bn,Pi,Fs,ma,ga,Ns,mc,gc,xc,yc,fi,vs,Bs,xa,ya,_c,_a,va,Lr,Dr,Ur,Fr,Ma,ba,Sa,Ea,Ta,wa,Aa,Ra,Ca,Pa,Ia,La,Da,Ua,Fa,Na,Ba,Oa,za,Ha,ka,Va,Ga,Wa,Xa,qa,Ya,Za,rr,Ao,So,Zl,Kl,$l,vu,Mu,vc,bu,rn,me,Un,or,he,In,Jl,Su,Eu,Tu,Mc,wu,Au,Ru,Cu,Ro,bc,vi,ar,ji,Ve,lh,xs,Ms,Ee,ct,Ie,R,_l,ch,Dt,vl,hh,uh,dh,te,ts,Co,xf,Ss,yf,bl,Ke,ce,Po,Bi,cr,Io,$e,Xi,gi,Wr,es,is,ns,an,ln,An,Ws,Xr,qr,Rn,_f,Xs,El,Je,qi,Tl,Yr,cn,wl,Zr,Al,bi,Kt,ss,xi,vf,Mf,hn,Kr,ri,fh,ph,De,Es,bf,mh,rs,Yi,$r,qs,Sf,Ef,gh,xh,yh,_h,Tf,os,Rl,Fe,yi,Zi,Cl,Ki,as,ls,vh,Pl,Il,Ll,Dl,Ul,Fl,Fi,Lu,un,Jr,Nt,Ge,wf,Si,be,Le,Qr,Af,ge,hr,ur,re,Rf,di,Bl,cs,oi,Ys,He,ne,Mh,Cn,jr,bh,to,eo,io,Ol,no,Sh,so,ee,se,Du,If,Lf,Ei,dr,dn,Eh,Th,ke,hs,us,Lo,fr,Do,ve,Df,Ts,Fn,pr,mr,Ze,ws,mn,ds,Zs,fs,ps,ms,Ks,Uu,oo,$s,ao,wh,zl,Ah,Nn,Uo,As,gs,Rh,co,Ch,Uf,Js,Qs,gr,Hl,Ff,Nf,Ui,Pn,Bf,ho,Rs,Se,Fo,No,Ph,js,uo,kl,Ih,Ti,Lh,Dh,ai,Bn,Uh,Ql,po,mo,Cs,ei,xr,yr,Ps,gn,go,xo,Vl,yo,wi,li,Is,Bo,_o,Gl,Wl,Xl,Oo,_r,zo,vr,Ho,Mr,ko,br,jl,Vo,Oi,xn,ic,Ln,tn,lp,en,Ds,xe,Go,Wo,zn,Xo,qo,Yo,ci,yn,Zo,Ko,$o,wr,_n,Jo,Qo,zu,jo,Hn,kn,ql,Hh,kh,ta,Vh,tr,Yl,nc,Ai,Ar,sc,Rr,Vn,ea,Cr,Ac,up,Rc,dp,fp,pp,mp,gp,xp,yp,rc,_e,cy,Gh,vn,Pc=Ue(()=>{Xh=0,ac=1,qh=2,lc=1,ia=2,zi=3,Ji=0,Qe=1,ii=2,nn=0,Qi=1,Ri=2,cc=3,hc=4,Yh=5,pn=100,Zh=101,Kh=102,$h=103,Jh=104,Qh=200,jh=201,tu=202,eu=203,Eo=204,To=205,iu=206,nu=207,su=208,ru=209,ou=210,au=211,lu=212,cu=213,hu=214,na=0,sa=1,ra=2,Dn=3,oa=4,aa=5,la=6,ca=7,uc=0,uu=1,du=2,sn=0,fu=1,pu=2,mu=3,ha=4,gu=5,xu=6,yu=7,dc=300,Gn=301,Wn=302,ua=303,da=304,Pr=306,_s=1e3,fn=1001,wo=1002,ti=1003,_u=1004,Ir=1005,Mi=1006,fa=1007,Mn=1008,Ci=1009,fc=1010,pc=1011,Us=1012,pa=1013,bn=1014,Pi=1015,Fs=1016,ma=1017,ga=1018,Ns=1020,mc=35902,gc=35899,xc=1021,yc=1022,fi=1023,vs=1026,Bs=1027,xa=1028,ya=1029,_c=1030,_a=1031,va=1033,Lr=33776,Dr=33777,Ur=33778,Fr=33779,Ma=35840,ba=35841,Sa=35842,Ea=35843,Ta=36196,wa=37492,Aa=37496,Ra=37808,Ca=37809,Pa=37810,Ia=37811,La=37812,Da=37813,Ua=37814,Fa=37815,Na=37816,Ba=37817,Oa=37818,za=37819,Ha=37820,ka=37821,Va=36492,Ga=36494,Wa=36495,Xa=36283,qa=36284,Ya=36285,Za=36286,rr=2300,Ao=2301,So=2302,Zl=2400,Kl=2401,$l=2402,vu=3200,Mu=3201,vc=0,bu=1,rn="",me="srgb",Un="srgb-linear",or="linear",he="srgb",In=7680,Jl=519,Su=512,Eu=513,Tu=514,Mc=515,wu=516,Au=517,Ru=518,Cu=519,Ro=35044,bc="300 es",vi=2e3,ar=2001,ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lh=1234567,xs=Math.PI/180,Ms=180/Math.PI;Ee={DEG2RAD:xs,RAD2DEG:Ms,generateUUID:Ni,clamp:Zt,euclideanModulo:Sc,mapLinear:jd,inverseLerp:tf,lerp:ir,damp:ef,pingpong:nf,smoothstep:sf,smootherstep:rf,randInt:of,randFloat:af,randFloatSpread:lf,seededRandom:cf,degToRad:hf,radToDeg:uf,isPowerOfTwo:df,ceilPowerOfTwo:ff,floorPowerOfTwo:pf,setQuaternionFromProperEuler:mf,normalize:le,denormalize:_i},ct=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let I=Math.sqrt(S),A=Math.atan2(I,p*E);m=Math.sin(m*A)/I,a=Math.sin(a*A)/I}let M=a*E;if(c=c*m+f*M,l=l*m+d*M,h=h*m+g*M,u=u*m+x*M,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(r/2),f=c(i/2),d=c(n/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=n+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new R,ch=new Ie,Dt=class s{constructor(t,e,i,n,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],E=n[1],S=n[4],M=n[7],I=n[2],A=n[5],v=n[8];return r[0]=o*x+a*E+c*I,r[3]=o*m+a*S+c*A,r[6]=o*p+a*M+c*v,r[1]=l*x+h*E+u*I,r[4]=l*m+h*S+u*A,r[7]=l*p+h*M+u*v,r[2]=f*x+d*E+g*I,r[5]=f*m+d*S+g*A,r[8]=f*p+d*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vl.makeScale(t,e)),this}rotate(t){return this.premultiply(vl.makeRotation(-t)),this}translate(t,e){return this.premultiply(vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vl=new Dt;hh={};uh=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te=gf();Co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ts===void 0&&(ts=lr("canvas")),ts.width=t.width,ts.height=t.height;let n=ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xf=0,Ss=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ml(n[o].image)):r.push(Ml(n[o]))}else r=Ml(n);i.url=r}return e||(t.images[this.uuid]=i),i}};yf=0,bl=new R,Ke=class s extends ji{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=fn,n=fn,r=Mi,o=Mn,a=fi,c=Ci,l=s.DEFAULT_ANISOTROPY,h=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Ni(),this.name="",this.source=new Ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=dc;Ke.DEFAULT_ANISOTROPY=1;ce=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(d+1)/2,I=(p+1)/2,A=(h+f)/4,v=(u+x)/4,T=(g+m)/4;return S>M&&S>I?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=A/i,r=v/i):M>I?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=A/n,r=T/n):I<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(I),i=v/r,n=T/r),this.set(i,n,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new Ke(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ss(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends Po{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},cr=class extends Ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ti,this.minFilter=ti,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Io=class extends Ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ti,this.minFilter=ti,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$e=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wr.copy(i.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Xr.subVectors(this.max,Ws),es.subVectors(t.a,Ws),is.subVectors(t.b,Ws),ns.subVectors(t.c,Ws),an.subVectors(is,es),ln.subVectors(ns,is),An.subVectors(es,ns);let e=[0,-an.z,an.y,0,-ln.z,ln.y,0,-An.z,An.y,an.z,0,-an.x,ln.z,0,-ln.x,An.z,0,-An.x,-an.y,an.x,0,-ln.y,ln.x,0,-An.y,An.x,0];return!Sl(e,es,is,ns,Xr)||(e=[1,0,0,0,1,0,0,0,1],!Sl(e,es,is,ns,Xr))?!1:(qr.crossVectors(an,ln),e=[qr.x,qr.y,qr.z],Sl(e,es,is,ns,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new R,new R,new R,new R,new R,new R,new R,new R],gi=new R,Wr=new $e,es=new R,is=new R,ns=new R,an=new R,ln=new R,An=new R,Ws=new R,Xr=new R,qr=new R,Rn=new R;_f=new $e,Xs=new R,El=new R,Je=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_f.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Xs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(El)),this.expandByPoint(Xs.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qi=new R,Tl=new R,Yr=new R,cn=new R,wl=new R,Zr=new R,Al=new R,bi=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Tl.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),cn.copy(this.origin).sub(Tl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yr),a=cn.dot(this.direction),c=-cn.dot(Yr),l=cn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Tl).addScaledVector(Yr,f),d}intersectSphere(t,e){qi.subVectors(t.center,this.origin);let i=qi.dot(this.direction),n=qi.dot(qi)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,i,n,r){wl.subVectors(e,t),Zr.subVectors(i,t),Al.crossVectors(wl,Zr);let o=this.direction.dot(Al),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cn.subVectors(this.origin,t);let c=a*this.direction.dot(Zr.crossVectors(cn,Zr));if(c<0)return null;let l=a*this.direction.dot(wl.cross(cn));if(l<0||c+l>o)return null;let h=-a*cn.dot(Al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class s{constructor(t,e,i,n,r,o,a,c,l,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,i,n,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vf,t,Mf)}lookAt(t,e,i){let n=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),hn.crossVectors(i,ri),hn.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),hn.crossVectors(i,ri)),hn.normalize(),Kr.crossVectors(ri,hn),n[0]=hn.x,n[4]=Kr.x,n[8]=ri.x,n[1]=hn.y,n[5]=Kr.y,n[9]=ri.y,n[2]=hn.z,n[6]=Kr.z,n[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],E=i[3],S=i[7],M=i[11],I=i[15],A=n[0],v=n[4],T=n[8],y=n[12],_=n[1],C=n[5],L=n[9],U=n[13],N=n[2],H=n[6],k=n[10],$=n[14],V=n[3],ot=n[7],ft=n[11],_t=n[15];return r[0]=o*A+a*_+c*N+l*V,r[4]=o*v+a*C+c*H+l*ot,r[8]=o*T+a*L+c*k+l*ft,r[12]=o*y+a*U+c*$+l*_t,r[1]=h*A+u*_+f*N+d*V,r[5]=h*v+u*C+f*H+d*ot,r[9]=h*T+u*L+f*k+d*ft,r[13]=h*y+u*U+f*$+d*_t,r[2]=g*A+x*_+m*N+p*V,r[6]=g*v+x*C+m*H+p*ot,r[10]=g*T+x*L+m*k+p*ft,r[14]=g*y+x*U+m*$+p*_t,r[3]=E*A+S*_+M*N+I*V,r[7]=E*v+S*C+M*H+I*ot,r[11]=E*T+S*L+M*k+I*ft,r[15]=E*y+S*U+M*$+I*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-n*l*u-r*a*f+i*l*f+n*a*d-i*c*d)+x*(+e*c*d-e*l*f+r*o*f-n*o*d+n*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-n*a*h-e*c*u+e*a*f+n*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],E=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,S=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,M=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,I=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,A=e*E+i*S+n*M+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/A;return t[0]=E*v,t[1]=(x*f*r-u*m*r-x*n*d+i*m*d+u*n*p-i*f*p)*v,t[2]=(a*m*r-x*c*r+x*n*l-i*m*l-a*n*p+i*c*p)*v,t[3]=(u*c*r-a*f*r-u*n*l+i*f*l+a*n*d-i*c*d)*v,t[4]=S*v,t[5]=(h*m*r-g*f*r+g*n*d-e*m*d-h*n*p+e*f*p)*v,t[6]=(g*c*r-o*m*r-g*n*l+e*m*l+o*n*p-e*c*p)*v,t[7]=(o*f*r-h*c*r+h*n*l-e*f*l-o*n*d+e*c*d)*v,t[8]=M*v,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*v,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*p+e*a*p)*v,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*v,t[12]=I*v,t[13]=(h*x*n-g*u*n+g*i*f-e*x*f-h*i*m+e*u*m)*v,t[14]=(g*a*n-o*x*n-g*i*c+e*x*c+o*i*m-e*a*m)*v,t[15]=(o*u*n-h*a*n+h*i*c-e*u*c-o*i*f+e*a*f)*v,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,E=c*l,S=c*h,M=c*u,I=i.x,A=i.y,v=i.z;return n[0]=(1-(x+p))*I,n[1]=(d+M)*I,n[2]=(g-S)*I,n[3]=0,n[4]=(d-M)*A,n[5]=(1-(f+p))*A,n[6]=(m+E)*A,n[7]=0,n[8]=(g+S)*v,n[9]=(m-E)*v,n[10]=(1-(f+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=ss.set(n[0],n[1],n[2]).length(),o=ss.set(n[4],n[5],n[6]).length(),a=ss.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],xi.copy(this);let l=1/r,h=1/o,u=1/a;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=vi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===vi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ar)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=vi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===vi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ar)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ss=new R,xi=new Kt,vf=new R(0,0,0),Mf=new R(1,1,1),hn=new R,Kr=new R,ri=new R,fh=new Kt,ph=new Ie,De=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ph.setFromEuler(this),this.setFromQuaternion(ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};De.DEFAULT_ORDER="XYZ";Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bf=0,mh=new R,rs=new Ie,Yi=new Kt,$r=new R,qs=new R,Sf=new R,Ef=new Ie,gh=new R(1,0,0),xh=new R(0,1,0),yh=new R(0,0,1),_h={type:"added"},Tf={type:"removed"},os={type:"childadded",child:null},Rl={type:"childremoved",child:null},Fe=class s extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new De,i=new Ie,n=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Dt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(gh,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return mh.copy(t).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gh,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$r.copy(t):$r.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(qs,$r,this.up):Yi.lookAt($r,qs,this.up),this.quaternion.setFromRotationMatrix(Yi),n&&(Yi.extractRotation(n.matrixWorld),rs.setFromRotationMatrix(Yi),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Fe.DEFAULT_UP=new R(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;yi=new R,Zi=new R,Cl=new R,Ki=new R,as=new R,ls=new R,vh=new R,Pl=new R,Il=new R,Ll=new R,Dl=new ce,Ul=new ce,Fl=new ce,Fi=class s{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),yi.subVectors(t,e),n.cross(yi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){yi.subVectors(n,e),Zi.subVectors(i,e),Cl.subVectors(t,e);let o=yi.dot(yi),a=yi.dot(Zi),c=yi.dot(Cl),l=Zi.dot(Zi),h=Zi.dot(Cl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return Dl.setScalar(0),Ul.setScalar(0),Fl.setScalar(0),Dl.fromBufferAttribute(t,e),Ul.fromBufferAttribute(t,i),Fl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(t,e,i,n){return yi.subVectors(i,e),Zi.subVectors(t,e),yi.cross(Zi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),yi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;as.subVectors(n,i),ls.subVectors(r,i),Pl.subVectors(t,i);let c=as.dot(Pl),l=ls.dot(Pl);if(c<=0&&l<=0)return e.copy(i);Il.subVectors(t,n);let h=as.dot(Il),u=ls.dot(Il);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(as,o);Ll.subVectors(t,r);let d=as.dot(Ll),g=ls.dot(Ll);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(ls,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return vh.subVectors(r,n),a=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(vh,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(as,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},Jr={h:0,s:0,l:0};Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=Sc(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Nl(o,r,t+1/3),this.g=Nl(o,r,t),this.b=Nl(o,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=me){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let i=Lu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return te.workingToColorSpace(Ge.copy(this),t),Math.round(Zt(Ge.r*255,0,255))*65536+Math.round(Zt(Ge.g*255,0,255))*256+Math.round(Zt(Ge.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ge.copy(this),e);let i=Ge.r,n=Ge.g,r=Ge.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=me){te.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,n=Ge.b;return t!==me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(Jr);let i=ir(un.h,Jr.h,e),n=ir(un.s,Jr.s,e),r=ir(un.l,Jr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Nt;Nt.NAMES=Lu;wf=0,Si=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Qi,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=To,this.blendEquation=pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Dn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=In,this.stencilZFail=In,this.stencilZPass=In,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Eo&&(i.blendSrc=this.blendSrc),this.blendDst!==To&&(i.blendDst=this.blendDst),this.blendEquation!==pn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==In&&(i.stencilFail=this.stencilFail),this.stencilZFail!==In&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==In&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},be=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new De,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Le=new R,Qr=new ct,Af=0,ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ro,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ro&&(t.usage=this.usage),t}},hr=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}},ur=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}},re=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Rf=0,di=new Kt,Bl=new Fe,cs=new R,oi=new $e,Ys=new $e,He=new R,ne=class s extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ec(t)?ur:hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Dt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(oi.min,Ys.min),oi.expandByPoint(He),He.addVectors(oi.max,Ys.max),oi.expandByPoint(He)):(oi.expandByPoint(Ys.min),oi.expandByPoint(Ys.max))}oi.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)He.fromBufferAttribute(a,l),c&&(cs.fromBufferAttribute(t,l),He.add(cs)),n=Math.max(n,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new R,c[T]=new R;let l=new R,h=new R,u=new R,f=new ct,d=new ct,g=new ct,x=new R,m=new R;function p(T,y,_){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(x),a[y].add(x),a[_].add(x),c[T].add(m),c[y].add(m),c[_].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let T=0,y=E.length;T<y;++T){let _=E[T],C=_.start,L=_.count;for(let U=C,N=C+L;U<N;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let S=new R,M=new R,I=new R,A=new R;function v(T){I.fromBufferAttribute(n,T),A.copy(I);let y=a[T];S.copy(y),S.sub(I.multiplyScalar(I.dot(y))).normalize(),M.crossVectors(A,y);let C=M.dot(c[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,C)}for(let T=0,y=E.length;T<y;++T){let _=E[T],C=_.start,L=_.count;for(let U=C,N=C+L;U<N;U+=3)v(t.getX(U+0)),v(t.getX(U+1)),v(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mh=new Kt,Cn=new bi,jr=new Je,bh=new R,to=new R,eo=new R,io=new R,Ol=new R,no=new R,Sh=new R,so=new R,ee=class extends Fe{constructor(t=new ne,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){no.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ol.fromBufferAttribute(u,t),o?no.addScaledVector(Ol,h):no.addScaledVector(Ol.sub(e),h))}e.add(no)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(r),Cn.copy(t.ray).recast(t.near),!(jr.containsPoint(Cn.origin)===!1&&(Cn.intersectSphere(jr,bh)===null||Cn.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Mh.copy(r).invert(),Cn.copy(t.ray).applyMatrix4(Mh),!(i.boundingBox!==null&&Cn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=E,I=S;M<I;M+=3){let A=a.getX(M),v=a.getX(M+1),T=a.getX(M+2);n=ro(this,p,t,i,l,h,u,A,v,T),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let E=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);n=ro(this,o,t,i,l,h,u,E,S,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=E,I=S;M<I;M+=3){let A=M,v=M+1,T=M+2;n=ro(this,p,t,i,l,h,u,A,v,T),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let E=m,S=m+1,M=m+2;n=ro(this,o,t,i,l,h,u,E,S,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};se=class s extends ne{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(x,m,p,E,S,M,I,A,v,T,y){let _=M/v,C=I/T,L=M/2,U=I/2,N=A/2,H=v+1,k=T+1,$=0,V=0,ot=new R;for(let ft=0;ft<k;ft++){let _t=ft*C-U;for(let Ut=0;Ut<H;Ut++){let Gt=Ut*_-L;ot[x]=Gt*E,ot[m]=_t*S,ot[p]=N,l.push(ot.x,ot.y,ot.z),ot[x]=0,ot[m]=0,ot[p]=A>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Ut/v),u.push(1-ft/T),$+=1}}for(let ft=0;ft<T;ft++)for(let _t=0;_t<v;_t++){let Ut=f+_t+H*ft,Gt=f+_t+H*(ft+1),Jt=f+(_t+1)+H*(ft+1),Qt=f+(_t+1)+H*ft;c.push(Ut,Gt,Qt),c.push(Gt,Jt,Qt),V+=6}a.addGroup(d,V,y),d+=V,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Du={clone:Xn,merge:We},If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xn(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},dr=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dn=new R,Eh=new ct,Th=new ct,ke=class extends dr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dn.x,dn.y).multiplyScalar(-t/dn.z),dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dn.x,dn.y).multiplyScalar(-t/dn.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Th),e.subVectors(Th,Eh)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,Lo=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ke(hs,us,t,e);n.layers=this.layers,this.add(n);let r=new ke(hs,us,t,e);r.layers=this.layers,this.add(r);let o=new ke(hs,us,t,e);o.layers=this.layers,this.add(o);let a=new ke(hs,us,t,e);a.layers=this.layers,this.add(a);let c=new ke(hs,us,t,e);c.layers=this.layers,this.add(c);let l=new ke(hs,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fr=class extends Ke{constructor(t=[],e=Gn,i,n,r,o,a,c,l,h){super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Do=class extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new fr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new se(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:Xn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:nn});r.uniforms.tEquirect.value=e;let o=new ee(n,r),a=e.minFilter;return e.minFilter===Mn&&(e.minFilter=Mi),new Lo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},ve=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Df={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fn=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},pr=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new De,this.environmentIntensity=1,this.environmentRotation=new De,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},mr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ro,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ze=new R,ws=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mn=class extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs=new R,fs=new R,ps=new R,ms=new ct,Ks=new ct,Uu=new Kt,oo=new R,$s=new R,ao=new R,wh=new ct,zl=new ct,Ah=new ct,Nn=class extends Fe{constructor(t=new mn){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mr(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new ws(i,3,0,!1)),ds.setAttribute("uv",new ws(i,2,3,!1))}this.geometry=ds,this.material=t,this.center=new ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),Uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;lo(oo.set(-.5,-.5,0),ps,o,fs,n,r),lo($s.set(.5,-.5,0),ps,o,fs,n,r),lo(ao.set(.5,.5,0),ps,o,fs,n,r),wh.set(0,0),zl.set(1,0),Ah.set(1,1);let a=t.ray.intersectTriangle(oo,$s,ao,!1,Zs);if(a===null&&(lo($s.set(-.5,.5,0),ps,o,fs,n,r),zl.set(0,1),a=t.ray.intersectTriangle(oo,ao,$s,!1,Zs),a===null))return;let c=t.ray.origin.distanceTo(Zs);c<t.near||c>t.far||e.push({distance:c,point:Zs.clone(),uv:Fi.getInterpolation(Zs,oo,$s,ao,wh,zl,Ah,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Uo=class extends Ke{constructor(t=null,e=1,i=1,n,r,o,a,c,l=ti,h=ti,u,f){super(null,o,a,c,l,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},As=class extends ge{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new Kt,Rh=new Kt,co=[],Ch=new $e,Uf=new Kt,Js=new ee,Qs=new Je,gr=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Uf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $e),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),Ch.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Ch)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Je),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),Qs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(i),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,gs),Rh.multiplyMatrices(i,gs),Js.matrixWorld=Rh,Js.raycast(t,co);for(let o=0,a=co.length;o<a;o++){let c=co[o];c.instanceId=r,c.object=this,e.push(c)}co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uo(new Float32Array(n*this.count),n,this.count,xa,Pi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hl=new R,Ff=new R,Nf=new Dt,Ui=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Hl.subVectors(i,e).cross(Ff.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Hl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Nf.getNormalMatrix(t),n=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pn=new Je,Bf=new ct(.5,.5),ho=new R,Rs=class{constructor(t=new Ui,e=new Ui,i=new Ui,n=new Ui,r=new Ui,o=new Ui){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],E=r[12],S=r[13],M=r[14],I=r[15];if(n[0].setComponents(l-o,d-h,p-g,I-E).normalize(),n[1].setComponents(l+o,d+h,p+g,I+E).normalize(),n[2].setComponents(l+a,d+u,p+x,I+S).normalize(),n[3].setComponents(l-a,d-u,p-x,I-S).normalize(),i)n[4].setComponents(c,f,m,M).normalize(),n[5].setComponents(l-c,d-f,p-m,I-M).normalize();else if(n[4].setComponents(l-c,d-f,p-m,I-M).normalize(),e===vi)n[5].setComponents(l+c,d+f,p+m,I+M).normalize();else if(e===ar)n[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pn)}intersectsSprite(t){Pn.center.set(0,0,0);let e=Bf.distanceTo(t.center);return Pn.radius=.7071067811865476+e,Pn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ho.x=n.normal.x>0?t.max.x:t.min.x,ho.y=n.normal.y>0?t.max.y:t.min.y,ho.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Se=class extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fo=new R,No=new R,Ph=new Kt,js=new bi,uo=new Je,kl=new R,Ih=new R,Ti=class extends Fe{constructor(t=new ne,e=new Se){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Fo.fromBufferAttribute(e,n-1),No.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Fo.distanceTo(No);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(n),uo.radius+=r,t.ray.intersectsSphere(uo)===!1)return;Ph.copy(n).invert(),js.copy(t.ray).applyMatrix4(Ph);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),E=h.getX(x+1),S=fo(this,t,js,c,p,E,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=fo(this,t,js,c,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=fo(this,t,js,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=fo(this,t,js,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Lh=new R,Dh=new R,ai=class extends Ti{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Lh.fromBufferAttribute(e,n),Dh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Lh.distanceTo(Dh);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bn=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uh=new Kt,Ql=new bi,po=new Je,mo=new R,Cs=class extends Fe{constructor(t=new ne,e=new Bn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(n),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;Uh.copy(n).invert(),Ql.copy(t.ray).applyMatrix4(Uh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);mo.fromBufferAttribute(u,m),Fh(mo,m,c,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)mo.fromBufferAttribute(u,g),Fh(mo,g,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ei=class extends Ke{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xr=class extends Ke{constructor(t,e,i=bn,n,r,o,a=ti,c=ti,l,h=vs,u=1){if(h!==vs&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ps=class s extends ne{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new R,h=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gn=class s extends ne{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;E(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function E(){let M=new R,I=new R,A=0,v=(e-t)/i;for(let T=0;T<=r;T++){let y=[],_=T/r,C=_*(e-t)+t;for(let L=0;L<=n;L++){let U=L/n,N=U*c+a,H=Math.sin(N),k=Math.cos(N);I.x=C*H,I.y=-_*i+m,I.z=C*k,u.push(I.x,I.y,I.z),M.set(H,v,k).normalize(),f.push(M.x,M.y,M.z),d.push(U,1-_),y.push(g++)}x.push(y)}for(let T=0;T<n;T++)for(let y=0;y<r;y++){let _=x[y][T],C=x[y+1][T],L=x[y+1][T+1],U=x[y][T+1];(t>0||y!==0)&&(h.push(_,C,U),A+=3),(e>0||y!==r-1)&&(h.push(C,L,U),A+=3)}l.addGroup(p,A,0),p+=A}function S(M){let I=g,A=new ct,v=new R,T=0,y=M===!0?t:e,_=M===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let C=g;for(let L=0;L<=n;L++){let N=L/n*c+a,H=Math.cos(N),k=Math.sin(N);v.x=y*k,v.y=m*_,v.z=y*H,u.push(v.x,v.y,v.z),f.push(0,_,0),A.x=H*.5+.5,A.y=k*.5*_+.5,d.push(A.x,A.y),g++}for(let L=0;L<n;L++){let U=I+L,N=C+L;M===!0?h.push(N,N+1,U):h.push(N+1,N,U),T+=3}l.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=new R,xo=new R,Vl=new R,yo=new Fi,wi=class extends ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(xs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=yo;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),yo.getNormal(Vl),u[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let E=0;E<3;E++){let S=(E+1)%3,M=u[E],I=u[S],A=yo[h[E]],v=yo[h[S]],T=`${M}_${I}`,y=`${I}_${M}`;y in f&&f[y]?(Vl.dot(f[y].normal)<=r&&(d.push(A.x,A.y,A.z),d.push(v.x,v.y,v.z)),f[y]=null):T in f||(f[T]={index0:l[E],index1:l[S],normal:Vl.clone()})}}for(let g in f)if(f[g]){let{index0:x,index1:m}=f[g];go.fromBufferAttribute(a,x),xo.fromBufferAttribute(a,m),d.push(go.x,go.y,go.z),d.push(xo.x,xo.y,xo.z)}this.setAttribute("position",new re(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),c=e||(o.isVector2?new ct:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new R,n=[],r=[],o=[],a=new R,c=new Kt;for(let d=0;d<=t;d++){let g=d/t;n[d]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(n[g],d*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Is=class extends li{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bo=class extends Is{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};_o=new R,Gl=new wc,Wl=new wc,Xl=new wc,Oo=class extends li{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new R){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%r]:(_o.subVectors(n[0],n[1]).add(n[0]),l=_o);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(_o.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=_o),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Gl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Wl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Xl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Wl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Xl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Gl.calc(c),Wl.calc(c),Xl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new R().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};_r=class extends li{constructor(t=new ct,e=new ct,i=new ct,n=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(sr(t,n.x,r.x,o.x,a.x),sr(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends li{constructor(t=new R,e=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new R){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(sr(t,n.x,r.x,o.x,a.x),sr(t,n.y,r.y,o.y,a.y),sr(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends li{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends li{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends li{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(nr(t,n.x,r.x,o.x),nr(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends li{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(nr(t,n.x,r.x,o.x),nr(t,n.y,r.y,o.y),nr(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,c=n[o===0?o:o-1],l=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Nh(a,c.x,l.x,h.x,u.x),Nh(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ct().fromArray(n))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:Oo,CubicBezierCurve:_r,CubicBezierCurve3:zo,EllipseCurve:Is,LineCurve:vr,LineCurve3:Ho,QuadraticBezierCurve:Mr,QuadraticBezierCurve3:ko,SplineCurve:br}),Vo=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new jl[n.type]().fromJSON(n))}return this}},Oi=class extends Vo{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new vr(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Mr(this.currentPoint.clone(),new ct(t,e),new ct(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new _r(this.currentPoint.clone(),new ct(t,e),new ct(i,n),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new br(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,r,o,a,c),this}absellipse(t,e,i,n,r,o,a,c){let l=new Is(t,e,i,n,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xn=class extends Oi{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Oi().fromJSON(n))}return this}};ic=class{static triangulate(t,e,i=2){return Xf(t,e,i)}},Ln=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Oh(t),zh(i,t);let o=t.length;e.forEach(Oh);for(let c=0;c<e.length;c++)n.push(o),o+=e[c].length,zh(i,e[c]);let a=ic.triangulate(i,n);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};tn=class s extends ne{constructor(t=new xn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new re(n,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:lp,S,M=!1,I,A,v,T;p&&(S=p.getSpacedPoints(h),M=!0,f=!1,I=p.computeFrenetFrames(h,!1),A=new R,v=new R,T=new R),f||(m=0,d=0,g=0,x=0);let y=a.extractPoints(l),_=y.shape,C=y.holes;if(!Ln.isClockWise(_)){_=_.reverse();for(let et=0,Q=C.length;et<Q;et++){let K=C[et];Ln.isClockWise(K)&&(C[et]=K.reverse())}}function U(et){let K=10000000000000001e-36,Z=et[0];for(let ht=1;ht<=et.length;ht++){let it=ht%et.length,ut=et[it],zt=ut.x-Z.x,Ot=ut.y-Z.y,P=zt*zt+Ot*Ot,b=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(Z.x),Math.abs(Z.y)),z=K*b*b;if(P<=z){et.splice(it,1),ht--;continue}Z=ut}}U(_),C.forEach(U);let N=C.length,H=_;for(let et=0;et<N;et++){let Q=C[et];_=_.concat(Q)}function k(et,Q,K){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(Q,K)}let $=_.length;function V(et,Q,K){let Z,ht,it,ut=et.x-Q.x,zt=et.y-Q.y,Ot=K.x-et.x,P=K.y-et.y,b=ut*ut+zt*zt,z=ut*P-zt*Ot;if(Math.abs(z)>Number.EPSILON){let X=Math.sqrt(b),tt=Math.sqrt(Ot*Ot+P*P),q=Q.x-zt/X,Rt=Q.y+ut/X,lt=K.x-P/tt,Tt=K.y+Ot/tt,wt=((lt-q)*P-(Tt-Rt)*Ot)/(ut*P-zt*Ot);Z=q+ut*wt-et.x,ht=Rt+zt*wt-et.y;let nt=Z*Z+ht*ht;if(nt<=2)return new ct(Z,ht);it=Math.sqrt(nt/2)}else{let X=!1;ut>Number.EPSILON?Ot>Number.EPSILON&&(X=!0):ut<-Number.EPSILON?Ot<-Number.EPSILON&&(X=!0):Math.sign(zt)===Math.sign(P)&&(X=!0),X?(Z=-zt,ht=ut,it=Math.sqrt(b)):(Z=ut,ht=zt,it=Math.sqrt(b/2))}return new ct(Z/it,ht/it)}let ot=[];for(let et=0,Q=H.length,K=Q-1,Z=et+1;et<Q;et++,K++,Z++)K===Q&&(K=0),Z===Q&&(Z=0),ot[et]=V(H[et],H[K],H[Z]);let ft=[],_t,Ut=ot.concat();for(let et=0,Q=N;et<Q;et++){let K=C[et];_t=[];for(let Z=0,ht=K.length,it=ht-1,ut=Z+1;Z<ht;Z++,it++,ut++)it===ht&&(it=0),ut===ht&&(ut=0),_t[Z]=V(K[Z],K[it],K[ut]);ft.push(_t),Ut=Ut.concat(_t)}let Gt;if(m===0)Gt=Ln.triangulateShape(H,C);else{let et=[],Q=[];for(let K=0;K<m;K++){let Z=K/m,ht=d*Math.cos(Z*Math.PI/2),it=g*Math.sin(Z*Math.PI/2)+x;for(let ut=0,zt=H.length;ut<zt;ut++){let Ot=k(H[ut],ot[ut],it);vt(Ot.x,Ot.y,-ht),Z===0&&et.push(Ot)}for(let ut=0,zt=N;ut<zt;ut++){let Ot=C[ut];_t=ft[ut];let P=[];for(let b=0,z=Ot.length;b<z;b++){let X=k(Ot[b],_t[b],it);vt(X.x,X.y,-ht),Z===0&&P.push(X)}Z===0&&Q.push(P)}}Gt=Ln.triangulateShape(et,Q)}let Jt=Gt.length,Qt=g+x;for(let et=0;et<$;et++){let Q=f?k(_[et],Ut[et],Qt):_[et];M?(v.copy(I.normals[0]).multiplyScalar(Q.x),A.copy(I.binormals[0]).multiplyScalar(Q.y),T.copy(S[0]).add(v).add(A),vt(T.x,T.y,T.z)):vt(Q.x,Q.y,0)}for(let et=1;et<=h;et++)for(let Q=0;Q<$;Q++){let K=f?k(_[Q],Ut[Q],Qt):_[Q];M?(v.copy(I.normals[et]).multiplyScalar(K.x),A.copy(I.binormals[et]).multiplyScalar(K.y),T.copy(S[et]).add(v).add(A),vt(T.x,T.y,T.z)):vt(K.x,K.y,u/h*et)}for(let et=m-1;et>=0;et--){let Q=et/m,K=d*Math.cos(Q*Math.PI/2),Z=g*Math.sin(Q*Math.PI/2)+x;for(let ht=0,it=H.length;ht<it;ht++){let ut=k(H[ht],ot[ht],Z);vt(ut.x,ut.y,u+K)}for(let ht=0,it=C.length;ht<it;ht++){let ut=C[ht];_t=ft[ht];for(let zt=0,Ot=ut.length;zt<Ot;zt++){let P=k(ut[zt],_t[zt],Z);M?vt(P.x,P.y+S[h-1].y,S[h-1].x+K):vt(P.x,P.y,u+K)}}}Y(),J();function Y(){let et=n.length/3;if(f){let Q=0,K=$*Q;for(let Z=0;Z<Jt;Z++){let ht=Gt[Z];bt(ht[2]+K,ht[1]+K,ht[0]+K)}Q=h+m*2,K=$*Q;for(let Z=0;Z<Jt;Z++){let ht=Gt[Z];bt(ht[0]+K,ht[1]+K,ht[2]+K)}}else{for(let Q=0;Q<Jt;Q++){let K=Gt[Q];bt(K[2],K[1],K[0])}for(let Q=0;Q<Jt;Q++){let K=Gt[Q];bt(K[0]+$*h,K[1]+$*h,K[2]+$*h)}}i.addGroup(et,n.length/3-et,0)}function J(){let et=n.length/3,Q=0;gt(H,Q),Q+=H.length;for(let K=0,Z=C.length;K<Z;K++){let ht=C[K];gt(ht,Q),Q+=ht.length}i.addGroup(et,n.length/3-et,1)}function gt(et,Q){let K=et.length;for(;--K>=0;){let Z=K,ht=K-1;ht<0&&(ht=et.length-1);for(let it=0,ut=h+m*2;it<ut;it++){let zt=$*it,Ot=$*(it+1),P=Q+Z+zt,b=Q+ht+zt,z=Q+ht+Ot,X=Q+Z+Ot;Yt(P,b,z,X)}}}function vt(et,Q,K){c.push(et),c.push(Q),c.push(K)}function bt(et,Q,K){fe(et),fe(Q),fe(K);let Z=n.length/3,ht=E.generateTopUV(i,n,Z-3,Z-2,Z-1);D(ht[0]),D(ht[1]),D(ht[2])}function Yt(et,Q,K,Z){fe(et),fe(Q),fe(Z),fe(Q),fe(K),fe(Z);let ht=n.length/3,it=E.generateSideWallUV(i,n,ht-6,ht-3,ht-2,ht-1);D(it[0]),D(it[1]),D(it[3]),D(it[1]),D(it[2]),D(it[3])}function fe(et){n.push(c[et*3+0]),n.push(c[et*3+1]),n.push(c[et*3+2])}function D(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return cp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new jl[n.type]().fromJSON(n)),new s(i,t.options)}},lp={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[n*3],h=t[n*3+1];return[new ct(r,o),new ct(a,c),new ct(l,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ct(o,1-c),new ct(l,1-u),new ct(f,1-g),new ct(x,1-p)]:[new ct(a,1-c),new ct(h,1-u),new ct(d,1-g),new ct(m,1-p)]}};en=class s extends ne{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let E=p*f-o;for(let S=0;S<l;S++){let M=S*u-r;g.push(M,-E,0),x.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let S=E+l*p,M=E+l*(p+1),I=E+1+l*(p+1),A=E+1+l*p;d.push(S,M,A),d.push(M,I,A)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ds=class s extends ne{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],c=[],l=[],h=new R,u=new R,f=new R;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){let x=g/n*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/n),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){let x=(n+1)*d+g-1,m=(n+1)*(d-1)+g-1,p=(n+1)*(d-1)+g,E=(n+1)*d+g;o.push(x,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},xe=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new De,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Go=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};zn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends zn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,a=2*e-i;break;case $l:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kl:o=t,c=2*i-e;break;case $l:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,M=d*m-d*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+E*o[l+I]+S*o[c+I]+M*o[u+I];return r}},qo=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Yo=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(e,this.TimeBufferType),this.values=bo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case Ao:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&hp(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===So,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Ao;yn=class extends ci{constructor(t,e,i){super(t,e,i)}};yn.prototype.ValueTypeName="bool";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=rr;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;Zo=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};Zo.prototype.ValueTypeName="color";Ko=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};Ko.prototype.ValueTypeName="number";$o=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},wr=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;_n=class extends ci{constructor(t,e,i){super(t,e,i)}};_n.prototype.ValueTypeName="string";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=rr;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;Jo=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};Jo.prototype.ValueTypeName="vector";Qo=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zu=new Qo,jo=class{constructor(t){this.manager=t!==void 0?t:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";Hn=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},kn=class extends Hn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ql=new Kt,Hh=new R,kh=new R,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hh),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vh=new Kt,tr=new R,Yl=new R,nc=class extends ta{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),i.position.copy(tr),Yl.copy(i.position),Yl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Yl),i.updateMatrixWorld(),n.makeTranslation(-tr.x,-tr.y,-tr.z),Vh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,i.coordinateSystem,i.reversedDepth)}},Ai=class extends Hn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ar=class extends dr{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sc=class extends ta{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Hn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new sc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Vn=class extends Hn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},ea=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Cr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Ac="\\[\\]\\.:\\/",up=new RegExp("["+Ac+"]","g"),Rc="[^"+Ac+"]",dp="[^"+Ac.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Rc),pp=/(WCOD+)?/.source.replace("WCOD",dp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),xp=new RegExp("^"+fp+pp+mp+gp+"$"),yp=["material","materials","bones","map"],rc=class{constructor(t,e,i){let n=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(up,"")}static parseTrackName(t){let e=xp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);yp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=rc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];cy=new Float32Array(1),Gh=new Kt,vn=class{constructor(t,e,i=0,n=1/0){this.ray=new bi(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gh),this}intersectObject(t,e=!0,i=[]){return oc(t,this,i,e),i.sort(Wh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)oc(t[n],this,i,e);return i.sort(Wh),i}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function cd(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ep(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}function rg(s,t,e,i,n,r,o){let a=new Nt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function x(S){let M=!1,I=g(S);I===null?p(a,c):I&&I.isColor&&(p(I,1),M=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,M){let I=g(M);I&&(I.isCubeTexture||I.mapping===Pr)?(h===void 0&&(h=new ee(new se(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:Xn(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,v,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),qn.copy(M.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(qn)),h.material.toneMapped=te.getTransfer(I.colorSpace)!==he,(u!==I||f!==I.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,d=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new ee(new en(2,2),new Ei({name:"BackgroundMaterial",uniforms:Xn(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=te.getTransfer(I.colorSpace)!==he,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=I,f=I.version,d=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(Ka,Tc(s)),i.buffers.color.setClear(Ka.r,Ka.g,Ka.b,M,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:x,addToRenderList:m,dispose:E}}function og(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(_,C,L,U,N){let H=!1,k=u(U,L,C);r!==k&&(r=k,l(r.object)),H=d(_,U,L,N),H&&g(_,U,L,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(_,C,L,U),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return s.createVertexArray()}function l(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,C,L){let U=L.wireframe===!0,N=i[_.id];N===void 0&&(N={},i[_.id]=N);let H=N[C.id];H===void 0&&(H={},N[C.id]=H);let k=H[U];return k===void 0&&(k=f(c()),H[U]=k),k}function f(_){let C=[],L=[],U=[];for(let N=0;N<e;N++)C[N]=0,L[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:_,attributes:{},index:null}}function d(_,C,L,U){let N=r.attributes,H=C.attributes,k=0,$=L.getAttributes();for(let V in $)if($[V].location>=0){let ft=N[V],_t=H[V];if(_t===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(_t=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(_t=_.instanceColor)),ft===void 0||ft.attribute!==_t||_t&&ft.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function g(_,C,L,U){let N={},H=C.attributes,k=0,$=L.getAttributes();for(let V in $)if($[V].location>=0){let ft=H[V];ft===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor));let _t={};_t.attribute=ft,ft&&ft.data&&(_t.data=ft.data),N[V]=_t,k++}r.attributes=N,r.attributesNum=k,r.index=U}function x(){let _=r.newAttributes;for(let C=0,L=_.length;C<L;C++)_[C]=0}function m(_){p(_,0)}function p(_,C){let L=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;L[_]=1,U[_]===0&&(s.enableVertexAttribArray(_),U[_]=1),N[_]!==C&&(s.vertexAttribDivisor(_,C),N[_]=C)}function E(){let _=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==_[L]&&(s.disableVertexAttribArray(L),C[L]=0)}function S(_,C,L,U,N,H,k){k===!0?s.vertexAttribIPointer(_,C,L,N,H):s.vertexAttribPointer(_,C,L,U,N,H)}function M(_,C,L,U){x();let N=U.attributes,H=L.getAttributes(),k=C.defaultAttributeValues;for(let $ in H){let V=H[$];if(V.location>=0){let ot=N[$];if(ot===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor)),ot!==void 0){let ft=ot.normalized,_t=ot.itemSize,Ut=t.get(ot);if(Ut===void 0)continue;let Gt=Ut.buffer,Jt=Ut.type,Qt=Ut.bytesPerElement,Y=Jt===s.INT||Jt===s.UNSIGNED_INT||ot.gpuType===pa;if(ot.isInterleavedBufferAttribute){let J=ot.data,gt=J.stride,vt=ot.offset;if(J.isInstancedInterleavedBuffer){for(let bt=0;bt<V.locationSize;bt++)p(V.location+bt,J.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let bt=0;bt<V.locationSize;bt++)m(V.location+bt);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let bt=0;bt<V.locationSize;bt++)S(V.location+bt,_t/V.locationSize,Jt,ft,gt*Qt,(vt+_t/V.locationSize*bt)*Qt,Y)}else{if(ot.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)p(V.location+J,ot.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let J=0;J<V.locationSize;J++)m(V.location+J);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let J=0;J<V.locationSize;J++)S(V.location+J,_t/V.locationSize,Jt,ft,_t*Qt,_t/V.locationSize*J*Qt,Y)}}else if(k!==void 0){let ft=k[$];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(V.location,ft);break;case 3:s.vertexAttrib3fv(V.location,ft);break;case 4:s.vertexAttrib4fv(V.location,ft);break;default:s.vertexAttrib1fv(V.location,ft)}}}}E()}function I(){T();for(let _ in i){let C=i[_];for(let L in C){let U=C[L];for(let N in U)h(U[N].object),delete U[N];delete C[L]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let L in C){let U=C[L];for(let N in U)h(U[N].object),delete U[N];delete C[L]}delete i[_.id]}function v(_){for(let C in i){let L=i[C];if(L[_.id]===void 0)continue;let U=L[_.id];for(let N in U)h(U[N].object),delete U[N];delete L[_.id]}}function T(){y(),o=!0,r!==n&&(r=n,l(r.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function ag(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==fi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ci&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==Pi&&!T)}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:I,maxSamples:A}}function cg(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Ui,a=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:i,S=E*4,M=p.clippingState||null;c.value=M,M=h(g,f,S,d);for(let I=0;I!==S;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=d;S!==x;++S,M+=4)o.copy(u[S]).applyMatrix4(E,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function hg(s){let t=new WeakMap;function e(o,a){return a===ua?o.mapping=Gn:a===da&&(o.mapping=Wn),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ua||a===da)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Do(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function dg(s){let t=[],e=[],i=[],n=s,r=s-zs+1+Hu.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let c=1/a;o>s-zs?c=Hu[o-s+zs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,E=new Float32Array(x*g*d),S=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let A=0;A<d;A++){let v=A%3*2/3-1,T=A>2?0:-1,y=[v,T,0,v+2/3,T,0,v+2/3,T+1,0,v,T,0,v+2/3,T+1,0,v,T+1,0];E.set(y,x*g*A),S.set(f,m*g*A);let _=[A,A,A,A,A,A];M.set(_,p*g*A)}let I=new ne;I.setAttribute("position",new ge(E,x)),I.setAttribute("uv",new ge(S,m)),I.setAttribute("faceIndex",new ge(M,p)),t.push(I),n>zs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gu(s,t,e){let i=new Bi(s,t,e);return i.texture.mapping=Pr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $a(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function fg(s,t,e){let i=new Float32Array(Kn),n=new R(0,1,0);return new Ei({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Wu(){return new Ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Xu(){return new Ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function pg(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ua||c===da,h=c===Gn||c===Wn;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Qa(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new Qa(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function mg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&bs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function gg(s,t,e,i){let n={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let S=0,M=E.length;S<M;S+=3){let I=E[S+0],A=E[S+1],v=E[S+2];f.push(I,A,A,v,v,I)}}else if(g!==void 0){let E=g.array;x=g.version;for(let S=0,M=E.length/3-1;S<M;S+=3){let I=S+0,A=S+1,v=S+2;f.push(I,A,A,v,v,I)}}else return;let m=new(Ec(f)?ur:hr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function xg(s,t,e){let i;function n(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*x[E];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function _g(s,t,e){let i=new WeakMap,n=new ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let y=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*I*4*u),v=new cr(A,M,I,u);v.type=Pi,v.needsUpdate=!0;let T=S*4;for(let _=0;_<u;_++){let C=m[_],L=p[_],U=E[_],N=M*I*4*_;for(let H=0;H<C.count;H++){let k=H*T;d===!0&&(n.fromBufferAttribute(C,H),A[N+k+0]=n.x,A[N+k+1]=n.y,A[N+k+2]=n.z,A[N+k+3]=0),g===!0&&(n.fromBufferAttribute(L,H),A[N+k+4]=n.x,A[N+k+5]=n.y,A[N+k+6]=n.z,A[N+k+7]=0),x===!0&&(n.fromBufferAttribute(U,H),A[N+k+8]=n.x,A[N+k+9]=n.y,A[N+k+10]=n.z,A[N+k+11]=U.itemSize===4?n.w:1)}}f={count:u,texture:v,size:new ct(M,I)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function vg(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function o(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function ks(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Yu[n];if(r===void 0&&(r=new Float32Array(n),Yu[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function tl(s,t){let e=Zu[t];e===void 0&&(e=new Int32Array(t),Zu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Mg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function Tg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Ne(e,i))return;Ju.set(i),s.uniformMatrix2fv(this.addr,!1,Ju),Be(e,i)}}function wg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Ne(e,i))return;$u.set(i),s.uniformMatrix3fv(this.addr,!1,$u),Be(e,i)}}function Ag(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Ne(e,i))return;Ku.set(i),s.uniformMatrix4fv(this.addr,!1,Ku),Be(e,i)}}function Rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function Lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function Ng(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(qu.compareFunction=Mc,r=qu):r=hd,e.setTexture2D(t||r,n)}function Bg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||dd,n)}function Og(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||fd,n)}function zg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ud,n)}function Hg(s){switch(s){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return Eg;case 35674:return Tg;case 35675:return wg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Dg;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return zg}}function kg(s,t){s.uniform1fv(this.addr,t)}function Vg(s,t){let e=ks(t,this.size,2);s.uniform2fv(this.addr,e)}function Gg(s,t){let e=ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Wg(s,t){let e=ks(t,this.size,4);s.uniform4fv(this.addr,e)}function Xg(s,t){let e=ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function qg(s,t){let e=ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Yg(s,t){let e=ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Zg(s,t){s.uniform1iv(this.addr,t)}function Kg(s,t){s.uniform2iv(this.addr,t)}function $g(s,t){s.uniform3iv(this.addr,t)}function Jg(s,t){s.uniform4iv(this.addr,t)}function Qg(s,t){s.uniform1uiv(this.addr,t)}function jg(s,t){s.uniform2uiv(this.addr,t)}function tx(s,t){s.uniform3uiv(this.addr,t)}function ex(s,t){s.uniform4uiv(this.addr,t)}function ix(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||hd,r[o])}function nx(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||dd,r[o])}function sx(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||fd,r[o])}function rx(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||ud,r[o])}function ox(s){switch(s){case 5126:return kg;case 35664:return Vg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return $g;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return jg;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function Qu(s,t){s.seq.push(t),s.map[t.id]=t}function ax(s,t,e){let i=s.name,n=i.length;for(Nc.lastIndex=0;;){let r=Nc.exec(i),o=Nc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Qu(e,l===void 0?new Bc(a,s,t):new Oc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new zc(a),Qu(e,u)),e=u}}}function ju(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function hx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function ux(s){te._getMatrix(td,te.workingColorSpace,s);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case or:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ed(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+hx(s.getShaderSource(t),a)}else return r}function dx(s,t){let e=ux(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fx(s,t){let e;switch(t){case fu:e="Linear";break;case pu:e="Reinhard";break;case mu:e="Cineon";break;case ha:e="ACESFilmic";break;case xu:e="AgX";break;case yu:e="Neutral";break;case gu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function px(){te.getLuminanceCoefficients(Ja);let s=Ja.x.toFixed(4),t=Ja.y.toFixed(4),e=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function gx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Nr(s){return s!==""}function id(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Hc(s){return s.replace(yx,vx)}function vx(s,t){let e=Xt[t];if(e===void 0){let i=_x.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}function sd(s){return s.replace(Mx,bx)}function bx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function rd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Sx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ia?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ex(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gn:case Wn:t="ENVMAP_TYPE_CUBE";break;case Pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Wn:t="ENVMAP_MODE_REFRACTION";break}return t}function wx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case uc:t="ENVMAP_BLENDING_MULTIPLY";break;case uu:t="ENVMAP_BLENDING_MIX";break;case du:t="ENVMAP_BLENDING_ADD";break}return t}function Ax(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Rx(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Sx(e),l=Ex(e),h=Tx(e),u=wx(e),f=Ax(e),d=mx(e),g=gx(r),x=n.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),p.length>0&&(p+=`
`)):(m=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),p=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==sn?"#define TONE_MAPPING":"",e.toneMapping!==sn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==sn?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Hc(o),o=id(o,e),o=nd(o,e),a=Hc(a),a=id(a,e),a=nd(a,e),o=sd(o),a=sd(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=E+m+o,M=E+p+a,I=ju(n,n.VERTEX_SHADER,S),A=ju(n,n.FRAGMENT_SHADER,M);n.attachShader(x,I),n.attachShader(x,A),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function v(C){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(x)||"",U=n.getShaderInfoLog(I)||"",N=n.getShaderInfoLog(A)||"",H=L.trim(),k=U.trim(),$=N.trim(),V=!0,ot=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,I,A);else{let ft=ed(n,I,"vertex"),_t=ed(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+ft+`
`+_t)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||$==="")&&(ot=!1);ot&&(C.diagnostics={runnable:V,programLog:H,vertexShader:{log:k,prefix:m},fragmentShader:{log:$,prefix:p}})}n.deleteShader(I),n.deleteShader(A),T=new Hs(n,x),y=xx(n,x)}let T;this.getUniforms=function(){return T===void 0&&v(this),T};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(x,lx)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}function Px(s,t,e,i,n,r,o){let a=new Es,c=new kc,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,C,L,U){let N=L.fog,H=U.geometry,k=y.isMeshStandardMaterial?L.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),V=$&&$.mapping===Pr?$.image.height:null,ot=g[y.type];y.precision!==null&&(d=n.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ft=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_t=ft!==void 0?ft.length:0,Ut=0;H.morphAttributes.position!==void 0&&(Ut=1),H.morphAttributes.normal!==void 0&&(Ut=2),H.morphAttributes.color!==void 0&&(Ut=3);let Gt,Jt,Qt,Y;if(ot){let ae=Hi[ot];Gt=ae.vertexShader,Jt=ae.fragmentShader}else Gt=y.vertexShader,Jt=y.fragmentShader,c.update(y),Qt=c.getVertexShaderID(y),Y=c.getFragmentShaderID(y);let J=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),vt=U.isInstancedMesh===!0,bt=U.isBatchedMesh===!0,Yt=!!y.map,fe=!!y.matcap,D=!!$,et=!!y.aoMap,Q=!!y.lightMap,K=!!y.bumpMap,Z=!!y.normalMap,ht=!!y.displacementMap,it=!!y.emissiveMap,ut=!!y.metalnessMap,zt=!!y.roughnessMap,Ot=y.anisotropy>0,P=y.clearcoat>0,b=y.dispersion>0,z=y.iridescence>0,X=y.sheen>0,tt=y.transmission>0,q=Ot&&!!y.anisotropyMap,Rt=P&&!!y.clearcoatMap,lt=P&&!!y.clearcoatNormalMap,Tt=P&&!!y.clearcoatRoughnessMap,wt=z&&!!y.iridescenceMap,nt=z&&!!y.iridescenceThicknessMap,yt=X&&!!y.sheenColorMap,Ft=X&&!!y.sheenRoughnessMap,Ct=!!y.specularMap,mt=!!y.specularColorMap,Wt=!!y.specularIntensityMap,F=tt&&!!y.transmissionMap,at=tt&&!!y.thicknessMap,dt=!!y.gradientMap,St=!!y.alphaMap,st=y.alphaTest>0,j=!!y.alphaHash,At=!!y.extensions,Ht=sn;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ht=s.toneMapping);let pe={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:Gt,fragmentShader:Jt,defines:y.defines,customVertexShaderID:Qt,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:bt,batchingColor:bt&&U._colorsTexture!==null,instancing:vt,instancingColor:vt&&U.instanceColor!==null,instancingMorph:vt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Un,alphaToCoverage:!!y.alphaToCoverage,map:Yt,matcap:fe,envMap:D,envMapMode:D&&$.mapping,envMapCubeUVHeight:V,aoMap:et,lightMap:Q,bumpMap:K,normalMap:Z,displacementMap:f&&ht,emissiveMap:it,normalMapObjectSpace:Z&&y.normalMapType===bu,normalMapTangentSpace:Z&&y.normalMapType===vc,metalnessMap:ut,roughnessMap:zt,anisotropy:Ot,anisotropyMap:q,clearcoat:P,clearcoatMap:Rt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Tt,dispersion:b,iridescence:z,iridescenceMap:wt,iridescenceThicknessMap:nt,sheen:X,sheenColorMap:yt,sheenRoughnessMap:Ft,specularMap:Ct,specularColorMap:mt,specularIntensityMap:Wt,transmission:tt,transmissionMap:F,thicknessMap:at,gradientMap:dt,opaque:y.transparent===!1&&y.blending===Qi&&y.alphaToCoverage===!1,alphaMap:St,alphaTest:st,alphaHash:j,combine:y.combine,mapUv:Yt&&x(y.map.channel),aoMapUv:et&&x(y.aoMap.channel),lightMapUv:Q&&x(y.lightMap.channel),bumpMapUv:K&&x(y.bumpMap.channel),normalMapUv:Z&&x(y.normalMap.channel),displacementMapUv:ht&&x(y.displacementMap.channel),emissiveMapUv:it&&x(y.emissiveMap.channel),metalnessMapUv:ut&&x(y.metalnessMap.channel),roughnessMapUv:zt&&x(y.roughnessMap.channel),anisotropyMapUv:q&&x(y.anisotropyMap.channel),clearcoatMapUv:Rt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(y.sheenRoughnessMap.channel),specularMapUv:Ct&&x(y.specularMap.channel),specularColorMapUv:mt&&x(y.specularColorMap.channel),specularIntensityMapUv:Wt&&x(y.specularIntensityMap.channel),transmissionMapUv:F&&x(y.transmissionMap.channel),thicknessMapUv:at&&x(y.thicknessMap.channel),alphaMapUv:St&&x(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Z||Ot),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Yt||St),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ut,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Yt&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:it&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ii,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:At&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&y.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)_.push(C),_.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(E(_,y),S(_,y),_.push(s.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function E(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function S(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let _=g[y.type],C;if(_){let L=Hi[_];C=Du.clone(L.uniforms)}else C=y.uniforms;return C}function I(y,_){let C;for(let L=0,U=h.length;L<U;L++){let N=h[L];if(N.cacheKey===_){C=N,++C.usedTimes;break}}return C===void 0&&(C=new Rx(s,_,y,r),h.push(C)),C}function A(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function v(y){c.remove(y)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:A,releaseShaderCache:v,programs:h,dispose:T}}function Ix(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Lx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function od(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ad(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Lx),i.length>1&&i.sort(f||od),n.length>1&&n.sort(f||od)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:c,finish:h,sort:l}}function Dx(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new ad,s.set(i,[o])):n>=r.length?(o=new ad,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ux(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Nt};break;case"SpotLight":e={position:new R,direction:new R,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function Fx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function Bx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ox(s){let t=new Ux,e=Fx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new R);let n=new R,r=new Kt,o=new Kt;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,E=0,S=0,M=0,I=0,A=0,v=0;l.sort(Bx);for(let y=0,_=l.length;y<_;y++){let C=l[y],L=C.color,U=C.intensity,N=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],U);v++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,V=e.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=C.shadow.matrix,E++}i.directional[d]=k,d++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(L).multiplyScalar(U),k.distance=N,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[x]=k;let $=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,$.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[x]=$.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=H,M++}x++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(L).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=k,m++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let $=C.shadow,V=e.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=k,g++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[p]=k,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==E||T.numPointShadows!==S||T.numSpotShadows!==M||T.numSpotMaps!==I||T.numLightProbes!==v)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=v,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=E,T.numPointShadows=S,T.numSpotShadows=M,T.numSpotMaps=I,T.numLightProbes=v,i.version=Nx++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let S=l[p];if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function ld(s){let t=new Ox(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function zx(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new ld(s),t.set(n,[a])):r>=o.length?(a=new ld(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function Vx(s,t,e){let i=new Rs,n=new ct,r=new ct,o=new ce,a=new Go({depthPacking:Mu}),c=new Wo,l={},h=e.maxTextureSize,u={[Ji]:Qe,[Qe]:Ji,[ii]:ii},f=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Hx,fragmentShader:kx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ne;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lc;let p=this.type;this.render=function(A,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let y=s.getRenderTarget(),_=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(nn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==zi&&this.type===zi,N=p===zi&&this.type!==zi;for(let H=0,k=A.length;H<k;H++){let $=A[H],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let ot=V.getFrameExtents();if(n.multiply(ot),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ot.x),n.x=r.x*ot.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ot.y),n.y=r.y*ot.y,V.mapSize.y=r.y)),V.map===null||U===!0||N===!0){let _t=this.type!==zi?{minFilter:ti,magFilter:ti}:{};V.map!==null&&V.map.dispose(),V.map=new Bi(n.x,n.y,_t),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let ft=V.getViewportCount();for(let _t=0;_t<ft;_t++){let Ut=V.getViewport(_t);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),L.viewport(o),V.updateMatrices($,_t),i=V.getFrustum(),M(v,T,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===zi&&E(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(y,_,C)};function E(A,v){let T=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Bi(n.x,n.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(v,null,T,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(v,null,T,d,x,null)}function S(A,v,T,y){let _=null,C=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)_=C;else if(_=T.isPointLight===!0?c:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=_.uuid,U=v.uuid,N=l[L];N===void 0&&(N={},l[L]=N);let H=N[U];H===void 0&&(H=_.clone(),N[U]=H,v.addEventListener("dispose",I)),_=H}if(_.visible=v.visible,_.wireframe=v.wireframe,y===zi?_.side=v.shadowSide!==null?v.shadowSide:v.side:_.side=v.shadowSide!==null?v.shadowSide:u[v.side],_.alphaMap=v.alphaMap,_.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,_.map=v.map,_.clipShadows=v.clipShadows,_.clippingPlanes=v.clippingPlanes,_.clipIntersection=v.clipIntersection,_.displacementMap=v.displacementMap,_.displacementScale=v.displacementScale,_.displacementBias=v.displacementBias,_.wireframeLinewidth=v.wireframeLinewidth,_.linewidth=v.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=s.properties.get(_);L.light=T}return _}function M(A,v,T,y,_){if(A.visible===!1)return;if(A.layers.test(v.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===zi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let U=t.update(A),N=A.material;if(Array.isArray(N)){let H=U.groups;for(let k=0,$=H.length;k<$;k++){let V=H[k],ot=N[V.materialIndex];if(ot&&ot.visible){let ft=S(A,ot,y,_);A.onBeforeShadow(s,A,v,T,U,ft,V),s.renderBufferDirect(T,null,U,ft,A,V),A.onAfterShadow(s,A,v,T,U,ft,V)}}}else if(N.visible){let H=S(A,N,y,_);A.onBeforeShadow(s,A,v,T,U,H,null),s.renderBufferDirect(T,null,U,H,A,null),A.onAfterShadow(s,A,v,T,U,H,null)}}let L=A.children;for(let U=0,N=L.length;U<N;U++)M(L[U],v,T,y,_)}function I(A){A.target.removeEventListener("dispose",I);for(let T in l){let y=l[T],_=A.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}function Wx(s,t){function e(){let F=!1,at=new ce,dt=null,St=new ce(0,0,0,0);return{setMask:function(st){dt!==st&&!F&&(s.colorMask(st,st,st,st),dt=st)},setLocked:function(st){F=st},setClear:function(st,j,At,Ht,pe){pe===!0&&(st*=Ht,j*=Ht,At*=Ht),at.set(st,j,At,Ht),St.equals(at)===!1&&(s.clearColor(st,j,At,Ht),St.copy(at))},reset:function(){F=!1,dt=null,St.set(-1,0,0,0)}}}function i(){let F=!1,at=!1,dt=null,St=null,st=null;return{setReversed:function(j){if(at!==j){let At=t.get("EXT_clip_control");j?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),at=j;let Ht=st;st=null,this.setClear(Ht)}},getReversed:function(){return at},setTest:function(j){j?J(s.DEPTH_TEST):gt(s.DEPTH_TEST)},setMask:function(j){dt!==j&&!F&&(s.depthMask(j),dt=j)},setFunc:function(j){if(at&&(j=Gx[j]),St!==j){switch(j){case na:s.depthFunc(s.NEVER);break;case sa:s.depthFunc(s.ALWAYS);break;case ra:s.depthFunc(s.LESS);break;case Dn:s.depthFunc(s.LEQUAL);break;case oa:s.depthFunc(s.EQUAL);break;case aa:s.depthFunc(s.GEQUAL);break;case la:s.depthFunc(s.GREATER);break;case ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=j}},setLocked:function(j){F=j},setClear:function(j){st!==j&&(at&&(j=1-j),s.clearDepth(j),st=j)},reset:function(){F=!1,dt=null,St=null,st=null,at=!1}}}function n(){let F=!1,at=null,dt=null,St=null,st=null,j=null,At=null,Ht=null,pe=null;return{setTest:function(ae){F||(ae?J(s.STENCIL_TEST):gt(s.STENCIL_TEST))},setMask:function(ae){at!==ae&&!F&&(s.stencilMask(ae),at=ae)},setFunc:function(ae,Wi,Di){(dt!==ae||St!==Wi||st!==Di)&&(s.stencilFunc(ae,Wi,Di),dt=ae,St=Wi,st=Di)},setOp:function(ae,Wi,Di){(j!==ae||At!==Wi||Ht!==Di)&&(s.stencilOp(ae,Wi,Di),j=ae,At=Wi,Ht=Di)},setLocked:function(ae){F=ae},setClear:function(ae){pe!==ae&&(s.clearStencil(ae),pe=ae)},reset:function(){F=!1,at=null,dt=null,St=null,st=null,j=null,At=null,Ht=null,pe=null}}}let r=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,S=null,M=null,I=null,A=null,v=new Nt(0,0,0),T=0,y=!1,_=null,C=null,L=null,U=null,N=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=$>=2);let ot=null,ft={},_t=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),Gt=new ce().fromArray(_t),Jt=new ce().fromArray(Ut);function Qt(F,at,dt,St){let st=new Uint8Array(4),j=s.createTexture();s.bindTexture(F,j),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<dt;At++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(at+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return j}let Y={};Y[s.TEXTURE_2D]=Qt(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Qt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Qt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Qt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(s.DEPTH_TEST),o.setFunc(Dn),K(!1),Z(ac),J(s.CULL_FACE),et(nn);function J(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function gt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function vt(F,at){return u[F]!==at?(s.bindFramebuffer(F,at),u[F]=at,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=at),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=at),!0):!1}function bt(F,at){let dt=d,St=!1;if(F){dt=f.get(at),dt===void 0&&(dt=[],f.set(at,dt));let st=F.textures;if(dt.length!==st.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let j=0,At=st.length;j<At;j++)dt[j]=s.COLOR_ATTACHMENT0+j;dt.length=st.length,St=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,St=!0);St&&s.drawBuffers(dt)}function Yt(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let fe={[pn]:s.FUNC_ADD,[Zh]:s.FUNC_SUBTRACT,[Kh]:s.FUNC_REVERSE_SUBTRACT};fe[$h]=s.MIN,fe[Jh]=s.MAX;let D={[Qh]:s.ZERO,[jh]:s.ONE,[tu]:s.SRC_COLOR,[Eo]:s.SRC_ALPHA,[ou]:s.SRC_ALPHA_SATURATE,[su]:s.DST_COLOR,[iu]:s.DST_ALPHA,[eu]:s.ONE_MINUS_SRC_COLOR,[To]:s.ONE_MINUS_SRC_ALPHA,[ru]:s.ONE_MINUS_DST_COLOR,[nu]:s.ONE_MINUS_DST_ALPHA,[au]:s.CONSTANT_COLOR,[lu]:s.ONE_MINUS_CONSTANT_COLOR,[cu]:s.CONSTANT_ALPHA,[hu]:s.ONE_MINUS_CONSTANT_ALPHA};function et(F,at,dt,St,st,j,At,Ht,pe,ae){if(F===nn){x===!0&&(gt(s.BLEND),x=!1);return}if(x===!1&&(J(s.BLEND),x=!0),F!==Yh){if(F!==m||ae!==y){if((p!==pn||M!==pn)&&(s.blendEquation(s.FUNC_ADD),p=pn,M=pn),ae)switch(F){case Qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFunc(s.ONE,s.ONE);break;case cc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,S=null,I=null,A=null,v.set(0,0,0),T=0,m=F,y=ae}return}st=st||at,j=j||dt,At=At||St,(at!==p||st!==M)&&(s.blendEquationSeparate(fe[at],fe[st]),p=at,M=st),(dt!==E||St!==S||j!==I||At!==A)&&(s.blendFuncSeparate(D[dt],D[St],D[j],D[At]),E=dt,S=St,I=j,A=At),(Ht.equals(v)===!1||pe!==T)&&(s.blendColor(Ht.r,Ht.g,Ht.b,pe),v.copy(Ht),T=pe),m=F,y=!1}function Q(F,at){F.side===ii?gt(s.CULL_FACE):J(s.CULL_FACE);let dt=F.side===Qe;at&&(dt=!dt),K(dt),F.blending===Qi&&F.transparent===!1?et(nn):et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let St=F.stencilWrite;a.setTest(St),St&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),it(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(F){_!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),_=F)}function Z(F){F!==Xh?(J(s.CULL_FACE),F!==C&&(F===ac?s.cullFace(s.BACK):F===qh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):gt(s.CULL_FACE),C=F}function ht(F){F!==L&&(k&&s.lineWidth(F),L=F)}function it(F,at,dt){F?(J(s.POLYGON_OFFSET_FILL),(U!==at||N!==dt)&&(s.polygonOffset(at,dt),U=at,N=dt)):gt(s.POLYGON_OFFSET_FILL)}function ut(F){F?J(s.SCISSOR_TEST):gt(s.SCISSOR_TEST)}function zt(F){F===void 0&&(F=s.TEXTURE0+H-1),ot!==F&&(s.activeTexture(F),ot=F)}function Ot(F,at,dt){dt===void 0&&(ot===null?dt=s.TEXTURE0+H-1:dt=ot);let St=ft[dt];St===void 0&&(St={type:void 0,texture:void 0},ft[dt]=St),(St.type!==F||St.texture!==at)&&(ot!==dt&&(s.activeTexture(dt),ot=dt),s.bindTexture(F,at||Y[F]),St.type=F,St.texture=at)}function P(){let F=ft[ot];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(F){Gt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Gt.copy(F))}function Ft(F){Jt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Jt.copy(F))}function Ct(F,at){let dt=l.get(at);dt===void 0&&(dt=new WeakMap,l.set(at,dt));let St=dt.get(F);St===void 0&&(St=s.getUniformBlockIndex(at,F.name),dt.set(F,St))}function mt(F,at){let St=l.get(at).get(F);c.get(at)!==St&&(s.uniformBlockBinding(at,St,F.__bindingPointIndex),c.set(at,St))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ot=null,ft={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,S=null,M=null,I=null,A=null,v=new Nt(0,0,0),T=0,y=!1,_=null,C=null,L=null,U=null,N=null,Gt.set(0,0,s.canvas.width,s.canvas.height),Jt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:gt,bindFramebuffer:vt,drawBuffers:bt,useProgram:Yt,setBlending:et,setMaterial:Q,setFlipSided:K,setCullFace:Z,setLineWidth:ht,setPolygonOffset:it,setScissorTest:ut,activeTexture:zt,bindTexture:Ot,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:wt,texImage3D:nt,updateUBOMapping:Ct,uniformBlockBinding:mt,texStorage2D:lt,texStorage3D:Tt,texSubImage2D:X,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:Rt,scissor:yt,viewport:Ft,reset:Wt}}function Xx(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return d?new OffscreenCanvas(P,b):lr("canvas")}function x(P,b,z){let X=1,tt=Ot(P);if((tt.width>z||tt.height>z)&&(X=z/Math.max(tt.width,tt.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let q=Math.floor(X*tt.width),Rt=Math.floor(X*tt.height);u===void 0&&(u=g(q,Rt));let lt=b?g(q,Rt):u;return lt.width=q,lt.height=Rt,lt.getContext("2d").drawImage(P,0,0,q,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+Rt+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,b,z,X,tt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=b;if(b===s.RED&&(z===s.FLOAT&&(q=s.R32F),z===s.HALF_FLOAT&&(q=s.R16F),z===s.UNSIGNED_BYTE&&(q=s.R8)),b===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.R8UI),z===s.UNSIGNED_SHORT&&(q=s.R16UI),z===s.UNSIGNED_INT&&(q=s.R32UI),z===s.BYTE&&(q=s.R8I),z===s.SHORT&&(q=s.R16I),z===s.INT&&(q=s.R32I)),b===s.RG&&(z===s.FLOAT&&(q=s.RG32F),z===s.HALF_FLOAT&&(q=s.RG16F),z===s.UNSIGNED_BYTE&&(q=s.RG8)),b===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RG8UI),z===s.UNSIGNED_SHORT&&(q=s.RG16UI),z===s.UNSIGNED_INT&&(q=s.RG32UI),z===s.BYTE&&(q=s.RG8I),z===s.SHORT&&(q=s.RG16I),z===s.INT&&(q=s.RG32I)),b===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(q=s.RGB16UI),z===s.UNSIGNED_INT&&(q=s.RGB32UI),z===s.BYTE&&(q=s.RGB8I),z===s.SHORT&&(q=s.RGB16I),z===s.INT&&(q=s.RGB32I)),b===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),z===s.UNSIGNED_INT&&(q=s.RGBA32UI),z===s.BYTE&&(q=s.RGBA8I),z===s.SHORT&&(q=s.RGBA16I),z===s.INT&&(q=s.RGBA32I)),b===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),b===s.RGBA){let Rt=tt?or:te.getTransfer(X);z===s.FLOAT&&(q=s.RGBA32F),z===s.HALF_FLOAT&&(q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(q=Rt===he?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(P,b){let z;return P?b===null||b===bn||b===Ns?z=s.DEPTH24_STENCIL8:b===Pi?z=s.DEPTH32F_STENCIL8:b===Us&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===bn||b===Ns?z=s.DEPTH_COMPONENT24:b===Pi?z=s.DEPTH_COMPONENT32F:b===Us&&(z=s.DEPTH_COMPONENT16),z}function I(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==Mi?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){let b=P.target;b.removeEventListener("dispose",A),T(b),b.isVideoTexture&&h.delete(b)}function v(P){let b=P.target;b.removeEventListener("dispose",v),_(b)}function T(P){let b=i.get(P);if(b.__webglInit===void 0)return;let z=P.source,X=f.get(z);if(X){let tt=X[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(P),Object.keys(X).length===0&&f.delete(z)}i.remove(P)}function y(P){let b=i.get(P);s.deleteTexture(b.__webglTexture);let z=P.source,X=f.get(z);delete X[b.__cacheKey],o.memory.textures--}function _(P){let b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let tt=0;tt<b.__webglFramebuffer[X].length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[X][tt]);else s.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)s.deleteFramebuffer(b.__webglFramebuffer[X]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=P.textures;for(let X=0,tt=z.length;X<tt;X++){let q=i.get(z[X]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(z[X])}i.remove(P)}let C=0;function L(){C=0}function U(){let P=C;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),C+=1,P}function N(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function H(P,b){let z=i.get(P);if(P.isVideoTexture&&ut(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let X=P.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,P,b);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+b)}function k(P,b){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Y(z,P,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+b)}function $(P,b){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Y(z,P,b);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+b)}function V(P,b){let z=i.get(P);if(P.version>0&&z.__version!==P.version){J(z,P,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+b)}let ot={[_s]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},ft={[ti]:s.NEAREST,[_u]:s.NEAREST_MIPMAP_NEAREST,[Ir]:s.NEAREST_MIPMAP_LINEAR,[Mi]:s.LINEAR,[fa]:s.LINEAR_MIPMAP_NEAREST,[Mn]:s.LINEAR_MIPMAP_LINEAR},_t={[Su]:s.NEVER,[Cu]:s.ALWAYS,[Eu]:s.LESS,[Mc]:s.LEQUAL,[Tu]:s.EQUAL,[Ru]:s.GEQUAL,[wu]:s.GREATER,[Au]:s.NOTEQUAL};function Ut(P,b){if(b.type===Pi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Mi||b.magFilter===fa||b.magFilter===Ir||b.magFilter===Mn||b.minFilter===Mi||b.minFilter===fa||b.minFilter===Ir||b.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ot[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ot[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ot[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ft[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ti||b.minFilter!==Ir&&b.minFilter!==Mn||b.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Gt(P,b){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));let X=b.source,tt=f.get(X);tt===void 0&&(tt={},f.set(X,tt));let q=N(b);if(q!==P.__cacheKey){tt[q]===void 0&&(tt[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),tt[q].usedTimes++;let Rt=tt[P.__cacheKey];Rt!==void 0&&(tt[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(b)),P.__cacheKey=q,P.__webglTexture=tt[q].texture}return z}function Jt(P,b,z){return Math.floor(Math.floor(P/z)/b)}function Qt(P,b,z,X){let q=P.updateRanges;if(q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,z,X,b.data);else{q.sort((nt,yt)=>nt.start-yt.start);let Rt=0;for(let nt=1;nt<q.length;nt++){let yt=q[Rt],Ft=q[nt],Ct=yt.start+yt.count,mt=Jt(Ft.start,b.width,4),Wt=Jt(yt.start,b.width,4);Ft.start<=Ct+1&&mt===Wt&&Jt(Ft.start+Ft.count-1,b.width,4)===mt?yt.count=Math.max(yt.count,Ft.start+Ft.count-yt.start):(++Rt,q[Rt]=Ft)}q.length=Rt+1;let lt=s.getParameter(s.UNPACK_ROW_LENGTH),Tt=s.getParameter(s.UNPACK_SKIP_PIXELS),wt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let nt=0,yt=q.length;nt<yt;nt++){let Ft=q[nt],Ct=Math.floor(Ft.start/4),mt=Math.ceil(Ft.count/4),Wt=Ct%b.width,F=Math.floor(Ct/b.width),at=mt,dt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,Wt,F,at,dt,z,X,b.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,lt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Tt),s.pixelStorei(s.UNPACK_SKIP_ROWS,wt)}}function Y(P,b,z){let X=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=s.TEXTURE_3D);let tt=Gt(P,b),q=b.source;e.bindTexture(X,P.__webglTexture,s.TEXTURE0+z);let Rt=i.get(q);if(q.version!==Rt.__version||tt===!0){e.activeTexture(s.TEXTURE0+z);let lt=te.getPrimaries(te.workingColorSpace),Tt=b.colorSpace===rn?null:te.getPrimaries(b.colorSpace),wt=b.colorSpace===rn||lt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let nt=x(b.image,!1,n.maxTextureSize);nt=zt(b,nt);let yt=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type),Ct=S(b.internalFormat,yt,Ft,b.colorSpace,b.isVideoTexture);Ut(X,b);let mt,Wt=b.mipmaps,F=b.isVideoTexture!==!0,at=Rt.__version===void 0||tt===!0,dt=q.dataReady,St=I(b,nt);if(b.isDepthTexture)Ct=M(b.format===Bs,b.type),at&&(F?e.texStorage2D(s.TEXTURE_2D,1,Ct,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Ct,nt.width,nt.height,0,yt,Ft,null));else if(b.isDataTexture)if(Wt.length>0){F&&at&&e.texStorage2D(s.TEXTURE_2D,St,Ct,Wt[0].width,Wt[0].height);for(let st=0,j=Wt.length;st<j;st++)mt=Wt[st],F?dt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,mt.width,mt.height,yt,Ft,mt.data):e.texImage2D(s.TEXTURE_2D,st,Ct,mt.width,mt.height,0,yt,Ft,mt.data);b.generateMipmaps=!1}else F?(at&&e.texStorage2D(s.TEXTURE_2D,St,Ct,nt.width,nt.height),dt&&Qt(b,nt,yt,Ft)):e.texImage2D(s.TEXTURE_2D,0,Ct,nt.width,nt.height,0,yt,Ft,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Ct,Wt[0].width,Wt[0].height,nt.depth);for(let st=0,j=Wt.length;st<j;st++)if(mt=Wt[st],b.format!==fi)if(yt!==null)if(F){if(dt)if(b.layerUpdates.size>0){let At=Cc(mt.width,mt.height,b.format,b.type);for(let Ht of b.layerUpdates){let pe=mt.data.subarray(Ht*At/mt.data.BYTES_PER_ELEMENT,(Ht+1)*At/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,Ht,mt.width,mt.height,1,yt,pe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,mt.width,mt.height,nt.depth,yt,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,Ct,mt.width,mt.height,nt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,mt.width,mt.height,nt.depth,yt,Ft,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,Ct,mt.width,mt.height,nt.depth,0,yt,Ft,mt.data)}else{F&&at&&e.texStorage2D(s.TEXTURE_2D,St,Ct,Wt[0].width,Wt[0].height);for(let st=0,j=Wt.length;st<j;st++)mt=Wt[st],b.format!==fi?yt!==null?F?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,mt.width,mt.height,yt,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,st,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?dt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,mt.width,mt.height,yt,Ft,mt.data):e.texImage2D(s.TEXTURE_2D,st,Ct,mt.width,mt.height,0,yt,Ft,mt.data)}else if(b.isDataArrayTexture)if(F){if(at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Ct,nt.width,nt.height,nt.depth),dt)if(b.layerUpdates.size>0){let st=Cc(nt.width,nt.height,b.format,b.type);for(let j of b.layerUpdates){let At=nt.data.subarray(j*st/nt.data.BYTES_PER_ELEMENT,(j+1)*st/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,yt,Ft,At)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,Ft,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,nt.width,nt.height,nt.depth,0,yt,Ft,nt.data);else if(b.isData3DTexture)F?(at&&e.texStorage3D(s.TEXTURE_3D,St,Ct,nt.width,nt.height,nt.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,Ft,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,nt.width,nt.height,nt.depth,0,yt,Ft,nt.data);else if(b.isFramebufferTexture){if(at)if(F)e.texStorage2D(s.TEXTURE_2D,St,Ct,nt.width,nt.height);else{let st=nt.width,j=nt.height;for(let At=0;At<St;At++)e.texImage2D(s.TEXTURE_2D,At,Ct,st,j,0,yt,Ft,null),st>>=1,j>>=1}}else if(Wt.length>0){if(F&&at){let st=Ot(Wt[0]);e.texStorage2D(s.TEXTURE_2D,St,Ct,st.width,st.height)}for(let st=0,j=Wt.length;st<j;st++)mt=Wt[st],F?dt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,yt,Ft,mt):e.texImage2D(s.TEXTURE_2D,st,Ct,yt,Ft,mt);b.generateMipmaps=!1}else if(F){if(at){let st=Ot(nt);e.texStorage2D(s.TEXTURE_2D,St,Ct,st.width,st.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Ft,nt)}else e.texImage2D(s.TEXTURE_2D,0,Ct,yt,Ft,nt);m(b)&&p(X),Rt.__version=q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function J(P,b,z){if(b.image.length!==6)return;let X=Gt(P,b),tt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+z);let q=i.get(tt);if(tt.version!==q.__version||X===!0){e.activeTexture(s.TEXTURE0+z);let Rt=te.getPrimaries(te.workingColorSpace),lt=b.colorSpace===rn?null:te.getPrimaries(b.colorSpace),Tt=b.colorSpace===rn||Rt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let wt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,yt=[];for(let j=0;j<6;j++)!wt&&!nt?yt[j]=x(b.image[j],!0,n.maxCubemapSize):yt[j]=nt?b.image[j].image:b.image[j],yt[j]=zt(b,yt[j]);let Ft=yt[0],Ct=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),Wt=S(b.internalFormat,Ct,mt,b.colorSpace),F=b.isVideoTexture!==!0,at=q.__version===void 0||X===!0,dt=tt.dataReady,St=I(b,Ft);Ut(s.TEXTURE_CUBE_MAP,b);let st;if(wt){F&&at&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,Wt,Ft.width,Ft.height);for(let j=0;j<6;j++){st=yt[j].mipmaps;for(let At=0;At<st.length;At++){let Ht=st[At];b.format!==fi?Ct!==null?F?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Ht.width,Ht.height,Ct,Ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Wt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Ht.width,Ht.height,Ct,mt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Wt,Ht.width,Ht.height,0,Ct,mt,Ht.data)}}}else{if(st=b.mipmaps,F&&at){st.length>0&&St++;let j=Ot(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,Wt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){F?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,yt[j].width,yt[j].height,Ct,mt,yt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Wt,yt[j].width,yt[j].height,0,Ct,mt,yt[j].data);for(let At=0;At<st.length;At++){let pe=st[At].image[j].image;F?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,pe.width,pe.height,Ct,mt,pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Wt,pe.width,pe.height,0,Ct,mt,pe.data)}}else{F?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct,mt,yt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Wt,Ct,mt,yt[j]);for(let At=0;At<st.length;At++){let Ht=st[At];F?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,Ct,mt,Ht.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Wt,Ct,mt,Ht.image[j])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),q.__version=tt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function gt(P,b,z,X,tt,q){let Rt=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),Tt=S(z.internalFormat,Rt,lt,z.colorSpace),wt=i.get(b),nt=i.get(z);if(nt.__renderTarget=b,!wt.__hasExternalTextures){let yt=Math.max(1,b.width>>q),Ft=Math.max(1,b.height>>q);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,Tt,yt,Ft,b.depth,0,Rt,lt,null):e.texImage2D(tt,q,Tt,yt,Ft,0,Rt,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),it(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,tt,nt.__webglTexture,0,ht(b)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,tt,nt.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(P,b,z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer){let X=b.depthTexture,tt=X&&X.isDepthTexture?X.type:null,q=M(b.stencilBuffer,tt),Rt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=ht(b);it(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,q,b.width,b.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,q,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,q,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,P)}else{let X=b.textures;for(let tt=0;tt<X.length;tt++){let q=X[tt],Rt=r.convert(q.format,q.colorSpace),lt=r.convert(q.type),Tt=S(q.internalFormat,Rt,lt,q.colorSpace),wt=ht(b);z&&it(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,Tt,b.width,b.height):it(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,Tt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(b.depthTexture);X.__renderTarget=b,(!X.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);let tt=X.__webglTexture,q=ht(b);if(b.depthTexture.format===vs)it(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Bs)it(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Yt(P){let b=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let X=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",tt)};X.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=X}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let X=P.texture.mipmaps;X&&X.length>0?bt(b.__webglFramebuffer[0],P):bt(b.__webglFramebuffer,P)}else if(z){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=s.createRenderbuffer(),vt(b.__webglDepthbuffer[X],P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,q)}}else{let X=P.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),vt(b.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(P,b,z){let X=i.get(P);b!==void 0&&gt(X.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Yt(P)}function D(P){let b=P.texture,z=i.get(P),X=i.get(b);P.addEventListener("dispose",v);let tt=P.textures,q=P.isWebGLCubeRenderTarget===!0,Rt=tt.length>1;if(Rt||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=b.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let Tt=0;Tt<b.mipmaps.length;Tt++)z.__webglFramebuffer[lt][Tt]=s.createFramebuffer()}else z.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)z.__webglFramebuffer[lt]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let lt=0,Tt=tt.length;lt<Tt;lt++){let wt=i.get(tt[lt]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&it(P)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let Tt=tt[lt];z.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);let wt=r.convert(Tt.format,Tt.colorSpace),nt=r.convert(Tt.type),yt=S(Tt.internalFormat,wt,nt,Tt.colorSpace,P.isXRRenderTarget===!0),Ft=ht(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,yt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),vt(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Tt=0;Tt<b.mipmaps.length;Tt++)gt(z.__webglFramebuffer[lt][Tt],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt);else gt(z.__webglFramebuffer[lt],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let lt=0,Tt=tt.length;lt<Tt;lt++){let wt=tt[lt],nt=i.get(wt),yt=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,nt.__webglTexture),Ut(yt,wt),gt(z.__webglFramebuffer,P,wt,s.COLOR_ATTACHMENT0+lt,yt,0),m(wt)&&p(yt)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,X.__webglTexture),Ut(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let Tt=0;Tt<b.mipmaps.length;Tt++)gt(z.__webglFramebuffer[Tt],P,b,s.COLOR_ATTACHMENT0,lt,Tt);else gt(z.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,lt,0);m(b)&&p(lt),e.unbindTexture()}P.depthBuffer&&Yt(P)}function et(P){let b=P.textures;for(let z=0,X=b.length;z<X;z++){let tt=b[z];if(m(tt)){let q=E(P),Rt=i.get(tt).__webglTexture;e.bindTexture(q,Rt),p(q),e.unbindTexture()}}}let Q=[],K=[];function Z(P){if(P.samples>0){if(it(P)===!1){let b=P.textures,z=P.width,X=P.height,tt=s.COLOR_BUFFER_BIT,q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=i.get(P),lt=b.length>1;if(lt)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Tt=P.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let nt=i.get(b[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,z,X,0,0,z,X,tt,s.NEAREST),c===!0&&(Q.length=0,K.length=0,Q.push(s.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Q.push(q),K.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,K)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let nt=i.get(b[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ht(P){return Math.min(n.maxSamples,P.samples)}function it(P){let b=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function zt(P,b){let z=P.colorSpace,X=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Un&&z!==rn&&(te.getTransfer(z)===he?(X!==fi||tt!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=fe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=it}function qx(s,t){function e(i,n=rn){let r,o=te.getTransfer(n);if(i===Ci)return s.UNSIGNED_BYTE;if(i===ma)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ga)return s.UNSIGNED_SHORT_5_5_5_1;if(i===mc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===gc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===fc)return s.BYTE;if(i===pc)return s.SHORT;if(i===Us)return s.UNSIGNED_SHORT;if(i===pa)return s.INT;if(i===bn)return s.UNSIGNED_INT;if(i===Pi)return s.FLOAT;if(i===Fs)return s.HALF_FLOAT;if(i===xc)return s.ALPHA;if(i===yc)return s.RGB;if(i===fi)return s.RGBA;if(i===vs)return s.DEPTH_COMPONENT;if(i===Bs)return s.DEPTH_STENCIL;if(i===xa)return s.RED;if(i===ya)return s.RED_INTEGER;if(i===_c)return s.RG;if(i===_a)return s.RG_INTEGER;if(i===va)return s.RGBA_INTEGER;if(i===Lr||i===Dr||i===Ur||i===Fr)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ma||i===ba||i===Sa||i===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===wa||i===Aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ta||i===wa)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Aa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ra||i===Ca||i===Pa||i===Ia||i===La||i===Da||i===Ua||i===Fa||i===Na||i===Ba||i===Oa||i===za||i===Ha||i===ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ra)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ca)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===La)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Da)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Na)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===za)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ha)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ka)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Ga||i===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Va)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function $x(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Tc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,E,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),S=E.envMap,M=E.envMapRotation;S&&(m.envMap.value=S,Yn.copy(M),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(Yn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Jx(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){let M=S.program;i.uniformBlockBinding(E,M)}function l(E,S){let M=n[E.id];M===void 0&&(g(E),M=h(E),n[E.id]=M,E.addEventListener("dispose",m));let I=S.program;i.updateUBOMapping(E,I);let A=t.render.frame;r[E.id]!==A&&(f(E),r[E.id]=A)}function h(E){let S=u();E.__bindingPointIndex=S;let M=s.createBuffer(),I=E.__size,A=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,I,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let S=n[E.id],M=E.uniforms,I=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,v=M.length;A<v;A++){let T=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,_=T.length;y<_;y++){let C=T[y];if(d(C,A,y,I)===!0){let L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],N=0;for(let H=0;H<U.length;H++){let k=U[H],$=x(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,L+N,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(E,S,M,I){let A=E.value,v=S+"_"+M;if(I[v]===void 0)return typeof A=="number"||typeof A=="boolean"?I[v]=A:I[v]=A.clone(),!0;{let T=I[v];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return I[v]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(E){let S=E.uniforms,M=0,I=16;for(let v=0,T=S.length;v<T;v++){let y=Array.isArray(S[v])?S[v]:[S[v]];for(let _=0,C=y.length;_<C;_++){let L=y[_],U=Array.isArray(L.value)?L.value:[L.value];for(let N=0,H=U.length;N<H;N++){let k=U[N],$=x(k),V=M%I,ot=V%$.boundary,ft=V+ot;M+=ot,ft!==0&&I-ft<$.storage&&(M+=I-ft),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=$.storage}}}let A=M%I;return A>0&&(M+=I-A),E.__size=M,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function p(){for(let E in n)s.deleteBuffer(n[E]);o=[],n={},r={}}return{bind:c,update:l,dispose:p}}var Tp,wp,Ap,Rp,Cp,Pp,Ip,Lp,Dp,Up,Fp,Np,Bp,Op,zp,Hp,kp,Vp,Gp,Wp,Xp,qp,Yp,Zp,Kp,$p,Jp,Qp,jp,tm,em,im,nm,sm,rm,om,am,lm,cm,hm,um,dm,fm,pm,mm,gm,xm,ym,_m,vm,Mm,bm,Sm,Em,Tm,wm,Am,Rm,Cm,Pm,Im,Lm,Dm,Um,Fm,Nm,Bm,Om,zm,Hm,km,Vm,Gm,Wm,Xm,qm,Ym,Zm,Km,$m,Jm,Qm,jm,t0,e0,i0,n0,s0,r0,o0,a0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,y0,_0,v0,M0,b0,S0,E0,T0,w0,A0,R0,C0,P0,I0,L0,D0,U0,F0,N0,B0,O0,z0,H0,k0,V0,G0,W0,X0,q0,Y0,Z0,K0,$0,J0,Q0,j0,tg,eg,ig,ng,Xt,pt,Hi,Ka,qn,sg,zs,Hu,Kn,Ic,ku,Lc,Dc,Uc,Fc,Zn,Os,Vu,ug,Qa,hd,qu,ud,dd,fd,Yu,Zu,Ku,$u,Ju,Bc,Oc,zc,Nc,Hs,lx,cx,td,Ja,yx,_x,Mx,Cx,kc,Vc,Nx,Hx,kx,Gx,Yx,Zx,Gc,Wc,Yn,Kx,ja,Xe=Ue(()=>{Pc();Pc();Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zp=`#define PI 3.141592653589793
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
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Sm=`struct PhysicalMaterial {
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
}`,Em=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,J0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Tp,alphahash_pars_fragment:wp,alphamap_fragment:Ap,alphamap_pars_fragment:Rp,alphatest_fragment:Cp,alphatest_pars_fragment:Pp,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Up,begin_vertex:Fp,beginnormal_vertex:Np,bsdfs:Bp,iridescence_fragment:Op,bumpmap_pars_fragment:zp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Gp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:Zp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Jp,displacementmap_vertex:Qp,emissivemap_fragment:jp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:im,envmap_fragment:nm,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:am,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:ym,lights_toon_pars_fragment:_m,lights_phong_fragment:vm,lights_phong_pars_fragment:Mm,lights_physical_fragment:bm,lights_physical_pars_fragment:Sm,lights_fragment_begin:Em,lights_fragment_maps:Tm,lights_fragment_end:wm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Pm,map_fragment:Im,map_pars_fragment:Lm,map_particle_fragment:Dm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Bm,morphcolor_vertex:Om,morphnormal_vertex:zm,morphtarget_pars_vertex:Hm,morphtarget_vertex:km,normal_fragment_begin:Vm,normal_fragment_maps:Gm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Jm,opaque_fragment:Qm,packing:jm,premultiplied_alpha_fragment:t0,project_vertex:e0,dithering_fragment:i0,dithering_pars_fragment:n0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:a0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:d0,skinnormal_vertex:f0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:y0,transmission_pars_fragment:_0,uv_pars_fragment:v0,uv_pars_vertex:M0,uv_vertex:b0,worldpos_vertex:S0,background_vert:E0,background_frag:T0,backgroundCube_vert:w0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:I0,distanceRGBA_vert:L0,distanceRGBA_frag:D0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:N0,linedashed_frag:B0,meshbasic_vert:O0,meshbasic_frag:z0,meshlambert_vert:H0,meshlambert_frag:k0,meshmatcap_vert:V0,meshmatcap_frag:G0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:Z0,meshphysical_frag:K0,meshtoon_vert:$0,meshtoon_frag:J0,points_vert:Q0,points_frag:j0,shadow_vert:tg,shadow_frag:eg,sprite_vert:ig,sprite_frag:ng},pt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Hi={basic:{uniforms:We([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:We([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:We([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:We([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:We([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:We([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:We([pt.points,pt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:We([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:We([pt.common,pt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:We([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:We([pt.sprite,pt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:We([pt.common,pt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:We([pt.lights,pt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Hi.physical={uniforms:We([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};Ka={r:0,b:0,g:0},qn=new De,sg=new Kt;zs=4,Hu=[.125,.215,.35,.446,.526,.582],Kn=20,Ic=new Ar,ku=new Nt,Lc=null,Dc=0,Uc=0,Fc=!1,Zn=(1+Math.sqrt(5))/2,Os=1/Zn,Vu=[new R(-Zn,Os,0),new R(Zn,Os,0),new R(-Os,0,Zn),new R(Os,0,Zn),new R(0,Zn,-Os),new R(0,Zn,Os),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ug=new R,Qa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=ug}=r;Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lc,Dc,Uc),this._renderer.xr.enabled=Fc,t.scissorTest=!1,$a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gn||t.mapping===Wn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Fs,format:fi,colorSpace:Un,depthBuffer:!1},n=Gu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dg(r)),this._blurMaterial=fg(r,t,e)}return n}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Ic)}_sceneToCubeUV(t,e,i,n,r){let c=new ke(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ku),u.toneMapping=sn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let x=new be({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new ee(new se,x),p=!1,E=t.background;E?E.isColor&&(x.color.copy(E),t.background=null,p=!0):(x.color.copy(ku),p=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):M===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let I=this._cubeSize;$a(n,M*I,S>2?I:0,I,I),u.setRenderTarget(n),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=E}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Gn||t.mapping===Wn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;$a(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ic)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vu[(n-r-1)%Vu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ee(this._lodPlanes[n],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Kn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Kn;m>Kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kn}`);let p=[],E=0;for(let v=0;v<Kn;++v){let T=v/x,y=Math.exp(-T*T/2);p.push(y),v===0?E+=y:v<m&&(E+=2*y)}for(let v=0;v<p.length;v++)p[v]=p[v]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;let M=this._sizeLods[n],I=3*M*(n>S-zs?n-S+zs:0),A=4*(this._cubeSize-M);$a(e,I,A,3*M,2*M),c.setRenderTarget(e),c.render(u,Ic)}};hd=new Ke,qu=new xr(1,1),ud=new cr,dd=new Io,fd=new fr,Yu=[],Zu=[],Ku=new Float32Array(16),$u=new Float32Array(9),Ju=new Float32Array(4);Bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hg(e.type)}},Oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ox(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Nc=/(\w+)(\])?(\[|\.)?/g;Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);ax(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};lx=37297,cx=0;td=new Dt;Ja=new R;yx=/^[ \t]*#include +<([\w\d./]+)>/gm;_x=new Map;Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Cx=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vc(t),e.set(t,i)),i}},Vc=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};Nx=0;Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`;Gx={[na]:sa,[ra]:la,[oa]:ca,[Dn]:aa,[sa]:na,[la]:ra,[ca]:oa,[aa]:Dn};Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ei({vertexShader:Yx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new en(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends ji{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gc,p={},E=e.getContextAttributes(),S=null,M=null,I=[],A=[],v=new ct,T=null,y=new ke;y.viewport=new ce;let _=new ke;_.viewport=new ce;let C=[y,_],L=new ea,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=I[Y];return J===void 0&&(J=new Ts,I[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=I[Y];return J===void 0&&(J=new Ts,I[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=I[Y];return J===void 0&&(J=new Ts,I[Y]=J),J.getHandSpace()};function H(Y){let J=A.indexOf(Y.inputSource);if(J===-1)return;let gt=I[J];gt!==void 0&&(gt.update(Y.inputSource,Y.frame,l||o),gt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",$);for(let Y=0;Y<I.length;Y++){let J=A[Y];J!==null&&(A[Y]=null,I[Y].disconnect(J))}U=null,N=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(S),d=null,f=null,u=null,n=null,M=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",k),n.addEventListener("inputsourceschange",$),E.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,vt=null,bt=null;E.depth&&(bt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=E.stencil?Bs:vs,vt=E.stencil?Ns:bn);let Yt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Yt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Bi(f.textureWidth,f.textureHeight,{format:fi,type:Ci,depthTexture:new xr(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let gt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,gt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Bi(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Qt.setContext(n),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Y){for(let J=0;J<Y.removed.length;J++){let gt=Y.removed[J],vt=A.indexOf(gt);vt>=0&&(A[vt]=null,I[vt].disconnect(gt))}for(let J=0;J<Y.added.length;J++){let gt=Y.added[J],vt=A.indexOf(gt);if(vt===-1){for(let Yt=0;Yt<I.length;Yt++)if(Yt>=A.length){A.push(gt),vt=Yt;break}else if(A[Yt]===null){A[Yt]=gt,vt=Yt;break}if(vt===-1)break}let bt=I[vt];bt&&bt.connect(gt)}}let V=new R,ot=new R;function ft(Y,J,gt){V.setFromMatrixPosition(J.matrixWorld),ot.setFromMatrixPosition(gt.matrixWorld);let vt=V.distanceTo(ot),bt=J.projectionMatrix.elements,Yt=gt.projectionMatrix.elements,fe=bt[14]/(bt[10]-1),D=bt[14]/(bt[10]+1),et=(bt[9]+1)/bt[5],Q=(bt[9]-1)/bt[5],K=(bt[8]-1)/bt[0],Z=(Yt[8]+1)/Yt[0],ht=fe*K,it=fe*Z,ut=vt/(-K+Z),zt=ut*-K;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(zt),Y.translateZ(ut),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ot=fe+ut,P=D+ut,b=ht-zt,z=it+(vt-zt),X=et*D/P*Ot,tt=Q*D/P*Ot;Y.projectionMatrix.makePerspective(b,z,X,tt,Ot,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function _t(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let J=Y.near,gt=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),L.near=_.near=y.near=J,L.far=_.far=y.far=gt,(U!==L.near||N!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,N=L.far),L.layers.mask=Y.layers.mask|6,y.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;let vt=Y.parent,bt=L.cameras;_t(L,vt);for(let Yt=0;Yt<bt.length;Yt++)_t(bt[Yt],vt);bt.length===2?ft(L,y,_):L.projectionMatrix.copy(y.projectionMatrix),Ut(Y,L,vt)};function Ut(Y,J,gt){gt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(gt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ms*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let Gt=null;function Jt(Y,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let vt=!1;gt.length!==L.cameras.length&&(L.cameras.length=0,vt=!0);for(let D=0;D<gt.length;D++){let et=gt[D],Q=null;if(d!==null)Q=d.getViewport(et);else{let Z=u.getViewSubImage(f,et);Q=Z.viewport,D===0&&(t.setRenderTargetTextures(M,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(M))}let K=C[D];K===void 0&&(K=new ke,K.layers.enable(D),K.viewport=new ce,C[D]=K),K.matrix.fromArray(et.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(et.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),vt===!0&&L.cameras.push(K)}let bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let D=u.getDepthInformation(gt[0]);D&&D.isValid&&D.texture&&m.init(D,n.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<gt.length;D++){let et=gt[D].camera;if(et){let Q=p[et];Q||(Q=new yr,p[et]=Q);let K=u.getCameraImage(et);Q.sourceTexture=K}}}}for(let gt=0;gt<I.length;gt++){let vt=A[gt],bt=I[gt];vt!==null&&bt!==void 0&&bt.update(vt,J,l||o)}Gt&&Gt(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let Qt=new cd;Qt.setAnimationLoop(Jt),this.setAnimationLoop=function(Y){Gt=Y},this.dispose=function(){}}},Yn=new De,Kx=new Kt;ja=class{constructor(t={}){let{canvas:e=Pu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1;this._outputColorSpace=me;let A=0,v=0,T=null,y=-1,_=null,C=new ce,L=new ce,U=null,N=new Nt(0),H=0,k=e.width,$=e.height,V=1,ot=null,ft=null,_t=new ce(0,0,k,$),Ut=new ce(0,0,k,$),Gt=!1,Jt=new Rs,Qt=!1,Y=!1,J=new Kt,gt=new R,vt=new ce,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function fe(){return T===null?V:1}let D=i;function et(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",st,!1),D===null){let B="webgl2";if(D=et(B,w),D===null)throw et(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,K,Z,ht,it,ut,zt,Ot,P,b,z,X,tt,q,Rt,lt,Tt,wt,nt,yt,Ft,Ct,mt,Wt;function F(){Q=new mg(D),Q.init(),Ct=new qx(D,Q),K=new lg(D,Q,t,Ct),Z=new Wx(D,Q),K.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),ht=new yg(D),it=new Ix,ut=new Xx(D,Q,Z,it,K,Ct,ht),zt=new hg(M),Ot=new pg(M),P=new Ep(D),mt=new og(D,P),b=new gg(D,P,ht,mt),z=new vg(D,b,P,ht),nt=new _g(D,K,ut),lt=new cg(it),X=new Px(M,zt,Ot,Q,K,mt,lt),tt=new $x(M,it),q=new Dx,Rt=new zx(Q),wt=new rg(M,zt,Ot,Z,z,d,c),Tt=new Vx(M,z,K),Wt=new Jx(D,ht,K,Z),yt=new ag(D,Q,ht),Ft=new xg(D,Q,ht),ht.programs=X.programs,M.capabilities=K,M.extensions=Q,M.properties=it,M.renderLists=q,M.shadowMap=Tt,M.state=Z,M.info=ht}F();let at=new Wc(M,D);this.xr=at,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(k,$,!1))},this.getSize=function(w){return w.set(k,$)},this.setSize=function(w,B,G=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,$=B,e.width=Math.floor(w*V),e.height=Math.floor(B*V),G===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(k*V,$*V).floor()},this.setDrawingBufferSize=function(w,B,G){k=w,$=B,V=G,e.width=Math.floor(w*G),e.height=Math.floor(B*G),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,B,G,W){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,B,G,W),Z.viewport(C.copy(_t).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Ut)},this.setScissor=function(w,B,G,W){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,B,G,W),Z.scissor(L.copy(Ut).multiplyScalar(V).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(w){Z.setScissorTest(Gt=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,G=!0){let W=0;if(w){let O=!1;if(T!==null){let rt=T.texture.format;O=rt===va||rt===_a||rt===ya}if(O){let rt=T.texture.type,xt=rt===Ci||rt===bn||rt===Us||rt===Ns||rt===ma||rt===ga,Et=wt.getClearColor(),Mt=wt.getClearAlpha(),Lt=Et.r,Bt=Et.g,Pt=Et.b;xt?(g[0]=Lt,g[1]=Bt,g[2]=Pt,g[3]=Mt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Lt,x[1]=Bt,x[2]=Pt,x[3]=Mt,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}B&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",st,!1),wt.dispose(),q.dispose(),Rt.dispose(),it.dispose(),zt.dispose(),Ot.dispose(),z.dispose(),mt.dispose(),Wt.dispose(),X.dispose(),at.dispose(),at.removeEventListener("sessionstart",Di),at.removeEventListener("sessionend",ih),Tn.stop()};function dt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=ht.autoReset,B=Tt.enabled,G=Tt.autoUpdate,W=Tt.needsUpdate,O=Tt.type;F(),ht.autoReset=w,Tt.enabled=B,Tt.autoUpdate=G,Tt.needsUpdate=W,Tt.type=O}function st(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){let B=w.target;B.removeEventListener("dispose",j),At(B)}function At(w){Ht(w),it.remove(w)}function Ht(w){let B=it.get(w).programs;B!==void 0&&(B.forEach(function(G){X.releaseProgram(G)}),w.isShaderMaterial&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,G,W,O,rt){B===null&&(B=bt);let xt=O.isMesh&&O.matrixWorld.determinant()<0,Et=qd(w,B,G,W,O);Z.setMaterial(W,xt);let Mt=G.index,Lt=1;if(W.wireframe===!0){if(Mt=b.getWireframeAttribute(G),Mt===void 0)return;Lt=2}let Bt=G.drawRange,Pt=G.attributes.position,$t=Bt.start*Lt,ue=(Bt.start+Bt.count)*Lt;rt!==null&&($t=Math.max($t,rt.start*Lt),ue=Math.min(ue,(rt.start+rt.count)*Lt)),Mt!==null?($t=Math.max($t,0),ue=Math.min(ue,Mt.count)):Pt!=null&&($t=Math.max($t,0),ue=Math.min(ue,Pt.count));let Pe=ue-$t;if(Pe<0||Pe===1/0)return;mt.setup(O,W,Et,G,Mt);let ye,de=yt;if(Mt!==null&&(ye=P.get(Mt),de=Ft,de.setIndex(ye)),O.isMesh)W.wireframe===!0?(Z.setLineWidth(W.wireframeLinewidth*fe()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(O.isLine){let It=W.linewidth;It===void 0&&(It=1),Z.setLineWidth(It*fe()),O.isLineSegments?de.setMode(D.LINES):O.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else O.isPoints?de.setMode(D.POINTS):O.isSprite&&de.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))de.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let It=O._multiDrawStarts,Te=O._multiDrawCounts,ie=O._multiDrawCount,ni=Mt?P.get(Mt).bytesPerElement:1,jn=it.get(W).currentProgram.getUniforms();for(let si=0;si<ie;si++)jn.setValue(D,"_gl_DrawID",si),de.render(It[si]/ni,Te[si])}else if(O.isInstancedMesh)de.renderInstances($t,Pe,O.count);else if(G.isInstancedBufferGeometry){let It=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Te=Math.min(G.instanceCount,It);de.renderInstances($t,Pe,Te)}else de.render($t,Pe)};function pe(w,B,G){w.transparent===!0&&w.side===ii&&w.forceSinglePass===!1?(w.side=Qe,w.needsUpdate=!0,Gr(w,B,G),w.side=Ji,w.needsUpdate=!0,Gr(w,B,G),w.side=ii):Gr(w,B,G)}this.compile=function(w,B,G=null){G===null&&(G=w),p=Rt.get(G),p.init(B),S.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==G&&w.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let rt=O.material;if(rt)if(Array.isArray(rt))for(let xt=0;xt<rt.length;xt++){let Et=rt[xt];pe(Et,G,O),W.add(Et)}else pe(rt,G,O),W.add(rt)}),p=S.pop(),W},this.compileAsync=function(w,B,G=null){let W=this.compile(w,B,G);return new Promise(O=>{function rt(){if(W.forEach(function(xt){it.get(xt).currentProgram.isReady()&&W.delete(xt)}),W.size===0){O(w);return}setTimeout(rt,10)}Q.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ae=null;function Wi(w){ae&&ae(w)}function Di(){Tn.stop()}function ih(){Tn.start()}let Tn=new cd;Tn.setAnimationLoop(Wi),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(w){ae=w,at.setAnimationLoop(w),w===null?Tn.stop():Tn.start()},at.addEventListener("sessionstart",Di),at.addEventListener("sessionend",ih),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,B,T),p=Rt.get(w,S.length),p.init(B),S.push(p),J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Jt.setFromProjectionMatrix(J,vi,B.reversedDepth),Y=this.localClippingEnabled,Qt=lt.init(this.clippingPlanes,Y),m=q.get(w,E.length),m.init(),E.push(m),at.enabled===!0&&at.isPresenting===!0){let rt=M.xr.getDepthSensingMesh();rt!==null&&xl(rt,B,-1/0,M.sortObjects)}xl(w,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ot,ft),Yt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Yt&&wt.addToRenderList(m,w),this.info.render.frame++,Qt===!0&&lt.beginShadows();let G=p.state.shadowsArray;Tt.render(G,w,B),Qt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(p.setupLights(),B.isArrayCamera){let rt=B.cameras;if(O.length>0)for(let xt=0,Et=rt.length;xt<Et;xt++){let Mt=rt[xt];sh(W,O,w,Mt)}Yt&&wt.render(w);for(let xt=0,Et=rt.length;xt<Et;xt++){let Mt=rt[xt];nh(m,w,Mt,Mt.viewport)}}else O.length>0&&sh(W,O,w,B),Yt&&wt.render(w),nh(m,w,B);T!==null&&v===0&&(ut.updateMultisampleRenderTarget(T),ut.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(M,w,B),mt.resetDefaultState(),y=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],Qt===!0&&lt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function xl(w,B,G,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Jt.intersectsSprite(w)){W&&vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);let xt=z.update(w),Et=w.material;Et.visible&&m.push(w,xt,Et,G,vt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Jt.intersectsObject(w))){let xt=z.update(w),Et=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),vt.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),vt.copy(xt.boundingSphere.center)),vt.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(Et)){let Mt=xt.groups;for(let Lt=0,Bt=Mt.length;Lt<Bt;Lt++){let Pt=Mt[Lt],$t=Et[Pt.materialIndex];$t&&$t.visible&&m.push(w,xt,$t,G,vt.z,Pt)}}else Et.visible&&m.push(w,xt,Et,G,vt.z,null)}}let rt=w.children;for(let xt=0,Et=rt.length;xt<Et;xt++)xl(rt[xt],B,G,W)}function nh(w,B,G,W){let O=w.opaque,rt=w.transmissive,xt=w.transparent;p.setupLightsView(G),Qt===!0&&lt.setGlobalState(M.clippingPlanes,G),W&&Z.viewport(C.copy(W)),O.length>0&&Vr(O,B,G),rt.length>0&&Vr(rt,B,G),xt.length>0&&Vr(xt,B,G),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function sh(w,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Bi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Fs:Ci,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let rt=p.state.transmissionRenderTarget[W.id],xt=W.viewport||C;rt.setSize(xt.z*M.transmissionResolutionScale,xt.w*M.transmissionResolutionScale);let Et=M.getRenderTarget(),Mt=M.getActiveCubeFace(),Lt=M.getActiveMipmapLevel();M.setRenderTarget(rt),M.getClearColor(N),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),Yt&&wt.render(G);let Bt=M.toneMapping;M.toneMapping=sn;let Pt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Qt===!0&&lt.setGlobalState(M.clippingPlanes,W),Vr(w,G,W),ut.updateMultisampleRenderTarget(rt),ut.updateRenderTargetMipmap(rt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ue=0,Pe=B.length;ue<Pe;ue++){let ye=B[ue],de=ye.object,It=ye.geometry,Te=ye.material,ie=ye.group;if(Te.side===ii&&de.layers.test(W.layers)){let ni=Te.side;Te.side=Qe,Te.needsUpdate=!0,rh(de,G,W,It,Te,ie),Te.side=ni,Te.needsUpdate=!0,$t=!0}}$t===!0&&(ut.updateMultisampleRenderTarget(rt),ut.updateRenderTargetMipmap(rt))}M.setRenderTarget(Et,Mt,Lt),M.setClearColor(N,H),Pt!==void 0&&(W.viewport=Pt),M.toneMapping=Bt}function Vr(w,B,G){let W=B.isScene===!0?B.overrideMaterial:null;for(let O=0,rt=w.length;O<rt;O++){let xt=w[O],Et=xt.object,Mt=xt.geometry,Lt=xt.group,Bt=xt.material;Bt.allowOverride===!0&&W!==null&&(Bt=W),Et.layers.test(G.layers)&&rh(Et,B,G,Mt,Bt,Lt)}}function rh(w,B,G,W,O,rt){w.onBeforeRender(M,B,G,W,O,rt),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(M,B,G,W,w,rt),O.transparent===!0&&O.side===ii&&O.forceSinglePass===!1?(O.side=Qe,O.needsUpdate=!0,M.renderBufferDirect(G,B,W,O,w,rt),O.side=Ji,O.needsUpdate=!0,M.renderBufferDirect(G,B,W,O,w,rt),O.side=ii):M.renderBufferDirect(G,B,W,O,w,rt),w.onAfterRender(M,B,G,W,O,rt)}function Gr(w,B,G){B.isScene!==!0&&(B=bt);let W=it.get(w),O=p.state.lights,rt=p.state.shadowsArray,xt=O.state.version,Et=X.getParameters(w,O.state,rt,B,G),Mt=X.getProgramCacheKey(Et),Lt=W.programs;W.environment=w.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(w.isMeshStandardMaterial?Ot:zt).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",j),Lt=new Map,W.programs=Lt);let Bt=Lt.get(Mt);if(Bt!==void 0){if(W.currentProgram===Bt&&W.lightsStateVersion===xt)return ah(w,Et),Bt}else Et.uniforms=X.getUniforms(w),w.onBeforeCompile(Et,M),Bt=X.acquireProgram(Et,Mt),Lt.set(Mt,Bt),W.uniforms=Et.uniforms;let Pt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=lt.uniform),ah(w,Et),W.needsLights=Zd(w),W.lightsStateVersion=xt,W.needsLights&&(Pt.ambientLightColor.value=O.state.ambient,Pt.lightProbe.value=O.state.probe,Pt.directionalLights.value=O.state.directional,Pt.directionalLightShadows.value=O.state.directionalShadow,Pt.spotLights.value=O.state.spot,Pt.spotLightShadows.value=O.state.spotShadow,Pt.rectAreaLights.value=O.state.rectArea,Pt.ltc_1.value=O.state.rectAreaLTC1,Pt.ltc_2.value=O.state.rectAreaLTC2,Pt.pointLights.value=O.state.point,Pt.pointLightShadows.value=O.state.pointShadow,Pt.hemisphereLights.value=O.state.hemi,Pt.directionalShadowMap.value=O.state.directionalShadowMap,Pt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pt.spotShadowMap.value=O.state.spotShadowMap,Pt.spotLightMatrix.value=O.state.spotLightMatrix,Pt.spotLightMap.value=O.state.spotLightMap,Pt.pointShadowMap.value=O.state.pointShadowMap,Pt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Bt,W.uniformsList=null,Bt}function oh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Hs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function ah(w,B){let G=it.get(w);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function qd(w,B,G,W,O){B.isScene!==!0&&(B=bt),ut.resetTextureUnits();let rt=B.fog,xt=W.isMeshStandardMaterial?B.environment:null,Et=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Un,Mt=(W.isMeshStandardMaterial?Ot:zt).get(W.envMap||xt),Lt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!G.morphAttributes.position,$t=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color,Pe=sn;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Pe=M.toneMapping);let ye=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=ye!==void 0?ye.length:0,It=it.get(W),Te=p.state.lights;if(Qt===!0&&(Y===!0||w!==_)){let Ye=w===_&&W.id===y;lt.setState(W,w,Ye)}let ie=!1;W.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Te.state.version||It.outputColorSpace!==Et||O.isBatchedMesh&&It.batching===!1||!O.isBatchedMesh&&It.batching===!0||O.isBatchedMesh&&It.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&It.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&It.instancing===!1||!O.isInstancedMesh&&It.instancing===!0||O.isSkinnedMesh&&It.skinning===!1||!O.isSkinnedMesh&&It.skinning===!0||O.isInstancedMesh&&It.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&It.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&It.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&It.instancingMorph===!1&&O.morphTexture!==null||It.envMap!==Mt||W.fog===!0&&It.fog!==rt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==lt.numPlanes||It.numIntersection!==lt.numIntersection)||It.vertexAlphas!==Lt||It.vertexTangents!==Bt||It.morphTargets!==Pt||It.morphNormals!==$t||It.morphColors!==ue||It.toneMapping!==Pe||It.morphTargetsCount!==de)&&(ie=!0):(ie=!0,It.__version=W.version);let ni=It.currentProgram;ie===!0&&(ni=Gr(W,B,O));let jn=!1,si=!1,Gs=!1,we=ni.getUniforms(),hi=It.uniforms;if(Z.useProgram(ni.program)&&(jn=!0,si=!0,Gs=!0),W.id!==y&&(y=W.id,si=!0),jn||_!==w){Z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),we.setValue(D,"projectionMatrix",w.projectionMatrix),we.setValue(D,"viewMatrix",w.matrixWorldInverse);let je=we.map.cameraPosition;je!==void 0&&je.setValue(D,gt.setFromMatrixPosition(w.matrixWorld)),K.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&we.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,si=!0,Gs=!0)}if(O.isSkinnedMesh){we.setOptional(D,O,"bindMatrix"),we.setOptional(D,O,"bindMatrixInverse");let Ye=O.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),we.setValue(D,"boneTexture",Ye.boneTexture,ut))}O.isBatchedMesh&&(we.setOptional(D,O,"batchingTexture"),we.setValue(D,"batchingTexture",O._matricesTexture,ut),we.setOptional(D,O,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",O._indirectTexture,ut),we.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",O._colorsTexture,ut));let ui=G.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&nt.update(O,G,ni),(si||It.receiveShadow!==O.receiveShadow)&&(It.receiveShadow=O.receiveShadow,we.setValue(D,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(hi.envMap.value=Mt,hi.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(hi.envMapIntensity.value=B.environmentIntensity),si&&(we.setValue(D,"toneMappingExposure",M.toneMappingExposure),It.needsLights&&Yd(hi,Gs),rt&&W.fog===!0&&tt.refreshFogUniforms(hi,rt),tt.refreshMaterialUniforms(hi,W,V,$,p.state.transmissionRenderTarget[w.id]),Hs.upload(D,oh(It),hi,ut)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Hs.upload(D,oh(It),hi,ut),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&we.setValue(D,"center",O.center),we.setValue(D,"modelViewMatrix",O.modelViewMatrix),we.setValue(D,"normalMatrix",O.normalMatrix),we.setValue(D,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Ye=W.uniformsGroups;for(let je=0,yl=Ye.length;je<yl;je++){let wn=Ye[je];Wt.update(wn,ni),Wt.bind(wn,ni)}}return ni}function Yd(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Zd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,B,G){let W=it.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),it.get(w.texture).__webglTexture=B,it.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let G=it.get(w);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};let Kd=D.createFramebuffer();this.setRenderTarget=function(w,B=0,G=0){T=w,A=B,v=G;let W=!0,O=null,rt=!1,xt=!1;if(w){let Mt=it.get(w);if(Mt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(Mt.__webglFramebuffer===void 0)ut.setupRenderTarget(w);else if(Mt.__hasExternalTextures)ut.rebindTextures(w,it.get(w.texture).__webglTexture,it.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Pt=w.depthTexture;if(Mt.__boundDepthTexture!==Pt){if(Pt!==null&&it.has(Pt)&&(w.width!==Pt.image.width||w.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(xt=!0);let Bt=it.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?O=Bt[B][G]:O=Bt[B],rt=!0):w.samples>0&&ut.useMultisampledRTT(w)===!1?O=it.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[G]:O=Bt,C.copy(w.viewport),L.copy(w.scissor),U=w.scissorTest}else C.copy(_t).multiplyScalar(V).floor(),L.copy(Ut).multiplyScalar(V).floor(),U=Gt;if(G!==0&&(O=Kd),Z.bindFramebuffer(D.FRAMEBUFFER,O)&&W&&Z.drawBuffers(w,O),Z.viewport(C),Z.scissor(L),Z.setScissorTest(U),rt){let Mt=it.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,G)}else if(xt){let Mt=B;for(let Lt=0;Lt<w.textures.length;Lt++){let Bt=it.get(w.textures[Lt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Lt,Bt.__webglTexture,G,Mt)}}else if(w!==null&&G!==0){let Mt=it.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(w,B,G,W,O,rt,xt,Et=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(Mt=Mt[xt]),Mt){Z.bindFramebuffer(D.FRAMEBUFFER,Mt);try{let Lt=w.textures[Et],Bt=Lt.format,Pt=Lt.type;if(!K.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&G>=0&&G<=w.height-O&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(B,G,W,O,Ct.convert(Bt),Ct.convert(Pt),rt))}finally{let Lt=T!==null?it.get(T).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,B,G,W,O,rt,xt,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(Mt=Mt[xt]),Mt)if(B>=0&&B<=w.width-W&&G>=0&&G<=w.height-O){Z.bindFramebuffer(D.FRAMEBUFFER,Mt);let Lt=w.textures[Et],Bt=Lt.format,Pt=Lt.type;if(!K.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.bufferData(D.PIXEL_PACK_BUFFER,rt.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(B,G,W,O,Ct.convert(Bt),Ct.convert(Pt),0);let ue=T!==null?it.get(T).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,ue);let Pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Iu(D,Pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,rt),D.deleteBuffer($t),D.deleteSync(Pe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,G=0){let W=Math.pow(2,-G),O=Math.floor(w.image.width*W),rt=Math.floor(w.image.height*W),xt=B!==null?B.x:0,Et=B!==null?B.y:0;ut.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,xt,Et,O,rt),Z.unbindTexture()};let $d=D.createFramebuffer(),Jd=D.createFramebuffer();this.copyTextureToTexture=function(w,B,G=null,W=null,O=0,rt=null){rt===null&&(O!==0?(bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=O,O=0):rt=0);let xt,Et,Mt,Lt,Bt,Pt,$t,ue,Pe,ye=w.isCompressedTexture?w.mipmaps[rt]:w.image;if(G!==null)xt=G.max.x-G.min.x,Et=G.max.y-G.min.y,Mt=G.isBox3?G.max.z-G.min.z:1,Lt=G.min.x,Bt=G.min.y,Pt=G.isBox3?G.min.z:0;else{let ui=Math.pow(2,-O);xt=Math.floor(ye.width*ui),Et=Math.floor(ye.height*ui),w.isDataArrayTexture?Mt=ye.depth:w.isData3DTexture?Mt=Math.floor(ye.depth*ui):Mt=1,Lt=0,Bt=0,Pt=0}W!==null?($t=W.x,ue=W.y,Pe=W.z):($t=0,ue=0,Pe=0);let de=Ct.convert(B.format),It=Ct.convert(B.type),Te;B.isData3DTexture?(ut.setTexture3D(B,0),Te=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ut.setTexture2DArray(B,0),Te=D.TEXTURE_2D_ARRAY):(ut.setTexture2D(B,0),Te=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let ie=D.getParameter(D.UNPACK_ROW_LENGTH),ni=D.getParameter(D.UNPACK_IMAGE_HEIGHT),jn=D.getParameter(D.UNPACK_SKIP_PIXELS),si=D.getParameter(D.UNPACK_SKIP_ROWS),Gs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Bt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pt);let we=w.isDataArrayTexture||w.isData3DTexture,hi=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let ui=it.get(w),Ye=it.get(B),je=it.get(ui.__renderTarget),yl=it.get(Ye.__renderTarget);Z.bindFramebuffer(D.READ_FRAMEBUFFER,je.__webglFramebuffer),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,yl.__webglFramebuffer);for(let wn=0;wn<Mt;wn++)we&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.get(w).__webglTexture,O,Pt+wn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.get(B).__webglTexture,rt,Pe+wn)),D.blitFramebuffer(Lt,Bt,xt,Et,$t,ue,xt,Et,D.DEPTH_BUFFER_BIT,D.NEAREST);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||it.has(w)){let ui=it.get(w),Ye=it.get(B);Z.bindFramebuffer(D.READ_FRAMEBUFFER,$d),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jd);for(let je=0;je<Mt;je++)we?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ui.__webglTexture,O,Pt+je):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ui.__webglTexture,O),hi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,rt,Pe+je):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,rt),O!==0?D.blitFramebuffer(Lt,Bt,xt,Et,$t,ue,xt,Et,D.COLOR_BUFFER_BIT,D.NEAREST):hi?D.copyTexSubImage3D(Te,rt,$t,ue,Pe+je,Lt,Bt,xt,Et):D.copyTexSubImage2D(Te,rt,$t,ue,Lt,Bt,xt,Et);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else hi?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Te,rt,$t,ue,Pe,xt,Et,Mt,de,It,ye.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Te,rt,$t,ue,Pe,xt,Et,Mt,de,ye.data):D.texSubImage3D(Te,rt,$t,ue,Pe,xt,Et,Mt,de,It,ye):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,rt,$t,ue,xt,Et,de,It,ye.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,rt,$t,ue,ye.width,ye.height,de,ye.data):D.texSubImage2D(D.TEXTURE_2D,rt,$t,ue,xt,Et,de,It,ye);D.pixelStorei(D.UNPACK_ROW_LENGTH,ie),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ni),D.pixelStorei(D.UNPACK_SKIP_PIXELS,jn),D.pixelStorei(D.UNPACK_SKIP_ROWS,si),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gs),rt===0&&B.generateMipmaps&&D.generateMipmap(Te),Z.unbindTexture()},this.initRenderTarget=function(w){it.get(w).__webglFramebuffer===void 0&&ut.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ut.setTextureCube(w,0):w.isData3DTexture?ut.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ut.setTexture2DArray(w,0):ut.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){A=0,v=0,T=null,Z.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}});function md(s){s.spawn.copy(pd[0]),s.spawnYaw=-.35,s.exit={minX:-13.5,maxX:-10.5,minZ:-63.5,maxZ:-61.5,y:6},s.route=pd.map(v=>v.clone()),s.navigationNodes=[];let t=[[-10,16,10,62],[-16,22,-34,6],[-22,-8,-64,-38]],e=[[1.5,35,0,"LOBBY GUARD"],[-1.5,25,0,"LUGGAGE HALL"],[-5,24,0,"ROOM 905"],[17,0,3,"ROOM 908"],[11,-10,3,"EAST PATROL"],[13.8,-24,3,"BANQUET APPROACH"],[5,-28,3,"BANQUET GUARD"],[-10.5,-41,6,"UPPER PATROL"],[-17,-54,6,"ROOM 914"],[-12,-59,6,"EXIT GUARD"],[-5,34,0,"ROOM 903"],[5,34,0,"ROOM 904"],[7,-12,3,"ROOM 909"],[17,-24,3,"ROOM 912"],[-17,-44,6,"ROOM 913"],[-13.5,-51.5,6,"UPPER REINFORCEMENT"]];s.enemySpecs=e.map(([v,T,y,_],C)=>({id:`H-${String(C+1).padStart(2,"0")}`,x:v,z:T,floor:y,name:_,zone:t[y/3],heading:Math.PI,accuracy:.63+C%3*.035,reaction:.95,elevated:y>0,elite:C===9,aggression:1})),s.materials.concrete.color.setHex(5593442),s.materials.concreteLight.color.setHex(7829367);let i=v=>new xe({color:v,roughness:.9});s.materials.carpet=i(16777215),s.materials.ceiling=i(14473164),s.materials.linen=i(14999505),s.materials.duvet=i(5729405),s.materials.brass=i(10983287),s.materials.roomRug=i(4469821),s.materials.wood=new xe({color:3419180,roughness:.8}),s.materials.coverWood=i(5851196),s.materials.coverStone=i(11906978),s.materials.hotelCover=new xe({color:16777215,roughness:.85,vertexColors:!0}),s.materials.exit=new be({color:11067848,toneMapped:!1});let n=document.createElement("canvas");n.width=n.height=256;let r=n.getContext("2d");r.fillStyle="#39242c",r.fillRect(0,0,256,256),r.strokeStyle="#785d58",r.lineWidth=3;for(let[v,T]of[[128,128],[0,0],[256,0],[0,256],[256,256]])r.beginPath(),r.moveTo(v,T-60),r.lineTo(v+38,T),r.lineTo(v,T+60),r.lineTo(v-38,T),r.closePath(),r.stroke(),r.fillStyle="#ad9080",r.fillRect(v-3,T-3,6,6);r.fillStyle="#47313a";for(let v=0;v<256;v+=8)r.fillRect(v,0,1,256);let o=new ei(n);o.colorSpace=me,o.wrapS=o.wrapT=_s,o.anisotropy=4,s.materials.carpet.map=o;let a=document.createElement("canvas");a.width=256,a.height=144;let c=a.getContext("2d");c.fillStyle="#192e41",c.fillRect(0,0,256,144),c.fillStyle="#9f9690",c.fillRect(0,78,256,66),c.fillStyle="#536e7a",c.beginPath(),c.moveTo(0,100),c.lineTo(80,38),c.lineTo(147,97),c.lineTo(212,54),c.lineTo(256,99),c.lineTo(256,144),c.lineTo(0,144),c.closePath(),c.fill(),c.fillStyle="#eadbb7",c.fillRect(193,23,15,15),c.fillRect(16,124,65,2);let l=new ei(a);l.colorSpace=me,s.materials.tvScreen=new be({map:l,color:11845320,toneMapped:!1});let h=new Map,u=(v,T,y,_,C,L,U)=>{h.has(U)||h.set(U,[]),h.get(U).push([v,C+L/2,T,y,L,_])},f=(v,T,y,_,C,L,U,N="concrete")=>s.addBox({name:v,x:T,z:y,w:_,d:C,y:L,h:U,material:N,edge:"edgeCool"}),d=(v,T,y,_,C,L=0,U=3.6)=>f(v,T,y,_,C,L,U),g=(v,T,y,_,C,L=0,U=1.22)=>{let N=U>1.8,H=_>=C,k=H?_:C,$=f(v,T,y,_,C,L,U,"hotelCover");$.userData.coverKind=N?"hotel-divider":"hotel-sideboard";let V=new Nt(5851196),ot=new Nt(N?9606282:7961712),ft=new Nt(N?5851196:11906978),_t=H?[V,V,ft,V,ot,ot]:[ot,ot,ft,V,V,V],Ut=$.geometry.attributes.position.count,Gt=new Float32Array(Ut*3);for(let Y=0;Y<Ut;Y++)_t[Math.floor(Y/4)].toArray(Gt,Y*3);$.geometry.setAttribute("color",new ge(Gt,3));let Jt=(Y,J,gt,vt,bt,Yt="coverWood")=>{u(T+(H?Y:J),y+(H?J:Y),H?gt:.018,H?.018:gt,bt,vt,Yt)},Qt=(H?C:_)/2;for(let Y of[-1,1]){let J=Y*(Qt+.004);Jt(0,J,k,.07,L),Jt(0,J,k,N?.09:.055,L+U-(N?.09:.055),N?"coverWood":"coverStone");for(let vt of[-1,1])Jt(vt*(k/2-.035),J,.07,U,L);let gt=N?Math.max(2,Math.round(k/.9)):2;for(let vt=1;vt<gt;vt++)Jt(-k/2+k*vt/gt,J,.025,U-.1,L+.05);for(let vt=0;vt<gt;vt++){let bt=-k/2+k*(vt+.5)/gt;Jt(bt,J+Y*.012,.14,.018,L+(N?1.14:.76),"brass")}}return $},x=(v,T,y,_,C)=>{let L=f("hotel-ceiling",v,T,y,_,C,.18,"ceiling");L.castShadow=!1},m=(v,T,y)=>s.navigationNodes.push(qt(v,T,y)),p=(v,T,y,_,C)=>{let U=s.addBox({x:v,z:T,w:y,d:_,y:C+.004,h:.008,material:"carpet",edge:null,collide:!1,bullet:!1,shadow:!1}).geometry.attributes.uv;for(let N=0;N<U.count;N++)U.setXY(N,U.getX(N)*y/1.15,U.getY(N)*_/1.15);if(_>y)for(let N of[-1,1])u(v+N*(y/2-.09),T,.035,_,C+.014,.006,"brass");else for(let N of[-1,1])u(v,T+N*(_/2-.09),y,.035,C+.014,.006,"brass")},E=(v,T,y,_=!0)=>{if(s.addBox({x:v,z:y,y:T,w:1.7,d:.28,h:.055,material:"light",edge:null,collide:!1,bullet:!1,shadow:!1}),_){let C=new Ai(15786703,36,15,2);C.position.set(v,T-.12,y),s.root.add(C)}},S=(v,T,y,_=1)=>{let C=v+_*1.1;f("hotel-bed-base",C,T+.6,2.1,2.85,y,.35,"wood"),f("hotel-mattress",C,T+.6,2.12,2.85,y+.35,.25,"linen"),f("hotel-headboard",C,T+2.18,2.4,.13,y,1.25,"wood"),u(C,T+.2,2.14,2,y+.6,.12,"duvet"),u(C,T-.35,2.15,.32,y+.725,.02,"brass");for(let L of[-.51,.51])u(C+L,T+1.55,.86,.55,y+.6,.15,"linen");for(let L of[-1.5,1.5])f("guest-bedside-table",C+L,T+1.75,.55,.65,y,.53,"wood"),u(C+L,T+1.75,.21,.2,y+.53,.04,"brass"),u(C+L,T+1.75,.05,.05,y+.57,.25,"brass"),u(C+L,T+1.75,.3,.3,y+.82,.25,"light");f("guest-wardrobe",v-_*1.65,T-2.05,1.15,1.45,y,2.4,"wood");for(let L of[-.28,.28])u(v-_*1.65+L,T-1.31,.018,.025,y+.9,.42,"brass");f("guest-tv-cabinet",C,T-2.55,2.15,.52,y,.65,"wood"),f("guest-television",C,T-2.76,1.92,.1,y+1,1.12,"dark"),u(C,T-2.699,1.79,.012,y+1.065,.99,"tvScreen"),u(C+.55,T-2.48,.08,.22,y+.65,.022,"dark"),f("guest-desk",v-_*1.45,T+2.4,1.55,.65,y,.76,"wood"),u(v-_*1.45,T+2.4,1.6,.68,y+.76,.04,"brass"),u(v-_*1.45,T+2.4,.35,.25,y+.8,.02,"linen"),u(v,T,5.5,5.5,y+.014,.008,"roomRug");for(let L of[-2.83,2.83])u(v,T+L,5.7,.13,y+3.35,.16,"brass")},M=(v,T,y,_,C)=>{let L=T+v*3;_>0&&f("guest-room-floor",L,y,6,6,0,_,"floor"),d("guest-room-back",T+v*6,y,.35,6,_),d("guest-room-divider",L,y-3,6,.35,_),d("guest-room-divider",L,y+3,6,.35,_),d("guest-door-lintel",T,y,.35,2.8,_+2.6,1),x(L,y,6,6,_+3.6),S(L,y,_,v),s.addSign(String(C),"GUEST SUITE",qt(T-v*.2,_+2.95,y),[1.7,.42],v>0?-Math.PI/2:Math.PI/2),s.addAccent(T-v*.19,_+1.25,y+1.4,.025,2.4,.035,"redSoft"),m(T+v*2,_,y),m(T-v*.7,_,y),m(T+v*.7,_,y)},I=(v,T,y,_,C,L=[])=>{let U=y;for(let N of[...L].sort((H,k)=>H-k)){let H=N-1.4;H>U&&d(v,T,(U+H)/2,.35,H-U,C),U=N+1.4}U<_&&d(v,T,(U+_)/2,.35,_-U,C)};f("floor",0,0,52,132,-.5,.5,"floor"),d("starting-suite-west",-4.5,57,.35,10),d("starting-suite-east",4.5,57,.35,10),d("starting-suite-south",0,62,9.35,.35),d("starting-suite-north",-1.9,52,5.2,.35),d("starting-suite-north",3.9,52,1.2,.35),d("starting-suite-lintel",2,52,2.6,.35,2.6,1),d("suite-vestibule-partition",-1.65,54,5.7,.35),x(0,57,9,10,3.6),S(-1,57,0,-1),p(2.5,57.5,1.2,8.5,0),s.addSign("900","GUEST SUITE",qt(.1,2.9,51.78),[1.6,.42],Math.PI),E(0,3.25,57),m(2,0,52.5),m(2,0,55),m(2,0,58),x(0,33,6,38,3.6),x(3,14,12,8,3.6),I("lobby-west-wall",-3,10,52,0,[24,34,44]),I("lobby-east-wall",3,18,52,0,[24,34,44]),d("lobby-turn-north",3,10,12,.35),d("lobby-turn-south",9,18,12,.35),d("lobby-turn-east",15,14,.35,8);for(let[v,T]of[44,34,24].entries())M(-1,-3,T,0,901+v*2),M(1,3,T,0,902+v*2);p(0,33,2.5,38,0),p(6,14,12,2.5,0),g("lobby-sight-breaker",-1.2,38,3,.7,0,2.3),g("lobby-sight-breaker",1.2,28,3,.7,0,2.3);for(let[v,T]of[[-2.1,48],[-2.1,45],[2.1,32],[2.1,23],[-2.1,16],[10,16.6]])g("luggage-cart",v,T,1.2,.85);f("east-gallery-floor",12,-14,8,40,0,3,"floor"),f("banquet-floor",0,-30,32,8,0,3,"floor"),f("upper-gallery-floor",-12,-51,8,26,0,6,"floor"),f("upper-stairwell-floor",-12,-34,8,8,0,3,"floor");for(let v=0;v<15;v++){let T=(v+1)*.2,y=8/15;f(`hotel-east-step-${v}`,12,14-(v+.5)*y,4.8,y+.012,0,T,"concreteLight"),f(`hotel-upper-step-${v}`,-12,-30-(v+.5)*y,4.8,y+.012,3,T,"concreteLight"),s.addAccent(12,T+.008,14-v*y,4.5,.01,.03,"redSoft"),s.addAccent(-12,3+T+.008,-30-v*y,4.5,.01,.03,"redSoft")}d("east-stair-west",9,10,.35,8,0,6.6),d("east-stair-east",15,10,.35,8,0,6.6),x(12,10,6,8,6.6),I("east-gallery-west",9,-27,6,3,[0,-12,-24]),I("east-gallery-east",15,-33,6,3,[0,-12,-24]);for(let[v,T]of[0,-12,-24].entries())M(-1,9,T,3,907+v*2),M(1,15,T,3,908+v*2);x(12,-13.5,6,39,6.6),x(3,-30,24,6,6.6),d("banquet-south",-3,-27,24,.35,3),d("banquet-north",3,-33,24,.35,3),d("banquet-west",-15,-28.5,.35,3,3),p(12,-14,2.5,40,3),p(0,-28.5,30,2.5,3),g("east-sight-breaker",10.7,-4,3,.7,3,2.3),g("east-sight-breaker",13.3,-16,3,.7,3,2.3),g("banquet-partition",2,-31.5,.7,3.8,3,2.35);for(let[v,T]of[[9.9,3],[14.1,-9],[14.1,-22],[10,-32],[-3,-32],[-8,-32]])g("hotel-console",v,T,1.2,.8,3);d("upper-stair-west",-15,-34,.35,8,3,6.6),d("upper-stair-east",-9,-36,.35,4,3,6.6),x(-12,-34,6,8,9.6),I("upper-west-wall",-15,-64,-38,6,[-44,-54]),I("upper-east-wall",-9,-64,-38,6),M(-1,-15,-44,6,913),M(-1,-15,-54,6,914),d("exit-end-wall",-12,-64,6.35,.35,6),x(-12,-51,6,26,9.6),p(-12,-51,2.5,25,6),g("upper-sight-breaker",-13.7,-46,3.4,.7,6,2.3),g("upper-sight-breaker",-10.3,-55,3.4,.7,6,2.3);for(let[v,T]of[[-14.1,-40],[-9.9,-50],[-14.1,-60]])g("luggage-cart",v,T,1.2,.85,6);f("exit-door",-12,-63.72,2.8,.1,6,2.6,"dark"),s.addAccent(-12,9.45,-63.57,2.8,.08,.04,"exit"),s.addAccent(-12,6.02,-62.5,2.8,.025,1.7,"exit"),s.addSign("SAFE EXIT","REACH THE DOOR",qt(-12,9,-63.55),[4.5,1.05]);for(let[v,T]of[48,40,32,24,16].entries())E(0,3.25,T,v%2===0);for(let[v,T]of[4,-4,-12,-20,-28].entries())E(12,6.25,T,v%2===0);E(0,6.25,-29),E(-12,9.25,-33);for(let[v,T]of[-40,-48,-56,-62].entries())E(-12,9.25,T,v%2===0);s.scene.add(new kn(13688043,3158072,1.6)),s.scene.add(new Vn(14010814,.9)),s.scene.fog=new Fn(1381661,.012),s.scene.background=new Nt(1381661),s.addSign("HOTEL","09 / GUEST CORRIDORS",qt(0,2.5,10.23),[5,1.2]),s.addSign("STAIRS","UP / EXIT ROUTE",qt(14.78,2.7,14),[3.6,.9],-Math.PI/2),s.addSign("EXIT <","WEST STAIR",qt(12,5.5,-32.75),[5,1.2]),s.addSign("BANQUET","WEST WING",qt(0,5.5,-27.23),[5,1.2],Math.PI),s.addSign("STAIRS","UP / SAFE EXIT",qt(-14.75,5.6,-28),[3.5,.9],Math.PI/2);for(let v of[48,38,28])for(let T of[-2.77,2.77])f("wall-panel",T,v,.025,3.8,.3,1.8,"wood");s.route.forEach(v=>{A(v)&&m(v.x,v.y,v.z)});for(let v of[44,34,24])m(0,0,v);for(let v of[0,-12,-24])m(12,3,v);m(-14,6,-44),m(-12,6,-44),m(-14,6,-54);for(let[v,T]of h){let y=new gr(new se(1,1,1),s.materials[v],T.length),_=new Kt,C=new Ie;T.forEach(([L,U,N,H,k,$],V)=>y.setMatrixAt(V,_.compose(qt(L,U,N),C,qt(H,k,$)))),y.name=`hotel-detail-${v}`,y.receiveShadow=!0,s.root.add(y)}function A(v){return!(v.y===0&&v.z<14||v.y===3&&v.x===-12&&v.z<-29)}}var qt,pd,gd=Ue(()=>{Xe();qt=(s,t,e)=>new R(s,t,e),pd=[qt(-2.7,0,60),qt(0,0,60.5),qt(2,0,60.5),qt(2,0,58),qt(2,0,54.5),qt(2,0,51),qt(1.8,0,44),qt(1.8,0,35),qt(-1.8,0,33),qt(-1.8,0,24),qt(0,0,20),qt(0,0,14),qt(12,0,14.5),qt(12,3,5),qt(13.8,3,2),qt(13.8,3,-7),qt(10.2,3,-10),qt(10.2,3,-20),qt(12,3,-24),qt(12,3,-28),qt(2,3,-28),qt(-12,3,-28),qt(-12,3,-29),qt(-12,6,-39),qt(-10,6,-42),qt(-10,6,-49),qt(-14,6,-51),qt(-14,6,-58),qt(-12,6,-62.5)]});function Sn(s,t,e,i=.19,n=!1){if(e.lengthSq()<1e-12)return 1;let r=1;for(let o of s.colliders){if(n&&!o.bullet)continue;let a=0,c=r;for(let[l,h,u]of[["x","minX","maxX"],["y","minY","maxY"],["z","minZ","maxZ"]]){let f=o[h]-i,d=o[u]+i;if(Math.abs(e[l])<1e-9){if(t[l]<f||t[l]>d){a=2;break}}else{let g=(f-t[l])/e[l],x=(d-t[l])/e[l];if(g>x&&([g,x]=[x,g]),a=Math.max(a,g),c=Math.min(c,x),a>c)break}}a<=c&&c>=0&&a<=r&&(r=Math.max(0,a-.004))}return r}function xd(s,t,e,i,n=.52){let r=e.clone().multiplyScalar(i*n);return r.y=-Math.abs(i)*.06,r.multiplyScalar(Sn(s,t,r))}function yd(s,t){return new R(s.z-t.z,0,t.x-s.x).normalize()}function el(s,t,e,i){let n=e.clone().multiplyScalar(i*.52);n.y=-Math.abs(i)*.03+.66*(Math.cos(i*.55)-1);let r=Sn(s,t,n),o=i*r;return n.copy(e).multiplyScalar(o*.52),n.y=-Math.abs(o)*.03+.66*(Math.cos(o*.55)-1),n}var Br=Ue(()=>{Xe()});function on(s,t,e=.3,i=1.8){return Math.abs(s.walkableTop(t.x,t.z,e,t.y+.02)-t.y)>.03?!1:!s.colliders.some(n=>{if(!s.verticalOverlap(n,t.y,i,.02))return!1;let r=Math.max(n.minX,Math.min(n.maxX,t.x)),o=Math.max(n.minZ,Math.min(n.maxZ,t.z));return(t.x-r)**2+(t.z-o)**2<e*e})}function ki(s,t,e,i=.3){let n=Math.max(1,Math.ceil(t.distanceTo(e)/.2)),r=new R;for(let o=0;o<=n;o++)if(r.lerpVectors(t,e,o/n),!on(s,r,i))return!1;return!0}function _d(s,t,e,i,n=.3,r=null){let o=null,a=l=>l.x>=i[0]&&l.x<=i[1]&&l.z>=i[2]&&l.z<=i[3],c=(l,h)=>l.clone().add(new R(0,h,0));for(let l of s.colliders){if(r?.has(l))continue;let h=l.maxY-t.y,u=l.maxX-l.minX,f=l.maxZ-l.minZ;if(!l.bullet||l.minY>t.y+.03||h<1||h>3.3||u>8||f>8||/step|railing/.test(l.name))continue;let d=new R((l.minX+l.maxX)/2,t.y,(l.minZ+l.maxZ)/2);if(d.distanceTo(t)>9)continue;let g=d.clone().sub(e);g.y=0,g.normalize();for(let[x,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=new R(x,0,m),E=new R(-m,0,x);if(p.dot(g)<.2)continue;let S=x?u/2:f/2,M=x?f/2:u/2,I=d.clone().addScaledVector(p,S+n+.055);if(!a(I)||!on(s,I,n))continue;let A=s.lineOfSight(c(I,1.85),e)||s.lineOfSight(c(I,1.15),e);if(!s.lineOfSight(c(I,A?1.07:1.85),e)&&!s.lineOfSight(c(I,A?.37:1.15),e))for(let v of[-1,1])for(let T of[-.1,n+.35]){let y=I.clone().addScaledVector(E,v*(M+T));if(!a(y)||!on(s,y,n))continue;let _=yd(y,e),C=Math.sign(_.dot(E)*v),L=el(s,c(y,1.66),_,C);if(Math.abs(L.dot(_))<.42)continue;let U=c(y,1.66).add(L),N=L.dot(_)/.52,H=c(y,1-Math.abs(N)*.03+.24*Math.cos(N*.55)).addScaledVector(_,N*.52-.42*Math.sin(N*.55));if(!s.lineOfSight(U,e)||!s.lineOfSight(H,e)||!ki(s,I,y,n))continue;let k=y.clone().addScaledVector(p,-(S*2+n*2+.15)),$=[[I],[y,I]];a(k)&&$.push([k,y,I]);for(let V of $){let ot=t,ft=0,_t=!0;for(let Gt of V){if(!ki(s,ot,Gt,n)){_t=!1;break}ft+=ot.distanceTo(Gt),ot=Gt}if(!_t)continue;let Ut=ft+I.distanceTo(y)*.45+(A?.3:0);(!o||Ut<o.score)&&(o={box:l,hide:I,peek:y,lean:C,path:V,crouch:A,score:Ut,threat:e.clone()})}}}}return o}var qc=Ue(()=>{Xe();Br()});function nl(s,t,e){return Math.max(t,Math.min(e,s))}function il(s,t,e,i){let n=nl(s,i.minX,i.maxX),r=nl(t,i.minZ,i.maxZ),o=s-n,a=t-r;return o*o+a*a<e*e}function Qx(s){let t=s.map(l=>l.geometry.clone().applyMatrix4(l.matrixWorld)),e=new Set,i=0,n=0;for(let l of t){for(let h in l.attributes)e.add(h);i+=l.attributes.position.count,n+=l.index?l.index.count:l.attributes.position.count}let r=new ne;for(let l of e){let h=t[0].attributes[l].itemSize,u=new Float32Array(i*h),f=0;for(let d of t){let g=d.attributes.position.count,x=d.attributes[l];x?u.set(x.array,f):l==="color"&&u.fill(1,f,f+g*h),f+=g*h}r.setAttribute(l,new ge(u,h))}let o=i>65535?new Uint32Array(n):new Uint16Array(n),a=0,c=0;for(let l of t){let h=l.attributes.position.count;if(l.index){let u=l.index.array;for(let f=0;f<u.length;f++)o[c+f]=u[f]+a;c+=u.length}else{for(let u=0;u<h;u++)o[c+u]=a+u;c+=h}a+=h,l.dispose()}return r.setIndex(new ge(o,1)),r}function Zc(s,t="hotel"){return new Yc(s,t)}var rM,Yc,vd=Ue(()=>{Xe();gd();qc();rM=new R(0,1,0);Yc=class{constructor(t,e="hotel"){this.scene=t;let i=new Set(t.children);this.id=e,this.objective=e==="hotel"?"escape":"eliminate",this.root=new ve,this.root.name="interior",t.add(this.root),this.colliders=[],this.bulletMeshes=[],this.raycaster=new vn,this.raycaster.far=140,this.dust=null,this.fixtureLights=[],this.materials=this.createMaterials(),this.spawn=new R(0,0,20),this.spawnYaw=0,this.time=0,this.collecting=!0,this.staticMeshes=[],this.staticLines=[],e==="hotel"?md(this):this.build(),this.collecting=!1,this.batchStatic(),this.sceneObjects=t.children.filter(n=>!i.has(n)),this.root.name=e,this.scene.updateMatrixWorld(!0),this.navigationNodes=(this.navigationNodes||[]).filter(n=>on(this,n)),this.navigationEdges=this.navigationNodes.map((n,r)=>this.navigationNodes.flatMap((o,a)=>a!==r&&n.y===o.y&&n.distanceTo(o)<16&&ki(this,n,o)?[a]:[]))}createMaterials(){let t=(e,i=.82,n=.08)=>new xe({color:e,roughness:i,metalness:n,flatShading:!0});return{floor:new xe({color:1646891,roughness:.93,metalness:.1}),concrete:t(3160388,.88,.06),concreteLight:t(3884626,.8,.08),dark:t(724756,.85,.12),crate:t(1712168,.6,.22),crateWarm:t(2369839,.56,.2),rail:t(2239028,.55,.35),pillar:t(1185566,.8,.1),red:new be({color:16720957,toneMapped:!1}),redSoft:new be({color:16720957,transparent:!0,opacity:.55,toneMapped:!1,depthWrite:!1}),light:new be({color:15329247,toneMapped:!1}),glass:new xe({color:1779250,roughness:.15,metalness:.45,transparent:!0,opacity:.42}),edgeCool:new Se({color:10925764,transparent:!0,opacity:.36,depthWrite:!1}),edgeDim:new Se({color:7175565,transparent:!0,opacity:.25,depthWrite:!1}),edgeBright:new Se({color:14213347,transparent:!0,opacity:.52,depthWrite:!1}),edgeRed:new Se({color:16724040,transparent:!0,opacity:.75,depthWrite:!1})}}addCollider(t,e,i,n,r,o,a=!1,c=null,l=""){let h={minX:t,maxX:e,minY:i,maxY:n,minZ:r,maxZ:o,bullet:a,name:l};return this.colliders.push(h),a&&c&&this.bulletMeshes.push(c),h}addBox({x:t,z:e,y:i=0,w:n,h:r,d:o,material:a="concrete",edge:c="edgeCool",collide:l=!0,bullet:h=!0,shadow:u=!0,name:f="",rotationY:d=0}){let g=new ee(new se(n,r,o),this.materials[a]||this.materials.concrete);if(g.position.set(t,i+r/2,e),g.rotation.y=d,g.castShadow=u,g.receiveShadow=!0,g.name=f||"box",this.root.add(g),c){let x=new wi(g.geometry,25),m=new ai(x,this.materials[c]);m.renderOrder=2,g.add(m),this.collecting&&this.staticLines.push(m)}if(this.collecting&&this.staticMeshes.push(g),l){let x=Math.abs(Math.cos(d)),m=Math.abs(Math.sin(d)),p=(n*x+o*m)/2,E=(n*m+o*x)/2;this.addCollider(t-p,t+p,i,i+r,e-E,e+E,h,g,f)}return g}addAccent(t,e,i,n,r,o,a="red"){let c=new ee(new se(n,r,o),this.materials[a]);return c.position.set(t,e,i),c.renderOrder=3,this.root.add(c),this.collecting&&this.staticMeshes.push(c),c}batchStatic(){let t=this.staticMeshes,e=this.staticLines;this.staticMeshes=[],this.staticLines=[];let i=new Map;for(let o of t){o.updateWorldMatrix(!0,!1);let a=`${o.material.uuid}|${o.castShadow?1:0}${o.receiveShadow?1:0}|${o.renderOrder}`;i.has(a)||i.set(a,[]),i.get(a).push(o)}for(let o of i.values()){let a=o[0],c=new ee(Qx(o),a.material);c.name=`static-${a.name}`,c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,c.renderOrder=a.renderOrder,this.root.add(c)}let n=new Map;for(let o of e)o.updateWorldMatrix(!0,!1),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(o);let r=new R;for(let[o,a]of n){let c=a.reduce((d,g)=>d+g.geometry.attributes.position.count,0),l=new Float32Array(c*3),h=0;for(let d of a){let g=d.geometry.attributes.position;for(let x=0;x<g.count;x++)r.fromBufferAttribute(g,x).applyMatrix4(d.matrixWorld).toArray(l,h+x*3);h+=g.count*3,d.removeFromParent(),d.geometry.dispose()}let u=new ne;u.setAttribute("position",new ge(l,3));let f=new ai(u,o);f.name="static-edges",f.renderOrder=2,this.root.add(f)}for(let o of t)o.visible=!1}addRailing(t,e,i,n,r,{height:o=1,axis:a="x",gapEvery:c=2.2}={}){let l=a==="x"?i:n,h=a==="x",u=.055;for(let g of[o,o*.48]){let x=new ee(new se(h?l:u,u,h?u:l),this.materials.rail);x.position.set(t,r+g,e),x.castShadow=!1,x.receiveShadow=!1,this.root.add(x),this.collecting&&this.staticMeshes.push(x)}let f=Math.max(2,Math.round(l/c));for(let g=0;g<=f;g++){let x=g/f-.5,m=h?t+x*l:t,p=h?e:e+x*l,E=new ee(new se(.065,o,.065),this.materials.rail);E.position.set(m,r+o/2,p),this.root.add(E),this.collecting&&this.staticMeshes.push(E)}let d=.1;this.addCollider(t-(h?i/2:d),t+(h?i/2:d),r,r+o,e-(h?d:n/2),e+(h?d:n/2),!1,null,"railing")}addGrid(t,e,i,n,r,o,a,c){let l=[];for(let d=t;d<=e+.001;d+=o)l.push(d,r,i,d,r,n);for(let d=i;d<=n+.001;d+=o)l.push(t,r,d,e,r,d);let h=new ne;h.setAttribute("position",new re(l,3));let u=new Se({color:a,transparent:!0,opacity:c,depthWrite:!1}),f=new ai(h,u);return f.renderOrder=1,this.root.add(f),f}addCircleLine(t,e,i,n,r=9148838,o=.22,a=96){let c=[];for(let f=0;f<=a;f++){let d=f/a*Math.PI*2;c.push(new R(t+Math.cos(d)*n,i,e+Math.sin(d)*n))}let l=new ne().setFromPoints(c),h=new Se({color:r,transparent:!0,opacity:o,depthWrite:!1}),u=new Ti(l,h);return this.root.add(u),u}addBodyOutline(t,e,i=0){let n=[],r=(l,h)=>{let u=Math.cos(i),f=Math.sin(i);n.push(new R(t+l*u-h*f,.012,e+l*f+h*u))};for(let l=0;l<=18;l++){let h=l/18*Math.PI*2;r(Math.cos(h)*.22,Math.sin(h)*.22-.95)}r(-.38,-.66),r(-.38,.12),r(.38,.12),r(.38,-.66),r(-.38,-.66),r(-.38,.1),r(-.7,.92),r(-.16,.92),r(0,.1),r(.16,.92),r(.7,.92),r(-.38,-.55),r(-1.05,-.1),r(.38,-.55),r(1.05,-.18);let o=new ne().setFromPoints(n),a=new Se({color:13092024,transparent:!0,opacity:.2,depthWrite:!1}),c=new Ti(o,a);this.root.add(c)}makeSignTexture(t,e){let i=document.createElement("canvas");i.width=1024,i.height=256;let n=i.getContext("2d");n.clearRect(0,0,i.width,i.height),n.textBaseline="middle",n.fillStyle="#e9e7df",n.font='600 132px "Bahnschrift", "Segoe UI", sans-serif',n.letterSpacing="14px",n.fillText(t,16,116),n.fillStyle="#ff3048",n.fillRect(16,193,110,5),n.fillStyle="rgba(233,231,223,0.6)",n.font='34px "Cascadia Mono", Consolas, monospace',n.letterSpacing="8px",n.fillText(e,146,196);let r=new ei(i);return r.colorSpace=me,r.anisotropy=4,r}addSign(t,e,i,n,r=0){let o=this.makeSignTexture(t,e),a=new be({map:o,transparent:!0,depthWrite:!1,toneMapped:!1,side:ii}),c=new ee(new en(n[0],n[1]),a);return c.position.copy(i),c.rotation.y=r,c.renderOrder=4,this.root.add(c),c}build(){let e=(a,c,l,h,u,f=0,d=9.4-f)=>this.addBox({x:c,z:l,w:h,d:u,y:f,h:d,material:"concrete",edge:"edgeCool",name:a}),i=(a,c,l,h,u,f=0,d=1.18)=>this.addBox({x:c,z:l,w:h,d:u,y:f,h:d,material:"concreteLight",edge:"edgeBright",name:a}),n=(a,c,l=0,h=1.6)=>this.addBox({x:a,z:c,y:l,w:1.5,d:1.5,h,material:"crateWarm",edge:"edgeBright",name:"crate"});this.addBox({x:0,z:0,y:-.5,w:40,d:48,h:.5,material:"floor",edge:null,name:"floor"}),e("north-wall",0,-24,40.8,.8),e("south-wall",0,24,40.8,.8),e("west-wall",-20,0,.8,48),e("east-wall",20,0,.8,48),e("ceiling",0,0,40,48,9.4,.35),e("reception-ceiling",0,19,39.2,9.5,3.8,.2),e("lobby-ceiling",0,3,10,22,4,.2),e("archive-ceiling-south",-12.5,6,14.5,16,3.6,.2),e("archive-ceiling-north",-12.5,-9,14.5,14,3.6,.2),e("service-ceiling",12.5,7,14.5,14,3.6,.2),this.addGrid(-19,19,-23,23,.003,2,11846348,.1),e("reception-west",-11.5,14,17,.5),e("reception-east",11.5,14,17,.5),e("reception-lintel",0,14,6,.5,2.8),i("reception-desk",-7,18,4.2,1.1),i("reception-bench",8,20.5,4,.8,0,.7),e("entry-door",0,23.5,3,.16,0,2.8),this.addAccent(0,2.5,23.39,2.7,.035,.025);for(let a of[-5,5])e(`room-spine-${a}-south`,a,10,.5,8),e(`room-spine-${a}-middle`,a,-2,.5,8),e(`room-spine-${a}-north`,a,-13,.5,6),e(`room-lintel-${a}-south`,a,4,.5,4,2.8),e(`room-lintel-${a}-north`,a,-8,.5,4,2.8),this.addAccent(a+(a<0?.26:-.26),1.4,6.15,.025,2.5,.035,"redSoft");e("archive-divider-west",-18,-2,4,.5),e("archive-divider-east",-8.5,-2,7,.5),e("archive-door-lintel",-14,-2,4,.5,2.8),e("service-divider-west",7,0,4,.5),e("service-divider-east",13.5,0,1,.5),e("service-stair-wall",19,0,2,.5),e("service-door-lintel",11,0,4,.5,2.8),e("service-stair-lintel",16,0,4,.5,3.6),e("lobby-baffle",0,7,3.4,.65,0,3.1),this.addAccent(0,1.5,7.34,.04,2.3,.025),i("lobby-cover",-2.9,-3.5,1.3,1.2),i("archive-desk",-12.5,5,4,.8),n(-17,9,0,2.1),n(-9,10),i("archive-back-cover",-15,-7,3.6,.7),n(-8.5,-12,0,2.2),i("service-desk",14.5,4,4,.8),n(17.5,10,0,2),n(8,-4),this.addBox({x:0,z:-20,y:0,w:40,d:8,h:3,name:"north-terrace"}),this.addBox({x:16,z:-11,y:0,w:8,d:10,h:3,name:"east-terrace"}),this.addBox({x:16,z:-20,y:5.7,w:8,d:8,h:.3,name:"upper-catwalk"}),this.addGrid(-19,11,-23,-16.5,3.003,2,11846348,.12),this.addGrid(12.5,19,-15.5,-6.5,3.003,2,11846348,.12),this.addGrid(12.5,19,-23,-16.5,6.003,2,11846348,.12);for(let a=0;a<15;a++){let c=.5333333333333333,l=(a+1)*.2;this.addBox({x:0,z:-8-(a+.5)*c,w:4,d:c+.012,y:0,h:l,name:`central-step-${a}`,material:"concreteLight",edge:"edgeDim"}),this.addBox({x:16,z:2-(a+.5)*c,w:4,d:c+.012,y:0,h:l,name:`east-step-${a}`,material:"concreteLight",edge:"edgeDim"}),this.addBox({x:4+(a+.5)*c,z:-20,w:c+.012,d:3,y:3,h:l,name:`catwalk-step-${a}`,material:"concreteLight",edge:"edgeDim"}),this.addAccent(0,l+.008,-8-a*c,3.8,.01,.025,"redSoft"),this.addAccent(16,l+.008,2-a*c,3.8,.01,.025,"redSoft")}e("gallery-front-west",-11,-16,18,.45,3),e("gallery-front-east",7,-16,10,.45,3),e("gallery-door-lintel",0,-16,4,.45,5.8),this.addRailing(12,-11,0,10,3,{axis:"z"}),this.addRailing(13,-6,2,0,3),this.addRailing(19,-6,2,0,3),this.addRailing(12,-22.85,0,2.3,6,{axis:"z"}),this.addRailing(12,-17.15,0,2.3,6,{axis:"z"}),this.addRailing(16,-16,8,0,6),i("gallery-cover",-11,-21.7,3.8,.65,3),n(-17,-19,3),i("east-gallery-cover",17.5,-12.7,.65,2.7,3),i("catwalk-cover",16,-22.6,3.6,.65,6,1.22);for(let a of[-16,-4,8,20])this.addBox({x:0,z:a,y:8.95,w:39,d:.22,h:.45,material:"rail",edge:"edgeDim",collide:!1,bullet:!1,shadow:!1});let r=[[0,3.4,19],[0,3.6,10.5],[0,3.6,-3],[-12,3.2,7],[-13,3.2,-9],[13,3.2,7],[16,7.8,-9],[-10,7.8,-20],[16,8.6,-20]];for(let[a,c,l]of r){this.addBox({x:a,z:l,y:c,w:2.4,d:.35,h:.07,material:"light",edge:null,collide:!1,bullet:!1,shadow:!1}),this.addBox({x:a,z:l,y:c+.07,w:.025,d:.025,h:9.4-c-.07,material:"rail",edge:null,collide:!1,bullet:!1,shadow:!1});let h=new Ai(14476781,48,18,2);h.position.set(a,c-.15,l),this.root.add(h),this.fixtureLights.push(h)}this.scene.add(new kn(13228520,2568251,1.6)),this.scene.add(new Vn(10793666,.8));let o=new Rr(15134194,1.5);o.position.set(6,9,8),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.left=-24,o.shadow.camera.right=24,o.shadow.camera.top=28,o.shadow.camera.bottom=-28,o.shadow.camera.far=70,o.shadow.normalBias=.025,this.scene.add(o),this.root.getObjectByName("ceiling").castShadow=!1,this.scene.fog=new Fn(1120288,.008),this.scene.background=new Nt(1120288),this.addSign("RECEPTION","01 / PRIVATE FLOOR",new R(0,3.25,14.28),[4.8,.8]),this.addSign("ARCHIVE","02 / WEST WING",new R(-4.73,3.15,4),[2.6,.65],Math.PI/2),this.addSign("SERVICE","03 / EAST WING",new R(4.73,3.15,4),[2.6,.65],-Math.PI/2),this.addSign("GALLERY","+03 / UPPER ACCESS",new R(0,4.2,-23.58),[6,1.5]),this.addSign("CONTROL","+06 / CATWALK",new R(16,7.6,-23.58),[4,1]),this.addBodyOutline(-2.5,10.5,.32)}update(t){this.time+=t,this.dust&&(this.dust.rotation.y+=t*.0035)}verticalOverlap(t,e,i,n){return t.maxY>e+n+.001&&t.minY<e+i-.002}moveHorizontal(t,e,i,n,r,o,a=.42){let c=Math.max(1,Math.ceil(Math.hypot(e,i)/(n*.45))),l=1e-5;for(let h=0;h<c;h++){t.x+=e/c,t.z+=i/c;for(let u=0;u<8;u++){let f=!1;for(let d of this.colliders){if(!this.verticalOverlap(d,o,r,a))continue;let g=nl(t.x,d.minX,d.maxX),x=nl(t.z,d.minZ,d.maxZ),m=t.x-g,p=t.z-x,E=m*m+p*p;if(!(E>=n*n)){if(E>1e-12){let S=Math.sqrt(E),M=(n-S+l)/S;t.x+=m*M,t.z+=p*M}else{let M=[[t.x-d.minX,d.minX-n-l,null],[d.maxX-t.x,d.maxX+n+l,null],[t.z-d.minZ,null,d.minZ-n-l],[d.maxZ-t.z,null,d.maxZ+n+l]].reduce((I,A)=>I[0]<A[0]?I:A);M[1]!==null?t.x=M[1]:t.z=M[2]}f=!0}}if(!f)break}}}walkableTop(t,e,i,n){let r=-1/0;for(let o of this.colliders)o.maxY>n+.035||il(t,e,i,o)&&o.maxY>r&&(r=o.maxY);return r}landingTop(t,e,i,n){let r=-1/0;for(let o of this.colliders)o.maxY>n+.08||il(t,e,i,o)&&o.maxY>r&&(r=o.maxY);return r}ceilingHeight(t,e,i,n,r){let o=1/0;for(let a of this.colliders)a.minY<n+.05||a.minY>n+r+.5||il(t,e,i,a)&&(o=Math.min(o,a.minY));return o}raycastWorld(t,e,i=140){this.raycaster.set(t,e.clone().normalize()),this.raycaster.far=i;let n=this.raycaster.intersectObjects(this.bulletMeshes,!1);return n.length?n[0]:null}lineOfSight(t,e){let i=new R().subVectors(e,t),n=i.length();if(n<.02)return!0;let r=this.raycastWorld(t,i.clone().normalize(),n+.25);return!r||r.distance>=n-.08}surfaceAt(t,e,i=7){let n=0;for(let r of this.colliders)r.maxY>i+.05||il(t,e,.25,r)&&r.maxY>n&&(n=r.maxY);return n}findRoute(t,e,i){let n=e.clone();n.y=t.y;let r=g=>g.x>=i[0]&&g.x<=i[1]&&g.z>=i[2]&&g.z<=i[3];if(r(n)&&ki(this,t,n))return[n];let o=this.navigationNodes,a=o.map(g=>g.y===t.y&&r(g)),c=o.map(()=>1/0),l=o.map(()=>-1),h=new Set;o.forEach((g,x)=>{a[x]&&ki(this,t,g)&&(c[x]=t.distanceTo(g))});let u=-1,f=1/0;for(let g=0;g<o.length;g++){let x=-1;if(c.forEach((E,S)=>{!h.has(S)&&Number.isFinite(E)&&(x<0||E<c[x])&&(x=S)}),x<0)break;h.add(x);let m=r(n)&&on(this,n)&&ki(this,o[x],n),p=c[x]+o[x].distanceTo(n)*(m?1:3)+(m?0:100);p<f&&(f=p,u=x);for(let E of this.navigationEdges[x]){if(!a[E])continue;let S=c[x]+o[x].distanceTo(o[E]);S<c[E]&&(c[E]=S,l[E]=x)}}if(u<0)return[];let d=[];for(let g=u;g>=0;g=l[g])d.unshift(o[g].clone());return r(n)&&on(this,n)&&ki(this,d.at(-1),n)&&d.push(n),d}atExit(t){let e=this.exit;return!!e&&Math.abs(t.y-e.y)<.35&&t.x>=e.minX&&t.x<=e.maxX&&t.z>=e.minZ&&t.z<=e.maxZ}exitDistance(t){if(!this.route)return 0;let e=1/0,i=0,n=0;for(let r=this.route.length-2;r>=0;r--){let o=this.route[r],a=this.route[r+1],c=a.clone().sub(o),l=c.length(),h=Math.max(0,Math.min(1,t.clone().sub(o).dot(c)/(l*l))),u=t.distanceTo(o.clone().addScaledVector(c,h));u<e&&(e=u,i=n+l*(1-h)),n+=l}return Math.ceil(i)}dispose(){let t=new Set,e=new Set,i=new Set;for(let n of this.sceneObjects)n.traverse(r=>{if(r.geometry&&t.add(r.geometry),r.material)for(let o of Array.isArray(r.material)?r.material:[r.material])e.add(o);r.isLight&&r.dispose?.()}),this.scene.remove(n);for(let n of Object.values(this.materials))e.add(n);for(let n of e){for(let r of Object.values(n))r?.isTexture&&i.add(r);n.dispose()}for(let n of i)n.dispose();for(let n of t)n.dispose()}}});var jx,sl,Md=Ue(()=>{jx=new Set(["KeyW","KeyA","KeyS","KeyD","Space","ShiftLeft","ShiftRight","ControlLeft","ControlRight","KeyC","KeyQ","KeyE","KeyR","KeyM","Escape","Tab"]),sl=class{constructor(){this.keys=new Set,this.pressed=new Set,this.mouse=[!1,!1,!1],this.mousePressed=[!1,!1,!1],this.dx=0,this.dy=0,this.locked=!1,this.enabled=!1,window.addEventListener("keydown",t=>{this.enabled&&jx.has(t.code)&&t.preventDefault(),!t.repeat&&(this.keys.add(t.code),this.pressed.add(t.code))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>this.clear()),document.addEventListener("mousedown",t=>{t.button<0||t.button>2||!this.locked||!this.enabled||(t.preventDefault(),this.mouse[t.button]=!0,this.mousePressed[t.button]=!0)}),document.addEventListener("mouseup",t=>{t.button<0||t.button>2||(this.mouse[t.button]=!1)}),document.addEventListener("contextmenu",t=>{(this.locked||this.enabled)&&t.preventDefault()}),document.addEventListener("mousemove",t=>{this.locked&&(this.dx+=t.movementX||0,this.dy+=t.movementY||0)})}isDown(t){return this.keys.has(t)}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}consumeMouse(t){return this.mousePressed[t]?(this.mousePressed[t]=!1,!0):!1}consumeMouseDelta(){let t={x:this.dx,y:this.dy};return this.dx=0,this.dy=0,t}clear(){this.keys.clear(),this.pressed.clear(),this.mouse[0]=this.mouse[1]=this.mouse[2]=!1,this.mousePressed[0]=this.mousePressed[1]=this.mousePressed[2]=!1,this.dx=0,this.dy=0}endFrame(){this.pressed.clear(),this.mousePressed[0]=this.mousePressed[1]=this.mousePressed[2]=!1,this.dx=0,this.dy=0}}});var rl,bd=Ue(()=>{rl=class{constructor(){this.ctx=null,this.master=null,this.compressor=null,this.delay=null,this.delaySend=null,this.noiseBuffer=null,this.muted=!1,this.ambient=null,this.heartTimer=0,this.ready=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-18,this.compressor.knee.value=24,this.compressor.ratio.value=5,this.compressor.attack.value=.003,this.compressor.release.value=.22,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.58,this.master.connect(this.compressor),this.compressor.connect(this.ctx.destination),this.delay=this.ctx.createDelay(1),this.delay.delayTime.value=.13;let e=this.ctx.createGain();e.gain.value=.22;let i=this.ctx.createGain();i.gain.value=.16,this.delay.connect(e),e.connect(this.delay),this.delay.connect(i),i.connect(this.master),this.delaySend=this.ctx.createGain(),this.delaySend.gain.value=1,this.delaySend.connect(this.delay),this.noiseBuffer=this.buildNoise(2),this.ready=!0,this.startAmbient()}buildNoise(t){let e=Math.floor(this.ctx.sampleRate*t),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let r=0;r<e;r++)n[r]=Math.random()*2-1;return i}get time(){return this.ctx?this.ctx.currentTime:0}makePan(t=0){let e=this.ctx.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e}noise({dur:t=.12,vol:e=.2,freq:i=900,q:n=1,type:r="bandpass",pan:o=0,when:a=0,attack:c=.002,send:l=0,rate:h=1}){if(!this.ready)return;let u=this.time+a,f=this.ctx.createBufferSource();f.buffer=this.noiseBuffer,f.playbackRate.value=h,f.loop=!0;let d=this.ctx.createBiquadFilter();d.type=r,d.frequency.value=i,d.Q.value=n;let g=this.ctx.createGain();g.gain.setValueAtTime(1e-4,u),g.gain.linearRampToValueAtTime(e,u+c),g.gain.exponentialRampToValueAtTime(1e-4,u+t);let x=this.makePan(o);if(f.connect(d),d.connect(g),g.connect(x),x.connect(this.master),l>0){let m=this.ctx.createGain();m.gain.value=l,x.connect(m),m.connect(this.delaySend)}f.start(u),f.stop(u+t+.03)}tone({freq:t=220,endFreq:e=null,dur:i=.2,vol:n=.12,type:r="sine",pan:o=0,when:a=0,attack:c=.003,send:l=0}){if(!this.ready)return;let h=this.time+a,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type=r,u.frequency.setValueAtTime(t,h),e&&u.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+i),f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(n,h+c),f.gain.exponentialRampToValueAtTime(1e-4,h+i);let d=this.makePan(o);if(u.connect(f),f.connect(d),d.connect(this.master),l>0){let g=this.ctx.createGain();g.gain.value=l,d.connect(g),g.connect(this.delaySend)}u.start(h),u.stop(h+i+.03)}startAmbient(){if(!this.ready||this.ambient)return;let t=this.time,e=this.ctx.createGain();e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.14,t+3.5),e.connect(this.master);let i=this.ctx.createOscillator();i.type="sine",i.frequency.value=46;let n=this.ctx.createGain();n.gain.value=.075,i.connect(n),n.connect(e);let r=this.ctx.createOscillator();r.type="sine",r.frequency.value=69.1,r.detune.value=5;let o=this.ctx.createGain();o.gain.value=.026,r.connect(o),o.connect(e);let a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;let c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=240;let l=this.ctx.createGain();l.gain.value=.018,a.connect(c),c.connect(l),l.connect(e);let h=this.ctx.createOscillator();h.frequency.value=.065;let u=this.ctx.createGain();u.gain.value=.012,h.connect(u),u.connect(n.gain),i.start(t),r.start(t),a.start(t),h.start(t),this.ambient={bus:e,drone:i,fifth:r,air:a,lfo:h}}setMuted(t){this.muted=t,this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.time),this.master.gain.linearRampToValueAtTime(t?1e-4:.58,this.time+.08))}toggleMute(){return this.setMuted(!this.muted),this.muted}uiClick(){this.tone({freq:820,endFreq:540,dur:.045,vol:.025,type:"square"})}gunshot(t=!0,e=0,i=0){if(this.ready)if(t)this.noise({dur:.16,vol:.36,freq:1100,q:.6,type:"bandpass",send:.35,rate:1.6}),this.noise({dur:.055,vol:.22,freq:3100,q:1.5,type:"highpass",send:.18}),this.tone({freq:120,endFreq:42,dur:.17,vol:.28,type:"sine"}),this.tone({freq:330,endFreq:140,dur:.055,vol:.06,type:"triangle",send:.2}),this.noise({dur:.035,vol:.055,freq:2400,q:2,type:"bandpass",when:.055,pan:.25});else{let n=1/(1+i*.045);this.noise({dur:.19,vol:.3*n,freq:850,q:.55,type:"bandpass",pan:e,send:.55,rate:1.2}),this.tone({freq:90,endFreq:34,dur:.2,vol:.16*n,type:"sine",pan:e,send:.3}),this.noise({dur:.05,vol:.12*n,freq:2800,q:1.4,type:"highpass",pan:e})}}emptyClick(){this.noise({dur:.018,vol:.09,freq:4200,q:4,type:"bandpass"}),this.tone({freq:760,dur:.025,vol:.03,type:"square"})}reload(){this.ready&&(this.noise({dur:.035,vol:.07,freq:1900,q:2.6,type:"bandpass"}),this.noise({dur:.04,vol:.08,freq:1100,q:2,type:"bandpass",when:.28}),this.tone({freq:260,endFreq:180,dur:.045,vol:.04,type:"square",when:.34}),this.noise({dur:.045,vol:.09,freq:2600,q:2.5,type:"bandpass",when:.92}),this.tone({freq:520,endFreq:700,dur:.04,vol:.035,type:"square",when:.98}),this.noise({dur:.03,vol:.055,freq:3600,q:3,type:"bandpass",when:1.17}))}hitmarker(t=!1){this.tone({freq:t?125:100,endFreq:t?54:62,dur:t?.13:.09,vol:t?.1:.07,type:"sine"}),this.noise({dur:t?.08:.055,vol:t?.065:.045,freq:t?440:310,q:.55,type:"lowpass"})}bodyImpact(){this.tone({freq:110,endFreq:65,dur:.12,vol:.11,type:"sine"}),this.noise({dur:.05,vol:.055,freq:500,q:.8,type:"lowpass"})}neutralized(){this.tone({freq:76,endFreq:34,dur:.36,vol:.14,type:"sine"}),this.noise({dur:.25,vol:.09,freq:230,q:.5,type:"lowpass",send:.12}),this.lowBreath({pitch:78,dur:.35,vol:.045})}whiz(t=0,e=1){if(!this.ready)return;let i=.11*e;this.noise({dur:.16,vol:i,freq:3300,q:.8,type:"highpass",pan:t,rate:1.3}),this.tone({freq:1700,endFreq:420,dur:.1,vol:i*.25,type:"sine",pan:t})}hurt(t=1){this.ready&&(this.tone({freq:92,endFreq:38,dur:.3,vol:.3,type:"sine"}),this.noise({dur:.28,vol:.16,freq:260,q:.5,type:"lowpass",send:.1}),this.lowBreath({pitch:t>=2?76:88,dur:t>=2?.48:.3,vol:.085,when:.025}),t>=2&&this.tone({freq:49,endFreq:35,dur:.75,vol:.13,type:"sine",when:.08}))}lowBreath({pitch:t=82,dur:e=.4,vol:i=.07,when:n=0}={}){if(!this.ready)return;let r=this.time+n,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(t,r),o.frequency.exponentialRampToValueAtTime(t*.72,r+e);let a=this.ctx.createBiquadFilter();a.type="lowpass",a.Q.value=.45,a.frequency.setValueAtTime(360,r),a.frequency.exponentialRampToValueAtTime(170,r+e);let c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(i,r+.025),c.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(c),c.connect(this.master),o.start(r),o.stop(r+e+.03),this.noise({dur:e,vol:i*.7,freq:300,q:.45,type:"lowpass",when:n,attack:.025,rate:.65})}heartbeat(t=1){this.ready&&(this.tone({freq:55,endFreq:38,dur:.16,vol:.12*t,type:"sine"}),this.tone({freq:48,endFreq:34,dur:.2,vol:.09*t,type:"sine",when:.18}))}footstep(t=1,e=0){this.noise({dur:.055,vol:Math.min(.055,.018+t*.005),freq:240+Math.random()*140,q:.8,type:"lowpass",pan:e})}jump(){this.noise({dur:.07,vol:.04,freq:360,q:.8,type:"lowpass"})}land(t=!1){this.noise({dur:t?.13:.075,vol:t?.11:.055,freq:210,q:.8,type:"lowpass"}),this.tone({freq:68,endFreq:42,dur:t?.18:.1,vol:t?.1:.04,type:"sine"})}enemyAlert(){this.ready&&(this.tone({freq:420,endFreq:300,dur:.12,vol:.035,type:"square",send:.5}),this.tone({freq:310,endFreq:210,dur:.16,vol:.03,type:"square",when:.09,send:.5}))}victory(){if(!this.ready)return;[110,164.8,220,329.6].forEach((e,i)=>{this.tone({freq:e,dur:2.4,vol:.055,type:"sine",when:i*.11,send:.5,attack:.03}),this.tone({freq:e*2.01,dur:1.8,vol:.014,type:"triangle",when:i*.11,send:.4})})}death(){this.ready&&(this.tone({freq:62,endFreq:26,dur:1.65,vol:.23,type:"sine",attack:.018,send:.15}),this.lowBreath({pitch:70,dur:.85,vol:.095}),this.noise({dur:.85,vol:.12,freq:190,q:.45,type:"lowpass",send:.15}),this.tone({freq:52,endFreq:30,dur:.42,vol:.12,type:"sine",when:.3,attack:.012}))}updateHeartbeat(t,e){!this.ready||e<1||(this.heartTimer-=t,this.heartTimer<=0&&(this.heartbeat(e>=2?1.45:.8),this.heartTimer=e>=2?.72:1.08))}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}}});var ol,Or,Sd=Ue(()=>{Xe();ol=class extends ne{constructor(t=new ee,e=new R,i=new De,n=new R(1,1,1)){super();let r=[],o=[],a=[],c=new R,l=new Dt().getNormalMatrix(t.matrixWorld),h=new Kt;h.makeRotationFromEuler(i),h.setPosition(e);let u=new Kt;u.copy(h).invert(),f(),this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(a,2)),o.length>0&&this.setAttribute("normal",new re(o,3));function f(){let m=[],p=new R,E=new R,S=t.geometry,M=S.attributes.position,I=S.attributes.normal;if(S.index!==null){let A=S.index;for(let v=0;v<A.count;v++)p.fromBufferAttribute(M,A.getX(v)),I?(E.fromBufferAttribute(I,A.getX(v)),d(m,p,E)):d(m,p)}else{if(M===void 0)return;for(let A=0;A<M.count;A++)p.fromBufferAttribute(M,A),I?(E.fromBufferAttribute(I,A),d(m,p,E)):d(m,p)}m=g(m,c.set(1,0,0)),m=g(m,c.set(-1,0,0)),m=g(m,c.set(0,1,0)),m=g(m,c.set(0,-1,0)),m=g(m,c.set(0,0,1)),m=g(m,c.set(0,0,-1));for(let A=0;A<m.length;A++){let v=m[A];a.push(.5+v.position.x/n.x,.5+v.position.y/n.y),v.position.applyMatrix4(h),r.push(v.position.x,v.position.y,v.position.z),v.normal!==null&&o.push(v.normal.x,v.normal.y,v.normal.z)}}function d(m,p,E=null){p.applyMatrix4(t.matrixWorld),p.applyMatrix4(u),E?(E.applyNormalMatrix(l),m.push(new Or(p.clone(),E.clone()))):m.push(new Or(p.clone()))}function g(m,p){let E=[],S=.5*Math.abs(n.dot(p));for(let M=0;M<m.length;M+=3){let I=0,A,v,T,y,_=m[M+0].position.dot(p)-S,C=m[M+1].position.dot(p)-S,L=m[M+2].position.dot(p)-S,U=_>0,N=C>0,H=L>0;switch(I=(U?1:0)+(N?1:0)+(H?1:0),I){case 0:{E.push(m[M]),E.push(m[M+1]),E.push(m[M+2]);break}case 1:{if(U&&(A=m[M+1],v=m[M+2],T=x(m[M],A,p,S),y=x(m[M],v,p,S)),N){A=m[M],v=m[M+2],T=x(m[M+1],A,p,S),y=x(m[M+1],v,p,S),E.push(T),E.push(v.clone()),E.push(A.clone()),E.push(v.clone()),E.push(T.clone()),E.push(y);break}H&&(A=m[M],v=m[M+1],T=x(m[M+2],A,p,S),y=x(m[M+2],v,p,S)),E.push(A.clone()),E.push(v.clone()),E.push(T),E.push(y),E.push(T.clone()),E.push(v.clone());break}case 2:{U||(A=m[M].clone(),v=x(A,m[M+1],p,S),T=x(A,m[M+2],p,S),E.push(A),E.push(v),E.push(T)),N||(A=m[M+1].clone(),v=x(A,m[M+2],p,S),T=x(A,m[M],p,S),E.push(A),E.push(v),E.push(T)),H||(A=m[M+2].clone(),v=x(A,m[M],p,S),T=x(A,m[M+1],p,S),E.push(A),E.push(v),E.push(T));break}case 3:break}}return E}function x(m,p,E,S){let M=m.position.dot(E)-S,I=p.position.dot(E)-S,A=M/(M-I),v=new R(m.position.x+A*(p.position.x-m.position.x),m.position.y+A*(p.position.y-m.position.y),m.position.z+A*(p.position.z-m.position.z)),T=null;return m.normal!==null&&p.normal!==null&&(T=new R(m.normal.x+A*(p.normal.x-m.normal.x),m.normal.y+A*(p.normal.y-m.normal.y),m.normal.z+A*(p.normal.z-m.normal.z))),new Or(v,T)}}},Or=class{constructor(t,e=null){this.position=t,this.normal=e}clone(){let t=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(t,e)}}});function al(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ne,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ed(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Ed(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ed(s){let t,e,i,n=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ge(o,e,i),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var Kc=Ue(()=>{Xe()});var Td,ll,wd=Ue(()=>{Xe();Sd();Kc();Td=new R(0,1,0),ll=class{constructor(t){this.scene=t,this.items=[],this.bulletHoles=[],this.maxBulletHoles=128,this.bulletHoleMesh=null,this.bulletHoleMaterial=null}tracer(t,e,i=15921384,n=.075,r=.6){let o=new ne().setFromPoints([t.clone(),e.clone()]),a=new Se({color:i,transparent:!0,opacity:r,depthWrite:!1,blending:Ri}),c=new Ti(o,a);c.renderOrder=6,this.scene.add(c),this.items.push({type:"line",obj:c,mat:a,life:n,maxLife:n,opacity:r})}enemyTracer(t,e,i=16726862){this.tracer(t,e,i,.1,.44)}burst(t,{count:e=8,color:i=16777215,size:n=.035,speed:r=2.2,spread:o=1,gravity:a=8,life:c=.55,additive:l=!0}={}){let h=new Float32Array(e*3),u=new Float32Array(e*3);for(let x=0;x<e;x++){let m=new R((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2).normalize();m.y+=.25,m.normalize();let p=r*(.35+Math.random()*.85);h[x*3]=t.x,h[x*3+1]=t.y,h[x*3+2]=t.z,u[x*3]=m.x*p*o,u[x*3+1]=m.y*p*o,u[x*3+2]=m.z*p*o}let f=new ne;f.setAttribute("position",new ge(h,3));let d=new Bn({color:i,size:n,transparent:!0,opacity:.95,depthWrite:!1,blending:l?Ri:Qi,sizeAttenuation:!0}),g=new Cs(f,d);g.frustumCulled=!1,this.scene.add(g),this.items.push({type:"points",obj:g,mat:d,geo:f,velocities:u,life:c,maxLife:c,gravity:a})}impact(t,e=null){e?.object&&e.face&&this.bulletHole(e),this.burst(t,{count:7,color:16770500,size:.028,speed:2.8,gravity:12,life:.35}),this.burst(t,{count:3,color:10267574,size:.018,speed:1.1,gravity:3,life:.5})}buildBulletHoleTexture(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.clearRect(0,0,128,128);let i=e.createRadialGradient(64,64,9,64,64,44);i.addColorStop(0,"rgba(5,5,6,0.9)"),i.addColorStop(.45,"rgba(15,13,12,0.68)"),i.addColorStop(1,"rgba(15,13,12,0)"),e.fillStyle=i,e.fillRect(0,0,128,128),e.beginPath();for(let r=0;r<14;r++){let o=r/14*Math.PI*2,a=20+r*7%13,c=64+Math.cos(o)*a,l=64+Math.sin(o)*a;r===0?e.moveTo(c,l):e.lineTo(c,l)}e.closePath(),e.fillStyle="rgba(105,100,90,0.76)",e.fill(),e.strokeStyle="rgba(150,145,135,0.48)",e.lineWidth=1.5,e.stroke();for(let r=0;r<5;r++){let o=r*2.39+.3;e.beginPath(),e.moveTo(64+Math.cos(o)*24,64+Math.sin(o)*24),e.lineTo(64+Math.cos(o+.08)*37,64+Math.sin(o+.08)*37),e.lineTo(64+Math.cos(o+.03)*49,64+Math.sin(o+.03)*49),e.strokeStyle="rgba(12,11,10,0.7)",e.lineWidth=2,e.stroke()}e.beginPath(),e.ellipse(64,64,15,13,.3,0,Math.PI*2),e.fillStyle="#060607",e.fill();let n=new ei(t);return n.colorSpace=me,n}bulletHole(t){t.object.updateWorldMatrix(!0,!1);let e=t.face.normal.clone().applyNormalMatrix(new Dt().getNormalMatrix(t.object.matrixWorld)),i=new Ie().setFromUnitVectors(new R(0,0,1),e);i.multiply(new Ie().setFromAxisAngle(new R(0,0,1),Math.random()*Math.PI*2));let n=.14+Math.random()*.025,r=new ol(t.object,t.point.clone().addScaledVector(e,.002),new De().setFromQuaternion(i),new R(n,n,.018));if(!r.attributes.position.count){r.dispose();return}this.bulletHoles.push(r),this.bulletHoles.length>this.maxBulletHoles&&this.bulletHoles.shift().dispose();let o=al(this.bulletHoles);this.bulletHoleMaterial||(this.bulletHoleMaterial=new be({map:this.buildBulletHoleTexture(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.bulletHoleMesh?(this.bulletHoleMesh.geometry.dispose(),this.bulletHoleMesh.geometry=o):(this.bulletHoleMesh=new ee(o,this.bulletHoleMaterial),this.bulletHoleMesh.name="bullet-holes",this.bulletHoleMesh.renderOrder=1,this.scene.add(this.bulletHoleMesh))}blood(t,e,i=!1){let n=e.clone().normalize(),r=t.clone().addScaledVector(n,-.05),o=i?26:12,a=new Float32Array(o*3),c=new Float32Array(o*3);for(let f=0;f<o;f++){let g=new R((Math.random()-.5)*2.2,Math.random()*1.4,(Math.random()-.5)*2.2).add(n.clone().multiplyScalar(2.8+Math.random()*4.2));i&&g.multiplyScalar(1.25),a[f*3]=r.x,a[f*3+1]=r.y,a[f*3+2]=r.z,c[f*3]=g.x,c[f*3+1]=g.y,c[f*3+2]=g.z}let l=new ne;l.setAttribute("position",new ge(a,3));let h=new Bn({color:i?16720957:10360617,size:i?.05:.032,transparent:!0,opacity:.92,depthWrite:!1,sizeAttenuation:!0}),u=new Cs(l,h);u.frustumCulled=!1,this.scene.add(u),this.items.push({type:"points",obj:u,mat:h,geo:l,velocities:c,life:i?1.1:.75,maxLife:i?1.1:.75,gravity:10}),i&&this.burst(t,{count:10,color:16729692,size:.035,speed:3.5,gravity:9,life:.8})}casing(t,e){let i=new se(.012,.022,.035),n=new be({color:14206351,toneMapped:!1,transparent:!0}),r=new ee(i,n);r.position.copy(t),this.scene.add(r);let o=new R().crossVectors(e,Td).normalize(),a=new R().addScaledVector(o,.8+Math.random()*.8).addScaledVector(Td,.9+Math.random()*.7).addScaledVector(e,-.3);this.items.push({type:"casing",obj:r,mat:n,geo:i,velocity:a,angular:new R(Math.random()*9,Math.random()*9,Math.random()*9),life:1.2,maxLife:1.2,bounced:!1})}clear(){this.bulletHoleMesh&&(this.scene.remove(this.bulletHoleMesh),this.bulletHoleMesh.geometry.dispose(),this.bulletHoleMesh=null);for(let t of this.bulletHoles)t.dispose();this.bulletHoles=[];for(let t of this.items)this.scene.remove(t.obj),t.geo&&t.geo.dispose(),t.mat&&t.mat.dispose();this.items=[]}update(t){for(let e=this.items.length-1;e>=0;e--){let i=this.items[e];if(i.life-=t,i.life<=0){this.scene.remove(i.obj),i.geo&&i.geo.dispose(),i.mat&&i.mat.dispose(),this.items.splice(e,1);continue}let n=Math.min(1,i.life/(i.maxLife*.65));if(i.type==="line")i.mat.opacity=i.opacity*n;else if(i.type==="points"){i.mat.opacity=.95*n;let r=i.geo.attributes.position.array,o=i.velocities;for(let a=0;a<r.length;a+=3)o[a+1]-=i.gravity*t,r[a]+=o[a]*t,r[a+1]+=o[a+1]*t,r[a+2]+=o[a+2]*t,r[a+1]<.02&&(r[a+1]=.02,o[a+1]*=-.18,o[a]*=.8,o[a+2]*=.8);i.geo.attributes.position.needsUpdate=!0}else if(i.type==="casing"){let r=i.obj.position;i.velocity.y-=9.8*t,r.addScaledVector(i.velocity,t),i.obj.rotation.x+=i.angular.x*t,i.obj.rotation.y+=i.angular.y*t,i.obj.rotation.z+=i.angular.z*t,r.y<.03&&!i.bounced&&(r.y=.03,i.velocity.y*=-.36,i.velocity.x*=.55,i.velocity.z*=.55,i.angular.multiplyScalar(.55),i.bounced=!0),i.life<.4&&(i.mat.opacity=i.life/.4)}}}}});var Vt,cl,Ad=Ue(()=>{Vt=s=>document.getElementById(s),cl=class{constructor(){this.hud=Vt("hud"),this.menu=Vt("menu"),this.pause=Vt("pause"),this.pauseCopy=document.querySelector(".pause-panel .panel-copy"),this.end=Vt("end"),this.enemyCount=Vt("enemy-count"),this.conditionLines=Vt("condition-lines"),this.crosshair=Vt("crosshair"),this.weaponClearance=Vt("weapon-clearance"),this.weaponBlocked=!1,this.hitmarkerEl=Vt("hitmarker"),this.ammoCount=Vt("ammo-count"),this.bulletRack=Vt("bullet-rack"),this.weaponBlock=document.querySelector(".weapon-block"),this.reloadFill=Vt("reload-fill"),this.reloadTrack=Vt("reload-track"),this.upperFeed=Vt("upper-feed"),this.toastEl=Vt("toast"),this.introCard=Vt("intro-card"),this.damageFlash=Vt("damage-flash"),this.fade=Vt("fade"),this.lockHint=Vt("lock-hint"),this.startButton=Vt("start-button"),this.resumeButton=Vt("resume-button"),this.pauseRestartButton=Vt("pause-restart-button"),this.pauseMenuButton=Vt("pause-menu-button"),this.restartButton=Vt("restart-button"),this.endMenuButton=Vt("end-menu-button"),this.endTitle=Vt("end-title"),this.endKicker=Vt("end-kicker"),this.endCopy=Vt("end-copy"),this.statTime=Vt("stat-time"),this.statAccuracy=Vt("stat-accuracy"),this.statHeadshots=Vt("stat-headshots"),this.statKills=Vt("stat-kills"),this.menu=Vt("menu"),this.lastAmmo=-1,this.lastReloading=null,this.currentCondition=0,this.toastTimer=0,this.feedTimers=[],this.hitmarkerTimer=0,this.bullets=[];for(let t=0;t<12;t++){let e=document.createElement("span");e.className="bullet",this.bulletRack.appendChild(e),this.bullets.push(e)}}bind(t){this.startButton.addEventListener("click",()=>t.start()),Vt("map-select").addEventListener("change",e=>t.map(e.target.value)),this.resumeButton.addEventListener("click",()=>t.resume()),this.pauseRestartButton.addEventListener("click",()=>t.restart()),this.pauseMenuButton.addEventListener("click",()=>t.menu()),this.restartButton.addEventListener("click",()=>t.restart()),this.endMenuButton.addEventListener("click",()=>t.menu())}showMenu(){this.menu.classList.remove("hidden"),this.hud.classList.add("hidden"),this.pause.classList.add("hidden"),this.end.classList.add("hidden"),this.lockHint.classList.add("hidden"),document.body.classList.remove("wounded","critical"),this.setCondition(0),this.fade.classList.remove("visible")}startRun(){this.setWeaponBlocked(!1),this.menu.classList.add("hidden"),this.end.classList.add("hidden"),this.pause.classList.add("hidden"),this.hud.classList.remove("hidden"),this.lockHint.classList.add("hidden"),this.introCard.classList.remove("show"),this.clearFeed(),document.body.classList.remove("wounded","critical"),this.setCondition(0)}showPause(t="\u67AA\u58F0\u8FD8\u5728\u7B49\u4F60\u3002"){this.pauseCopy.textContent=t,this.pause.classList.remove("hidden"),this.lockHint.classList.add("hidden")}hidePause(){this.pause.classList.add("hidden")}showEnd({victory:t,reason:e,stats:i}){this.end.classList.remove("hidden","victory","death"),this.end.classList.add(t?"victory":"death"),this.endTitle.textContent=t?this.mission==="escape"?"EXTRACTED":"FLOOR CLEARED":"YOU WERE HIT",this.endKicker.textContent=t?"MISSION REPORT // COMPLETE":"MISSION REPORT // TERMINATED",this.endCopy.textContent=t?this.mission==="escape"?"\u5DF2\u62B5\u8FBE\u5B89\u5168\u51FA\u53E3\u3002\u4F60\u6D3B\u7740\u79BB\u5F00\u4E86\u9152\u5E97\u3002":"\u5185\u533A\u5DF2\u6E05\u7A7A\u3002\u4F60\u8FD8\u5728\u547C\u5438\u3002":e==="head"?"\u4E00\u67AA\u3002\u7ED3\u679C\u5DF2\u7ECF\u5199\u597D\u4E86\u3002":e==="body"?"\u4ED6\u4EEC\u6309\u987A\u5E8F\u5F00\u67AA\uFF1A\u8EAF\u5E72\uFF0C\u8EAF\u5E72\uFF0C\u7136\u540E\u5934\u90E8\u3002":"\u522B\u5728\u539F\u5730\u505C\u7559\u3002",this.statTime.textContent=i.time,this.statAccuracy.textContent=i.accuracy,this.statHeadshots.textContent=i.headshots,this.statKills.textContent=i.kills,this.fade.classList.remove("visible"),this.lockHint.classList.add("hidden")}hideEnd(){this.end.classList.add("hidden")}setFade(t){this.fade.classList.toggle("visible",t)}setLockHint(t){this.lockHint.classList.toggle("hidden",!t)}setIntro(){this.introCard.classList.remove("show"),this.introCard.offsetWidth,this.introCard.classList.add("show")}setEnemyCount(t){let e=String(Math.max(0,t)).padStart(2,"0");this.enemyCount.textContent!==e&&(this.enemyCount.textContent=e)}setMission(t,e){let i=t.id==="hotel";this.mission=t.objective,Vt("map-select").value=t.id,Vt("mission-label").textContent=i?"CASE 02 // HOTEL CORRIDORS":"CASE 01 // THE INTERIOR",Vt("mission-title").textContent=i?"REACH THE SAFE EXIT":"CLEAR THE FLOOR",Vt("exit-guidance").classList.toggle("hidden",!i),Vt("mission-tagline").innerHTML=i?"\u9152\u5E97\u56DE\u5ECA\u3002\u53EA\u6709\u4E00\u6761\u51FA\u8DEF\u3002<br />\u6CBF\u7EA2\u8272\u5730\u6BEF\u63A8\u8FDB\uFF0C\u62B5\u8FBE\u5B89\u5168\u51FA\u53E3\u3002":"\u4E03\u4E2A\u4EBA\u3002\u4E00\u628A\u624B\u67AA\u3002<br />\u4ED6\u4EEC\u51FA\u624B\u4E4B\u524D\uFF0C\u4F1A\u5148\u544A\u8BC9\u4F60\u3002",this.startButton.querySelector(".button-copy").innerHTML=i?"\u8FDB\u5165\u9152\u5E97<em>ENTER THE HOTEL</em>":"\u8FDB\u5165\u5185\u533A<em>ENTER THE INTERIOR</em>",Vt("briefing-objective").textContent=i?"\u62B5\u8FBE\u5B89\u5168\u51FA\u53E3\u5373\u53EF\u83B7\u80DC\uFF0C\u65E0\u9700\u6E05\u9664\u6240\u6709\u654C\u4EBA\u3002":"\u9010\u5BA4\u63A8\u8FDB\uFF0C\u6E05\u9664\u5185\u533A\u6240\u6709\u6B66\u88C5\u4EBA\u5458\u3002",this.menu.querySelector(".menu-kicker").innerHTML=i?"<span></span> ONE MAN. ONE PISTOL. ONE WAY OUT.":"<span></span> ONE MAN. ONE PISTOL. ONE FLOOR.",this.menu.dataset.scene=i?"SCENE 02 / HOTEL / 03:27":"SCENE 01 / INTERIOR / 03:14",this.introCard.querySelector(".intro-kicker").textContent=i?`HOTEL // ${e} HOSTILES`:`THE INTERIOR // ${e} HOSTILES`,this.introCard.querySelector(".intro-title").textContent=i?"FIND THE SAFE EXIT":"THEY SHOOT IN THREES",this.introCard.querySelector(".intro-sub").innerHTML=i?"\u6CBF\u7EA2\u8272\u5730\u6BEF\u4E0E\u697C\u68AF\u524D\u8FDB\u3002<br />\u6D3B\u7740\u62B5\u8FBE\u51FA\u53E3\uFF0C\u4E0D\u5FC5\u6E05\u573A\u3002":"\u4E24\u67AA\u8EAF\u5E72\uFF0C\u4E00\u67AA\u5934\u3002<br />\u522B\u505C\u5728\u539F\u5730\u3002",this.setEnemyCount(e),this.setExitDistance(t.exitDistance(t.spawn))}setExitDistance(t){let e=`\u5B89\u5168\u51FA\u53E3 \xB7 \u7EA6 ${t} M`;Vt("exit-guidance").textContent!==e&&(Vt("exit-guidance").textContent=e)}setCondition(t){if(this.currentCondition!==t&&(this.currentCondition=t,document.body.classList.toggle("wounded",t>=1),document.body.classList.toggle("critical",t>=2),this.conditionLines.innerHTML="",t>=1)){let e=document.createElement("div");e.className="condition-tag",e.textContent=t>=2?"CRITICAL":"WOUNDED",this.conditionLines.appendChild(e);let i=document.createElement("div");i.className="condition-tag sub",i.textContent=t>=2?"BLEEDING OUT \xB7 MOVE":"BLEEDING \xB7 KEEP MOVING",this.conditionLines.appendChild(i)}}setAmmo(t,{reloading:e=!1,progress:i=0}={}){if(t!==this.lastAmmo){this.ammoCount.textContent=String(t).padStart(2,"0"),this.bulletRack.replaceChildren(),this.bullets=[];for(let r=0;r<12;r++){let o=document.createElement("span");o.className=`bullet${r<12-t?" spent":""}`,this.bulletRack.appendChild(o),this.bullets.push(o)}this.weaponBlock.classList.toggle("empty",t===0),this.lastAmmo=t}e!==this.lastReloading&&(this.weaponBlock.classList.toggle("reloading",e),this.lastReloading=e);let n=e?Math.max(0,Math.min(1,i))*100:0;this.reloadFill.style.width=`${n.toFixed(1)}%`}setSpread(t){this.crosshair.style.setProperty("--gap",`${t.toFixed(1)}px`)}setWeaponBlocked(t){this.weaponBlocked!==t&&(this.weaponBlocked=t,this.crosshair.classList.toggle("obstructed",t),this.weaponClearance.classList.toggle("hidden",!t))}setAimTarget(t){this.crosshair.classList.toggle("on-target",t==="head")}hitmarker(t=!1,e=!1){let i=this.hitmarkerEl;i.classList.remove("show","head"),i.offsetWidth,t&&i.classList.add("head"),e&&i.classList.add("head"),i.classList.add("show"),clearTimeout(this.hitmarkerTimer),this.hitmarkerTimer=setTimeout(()=>i.classList.remove("show"),300)}damage(t=1){let e=this.damageFlash;e.classList.remove("hit","critical"),e.offsetWidth,e.classList.add(t>=2?"critical":"hit")}feed(t,e=""){let i=document.createElement("div");for(i.className=`feed-item ${e}`,i.textContent=t,this.upperFeed.appendChild(i);this.upperFeed.children.length>4;)this.upperFeed.firstElementChild.remove();let n=setTimeout(()=>{this.feedTimers=this.feedTimers.filter(r=>r!==n),i.classList.add("fade-out"),setTimeout(()=>i.remove(),380)},2300);this.feedTimers.push(n)}clearFeed(){for(let t of this.feedTimers)clearTimeout(t);this.feedTimers=[],this.upperFeed.replaceChildren()}toast(t,e=1700){this.toastEl.textContent=t,this.toastEl.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toastEl.classList.remove("show"),e)}reset(){this.lastAmmo=-1,this.lastReloading=null,this.currentCondition=-1,this.setCondition(0),this.setAmmo(12),this.clearFeed(),this.upperFeed.replaceChildren(),this.crosshair.classList.remove("on-target"),this.hitmarkerEl.classList.remove("show","head"),this.toastEl.classList.remove("show"),this.lockHint.classList.add("hidden")}}});function pi(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),c=Math.PI/4;zr.copy(t),zr[i]=0,zr.normalize();let l=.5*o/(o+a),h=1-zr.angleTo(s)/c;return Math.sign(zr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var zr,En,hl=Ue(()=>{Xe();zr=new R;En=class s extends se{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new R,l=new R,h=new R(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new R,m=.5/o;for(let p=0,E=0;p<u.length;p+=3,E+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[E+0]=pi(x,l,"z","y",r,i),d[E+1]=1-pi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[E+0]=1-pi(x,l,"z","y",r,i),d[E+1]=1-pi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[E+0]=1-pi(x,l,"x","z",r,t),d[E+1]=pi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[E+0]=1-pi(x,l,"x","z",r,t),d[E+1]=1-pi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[E+0]=1-pi(x,l,"x","y",r,t),d[E+1]=1-pi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[E+0]=pi(x,l,"x","y",r,t),d[E+1]=1-pi(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}}});function ul({closeUp:s=!1}={}){let t=new ve;t.name="ported-match-sidearm";let e=new xe({color:3950162,roughness:.59,metalness:.28}),i=new xe({color:2436664,roughness:.7,metalness:.14}),n=new xe({color:1054236,roughness:.96,metalness:.01}),r=new xe({color:12422237,roughness:.4,metalness:.48}),o=new xe({color:9475995,roughness:.45,metalness:.42}),a=new be({color:395532}),c=new be({color:16727624,toneMapped:!1}),l=new be({color:12506011,toneMapped:!1}),h=new Se({color:10333885,transparent:!0,opacity:.3}),u=new Se({color:6582656,transparent:!0,opacity:.2}),f=[],d=(y,_,C=0,L=0,U=0,N=t,H=null)=>{let k=new ee(y,_);return k.position.set(C,L,U),k.castShadow=!0,k.receiveShadow=!0,N.add(k),H&&k.add(new ai(new wi(y,32),H)),k},g=(y,_,C,L,U,N,H=i,k=t,$=.004,V=null)=>d(new En(y,_,C,1,$),H,L,U,N,k,V),x=(y,_,C,L,U,N,H,k=t,$=0)=>{let V=new se(y,_,C);V.rotateX($),V.translate(L,U,N),f.push({geometry:V,material:H,parent:k})},m=(y,_=xn)=>{let C=new _;return C.moveTo(...y[0]),y.slice(1).forEach(L=>C.lineTo(...L)),C.closePath(),C},p=new ve;p.name="slide",t.add(p);for(let y of[-1,1]){let _=m([[-.085,.014],[-.085,.072],[-.072,.09],[.29,.09],[.31,.076],[.31,.006],[-.065,.006]]);_.holes.push(m([[-.035,.036],[-.04,.046],[-.04,.086],[.053,.086],[.053,.043],[.044,.036]],Oi));for(let[L,U]of[[.145,.204],[.218,.253]])_.holes.push(m([[L,.034],[L+.012,.064],[U,.064],[U-.012,.034]],Oi));let C=new tn(_,{depth:.006,bevelEnabled:!1});C.rotateY(Math.PI/2),C.translate(y<0?-.043:.037,0,0),d(C,e,0,0,0,p,h);for(let L of[.045,.058,.071,-.267,-.281,-.295])x(.0015,.052,.005,y*.0438,.045,L,a,p,-.38)}g(.074,.012,.04,0,.084,.065,e,p,.003),g(.074,.012,.255,0,.084,-.1825,e,p,.003),g(.074,.01,.39,0,.011,-.11,e,p,.002),g(.078,.071,.009,0,.049,.081,i,p,.003,u);let E=d(new gn(.018,.018,.405,12),r,0,.049,-.1625);E.rotation.x=Math.PI/2;let S=m([[-.043,.021],[-.043,.075],[-.034,.084],[-.014,.084],[-.014,.074],[.014,.074],[.014,.084],[.034,.084],[.043,.075],[.043,.021],[.03,.006],[-.03,.006]]),M=new Oi;M.absarc(0,.049,.019,0,Math.PI*2,!0),S.holes.push(M),d(new tn(S,{depth:.055,bevelEnabled:!1}),e,0,0,-.365,t,u),d(new Ds(.017,.002,5,12),r,0,.049,-.366);let I=d(new Ps(.015,12),a,0,.049,-.368);I.rotation.y=Math.PI,g(.078,.049,.39,0,-.0185,-.12,i,t,.004,u);for(let y of[-1,1])x(.002,.009,.24,y*.04,-.028,-.17,a),x(.004,.015,.047,y*.042,-.006,.022,e),x(.003,.008,.05,y*.043,-.04,-.062,n);g(.074,.202,.115,0,-.144,.058,n,t,.012,u).rotation.x=-.22,g(.095,.025,.142,0,-.245,.081,i,t,.004,u);for(let y of[-1,1]){for(let _=0;_<(s?8:5);_++){let C=-.09-_*(s?.018:.029),L=.048+(-C-.09)*.22;x(.002,.006,.074,y*.0375,C,L,i)}for(let _ of[-.11,-.205])x(.003,.009,.009,y*.039,_,.058,e)}g(.069,.081,.018,0,-.085,-.12,i,t,.004,u).rotation.x=.18,g(.07,.015,.139,0,-.132,-.059,i,t,.005,u),g(.013,.052,.018,0,-.088,-.042,o,t,.003).rotation.x=-.18;for(let y of[-.073,-.087,-.101])x(.002,.007,.009,.007,y,-.044,a);g(.057,.016,.061,0,-.014,.113,i,t,.004,u).rotation.x=.3;let A=d(new Ds(.023,.0045,5,10,Math.PI*1.65),r,0,.016,.117);A.rotation.y=Math.PI/2,A.scale.set(.8,.65,1);let v=m([[-.043,.09],[-.043,.151],[-.034,.19],[-.024,.201],[.024,.201],[.037,.185],[.043,.149],[.043,.09]]);v.holes.push(m([[-.03,.112],[-.03,.15],[-.022,.183],[.022,.183],[.03,.15],[.03,.112]],Oi)),d(new tn(v,{depth:.018,bevelEnabled:!1}),i,0,0,.044,p,u),g(.084,.014,.094,0,.094,.035,i,p,.003);let T=new be({color:7445127,transparent:!0,opacity:.09,depthWrite:!1,side:ii});d(new en(.059,.065),T,0,.148,.055,p),d(new Ps(.002,8),c,0,.148,.064,p);for(let y of[-1,1]){let _=d(new gn(.012,.012,.007,10),i,y*.046,.126,.051,p);_.rotation.z=Math.PI/2}g(.013,.015,.025,0,.097,-.281,i,p,.002),x(.006,.004,.017,0,.106,-.281,l,p);for(let y of[t,p])for(let _ of[e,i,n,r,o,a,c,l]){let C=f.filter(L=>L.parent===y&&L.material===_);C.length&&(d(al(C.map(L=>L.geometry)),_,0,0,0,y),C.forEach(L=>L.geometry.dispose()))}return t.userData={slide:p,muzzle:new R(0,.049,-.368),ejection:new R(.045,.052,-.005),grips:[new R(-.1,-.105,-.015),new R(.035,-.095,.065)]},t}var $c=Ue(()=>{Xe();hl();Kc()});var jt,oe,Re,kt,Me,$n,Jn,Qn,Oe,Rd,Cd,Li,Pd,dl,Id,Ld,Hr,ty,Dd=Ue(()=>{Xe();jt={c:null,u:[new R,new R,new R],e:[]},oe={c:null,u:[new R,new R,new R],e:[]},Re=[[],[],[]],kt=[[],[],[]],Me=[],$n=new R,Jn=new R,Qn=new R,Oe=new R,Rd=new R,Cd=new R,Li=new Dt,Pd=new $e,dl=new Kt,Id=new Kt,Ld=new bi,Hr=class{constructor(t=new R,e=new R,i=new Dt){this.center=t,this.halfSize=e,this.rotation=i}set(t,e,i){return this.center=t,this.halfSize=e,this.rotation=i,this}copy(t){return this.center.copy(t.center),this.halfSize.copy(t.halfSize),this.rotation.copy(t.rotation),this}clone(){return new this.constructor().copy(this)}getSize(t){return t.copy(this.halfSize).multiplyScalar(2)}clampPoint(t,e){let i=this.halfSize;Oe.subVectors(t,this.center),this.rotation.extractBasis($n,Jn,Qn),e.copy(this.center);let n=Ee.clamp(Oe.dot($n),-i.x,i.x);e.add($n.multiplyScalar(n));let r=Ee.clamp(Oe.dot(Jn),-i.y,i.y);e.add(Jn.multiplyScalar(r));let o=Ee.clamp(Oe.dot(Qn),-i.z,i.z);return e.add(Qn.multiplyScalar(o)),e}containsPoint(t){return Oe.subVectors(t,this.center),this.rotation.extractBasis($n,Jn,Qn),Math.abs(Oe.dot($n))<=this.halfSize.x&&Math.abs(Oe.dot(Jn))<=this.halfSize.y&&Math.abs(Oe.dot(Qn))<=this.halfSize.z}intersectsBox3(t){return this.intersectsOBB(ty.fromBox3(t))}intersectsSphere(t){return this.clampPoint(t.center,Cd),Cd.distanceToSquared(t.center)<=t.radius*t.radius}intersectsOBB(t,e=Number.EPSILON){jt.c=this.center,jt.e[0]=this.halfSize.x,jt.e[1]=this.halfSize.y,jt.e[2]=this.halfSize.z,this.rotation.extractBasis(jt.u[0],jt.u[1],jt.u[2]),oe.c=t.center,oe.e[0]=t.halfSize.x,oe.e[1]=t.halfSize.y,oe.e[2]=t.halfSize.z,t.rotation.extractBasis(oe.u[0],oe.u[1],oe.u[2]);for(let r=0;r<3;r++)for(let o=0;o<3;o++)Re[r][o]=jt.u[r].dot(oe.u[o]);Oe.subVectors(oe.c,jt.c),Me[0]=Oe.dot(jt.u[0]),Me[1]=Oe.dot(jt.u[1]),Me[2]=Oe.dot(jt.u[2]);for(let r=0;r<3;r++)for(let o=0;o<3;o++)kt[r][o]=Math.abs(Re[r][o])+e;let i,n;for(let r=0;r<3;r++)if(i=jt.e[r],n=oe.e[0]*kt[r][0]+oe.e[1]*kt[r][1]+oe.e[2]*kt[r][2],Math.abs(Me[r])>i+n)return!1;for(let r=0;r<3;r++)if(i=jt.e[0]*kt[0][r]+jt.e[1]*kt[1][r]+jt.e[2]*kt[2][r],n=oe.e[r],Math.abs(Me[0]*Re[0][r]+Me[1]*Re[1][r]+Me[2]*Re[2][r])>i+n)return!1;return i=jt.e[1]*kt[2][0]+jt.e[2]*kt[1][0],n=oe.e[1]*kt[0][2]+oe.e[2]*kt[0][1],!(Math.abs(Me[2]*Re[1][0]-Me[1]*Re[2][0])>i+n||(i=jt.e[1]*kt[2][1]+jt.e[2]*kt[1][1],n=oe.e[0]*kt[0][2]+oe.e[2]*kt[0][0],Math.abs(Me[2]*Re[1][1]-Me[1]*Re[2][1])>i+n)||(i=jt.e[1]*kt[2][2]+jt.e[2]*kt[1][2],n=oe.e[0]*kt[0][1]+oe.e[1]*kt[0][0],Math.abs(Me[2]*Re[1][2]-Me[1]*Re[2][2])>i+n)||(i=jt.e[0]*kt[2][0]+jt.e[2]*kt[0][0],n=oe.e[1]*kt[1][2]+oe.e[2]*kt[1][1],Math.abs(Me[0]*Re[2][0]-Me[2]*Re[0][0])>i+n)||(i=jt.e[0]*kt[2][1]+jt.e[2]*kt[0][1],n=oe.e[0]*kt[1][2]+oe.e[2]*kt[1][0],Math.abs(Me[0]*Re[2][1]-Me[2]*Re[0][1])>i+n)||(i=jt.e[0]*kt[2][2]+jt.e[2]*kt[0][2],n=oe.e[0]*kt[1][1]+oe.e[1]*kt[1][0],Math.abs(Me[0]*Re[2][2]-Me[2]*Re[0][2])>i+n)||(i=jt.e[0]*kt[1][0]+jt.e[1]*kt[0][0],n=oe.e[1]*kt[2][2]+oe.e[2]*kt[2][1],Math.abs(Me[1]*Re[0][0]-Me[0]*Re[1][0])>i+n)||(i=jt.e[0]*kt[1][1]+jt.e[1]*kt[0][1],n=oe.e[0]*kt[2][2]+oe.e[2]*kt[2][0],Math.abs(Me[1]*Re[0][1]-Me[0]*Re[1][1])>i+n)||(i=jt.e[0]*kt[1][2]+jt.e[1]*kt[0][2],n=oe.e[0]*kt[2][1]+oe.e[1]*kt[2][0],Math.abs(Me[1]*Re[0][2]-Me[0]*Re[1][2])>i+n))}intersectsPlane(t){this.rotation.extractBasis($n,Jn,Qn);let e=this.halfSize.x*Math.abs(t.normal.dot($n))+this.halfSize.y*Math.abs(t.normal.dot(Jn))+this.halfSize.z*Math.abs(t.normal.dot(Qn)),i=t.normal.dot(this.center)-t.constant;return Math.abs(i)<=e}intersectRay(t,e){return this.getSize(Rd),Pd.setFromCenterAndSize(Oe.set(0,0,0),Rd),dl.setFromMatrix3(this.rotation),dl.setPosition(this.center),Id.copy(dl).invert(),Ld.copy(t).applyMatrix4(Id),Ld.intersectBox(Pd,e)?e.applyMatrix4(dl):null}intersectsRay(t){return this.intersectRay(t,Oe)!==null}fromBox3(t){return t.getCenter(this.center),t.getSize(this.halfSize).multiplyScalar(.5),this.rotation.identity(),this}equals(t){return t.center.equals(this.center)&&t.halfSize.equals(this.halfSize)&&t.rotation.equals(this.rotation)}applyMatrix4(t){let e=t.elements,i=Oe.set(e[0],e[1],e[2]).length(),n=Oe.set(e[4],e[5],e[6]).length(),r=Oe.set(e[8],e[9],e[10]).length();t.determinant()<0&&(i=-i),Li.setFromMatrix4(t);let a=1/i,c=1/n,l=1/r;return Li.elements[0]*=a,Li.elements[1]*=a,Li.elements[2]*=a,Li.elements[3]*=c,Li.elements[4]*=c,Li.elements[5]*=c,Li.elements[6]*=l,Li.elements[7]*=l,Li.elements[8]*=l,this.rotation.multiply(Li),this.halfSize.x*=i,this.halfSize.y*=n,this.halfSize.z*=r,Oe.setFromMatrixPosition(t),this.center.add(Oe),this}},ty=new Hr});function Vs(s,t,e,i){if(t.updateWorldMatrix(!0,!1),Ud.copy(t.userData.muzzle).applyMatrix4(t.matrixWorld),Sn(s,i,Ud.clone().sub(i),.025)<.999)return!0;for(let[n,r]of e){Vi.center.set(0,0,0),Vi.halfSize.copy(r).addScalar(.006),Vi.rotation.identity(),Vi.applyMatrix4(t.matrixWorld),Vi.center.copy(n).applyMatrix4(t.matrixWorld),Gi.copy(Vi.halfSize);let o=Vi.rotation.elements;kr.min.set(Math.abs(o[0])*Gi.x+Math.abs(o[3])*Gi.y+Math.abs(o[6])*Gi.z,Math.abs(o[1])*Gi.x+Math.abs(o[4])*Gi.y+Math.abs(o[7])*Gi.z,Math.abs(o[2])*Gi.x+Math.abs(o[5])*Gi.y+Math.abs(o[8])*Gi.z),kr.max.copy(Vi.center).add(kr.min),kr.min.negate().add(Vi.center);for(let a of s.colliders)if(fl.min.set(a.minX,a.minY,a.minZ),fl.max.set(a.maxX,a.maxY,a.maxZ),kr.intersectsBox(fl)&&Vi.intersectsBox3(fl))return!0}return!1}function Fd(s,t,e,i,n,r,o,a=0,c=0){t.rotation.copy(r);let l=d=>t.position.lerpVectors(n,o,d),h=a*Math.exp(-12*c);if(l(h),!Vs(s,t,e,i))return{clear:!0,amount:h};let u=h,f=null;for(let d=1;d<=8;d++){let g=h+(1-h)*d/8;if(l(g),!Vs(s,t,e,i)){f=g;break}u=g}if(f===null)return{clear:!1,amount:0};for(let d=0;d<5;d++){let g=(u+f)/2;l(g),Vs(s,t,e,i)?u=g:f=g}return h=f,l(h),{clear:!0,amount:h}}function pl(s,t,e,i,n,r,o,a,c=0,l=0){let h=new Ie().setFromEuler(r),u=new Ie().setFromEuler(a),f=g=>{t.position.lerpVectors(n,o,g),t.quaternion.slerpQuaternions(h,u,g)},d=Math.max(0,c*Math.exp(-10*l));if(f(d),Vs(s,t,e,i)){let g=d,x=null;for(let m=1;m<=12;m++){let p=d+(1-d)*m/12;if(f(p),!Vs(s,t,e,i)){x=p;break}g=p}if(x===null)return f(1),{amount:1,hidden:!0};for(let m=0;m<5;m++){let p=(g+x)/2;f(p),Vs(s,t,e,i)?g=p:x=p}d=x,f(d)}return{amount:d,hidden:!1}}var qe,Jc,Qc,Vi,fl,kr,Gi,Ud,jc=Ue(()=>{Xe();Dd();Br();qe=(s,t,e)=>new R(s,t,e),Jc=[[qe(0,.05,-.105),qe(.054,.055,.27)],[qe(0,.15,.052),qe(.047,.056,.026)],[qe(0,-.048,-.02),qe(.047,.055,.135)],[qe(0,-.164,.065),qe(.052,.111,.094)]],Qc=Jc.concat([[qe(.015,-.155,.065),qe(.058,.071,.087)],[qe(-.052,-.09,-.02),qe(.055,.052,.077)],[qe(.02,-.31,.12),qe(.052,.107,.107)]]),Vi=new Hr,fl=new $e,kr=new $e,Gi=qe(0,0,0),Ud=qe(0,0,0)});function ze(s,t,e,i){return s+(t-s)*(1-Math.exp(-e*i))}function ey(){let s=document.createElement("canvas");s.width=128,s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"rgba(255,255,245,1)"),e.addColorStop(.16,"rgba(255,236,190,0.95)"),e.addColorStop(.42,"rgba(255,146,72,0.42)"),e.addColorStop(1,"rgba(255,80,30,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let i=new ei(s);return i.colorSpace=me,i}var mi,ml,Nd=Ue(()=>{Xe();Br();$c();jc();hl();mi=(s,t,e)=>new R(s,t,e);ml=class{constructor({camera:t,scene:e,world:i,input:n,audio:r,effects:o,ui:a,callbacks:c}){this.camera=t,this.scene=e,this.world=i,this.input=n,this.audio=r,this.effects=o,this.ui=a,this.callbacks=c,this.game=null,this.position=this.world.spawn.clone(),this.velocity=new R,this.radius=.34,this.standHeight=1.8,this.crouchHeight=1.24,this.height=this.standHeight,this.eyeStand=1.66,this.eyeCrouch=1.02,this.eyeHeight=this.eyeStand,this.stepHeight=.44,this.gravity=23,this.yaw=0,this.pitch=0,this.roll=0,this.lean=0,this.leanOffset=new R,this.peekAmount=0,this.grounded=!0,this.crouching=!1,this.sprinting=!1,this.aiming=!1,this.adsT=0,this.dead=!1,this.deathTimer=0,this.deathCause="",this.strafe=0,this.deathRoll=0,this.horizontalSpeed=0,this.bodyHits=0,this.woundLevel=0,this.wounded=!1,this.shake=0,this.landingDip=0,this.bobTime=0,this.stepTimer=0,this.time=0,this.ammo=12,this.magSize=12,this.reloading=!1,this.reloadTimer=0,this.reloadDuration=1.28,this.fireCooldown=0,this.fireRate=.17,this.recoil=0,this.recoilYaw=0,this.flashTimer=0,this.weaponKick=0,this.lookSwayX=0,this.lookSwayY=0,this.aimPart=null,this.aimCheck=0,this.crosshairSpread=.008,this.shotsFired=0,this.lastDamageSource=null,this.raycaster=new vn,this.raycaster.far=130,this.aimRaycaster=new vn,this.aimRaycaster.far=130,this.weapon=this.buildWeapon(),this.weapon.scale.setScalar(.66),this.camera.add(this.weapon),this.camera.rotation.order="YXZ",this.weapon.visible=!1,this.weaponHome=mi(.235,-.205,-.58),this.weaponAds=mi(0,-.098,-.455),this.weapon.position.copy(this.weaponHome),this.weaponReadyPosition=this.weapon.position.clone(),this.weaponReadyRotation=this.weapon.rotation.clone(),this.weaponRetraction=0,this.weaponCompression=0,this.weaponObstructed=!1,this.weaponEnabled=!1,this.updateCamera(0)}buildWeapon(){let t=new ve;t.name="sidearm-viewmodel";let e=new xe({color:1185308,roughness:.9,metalness:.02}),i=new Se({color:13884126,transparent:!0,opacity:.58}),n=new Se({color:8358806,transparent:!0,opacity:.36}),r=(u,f,d,g,x,m,p=e,E=i,S=0,M=0,I=0)=>{let A=new ee(new En(u,f,d,1,Math.min(u,f,d)*.16),p);if(A.position.set(g,x,m),A.rotation.set(S,M,I),A.renderOrder=20,E){let v=new ai(new wi(A.geometry,32),E);v.renderOrder=21,A.add(v)}return t.add(A),A},o=ul({closeUp:!0});t.add(o);let a=o.userData.slide;o.traverse(u=>{(u.isMesh||u.isLineSegments)&&(u.renderOrder=u.isLineSegments?21:20)}),r(.1,.115,.15,.015,-.155,.065,e,n,-.16,.02,-.04),r(.09,.08,.14,-.052,-.09,-.02,e,n,-.1,0,.2),r(.085,.1,.18,.02,-.31,.12,e,n,-.8,.02,-.02);let c=new mn({map:ey(),color:16770746,transparent:!0,opacity:0,blending:Ri,depthWrite:!1,depthTest:!1,toneMapped:!1}),l=new Nn(c);l.position.copy(o.userData.muzzle),l.scale.setScalar(.44),l.renderOrder=30,t.add(l);let h=new Ai(16764818,0,5,2);return h.position.copy(o.userData.muzzle),t.add(h),t.userData={slide:a,flash:l,flashMat:c,flashLight:h,slideBaseZ:a.position.z,muzzle:o.userData.muzzle,ejection:o.userData.ejection},t}setWeaponVisible(t){this.weaponEnabled=t,this.weapon.visible=t}reset(t,e=0){this.position.copy(t),this.position.y=t.y||0,this.velocity.set(0,0,0),this.yaw=e,this.pitch=0,this.roll=0,this.lean=this.peekAmount=0,this.leanOffset.set(0,0,0),this.grounded=!0,this.crouching=!1,this.sprinting=!1,this.aiming=!1,this.adsT=0,this.dead=!1,this.deathTimer=0,this.deathCause="",this.strafe=0,this.deathRoll=0,this.horizontalSpeed=0,this.bodyHits=0,this.woundLevel=0,this.wounded=!1,this.shake=0,this.landingDip=0,this.bobTime=0,this.ammo=this.magSize,this.reloading=!1,this.reloadTimer=0,this.fireCooldown=0,this.recoil=0,this.recoilYaw=0,this.flashTimer=0,this.weaponKick=0,this.lookSwayX=0,this.lookSwayY=0,this.aimPart=null,this.aimCheck=0,this.crosshairSpread=.008,this.shotsFired=0,this.height=this.standHeight,this.eyeHeight=this.eyeStand,this.camera.fov=78,this.camera.updateProjectionMatrix(),this.camera.rotation.set(0,e,0),this.weapon.position.copy(this.weaponHome),this.weapon.rotation.set(.012,.18,.006),this.weapon.scale.setScalar(.66),this.weapon.visible=this.weaponEnabled=!0,this.weaponRetraction=0,this.weaponCompression=0,this.weaponObstructed=!1,this.weaponReadyPosition.copy(this.weapon.position),this.weaponReadyRotation.copy(this.weapon.rotation),this.weapon.userData.slide.position.z=this.weapon.userData.slideBaseZ,this.weapon.userData.flashMat.opacity=0,this.weapon.userData.flash.visible=!1,this.weapon.userData.flashLight.intensity=0,this.updateCamera(0),this.ui.setAmmo(this.ammo),this.ui.setCondition(0),this.ui.setWeaponBlocked(!1)}start(){this.setWeaponVisible(!0),this.updateCamera(0)}getEyePosition(t=new R){return t.copy(this.position).add(mi(0,this.eyeHeight,0)).add(this.leanOffset)}getChestPoint(t=new R){return t.copy(this.position).add(mi(0,this.height*.64,0)).addScaledVector(this.leanOffset,.45)}getHeadSphere(t=new Je){return this.getEyePosition(t.center),t.radius=.17,t}getBodySphere(t=new Je){return t.center.set(this.position.x,this.position.y+this.height*.57,this.position.z),t.center.addScaledVector(this.leanOffset,.4),t.radius=.36,t}getAimRay(){let t=new R,e=new R;return this.camera.getWorldPosition(t),this.camera.getWorldDirection(e),{origin:t,dir:e}}updateCamera(t){let e=this.dead?0:(this.grounded?Math.min(1,this.horizontalSpeed/5.5):0)*(this.aiming?.22:1),i=Math.sin(this.bobTime*2)*.025*e,n=Math.cos(this.bobTime)*.014*e,r=this.woundLevel>=2?Math.sin(this.time*2.3)*.012:this.woundLevel>=1?Math.sin(this.time*1.7)*.005:0,o=this.shake*(Math.random()-.5)*.03,a=this.shake*(Math.random()-.5)*.03,c=this.shake*(Math.random()-.5)*.035;this.getEyePosition(this.camera.position);let l=mi(n+o,i+this.landingDip+a,0);this.camera.position.addScaledVector(l,Sn(this.world,this.camera.position,l,.17)),this.roll=-this.peekAmount*.16+(this.sprinting?-this.strafe*.012:0)+r+c+this.deathRoll,this.camera.rotation.set(this.pitch+r*.7,this.yaw,this.roll),this.camera.updateMatrixWorld(!0)}updatePeek(t){let e=this.dead||this.sprinting?0:Number(this.input.isDown("KeyE"))-Number(this.input.isDown("KeyQ"));this.lean=ze(this.lean,e,12,t);let i=this.position.clone().add(mi(0,this.eyeHeight,0)),n=mi(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.leanOffset.copy(xd(this.world,i,n,this.lean)),this.peekAmount=this.leanOffset.dot(n)/.52}update(t){if(this.time+=t,this.dead){this.updateDeath(t);return}this.fireCooldown=Math.max(0,this.fireCooldown-t),this.flashTimer=Math.max(0,this.flashTimer-t),this.recoil=ze(this.recoil,0,17,t),this.recoilYaw=ze(this.recoilYaw,0,15,t),this.weaponKick=ze(this.weaponKick,0,14,t),this.shake=Math.max(0,this.shake-t*3.8),this.landingDip=ze(this.landingDip,0,8,t);let e=this.input.consumeMouseDelta(),i=(this.aiming?.00155:.00225)*(this.woundLevel>=2?.86:1);this.yaw-=Math.max(-120,Math.min(120,e.x))*i,this.pitch-=Math.max(-120,Math.min(120,e.y))*i,this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch)),this.lookSwayX=ze(this.lookSwayX,Math.max(-1,Math.min(1,e.x/25)),10,t),this.lookSwayY=ze(this.lookSwayY,Math.max(-1,Math.min(1,e.y/25)),10,t);let n=(this.input.isDown("KeyW")?1:0)-(this.input.isDown("KeyS")?1:0),r=(this.input.isDown("KeyD")?1:0)-(this.input.isDown("KeyA")?1:0);this.strafe=r;let o=n!==0||r!==0;this.crouching=this.input.isDown("KeyC")||this.input.isDown("ControlLeft")||this.input.isDown("ControlRight");let a=this.input.mouse[2]&&!this.reloading&&!this.sprinting;this.adsT=ze(this.adsT,a?1:0,13,t),this.aiming=this.adsT>.5;let c=this.input.isDown("ShiftLeft")&&n>0&&!this.crouching&&!this.input.mouse[2];this.sprinting=c&&!this.reloading&&!this.input.mouse[0],this.sprinting&&(this.adsT=ze(this.adsT,0,16,t));let l=this.crouching?this.crouchHeight:this.standHeight;this.height=ze(this.height,l,13,t);let h=this.crouching?this.eyeCrouch:this.eyeStand;this.eyeHeight=ze(this.eyeHeight,h,13,t);let u=this.woundLevel>=2?.48:this.woundLevel>=1?.78:1,f=6.1;this.sprinting&&(f=9.1),this.crouching&&(f=3),this.aiming&&(f=Math.min(f,3.5)),(this.input.isDown("KeyQ")||this.input.isDown("KeyE"))&&(f=Math.min(f,3.2)),f*=u;let d=0,g=0;if(o){let I=mi(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),A=mi(Math.cos(this.yaw),0,-Math.sin(this.yaw)),v=I.multiplyScalar(n).add(A.multiplyScalar(r));v.lengthSq()>0&&v.normalize(),d=v.x*f,g=v.z*f}let x=this.grounded?o?42:18:10;this.velocity.x=ze(this.velocity.x,d,x,t),this.velocity.z=ze(this.velocity.z,g,x,t),Math.abs(this.velocity.x)<.003&&(this.velocity.x=0),Math.abs(this.velocity.z)<.003&&(this.velocity.z=0),this.grounded&&this.input.consume("Space")&&(this.velocity.y=6.3,this.grounded=!1,this.audio.jump());let m=this.position.x,p=this.position.z;if(this.world.moveHorizontal(this.position,this.velocity.x*t,this.velocity.z*t,this.radius,this.height,this.position.y,this.grounded?this.stepHeight:.02),this.horizontalSpeed=Math.hypot(this.position.x-m,this.position.z-p)/Math.max(t,1e-4),this.grounded){let I=this.world.walkableTop(this.position.x,this.position.z,this.radius,this.position.y+this.stepHeight);Number.isFinite(I)&&(I>this.position.y-.02?(this.position.y=I,this.velocity.y=0):this.position.y-I<=.52?(this.position.y=I,this.velocity.y=0):(this.grounded=!1,this.velocity.y=0))}if(!this.grounded){let I=this.position.y;this.velocity.y-=this.gravity*t;let A=I+this.velocity.y*t;if(this.velocity.y>0){let v=this.world.ceilingHeight(this.position.x,this.position.z,this.radius,I,this.height);Number.isFinite(v)&&A+this.height>v&&(A=v-this.height,this.velocity.y=0)}if(this.velocity.y<0){let v=this.world.landingTop(this.position.x,this.position.z,this.radius,I+.12);if(Number.isFinite(v)&&A<=v){A=v,this.grounded=!0;let T=Math.min(1,Math.abs(this.velocity.y)/9);this.landingDip=-.035*T,Math.abs(this.velocity.y)>3.2&&this.audio.land(T>.65),this.velocity.y=0}}this.position.y=A}this.grounded&&this.horizontalSpeed>1.2?(this.stepTimer-=t*(this.sprinting?1.5:this.crouching?.65:1),this.stepTimer<=0&&(this.audio.footstep(this.sprinting?1.8:1,0),this.stepTimer=this.sprinting?.28:this.crouching?.62:.42)):this.stepTimer=Math.max(0,this.stepTimer-t),this.reloading&&(this.reloadTimer+=t,this.reloadTimer>=this.reloadDuration&&(this.reloading=!1,this.reloadTimer=0,this.ammo=this.magSize,this.callbacks.onAmmo(this.ammo,{reloading:!1,progress:0}),this.ui.setAmmo(this.ammo,{reloading:!1,progress:0}))),this.input.consume("KeyR")&&this.startReload(),this.grounded&&this.horizontalSpeed>.2?this.bobTime+=t*(this.sprinting?12.5:this.crouching?5.5:8.5)*Math.min(1,this.horizontalSpeed/5.5):this.bobTime+=t*1.2,this.updateADS(t),this.updatePeek(t),this.updateCamera(t),this.updateWeapon(t),this.input.consumeMouse(0)&&!this.reloading&&this.fireCooldown<=0&&!this.sprinting&&this.tryFire(),this.aimCheck-=t,this.aimCheck<=0&&(this.aimCheck=.055,this.updateAimTarget());let E=this.weapon.userData;if(this.flashTimer>0){let I=this.flashTimer/.07;E.flashMat.opacity=Math.min(1,I)*.95,E.flash.visible=!0,E.flash.scale.setScalar(.34+Math.random()*.18),E.flash.material.rotation=Math.random()*Math.PI,E.flashLight.intensity=20*I}else E.flashMat.opacity=0,E.flash.visible=!1,E.flashLight.intensity=0;let S=this.computeSpread();this.crosshairSpread=S;let M=Math.max(7,Math.min(28,6+S*700));this.ui.setSpread(M),this.ui.setAmmo(this.ammo,{reloading:this.reloading,progress:this.reloading?this.reloadTimer/this.reloadDuration:0}),this.ui.setAimTarget(this.aimPart),this.audio.updateHeartbeat(t,this.woundLevel)}updateADS(t){let e=this.sprinting?81:78,i=this.adsT>.02?78+-23*this.adsT:e;Math.abs(this.camera.fov-i)>.01&&(this.camera.fov=ze(this.camera.fov,i,14,t),this.camera.updateProjectionMatrix())}updateWeapon(t){if(!this.weaponEnabled)return;this.weapon.position.copy(this.weaponReadyPosition),this.weapon.rotation.copy(this.weaponReadyRotation);let e=this.adsT,i=new R().lerpVectors(this.weaponHome,this.weaponAds,e),n=(1-e*.72)*Math.min(1,this.horizontalSpeed/5.5),r=Math.cos(this.bobTime)*.012*n,o=Math.abs(Math.sin(this.bobTime))*.012*n,a=-this.lookSwayX*.022*(1-e*.7),c=this.lookSwayY*.018*(1-e*.7),l=this.sprinting?1:0,h=this.reloading?Math.sin(Math.min(1,this.reloadTimer/this.reloadDuration)*Math.PI):0,u=i.clone(),f=this.peekAmount;u.x+=r+a+f*.055*(1-e),u.y-=Math.abs(f)*.018*(1-e),u.z-=Math.abs(f)*.045,u.y+=o+c-l*.06-h*.15,u.z+=this.recoil*.085+l*.035,this.weapon.position.lerp(u,1-Math.exp(-18*t)),this.weapon.rotation.x=ze(this.weapon.rotation.x,.012+this.recoil*.1-l*.22+h*.42,16,t),this.weapon.rotation.y=ze(this.weapon.rotation.y,.18*(1-e)+this.lookSwayX*.028+(this.sprinting?.24:0),13,t),this.weapon.rotation.z=ze(this.weapon.rotation.z,.006-l*.18+h*.32+this.lookSwayX*.015-f*.14*(1-e*.4),11,t);let d=mi(0,.148,.064).multiplyScalar(.66).applyEuler(this.weapon.rotation);this.weapon.position.x=Ee.lerp(this.weapon.position.x,-d.x,e),this.weapon.position.y=Ee.lerp(this.weapon.position.y,-d.y,e);let g=this.weapon.userData.slideBaseZ;this.weapon.userData.slide.position.z=g+this.recoil*.045,this.weaponReadyPosition.copy(this.weapon.position),this.weaponReadyRotation.copy(this.weapon.rotation),this.fitWeaponPose(t)}fitWeaponPose(t=0){let e=this.weaponReadyPosition.clone();e.x*=1-.55*(1-this.adsT),e.y+=.13*(1-this.adsT),e.z+=.15;let i=Fd(this.world,this.weapon,Qc,this.getEyePosition(),this.weaponReadyPosition,this.weaponReadyRotation,e,this.weaponCompression,t);if(this.weaponCompression=i.amount,i.clear){this.weaponRetraction=0,this.weaponObstructed=!1,this.weapon.visible=this.weaponEnabled,this.ui.setWeaponBlocked(!1);return}let n=pl(this.world,this.weapon,Qc,this.getEyePosition(),this.weaponReadyPosition,this.weaponReadyRotation,mi(0,-.14,-.08),new De(-1.12,0,this.peekAmount*-.08),this.weaponRetraction,t);this.weaponRetraction=n.amount,this.weaponObstructed=n.hidden||n.amount>.025,this.weapon.visible=this.weaponEnabled&&!n.hidden,this.ui.setWeaponBlocked(this.weaponObstructed)}computeSpread(){let t=this.adsT>.62?.0015:.0055,e=Math.min(1,this.horizontalSpeed/7);return t+=e*(this.adsT>.62?.004:.0125),this.grounded||(t+=.022),this.sprinting&&(t+=.016),this.crouching&&(t*=.72),t+=this.woundLevel*.0055,this.input.mouse[0]&&(t+=.0015),t}updateAimTarget(){if(this.weaponObstructed){this.aimPart=null;return}let{origin:t,dir:e}=this.getAimRay(),i=this.callbacks.getEnemyHitMeshes(),n=this.world.bulletMeshes.concat(i);this.aimRaycaster.set(t,e),this.aimRaycaster.far=130;let r=this.aimRaycaster.intersectObjects(n,!1);r.length&&r[0].object.userData.enemy&&r[0].object.userData.part?this.aimPart=r[0].object.userData.part:this.aimPart=null}tryFire(){if(this.reloading||this.dead||this.fireCooldown>0||(this.fitWeaponPose(),this.weaponObstructed))return;if(this.ammo<=0){this.audio.emptyClick(),this.fireCooldown=.25,this.startReload();return}this.ammo--,this.shotsFired++,this.fireCooldown=this.fireRate,this.recoil=Math.min(1.35,this.recoil+.72),this.recoilYaw+=(Math.random()-.5)*.4,this.flashTimer=.07,this.shake=Math.min(1,this.shake+.17),this.pitch+=(this.adsT>.62?.0045:.0105)+Math.random()*.0035,this.yaw+=(Math.random()-.5)*.003,this.pitch=Math.min(1.42,this.pitch),this.audio.gunshot(!0),this.callbacks.onAmmo(this.ammo,{reloading:!1,progress:0}),this.ui.setAmmo(this.ammo);let t=this.computeSpread(),{origin:e,dir:i}=this.getAimRay(),n=new R().crossVectors(i,mi(0,1,0)).normalize(),r=new R().crossVectors(n,i).normalize(),o=i.clone().addScaledVector(n,(Math.random()-.5)*t*2).addScaledVector(r,(Math.random()-.5)*t*2).normalize(),a=this.callbacks.getEnemyHitMeshes(),c=this.world.bulletMeshes.concat(a);this.raycaster.set(e,o),this.raycaster.far=130;let l=this.raycaster.intersectObjects(c,!1),h=l.length?l[0]:null;this.camera.updateMatrixWorld(!0);let u=this.weapon.localToWorld(this.weapon.userData.muzzle.clone()),f;h?f=h.point.clone():f=e.clone().addScaledVector(o,90);let d=f.clone().sub(u),g=this.world.raycastWorld(u,d.clone().normalize(),d.length()-.015);if(g&&(h=g,f=g.point.clone()),this.effects.tracer(u,f,16773328,.07,.65),this.effects.casing(this.weapon.localToWorld(this.weapon.userData.ejection.clone()),o),h)if(h.object.userData.enemy){let x=h.object.userData.enemy,m=h.object.userData.part||"body";this.effects.blood(h.point,o,m==="head"),x.takeBullet(m,o,h.point),this.audio.hitmarker(m==="head"),this.ui.hitmarker(m==="head",x.downed||x.dead),m==="head"&&(this.shake=Math.min(1,this.shake+.18)),this.callbacks.onEnemyHit(x,m,h)}else this.effects.impact(h.point,h),Math.random()<.55&&this.audio.bodyImpact(),this.callbacks.onWorldHit(h);this.callbacks.onShot({origin:e,dir:o,hit:h,ammo:this.ammo}),this.callbacks.alertEnemies(this.position.clone(),26,"gunshot")}startReload(){this.reloading||this.dead||this.ammo>=this.magSize||(this.reloading=!0,this.reloadTimer=0,this.audio.reload(),this.callbacks.onReloadStart(),this.ui.setAmmo(this.ammo,{reloading:!0,progress:0}))}takeDamage(t,e=null){if(this.dead)return!1;if(this.lastDamageSource=e,t==="head")return this.bodyHits=3,this.woundLevel=2,this.die("head"),!0;if(t==="limb")return this.woundLevel=Math.max(this.woundLevel,1),this.bodyHits=Math.max(this.bodyHits,1),this.wounded=!0,this.shake=Math.min(1.3,this.shake+.7),this.pitch+=(Math.random()-.5)*.03,this.yaw+=(Math.random()-.5)*.04,this.audio.hurt(1),this.ui.damage(1),this.ui.setCondition(1),this.callbacks.onPlayerDamaged(1,"limb",e),!0;this.bodyHits++;let i=this.bodyHits>=3?3:this.bodyHits===2?2:1;return this.woundLevel=Math.min(2,i),this.wounded=!0,this.shake=Math.min(1.4,this.shake+(i>=2?1.25:.75)),this.pitch+=(Math.random()-.5)*(i>=2?.08:.035),this.yaw+=(Math.random()-.5)*(i>=2?.09:.04),this.audio.hurt(i),this.ui.damage(i),this.ui.setCondition(i),this.callbacks.onPlayerDamaged(i,t,e),i>=3&&this.die("body"),!0}die(t){this.dead||(this.dead=!0,this.ui.setWeaponBlocked(!1),this.lean=this.peekAmount=0,this.leanOffset.set(0,0,0),this.deathCause=t,this.deathTimer=0,this.reloading=!1,this.aiming=!1,this.audio.death(),this.callbacks.onDeath(t))}updateDeath(t){this.deathTimer+=t;let e=Math.min(1,this.deathTimer/1.15),i=1-Math.pow(1-e,3);this.deathRoll=i*(this.deathCause==="head"?.65:.92),this.pitch=ze(this.pitch,-.28,3.3,t),this.eyeHeight=ze(this.eyeHeight,.34,3.2,t),this.camera.position.set(this.position.x,this.position.y+this.eyeHeight,this.position.z),this.camera.rotation.set(this.pitch,this.yaw,this.deathRoll),this.camera.rotation.order="YXZ",this.camera.updateMatrixWorld(!0),this.deathTimer>.18&&(this.weapon.visible=!1),this.ui.setAimTarget(null),this.ui.setAmmo(this.ammo,{reloading:!1,progress:0})}getDebugState(){return{peek:+this.peekAmount.toFixed(3),weaponRetraction:+this.weaponRetraction.toFixed(3),weaponCompression:+this.weaponCompression.toFixed(3),weaponObstructed:this.weaponObstructed,head:this.getHeadSphere().center.toArray(),x:+this.position.x.toFixed(2),y:+this.position.y.toFixed(2),z:+this.position.z.toFixed(2),yaw:+this.yaw.toFixed(3),pitch:+this.pitch.toFixed(3),grounded:this.grounded,crouching:this.crouching,sprinting:this.sprinting,aiming:this.aiming,ammo:this.ammo,reloading:this.reloading,dead:this.dead,woundLevel:this.woundLevel,bodyHits:this.bodyHits,shotsFired:this.shotsFired,aimPart:this.aimPart}}}});function Od(s,t,e,i){let n=s.shoulder.position,r=t.clone().sub(n),o=Ee.clamp(r.length(),.035,s.upperLength+s.foreLength-.001);r.normalize();let a=n.clone().addScaledVector(r,o),c=(s.upperLength**2-s.foreLength**2+o**2)/(2*o),l=e.clone().addScaledVector(r,-e.dot(r)).normalize(),h=n.clone().addScaledVector(r,c).addScaledVector(l,Math.sqrt(Math.max(0,s.upperLength**2-c**2)));s.shoulder.quaternion.setFromUnitVectors(Bd,h.clone().sub(n).normalize());let u=new Ie().setFromUnitVectors(Bd,a.sub(h).normalize());s.elbow.quaternion.copy(s.shoulder.quaternion).invert().multiply(u),s.wrist.quaternion.copy(u).invert().multiply(i)}function zd(){let s=new se(1,1,1),t=s.attributes.position;for(let e=0;e<t.count;e++){let i=t.getY(e)>0;t.setXYZ(e,t.getX(e)*(i?.42:.32),t.getY(e)*.46,t.getZ(e)*(i?.3:.26))}return s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s}var Bd,Hd=Ue(()=>{Xe();Bd=new R(0,-1,0)});function iy(s,t){let e=t-s;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function kd(s,t,e,i){return s+iy(s,t)*(1-Math.exp(-e*i))}function ny(s,t){return Math.atan2(-s,-t)}var Ce,Vd,sy,th,gl,Gd=Ue(()=>{Xe();qc();Hd();Br();hl();$c();jc();Ce=(s,t,e)=>new R(s,t,e);Vd=new be({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),sy=[{id:"H-01",x:-12,z:7,floor:0,heading:-Math.PI*.5,accuracy:.7,zone:[-18,-7,1,11],reaction:.95,name:"ARCHIVE"},{id:"H-02",x:15,z:6,floor:0,heading:Math.PI*.5,accuracy:.6,zone:[7,18,2,11],reaction:.85,name:"SERVICE"},{id:"H-03",x:-16,z:-9,floor:0,heading:Math.PI,accuracy:.72,zone:[-18,-7,-14,-4],reaction:1.1,name:"BACK OFFICE"},{id:"H-04",x:1,z:-6,floor:0,heading:Math.PI,accuracy:.66,zone:[-3,3,-7,-2],reaction:.9,name:"STAIR MOUTH"},{id:"H-05",x:-12,z:-20,floor:3,heading:-Math.PI*.5,accuracy:.74,zone:[-18,-6,-22,-18],reaction:1,name:"NORTH GALLERY",elevated:!0},{id:"H-06",x:16,z:-10,floor:3,heading:Math.PI,accuracy:.78,zone:[13,18.7,-15.2,-7],reaction:1.05,name:"EAST GALLERY",elevated:!0},{id:"H-07",x:17,z:-21,floor:6,heading:Math.PI*.5,accuracy:.84,zone:[13,18.7,-23.3,-17],reaction:1.2,name:"CATWALK",elevated:!0,elite:!0}],th=class{constructor(t,e){this.spec=t,this.scene=e.scene,this.world=e.world,this.player=e.player,this.callbacks=e.callbacks,this.manager=e.manager,this.id=t.id,this.name=t.name,this.accuracy=t.accuracy,this.elite=!!t.elite,this.zone=t.zone,this.elevated=!!t.elevated,this.floor=t.floor,this.aggression=t.aggression||0,this.position=Ce(t.x,t.floor,t.z),this.radius=.3,this.height=1.8,this.yaw=t.heading,this.baseHeading=t.heading,this.time=Math.random()*10,this.alerted=!1,this.visiblePlayer=!1,this.sinceSeen=99,this.lastKnown=Ce(t.x,t.floor,t.z),this.lastKnownHead=this.lastKnown.clone().add(Ce(0,1.66,0)),this.lastKnownChest=this.lastKnown.clone().add(Ce(0,1.15,0)),this.hasVisualMemory=!1,this.knownMobility=0,this.knownCrouching=!1,this.knownGrounded=!0,this.visionTimer=Math.random()*.15,this.state="guard",this.aimTimer=0,this.reaction=t.reaction||1,this.burstQueue=[],this.shotTimer=0,this.recoverTimer=0,this.searchTimer=0,this.strafeDir=Math.random()<.5?-1:1,this.strafeTimer=1+Math.random()*2,this.staggerTimer=0,this.flinch=0,this.recoilKick=0,this.flashTimer=0,this.bodyHits=0,this.limbHits=0,this.neutralized=!1,this.dead=!1,this.downed=!1,this.fallT=0,this.fallDirection=1,this.aimTargetPart="body",this.laserOpacity=0,this.alertedAt=0,this.shotsFired=0,this.lastShotAt=-10,this.cover=null,this.coverPhase="none",this.coverPath=[],this.coverTimer=0,this.coverDecisionTimer=0,this.blockedTimer=0,this.crouchT=0,this.weaponRaise=0,this.lean=0,this.moveSpeed=0,this.walkCycle=0,this.pursuitPath=[],this.pursuitGoal=null,this.pursuitTimer=0,this.rejectedCover=new Map,this.peekAdjustments=0,this.coverStallTime=0,this.fireBlockedSince=null,this.root=new ve,this.root.position.copy(this.position),this.root.rotation.y=this.yaw,this.root.name=`enemy-${this.id}`,this.visual=new ve,this.root.add(this.visual),this.upperBody=new ve,this.leanPivot=new ve,this.leanPivot.position.y=1,this.visual.add(this.leanPivot),this.upperBody.position.y=-1,this.leanPivot.add(this.upperBody),this.scene.add(this.root),this.hitMeshes=[],this.materials={},this.buildModel(),this.buildLaser(),this.root.updateMatrixWorld(!0)}buildModel(){let t=(parseInt(this.id.replace(/\D/g,""),10)||0)%3,e=new xe({color:[2107702,2566705,2437177][t],roughness:.92,metalness:.02,flatShading:!0}),i=new xe({color:[3622229,4277066,3885648][t],roughness:.84,metalness:.04,flatShading:!0}),n=new xe({color:[12562588,13220262,11049095][t],roughness:.86,metalness:0,flatShading:!0}),r=new xe({color:790291,roughness:.9,metalness:.02}),o=new xe({color:12501435,roughness:.95}),a=new xe({color:7371141,roughness:.45,metalness:.65}),c=new be({color:16724040,toneMapped:!1}),l=new Se({color:11714247,transparent:!0,opacity:.36,depthWrite:!1}),h=new Se({color:6582910,transparent:!0,opacity:.22,depthWrite:!1});this.materials={suit:e,suitLight:i,skin:n,edge:l,edgeDim:h,red:c};let u=(v,T,y,_,C,L=l,U=this.upperBody)=>{let N=new ee(v,T);if(N.position.set(y,_,C),N.castShadow=!0,N.receiveShadow=!0,U.add(N),L){let H=new ai(new wi(v),L);H.renderOrder=2,N.add(H)}return N},f=(v,T,y,_=.015)=>new En(v,T,y,1,_),d=(v,T,y,_,C,L,U=r,N=this.upperBody)=>u(new se(v,T,y),U,_,C,L,null,N),g=(v,T,y,_,C)=>{let L=new xn;return L.moveTo(-.06*v,.14),L.lineTo(.065*v,.07),L.lineTo(.018*v,-.13),L.lineTo(-.035*v,-.02),L.closePath(),u(new tn(L,{depth:.012,bevelEnabled:!1}),T,y,_,C,h)};this.legs=[-1,1].map(v=>{let T=new ve;T.position.set(v*.13,.86,0),this.visual.add(T),u(f(.17,.42,.22),e,0,-.21,0,h,T);let y=new ve;y.position.y=-.42,T.add(y),u(f(.16,.4,.21),e,0,-.2,0,h,y);let _=u(f(.18,.1,.32,.023),r,0,-.4,0,h,y);return d(.175,.018,.3,0,-.032,0,a,_),{hip:T,knee:y,shoe:_,side:v}}),this.torso=u(zd(),i,0,1.24,0,l),this.abdomen=u(f(.3,.23,.26,.025),e,0,.96,0,h),this.pelvis=new ve,this.visual.add(this.pelvis);let x=v=>(this.pelvis.add(v),v);this.coatTail=x(u(f(.42,.42,.05,.015),e,0,.85,.12,h)),x(u(f(.35,.13,.28),e,0,.87,0,h)),x(d(.37,.045,.29,0,.91,0,r)),x(d(.045,.036,.014,0,.91,-.151,a)),x(d(.1,.15,.055,.23,.79,.075,r)),d(.155,.3,.012,0,1.31,-.151,o),g(-1,e,-.105,1.33,-.172),g(1,e,.105,1.33,-.172),d(.11,.012,.014,-.12,1.21,-.16,r),d(.045,.02,.015,-.12,1.23,-.16,this.elite?c:o),d(.007,.105,.014,.04,1.02,-.159,r),d(.022,.018,.016,.04,1.12,-.16,a),this.arms=[-1,1].map(v=>{let T=new ve;T.position.set(v*.29,1.4,0),this.upperBody.add(T);let y=new ve;y.position.y=-.32,T.add(y);let _=new ve;_.position.y=-.3,y.add(_),u(f(.14,.14,.21,.025),i,0,-.018,0,h,T);let C=u(f(.112,.32,.125),e,0,-.16,0,h,T);u(f(.113,.09,.122,.02),e,0,0,0,h,y);let L=u(f(.098,.3,.112),i,0,-.15,0,h,y),U=u(f(.082,.095,.1),r,0,0,0,h,_);return{side:v,shoulder:T,elbow:y,wrist:_,upper:C,fore:L,hand:U,upperLength:.32,foreLength:.3}}),this.headVisual=u(new se(.25,.25,.25),n,0,1.66,-.005,h);for(let v of[-1,1])u(f(.096,.051,.016,.004),r,v*.055,.025,-.132,null,this.headVisual),d(.009,.013,.15,v*.128,.035,-.055,r,this.headVisual);d(.019,.012,.016,0,.034,-.132,r,this.headVisual),d(.023,.046,.03,-.137,-.005,.008,r,this.headVisual),u(new gn(.075,.09,.13,6),n,0,1.53,0,h),g(-1,o,-.038,1.43,-.154).scale.set(.55,.35,1),g(1,o,.038,1.43,-.154).scale.set(.55,.35,1),d(.035,.037,.018,0,1.445,-.17,c),d(.028,.21,.015,0,1.31,-.171,c);let m=ul();m.scale.setScalar(.52),m.position.set(.25,1.22,-.25),this.upperBody.add(m),this.gun=m;let p=document.createElement("canvas");p.width=64,p.height=64;let E=p.getContext("2d"),S=E.createRadialGradient(32,32,1,32,32,31);S.addColorStop(0,"rgba(255,255,230,1)"),S.addColorStop(.2,"rgba(255,220,150,0.9)"),S.addColorStop(.55,"rgba(255,120,50,0.35)"),S.addColorStop(1,"rgba(255,70,20,0)"),E.fillStyle=S,E.fillRect(0,0,64,64);let M=new ei(p);M.colorSpace=me;let I=new mn({map:M,color:16766880,transparent:!0,opacity:0,blending:Ri,depthWrite:!1,toneMapped:!1});this.muzzleFlash=new Nn(I),this.muzzleFlash.position.copy(m.userData.muzzle),this.muzzleFlash.scale.setScalar(.28),m.add(this.muzzleFlash),this.muzzleLight=new Ai(16761981,0,6,2),this.muzzleLight.position.copy(m.userData.muzzle),m.add(this.muzzleLight);let A=(v,T,y,_,C,L=this.upperBody)=>{let U=new ee(v,Vd);return U.position.set(y,_,C),U.userData.enemy=this,U.userData.part=T,U.castShadow=!1,U.receiveShadow=!1,L.add(U),this.hitMeshes.push(U),U};A(new se(.26,.26,.28),"head",0,1.66,-.005),A(new se(.43,.47,.32),"body",0,1.24,0),A(new se(.32,.24,.28),"body",0,.96,0),A(new se(.37,.16,.3),"body",0,.87,0,this.pelvis);for(let v of this.legs)A(new se(.18,.42,.25),"limb",0,-.21,0,v.hip),A(new se(.18,.4,.25),"limb",0,-.2,0,v.knee);for(let v of this.arms)v.upperHit=A(new se(.12,.32,.135),"limb",0,-.16,0,v.shoulder),v.foreHit=A(new se(.108,.3,.122),"limb",0,-.15,0,v.elbow);this.headHitbox=this.hitMeshes[0],this.chestHitbox=this.hitMeshes[1],this.animateIdle(0),this.aimGun(this.getSceneForwardPoint(2.4,.25)),this.updateArms()}buildLaser(){let t=new ne().setFromPoints([Ce(0,0,0),Ce(0,0,-1)]),e=new Se({color:16722755,transparent:!0,opacity:0,depthWrite:!1,blending:Ri});this.laser=new Ti(t,e),this.laser.frustumCulled=!1,this.laser.renderOrder=5,this.scene.add(this.laser),this.laserMat=e,this.laserGeo=t}get hitMeshesActive(){return!this.neutralized}update(t,e){if(this.time+=t,this.flinch=Math.max(0,this.flinch-t*3.2),this.recoilKick=Math.max(0,this.recoilKick-t*5.5),this.flashTimer=Math.max(0,this.flashTimer-t),this.updateMuzzleFlash(),this.sinceSeen+=t,this.staggerTimer=Math.max(0,this.staggerTimer-t),this.neutralized){this.updateNeutralized(t);return}if(this.visionTimer-=t,(this.visionTimer<=0||this.visiblePlayer)&&(this.visionTimer=.14+Math.random()*.12,(e.grace<=0||this.alerted)&&this.updateVision()),!this.alerted){this.state="guard",this.yaw=kd(this.yaw,this.baseHeading+Math.sin(this.time*.35)*.22,1.4,t),this.root.rotation.y=this.yaw,this.moveSpeed=0,this.animateIdle(t),this.aimGun(this.getSceneForwardPoint(2.4,.25)),this.updateArms(),this.root.updateMatrixWorld(!0),this.updateLaser(0);return}if(!!this.player.dead){this.moveSpeed=0,this.animateIdle(t),this.updateLaser(0),this.aimGun(this.getSceneForwardPoint(2.4,1.2)),this.updateArms(),this.root.updateMatrixWorld(!0);return}this.visiblePlayer&&(this.sinceSeen=0,this.rememberPlayer());let n=this.lastKnown.x-this.position.x,r=this.lastKnown.z-this.position.z,o=ny(n,r);if(this.updateMovement(t),this.yaw=kd(this.yaw,o,this.state==="aim"||this.state==="burst"?8.5:3.2,t),this.root.rotation.y=this.yaw,this.animateIdle(t),this.aimGun(this.weaponRaise>.3?this.getAimPoint(this.burstQueue[0]||"body"):this.getSceneForwardPoint(2.4,.25)),this.updateArms(),this.state==="guard"&&(this.state="aim",this.aimTimer=this.reaction*(.8+Math.random()*.55),this.burstQueue=["body","body","head"]),this.staggerTimer<=0&&!this.coverBlocksFire())if(this.state==="aim")this.aimTimer-=t,this.aimTimer<=0&&(this.visiblePlayer||this.canSuppress()?(this.state="burst",this.shotTimer=0):(this.state="search",this.searchTimer=1.5));else if(this.state==="burst"){if(this.shotTimer-=t,this.shotTimer<=0)if(!this.visiblePlayer&&!this.canSuppress())this.state="recover",this.recoverTimer=.9+Math.random()*.7;else{let l=this.fireCurrentShot();this.state!=="burst"?this.shotTimer=0:l?this.burstQueue.length===0?(this.state="recover",this.recoverTimer=1.35+Math.random()*1.15):this.shotTimer=this.burstQueue[0]==="head"?.42:.3+Math.random()*.14:this.shotTimer=.06}}else this.state==="recover"?(this.recoverTimer-=t,this.visiblePlayer&&this.recoverTimer<=0?(this.state="aim",this.aimTimer=.55+Math.random()*.55,this.burstQueue=["body","body","head"]):!this.visiblePlayer&&this.recoverTimer<=0&&(this.state="search",this.searchTimer=2.4)):this.state==="search"&&(this.searchTimer-=t,this.visiblePlayer?(this.state="aim",this.aimTimer=.55+Math.random()*.45,this.burstQueue=["body","body","head"]):this.searchTimer<=0&&(this.state="aim",this.aimTimer=.65,this.burstQueue=["body","body","head"]));this.aimTargetPart=this.burstQueue[0]||"body";let a=this.getAimPoint(this.aimTargetPart),c=0;!this.coverBlocksFire()&&(this.visiblePlayer||this.canSuppress())&&(this.state==="aim"?c=Math.max(0,Math.min(1,1-this.aimTimer/.6)):this.state==="burst"&&(c=1)),this.updateLaser(c,a)}updateMuzzleFlash(){if(this.flashTimer>0){let t=this.flashTimer/.06;this.muzzleFlash.material.opacity=Math.min(1,t),this.muzzleFlash.visible=!0,this.muzzleLight.intensity=10*t,this.muzzleFlash.scale.setScalar(.22+Math.random()*.12)}else this.muzzleFlash.material.opacity=0,this.muzzleFlash.visible=!1,this.muzzleLight.intensity=0}updateNeutralized(t){this.laserMat.opacity=0,this.muzzleFlash.visible=!1,this.muzzleLight.intensity=0,this.fallT=Math.min(1,this.fallT+t*(this.dead?2.7:1.6));let e=1-Math.pow(1-this.fallT,3);this.visual.rotation.x=this.fallDirection*1.42*e,this.visual.rotation.z=this.fallDirection*.08*e,this.visual.position.y=-.06*e,this.visual.position.z=.24*e*this.fallDirection,this.root.updateMatrixWorld(!0)}animateIdle(t){let e=Math.sin(this.time*1.8)*.006;this.visual.position.y=e+this.flinch*.02,this.visual.rotation.z=this.flinch*.08+Math.sin(this.time*.8)*.004,this.flinch>.01?this.visual.rotation.x=-this.flinch*.12:this.neutralized||(this.visual.rotation.x*=.8);let n=this.cover&&this.coverPhase==="hidden"&&this.cover.crouch?1:0;this.crouchT+=(n-this.crouchT)*(1-Math.exp(-12*t)),this.height=1.8-this.crouchT*.78;let r=this.cover&&["peeking","exposed"].includes(this.coverPhase)&&this.cover.lean||0;this.lean+=(r-this.lean)*(1-Math.exp(-12*t));let o=this.position.clone().add(Ce(0,1.66-this.crouchT*.78,0)),a=Ce(Math.cos(this.yaw),0,-Math.sin(this.yaw)),l=el(this.world,o,a,this.lean).dot(a)/.52,h=-l*.55;this.poseLean=l,this.leanPivot.rotation.z=h,this.leanPivot.position.set(l*.52+.66*Math.sin(h),1-this.crouchT*.78-Math.abs(l)*.03,0),this.pelvis.position.set(this.leanPivot.position.x,-this.crouchT*.78-Math.abs(l)*.03,0),this.coatTail.scale.y=1-this.crouchT*.75,this.coatTail.position.y=.85+this.crouchT*.16,this.chestHitbox.scale.y=1-this.crouchT*.1;let u=this.alerted&&!this.player.dead&&!this.coverBlocksFire()&&(this.state==="aim"||this.state==="burst")?1:0;this.weaponRaise+=(u-this.weaponRaise)*(1-Math.exp(-16*t));let f=this.alerted?Ce(.16,1.08,-.27):Ce(.34,.84,-.09);this.gun.position.lerpVectors(f,Ce(.07,1.37,-.35),this.weaponRaise),this.gun.position.x=Ee.lerp(f.x,.07,Ee.smoothstep(this.weaponRaise,.15,.65)),this.gun.position.y=Ee.lerp(f.y,1.37,Ee.smoothstep(this.weaponRaise,0,.8)),this.gun.position.z=Ee.lerp(f.z,-.35,Ee.smoothstep(this.weaponRaise,0,.6));let d=l;this.gun.position.x+=d*.015,this.gun.position.z-=Math.abs(d)*.01,this.gunReadyPosition=this.gun.position.clone(),this.walkCycle+=t*this.moveSpeed*5;for(let g of this.legs){let x=this.walkCycle+(g.side<0?0:Math.PI),m=Math.min(1,this.moveSpeed)*(1-this.crouchT),p=Math.sin(x)*.18*m,E=.05+Math.max(0,Math.cos(x))*.08*m;g.hip.position.set(g.side*.13+this.pelvis.position.x,.86-this.crouchT*.62-Math.abs(l)*.03,0);let S=Ce(g.side*(.13+Math.abs(l)*.09)+l*.08,E,p),M=S.clone().sub(g.hip.position),I=Math.min(.819,M.length());M.normalize();let A=(.42**2-.4**2+I**2)/(2*I),v=Ce(0,0,-1).addScaledVector(M,M.z).normalize(),T=g.hip.position.clone().addScaledVector(M,A).addScaledVector(v,Math.sqrt(Math.max(0,.42**2-A**2)));g.hip.quaternion.setFromUnitVectors(Ce(0,-1,0),T.clone().sub(g.hip.position).normalize());let y=new Ie().setFromUnitVectors(Ce(0,-1,0),S.clone().sub(T).normalize());g.knee.quaternion.copy(g.hip.quaternion).invert().multiply(y),g.shoe.quaternion.copy(y).invert()}}updateArms(){this.root.updateMatrixWorld(!0);let t=Ee.smoothstep(this.weaponRaise,.12,.75);for(let e of this.arms){let i=this.upperBody.worldToLocal(this.gun.localToWorld(this.gun.userData.grips[e.side<0?0:1].clone())),n=Ce(e.side*.32,.79,-.025),r=i.clone();e.side<0&&r.set(Ee.lerp(n.x,i.x,Ee.smoothstep(t,.3,1)),Ee.lerp(n.y,i.y,Ee.smoothstep(t,0,.65)),Ee.lerp(n.z,i.z,Ee.smoothstep(t,0,.6)));let o=new Ie().setFromEuler(new De(-.06,0,e.side*.08)),a=e.side>0?this.gun.quaternion:o.slerp(this.gun.quaternion,t);Od(e,r,Ce(e.side*2,-.45,-.65),a)}this.root.updateMatrixWorld(!0)}updateVision(){if(this.player.dead){this.visiblePlayer=!1;return}let t=this.player.position.x,e=this.player.position.z,i=t-this.position.x,n=e-this.position.z,r=Math.hypot(i,n);if(r>52){this.visiblePlayer=!1;return}let o=-Math.sin(this.yaw),a=-Math.cos(this.yaw),c=(i*o+n*a)/Math.max(.001,r),l=r<7?-.8:.28;if(!this.alerted&&c<l){this.visiblePlayer=!1;return}let h=this.getHeadSphere().center.add(Ce(0,-.08,0)),u=this.player.getHeadSphere().center,f=this.player.getChestPoint(),d=this.world.lineOfSight(h,u),g=this.world.lineOfSight(h,f);this.visiblePlayer=d||g,this.visiblePlayer&&(this.rememberPlayer(),this.alerted||this.alert(this.player.position,"visual"))}rememberPlayer(){this.hasVisualMemory=!0,this.sinceSeen=0,this.lastKnown.copy(this.player.position),this.lastKnownHead.copy(this.player.getHeadSphere().center),this.lastKnownChest.copy(this.player.getChestPoint()),this.knownMobility=Math.min(1,this.player.horizontalSpeed/6.5),this.knownCrouching=this.player.crouching,this.knownGrounded=this.player.grounded}canSuppress(){return this.hasVisualMemory&&this.sinceSeen<=1.15}getAimPoint(t){return t==="head"?this.lastKnownHead:this.lastKnownChest}alert(t,e="noise",i=0){let n=this.alerted;if(this.alerted=!0,t&&e!=="visual"&&(e==="gunshot"||!n)&&(this.lastKnown.copy(t),(e==="gunshot"||!this.hasVisualMemory)&&(this.lastKnownHead.copy(t).y+=1.66,this.lastKnownChest.copy(t).y+=1.15)),!n){this.coverDecisionTimer=.25+Math.random()*.3;let r=e==="gunshot"?.7:1;this.aimTimer=this.reaction*r*(.8+Math.random()*.5),this.state="aim",this.burstQueue=["body","body","head"],this.aimTargetPart="body",e==="visual"&&(this.sinceSeen=0),this.callbacks.onAlert(this,e)}i>0&&(this.staggerTimer=Math.max(this.staggerTimer,i))}coverBlocksFire(){return this.coverPhase==="moving"||this.coverPhase==="hidden"||this.coverPhase==="peeking"}moveToward(t,e,i){let n=t.clone();n.x=Math.max(this.zone[0],Math.min(this.zone[1],n.x)),n.z=Math.max(this.zone[2],Math.min(this.zone[3],n.z));let r=n.sub(this.position);if(r.y=0,r.length()<.045)return!0;let o=this.position.clone();return r.setLength(Math.min(r.length(),e*i)),this.world.moveHorizontal(this.position,r.x,r.z,this.radius,this.height,this.floor,.03),Math.abs(this.world.walkableTop(this.position.x,this.position.z,this.radius,this.floor+.02)-this.floor)>.03&&this.position.copy(o),this.moveSpeed=this.position.distanceTo(o)/Math.max(i,1e-4),this.blockedTimer=this.moveSpeed<.08?this.blockedTimer+i:0,this.root.position.copy(this.position),Math.hypot(t.x-this.position.x,t.z-this.position.z)<.07}retreatToCover(){this.coverPhase="moving",this.coverPath=[this.cover.hide.clone()],this.state="recover",this.recoverTimer=.5,this.blockedTimer=0}abandonCover(){this.cover?.box&&this.rejectedCover.set(this.cover.box,this.time+15),this.cover=null,this.coverPath=[],this.coverPhase="none",this.coverDecisionTimer=1.5,this.blockedTimer=0,this.coverStallTime=0,this.fireBlockedSince=null,this.state=this.visiblePlayer?"aim":"search",this.aimTimer=.45,this.searchTimer=2.4,this.burstQueue=["body","body","head"]}recoverBlockedFire(){if(this.fireBlockedSince===null&&(this.fireBlockedSince=this.time),!(this.time-this.fireBlockedSince<.65))if(this.cover){if(this.peekAdjustments<2&&this.coverPhase==="exposed"){let t=Ce(Math.cos(this.yaw),0,-Math.sin(this.yaw)),e=this.cover.peek.clone().addScaledVector(t,(this.cover.lean||1)*.26);if(this.peekAdjustments++,e.x>=this.zone[0]&&e.x<=this.zone[1]&&e.z>=this.zone[2]&&e.z<=this.zone[3]&&on(this.world,e,this.radius)&&ki(this.world,this.position,e,this.radius)){this.cover.peek.copy(e),this.coverPath=[e.clone()],this.coverPhase="peeking",this.state="aim",this.aimTimer=.45,this.fireBlockedSince=null;return}}this.abandonCover()}else this.state="recover",this.recoverTimer=.35,this.fireBlockedSince=null}pursue(t){this.pursuitTimer-=t,(this.pursuitTimer<=0||!this.pursuitGoal||this.pursuitGoal.distanceTo(this.lastKnown)>1.2)&&(this.pursuitGoal=this.lastKnown.clone(),this.pursuitPath=this.world.findRoute(this.position,this.lastKnown,this.zone),this.pursuitTimer=.8);let e=this.pursuitPath[0];e&&this.moveToward(e,this.elite?2.7:2.3,t)&&this.pursuitPath.shift()}updateMovement(t){if(this.moveSpeed=0,this.coverDecisionTimer-=t,this.cover&&this.coverPhase==="exposed"&&(this.coverStallTime+=t,this.coverStallTime>7&&this.abandonCover()),this.staggerTimer>.2)return;let e=Math.hypot(this.lastKnown.x-this.position.x,this.lastKnown.z-this.position.z);if(this.aggression&&this.state!=="burst"&&(!this.visiblePlayer&&this.sinceSeen>1.2&&e>1.3||this.visiblePlayer&&e>8&&this.bodyHits===0)){this.cover=null,this.coverPhase="none",this.coverPath=[],this.visiblePlayer||(this.state="search",this.searchTimer=1.5),this.pursue(t);return}if(this.cover&&(!this.visiblePlayer&&this.sinceSeen>6&&this.coverPhase==="exposed"&&this.coverTimer>.5||this.blockedTimer>.65)&&this.abandonCover(),!this.cover&&this.coverDecisionTimer<=0&&this.state!=="burst"&&this.hasVisualMemory){this.coverDecisionTimer=1.5+Math.random()*.5;for(let[r,o]of this.rejectedCover)o<=this.time&&this.rejectedCover.delete(r);this.cover=_d(this.world,this.position,this.lastKnownHead,this.zone,this.radius,this.rejectedCover),this.cover&&(this.peekAdjustments=0,this.coverStallTime=0,this.fireBlockedSince=null,this.coverPhase="moving",this.coverPath=this.cover.path.map(r=>r.clone()),this.state="recover",this.recoverTimer=.5)}if(this.cover){if(this.coverPhase==="moving"||this.coverPhase==="peeking"){let r=this.coverPath[0];(!r||this.moveToward(r,this.elite?2.6:2.2,t))&&this.coverPath.shift(),this.coverPath.length||(this.coverPhase==="moving"?(this.coverPhase="hidden",this.coverTimer=this.aggression?.4+Math.random()*.3:.65+Math.random()*.6):(this.coverPhase="exposed",this.coverTimer=0,this.visionTimer=0,this.state="aim",this.aimTimer=.6+Math.random()*.25,this.burstQueue=["body","body","head"]))}else if(this.coverPhase==="hidden")this.coverTimer-=t,this.coverTimer<=0&&(this.coverPhase="peeking",this.coverPath=[this.cover.peek.clone()]);else if(this.coverPhase==="exposed"&&(this.coverTimer+=t,this.state==="recover"||this.coverTimer>3.5&&this.state!=="burst")){if(this.aggression&&this.bodyHits===0&&this.visiblePlayer&&e>5){this.cover=null,this.coverPhase="none",this.coverDecisionTimer=2,this.state="aim",this.aimTimer=.65,this.burstQueue=["body","body","head"];return}this.visiblePlayer&&this.cover.threat.distanceTo(this.lastKnownHead)>3?(this.cover=null,this.coverPhase="none",this.coverDecisionTimer=0):this.retreatToCover()}return}if(!this.visiblePlayer&&this.state==="search"){this.position.distanceTo(this.lastKnown)>1.3&&this.moveToward(this.lastKnown,1.15,t);return}if(this.aggression&&this.visiblePlayer&&e>5&&this.state!=="burst"&&this.bodyHits===0){this.pursue(t);return}if(this.state==="burst")return;this.strafeTimer-=t,this.strafeTimer<=0&&(this.strafeTimer=1.4,this.strafeDir*=-1);let i=this.lastKnown.clone().sub(this.position);i.y=0,i.normalize();let n=Ce(-i.z,0,i.x).multiplyScalar(this.strafeDir*.6);this.moveToward(this.position.clone().add(n),.7,t)}getSceneForwardPoint(t,e){return Ce(this.position.x-Math.sin(this.yaw)*t,this.position.y+e,this.position.z-Math.cos(this.yaw)*t)}getHeadSphere(t=new Je){return this.root.updateMatrixWorld(!0),this.headHitbox.getWorldPosition(t.center),t.radius=.23,t}getChestPoint(t=new R){return this.root.updateMatrixWorld(!0),this.chestHitbox.getWorldPosition(t)}aimGun(t){if(!this.gun||!this.gun.parent)return;this.gunReadyPosition&&this.gun.position.copy(this.gunReadyPosition);let e=this.gun.parent;e.updateWorldMatrix(!0,!1);let i=e.worldToLocal(t.clone()),n=i.x-this.gun.position.x,r=i.y-this.gun.position.y,o=i.z-this.gun.position.z,a=Math.atan2(-n,-o),c=Math.atan2(r,Math.max(.001,Math.hypot(n,o)));this.gun.rotation.order="YXZ",this.gun.rotation.x=c+this.recoilKick*.25,this.gun.rotation.y=a,this.gun.rotation.z=this.recoilKick*.06+(this.poseLean||0)*.36;let l=pl(this.world,this.gun,Jc,this.getHeadSphere().center,this.gun.position.clone(),this.gun.rotation.clone(),Ce(.14,1.11,-.19),new De(1.15,0,0,"YXZ"));this.weaponObstructed=l.hidden||l.amount>.025,this.gun.visible=!l.hidden}updateLaser(t,e){if(this.weaponObstructed||!e||t<=.01){this.laserMat.opacity+=(0-this.laserMat.opacity)*.22,this.laserMat.opacity<.01&&(this.laser.visible=!1);return}this.laser.visible=!0;let i=this.getMuzzleWorld(),n=e.clone(),r=new R().subVectors(n,i),o=r.length(),a=this.world.raycastWorld(i,r.clone().normalize(),o);a&&n.copy(a.point);let c=this.laserGeo.attributes.position.array;c[0]=i.x,c[1]=i.y,c[2]=i.z,c[3]=n.x,c[4]=n.y,c[5]=n.z,this.laserGeo.attributes.position.needsUpdate=!0,this.laserMat.opacity+=(t*.27-this.laserMat.opacity)*.24}getMuzzleWorld(){return this.root.updateMatrixWorld(!0),this.gun.localToWorld(this.gun.userData.muzzle.clone())}fireCurrentShot(){if(this.coverBlocksFire()||!this.visiblePlayer&&!this.canSuppress()||this.player.dead)return!1;let t=this.getAimPoint(this.burstQueue[0]||"body").clone();this.aimGun(t);let e=this.getMuzzleWorld(),i=this.getHeadSphere().center;if(this.weaponObstructed||Sn(this.world,i,e.clone().sub(i),.015,!0)<.99)return this.recoverBlockedFire(),!1;if(this.weaponRaise<.9||this.crouchT>.15)return!1;let n=t.clone().sub(e);if(this.world.raycastWorld(e,n.clone().normalize(),Math.min(.7,n.length())))return this.recoverBlockedFire(),!1;this.fireBlockedSince=null,this.coverStallTime=0;let o=this.burstQueue.shift()||"body";this.aimTargetPart=o,this.shotsFired++,this.lastShotAt=this.time,this.flashTimer=.06,this.recoilKick=.22,this.staggerTimer=.02;let a=this.computeSpread(o);return this.callbacks.onEnemyFire(this,{muzzle:e,targetPart:o,target:t,spread:a}),!0}computeSpread(t){let e=this.position.distanceTo(this.lastKnown),n=(t==="head"?.0058:.0088)*(.9+e*.015),r=this.knownMobility;return n*=1+r*.75,this.knownCrouching&&(n*=.82),this.knownGrounded||(n*=1.2),this.visiblePlayer||(n*=1.45),n*=1.05+(1-this.accuracy)*.65,this.bodyHits>0&&(n*=1.12),this.limbHits>0&&(n*=1.1),this.elite&&(n*=.86),n}takeBullet(t,e,i){return this.neutralized?!1:(this.flinch=1,this.staggerTimer=.28,this.laserMat.opacity=0,this.coverDecisionTimer=0,this.cover&&this.coverPhase==="exposed"&&this.retreatToCover(),t==="head"?(this.neutralize("head",e),!0):t==="body"?(this.bodyHits++,this.bodyHits>=3&&this.neutralize("body",e),!0):(this.limbHits++,this.limbHits>=3&&this.neutralize("limb",e),!0))}neutralize(t,e=null){if(!this.neutralized){if(this.neutralized=!0,this.dead=t==="head",this.downed=!this.dead,this.state="downed",this.laser.visible=!1,this.laserMat.opacity=0,this.muzzleFlash.visible=!1,this.muzzleLight.intensity=0,this.fallT=0,e){let i=new R().crossVectors(e,Ce(0,1,0));this.fallDirection=i.y>0?-1:1,Math.random()<.3&&(this.fallDirection*=-1)}else this.fallDirection=Math.random()<.5?-1:1;t==="head"&&(this.headVisual.visible=!1,this.headHitbox.visible=!1,this.visual.position.y=.02),this.manager&&this.manager.neutralizedCount++,this.callbacks.onNeutralized(this,{cause:t})}}getDebugState(){return{id:this.id,x:+this.position.x.toFixed(2),y:+this.position.y.toFixed(2),z:+this.position.z.toFixed(2),alerted:this.alerted,visiblePlayer:this.visiblePlayer,state:this.state,bodyHits:this.bodyHits,neutralized:this.neutralized,dead:this.dead,downed:this.downed,aimTargetPart:this.aimTargetPart,burstQueue:[...this.burstQueue],shotsFired:this.shotsFired,lastKnown:this.lastKnown.toArray(),lastKnownHead:this.lastKnownHead.toArray(),sinceSeen:this.sinceSeen,pose:this.crouchT>.5?"crouched":this.weaponRaise>.5?"aiming":"low-ready",crouch:this.crouchT,peek:this.lean,coverPhase:this.coverPhase,peekAdjustments:this.peekAdjustments,rejectedCover:this.rejectedCover.size,weaponObstructed:!!this.weaponObstructed,coverName:this.cover?.box.name||null,coverHide:this.cover?.hide.toArray()||null,coverPeek:this.cover?.peek.toArray()||null,pursuing:this.aggression>0&&this.pursuitPath.length>0&&this.moveSpeed>.1,pursuitGoal:this.pursuitGoal?.toArray()||null}}dispose(){this.scene.remove(this.root),this.scene.remove(this.laser),this.laserGeo.dispose(),this.laserMat.dispose(),this.root.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let i of e)if(i!==Vd){for(let n of Object.values(i))n?.isTexture&&n.dispose();i.dispose()}})}},gl=class{constructor({scene:t,world:e,player:i,callbacks:n}){this.scene=t,this.world=e,this.player=i,this.callbacks=n,this.enemies=[],this.neutralizedCount=0,this.globalAlerted=!1,this.grace=2.2,this.build()}build(){for(let t of this.world.enemySpecs||sy)this.enemies.push(new th(t,{scene:this.scene,world:this.world,player:this.player,callbacks:this.callbacks,manager:this}))}reset(){for(let t of this.enemies)t.dispose();this.enemies=[],this.neutralizedCount=0,this.globalAlerted=!1,this.grace=2.2,this.build()}update(t){this.grace>0&&(this.grace-=t);for(let e of this.enemies)e.update(t,this)}updateCorpses(t){for(let e of this.enemies)e.neutralized&&e.updateNeutralized(t)}alertAll(t,e="gunshot",i=55){this.grace>0&&e==="gunshot"&&(this.grace=0);let n=!1;for(let r of this.enemies){if(r.neutralized)continue;Math.hypot(r.position.x-t.x,r.position.z-t.z)<=i&&(r.alert(t,e,e==="gunshot"?Math.random()*.35:0),n=!0)}n&&!this.globalAlerted&&(this.globalAlerted=!0,this.callbacks.onGlobalAlert(e))}getHitMeshes(){let t=[];for(let e of this.enemies)e.neutralized||t.push(...e.hitMeshes);return t}get remaining(){return this.enemies.filter(t=>!t.neutralized).length}get total(){return this.enemies.length}getDebugState(){return{remaining:this.remaining,neutralized:this.neutralizedCount,globalAlerted:this.globalAlerted,enemies:this.enemies.map(t=>t.getDebugState())}}dispose(){for(let t of this.enemies)t.dispose();this.enemies=[]}}});var ay=Qd(()=>{Xe();vd();Md();bd();wd();Ad();Nd();Gd();var Wd=(s,t,e)=>new R(s,t,e),Xd=(s,t,e)=>Math.max(t,Math.min(e,s));function ry(s){let t=Math.floor(s/60),e=Math.floor(s%60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}var eh=class{constructor(){this.canvas=document.getElementById("viewport"),this.renderer=new ja({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=me,this.renderer.toneMapping=ha,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ia,this.scene=new pr,this.scene.background=new Nt(329482),this.camera=new ke(78,window.innerWidth/window.innerHeight,.03,180),this.scene.add(this.camera),this.input=new sl,this.audio=new rl,this.ui=new cl,this.effects=new ll(this.scene),this.world=Zc(this.scene),this.state="menu",this.menuTime=0,this.runTime=0,this.dt=0,this.intentionalUnlock=!1,this.contactNotified=!1,this.globalAlertPlayed=!1,this.endCountdown=0,this.pointerLockAvailable="requestPointerLock"in this.canvas,this.debugNoAI=!1,this.stats=this.freshStats(),this.enemies=null,this.player=null,this.buildPlayer(),this.buildEnemies(),this.ui.bind({start:()=>this.startGame(),resume:()=>this.resumeGame(),restart:()=>this.startGame(),menu:()=>this.returnToMenu(),map:t=>this.changeMap(t)}),this.ui.setMission(this.world,this.enemies.total),this.bindDom(),this.ui.showMenu(),this.player.setWeaponVisible(!1),this.positionMenuCamera(0),this.resize(),this.clock=new Cr,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),window.__LOF=this}freshStats(){return{shots:0,hits:0,headshots:0,kills:0,bodyDowns:0,startTime:0}}buildPlayer(){this.player=new ml({camera:this.camera,scene:this.scene,world:this.world,input:this.input,audio:this.audio,effects:this.effects,ui:this.ui,callbacks:{onAmmo:()=>{},onReloadStart:()=>{},onShot:()=>{this.stats.shots=this.player.shotsFired},onWorldHit:()=>{},onEnemyHit:(t,e)=>{this.stats.hits++,e==="head"&&this.stats.headshots++},getEnemyHitMeshes:()=>this.enemies?this.enemies.getHitMeshes():[],alertEnemies:(t,e,i)=>{this.enemies&&this.enemies.alertAll(t,i,e)},onPlayerDamaged:(t,e)=>this.onPlayerDamaged(t,e),onDeath:t=>this.onPlayerDeath(t)}}),this.player.game=this}buildEnemies(){this.enemies=new gl({scene:this.scene,world:this.world,player:this.player,callbacks:{onEnemyFire:(t,e)=>this.resolveEnemyShot(t,e),onAlert:(t,e)=>this.onEnemyAlert(t,e),onNeutralized:(t,e)=>this.onEnemyNeutralized(t,e),onGlobalAlert:t=>this.onGlobalAlert(t)}})}bindDom(){window.addEventListener("resize",()=>this.resize()),document.addEventListener("pointerlockchange",()=>{let t=document.pointerLockElement===this.canvas;if(this.input.locked=t,t){this.ui.setLockHint(!1),this.state==="playing"&&this.ui.hidePause();return}this.state==="playing"&&!this.intentionalUnlock&&this.pauseGame(),this.intentionalUnlock=!1}),document.addEventListener("pointerlockerror",()=>{this.ui.setLockHint(this.state==="playing")}),this.canvas.addEventListener("click",()=>{this.state==="playing"&&!this.input.locked&&this.requestLock()}),window.addEventListener("keydown",t=>{if(t.code==="Escape")this.state==="playing"&&this.pauseGame();else if(t.code==="KeyM"&&this.state==="playing"){let e=this.audio.toggleMute();this.ui.toast(e?"MUTED":"AUDIO ON")}}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="playing"&&this.pauseGame()})}resize(){let t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1)}resetRun(){this.effects.clear(),this.player.reset(this.world.spawn,this.world.spawnYaw),this.player.setWeaponVisible(!0),this.enemies.reset(),this.stats=this.freshStats(),this.runTime=0,this.contactNotified=!1,this.globalAlertPlayed=!1,this.intentionalUnlock=!1,this.endCountdown=0,this.input.clear(),this.ui.reset(),this.ui.setEnemyCount(this.enemies.remaining)}startGame(){this.audio.init(),this.audio.resume(),this.audio.uiClick(),this.resetRun(),this.state="playing",this.input.enabled=!0,this.ui.startRun(),this.ui.setFade(!0),setTimeout(()=>{this.ui.setFade(!1),this.ui.setIntro()},250),this.requestLock()}returnToMenu({resetEnemies:t=!0}={}){this.state="menu",this.input.enabled=!1,this.input.clear(),this.releaseLock(),this.effects.clear(),t&&this.enemies.reset(),this.player.reset(this.world.spawn,this.world.spawnYaw),this.player.setWeaponVisible(!1),this.ui.showMenu(),this.menuTime=0,this.positionMenuCamera(0)}changeMap(t){!["hotel","interior"].includes(t)||t===this.world.id||(this.state="menu",this.input.enabled=!1,this.input.clear(),this.releaseLock(),this.effects.clear(),this.enemies.dispose(),this.world.dispose(),this.world=Zc(this.scene,t),this.player.world=this.world,this.buildEnemies(),this.ui.setMission(this.world,this.enemies.total),this.returnToMenu({resetEnemies:!1}))}checkObjective(){return this.state!=="playing"||this.player.dead||!this.world.atExit(this.player.position)?!1:(this.beginVictory(),!0)}beginVictory(){this.state="victory",this.input.enabled=!1,this.input.clear(),this.endCountdown=.9,this.player.setWeaponVisible(!1)}pauseGame(){this.state==="playing"&&(this.state="paused",this.input.enabled=!1,this.input.clear(),this.ui.showPause(),this.releaseLock())}resumeGame(){this.state==="paused"&&(this.audio.init(),this.audio.resume(),this.audio.uiClick(),this.state="playing",this.input.enabled=!0,this.ui.hidePause(),this.requestLock())}async requestLock(){if(!this.pointerLockAvailable){this.state==="playing"&&this.pauseGame(),this.ui.showPause("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u9F20\u6807\u9501\u5B9A\uFF0C\u8BF7\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u6E38\u620F\u3002"),this.ui.setLockHint(!0);return}for(let t of[{unadjustedMovement:!0},void 0])try{await this.canvas.requestPointerLock(t),this.ui.setLockHint(!1);return}catch{}this.state==="playing"&&this.pauseGame(),this.ui.showPause("\u6D4F\u89C8\u5668\u672A\u80FD\u9501\u5B9A\u9F20\u6807\u3002\u70B9\u51FB\u7EE7\u7EED\u91CD\u8BD5\uFF0C\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u6E38\u620F\u3002"),this.ui.setLockHint(!0)}releaseLock(){if(document.pointerLockElement){this.intentionalUnlock=!0;try{document.exitPointerLock()}catch{}}}finishRound(t){this.releaseLock();let e=this.stats.shots>0?Math.round(this.stats.hits/this.stats.shots*100):0;this.ui.showEnd({victory:t,reason:this.player.deathCause,stats:{time:ry(this.runTime),accuracy:`${e}%`,headshots:String(this.stats.headshots).padStart(2,"0"),kills:String(this.stats.kills).padStart(2,"0")}}),this.ui.setEnemyCount(this.enemies.remaining),t&&this.audio.victory()}onEnemyAlert(t,e){e==="visual"&&!this.contactNotified&&(this.contactNotified=!0,this.audio.enemyAlert(),this.pushFeed("CONTACT",""))}onGlobalAlert(t){this.globalAlertPlayed||(this.globalAlertPlayed=!0,this.audio.enemyAlert(),t==="visual"&&this.pushFeed("CONTACT",""))}onEnemyNeutralized(t,e){this.stats.kills++,(e.cause==="body"||e.cause==="limb")&&this.stats.bodyDowns++;let i=this.enemies.remaining;this.ui.setEnemyCount(i),this.audio.neutralized(),e.cause==="head"?this.pushFeed("HOSTILE DOWN // HEADSHOT","head"):e.cause==="limb"?this.pushFeed("HOSTILE DOWN // LIMB",""):this.pushFeed("HOSTILE DOWN // INCAPACITATED",""),this.player.shake=Math.min(1,this.player.shake+.08),i===0&&this.state==="playing"&&(this.world.objective==="eliminate"?this.beginVictory():this.ui.toast("\u5A01\u80C1\u5DF2\u89E3\u9664\uFF0C\u7EE7\u7EED\u524D\u5F80\u5B89\u5168\u51FA\u53E3"))}onPlayerDamaged(t,e){let i=e==="limb"?"GRAZED":t>=2?"CRITICAL \u2014 MOVE":"HIT \u2014 TORSO";this.pushFeed(i,t>=2?"head":""),this.player.shake=Math.min(1.5,this.player.shake+(t>=2?.65:.25))}onPlayerDeath(t){this.state==="playing"&&(this.state="dying",this.input.enabled=!1,this.input.clear(),this.endCountdown=1.9,this.player.setWeaponVisible(!1),this.pushFeed(t==="head"?"FATAL // HEAD":"FATAL // BLOOD LOSS","head"))}resolveEnemyShot(t,{muzzle:e,targetPart:i,target:n,spread:r}){if(this.state!=="playing"&&this.state!=="dying"||this.player.dead)return;let o=t.position.clone().sub(this.camera.position),a=Wd(1,0,0).applyQuaternion(this.camera.quaternion),c=Xd(o.normalize().dot(a),-1,1),l=t.position.distanceTo(this.player.position);this.audio.gunshot(!1,c,l),this.enemies.alertAll(t.position,"combat",26);let h=n.clone().sub(e).normalize(),u=new R().crossVectors(h,Wd(0,1,0)).normalize(),f=new R().crossVectors(u,h).normalize(),d=h.clone().addScaledVector(u,(Math.random()-.5)*r*2).addScaledVector(f,(Math.random()-.5)*r*2).normalize(),g=new bi(e.clone(),d),x=this.player.getHeadSphere(),m=this.player.getBodySphere(),p=g.intersectSphere(x,new R),E=g.intersectSphere(m,new R),S=1/0,M=null,I=null;if(p){let y=e.distanceTo(p);y<S&&(S=y,M="head",I=p)}if(E){let y=e.distanceTo(E);y<S&&(S=y,M="body",I=E)}let A=this.world.raycastWorld(e,d,120),v=A?A.distance:1/0,T;if(M&&S<v?(T=I.clone(),this.effects.enemyTracer(e,T),this.player.takeDamage(M,t),M==="head"&&this.ui.damage(3)):A?(T=A.point.clone(),this.effects.enemyTracer(e,T),this.effects.impact(A.point,A)):(T=e.clone().addScaledVector(d,90),this.effects.enemyTracer(e,T)),!M){let y=this.player.getHeadSphere().center,_=Math.sqrt(g.distanceSqToPoint(y));_<2.8&&(this.audio.whiz(c,Math.max(.2,1-_/2.8)),this.player.shake=Math.min(1,this.player.shake+.12))}}pushFeed(t,e=""){this.ui.feed(t,e)}positionMenuCamera(t){if(this.menuTime+=t,this.world.id==="hotel"){this.camera.position.set(1.5+Math.sin(this.menuTime*.1)*.1,1.8,60.5),this.camera.rotation.order="YXZ",this.camera.lookAt(-2,1.25,56.5);return}this.camera.position.set(3.4+Math.sin(this.menuTime*.08)*.35,2.2,12.2),this.camera.rotation.order="YXZ",this.camera.lookAt(-1.2,1.8,-5)}update(t){if(this.state==="menu"){this.world.update(t),this.positionMenuCamera(t),this.effects.update(t);return}if(this.state==="playing"){if(this.runTime+=t,this.player.update(t),this.checkObjective())return;this.debugNoAI||this.enemies.update(t),this.world.update(t),this.effects.update(t),this.ui.setEnemyCount(this.enemies.remaining),this.ui.setExitDistance(this.world.exitDistance(this.player.position));return}if(this.state!=="paused"){if(this.state==="dying"||this.state==="dead"){this.player.update(t),this.enemies.update(t),this.world.update(t),this.effects.update(t),this.endCountdown-=t,this.endCountdown<=0&&this.state==="dying"&&(this.state="dead",this.finishRound(!1));return}(this.state==="victory"||this.state==="cleared")&&(this.world.update(t),this.effects.update(t),this.enemies.updateCorpses(t),this.endCountdown-=t,this.endCountdown<=0&&this.state==="victory"&&(this.state="cleared",this.finishRound(!0)))}}loop(){requestAnimationFrame(this.loop);let t=Math.min(.05,this.clock.getDelta());this.dt=t,this.update(t),this.renderer.render(this.scene,this.camera),this.input.endFrame()}debugStart(){this.startGame()}debugTeleport(t,e,i){return this.player.position.set(t,e,i),this.player.velocity.set(0,0,0),this.player.grounded=!0,this.player.updateCamera(0),this.player.getDebugState()}debugLook(t,e){return this.player.yaw=t,this.player.pitch=e,this.player.updateCamera(0),this.player.getDebugState()}debugAimAt(t,e="head"){let i=this.enemies.enemies[t];if(!i)return!1;let n=e==="head"?i.getHeadSphere().center.clone():i.getChestPoint(),r=this.player.getEyePosition(),o=n.clone().sub(r).normalize();return this.player.yaw=Math.atan2(-o.x,-o.z),this.player.pitch=Math.asin(Xd(o.y,-1,1)),this.player.updateCamera(0),!0}debugFire(){return this.player.tryFire(),this.player.getDebugState()}debugNeutralizeAll(){for(let t of this.enemies.enemies)t.neutralized||t.neutralize("head");return this.enemies.getDebugState()}debugDamage(t="body"){return this.player.takeDamage(t),this.player.getDebugState()}debugState(){return{state:this.state,stats:this.stats,runTime:this.runTime,player:this.player.getDebugState(),enemies:this.enemies.getDebugState(),pointerLocked:document.pointerLockElement===this.canvas,map:this.world.id,objective:this.world.objective,exit:this.world.exit||null,exitDistance:this.world.exitDistance(this.player.position)}}};function oy(){try{let s=new eh,t=document.getElementById("boot-error");if(!s.renderer.getContext())throw new Error("WebGL unavailable");return t&&t.classList.add("hidden"),s}catch(s){let t=document.getElementById("boot-error");return t&&(t.classList.remove("hidden"),t.textContent=`LINE OF FIRE could not start.

This game needs WebGL. Try a current version of Chrome, Edge, or Firefox,
and make sure hardware acceleration is enabled.

`+String(s&&s.message?s.message:s)),console.error(s),null}}oy()});ay();})();
